// Dec 30: the sounds made for the Unreal version (steps, blows, spells, creature voices), fetched behind the game from lanternreach-sounds.js.
// Until they are there, or where a browser cannot read them, play() answers false and the older sounds made in code are used.
const FILES = 20, KEEP = 6; // at most so many at once; at most so many kinds of voices kept unpacked
let AC = null, bus = null, asked = false, n = 0, heard = 0; const bufs = new Map(), last = {}, count = {};
export const CORE = ['steps', 'blows', 'magic'];
export function startSamples(ac, master, url) {
  AC = ac; bus = AC.createGain(); const c = AC.createDynamicsCompressor(); c.threshold.value = -10; c.knee.value = 8; c.ratio.value = 8; c.attack.value = 0.003; c.release.value = 0.2; bus.gain.value = 1.5; bus.connect(c); c.connect(master); ask(url);
}
function ask(url) { if (window.__LRV) { ready(); return; } if (asked) return; asked = true; const s = document.createElement('script'); s.src = url; s.async = true; s.onload = ready; s.onerror = () => { s.remove(); setTimeout(() => { asked = false; ask(url); }, 15000); }; document.head.append(s); }
function ready() { const V = window.__LRV; if (!V || !V.at) return; for (const k in V.at) { const m = /^(.*?)(\d*)$/.exec(k); (count[m[1]] = count[m[1]] || []).push(k); } CORE.forEach((g, i) => setTimeout(() => need(g), i * 250)); }
// unpack a group; the browser does it beside the game
export function need(g) {
  const V = window.__LRV; if (!V || !AC || !V.data[g]) return; const have = bufs.get(g); if (have) { have.t = AC.currentTime; return; }
  const e = { b: null, t: AC.currentTime, off: 0 }; bufs.set(g, e);
  try {
    const s = atob(V.data[g]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const p = AC.decodeAudioData(u.buffer, b => { e.off = lateness(b); e.b = b; }, () => { e.bad = true; }); if (p && p.catch) p.catch(() => { e.bad = true; });
  } catch (x) { e.bad = true; }
  const voices = [...bufs].filter(([k]) => !CORE.includes(k)); if (voices.length > KEEP) { voices.sort((p, q) => p[1].t - q[1].t); bufs.delete(voices[0][0]); }
}
// browsers differ in the bit of silence they leave at the start: the first sound of a group is known to begin at 0.1 s
function lateness(b) { const L = b.getChannelData(0), R = b.numberOfChannels > 1 ? b.getChannelData(1) : L, r = b.sampleRate; let top = 0; const a = Math.floor(0.05 * r), z = Math.min(L.length, Math.floor(0.3 * r)); for (let i = a; i < z; i++) top = Math.max(top, Math.abs(L[i]), Math.abs(R[i])); for (let i = a; i < z; i++) if (Math.abs(L[i]) > top * 0.06 || Math.abs(R[i]) > top * 0.06) { const o = i / r - 0.1; return o > 0.012 && o < 0.09 ? o - 0.004 : 0; } return 0; }
const jit = k => 1 - k + Math.random() * 2 * k;
// name without its number: another take than last time, a little higher or lower. pan -1..1. False: not there (yet)
export function play(name, vol = 1, rate = 1, pan = 0) {
  const V = window.__LRV, takes = count[name]; if (!V || !AC || !takes || AC.state !== 'running') return false; let i = Math.floor(Math.random() * takes.length); if (takes.length > 1 && i === last[name]) i = (i + 1) % takes.length;
  const [g, ch, at, dur] = V.at[takes[i]], e = bufs.get(g); if (!e) { need(g); return false; } if (!e.b) return false; e.t = AC.currentTime; if (n >= FILES) return true; last[name] = i;
  const s = AC.createBufferSource(), v = AC.createGain(), many = takes.length > 1; s.buffer = e.b; s.playbackRate.value = rate * (many ? jit(0.03) : 1); v.gain.value = vol * (many ? jit(0.12) : 1);
  let out = s; if (e.b.numberOfChannels > 1) { const sp = AC.createChannelSplitter(2); s.connect(sp); sp.connect(v, ch); } else out.connect(v);
  if (pan && AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, pan)); v.connect(p); p.connect(bus); s.onended = () => { n--; p.disconnect(); }; } else { v.connect(bus); s.onended = () => { n--; v.disconnect(); }; }
  s.start(0, at + e.off, dur + 0.02); n++; heard++; return true;
}
// Dec 30 (the user: the summons' walking should be almost silent, and the sound was not great): one small dry tick of bone, made here in code. Three thin tones that ring for a few hundredths of a second and a breath of dust
const ticks = []; let tickAt = 0, tickN = 0, ticked = 0;
export function boneTick(vol, pan = 0) {
  if (!AC || !bus || AC.state !== 'running' || AC.currentTime < tickAt) return false; tickAt = AC.currentTime + 0.24 + Math.random() * 0.14; // however many skeletons there are, never more than about three a second
  if (!ticks.length) for (let k = 0; k < 6; k++) { const R = AC.sampleRate, N = Math.round(R * 0.07), b = AC.createBuffer(1, N, R), d = b.getChannelData(0), f = 620 * (1 + k * 0.07); let low = 0;
    for (let i = 0; i < N; i++) { const s = i / R, up = Math.min(1, s / 0.0015), end = Math.min(1, (N - i) / (R * 0.01)); low += ((Math.random() * 2 - 1) - low) * 0.22; d[i] = up * end * (Math.sin(6.283 * f * s) * Math.exp(-s / 0.011) * 0.6 + Math.sin(6.283 * f * 2.31 * s) * Math.exp(-s / 0.007) * 0.3 + Math.sin(6.283 * f * 3.87 * s) * Math.exp(-s / 0.004) * 0.12 + low * Math.exp(-s / 0.018) * 0.5); } ticks.push(b); }
  tickN = (tickN + 1 + Math.floor(Math.random() * (ticks.length - 1))) % ticks.length; const s = AC.createBufferSource(), v = AC.createGain(); s.buffer = ticks[tickN]; s.playbackRate.value = jit(0.06); v.gain.value = vol * jit(0.25); s.connect(v); let out = v;
  if (pan && AC.createStereoPanner) { out = AC.createStereoPanner(); out.pan.value = Math.max(-0.8, Math.min(0.8, pan)); v.connect(out); } out.connect(bus); s.onended = () => out.disconnect(); s.start(); ticked++; return true;
}
export const samplesDebug = () => ({ groups: [...bufs].map(([k, e]) => [k, !!e.b, !!e.bad, +e.off.toFixed(4)]), playing: n, heard, ticked, takes: count });

