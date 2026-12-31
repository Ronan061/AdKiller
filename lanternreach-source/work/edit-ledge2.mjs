import fs from 'fs'; let s = fs.readFileSync('src/cavern.js', 'utf8'); const r = (a, b) => { if (s.split(a).length !== 2) throw 'not once: ' + a; s = s.replace(a, () => b); };
const L = { mud: '[1.3, 2.6, 5.2, 2.3], hew: 0.45', amber: '[1.4, 2.5, 2.5, 2.3], hew: 0.6' };
for (const k in L) { const re = new RegExp(`(\\n  ${k}: \\{.*?)(, arch:)`); if (!re.test(s)) throw k; s = s.replace(re, `$1, ledge: ${L[k]}$2`); }
r("uHew: { value: floor || !L.ledge ? 0 : 1 }", "uHew: { value: floor || !L.ledge ? 0 : L.hew || 1 }");
r("let cl; if (s === 2) cl = mix3(roof, strata[0], 0.4); else {", "let cl; const over = mix3(roof, strata[0], 0.4); {"); 
r("if (L.puffs) cl = mix3(cl, [1, 1, 1], 0.5); }", "if (L.puffs) cl = mix3(cl, [1, 1, 1], 0.5); const f = K.floor(p[0], p[2]); cl = mix3(cl, over, c.open ? (s === 2 ? 1 : 0) : sm(0.5, 0.86, (p[1] - f) / Math.max(1, K.ceil(p[0], p[2]) - f)) * sm(0.35, -0.45, N[j][1])); }"); // wall fades into roof
fs.writeFileSync('src/cavern.js', s);
