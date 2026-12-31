import fs from 'fs'; let s = fs.readFileSync('src/cavern.js', 'utf8'); const r = (a, b) => { if (s.split(a).length !== 2) throw 'not once: ' + a; s = s.replace(a, () => b); };
r("/* ---------- one cave ---------- */", `// the colour of each kind of cave's lamps, as in Unreal (LAMPS in caves.py)
const LAMPLIGHT = { earth: [1, 0.56, 0.22], ice: [0.42, 0.74, 1], crypt: [1, 0.62, 0.3], water: [0.25, 0.85, 0.95], bog: [0.74, 1, 0.52], mud: [1, 0.56, 0.22], temple: [1, 0.6, 0.24], sky: [0.62, 0.7, 1], bone: [0.62, 1, 0.62], sand: [1, 0.56, 0.22], amber: [1, 0.66, 0.16], dark: [0.52, 0.46, 1] };

/* ---------- one cave ---------- */`);
r("T = mul(tint, 1 / max), gm = Math.max(...glow), GL = mul(glow, 1 / gm);", "T0 = mul(tint, 1 / max), gm = Math.max(...glow), GL0 = mul(glow, 1 / gm), U = LAMPLIGHT[c.pal], lum = (q) => q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11, T = U ? mul(U, lum(T0) / lum(U)) : T0, GL = U ? mix3(GL0, mul(U, lum(GL0) / lum(U)), 0.6) : GL0;");
fs.writeFileSync('src/cavern.js', s);
