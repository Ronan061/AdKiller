// Animals drawn many at a time: a flock is one draw near and one far. Coats, fur, feathers and every move are worked out on the graphics card
// from a few numbers for each animal, so a yard full of them costs the processor next to nothing. Shapes: beasts-assets.js.
import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshDepthMaterial, MeshLambertMaterial, RGBADepthPacking, Vector3 } from 'three';
import { unzip } from './village.js';
import { BEASTS, BEAST_PACK, BEAST_SIZE } from './beasts-assets.js';

let bytes = null; const shapes = {};
function shape(name) {
  if (shapes[name]) return shapes[name]; const B = bytes || (bytes = unzip(BEAST_PACK, BEAST_SIZE)), r = BEASTS.find((e) => e[0] === name), [, lo, hi, head, leg, tail, lv] = r, u16 = (o, n, w) => { const a = new Uint16Array(n * w); for (let k = 0; k < w; k++) for (let i = 0; i < n; i++) a[i * w + k] = B[o + k * 2 * n + i] | (B[o + (k * 2 + 1) * n + i] << 8); return a; };
  const geos = lv.map(([m, n, a, b, c]) => {
    const g = new BufferGeometry(), q = u16(a, m, 3), p = new Float32Array(m * 3), nor = new Int8Array(m * 4), col = new Uint8Array(m * 4), mv = new Uint8Array(m * 4); for (let i = 0; i < m; i++) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = lo[k] + (q[i * 3 + k] / 65535) * (hi[k] - lo[k]); nor[i * 4 + k] = (B[b + k * m + i] << 24) >> 24; col[i * 4 + k] = B[b + (3 + k) * m + i]; } col[i * 4 + 3] = B[b + 6 * m + i]; mv[i * 4] = B[b + 7 * m + i]; mv[i * 4 + 1] = B[b + 8 * m + i]; }
    const code = u16(c, n, 1), ix = new Uint16Array(n); let top = 0; for (let i = 0; i < n; i++) { ix[i] = top - code[i]; if (!code[i]) top++; }
    g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(nor, 4, true)); g.setAttribute('skinC', new BufferAttribute(col, 4, true)); g.setAttribute('move', new BufferAttribute(mv, 4)); g.setIndex(new BufferAttribute(ix, 1)); return g;
  });
  return (shapes[name] = { geos, head, leg, tail, tall: hi[1], long: hi[2] - lo[2] });
}
// aBeast: where it is in its stride, how fast it walks (0 to 1), how far the head is down (0 to 1), which way it looks. aCoat: a number of its own
const MOVES = `attribute vec4 aBeast; attribute vec4 move; uniform vec3 uHead; uniform vec4 uLeg; uniform vec3 uTail; uniform float uTime, uDown;
  vec3 turnX( vec3 p, vec3 c, float a ) { p -= c; float s = sin( a ), k = cos( a ); return c + vec3( p.x, p.y * k - p.z * s, p.y * s + p.z * k ); }
  vec3 turnY( vec3 p, vec3 c, float a ) { p -= c; float s = sin( a ), k = cos( a ); return c + vec3( p.x * k + p.z * s, p.y, p.z * k - p.x * s ); }
  vec3 turnZ( vec3 p, vec3 c, float a ) { p -= c; float s = sin( a ), k = cos( a ); return c + vec3( p.x * k - p.y * s, p.x * s + p.y * k, p.z ); }
  vec3 beast( vec3 p, float line ) { // line: 0 for a direction, which turns but does not shift
    float part = move.x, w = move.y / 255.0; vec3 q = p; float st = aBeast.x;
    if ( part > 0.5 && part < 1.5 ) { float up = smoothstep( 0.0, 1.0, w ); q = turnX( q, uHead * line, up * ( aBeast.z * uDown + 0.05 * sin( st * 2.0 ) * aBeast.y + 0.03 * sin( uTime * 1.1 + aBeast.x ) ) ); q = turnY( q, uHead * line, up * aBeast.w ); }
    else if ( part > 1.5 && part < 5.5 ) { bool back = part > 3.5; float side = part < 2.5 || ( back && part < 4.5 ) ? 0.0 : 3.1416, a = st + side + ( back ? 1.9 : 0.0 ); vec3 hip = vec3( 0.0, uLeg.x, back ? uLeg.w : uLeg.z ), knee = vec3( 0.0, uLeg.y, hip.z );
      float low = smoothstep( uLeg.y + 0.12 * uLeg.x, uLeg.y - 0.12 * uLeg.x, position.y ); q = turnX( q, knee * line, low * w * aBeast.y * ( back ? 0.55 : 0.75 ) * max( 0.0, cos( a ) ) ); q = turnX( q, hip * line, w * aBeast.y * 0.42 * sin( a ) ); }
    else if ( part > 5.5 ) { q = turnZ( q, uTail * line, w * 0.22 * sin( uTime * 1.7 + aBeast.x * 3.0 ) * smoothstep( 0.0, 0.6, sin( uTime * 0.31 + aBeast.x ) ) ); }
    return q; }
`;
const NOISE = `float h3( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
  float n3( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( h3( i ), h3( i + vec3( 1, 0, 0 ) ), f.x ), mix( h3( i + vec3( 0, 1, 0 ) ), h3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( h3( i + vec3( 0, 0, 1 ) ), h3( i + vec3( 1, 0, 1 ) ), f.x ), mix( h3( i + vec3( 0, 1, 1 ) ), h3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
`;
const COATS = {
  cow: `float pt = n3( vRest * vec3( 2.6, 2.3, 1.9 ) + vOwn * 40.0 ) + 0.16 * ( n3( vRest * 9.0 + vOwn * 9.0 ) - 0.5 ) + 0.1 * smoothstep( 1.05, 1.35, vRest.z ) - 0.1 * smoothstep( 0.5, 0.1, vRest.y ); float hair = n3( vRest * vec3( 46.0, 26.0, 13.0 ) ) - 0.5 + 0.7 * ( n3( vRest * vec3( 130.0, 80.0, 34.0 ) ) - 0.5 );
      vec3 coat = mix( vCoatA, vCoatB, smoothstep( 0.505, 0.53, pt + 0.05 * hair ) ) * ( 1.0 + 0.32 * hair );`,
  sheep: `float curl = n3( vRest * 30.0 ), fine = n3( vRest * 75.0 ); vec3 coat = vCoatA * ( 0.98 + 0.42 * curl + 0.18 * fine );`,
  hen: `float row = vRest.z * 62.0 + vRest.y * 26.0, f = fract( row ), cl = vRest.x * 48.0 + 9.0 + mod( floor( row ), 2.0 ) * 0.5, e = abs( fract( cl ) - 0.5 ) * 2.0; float edge = smoothstep( 0.35, 0.05, f + 0.35 * e * e ) * step( vRest.y, 0.33 ); vec3 coat = mix( vCoatA, vCoatB, max( edge * 0.8, smoothstep( 0.26, 0.31, vRest.y + 0.02 * n3( vRest * 60.0 ) ) * 0.6 ) ) * ( 0.98 + 0.46 * n3( vRest * vec3( 90.0, 60.0, 25.0 ) ) );`,
};
// small bumps in the coat, felt by the light: wool in curls, short hair along the body, feathers in rows
const RELIEF = { cow: 'n3( vRest * vec3( 60.0, 34.0, 16.0 ) ) * 0.004', sheep: '( n3( vRest * 26.0 ) + 0.5 * n3( vRest * 55.0 ) ) * 0.016', hen: 'abs( fract( vRest.z * 62.0 + vRest.y * 26.0 ) - 0.5 ) * smoothstep( 0.34, 0.3, vRest.y ) * 0.002' };
const paints = {};
function paint(name, time) {
  if (paints[name]) return paints[name]; const S = shape(name), u = { uHead: { value: new Vector3(...S.head) }, uLeg: { value: { x: S.leg[0], y: S.leg[1], z: S.leg[2], w: S.leg[3] > 5 ? S.leg[2] : S.leg[3] } }, uTail: { value: new Vector3(...S.tail) }, uTime: time, uDown: { value: { cow: 1.25, sheep: 1.6, hen: 1.9 }[name] || 1 } };
  const m = new MeshLambertMaterial({ color: 0xffffff }), hook = (sh, looks) => {
    Object.assign(sh.uniforms, u); sh.vertexShader = MOVES + (looks ? 'attribute vec4 skinC; attribute vec3 aCoatA, aCoatB; attribute float aOwn; varying vec4 vSkinC; varying vec3 vRest, vCoatA, vCoatB; varying float vOwn;\n' : '\n') + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = beast( position, 1.0 );' + (looks ? ' vSkinC = skinC; vRest = position; vCoatA = aCoatA; vCoatB = aCoatB; vOwn = aOwn;' : '')).replace('#include <beginnormal_vertex>', 'vec3 objectNormal = beast( normal, 0.0 );');
    if (looks) sh.fragmentShader = 'varying vec4 vSkinC; varying vec3 vRest, vCoatA, vCoatB; varying float vOwn;\n' + NOISE + sh.fragmentShader.replace('#include <color_fragment>', `{ ${COATS[name]} vec3 c = vSkinC.rgb * vSkinC.rgb; diffuseColor.rgb = mix( c * ( 0.9 + 0.2 * n3( vRest * 60.0 ) ), c * coat, vSkinC.a ); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float hh = ${RELIEF[name]} * vSkinC.a; vec3 px = dFdx( vViewPosition ), py = dFdy( vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( hh ) * r1 + dFdy( hh ) * r2 ); normal = normalize( abs( dt ) * normal - gr ); }`);
  };
  m.onBeforeCompile = (sh) => hook(sh, true); m.customProgramCacheKey = () => 'beast-' + name; const d = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: DoubleSide }); d.onBeforeCompile = (sh) => hook(sh, false); d.customProgramCacheKey = () => 'beastd-' + name;
  return (paints[name] = { m, d });
}
// a flock of up to n; each animal is { x, y, z, ry, size, stride, walk, down, look, coat: [a, b], own }. draw() sorts them into near and far
export function flock(name, n, time, parent) {
  const S = shape(name), { m, d } = paint(name, time), M = new Matrix4(), C = new Color(), lods = S.geos.map((g0, l) => {
    const g = new BufferGeometry(); g.index = g0.index; for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); const at = (k, w) => { const a = new InstancedBufferAttribute(new Float32Array(n * w), w); g.setAttribute(k, a); return a; }, o = { life: at('aBeast', 4), a: at('aCoatA', 3), b: at('aCoatB', 3), own: at('aOwn', 1) };
    const mesh = new InstancedMesh(g, m, n); mesh.name = 'beast'; mesh.customDepthMaterial = d; mesh.castShadow = !l; mesh.receiveShadow = !l; mesh.frustumCulled = false; mesh.count = 0; mesh.visible = false; parent.add(mesh); return Object.assign(o, { mesh });
  });
  const near = S.tall * 14, far = Math.max(60, S.tall * 95);
  return { lods, list: [], draw(cx, cy, cz, share = 1) {
    const k = [0, 0]; for (const e of this.list) { const q = Math.hypot(e.x - cx, e.y - cy, e.z - cz); if (q > far * share) continue; const l = q < near ? 0 : 1, L = lods[l], i = k[l]++, s = e.size, c = Math.cos(e.ry) * s, t = Math.sin(e.ry) * s; M.set(c, 0, t, e.x, 0, s, 0, e.y, -t, 0, c, e.z, 0, 0, 0, 1); L.mesh.setMatrixAt(i, M); L.life.setXYZW(i, e.stride, e.walk, e.down, e.look); C.set(e.coat[0]); L.a.setXYZ(i, C.r, C.g, C.b); C.set(e.coat[1]); L.b.setXYZ(i, C.r, C.g, C.b); L.own.setX(i, e.own); }
    lods.forEach((L, l) => { L.mesh.count = k[l]; L.mesh.visible = k[l] > 0; if (k[l]) { L.mesh.instanceMatrix.needsUpdate = L.life.needsUpdate = L.a.needsUpdate = L.b.needsUpdate = L.own.needsUpdate = true; } });
  } };
}
export const beastSize = (name) => shape(name).tall;
