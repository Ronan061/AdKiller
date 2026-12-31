// Draws a city made with city-build.js: one mesh a slice, one paint for all of it. The lamps' light was worked out ahead, so it costs nothing while you play.
import { BufferAttribute, BufferGeometry, CircleGeometry, Group, Sphere, Vector3, Mesh, MeshBasicMaterial, MeshLambertMaterial, ShaderMaterial, Vector4 } from 'three';
import { TILES, TNAMES } from './city-build.js';
export function cityPaint(map, map2, lit, time, trims = null, eve = null) { // eve: { tone, near, at }, the evening's light for a town under the open sky. map: the city's own sheet of stone and cloth; map2: the house sheet every town uses. trims: [from, to], small pieces that thin out between these distances
  const R = TNAMES.map((n) => { const [, x, y, w, h] = TILES[n], one = TILES[n][5] === 1 ? 0 : 0.6; return new Vector4((x + one) / 1024, (y + one) / 1024, (w - one * 2) / 1024, (h - one * 2) / 1024); }), S = TNAMES.map((n) => new Vector4(1 / TILES[n][5], 1 / TILES[n][6], TILES[n][0], 0));
  const m = lit ? new MeshLambertMaterial({ map }) : new MeshBasicMaterial({ map });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.map2 = { value: map2 }; sh.uniforms.uT = time; sh.uniforms.uR = { value: R }; sh.uniforms.uS = { value: S };
    // Which picture a wall wears is looked up once a corner, not once a dot, and the size of picture it needs is worked out here: asking the graphics card to do that took half of all the time in the streets
    sh.vertexShader = `uniform float uT; uniform vec4 uR[${R.length}]; uniform vec4 uS[${R.length}]; attribute vec4 cityC; attribute vec2 cityT; varying vec3 vC; varying vec2 vT; flat varying vec4 vR; flat varying vec3 vS;\n${eve ? 'varying float vOwn; varying vec3 vCw;\n' : ''}` + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vC = cityC.rgb * 4.0; vT = cityT; float cityK = cityC.a * 65535.0; ' + (eve ? 'vOwn = 0.0; vCw = ( modelMatrix * vec4( position, 1.0 ) ).xyz; ' : '') + 'if ( cityK > 127.5 ) { cityK -= 128.0;' + (eve ? ' vOwn = 1.0;' : '') + ' } if ( cityK > 63.5 ) { cityK -= 64.0; vC *= 0.92 + 0.1 * sin( uT * 7.0 + position.x * 3.0 + position.y * 2.0 ) + 0.07 * sin( uT * 11.3 + position.z * 5.0 ); vT.y += uT * 0.7; } vR = uR[ int( cityK + 0.5 ) ]; vS = uS[ int( cityK + 0.5 ) ].xyz;'); // fire and molten iron
    sh.fragmentShader = `uniform sampler2D map2; varying vec3 vC; varying vec2 vT; flat varying vec4 vR; flat varying vec3 vS;\n` + sh.fragmentShader.replace('#include <map_pars_fragment>', `#include <map_pars_fragment>
      vec3 cityDot( vec2 q, float l ) { vec2 f = fract( q ), u = vec2( vR.x + vR.z * f.x, 1.0 - vR.y - vR.w * ( 1.0 - f.y ) ); if ( vS.z < 0.5 ) return textureLod( map, u, l ).rgb; return textureLod( map2, u, l ).rgb; }`).replace('#include <map_fragment>', `{
      vec2 q = vT * vS.xy, dx = dFdx( q ), dy = dFdy( q ); float a = length( dx * vR.zw ), b = length( dy * vR.zw ), big = max( a, b ), wee = min( a, b ); vec3 t;
      if ( wee < big * 0.62 ) { vec2 w = ( a > b ? dx : dy ) * 0.25; float l = log2( clamp( max( wee, big * 0.48 ), 0.001, 0.012 ) * 1024.0 ); t = ( cityDot( q - w, l ) + cityDot( q + w, l ) ) * 0.5; } // seen from the side: two reads keep it sharp
      else t = cityDot( q, log2( clamp( big * 0.97, 0.001, 0.012 ) * 1024.0 ) );
      ${eve ? `vec3 li = uTone; if ( uEve > 0.0 ) { for ( int i = 0; i < 8; i ++ ) if ( uNear[ i ].w > 0.0 ) { float d = distance( uNear[ i ].xyz, vCw ); li += vec3( 1.0, 0.62, 0.30 ) * uNear[ i ].w * 3.6 / ( 1.0 + d * d * 0.11 ) * ( 1.0 - smoothstep( 12.0, 18.0, d ) ); } } diffuseColor.rgb *= t * vC * mix( li, vec3( 0.8 + 0.5 * uEve ), vOwn );` : 'diffuseColor.rgb *= t * vC;'} }`);
    if (eve) { sh.uniforms.uTone = eve.tone; sh.uniforms.uEve = eve.lamp; sh.uniforms.uNear = eve.near; sh.fragmentShader = 'uniform vec3 uTone; uniform float uEve; uniform vec4 uNear[ 8 ]; varying float vOwn; varying vec3 vCw;\n' + sh.fragmentShader; }
    if (trims) { sh.vertexShader = 'varying vec3 vOff;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vOff = mvPosition.xyz;');
      sh.fragmentShader = 'varying vec3 vOff;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n { float o = ( length( vOff ) - ${trims[0].toFixed(1)} ) / ${(trims[1] - trims[0]).toFixed(1)}; if ( o > 0.0 && fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( 0.06711056, 0.00583715 ) ) ) ) < o ) discard; }`); }
  if (lit) sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', 'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, 0.74 * smoothstep( fogNear, fogFar, vFogDepth ) );');
  }; m.customProgramCacheKey = () => 'cityc' + (lit ? 1 : 0) + R.length + (trims ? 't' + trims : '') + (eve ? 'e' : ''); return m;
}
// parts to meshes; light: three sqrt-coded bytes a point, in the order the parts were made (see city/bake.mjs)
export function* citySteps(parts, light, paint, outside, gain = 1, last = parts.length - 1, trims = null) { // the last part is the hill outside, in daylight (-1: there is none). trims: {upto, size, paint}: pieces smaller than size hang on a mesh of their own, so they can be left out far away
  const g = new Group(); let at = 0;
  for (const [k, p] of parts.entries()) { const n = p.k.length, day = k === last, c = new Uint16Array(n * 4), geo = new BufferGeometry();
    for (let i = 0; i < n; i++) { const e = p.g[i]; for (let q = 0; q < 3; q++) { const l = day ? 1 : (light[at + i * 3 + q] / 255) ** 2 * 2.5; c[i * 4 + q] = Math.min(65535, Math.max(0, p.c[i * 3 + q] * (e + (1 - e) * l) * gain * 16383)); } c[i * 4 + 3] = p.k[i] + (p.g[i] >= 0.5 ? 128 : 0) + (p.g[i] === 1 && p.c[i * 3] > 0.85 && p.c[i * 3 + 2] < 0.2 ? 64 : 0); } at += n * 3;
    geo.setAttribute('position', new BufferAttribute(new Float32Array(p.p), 3)); geo.setAttribute('cityT', new BufferAttribute(new Float32Array(p.t), 2)); geo.setAttribute('cityC', new BufferAttribute(c, 4, true));
    if (day) { const b = new Int8Array(n * 4); for (let i = 0; i < n; i++) for (let q = 0; q < 3; q++) b[i * 4 + q] = Math.round(p.n[i * 3 + q] * 127); geo.setAttribute('normal', new BufferAttribute(b, 4, true)); }
    geo.setIndex(new BufferAttribute(n > 65535 ? new Uint32Array(p.i) : new Uint16Array(p.i), 1)); geo.computeBoundingSphere(); const m = new Mesh(geo, day ? outside : paint); m.name = day ? 'cityHill' : 'city' + k; g.add(m); yield;
    if (trims && k < trims.upto) { const P = p.p, big = [], small = []; for (let i = 0; i < p.i.length; i += 3) { let e = 0; for (let q = 0; q < 3; q++) { const a = p.i[i + q] * 3, b = p.i[i + ((q + 1) % 3)] * 3; e = Math.max(e, (P[a] - P[b]) ** 2 + (P[a + 1] - P[b + 1]) ** 2 + (P[a + 2] - P[b + 2]) ** 2); } (e > trims.size ** 2 ? big : small).push(p.i[i], p.i[i + 1], p.i[i + 2]); }
      const T = n > 65535 ? Uint32Array : Uint16Array, geo2 = new BufferGeometry(); for (const q in geo.attributes) geo2.setAttribute(q, geo.attributes[q]); geo.setIndex(new BufferAttribute(new T(big), 1)); geo2.setIndex(new BufferAttribute(new T(small), 1)); geo2.boundingSphere = geo.boundingSphere; const f = new Mesh(geo2, trims.paint); f.name = 'cityTrim'; m.add(f); yield; } }
  return g;
}
// a pool of lava: slow dark crust with bright cracks between the plates
export function lava(r, time) {
  const m = new ShaderMaterial({ uniforms: { uT: time }, vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: `uniform float uT; varying vec2 vP; vec2 h( vec2 p ) { return fract( sin( vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) ) ) * 43758.5453 ); }
      float n( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ).x, h( i + vec2( 1, 0 ) ).x, f.x ), mix( h( i + vec2( 0, 1 ) ).x, h( i + vec2( 1, 1 ) ).x, f.x ), f.y ); }
      void main() { vec2 p = vP * 0.55 + vec2( uT * 0.03, uT * 0.02 ); p += 0.35 * vec2( n( p * 2.0 + uT * 0.06 ), n( p * 2.0 + 7.0 - uT * 0.05 ) ); vec2 g = floor( p ), f = fract( p ); float a = 8.0, b = 8.0;
        for ( int j = -1; j <= 1; j++ ) for ( int i = -1; i <= 1; i++ ) { vec2 o = vec2( float( i ), float( j ) ), q = o + 0.5 + 0.42 * sin( uT * 0.12 + 6.2831 * h( g + o ) ) - f; float d = dot( q, q ); if ( d < a ) { b = a; a = d; } else if ( d < b ) b = d; }
        float e = sqrt( b ) - sqrt( a ), k = smoothstep( 0.02, 0.42, e + ( n( p * 5.0 ) - 0.5 ) * 0.2 ); vec3 c = mix( vec3( 1.0, 0.72, 0.2 ) * 1.25, vec3( 0.95, 0.24, 0.02 ), smoothstep( 0.0, 0.45, k ) ); c = mix( c, vec3( 0.16, 0.035, 0.012 ), smoothstep( 0.4, 1.0, k ) * 0.9 );
        gl_FragColor = vec4( c, 1.0 );
        #include <colorspace_fragment>
      }` });
  return new Mesh(new CircleGeometry(r, 40).rotateX(-Math.PI / 2), m);
}
// sparks and smoke in one go: spots are [x, y, z, how far they rise, spread, how many, 0 sparks or 1 smoke]
export function embers(spots, time) {
  const P = [], Q = [], S = [], I = [], hash = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); }; let n = 0;
  for (const [x, y, z, h, w, m, k] of spots) for (let j = 0; j < m; j++, n++) { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x, y, z); Q.push(a, b, h, w); S.push(hash(n), hash(n + 0.37), (j + hash(n + 7) * 0.6) / m, k); } const v = n * 4; I.push(v, v + 1, v + 2, v, v + 2, v + 3); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('q', new BufferAttribute(new Float32Array(Q), 4)); g.setAttribute('s', new BufferAttribute(new Float32Array(S), 4)); g.setIndex(I); g.boundingSphere = new Sphere(new Vector3(0, 16, 0), 34);
  const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 205, uniforms: { uT: time }, vertexShader: `uniform float uT; attribute vec4 q, s; varying vec4 vC; varying vec2 vQ;
      void main() { vQ = q.xy; float k = s.w, t = fract( s.z + uT * mix( 0.16 + 0.2 * s.x, 0.055, k ) ), a = s.x * 6.283 + k * uT * 0.05; vec3 p = position; p.y += q.z * mix( t, sqrt( t ), 0.3 );
        p.xz += vec2( cos( a ), sin( a ) ) * q.w * ( sqrt( s.y ) + t * 0.7 ) + vec2( sin( uT * 1.3 + s.x * 40.0 ), cos( uT * 1.1 + s.y * 50.0 ) ) * mix( 0.22, 0.5, k ) * t; float z = mix( 0.05 + 0.05 * s.y, 1.1 + 3.4 * t, k );
        vec4 v = modelViewMatrix * vec4( p, 1.0 ); v.xy += q.xy * z; gl_Position = projectionMatrix * v; float f = sin( min( 1.0, t * 1.04 ) * 3.1416 );
        vC = mix( vec4( vec3( 1.0, 0.42 - 0.25 * t, 0.05 ) * f * ( 0.6 + 0.4 * sin( uT * 9.0 + s.x * 60.0 ) ), 0.0 ), vec4( mix( vec3( 0.42, 0.16, 0.06 ), vec3( 0.075, 0.07, 0.09 ), min( 1.0, t * 1.6 ) ), 1.0 ) * f * 0.3, k ); }`,
    fragmentShader: 'varying vec4 vC; varying vec2 vQ; void main() { float d = max( 0.0, 1.0 - dot( vQ, vQ ) ); gl_FragColor = vC * d;\n#include <colorspace_fragment>\n }' })); m.renderOrder = 8; m.name = 'embers'; return m;
}
export const FORGE_EMBERS = (F, M) => { const o = [[0, M + 28, 0, 9, 2.6, 26, 0], [0, M + 28, 0, 10, 2, 9, 1]]; for (let k = 0; k < 4; k++) { const a = ((F.a + 90 * k) * Math.PI) / 180, b = a + Math.PI / 8 + 0, c = Math.cos(a), s = Math.sin(a); o.push([c * 8, M + 1.4, s * 8, 6.5, 1.3, 9, 0], [Math.cos(a + Math.PI / 4) * 10.4, M - 0.5, Math.sin(a + Math.PI / 4) * 10.4, 5, 1.6, 7, 0], [Math.cos(b) * 6.3, M + 30.4, Math.sin(b) * 6.3, 7, 0.4, 3, 1]); } return o; };
