// pace.js: keeps the game at the speed of the player's own screen (60, 90, 120, 144...) and only gives up looks that buy speed.
// makePace() has no Three.js in it, so check/pace.test.mjs can play devices against it.
export const RATES = [30, 48, 60, 72, 75, 90, 100, 120, 144, 165, 180, 200, 240];
const snap = (hz) => { let b = RATES[0]; for (const r of RATES) if (Math.abs(r - hz) < Math.abs(b - hz)) b = r; return Math.abs(b - hz) / b < 0.09 ? b : Math.round(hz); };
// what is given up, in order: sharpness first, then shadow detail, distance, and how far the grass reaches (nature.js eases both, so nothing jumps). Shadows are never switched off, only drawn less often (0: every third time)
// The first look is for computers only: plants change shape and grass comes up much further off, and shadows reach twice as far
export const LOOKS = [
  { r: 1, shadow: 3, far: 1.7, grass: 1.9 },
  { r: 1, shadow: 2.5, far: 1.35, grass: 1.4 }, // the best a phone gets
  { r: 1, shadow: 2, far: 1, grass: 1 }, { r: 0.87, shadow: 2, far: 1, grass: 1 }, { r: 0.75, shadow: 2, far: 1, grass: 1 },
  { r: 0.75, shadow: 1, far: 0.86, grass: 1 }, { r: 0.62, shadow: 1, far: 0.86, grass: 1 }, { r: 0.62, shadow: 1, far: 0.72, grass: 0.6 }, { r: 0.5, shadow: 0, far: 0.62, grass: 0.4 },
];
const pick = (a, q) => a[Math.min(a.length - 1, Math.floor(a.length * q))];

/* apply(look, level): puts a look on. mem: {get, set} remembers how it ended last time on this device.
   frame(ms, playing): once per screen refresh with the time since the last; answers false while it wants the picture left alone (to see how fast the screen itself runs). */
