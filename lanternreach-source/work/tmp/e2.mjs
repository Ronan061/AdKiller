import fs from 'fs'; const ed = (f, R) => { let s = fs.readFileSync(f, 'utf8'); for (const [a, b] of R) { if (s.split(a).length !== 2) throw new Error(f + ': ' + s.split(a).length + ' ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, s); };
ed('work/heads.mjs', [
  ["simplify(u.P, u.T, wt.map(() => 1), 22, { ends: true }).t)", "simplify(u.P, u.T, wt, 62, { ends: true }).t)"],
  ["add(v.P, v.C, v.T, 1, simplify(v.P, v.T, new Array(v.P.length / 3).fill(1), 14, { ends: true }).t, []);", "add(v.P, v.C, v.T, 1, simplify(v.P, v.T, new Array(v.P.length / 3).fill(1), 14, { ends: true }).t, simplify(v.P, v.T, new Array(v.P.length / 3).fill(1), 6, { ends: true }).t);"],
  ["add([...E.p], [...E.c], [...E.t], 0, [...E.t], []);", "const far = [0, 2, 1, 1, 2, 14, 2, 14, 15]; add([...E.p], [...E.c], [...E.t], 0, [...E.t], [0, 6, 1, 1, 6, 7, 6, 14, 7, 7, 14, 15]);"],
  ["const g = [[-.27", "for (const A of [i2]) for (let i = 1; i < 5; i++) h.l1.push(A[0], A[i * 2 - 1 === 1 ? 2 : i * 2 - 1], A[Math.min(9, i * 2 + (i === 1 ? 2 : 1))]); for (let i = 0; i < 4; i++) h.l1.push(w1[i * 2], w2[i * 2], w2[(i * 2 + 2) % N]);\n    const g = [[-.27"],
  ["for (const L of [h.t, h.l0]) for (let i = 0; i < L.length; i += 3) { const [a, b, c]", "for (const L of [h.t, h.l0, h.l1]) for (let i = 0; i < L.length; i += 3) { const [a, b, c]"],
]);
let s = fs.readFileSync('work/heads.mjs', 'utf8'); s = s.replace("const far = [0, 2, 1, 1, 2, 14, 2, 14, 15]; ", ''); fs.writeFileSync('work/heads.mjs', s);
s = fs.readFileSync('work/heropics.mjs', 'utf8'); // the hero walks up to them, so they are drawn in full
s = s.replace("for (const [x, y, z, r] of at.slice(0, 12)) { const d", "const FAR = +(new URLSearchParams(location.hash.slice(1)).get('far') || window.FAR || 0); for (const [x, y, z, r] of at.slice(0, 12)) { if (c === 'street') { L.dbg.tp(x + Math.sin(r) * (FAR || 2.5), z + Math.cos(r) * (FAR || 2.5)); await new Promise(q => setTimeout(q, 500)); } const d").replace("const list = await p.evaluate(", "await p.evaluate((f) => { window.FAR = f; }, +(process.env.FAR || 0)); const list = await p.evaluate("); fs.writeFileSync('work/heropics.mjs', s);
