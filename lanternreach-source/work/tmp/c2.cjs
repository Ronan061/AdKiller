const fs = require('fs'); let s = fs.readFileSync('src/nature.js', 'utf8'); for (const [a, b] of [
  ["lean = [0, 0.1, 0.22][kind], fat", "lean = 0, tilt = [0, 0.03, 0.045][kind], fat"],
  ["[0.8, 0.12, 0.2], 5, 3); } return S.geo();\n}\nfunction barrel", "[0.8, 0.12, 0.2], 5, 3); }\n  for (let i = 0; i < S.p.length; i += 3) S.p[i] += S.p[i + 1] * tilt; return S.geo(); // tilted as a whole: a bend in the column would twist its ribs\n}\nfunction barrel"]]) { if (s.split(a).length !== 2) throw new Error(a); s = s.replace(a, () => b); } fs.writeFileSync('src/nature.js', s);
