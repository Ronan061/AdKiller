const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/pace.js', [
  ["export const LOOKS = [\n", "// The first look is for computers only: plants change shape and grass comes up much further off, and shadows reach twice as far\nexport const LOOKS = [\n  { r: 1, shadow: 3, far: 1.7, grass: 1.9 },\n"],
  ["makePace({ apply, mem, log } = {}) {\n  let hz = 0, goal = 60, lvl = 0,", "makePace({ apply, mem, log, first = 1 } = {}) { // first: the best look this device may have\n  let hz = 0, goal = 60, lvl = first,"],
  ["l = Math.max(0, Math.min(LOOKS.length - 1, l));", "l = Math.max(first, Math.min(LOOKS.length - 1, l));"],
  ["m.lvl >= 0 && m.lvl < LOOKS.length) { goal = Math.min(aim(), m.goal || 120); if (m.lvl) put(m.lvl); } state = 'play'; };", "m.lvl >= first && m.lvl < LOOKS.length) { goal = Math.min(aim(), m.goal || 120); put(m.lvl); } else put(first); state = 'play'; };"],
  ["avg > want * 1.7 && lvl < 3 ? 2 : 1", "avg > want * 1.7 && lvl < 4 ? 2 : 1"],
  ["put(Math.max(from.lvl, 2)); }", "put(Math.max(from.lvl, 3)); }"],
  ["if (lvl > 0 && hold > wait)", "if (lvl > first && hold > wait)"], ["else if (lvl === 0 && goal", "else if (lvl === first && goal"],
  ["if (!on) { lvl = 0; tried = null; win = []; sum = 0; } else { hold = 0; put(0); }", "if (!on) { lvl = first; tried = null; win = []; sum = 0; } else { hold = 0; put(first); }"],
]);
edit('src/nature.js', [
  ["const DOTS = ", "// a computer has the strength to do all this further off (pace.js). HERE.z above 1 stretches what is near and leaves the far rim, where the haze begins, alone\nexport const PC = !!globalThis.matchMedia?.('(hover: hover) and (pointer: fine)').matches;\nconst reach = (d, k) => { if (k <= 1) return d / k; const t = clamp((d - 70) / 95, 0, 1), s = t * t * (3 - 2 * t); return d / (k + (1 - k) * s); };\nconst DOTS = "],
  ["d = far / uHere.${grass ? 'w' : 'z'};", "d = far / ${grass ? 'uHere.w' : '( uHere.z > 1.0 ? mix( uHere.z, 1.0, smoothstep( 70.0, 165.0, far ) ) : uHere.z )'};"],
  ["lo = (c - l.r - 5) / k, hi = (c + l.r + 5) / k,", "lo = reach(Math.max(0, c - l.r - 5), k), hi = reach(c + l.r + 5, k),"],
  ["const d = Math.hypot(M[j * 16 + 12] - x, M[j * 16 + 14] - z) / k; if", "const ex = M[j * 16 + 12] - x, ez = M[j * 16 + 14] - z, d = reach(Math.sqrt(ex * ex + ez * ez), k); if"],
  ["const step = 1.2, N = 52,", "const step = 1.2, N = PC ? 96 : 52,"],
  ["I.tufts.far = 56;", "I.tufts.far = PC ? 96 : 56;"],
  ["  return h.z;\n}", "  return Math.min(1, h.z);\n}"],
]);
edit('src/main.js', [
  ["SH_R = 34; SUNW", "SH_NEAR = 34; let SH_R = SH_NEAR; SUNW"],
  ["function setShadows(on) {", "function reachShadows(wide) { // on a computer the shadows reach twice as far, just as sharp\n  const r = wide ? 62 : SH_NEAR; if (r === SH_R) return; SH_R = r; const c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix(); const on = shadowsOn; shadowsOn = null; setShadows(on);\n}\nfunction setShadows(on) {"],
  ["const big = on && S && S.opt.gfx === 1 ? 2048 : 1024;", "const big = on && (SH_R > SH_NEAR || S && S.opt.gfx === 1) ? 2048 : 1024;"],
  ["if (S.opt.gfx) { farW = grassW = 1; shK = 2; }", "if (S.opt.gfx) { const w = PC && !fast; farW = w ? 1.7 : 1; grassW = w ? 1.9 : 1; shK = w ? 3 : 2; reachShadows(w); }"],
  ["const KEY = 'adkiller.lantern.pace';", "const KEY = 'adkiller.lantern.pace2';"],
  ["  paceG = makePace({\n", "  paceG = makePace({ first: PC ? 0 : 1,\n"],
  ["setShadows(l.shadow > 0); shK = l.shadow;", "setShadows(l.shadow > 0); reachShadows(l.shadow > 2); shK = l.shadow;"],
]);
edit('tests/harness.mjs', [["await p.setViewport({ ...vp, deviceScaleFactor: dsf, isMobile: true, hasTouch: true });", "await p.setViewport({ ...vp, deviceScaleFactor: dsf, isMobile: !process.env.DESK, hasTouch: !process.env.DESK }); // DESK=1: a computer with a mouse"]]);
