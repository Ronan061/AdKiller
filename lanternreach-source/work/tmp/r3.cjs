const fs = require('fs'); let s = fs.readFileSync('src/nature.js', 'utf8'); for (const [a, b] of [
 ["float way = texture2D( uRoad,", "float lush = smoothstep( 0.8, 1.0, vColor.g / max( vColor.r, 0.001 ) ), way = texture2D( uRoad,"],
 ["+ ( dA.g - 0.5 ) * 1.1 + ( dB.g - 0.5 ) * 1.5 + ( dC.r", "+ mix( ( dB.r - 0.5 ) * 0.9, ( dA.g - 0.5 ) * 1.1 + ( dB.g - 0.5 ) * 1.5, lush ) + ( dC.r"],
 ["its edge wanders in and out", "its edge wanders in and out, with blades only where grass grows"],
 ["smoothstep( 1.5, 2.9, way )", "smoothstep( mix( 1.0, 1.5, lush ), mix( 3.4, 2.9, lush ), way )"]]) { if (s.split(a).length !== 2) throw new Error(a); s = s.replace(a, () => b); } fs.writeFileSync('src/nature.js', s);
