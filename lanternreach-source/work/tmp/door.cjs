const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/main.js', [
  ["sun.castShadow = !!shadowsOn && u < 0.5;", "sun.castShadow = !!shadowsOn; sun.shadow.intensity = u < 0.5 ? 1 : 0; // underground the shadows are made clear, not switched off: that would make every paint anew, a stop of half a second at the door"],
  ["heroShadow.material.opacity = sun.castShadow ? 0.5 :", "heroShadow.material.opacity = sun.castShadow && sun.shadow.intensity ? 0.5 :"],
  ["sun.shadow.autoUpdate = k === 1; if (k > 1 && beatN % k === 0)", "const seen = sun.shadow.intensity > 0; sun.shadow.autoUpdate = seen && k === 1; if (seen && k > 1 && beatN % k === 0)"],
]);
edit('src/sun-city.js', [["if (k > 0.5) sun.castShadow = false;", "if (k > 0.5) sun.shadow.intensity = 0;"]]);
