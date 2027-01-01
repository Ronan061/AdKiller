// Dec 22: playing together. One phone hosts a room with a short code and the others join it.
// Phones talk straight to each other (WebRTC); the free public PeerJS service only helps them find each other.
// The host passes every message on, so each phone keeps one link (a star), which suits up to 10 players.
// Jan 1: fetched from the bundle only when somebody plays together. Starting it up checks what the browser can do, which took a whole second of every start
const newPeer = (...a) => { const { Peer } = require('peerjs'); return new Peer(...a); };

export const MAX_PLAYERS = 10;
const PREFIX = 'lanternreach-v1-';
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({ length: 5 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
export const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);

function peerOptions() {
  // tests run their own matchmaking server on this computer; the live game uses the public one
  const q = new URLSearchParams(location.search).get('sig');
  if (q && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(q) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    const [host, port] = q.split(':'); return { host, port: +(port || 9000), path: '/', secure: false, debug: 0 };
  }
  return { debug: 0 };
}

export function makeNet() {
  const ev = {};
  const N = {
    state: 'off', // off, connecting, on
    isHost: false, code: '', me: '', hostId: '', roster: new Map(), info: null, err: '',
    on(t, fn) { (ev[t] = ev[t] || []).push(fn); },
    host, join, leave, send, sendTo, count: () => N.roster.size,
  };
  const emit = (t, ...a) => { for (const fn of ev[t] || []) { try { fn(...a); } catch (e) { console.warn('net ' + t, e); } } };
  let peer = null, hostConn = null; const conns = new Map(), seen = new Map();
  let tick = 0;

  function reset() {
    clearInterval(tick); tick = 0;
    for (const c of conns.values()) { try { c.close(); } catch (e) { } } conns.clear();
    if (hostConn) { try { hostConn.close(); } catch (e) { } hostConn = null; }
    if (peer) { try { peer.destroy(); } catch (e) { } peer = null; }
    N.roster.clear(); seen.clear(); N.state = 'off'; N.isHost = false; N.code = ''; N.me = ''; N.hostId = '';
  }
  function fail(msg) { const was = N.state; reset(); N.err = msg; emit('status'); if (was !== 'off') emit('error', msg); }

  // ---------- hosting ----------
  function host(info, tries = 0) {
    reset(); N.info = info; N.err = ''; N.state = 'connecting'; N.isHost = true; N.code = newCode(); emit('status');
    peer = newPeer(PREFIX + N.code, peerOptions());
    peer.on('open', id => {
      N.me = N.hostId = id; N.state = 'on'; N.roster.set(id, info); emit('status'); emit('joined', id, info);
      tick = setInterval(hostTick, 100);
    });
    peer.on('connection', c => {
      c.on('open', () => {
        if (N.roster.size >= MAX_PLAYERS) { c.send({ t: 'full' }); setTimeout(() => c.close(), 300); return; }
        conns.set(c.peer, c); seen.set(c.peer, performance.now());
      });
      c.on('data', m => onHostData(c, m));
      c.on('close', () => dropClient(c.peer));
      c.on('error', () => dropClient(c.peer));
    });
    peer.on('error', e => {
      if (e.type === 'unavailable-id' && tries < 4) return host(info, tries + 1);
      if (N.state === 'on' && (e.type === 'peer-unavailable' || e.type === 'webrtc')) return; // one player's link failed; the room goes on
      fail(e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error' ? "Couldn't reach the matchmaking service. Check your connection and try again." : "Couldn't start the game room. Try again.");
    });
    peer.on('disconnected', () => { if (peer && !peer.destroyed) try { peer.reconnect(); } catch (e) { } });
  }
  function onHostData(c, m) {
    if (!m || typeof m !== 'object' || typeof m.t !== 'string') return;
    seen.set(c.peer, performance.now());
    m.f = c.peer;
    if (m.t === 'hi') {
      if (!N.roster.has(c.peer) && N.roster.size >= MAX_PLAYERS) { c.send({ t: 'full' }); return; }
      const fresh = !N.roster.has(c.peer); N.roster.set(c.peer, m.info);
      if (fresh) {
        c.send({ t: 'welcome', me: c.peer, host: N.me, roster: [...N.roster], world: N.worldState ? N.worldState() : null });
        relay({ t: 'join', f: c.peer, info: m.info }, c.peer); emit('joined', c.peer, m.info);
      } else { relay({ t: 'info', f: c.peer, info: m.info }, c.peer); emit('info', c.peer, m.info); }
      return;
    }
    if (m.t === 'st') { const r = N.roster.get(c.peer); if (r) r.st = m.s; emit('st', c.peer, m.s); return; } // passed on in the host's 10-a-second roundup
    relay(m, c.peer); emit(m.t, m, c.peer);
  }
  function relay(m, except) { for (const [id, c] of conns) if (id !== except && c.open && N.roster.has(id)) { try { c.send(m); } catch (e) { } } }
  function dropClient(id) {
    conns.delete(id); seen.delete(id);
    if (N.roster.delete(id)) { relay({ t: 'left', f: id }); emit('left', id); emit('status'); }
  }
  function hostTick() {
    const t = performance.now();
    for (const [id, s] of seen) if (t - s > 30000) { const c = conns.get(id); try { c && c.close(); } catch (e) { } dropClient(id); }
    if (N.myState) { const s = N.myState(); const r = N.roster.get(N.me); if (r) r.st = s; }
    const all = []; for (const [id, r] of N.roster) if (r.st) all.push([id, r.st]);
    if (all.length) relay({ t: 'ST', a: all });
  }

  // ---------- joining ----------
  function join(code, info) {
    reset(); code = cleanCode(code); N.info = info; N.err = ''; N.code = code; N.state = 'connecting'; emit('status');
    let welcomed = false;
    peer = newPeer(peerOptions());
    const giveUp = setTimeout(() => { if (!welcomed && N.state === 'connecting') fail(`Couldn't connect to game ${code}. Check the code, and that the host still has the game open.`); }, 20000);
    peer.on('open', id => {
      N.me = id;
      hostConn = peer.connect(PREFIX + code, { reliable: true, serialization: 'json' });
      hostConn.on('open', () => hostConn.send({ t: 'hi', info }));
      hostConn.on('data', m => {
        if (!m || typeof m !== 'object' || typeof m.t !== 'string') return;
        if (m.t === 'full') { clearTimeout(giveUp); fail('That game already has 10 players.'); return; }
        if (m.t === 'welcome') {
          welcomed = true; clearTimeout(giveUp); N.hostId = m.host; N.state = 'on'; N.roster = new Map(m.roster);
          emit('status'); emit('welcome', m);
          tick = setInterval(() => { if (N.myState && hostConn && hostConn.open) { try { hostConn.send({ t: 'st', s: N.myState() }); } catch (e) { } } }, 100);
          return;
        }
        if (m.t === 'join') { N.roster.set(m.f, m.info); emit('joined', m.f, m.info); emit('status'); return; }
        if (m.t === 'info') { N.roster.set(m.f, m.info); emit('info', m.f, m.info); return; }
        if (m.t === 'left') { if (N.roster.delete(m.f)) { emit('left', m.f); emit('status'); } return; }
        if (m.t === 'ST') { for (const [id, s] of m.a) if (id !== N.me) { const r = N.roster.get(id); if (r) { r.st = s; emit('st', id, s); } } return; }
        emit(m.t, m, m.f);
      });
      hostConn.on('close', () => { clearTimeout(giveUp); if (N.state !== 'off') fail(welcomed ? 'The host left the game.' : `Couldn't connect to game ${code}.`); });
      hostConn.on('error', () => { });
    });
    peer.on('error', e => {
      clearTimeout(giveUp);
      if (e.type === 'peer-unavailable') return fail(`No game found with the code ${code}. Check it with the host.`);
      fail(e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error' ? "Couldn't reach the matchmaking service. Check your connection and try again." : `Couldn't connect to game ${code}.`);
    });
  }

  function leave() { const was = N.state !== 'off'; reset(); N.err = ''; if (was) emit('status'); }
  // a message for everyone else in the room
  function send(m) {
    if (N.state !== 'on') return;
    if (N.isHost) { m.f = N.me; relay(m); }
    else if (hostConn && hostConn.open) { try { hostConn.send(m); } catch (e) { } }
  }
  // the host answers one player only
  function sendTo(id, m) { const c = conns.get(id); if (N.isHost && c && c.open) { m.f = N.me; try { c.send(m); } catch (e) { } } }
  addEventListener('pagehide', () => { if (N.state !== 'off') leave(); });
  return N;
}