export function makePace({ apply, mem, log, first = 1 } = {}) { // first: the best look this device may have
  let hz = 0, goal = 60, lvl = first, n = 0, probe = [], win = [], sum = 0, quick = [], settle = 0, hold = 0, wait = 15, tried = null, state = 'wait', since = 0, slow = 0, auto = true;
  const aim = () => Math.min(hz, 120); // quicker screens run as fast as they can, but nothing is given up for more than 120
  const say = (m) => log && log(m), put = (l) => { l = Math.max(first, Math.min(LOOKS.length - 1, l)); lvl = l; apply(LOOKS[l], l); win = []; sum = 0; settle = 0.5; };
  const learnt = (v) => { hz = v; goal = aim(); say('screen ' + v); };
  const keep = () => mem && mem.set({ hz, goal, lvl });
  const start = () => { const m = mem && mem.get(); if (m && m.hz === hz && m.lvl >= first && m.lvl < LOOKS.length) { goal = Math.min(aim(), m.goal || 120); put(m.lvl); } else put(first); state = 'play'; };
  // a run of steps down starts at `tried`: {lvl, avg}. It has to pay, or the looks come back.
  function judge(avg) {
    const want = 1000 / goal, late = avg > want * (tried && tried.up ? 1.05 : 1.1), bottom = lvl >= LOOKS.length - 1;
    if (late) {
      hold = 0; if (tried && tried.up) { say('back down'); const l = tried.lvl; tried = null; wait = Math.min(600, wait * 2.5); put(l); keep(); return; }
      if (!tried) tried = { lvl, avg };
      if (!bottom) { put(lvl + (avg > want * 1.35 && lvl < 5 ? 2 : 1)); return; }
      // nothing left to give
      const from = tried; tried = null;
      if (avg > from.avg * 0.93) { goal = Math.max(30, snap(1000 / avg)); say('held at ' + goal + ' whatever the looks'); if (1000 / avg < 50) { goal = Math.min(goal, 60); keep(); return; } put(from.lvl); keep(); return; }
      if (1000 / avg < goal * 0.8 && goal > 60) { goal = goal > 100 ? (1000 / avg > 74 ? snap(goal * 0.75) : 60) : 60; say('goal now ' + goal); put(Math.max(from.lvl, 4)); }
      keep(); return;
    }
    if (tried) { say('settled at look ' + lvl + ', ' + Math.round(1000 / avg)); tried = null; keep(); hold = 0; return; }
    hold += since; if (lvl > first && hold > wait) { hold = 0; tried = { up: true, lvl, avg }; say('try up'); put(lvl - 1); }
    else if (lvl === first && goal < aim() && hold > wait * 4) { hold = 0; goal = aim(); say('try ' + goal + ' again'); wait = Math.min(600, wait * 2.5); }
  }
  return {
    get hz() { return hz; }, get goal() { return goal; }, get level() { return lvl; }, get probing() { return state === 'probe'; },
    auto(on) { auto = on; if (!on) { lvl = first; tried = null; win = []; sum = 0; } else { hold = 0; put(first); } }, // the player picked sharp or fast by hand, or gave it back
    again() { win = []; sum = 0; settle = 1; }, // a loading screen, a pause, another tab: this stretch says nothing
    frame(ms, playing) {
      if (state === 'wait') { if (++n > 12) { state = 'probe'; n = 0; } return true; }
      if (state === 'probe') { if (ms < 60) probe.push(ms); if (++n < 34) return false; probe.sort((a, b) => a - b); learnt(probe.length > 8 ? snap(1000 / pick(probe, 0.4)) : 60); start(); return true; }
      slow = ms > 150 ? slow + 1 : 0; // one long frame is a loading stumble; four in a row is a device that needs help
      if ((ms > 150 && slow < 4) || !playing) { win = []; sum = 0; if (ms > 150) settle = 0.5; return true; }
      // the screen turns out to be quicker than it looked (a phone that wakes up from saving power)
      if (ms > 3) { quick.push(ms); if (quick.length >= 90) { quick.sort((a, b) => a - b); const h = snap(1000 / pick(quick, 0.5)); if (h > hz * 1.12) { learnt(h); hold = 0; } quick = []; } }
      if (!auto) return true;
      if (settle > 0) { settle -= ms / 1000; return true; }
      win.push(ms); sum += ms; if (sum < 1500) return true;
      win.sort((a, b) => a - b); const k = Math.max(1, Math.floor(win.length * 0.96)); let s = 0; for (let i = 0; i < k; i++) s += win[i]; since = sum / 1000; win = []; sum = 0; judge(s / k); return true;
    },
  };
}
/* ---------- the little readout, off unless asked for in the menu ---------- */
export function fpsBox(doc, key, info) {
  let el = null, n = 0, t = 0, worst = 0; const on = () => { try { return localStorage.getItem(key) === '1'; } catch { return false; } };
  const show = (v) => { if (v && !el) { el = doc.createElement('div'); el.id = 'fps'; el.style.cssText = 'position:fixed;left:50%;top:max(4px,env(safe-area-inset-top));transform:translateX(-50%);z-index:60;pointer-events:none;font:600 11px/1.5 ui-monospace,Menlo,Consolas,monospace;color:#e9f6df;background:rgba(8,12,8,.55);padding:1px 8px;border-radius:7px;white-space:nowrap'; doc.body.appendChild(el); } if (el) el.hidden = !v; };
  let v = on(); show(v);
  return { get on() { return v; }, toggle() { v = !v; try { localStorage.setItem(key, v ? '1' : '0'); } catch { /* private window */ } show(v); }, frame(ms) { if (!v) return; n++; t += ms; worst = Math.max(worst, ms); if (t < 500) return; el.textContent = Math.round((1000 * n) / t) + ' fps, slowest ' + Math.round(worst) + ' ms' + info(); n = 0; t = 0; worst = 0; } };
}
