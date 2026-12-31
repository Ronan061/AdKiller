// The wild creatures as smooth, sculpted bodies in place of balls and sticks. They hang on the same joints as before, so every step, bite and fall
// the game already plays moves them; only the knees are new. Colours come from the pieces they replace, so each kind of wolf, boar or bear keeps its own.
import { BufferAttribute, BufferGeometry, Color, Matrix4, Group, MeshLambertMaterial, Skeleton, SkinnedMesh, Sphere, Vector3 } from 'three';
import { farther } from './far.js';
import { unzip } from './village.js';
import { joint } from './gait.js';
import { WILD, WILD_PACK, WILD_SIZE } from './wild-assets.js';

// for each shape: how many pieces it was made of, which of them gives each colour (body, dark, light, extra, horn, skin, black), then the eyes. A list of three is a mix of two; a string is a colour of its own.
// j: the joint for each moving part of the sculpt (left one first), where it is not a beast on four legs
const FOUR = { 1: ['head'], 2: ['legs', 0, 1], 3: ['legs', 2, 3], 4: ['tail'] }, BUG = { 1: ['head'], 2: ['legs', 0, 1], 3: ['legs', 2, 3], 5: ['legs', 4, 5], 6: ['legs', 6, 7], 7: ['arms', 0, 1], 4: ['sting'] }, MAN = { 1: ['head'], 2: ['legs', 0, 1], 3: ['legs', 2, 3], 7: ['arms', 0, 1] };
const KINDS = {
  boar: { n: 16, coat: 'fur', c: [2, 1, [2, 14, 0.35], 0, 14, 0, '#0c0a09'], eye: 15 },
  wolf: { n: 17, fine: 0.8, coat: 'fur', c: [13, 1, 0, 14, '#d8cfc0', 1, '#0d0c0c'], eye: 16 },
  frostwolf: { of: 'wolf', n: 17, fine: 0.8, coat: 'fur', c: [13, 1, 0, 14, '#d8cfc0', 1, '#0d0c0c'], eye: 16 },
  stag: { n: 23, fine: 0.42, coat: 'fur', c: [0, 3, 1, 0, 4, 3, '#0d0c0c'], eye: 22 },
  bear: { n: 14, coat: 'fur', c: [10, 3, [10, '#ffffff', 0.25], 11, '#2a2420', 0, '#0d0c0c'], eye: 13 },
  toad: { n: 9, coat: 'skin', c: [4, 5, 0, 5, '#e6dcc0', 4, '#100f0b'], eye: 7 },
  lurker: { n: 9, coat: 'skin', c: [4, 5, 0, 5, '#e6dcc0', 4, '#1c0f0c'], eye: 7 },
  beetle: { n: 11, coat: 'shell', c: [0, 1, 0, 8, 1, 1, '#0c0a09'], eye: 10, j: BUG },
  spinner: { n: 21, coat: 'fur', c: [17, 1, [17, '#ffffff', 0.2], 18, 20, 17, '#0c0a0a'], eye: 19, j: BUG },
  scorpion: { n: 33, coat: 'shell', c: [0, 7, 0, 11, 7, 7, '#0c0a09'], eye: 30, j: BUG },
  moth: { n: 13, coat: 'fur', c: [0, 4, [0, '#fff4dc', 0.5], 5, 0, 0, '#17110f'], eye: 12, j: { 1: ['head'], 2: ['wings', 0, 2], 3: ['wings', 1, 3] } },
  grubber: { n: 13, coat: 'skin', c: [0, [0, 11, 0.7], 1, 4, '#e6dcc0', [2, '#c86a4a', 0.35], '#1a100c'], eye: 7, j: MAN },
  rootling: { n: 8, fine: 0.8, coat: 'bark', c: [0, [0, '#1a120c', 0.45], 1, 2, 0, 2, '#0e0b08'], eye: 7, j: MAN },
  rootjaw: { n: 16, coat: 'bark', c: [0, 2, 1, 7, 2, 9, '#0e0b08'], eye: 13, j: MAN },
  ratkin: { coat: 'fur', c: [0, [0, '#120c0a', 0.55], 5, 6, '#e9dfc0', 1, '#0d0c0c'], eye: 0, j: { 1: ['head'], 2: ['legs', 0, 1], 7: ['arms', 0, 1], 4: ['tail'] }, keep: ratGear, wide: 1 },
  steed: { n: 21, fine: 0.6, coat: 'fur', c: [0, [0, 6, 0.7], 1, 3, 2, 1, '#0d0c0c'], eye: 19, keep: [14, 15, 16] },
  ridefrog: { n: 17, coat: 'skin', c: [7, 4, 0, 8, '#e6dcc0', 3, '#100f0b'], eye: 14, j: { 1: ['head'], 3: ['legs', 0, 1] }, keep: [9, 10, 11] },
  // these borrowed another creature's body until now
  bird: { n: 13, coat: 'fur', c: [0, 4, [0, '#fff4dc', 0.45], 5, '#3c3128', 0, '#17110f'], eye: '#f0b030', j: { 1: ['head'], 2: ['wings', 0, 2], 3: ['wings', 1, 3] } },
  bat: { n: 13, coat: 'fur', c: [0, 4, [0, '#fff4dc', 0.3], 5, '#e9dfc8', [0, '#d08a80', 0.5], '#17110f'], eye: 5, j: { 1: ['head'], 2: ['wings', 0, 2], 3: ['wings', 1, 3] } },
  wurm: { n: 9, coat: 'skin', c: [4, 5, 0, 5, '#e9dcb8', 4, '#1d0c0a'], eye: 7, j: { 1: ['head'] }, head: [0, 0.8, 0.12], sway: [-1.7, -1.2, -0.7, -0.2], z: 0.3, fit: 0.9, sink: 0.26 },
  serpent: { n: 9, coat: 'skin', c: [4, 5, 0, 5, '#efe6cc', 4, '#1d0c0a'], eye: 7, j: { 1: ['head'] }, head: [0, 0.75, 0], sway: [-1.9, -1.3, -0.75, -0.25], z: 0.3, fit: 0.95, sink: 0.05 },
};
const NAMED = { kite: 'bird', cliffkite: 'bird', harpy: 'bird', skreela: 'bird', bloodbat: 'bat', wurmling: 'wurm', sandmaw: 'wurm', wurmspawn: 'wurm', thrasher: 'wurm', elderwurm: 'wurm', tyrant: 'wurm', gserpent: 'serpent', eelmother: 'serpent' };
function ratGear(old, u) { // what a rat wears and carries, as against the rat itself; the eyes go last
  const of = (m) => m.material.color.getHex(), fur = of(old[0]), pink = of(old[1]), arm = (m) => { for (let o = m; o; o = o.parent) if (o === u.head) return 1; return 0; }, keep = []; let eye = 0;
  old.forEach((m, i) => { const c = of(m); if (i < 7 || c === fur || c === pink || (m.material.isMeshBasicMaterial && c === 0xf4f0e0)) return; if (m.material.isMeshBasicMaterial && arm(m) && c !== 0xe8e0d0 && !(m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox)).isEmpty() && m.geometry.boundingBox.max.y < 0.16) { eye = i; return; } if (m.material.isMeshBasicMaterial && c === 0xe8e0d0 && arm(m)) return; keep.push(i); }); return [keep, eye];
}
let bytes = null; const shapes = {}, skins = new Map();
const clamp = (v) => Math.min(1, Math.max(0, v));
function shape(name) { // one half from the list, and its mirror
  if (shapes[name]) return shapes[name]; const B = bytes || (bytes = unzip(WILD_PACK, WILD_SIZE)); let o = 0, r = null; for (const e of WILD) { if (e[0] === name) { r = e; break; } o += e[5] * 14 + e[6] * 2; } if (!r) return null;
  const [, hi, lo, knee, eyes, m, n, pupil] = r, low = [0, lo[0], lo[1]], at = (i, q) => B[o + q * 2 * m + i] | (B[o + (q * 2 + 1) * m + i] << 8), x = o + m * 6, y = x + m * 8, P = [], N = [], V = [], twin = new Int32Array(m), I = [];
  for (const s of [1, -1]) for (let i = 0; i < m; i++) { const px = (at(i, 0) / 65535) * hi[0]; if (s < 0) { if (px < 1e-4) { twin[i] = i; continue; } twin[i] = P.length / 3; } const f = B[x + 6 * m + i]; P.push(px * s, low[1] + (at(i, 1) / 65535) * (hi[1] - low[1]), low[2] + (at(i, 2) / 65535) * (hi[2] - low[2])); for (let k = 0; k < 3; k++) N.push(((B[x + k * m + i] << 24) >> 24) * (k ? 1 : s)); const ab = B[x + 4 * m + i]; V.push([B[x + 3 * m + i] / 255, ab & 7, ab >> 3, B[x + 5 * m + i] / 510, (f >> 4) / 15, f & 15, B[x + 7 * m + i] / 255, s]); }
  const ix = []; let top = 0; for (let i = 0; i < n; i++) { const c = B[y + i] | (B[y + n + i] << 8); ix.push(top - c); if (!c) top++; } for (let i = 0; i < n; i += 3) I.push(ix[i], ix[i + 1], ix[i + 2]); for (let i = 0; i < n; i += 3) I.push(twin[ix[i]], twin[ix[i + 2]], twin[ix[i + 1]]);
  for (const [ex, ey, ez, er] of eyes) for (const s of [1, -1]) { const b = P.length / 3, R = er > 0.1 ? 8 : 5, C = er > 0.1 ? 14 : 8, out = pupil ? 0.62 : 0.9, fw = Math.sqrt(1 - out * out); for (let i = 0; i <= R; i++) for (let j = 0; j <= C; j++) { const t = (Math.PI * i) / R, a = (2 * Math.PI * j) / C, p0 = Math.cos(t), q0 = Math.sin(t) * Math.cos(a), ny = Math.sin(t) * Math.sin(a), nx = s * (p0 * out - q0 * fw), nz = p0 * fw + q0 * out; P.push(s * ex + nx * er, ey + ny * er, ez + nz * er); N.push(nx * 127, ny * 127, nz * 127); V.push([1, 7, 6, pupil && i === 0 ? 1 : 0, 0, 1, 1, s]); } for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const a = b + i * (C + 1) + j, c = a + C + 1; if (s > 0) I.push(a, a + 1, c, a + 1, c + 1, c); else I.push(a, c, a + 1, a + 1, c, c + 1); } }
  return (shapes[name] = { P, N, V, I, knee, hi, low });
}
const NOISE = `float w3h( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
  float w3( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( w3h( i ), w3h( i + vec3( 1, 0, 0 ) ), f.x ), mix( w3h( i + vec3( 0, 1, 0 ) ), w3h( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( w3h( i + vec3( 0, 0, 1 ) ), w3h( i + vec3( 1, 0, 1 ) ), f.x ), mix( w3h( i + vec3( 0, 1, 1 ) ), w3h( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
`;
// coats: how the surface feels to the light (hh, a height) and how the colour varies (tone)
const COATS = {
  fur: 'float a = w3( vRest * vec3( 62.0, 30.0, 11.0 ) ), b = w3( vRest * vec3( 130.0, 66.0, 26.0 ) + 7.0 ); hh = ( a + 0.5 * b ) * 0.009; tone = 0.72 + 0.42 * a + 0.16 * b;',
  skin: 'float a = w3( vRest * 26.0 ), b = w3( vRest * 11.0 + 5.0 ); hh = ( a * a * ( 3.0 - 2.0 * a ) + b ) * 0.0042; tone = 0.8 + 0.24 * a + 0.22 * b;',
  shell: 'float a = w3( vRest * 90.0 ), b = w3( vRest * 7.0 + 3.0 ); hh = a * 0.0016; tone = 0.84 + 0.08 * a + 0.26 * b;',
  bark: 'float a = w3( vRest * vec3( 40.0, 7.0, 40.0 ) ), b = w3( vRest * vec3( 90.0, 18.0, 90.0 ) + 7.0 ); hh = ( a + 0.4 * b ) * 0.014; tone = 0.56 + 0.62 * a + 0.2 * b;',
};
const paints = {};
export function wildPaint(coat) { // the fine grain is only worked out close by; from afar the colours alone do
  if (paints[coat]) return paints[coat]; const m = new MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = 'attribute vec2 feel; varying vec3 vRest; varying vec2 vFeel;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRest = position; vFeel = feel;');
    sh.fragmentShader = 'varying vec3 vRest; varying vec2 vFeel;\n' + NOISE + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float hh = 0.0, close = vFeel.x * smoothstep( 26.0, 14.0, length( vViewPosition ) ); if ( close > 0.01 ) { float tone = 1.0; ${COATS[coat]} hh *= close; diffuseColor.rgb *= mix( 1.0, tone, close ); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 px = dFdx( vViewPosition ), py = dFdy( vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( hh ) * r1 + dFdy( hh ) * r2 ); if ( close > 0.01 ) normal = normalize( abs( dt ) * normal - gr ); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${coat === 'shell' ? ' { float rim = 1.0 - abs( dot( normal, normalize( vViewPosition ) ) ); totalEmissiveRadiance += ( diffuseColor.rgb * 0.5 + 0.05 ) * rim * rim * rim * vFeel.x * directionalLights[ 0 ].color * 0.35; } // a hard shell catches the light at its edge' : ''}`)
      .replace('#include <opaque_fragment>', 'outgoingLight = mix( outgoingLight, diffuseColor.rgb, vFeel.y );\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => 'wild-' + coat; return (paints[coat] = m);
}
// a creature as models.js makes it, dressed in its new body. Null when there is no sculpt for it
export function wild(model, key, shade) { // shade: one of the Shadow's creatures, all dark but for its eyes
  const kind = NAMED[key] || model.userData.kind, K = KINDS[kind], body = model.userData.body, u = model.userData.u; if (!K || !body || !u) return null; const S = shape(K.of || kind); if (!S) return null;
  const old = []; model.traverse((m) => { if (m.isMesh) old.push(m); }); old.sort((a, b) => a.id - b.id); if (K.n && old.length !== K.n) return null; const [keep, eye] = typeof K.keep === 'function' ? K.keep(old, u) : [K.keep || [], K.eye], fit = K.fit || 1, dz = K.z || 0, dy = -(K.sink || 0); // sink: how deep a worm lies in the ground
  if (K.head) { u.head.position.set(...K.head).multiplyScalar(fit); u.head.position.z += dz; u.head.position.y += dy; u.hop = false; u.legs = []; } model.updateMatrixWorld(true);
  const color = (e) => (Array.isArray(e) ? color(e[0]).clone().lerp(color(e[1]), e[2]) : typeof e === 'string' ? new Color(e) : old[e].material.color), pal = shade ? [...K.c.map((e, i) => new Color(i === 1 || i === 6 ? 0x14101e : 0x241e36)), new Color(0xd8ccff)] : [...K.c.map(color), color(eye)], shine = shade ? [0, 0, 0, 0, 0, 0, 0, 1] : [...K.c, eye].map((e, i) => (typeof e === 'number' && old[e].material.isMeshBasicMaterial && pal[i].r + pal[i].g + pal[i].b > 0.25 ? 1 : 0)); // what gave its own light goes on doing so
  const bones = [body], at = {}, J0 = K.j || FOUR, L = u.legs || []; for (const p in J0) { const [name, l, r] = J0[p], pick = (i) => { const o = i === undefined ? u[name] : (u[name] || [])[i]; if (!o || !o.isObject3D) return 0; let k = bones.indexOf(o); if (k < 0) k = bones.push(o) - 1; return k; }; at[p] = l === undefined ? [pick(), pick()] : [pick(l), pick(r)]; }
  const knees = [], k0 = bones.length, waves = []; if (K.sway) { let up = body, from = 0; for (let i = 2; i >= 0; i--) { const o = new Group(), z = K.sway[i + 1] * fit + dz; o.position.set(0, 0, z - from); up.add(o); up = o; from = z; waves.unshift(o); } bones.push(...waves); } const mean = (part, y, h) => { let a = 0, n = 0; S.V.forEach((q, i) => { if (q[5] === part && Math.abs(S.P[i * 3 + 1] - y) < h) { a += S.P[i * 3 + 2]; n++; } }); return n ? a / n : 0; }; // where the knee and the foot really are in the sculpt
  if (S.knee) L.forEach((l, i) => { const k = new Group(), q = +(i > 1), kz = mean(2 + q, S.knee[q], 0.07) - l.position.z, fz = mean(2 + q, 0.05, 0.06) - l.position.z; k.position.set(0, S.knee[q] - l.position.y, kz); (u.joints = u.joints || []).push(joint(kz, S.knee[q] - l.position.y, fz, 0.03 - l.position.y, q)); l.add(k); knees.push(k); bones.push(k); }); body.updateMatrixWorld(true);
  const skin = shade ? key + ' shade' : key; let g = skins.get(skin); if (!g) {
    const n = S.V.length, C = new Uint16Array(n * 3), J = new Uint8Array(n * 4), W = new Uint8Array(n * 4), F = new Uint8Array(n * 2), c = new Color(); S.V.forEach(([ao, a, b, mix, coat, part, w, s], i) => {
      c.copy(pal[a]); if (mix > 0) c.lerp(pal[b], mix); const own = shine[a] * (1 - mix) + shine[b] * mix, sh = own > 0.5 || a === 7 ? 1 : 0.18 + 0.82 * ao; C[i * 3] = clamp(c.r * sh) * 65535; C[i * 3 + 1] = clamp(c.g * sh) * 65535; C[i * 3 + 2] = clamp(c.b * sh) * 65535; F[i * 2] = coat * 255; F[i * 2 + 1] = own * 255;
      const side = s > 0 ? 1 : 0, y = S.P[i * 3 + 1], j = at[part] ? at[part][side] : 0; let r = 0, z = 0; if (knees.length && (part === 2 || part === 3)) { const t = clamp((S.knee[part - 2] + 0.045 - y) / 0.09); if (t > 0) { r = k0 + (part - 2) * 2 + side; z = t; } }
      if (K.sway && part !== 1) { const q = S.P[i * 3 + 2], h = K.sway; let a = 0, b = 0, f = 1; if (q < h[3]) { const t = q >= h[2] ? 2 : q >= h[1] ? 1 : 0; b = k0 + t; a = t === 2 ? 0 : k0 + t + 1; f = clamp((h[t + 1] - q) / (h[t + 1] - h[t])); } J[i * 4] = b; J[i * 4 + 1] = a; W[i * 4] = Math.round(f * 255); W[i * 4 + 1] = 255 - W[i * 4]; return; }
      if (z > 0) { J[i * 4] = r; J[i * 4 + 1] = j; W[i * 4] = Math.round(z * 255); W[i * 4 + 1] = 255 - W[i * 4]; } else { J[i * 4] = j; W[i * 4] = Math.round(w * 255); W[i * 4 + 1] = 255 - W[i * 4]; } });
    const P = Float32Array.from(S.P, (v, i) => v * fit + (i % 3 === 2 ? dz : i % 3 === 1 ? dy : 0)), fat = K.wide && old[4].scale.x > 1.1; if (fat) for (let i = 0; i < n; i++) { const p = S.V[i][5], y = P[i * 3 + 1]; if (p === 1 && y > 1.2) continue; const f = 1 + 0.2 * (p === 2 ? 0.5 * clamp((y - 0.2) / 0.4) : p === 4 ? 0 : clamp((1.3 - y) / 0.2)); P[i * 3] *= f; if (p !== 2 && p !== 4) P[i * 3 + 2] *= 1 + (f - 1) * 0.8; }
    const X = [P], XN = [S.N], XC = [C], XF = [F], XJ = [J], XW = [W], IX = S.I.slice(); let top = n; const inv = new Matrix4().copy(body.matrixWorld).invert(), mm = new Matrix4(), v = new Vector3(), nm = new Matrix4(); // saddles, helmets, blades: kept as they were, but part of the one body
    for (const e of keep) { const o = old[e], G = o.geometry, p = G.attributes.position, q = G.attributes.normal, two = o.material.side === 2 ? 2 : 1, cc = shade ? pal[1] : o.material.color, lit = o.material.isMeshBasicMaterial ? 255 : o.material.emissive && o.material.emissive.getHex() ? 60 : 0; mm.multiplyMatrices(inv, o.matrixWorld); nm.copy(mm).invert().transpose(); let bone = 0; for (let a = o.parent; a && a !== body; a = a.parent) { const f = bones.indexOf(a); if (f > 0) { bone = f; break; } }
      for (let s = 0; s < two; s++) { const m = p.count, a = [new Float32Array(m * 3), new Array(m * 3), new Uint16Array(m * 3), new Uint8Array(m * 2), new Uint8Array(m * 4), new Uint8Array(m * 4)]; for (let i = 0; i < m; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mm); a[0].set([v.x, v.y, v.z], i * 3); v.fromBufferAttribute(q, i).transformDirection(nm).multiplyScalar(s ? -127 : 127); a[1][i * 3] = v.x; a[1][i * 3 + 1] = v.y; a[1][i * 3 + 2] = v.z; a[2].set([cc.r * 65535, cc.g * 65535, cc.b * 65535], i * 3); a[3][i * 2 + 1] = lit; a[4][i * 4] = bone; a[5][i * 4] = 255; }
        const ix = G.index ? G.index.array : Array.from({ length: m }, (e, i) => i); for (let i = 0; i < ix.length; i += 3) IX.push(top + ix[i], top + ix[i + (s ? 2 : 1)], top + ix[i + (s ? 1 : 2)]); top += m; [X, XN, XC, XF, XJ, XW].forEach((l, i) => l.push(a[i])); } }
    const all = (T, l) => { const o = new T(l.reduce((s, a) => s + a.length, 0)); let t = 0; for (const a of l) { o.set(a, t); t += a.length; } return o; }, NN = all(Float32Array, XN);
    g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(all(Float32Array, X), 3)); g.setAttribute('normal', new BufferAttribute(Int8Array.from({ length: top * 4 }, (e, i) => (i % 4 < 3 ? NN[((i / 4) | 0) * 3 + (i % 4)] : 0)), 4, true)); g.setAttribute('color', new BufferAttribute(all(Uint16Array, XC), 3, true)); g.setAttribute('feel', new BufferAttribute(all(Uint8Array, XF), 2, true)); g.setAttribute('skinIndex', new BufferAttribute(all(Uint8Array, XJ), 4)); g.setAttribute('skinWeight', new BufferAttribute(all(Uint8Array, XW), 4, true)); g.setIndex(new BufferAttribute(new Uint16Array(IX), 1)); g.userData.smooth = true; skins.set(skin, g);
  }
  const m = new SkinnedMesh(g, wildPaint(K.coat)); for (const o of old) { o.removeFromParent(); } model.add(m); m.userData.shade = !!shade; m.updateMatrixWorld(true); const rest = body.matrixWorld; m.bind(new Skeleton(bones, bones.map((b) => new Matrix4().copy(b.matrixWorld).invert().multiply(rest))), new Matrix4());
  const k = body.userData.k || 1; if (!u.fly) model.userData.tall = (S.hi[1] * fit + 0.15) * k; // main.js keeps the name above the highest horn or tail
  m.boundingSphere = new Sphere(new Vector3(0, S.hi[1] * 0.5 * k, 0), Math.max(S.hi[1] * 0.75, S.hi[2], -S.low[2], S.hi[0], keep.length ? 1.1 : 0) * 1.35 * k); m.castShadow = m.receiveShadow = true;
  { // for gait.js: how tall and wide it is, where each knee and foot stand at rest, how far a bug's legs reach
    u.high = S.hi[1] * fit; u.wide = S.hi[0]; if (knees.length) u.knees = knees;
    if (K.j === BUG) u.outs = L.map((l, i) => { const part = [2, 3, 5, 6][i >> 1]; let far = 0; S.V.forEach((q, n) => { if (q[5] === part) far = Math.max(far, S.P[n * 3]); }); return Math.max(0.25, far - Math.abs(l.position.x)); }); }
  if (waves.length) { let t = Math.random() * 9, t0 = 0; m.onBeforeRender = () => { const now = performance.now(), dt = Math.min(0.1, (now - t0) / 1000); if (dt < 0.004) return; t0 = now; t += dt * (1.6 + Math.min(4, Math.abs(body.position.y) * 90)); waves.forEach((o, i) => { o.rotation.y = Math.sin(t * 1.3 + i * 1.5) * 0.3; }); }; } // a long body winds along
  farther(m, Math.max(0.6, (S.hi[1] / 1.7) * k), K.fine); return model;
}
