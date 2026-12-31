const fs = require('fs'); let s = fs.readFileSync('src/sky.js', 'utf8'); const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('not once: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
rep("vec4 land( float k ) { return texture2D( uHills, vec2( vAt.x, ( k + clamp( vAt.y, 0.012, 0.988 ) ) / 3.0 ) ); }", `uniform sampler2D uStone;
// the painted far land is stretched to twice its size on a phone: the ground's own rock lies over it, breaks up the light and gives the snow a sharp edge
vec4 land( float k ) { vec4 a = texture2D( uHills, vec2( vAt.x, ( k + clamp( vAt.y, 0.012, 0.988 ) ) / 3.0 ) ); float d = texture2D( uStone, vec2( vAt.x * 66.0, vAt.y * 2.1 ) ).b - 0.5, up = smoothstep( 0.2, 0.45, a.g );
  return vec4( a.r * ( 1.0 + d * mix( 0.5, 1.1, up ) ), a.g, mix( a.b, smoothstep( 0.34, 0.66, a.b + d * 0.6 ), up ), a.a ); }`);
rep("uHills: v(picture(HILLS)) }", "uHills: v(picture(HILLS)), uStone: { get value() { return groundTex; } } }"); rep("import { EVE, HR } from './hours.js';", "import { EVE, HR } from './hours.js';\nimport { groundTex } from './nature.js';"); fs.writeFileSync('src/sky.js', s);
