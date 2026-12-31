const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/main.js', [
  ["setShadows(l.shadow > 0); reachShadows", "setShadows(true); reachShadows"],
  ["const k = paceG.hz > 75 ? (shK > 1 ? 2 : 4) : shK > 1 ? 1 : 2;", "const k = (paceG.hz > 75 ? 2 : 1) * (shK > 1 ? 1 : shK ? 2 : 3); /* never switched off on the way: that makes every paint in the world anew, a stop of half a second or more */"],
]);
edit('src/pace.js', [["avg > want * 1.7 && lvl < 5 ? 2 : 1", "avg > want * 1.35 && lvl < 5 ? 2 : 1"], ["Shadows go last, because a world without them looks flat", "Shadows are never switched off, only drawn less often (0: every third time)"]]);
