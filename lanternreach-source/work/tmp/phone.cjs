const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/pace.js', [
  ["  { r: 1, shadow: 3, far: 1.7, grass: 1.9 },\n", "  { r: 1, shadow: 3, far: 1.7, grass: 1.9 },\n  { r: 1, shadow: 2.5, far: 1.35, grass: 1.4 }, // the best a phone gets\n"],
  ["avg > want * 1.7 && lvl < 4 ? 2 : 1", "avg > want * 1.7 && lvl < 5 ? 2 : 1"], ["put(Math.max(from.lvl, 3)); }", "put(Math.max(from.lvl, 4)); }"],
]);
edit('src/nature.js', [
  ["lawn = leaf([0, 0, 22, 30]", "lawn = leaf([0, 0, 13, 30]"], ["[[0, 0, 34, 42], [34, 42, 106, 122], [106, 122,", "[[0, 0, 30, 44], [30, 44, 106, 122], [106, 122,"], ["[[0, 0, 28, 31], [28, 31, 150, 170]]", "[[0, 0, 23, 32], [23, 32, 150, 170]]"],
  ["N = PC ? 96 : 52,", "N = PC ? 96 : 72,"], ["I.tufts.far = PC ? 96 : 56;", "I.tufts.far = PC ? 96 : 76;"], ["smoothstep( 0.7, 0.98,", "smoothstep( 0.5, 0.98,"],
]);
edit('src/main.js', [
  ["function reachShadows(wide) { // on a computer the shadows reach twice as far, just as sharp\n  const r = wide ? 62 : SH_NEAR;", "function reachShadows(s) { // the better the look, the further the shadows reach, just as sharp\n  const r = s > 2.5 ? 62 : s > 2 ? 46 : SH_NEAR;"],
  ["const big = on && (SH_R > SH_NEAR || S && S.opt.gfx === 1) ? 2048 : 1024;", "const big = !on ? 1024 : SH_R > 50 || S && S.opt.gfx === 1 ? 2048 : SH_R > SH_NEAR ? 1408 : 1024;"],
  ["const w = PC && !fast; farW = w ? 1.7 : 1; grassW = w ? 1.9 : 1; shK = w ? 3 : 2; reachShadows(w); }", "farW = fast ? 1 : PC ? 1.7 : 1.35; grassW = fast ? 1 : PC ? 1.9 : 1.4; shK = fast ? 2 : PC ? 3 : 2.5; reachShadows(shK); }"],
  ["reachShadows(l.shadow > 2);", "reachShadows(l.shadow);"], ["adkiller.lantern.pace2", "adkiller.lantern.pace3"],
]);
