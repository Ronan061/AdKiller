// Fires that burn: cards that turn to the camera, with gas that rises, bends and is worn away toward its tips. Every fire of a place is one mesh.
// Used by the camps and the beacon (world.js), torches, bowls and candles underground (cavern.js) and Frostwatch (frostwatch-art.js).
// Only what frost-city.js puts in window.__LRT may be imported from three here: Frostwatch's own file uses this too. 5, 201, 205: custom blending, one, one minus alpha
import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Sphere, Vector3 } from 'three';
export const fireTime = { value: 0 }, WARM = [[1.0, 0.2, 0.016], [1.0, 0.62, 0.17]];
const mats = new Map(), hash = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };
function paint(time) {
  if (mats.has(time)) return mats.get(time);
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 205, uniforms: { uT: time },
    vertexShader: `uniform float uT; attribute vec4 q; attribute vec2 s; attribute vec3 a, b; varying vec2 vQ; varying vec3 vA, vB; varying vec3 vS;
      void main() { vQ = q.xy; vA = a; vB = b; vec4 w = modelMatrix * vec4( position, 1.0 ); vec3 r = normalize( vec3( viewMatrix[0][0], 0.0, viewMatrix[2][0] ) ), c = vec3( viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1] ), u = normalize( mix( vec3( 0.0, 1.0, 0.0 ), c, 0.3 ) );
        vec3 to = cameraPosition - w.xyz; float d = length( to ); w.xyz += r * q.x * q.z * 0.5 + u * q.y * q.w * ( abs( s.y - 0.25 ) < 0.1 ? smoothstep( 0.0, 0.8, sin( uT * 0.6 + s.x * 44.0 ) ) : 1.0 ) + to / d * min( q.z * 0.3, d * 0.3 ); vS = vec3( s, q.w / q.z ); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uT; varying vec2 vQ; varying vec3 vA, vB, vS;
      float h( vec2 p ) { p = 50.0 * fract( p * 0.3183099 + vec2( 0.71, 0.113 ) ); return fract( p.x * p.y * ( p.x + p.y ) ); }
      float n( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + vec2( 1, 1 ) ), f.x ), f.y ); }
      void main() { float y = vQ.y, z = vS.x * 37.0, t = mod( uT * ( 0.85 + 0.3 * vS.x ), 200.0 ); vec2 p = vec2( vQ.x, y * vS.z * 2.0 );
        if ( vS.y > 0.5 ) { float g = n( p * vec2( 1.3, 0.8 ) + vec2( z, - t * 0.7 ) ), k = n( p * 2.7 + vec2( z + 5.0, - t * 1.1 ) ), e = 1.0 - smoothstep( 0.05 + 0.2 * y, 0.3 + 0.42 * y, abs( vQ.x + ( g - 0.5 ) * 0.7 * y ) ); float o = e * smoothstep( 0.25, 0.75, g * 0.6 + k * 0.4 ) * smoothstep( 0.0, 0.25, y ) * ( 1.0 - smoothstep( 0.35, 1.0, y ) ) * 0.34; gl_FragColor = vec4( vec3( 0.1, 0.095, 0.1 ) * o, o ); }
        else {
          float big = n( vec2( p.x * 0.9 + z, p.y * 0.8 - t * 1.9 ) ), mid = n( vec2( p.x * 2.1 + z * 1.7, p.y * 1.5 - t * 3.1 ) ), fine = n( vec2( p.x * 4.6 + z, p.y * 2.6 - t * 4.7 ) );
          float x = vQ.x + ( big - 0.5 ) * 1.15 * y + ( mid - 0.5 ) * 0.5 * y, w = 0.66 * pow( max( 0.0, 1.0 - y ), 0.72 ) * smoothstep( -0.06, 0.16, y ), d = w - abs( x );
          float worn = d - ( mid * 0.62 + fine * 0.38 - 0.3 ) * ( 0.1 + 0.62 * y ), o = smoothstep( 0.0, 0.13, worn ), heat = clamp( worn * 2.5 + ( 0.3 - y ) * 0.5 + ( fine - 0.5 ) * 0.25, 0.0, 1.0 );
          vec3 c = mix( vA * vec3( 0.72, 0.42, 0.5 ), vA * 1.15, smoothstep( 0.0, 0.3, heat ) ); c = mix( c, vB * 1.12, smoothstep( 0.28, 0.8, heat ) );
          o *= smoothstep( 0.0, 0.07, y ); gl_FragColor = vec4( c * o, o * mix( 0.6, 0.94, heat ) ); }
        #include <colorspace_fragment>
      }` });
  mats.set(time, m); return m;
}
// list: [x, y, z of its foot, width, height, [outer colour, inner colour], how many cards, how much smoke above it (0 none; -1: no smoke, and it flares up and sinks again)]
export function blaze(list, time = fireTime) {
  if (!list.length) return null; const P = [], Q = [], S = [], A = [], B = [], I = [], lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; let n = 0;
  const card = (x, y, z, w, h, c, kind, seed) => { for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(x, y, z); Q.push(i, j, w, h); S.push(seed, kind); A.push(...c[0]); B.push(...c[1]); } const v = n * 4; I.push(v, v + 1, v + 2, v, v + 2, v + 3); n++; [x, y, z].forEach((e, q) => { lo[q] = Math.min(lo[q], e - w); hi[q] = Math.max(hi[q], e + (q === 1 ? h : w)); }); };
  list.forEach(([x, y, z, w, h, c = WARM, cards = 1, smoke = 0], i) => { const s = hash(i * 7 + Math.round((x + z) * 3)); if (smoke > 0) card(x, y + h * 0.55, z, w * 1.7, h * 2.6 * smoke, c, 1, s); for (let k = 0; k < cards; k++) { const a = (k / Math.max(1, cards - 1)) * 6.283 + s * 6, d = k ? w * 0.26 : 0, q = k ? 0.52 + 0.3 * hash(i * 5 + k) : 1; card(x + Math.cos(a) * d, y, z + Math.sin(a) * d, w * (k ? 0.66 : 1), h * q, c, smoke < 0 ? 0.25 : 0, smoke < 0 ? s : hash(i * 13 + k + s * 9)); } });
  const g = new BufferGeometry(); for (const [k, L, e] of [['position', P, 3], ['q', Q, 4], ['s', S, 2], ['a', A, 3], ['b', B, 3]]) g.setAttribute(k, new BufferAttribute(new Float32Array(L), e)); g.setIndex(I);
  const c = new Vector3((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2); g.boundingSphere = new Sphere(c, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 + 0.2);
  const m = new Mesh(g, paint(time)); m.renderOrder = 4; m.name = 'fire'; return m;
}