// who has which throat, and how tall (in metres) that creature was thought to be. Anyone not named here speaks like a man
const T = { Pig: [1.5, 'boar tusker tuskerq'], Wolf: [1.4, 'wolf frostwolf rimealpha snowfox mirewolf jackal grinmaw ashjackal gloamhound'], Bear: [2.2, 'bear hoarfang snowhulk hoarjaw'], Troll: [2.4, 'trollbrute trollspear trollshaman grimrime gloomtooth murgle'], Deer: [1.9, 'stag palehart elk'],
  Toad: [1.3, 'toad bogmaw gloomtoad gloomgullet bogfin lurker murkfin glimmerjaw mudling grubber'], Bug: [1.1, 'spinner spinnerq beetle beetleq icecrab frostweb frostwebq mudbeetle mudmother scarab saltcrab saltqueen marrow scorpion stingmother icecrawler vaultscarab bonecrawler hivedrone hivewasp hiveguard venomweaver empress'],
  Moth: [1.2, 'moth bogmoth bloodbat wickeater'], Wisp: [1.2, 'wisp sludgewisp sunwisp glacialwisp tidewisp stormwisp'], Bones: [1.8, 'sanddead marrowlord gravebound ossmaw kethran colossus bonewalker skeleton'], Ghost: [1.8, 'wight barrowking sentinel weeper sleeper drowner vaultmummy akhet castoff captcast theshadow'],
  Rat: [1.3, 'ratscrap rattunnel ratsqueak ratbrute rathoard ratq1 ratq2 ratking'], Wood: [1.9, 'rootling rootjaw shambler stalker rotheart rotheartling sporeling behemoth rootcast'], Stone: [1.9, 'rimeling shardling glassling gargoyle mudgolem vaultguard tguard cloudwarden'],
  Worm: [1.6, 'prowler wurmling sandmaw basilisk snapper jadeback tyrant eelmother leviathan mudgrub grubqueen gserpent wurmspawn sandling broodmother thrasher elderwurm'], Storm: [2, 'dustdevil thunderhead'], Bird: [1.6, 'kite cliffkite harpy skreela'] };
const OF = {}; for (const k in T) for (const id of T[k][1].split(' ')) OF[id] = k;
export const throat = id => OF[id] || 'Man';
export const hitOn = id => ({ Bones: 'HitBone', Stone: 'HitStone', Wood: 'HitWood', Bug: 'HitShell' })[OF[id]] || 'Hit';
const HER = new Set(['solenne', 'velmira', 'gristle', 'zephyrine', 'sablehand', 'bloodmage']);
let lately = [];
// call: Notice, Strike, Hurt or Die. m: the creature; vol and pan from where it stands; t: the game's clock
export function say(m, call, t, vol, pan, louder = 1) {
  if (call !== 'Die' && t < (m.quietT || 0)) return; const boss = !!m.def.boss; if (call === 'Strike' && Math.random() > (boss ? 0.75 : 0.55)) return;
  lately = lately.filter(l => l <= t && t - l < 0.35); if (lately.length >= (call === 'Die' ? 5 : 3)) return; // a whole pack at once is noise
  const k = throat(m.kind), size = Math.max(0.4, Math.min(5, m.top / (T[k] ? T[k][0] : 1.8))), own = 0.93 + 0.14 * ((((m.id || 0) * 0.618034) % 1 + 1) % 1), her = HER.has(m.kind) ? 1.45 : 1;
  if (!play('V_' + k + '_' + call, vol * 0.8 * louder * Math.max(0.75, Math.min(1.5, size ** 0.3)), Math.max(0.55, Math.min(1.45, size ** -0.38)) * own * her, pan)) return;
  lately.push(t); m.quietT = t + (call === 'Notice' ? 1.3 : call === 'Strike' ? 0.9 : 0.8);
}
