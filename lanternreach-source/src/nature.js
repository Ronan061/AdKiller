import { EVE } from './hours.js';
// The land's new look: trees, bushes, rocks, flowers, grass and ground.
// dressNature() is called once from buildWorld(), just before the scenery is put in the scene. It swaps what each plant looks like;
// where things stand, how big they are and what you bump into stay exactly as world.js laid them out.
import { BufferAttribute, BufferGeometry, Color, DataTexture, DoubleSide, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, MeshBasicMaterial, MeshLambertMaterial, NoColorSpace, RepeatWrapping, RGBAFormat, ShaderChunk, SRGBColorSpace, UnsignedByteType, Vector3, Vector4, Camera, Mesh, Scene, ShaderMaterial, WebGLRenderTarget } from 'three';
import { GROUND, LEAF, MASK } from './nature-assets.js';

const rand = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/* ---------- pictures ---------- */
const pixels = (src, done) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); done(g.getImageData(0, 0, i.width, i.height).data, i.width); }; i.src = src; };
const blank = (srgb) => { const t = new DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, RGBAFormat, UnsignedByteType); t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4; t.flipY = false; t.needsUpdate = true; return t; };
function show(t, levels) { t.dispose(); t.image = levels[0]; t.mipmaps = levels; t.generateMipmaps = false; t.needsUpdate = true; }
function shrink({ data, width: w }) { const h = w >> 1, o = new Uint8Array(h * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) for (let k = 0; k < 4; k++) { const i = (y * 2 * w + x * 2) * 4 + k; o[(y * h + x) * 4 + k] = (data[i] + data[i + 4] + data[i + w * 4] + data[i + w * 4 + 4] + 2) >> 2; } return { data: o, width: h, height: h }; }
const leafTex = blank(true); leafTex.anisotropy = 1; const groundTex = blank(false); groundTex.anisotropy = 2;
function leafSheet() { // leaves and their cut-out come as two pictures; smaller copies keep as much leaf as the big one, so far trees don't go bald
  pixels(LEAF, (c, w) => pixels(MASK, (m) => {
    const data = new Uint8Array(c.buffer.slice(0)); for (let i = 0; i < w * w; i++) data[i * 4 + 3] = m[i * 4];
    const L = [{ data, width: w, height: w }]; while (L[L.length - 1].width > 1) L.push(shrink(L[L.length - 1]));
    const B = 8; // coverage is kept block by block (8 by 8 blocks over the sheet)
    const cover = ({ data: d, width: W }, bx, by, cut) => { const s = W / B; let n = 0; for (let y = by * s; y < (by + 1) * s; y++) for (let x = bx * s; x < (bx + 1) * s; x++) if (d[(y * W + x) * 4 + 3] >= cut) n++; return n / (s * s); };
    for (let by = 0; by < B; by++) for (let bx = 0; bx < B; bx++) { const want = cover(L[0], bx, by, 115); if (want < 0.01 || want > 0.995) continue;
      for (let l = 1; l < L.length && L[l].width >= B * 4; l++) { const { data: d, width: W } = L[l], s = W / B; let lo = 1, hi = 255; while (hi - lo > 1) { const q = (lo + hi) >> 1; if (cover(L[l], bx, by, q) > want) lo = q; else hi = q; } const k = 115 / hi; for (let y = by * s; y < (by + 1) * s; y++) for (let x = bx * s; x < (bx + 1) * s; x++) { const i = (y * W + x) * 4 + 3; d[i] = Math.min(255, d[i] * k); } } }
    show(leafTex, L);
  }));
}
function groundSheet() { fourSheet(GROUND, groundTex); }
export { blank, groundTex };
export function fourSheet(src, into) { // four grey pictures side by side become the four channels: bare earth, lawn, rock, sand
  pixels(src, (c, w) => { const h = w / 2, d = new Uint8Array(h * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { const o = (y * h + x) * 4; d[o] = c[(y * w + x) * 4]; d[o + 1] = c[(y * w + x + h) * 4]; d[o + 2] = c[((y + h) * w + x) * 4]; d[o + 3] = c[((y + h) * w + x + h) * 4]; }
    const L = [{ data: d, width: h, height: h }]; while (L[L.length - 1].width > 1) L.push(shrink(L[L.length - 1])); show(into, L); });
}

/* ---------- shapes ----------
   Every plant is one mesh from one sheet. Per corner: place, normal, sheet spot, shade, and [takes the plant's own colour, sways in the wind, which way a leaf card faces (two numbers, 0 where it isn't one)]. */
const R = { oakA: [0, 0, 256, 256], oakB: [256, 0, 256, 256], birch: [512, 0, 256, 256], pineG: [0, 256, 256, 256], pineS: [256, 256, 256, 256], willow: [512, 256, 256, 256], palm: [0, 512, 512, 128], fern: [512, 512, 256, 128], grassA: [0, 640, 512, 128], reed: [512, 640, 128, 256], crop: [640, 640, 128, 128], grassB: [0, 768, 512, 128], moss: [640, 768, 128, 128], twig: [0, 896, 128, 128], fl0: [128, 896, 64, 64], fl1: [192, 896, 64, 64], fl2: [256, 896, 64, 128], fl3: [320, 896, 128, 64], white: [456, 904, 48, 48], oak: [768, 0, 160, 1024], pale: [928, 0, 96, 1024] };
const uvAt = (n, u, v) => { const [x, y, w, h] = R[n]; return [(x + 1.5 + (w - 3) * u) / 1024, n === 'oak' || n === 'pale' ? v : (y + h - 1.5 - (h - 3) * v) / 1024]; }; // v runs up the picture
class Shape {
  constructor(seed) { this.r = rand(seed); this.p = []; this.n = []; this.t = []; this.c = []; this.k = []; this.i = []; }
  u(a, b) { return a + (b - a) * this.r(); }
  v(p, n, uv, c, tint = 0, sway = 0, fx = 0, fz = 0) { this.p.push(...p); this.n.push(...n); this.t.push(...uv); this.c.push(...(Array.isArray(c) ? c : [c, c, c])); this.k.push(tint, sway, fx, fz); return this.p.length / 3 - 1; }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  // a flat card: middle, right and up (half sizes in them), picture, normals from nrm(point)
  card(c, r, u, pic, nrm, shade, { tint = 1, sway = 0, u0 = 0, u1 = 1, v0 = 0, v1 = 1, flip = false, face = null } = {}) {
    const F = face ? (face[1] < 0 ? [-face[0], -face[2]] : [face[0], face[2]]).map((e) => (128 + 127 * e) / 255) : [0, 0]; // a card has no back, so it always counts as facing up
    if (flip) [u0, u1] = [u1, u0]; const q = [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]].map(([a, b, s, t]) => { const p = add(add(c, r, a), u, b); return this.v(p, nrm(p), uvAt(pic, s, t), typeof shade === 'function' ? shade(p) : shade, tint, typeof sway === 'function' ? sway(p) : sway, ...F); }); this.quad(...q);
  }
  // a branch or trunk through points P with radii Q
  tube(P, Q, sides, pic = 'oak', shade = 1, { tint = 0, sway = 0, flare = 0, vs = 0.22, cap = false } = {}) {
    let x = [1, 0, 0], L = 0; const rows = P.map((p, i) => { const d = unit(add(P[Math.min(i + 1, P.length - 1)], P[Math.max(0, i - 1)], -1)); x = unit(add(x, d, -dot(x, d))); const y = cross(d, x); if (i) L += Math.hypot(...add(p, P[i - 1], -1)); const s = typeof shade === 'function' ? shade(p, i / (P.length - 1)) : shade;
      return Array.from({ length: sides + 1 }, (_, j) => { const a = (j / sides) * 6.2832, k = Q[i] * (flare && i < 2 ? 1 + flare * (i ? 0.25 : 1) * Math.max(0, Math.sin(a * 2.5 + 1) * 0.6 + 0.5) : 1), n = add([x[0] * Math.cos(a), x[1] * Math.cos(a), x[2] * Math.cos(a)], y, Math.sin(a)); return this.v(add(p, n, k), n, uvAt(pic, j / sides, L * vs), s, tint, typeof sway === 'function' ? sway(p) : sway); }); });
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < sides; j++) this.quad(rows[i][j + 1], rows[i][j], rows[i + 1][j], rows[i + 1][j + 1]);
    if (cap) { const e = rows[rows.length - 1], m = this.v(P[P.length - 1], [0, 1, 0], uvAt(pic, 0.5, 0), 1, tint); for (let j = 0; j < sides; j++) this.i.push(e[j + 1], e[j], m); }
  }
  geo() {
    const g = new BufferGeometry(), f = (n, a, s) => g.setAttribute(n, new BufferAttribute(new Float32Array(a), s)); f('position', this.p, 3); f('uv', this.t, 2); f('color', this.c, 3);
    const n8 = new Int8Array((this.n.length / 3) * 4), k8 = new Uint8Array(this.k.length); for (let i = 0; i < this.n.length / 3; i++) for (let q = 0; q < 3; q++) n8[i * 4 + q] = Math.round(clamp(this.n[i * 3 + q], -1, 1) * 127); this.k.forEach((e, i) => { k8[i] = Math.round(clamp(e) * 255); });
    g.setAttribute('normal', new BufferAttribute(n8, 4, true)); g.setAttribute('leafK', new BufferAttribute(k8, 4, true)); g.setIndex(new BufferAttribute(new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}
const around = (c, sy = 1) => (p) => unit([p[0] - c[0], (p[1] - c[1]) * sy, p[2] - c[2]]);

// a broad crown: clumps of leaf cards round a middle point
// The leaner shapes keep some of the same cards in the same places, only bigger, so a crown stays itself from near to far
function crown(S, clumps, mid, { pics, per, size, dark = 0.42, sway = 0.5, lift = 0.25, lod = 0, fit = [[1, 1, 1, 0], [1.14, 0.97, 3, -2], [1.9, 0.76, 5, 1]] }) {
  S.r = rand(7 + Math.round(clumps[0][3] * 1000)); const [grow, pull, every, from] = fit[lod]; // how much bigger, how far in, and which cards stay
  const top = Math.max(...clumps.map((c) => c[1] + c[3])), low = Math.min(...clumps.map((c) => c[1] - c[3])), nr = around([mid[0], mid[1] - 1.2, mid[2]]);
  for (const [x, y, z, r] of clumps) {
    const n = Math.max(1, Math.round(per * r * r)), a0 = S.u(0, 6.28); let kept = 0;
    for (let i = 0; i < n; i++) {
      const h = 1 - ((i + 0.5) / n) * 1.72, a = a0 + i * 2.39996, q = Math.sqrt(Math.max(0, 1 - h * h)), o = [q * Math.cos(a), h, q * Math.sin(a)], c = [x + o[0] * r * 0.72, y + o[1] * r * 0.66, z + o[2] * r * 0.72]; const buried = clumps.some(([a, b, d, q]) => q !== r && Math.hypot(c[0] - a, c[1] - b, c[2] - d) < q * 0.6); // nobody sees a card buried in the next clump
      const face = unit([o[0] + S.u(-0.45, 0.45), o[1] * 0.8 + lift + S.u(-0.35, 0.35), o[2] + S.u(-0.45, 0.45)]);
      const s = size * S.u(0.82, 1.18) * 0.5 * grow, rt = unit(cross(Math.abs(face[1]) > 0.93 ? [1, 0, 0] : [0, 1, 0], face)), up = cross(face, rt), t = S.u(-0.5, 0.5), ca = Math.cos(t) * s, sa = Math.sin(t) * s; if (buried) continue; const k = kept++; if (from < 0 ? k % every === -from : k % every !== from) continue; // below nought: all but that one for (let q = 0; q < 3; q++) c[q] = [x, y, z][q] + (c[q] - [x, y, z][q]) * pull;
      S.card(c, add([rt[0] * ca, rt[1] * ca, rt[2] * ca], up, sa), [up[0] * ca - rt[0] * sa, up[1] * ca - rt[1] * sa, up[2] * ca - rt[2] * sa], pics[i % pics.length], (p) => unit(add(nr(p), o, 0.55)),
        (p) => { const out = clamp(Math.hypot(p[0] - mid[0], (p[1] - mid[1]) * 1.1, p[2] - mid[2]) / (top - mid[1] + 0.6)), hi = clamp((p[1] - low) / (top - low)); return mix(dark, 1.12, clamp(0.55 * hi + 0.55 * out * out)); }, { sway, flip: i % 2 > 0, face });
    }
  }
}
const bend = (S, a, b, n, k) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return add([mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)], [S.u(-k, k), Math.sin(t * 3.14) * k, S.u(-k, k)], i && i < n ? 1 : 0); });

// after Unreal's broadleaf trees: a stout trunk that forks low, limbs you can see, and an open, uneven crown with sky between its parts
const LEAFY = { // height, how far the limbs reach, how low the first one leaves the trunk, thickness, limbs
  3: [8.6, 2.9, 2.0, 1, 5], 8: [9.4, 3.1, 2.5, 1.16, 6], 15: [8.0, 2.5, 2.3, 0.95, 5] };
function leafy(seed, lod) {
  const S = new Shape(seed), [H, W, low, R, N] = LEAFY[seed], fork = low + 0.9, lean = S.u(-0.35, 0.35), top = [lean * 0.5 + S.u(-0.4, 0.4), H - 1.1, S.u(-0.4, 0.4)], at = (y) => { const t = clamp(y / top[1]); return [lean * Math.sin(t * 2.6) + top[0] * t * t, y, top[2] * t * t]; };
  const limbs = [], clumps = [[top[0], top[1], top[2], 1.05], [top[0] * 0.7 + S.u(-0.5, 0.5), top[1] - 1.35, S.u(-0.5, 0.5), 1.2]], a0 = S.u(0, 6.28);
  for (let i = 0; i < N; i++) { // each limb goes out and then up, with one bough at its end and one part of the way along on the side
    const a = a0 + i * 2.4 + S.u(-0.2, 0.2), t = i / (N - 1), b = at(mix(low, fork + 1.7, t)), d = W * mix(1.02, 0.66, t) * S.u(0.86, 1.1), y = mix(low + 2.1, H - 2.0, t) + S.u(-0.3, 0.35), e = [b[0] + Math.cos(a) * d, y, b[2] + Math.sin(a) * d], m = [mix(b[0], e[0], 0.5), mix(b[1], e[1], 0.36), mix(b[2], e[2], 0.5)], q = a + (i % 2 ? 0.75 : -0.75), s = [m[0] + Math.cos(q) * d * 0.5, mix(m[1], e[1], 0.95) + S.u(0, 0.4), m[2] + Math.sin(q) * d * 0.5];
    limbs.push([b, m, e, s, mix(0.2, 0.13, t) * R]); clumps.push([e[0], e[1] + 0.15, e[2], S.u(1.0, 1.25)], [s[0], s[1] + 0.1, s[2], S.u(0.85, 1.05)]);
  }
  const T = [[0, -0.35, 0], [0.02, 0.35, 0], at(1.4), at(low + 0.2), at(fork + 1), at(H * 0.72), top], Q = [0.62, 0.42, 0.33, 0.3, 0.2, 0.11, 0.03].map((v) => v * R), pick = lod > 1 ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6]; // from the middle on the trunk is the same, only with fewer sides
  S.tube(pick.map((i) => T[i]), pick.map((i) => Q[i] * (lod > 1 && !i ? 0.85 : 1)), [9, 7, 4][lod], 'oak', (p) => mix(1.5, 0.85, clamp(p[1] / 6)), { flare: lod > 1 ? 0 : 0.6 });
  for (const [b, m, e, s, w] of limbs) { if (lod > 1) { S.tube([b, e], [w * 0.9, 0.03], 3, 'oak', 1); continue; } S.tube(lod ? [b, m, e] : [b, add(b, add(m, b, -1), 0.5), m, add(add(m, add(e, m, -1), 0.5), [0, 0.12, 0]), e], lod ? [w * 1.18, w * 0.74, 0.03] : [w * 1.25, w * 0.9, w * 0.72, w * 0.5, 0.03], lod ? 4 : 6, 'oak', 1.05); S.tube([m, s], [w * 0.5, 0.02], lod ? 3 : 4, 'oak', 1); }
  crown(S, clumps, [top[0] * 0.5, H * 0.62, 0], { pics: ['oakA', 'oakB'], per: 7.4, size: 1.5, dark: 0.36, sway: 0.55, lod }); return S.geo();
}
function birch(seed, lod) {
  const S = new Shape(seed), k = S.u(-0.3, 0.3), T = [[0, -0.3, 0], [0.02, 0.4, 0], [k * 0.4, 2.4, 0.08], [k, 4.8, -0.06], [k * 0.7, 7.2, 0.05], [k * 0.4, 9.2, 0]]; S.tube(lod > 1 ? [T[0], T[3], T[5]] : T, lod > 1 ? [0.25, 0.14, 0.02] : [0.31, 0.22, 0.18, 0.14, 0.08, 0.02], [8, 6, 3][lod], 'pale', (p) => (p[1] < 0.3 ? 0.75 : 1.2), { flare: lod > 1 ? 0 : 0.35, vs: 0.16 });
  const clumps = []; for (let i = 0; i < 8; i++) { const a = i * 2.4 + S.u(-0.3, 0.3), t = i / 7, d = mix(1.35, 0.25, t) * S.u(0.85, 1.1); clumps.push([k * 0.7 + Math.cos(a) * d, 4.1 + t * 4.6, Math.sin(a) * d, mix(1.12, 0.85, t)]); }
  if (lod < 2) for (const [x, y, z] of clumps.slice(0, lod ? 3 : 7)) S.tube(bend(S, [k * 0.8, y - 0.9, 0], [x, y + 0.2, z], lod ? 1 : 2, 0.07), lod ? [0.05, 0.015] : [0.06, 0.04, 0.015], lod ? 3 : 4, 'pale', 0.9);
  crown(S, clumps, [k * 0.7, 6.2, 0], { pics: ['birch'], per: 9, size: 1.45, dark: 0.6, sway: 0.8, lift: 0, lod }); return S.geo();
}
function willow(seed, lod) { // for the fen and Blackmire: a stooped tree with hanging leaves and moss
  const S = new Shape(seed), k = S.u(0.3, 0.6), T = [[0, -0.4, 0], [0, 0.4, 0], [k * 0.5, 1.6, 0.1], [k * 1.2, 3.0, 0], [k * 0.9, 4.6, -0.1], [k * 0.3, 6.6, 0]]; S.tube(lod ? [T[0], T[3], T[5]] : T, lod ? [0.6, 0.34, 0.08] : [0.8, 0.5, 0.42, 0.34, 0.22, 0.06], [9, 5, 4][lod], 'oak', 0.85, { flare: lod ? 0 : 0.8 });
  const N = 9, mid = [k * 0.6, 5.2, 0], nr = around([mid[0], 3.2, 0]), clumps = [[mid[0], 7.0, 0, 1.5]];
  S.r = rand(seed + 50); for (let i = 0; i < N; i++) { const a = (i / N) * 6.283 + S.u(-0.2, 0.2), d = S.u(2.1, 2.8), hs = [S.u(1.35, 1.75), S.u(1.35, 1.75)], e = [mid[0] + Math.cos(a) * d, S.u(5.7, 6.6), Math.sin(a) * d]; if (lod < 2 && i % 2 === 0) S.tube(bend(new Shape(i), [k, 3.4, 0], e, lod ? 1 : 3, 0.2), lod ? [0.13, 0.03] : [0.17, 0.12, 0.08, 0.03], lod ? 3 : 5, 'oak', 0.85); clumps.push([e[0] * 0.8, e[1] + 0.3, e[2] * 0.8, 1.05]);
    const rows = [2, 1, 1][lod]; for (let q = 0; q < rows; q++) { const f = q ? 0.62 : 1.04, b = a + q * 0.35, w = [1.05, 1.12, 1.2][lod], h = hs[q], c = [mid[0] + Math.cos(b) * d * f, e[1] - h * 0.72, Math.sin(b) * d * f], rt = [-Math.sin(b) * w, 0, Math.cos(b) * w]; S.card(c, rt, [Math.cos(b) * 0.12, h, Math.sin(b) * 0.12], 'willow', nr, (p) => mix(0.55, 1.05, clamp((p[1] - 2.4) / 4.4)) * (q ? 0.7 : 1), { sway: (p) => (p[1] < c[1] ? 1 : 0.3), flip: i % 2 > 0 }); } }
  crown(S, clumps, mid, { pics: ['oakB', 'oakA'], per: 5, size: 1.7, dark: 0.5, lod }); return S.geo();
}
function pine(seed, lod, snow) { // about 9.8 m tall at size 1. The three shapes hold the same boughs in the same places, so nothing moves as you come nearer
  const S = new Shape(seed), tiers = 13, H = 9.6; let turn = 0; const deep = (v) => (snow ? v * 0.72 : [v * 0.8, v * 0.58, v * 0.46]); // deep green needles
  // after Unreal's: the boughs climb in an uneven spiral, dip and turn up at their tips
  S.tube(lod ? [[0, -0.3, 0], [0, 9.2, 0]] : [[0, -0.35, 0], [0.02, 0.4, 0], [0, 3.5, 0], [0, 9.3, 0]], lod ? [0.34, 0.03] : [0.48, 0.32, 0.24, 0.03], [8, 4, 3][lod], 'oak', 0.7, { flare: lod ? 0 : 0.45 });
  for (let t = 0; t < tiers; t++) {
    const k = t / (tiers - 1), y = 2.35 + (H - 3.0) * Math.pow(k, 0.95), L = (2.55 * Math.pow(1 - k, 0.85) + 0.5) * S.u(0.94, 1.06), n = Math.round(mix(9, 5, k)), drop = mix(0.66, 0.3, k), gap = ((H - 3.0) / (tiers - 1)) * 0.9;
    for (let i = 0; i < n; i++) {
      turn += 2.4 + S.u(-0.3, 0.3); const a = turn, yb = y + (i / n - 0.5) * gap + S.u(-0.1, 0.1), green = snow && Math.sin(2 * a + k * 7) + 0.8 * Math.sin(3 * a - k * 13 + 1) > 0.5, pic = snow && !green ? 'pineS' : 'pineG', l = L * S.u(0.72, 1.14), w = l * mix(0.42, 0.5, k), d = [Math.cos(a), 0, Math.sin(a)], sd = [-d[2], 0, d[0]], at = (f, s) => { const g = f * l; return [d[0] * g + sd[0] * s * w * 0.88, yb - drop * g + 0.15 * l * Math.pow(f, 2.4) - Math.abs(s) * w * 0.85 * (0.5 + 0.35 * f), d[2] * g + sd[2] * s * w * 0.88]; };
      const lit = (f, s) => (green ? [0.16, 0.27, 0.19].map((e) => e * (0.5 + f)) : deep(mix(0.3, 1.15, clamp(f * 0.85 + 0.2 * k)) * (s ? 0.86 : 1.08)));
      if (lod) { // from afar a bough is one folded leaf of two triangles
        const [b, l, c, r] = [[0.02, 0], [0.92, -1], [1.05, 0], [0.92, 1]].map(([f, s]) => S.v(at(f, s), unit([d[0] * (0.4 + f * 0.5) + sd[0] * s * 0.55, 0.62, d[2] * (0.4 + f * 0.5) + sd[2] * s * 0.55]), uvAt(pic, 0.5 + s * 0.46, clamp(f / 1.05)), lit(f, s), 1, 0.25 + f * 0.35)); S.i.push(b, c, l, b, r, c); continue; }
      const seg = [0.02, 0.55, 1.05], nrm = (s, f) => unit([d[0] * (0.4 + f * 0.5) + sd[0] * s * 0.55, 0.62, d[2] * (0.4 + f * 0.5) + sd[2] * s * 0.55]), sh = (f, s) => mix(0.3, 1.15, clamp(f * 0.85 + 0.2 * k)) * (s ? 0.86 : 1.08), row = seg.map((f) => [-1, 0, 1].map((s) => S.v(at(f, s), nrm(s, f), uvAt(pic, 0.5 + s * 0.46, clamp(f / 1.05)), green ? [0.16, 0.27, 0.19].map((e) => e * (0.5 + f)) : deep(sh(f, s)), 1, 0.25 + f * 0.35)));
      for (let q = 0; q < row.length - 1; q++) { S.quad(row[q][0], row[q][1], row[q + 1][1], row[q + 1][0]); S.quad(row[q][1], row[q][2], row[q + 1][2], row[q + 1][1]); }
    }
  }
  for (const a of [0, 1.57]) S.card([0, H - 0.25, 0], [Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], [0, 0.75, 0], snow ? 'pineS' : 'pineG', (p) => unit([p[0], 0.8, p[2]]), snow ? 1.1 : deep(1.1), { sway: 0.6 }); return S.geo();
}
function palm(seed, lod, lean = 1) { // after Unreal's date palm: a ringed trunk, a full crown, dry fronds hanging under it and bunches of dates. lean: how far the top stands out, in metres
  const S = new Shape(seed), P = Array.from({ length: 13 }, (_, i) => [lean * (i / 12) ** 2, i * 0.6 - (i ? 0 : 0.3), 0]), Q = P.map((_, i) => (i ? 0.225 + 0.13 * Math.exp(-i * 0.9) + (i > 10 ? 0.05 * (i - 10) : 0) : 0.46)), some = (A) => (lod ? A.filter((_, i) => i % (lod === 1 ? 4 : 6) === 0) : A); S.tube(some(P), some(Q), [8, 5, 4][lod], 'oak', [2.3, 1.95, 1.55], { vs: 0.5 });
  const c = P[12], top = (y) => lean * (y / 7.2) ** 2; if (!lod) { S.r = rand(seed + 5); for (let i = 0; i < 44; i++) { const y = 0.7 + i * 0.146, a = i * 2.4, r = 0.225 + (y > 6 ? 0.04 * (y - 6) : 0), o = [Math.cos(a), 0, Math.sin(a)], w = [-o[2] * 0.11, 0, o[0] * 0.11], m = [top(y) + o[0] * r * 0.9, y, o[2] * r * 0.9], uv = uvAt('white', 0.5, 0.5), n = unit([o[0], 0.6, o[2]]), k = S.u(0.85, 1.15), A = S.v(add(m, w, -1), n, uv, [0.24 * k, 0.17 * k, 0.1 * k]), B = S.v(add(m, w), n, uv, [0.24 * k, 0.17 * k, 0.1 * k]), T = S.v(add(m, [o[0] * 0.13, 0.2, o[2] * 0.13]), n, uv, [0.33 * k, 0.24 * k, 0.15 * k]); S.i.push(B, A, T); } } // stubs of old leaves
  const nF = 30; S.r = rand(seed + 9); for (let i = 0; i < nF; i++) { const dry = i >= 20, f0 = i / 19, a = i * 2.4 + S.u(-0.15, 0.15), up = dry ? S.u(-2.6, -1.1) : 1.15 - 1.35 * f0, L = S.u(3.0, 3.6) * (dry ? 0.62 : 0.8 + 0.2 * Math.min(1, f0 * 3)), d = [Math.cos(a), 0, Math.sin(a)], sd = [-d[2], 0, d[0]], sg = [4, 2, 1][lod], w = dry ? 0.5 : 0.6, len = Math.hypot(1, up); if (lod === 2 && (dry ? i % 2 : i % 3 === 2)) continue;
    const row = Array.from({ length: sg + 1 }, (_, q) => { const f = q / sg, g = (f * L * (1 - 0.1 * f)) / len * (dry ? 1 : 1.12), y = c[1] + 0.05 + up * g - (dry ? 0.05 : 0.2 * (0.7 + Math.max(0, up) * 0.75)) * g * g; return [-1, 0, 1].map((s) => S.v([c[0] + d[0] * (g + 0.08) + sd[0] * s * w, y - Math.abs(s) * w * 0.4, d[2] * (g + 0.08) + sd[2] * s * w], unit([d[0] * f * 0.6 + sd[0] * s * 0.4, 0.9, d[2] * f * 0.6 + sd[2] * s * 0.4]), uvAt('palm', f, 0.5 + s * 0.5), dry ? [0.66, 0.44, 0.22].map((e) => e * (0.6 + 0.35 * f)) : [mix(0.24, 0.46, f), mix(0.32, 0.62, f), mix(0.26, 0.46, f)], dry ? 0 : 1, f)); });
    for (let q = 0; q < sg; q++) for (const s of [0, 1]) S.quad(row[q][s], row[q][s + 1], row[q + 1][s + 1], row[q + 1][s]); }
  if (lod < 2) for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.5, h = [Math.cos(a), 0, Math.sin(a)]; if (!lod) S.tube([add(c, h, 0.1), add(add(c, h, 0.36), [0, 0.02, 0]), add(add(c, h, 0.52), [0, -0.32, 0])], [0.03, 0.025, 0.02], 3, 'white', [0.7, 0.42, 0.12]); for (let j = 0; j < (lod ? 1 : 5); j++) ball(S, add(add(c, h, 0.52 + (lod ? 0 : ((j % 2) - 0.5) * 0.14)), [lod ? 0 : ((j % 3) - 1) * 0.07, -0.42 - j * 0.09, 0]), lod ? 0.17 : 0.095, k % 2 ? [0.62, 0.26, 0.05] : [0.42, 0.14, 0.05], lod ? 4 : 5, 3, 1.25); }
  return S.geo();
}
function ball(S, c, r, col, n = 7, m = 4, sq = 1, tint = 0, rough = 0) { const rows = Array.from({ length: m + 1 }, (_, i) => { const t = (i / m) * Math.PI; return Array.from({ length: n + 1 }, (_, j) => { const a = ((j % n) / n) * 6.283, o = [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)], k = r * (1 + (rough ? Math.sin(a * 3 + i * 2.1) * rough : 0)); return S.v([c[0] + o[0] * k, c[1] + o[1] * k * sq, c[2] + o[2] * k], o, uvAt('white', 0.5, 0.5), col, tint); }); }); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) S.quad(rows[i + 1][j], rows[i][j], rows[i][j + 1], rows[i + 1][j + 1]); }
function bush(seed) { // so few leaves that it is drawn in one shape from near to far
  const S = new Shape(seed), C = [[0, 0.55, 0, 0.62], [0.5, 0.42, 0.2, 0.48], [-0.42, 0.4, -0.25, 0.46], [0.05, 0.4, -0.5, 0.4]]; crown(S, C, [0, 0.35, 0], { pics: ['oakA', 'birch'], per: 17, size: 0.72, dark: 0.4, sway: 0.15, lift: 0.4 }); return S.geo();
}
function frosted(seed) { // the same shrub in winter: a dark heart under boughs full of snow
  const S = new Shape(seed), n = 9; for (let k = 0; k < 2; k++) for (let i = 0; i < n - k * 4; i++) { const a = ((i + S.u(-0.2, 0.2)) / (n - k * 4)) * 6.283 + k * 0.4, l = S.u(0.75, 1.0) * (1 - k * 0.35), y = 0.3 + k * 0.3, d = [Math.cos(a), 0, Math.sin(a)], sd = [-d[2], 0, d[0]], green = i % 4 === 1, w = l * 0.52, pic = green ? 'pineG' : 'pineS';
    const [b, q, c, r] = [[0.02, 0], [0.88, -1], [1.05, 0], [0.88, 1]].map(([f, s]) => S.v([d[0] * f * l + sd[0] * s * w, y + 0.3 * Math.sin(f * 2.6) - 0.24 * f - Math.abs(s) * 0.12, d[2] * f * l + sd[2] * s * w], unit([d[0] * 0.5 * f, 0.8, d[2] * 0.5 * f]), uvAt(pic, 0.5 + s * 0.46, clamp(f / 1.05)), green ? [0.16, 0.27, 0.19].map((e) => e * (0.5 + f)) : mix(0.34, 0.8, f), 1, 0.12 * f)); S.i.push(b, c, q, b, r, c); } return S.geo();
}
// four plants after the Unreal version's models: agave, yucca, sage and wild rose
function blade(S, b, d, l, w, bend, base, tip, far) { // a sword leaf from b along d, folded down its middle
  const sd = unit(cross(d, [0, 1, 0.01])), up = unit(cross(sd, d)), uv = uvAt('white', 0.5, 0.5), at = (f, s) => add(add(add(b, d, l * f), [0, -bend * f * f, 0]), sd, s * w * (f < 0.3 ? 0.72 : 1)).map((e, i) => e + (s ? up[i] * w * 0.35 : 0)), col = (f, s) => [0, 1, 2].map((i) => mix(base[i], tip[i], f) * (s ? 1.12 : 0.8)), v = (f, s) => S.v(at(f, s), unit(add(add(up, sd, s * 0.45), [0, 1, 0], 0.5)), uv, col(f, s), 0, f * 0.05), T = S.v(at(1, 0), unit(add(up, [0, 1, 0], 0.5)), uv, tip, 0, 0.05);
  if (far) { const a = v(0.1, -1), c = v(0.1, 1); S.i.push(a, c, T); return; }
  const A = [-1, 0, 1].map((s) => v(0, s)), B = [-1, 0, 1].map((s) => v(0.45, s)); for (const q of [0, 1]) { S.quad(A[q], A[q + 1], B[q + 1], B[q]); S.i.push(B[q], B[q + 1], T); }
}
function agave(lod) {
  const S = new Shape(12), n = lod ? 15 : 30; for (let i = 0; i < n; i++) { const k = i / (n - 1), a = i * 2.4, e = mix(-0.02, 1.35, Math.pow(k, 0.8)) + S.u(-0.06, 0.06), old = k < 0.13, l = mix(1.05, 0.85, k) * S.u(0.9, 1.08); blade(S, [Math.cos(a) * 0.09, 0.14 + k * 0.1, Math.sin(a) * 0.09], [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], l, lod ? 0.15 : 0.105, old ? 0.2 : 0.12 * (1 - k), old ? [0.42, 0.26, 0.12] : [0.06, 0.11, 0.06], old ? [0.5, 0.32, 0.14] : [0.17, 0.27, 0.15], lod); } return Object.assign(S.geo(), { name: 'agave' });
}
function yucca(lod) {
  const S = new Shape(14); S.tube([[0, -0.2, 0], [0.03, 0.7, 0], [0.08, 1.55, 0.02]], [0.27, 0.2, 0.17], lod ? 5 : 8, 'oak', [1.5, 1.25, 1.0], { flare: 0 }); const n = lod ? 18 : 44, m = lod ? 7 : 20;
  for (let i = 0; i < m; i++) { const a = i * 2.4, y = mix(0.5, 1.5, i / (m - 1)); blade(S, [Math.cos(a) * 0.17 + 0.05, y, Math.sin(a) * 0.17], unit([Math.cos(a) * 0.42, -1, Math.sin(a) * 0.42]), S.u(0.42, 0.6), 0.055, 0, [0.2, 0.13, 0.06], [0.34, 0.23, 0.11], lod); }
  for (let i = 0; i < n; i++) { const k = i / (n - 1), a = i * 2.4, e = mix(-0.45, 1.4, Math.pow(k, 0.85)) + S.u(-0.08, 0.08); blade(S, [0.08 + Math.cos(a) * 0.08, 1.5 + k * 0.1, 0.02 + Math.sin(a) * 0.08], [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], S.u(0.85, 1.05), lod ? 0.085 : 0.055, 0.1, [0.05, 0.1, 0.05], [0.19, 0.3, 0.14], lod); } return Object.assign(S.geo(), { name: 'yucca' });
}
function sage(lod) { // silvery twigs in a fan; the colour comes from its place
  const S = new Shape(16), n = lod ? 7 : 15; for (let i = 0; i < n; i++) { const a = i * 2.4, k = (i + 0.5) / n, o = 0.85 * Math.sqrt(k), h = mix(0.95, 0.55, k) * S.u(0.85, 1.1), d = unit([Math.cos(a) * o, h, Math.sin(a) * o]), l = 0.42 * h + 0.12, w = lod ? 0.34 : 0.24, sd = unit(cross(d, [Math.sin(a * 3), 0.1, Math.cos(a * 3)])); S.card([d[0] * (l + 0.02), d[1] * l, d[2] * (l + 0.02)], sd.map((e) => e * w), d.map((e) => e * l), i % 2 ? 'birch' : 'oakA', (p) => unit([p[0], 0.9, p[2]]), (p) => mix(0.4, 1.05, clamp(p[1] / 0.8)), { sway: 0.08 });
    if (!lod && i % 3 === 0) S.tube([[0, -0.05, 0], [d[0] * 0.3, 0.2, d[2] * 0.3], [d[0] * l * 1.6, d[1] * l * 1.5, d[2] * l * 1.6]], [0.035, 0.025, 0.01], 3, 'oak', 1.2); } return Object.assign(S.geo(), { name: 'sage' });
}
function rose(lod) { // the round shrub with pale pink blooms on it
  const S = new Shape(1), C = [[0, 0.6, 0, 0.66], [0.52, 0.44, 0.2, 0.5], [-0.44, 0.42, -0.25, 0.48], [0.05, 0.42, -0.52, 0.42]]; crown(S, C, [0, 0.35, 0], { pics: ['oakA', 'birch'], per: 17, size: 0.72, dark: 0.4, sway: 0.15, lift: 0.4 });
  const n = lod ? 9 : 20; for (let i = 0; i < n; i++) { const c = C[i % 4], a = i * 2.4, e = S.u(0.05, 1.2), o = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], s = lod ? 0.13 : S.u(0.075, 0.115), p = add(c.slice(0, 3), o, c[3] * 1.12), x = unit(cross([0.1, 1, 0], o)), y = cross(o, x), g = S.u(0.75, 1); S.card(p, x.map((q) => q * s), y.map((q) => q * s), i % 2 ? 'fl0' : 'fl1', () => unit(add(o, [0, 1, 0], 0.6)), [1.5, 1.02 * g, 1.16 * g], { tint: 0, sway: 0.15 }); } return Object.assign(S.geo(), { name: 'rose' });
}
// three more after Unreal's plants.py: cattails at the water, heath on the downs, grey thorn bushes on dry ground
function cattail(lod) {
  const S = new Shape(31), n = lod ? 9 : 26; for (let i = 0; i < n; i++) { const a = i * 2.4 + S.u(-0.3, 0.3), q = 0.4 * Math.sqrt((i + 0.5) / n), old = i % 6 === 5, e = old ? 0.55 : S.u(0.06, 0.28); blade(S, [Math.cos(a) * q, -0.1, Math.sin(a) * q], unit([Math.cos(a + 0.5) * e, 1, Math.sin(a + 0.5) * e]), old ? S.u(0.8, 1.1) : S.u(1.2, 1.85), lod ? 0.07 : 0.034, old ? 0.5 : S.u(0.03, 0.22), old ? [0.3, 0.2, 0.09] : [0.07, 0.11, 0.035], old ? [0.46, 0.34, 0.17] : [0.24, 0.3, 0.1], lod); }
  const m = lod ? 4 : 7; for (let i = 0; i < m; i++) { const a = i * 2.4 + 1, q = 0.33 * Math.sqrt((i + 0.4) / m), h = S.u(1.45, 1.95), x = Math.cos(a) * q, z = Math.sin(a) * q, lx = S.u(-0.06, 0.06), lz = S.u(-0.06, 0.06), P = (y) => [x + lx * y, y, z + lz * y], w = uvAt('white', 0.5, 0.5); if (!lod) S.tube([P(0), P(h)], [0.012, 0.006], 3, 'white', [0.16, 0.2, 0.08], { sway: 0.05 }); S.tube([P(h * 0.74), P(h * 0.76), P(h * 0.83), P(h * 0.905), P(h * 0.92)], [0.006, 0.04, 0.046, 0.038, 0.005], lod ? 4 : 6, 'white', [0.15, 0.07, 0.03], { sway: 0.05 }); } return Object.assign(S.geo(), { name: 'cattail' });
}
function heath(lod) { // low, upright twigs with a haze of small purple bells
  const S = new Shape(11), n = lod ? 8 : 18; for (let i = 0; i < n; i++) { const a = i * 2.4, k = (i + 0.5) / n, o = 0.75 * Math.sqrt(k), d = unit([Math.cos(a) * o, 1, Math.sin(a) * o]), l = S.u(0.26, 0.34), b = [Math.cos(a) * o * 0.5, l * 0.9, Math.sin(a) * o * 0.5], sd = unit(cross(d, [Math.sin(a * 3), 0.1, Math.cos(a * 3)])), w = lod ? 0.36 : 0.26; S.card(b, sd.map((e) => e * w), d.map((e) => e * l), i % 2 ? 'birch' : 'oakA', (p) => unit([p[0], 1, p[2]]), (p) => (p[1] < 0.2 ? [0.2, 0.2, 0.12] : [0.5, 0.52, 0.32]), { tint: 0, sway: 0.08 });
    const s = lod ? 0.12 : 0.062, c = lod ? 2 : 8; for (let j = 0; j < c; j++) { const p = add(add(b, d, l * S.u(0.35, 1.1)), [S.u(-0.17, 0.17), 0, S.u(-0.17, 0.17)]), g = S.u(0.75, 1.15); S.card(p, sd.map((e) => e * s), add(d.map((e) => e * s), [0, 0.02, 0]), (i + j) % 2 ? 'fl0' : 'fl1', () => unit([p[0], 1.2, p[2]]), [0.3 * g, 0.1 * g, 0.33 * g], { tint: 0, sway: 0.1 }); } } return Object.assign(S.geo(), { name: 'heath' });
}
function thornBush(lod) { // more twig than leaf
  const S = new Shape(44), G = [2.4, 3.0, 4.0]; for (let i = 0; i < 7; i++) { const a = i * 0.9 + S.u(0, 0.4), d = unit([Math.cos(a) * 0.8, 1, Math.sin(a) * 0.8]), l = S.u(0.65, 0.95), P = [0, 1, 2, 3].map((q) => add([0, -0.1, 0], [d[0] * l * q / 3 * (1 + q * 0.12), d[1] * l * q / 3 * (1 - q * 0.05), d[2] * l * q / 3 * (1 + q * 0.12)])); S.tube(lod ? [P[0], P[3]] : P, lod ? [0.035, 0.012] : [0.036, 0.028, 0.02, 0.01], lod ? 3 : 5, 'oak', G, { tint: 0 });
    for (let j = 0; j < (lod ? 2 : 4); j++) { const p = P[Math.min(3, 1 + (j % 3))], e = unit([d[0] + S.u(-0.9, 0.9), S.u(0.3, 1), d[2] + S.u(-0.9, 0.9)]), s = S.u(0.3, 0.42) * (lod ? 1.25 : 1), rt = unit(cross(e, [S.u(-1, 1), 0.2, S.u(-1, 1)])); S.card(add(p, e, s * 0.7), rt.map((q) => q * s), e.map((q) => q * s), 'twig', () => unit([e[0], 0.8, e[2]]), [0.5, 0.43, 0.35], { tint: 0, sway: 0.12 }); if (j < 2) S.card(add(p, e, s), rt.map((q) => q * s * 0.55), e.map((q) => q * s * 0.55), 'birch', () => unit([e[0], 0.8, e[2]]), [0.3, 0.33, 0.22], { tint: 0, sway: 0.12 }); } } return Object.assign(S.geo(), { name: 'thornbush' });
}
function fern(seed) { const S = new Shape(seed); for (let i = 0; i < 4; i++) { const a = i * 0.785 + S.u(-0.2, 0.2), s = S.u(0.55, 0.75); S.card([Math.cos(a) * 0.05, s * 0.52, Math.sin(a) * 0.05], [Math.cos(a) * s * 1.35, 0, Math.sin(a) * s * 1.35], [-Math.sin(a) * 0.25 * s, s * 0.62, Math.cos(a) * 0.25 * s], 'fern', (p) => unit([p[0] * 0.5, 1, p[2] * 0.5]), (p) => mix(0.36, 0.74, clamp(p[1] / 0.8)), { sway: 0.1 }); } return S.geo(); }
const GREY = [9.5, 13.5, 20]; // evens out the brown of the bark, so a dead tree can take any colour
function dead(seed, lod) {
  const S = new Shape(seed), limb = (p, d, l, r, k) => { const P = [p]; let e = d; const n = 4; for (let i = 0; i < n; i++) { e = unit([e[0] + S.u(-0.3, 0.3), e[1] + S.u(-0.14, 0.2), e[2] + S.u(-0.3, 0.3)]); P.push(add(P[i], e, l / n)); } const Q = P.map((_, i) => r * (1 - (0.78 * i) / n)), some = (A) => (lod ? A.filter((_, i) => i % 2 === 0) : A); S.tube(some(P), some(Q), k ? (lod ? 4 : 7) : lod ? 3 : 4, 'oak', GREY.map((g) => g * 0.92), { tint: 1, flare: k && !lod ? 0.7 : 0 }); return [P, e]; };
  const [T] = limb([0, -0.3, 0], [S.u(-0.12, 0.12), 1, S.u(-0.12, 0.12)], 3.7, 0.3, true), at = (f) => { const q = f * (T.length - 1), i = Math.min(T.length - 2, Math.floor(q)); return add(T[i], add(T[i + 1], T[i], -1), q - i); };
  for (let i = 0; i < 7; i++) { const a = i * 2.3 + S.u(-0.3, 0.3), f = 0.42 + i * 0.08, [P, e] = limb(at(Math.min(0.96, f)), unit([Math.cos(a), S.u(0.5, 0.9), Math.sin(a)]), S.u(0.9, 1.6) * (1.25 - f * 0.5), 0.1 * (1.2 - f * 0.6), false), end = P[P.length - 1], s = S.u(0.42, 0.62), rt = unit(cross(e, [S.u(-1, 1), 0.2, S.u(-1, 1)])); S.card(add(end, e, s * 0.75), [rt[0] * s, rt[1] * s, rt[2] * s], [e[0] * s, e[1] * s, e[2] * s], 'twig', () => unit([e[0], 0.8, e[2]]), 1.5, { tint: 1, sway: 0.2 }); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3 * Math.sin(i * 5 + seed), o = [Math.cos(a), 0, Math.sin(a)], q = (r, y) => [T[1][0] * 0.3 + o[0] * r, y, o[2] * r]; if (lod && i % 2) continue; S.tube([q(0.1, 0.62), q(0.36, 0.2), q(0.72, -0.02), q(1.1, -0.28)], [0.17, 0.17, 0.11, 0.04], lod ? 3 : 6, 'oak', GREY.map((g) => g * 0.82), { tint: 1 }); } // roots that stand out of the ground
  if (!lod) { const e = T[T.length - 1]; for (let i = 0; i < 5; i++) { const a = i * 1.257, o = [Math.cos(a), 0, Math.sin(a)], sd = [-o[2] * 0.075, 0, o[0] * 0.075], uv = uvAt('oak', 0.5, 0.2), b = add(add(e, o, 0.07), [0, -0.12, 0]), n = unit([o[0], 0.2, o[2]]), h = 0.3 + 0.25 * Math.abs(Math.sin(i * 7 + seed)), A = S.v(add(b, sd, -1), n, uv, GREY, 1), B = S.v(add(b, sd), n, uv, GREY, 1), C = S.v(add(b, [o[0] * 0.05, h, o[2] * 0.05]), n, uv, GREY, 1); S.i.push(A, B, C, B, A, C); } } // the top broke off long ago
  return S.geo();
}
function reeds(seed) { const S = new Shape(seed), n = 3; for (let i = 0; i < n; i++) { const a = (i / n) * 3.14 + 0.3, w = 0.42; S.card([Math.cos(a) * 0.1 * i, 0.82, Math.sin(a) * 0.12], [Math.cos(a) * w, 0, Math.sin(a) * w], [0, 0.95, 0], 'reed', () => [0, 1, 0], (p) => (p[1] < 0.5 ? [0.15, 0.2, 0.09] : [0.33, 0.4, 0.2]), { tint: 0, sway: (p) => (p[1] > 0.6 ? 0.3 : 0), flip: i % 2 > 0 }); } return S.geo(); }
function brambles(seed) { // arching thorn stems
  const S = new Shape(seed); for (let i = 0; i < 5; i++) { const a = i * 1.26 + S.u(-0.3, 0.3), l = S.u(1.0, 1.7), h = S.u(1.0, 1.9), P = Array.from({ length: 7 }, (_, q) => { const t = q / 6; return [Math.cos(a + t * 0.7) * l * t, -0.1 + h * Math.sin(t * 2.5) * 1.15, Math.sin(a + t * 0.7) * l * t]; }); S.tube(P, P.map((_, q) => 0.085 * (1 - q / 7)), 5, 'oak', [2.3, 1.5, 2.6]);
    for (let q = 1; q < 6; q++) for (const s of [1, -1]) { const p = P[q], o = unit([Math.cos(a + 1.57) * s, S.u(0.1, 0.9), Math.sin(a + 1.57) * s]), w = unit(cross(o, [0, 1, 0.3])), c = [0.24, 0.13, 0.15], uv = uvAt('white', 0.5, 0.5), n = [0, 1, 0]; const A = S.v(add(p, w, 0.045), n, uv, c), B = S.v(add(p, w, -0.045), n, uv, c), D = S.v(add(p, o, 0.3), n, uv, [0.62, 0.4, 0.36]); S.i.push(A, B, D); }
    if (i % 2) S.card(add(P[4], [0, 0.05, 0]), [0.3, 0, 0.1], [0, 0.26, 0.05], 'birch', () => [0, 1, 0], [0.42, 0.24, 0.3], { tint: 0 }); } return S.geo();
}
function flowers(seed, spikes) { // a low rosette of leaves and three heads that take the flower's colour
  const S = new Shape(seed), up = () => [0, 1, 0]; for (const a of [0.3, 1.87]) S.card([0, 0.1, 0], [Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17], [0, 0.11, 0], 'fl3', up, 0.42, { tint: 0 });
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.5, x = Math.cos(a) * 0.1, z = Math.sin(a) * 0.1, h = [0.42, 0.33, 0.27][i], s = [0.085, 0.075, 0.065][i];
    if (spikes) { S.card([x, h * 0.62, z], [Math.cos(a) * s * 0.9, 0, Math.sin(a) * s * 0.9], [0, s * 2.1, 0], 'fl2', up, 1.5, { sway: 0.05 }); continue; }
    const A = S.v([x * 0.2, 0.04, z * 0.2], [0, 1, 0], uvAt('white', 0.5, 0.5), [0.12, 0.24, 0.06]), B = S.v([x * 0.2 + 0.012, 0.04, z * 0.2], [0, 1, 0], uvAt('white', 0.5, 0.5), [0.12, 0.24, 0.06]), C = S.v([x, h, z], [0, 1, 0], uvAt('white', 0.5, 0.5), [0.2, 0.36, 0.1]); S.i.push(A, B, C);
    const n = unit([Math.cos(a) * 0.75, 1, Math.sin(a) * 0.75]), r = unit(cross([0, 0, 1], n)), u = cross(n, r); S.card([x, h, z], [r[0] * s, r[1] * s, r[2] * s], [u[0] * s, u[1] * s, u[2] * s], i % 2 ? 'fl1' : 'fl0', up, 1.5, { sway: 0.05 }); } return S.geo();
}
function crop(seed) { const S = new Shape(seed); for (let i = 0; i < 3; i++) { const a = i * 1.05; S.card([0, 0.2, 0], [Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36], [0, 0.3, 0], 'crop', () => [0, 1, 0], (p) => (p[1] < 0.1 ? [0.2, 0.26, 0.2] : [0.42, 0.52, 0.42]), { tint: 0 }); } return S.geo(); }
function tallGrass(seed) { const S = new Shape(seed); for (let i = 0; i < 3; i++) { const a = i * 1.05 + 0.2, u0 = S.u(0, 0.6), w = 0.62; S.card([Math.cos(a + 1) * 0.14, 0.27, Math.sin(a + 1) * 0.14], [Math.cos(a) * w, 0, Math.sin(a) * w], [0, 0.34, 0], i ? 'grassA' : 'grassB', () => [0, 1, 0], (p) => (p[1] < 0.1 ? [0.38, 0.42, 0.34] : [0.62, 0.74, 0.5]), { sway: (p) => (p[1] > 0.2 ? 0.12 : 0), u0, u1: u0 + 0.4 }); } return S.geo(); }

// rocks: a lump of stone cut by flat breaks; three shapes and a tall and a flat one, drawn with the rock channel of the ground sheet
function stone(seed, small, { tall = false, flat = false } = {}) { // one shape from near to far: every face of a rock catches the light, so another cut would show. Small ones have fewer faces
  const S = new Shape(seed), n = small ? 6 : 10, m = small ? 4 : 6, cuts = Array.from({ length: tall ? 9 : 13 }, (_, i) => { const a = i * 2.4 + S.u(-0.4, 0.4), y = tall ? S.u(-0.25, 0.3) : S.u(-0.5, 0.9); return [unit([Math.cos(a), y, Math.sin(a)]), S.u(0.72, 0.98)]; }); cuts.push([unit([S.u(-0.35, 0.35), 1, S.u(-0.35, 0.35)]), tall ? 0.95 : flat ? 0.6 : S.u(0.62, 0.86)]);
  const at = (o) => { let k = 1.12; for (const [d, h] of cuts) { const q = dot(o, d); if (q > 0.05) k = Math.min(k, h / q); } k *= 1 + 0.035 * Math.sin(o[0] * 9 + seed) * Math.sin(o[1] * 8) + 0.03 * Math.sin(o[2] * 11 + o[1] * 5); const w = tall ? 1 - 0.28 * clamp(o[1] * k) : 1; return [o[0] * k * w, o[1] * k, o[2] * k * w]; };
  const P = [], rows = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n }, (_, j) => { const t = (i / m) * 2.35, a = ((j + (i % 2) * 0.5) / n) * 6.283; P.push(at([Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)])); return P.length - 1; }));
  const F = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const q = (j + 1) % n, [a, b, c, d] = [rows[i][j], rows[i][q], rows[i + 1][q], rows[i + 1][j]]; if (i % 2) { F.push([a, b, d], [b, c, d]); } else { F.push([a, b, c], [a, c, d]); } }
  const N = P.map(() => [0, 0, 0]), fn = F.map(([a, b, c]) => { let q = cross(add(P[c], P[a], -1), add(P[b], P[a], -1)); if (dot(q, P[a]) < 0) q = [-q[0], -q[1], -q[2]]; return q; }); F.forEach((f, i) => f.forEach((e) => { N[e] = add(N[e], fn[i]); }));
  F.forEach((f, i) => { const u = unit(fn[i]); if (Math.hypot(...fn[i]) < 1e-5) return; const q = f.map((e) => S.v(P[e], unit(add([u[0] * 0.75, u[1] * 0.75, u[2] * 0.75], unit(N[e]), 0.45)), [0, 0], mix(0.55, 1.08, clamp((P[e][1] + 0.35) / 1.0)))); const w = cross(add(P[f[1]], P[f[0]], -1), add(P[f[2]], P[f[0]], -1)); if (dot(w, u) < 0) q.reverse(); S.i.push(...q); }); return S.geo();
}
function crystal(seed) { // six-sided shafts with cut tips
  const S = new Shape(seed), uv = uvAt('white', 0.5, 0.5); for (const [x, z, h, r, lx, lz] of [[0, 0, 3.6, 0.4, 0.05, 0], [0.5, 0.2, 2.1, 0.27, 0.32, 0.1], [-0.45, -0.2, 1.7, 0.24, -0.36, -0.12], [0.1, -0.5, 1.2, 0.18, 0.05, -0.4], [-0.15, 0.48, 0.95, 0.16, -0.1, 0.45]]) for (let j = 0; j < 6; j++) { const c = (k, y, q) => [x + lx * y + Math.cos((k / 6) * 6.283) * r * q, y, z + lz * y + Math.sin((k / 6) * 6.283) * r * q], f = 0.62 + 0.42 * Math.abs(Math.sin(j * 1.7 + x * 3)), t = [x + lx * h + 0.06, h, z + lz * h], V = (p, k) => S.v(p, [0, 1, 0], uv, f * k, 1); const a = V(c(j, -0.2, 0.85), 0.35), b = V(c(j + 1, -0.2, 0.85), 0.35), d = V(c(j + 1, h * 0.74, 1), 0.95), e = V(c(j, h * 0.74 - 0.12, 1), 0.95); S.quad(b, a, e, d); S.i.push(V(c(j + 1, h * 0.74, 1), 1.15), V(c(j, h * 0.74 - 0.12, 1), 1.15), V(t, 1.45)); } return S.geo();
}
const lathe = (S, prof, n, col, tint = 1, bumps = 0, up = false) => { // from the top down; up = true for a profile that climbs
  const rows = prof.map(([r, y], i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], nn = unit([b[1] - a[1], a[0] - b[0], 0]); return Array.from({ length: n + 1 }, (_, j) => { const q = ((j % n) / n) * 6.283, w = 1 + bumps * Math.sin(q * 3 + 1); return S.v([Math.cos(q) * r * w, y, Math.sin(q) * r * w], [nn[0] * Math.cos(q), nn[1], nn[0] * Math.sin(q)].map((e) => (up ? e : -e)), uvAt('white', 0.5, 0.5), col(i, j), tint); }); }); for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) S.quad(...(!up ? [rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j]] : [rows[i][j + 1], rows[i][j], rows[i + 1][j], rows[i + 1][j + 1]])); };
// a giant mushroom's cap after Unreal's GlowTree and GlowMushroom: a dark dappled crown that takes the light, a wavy rim, and gills underneath that shine; little ones stand round its foot.
// The second number of leafK is how much a corner shines by itself (see capMaterial)
function cap(lod) {
  const S = new Shape(5), W = uvAt('white', 0.5, 0.5), one = (x0, y0, z0, k, tilt, n, rings, seed, spots) => {
    const ca = Math.cos(tilt), sa = Math.sin(tilt), at = (p) => [x0 + (p[0] * ca + (p[1] - 1.6) * sa) * k, y0 + (1.6 + (p[1] - 1.6) * ca - p[0] * sa) * k, z0 + p[2] * k], dir = (o) => unit([o[0] * ca + o[1] * sa, o[1] * ca - o[0] * sa, o[2]]);
    const rim = (t) => 1 + 0.035 * Math.sin(t * 5 + seed) + 0.02 * Math.sin(t * 9 + seed * 2), R = 1.22, H = 0.82, rows = []; // crown, from the top to the rolled rim
    for (let i = 0; i <= rings; i++) { const e = (i / rings) * 1.72, q = Math.sin(Math.min(e, 1.5708)) * (e > 1.5708 ? 1 - (e - 1.5708) * 0.35 : 1), y = 1.64 + Math.cos(e) * H; rows.push(Array.from({ length: n + 1 }, (_, j) => { const t = (j / n) * 6.2832, w = 1 + (rim(t) - 1) * q * q, x = Math.cos(t) * R * q * w, z = Math.sin(t) * R * q * w, m = 0.5 + 0.5 * Math.sin(x * 3.1 + seed + 1.3 * Math.sin(z * 2.7)) * Math.sin(z * 3.3 + 1.1 * Math.sin(x * 2.3 + seed)), edge = clamp((q - 0.86) / 0.14) * (e > 1.2 ? 1 : 0); return S.v(at([x, y + 0.05 * Math.sin(t * 5 + seed) * q * q * q, z]), dir([Math.cos(t) * Math.sin(e), Math.cos(e) + 0.05, Math.sin(t) * Math.sin(e)]), W, mix(0.13 + 0.27 * m, 0.8, edge * 0.75) * mix(1.12, 0.86, q), 1, edge * 0.4); })); }
    const G = [[1, 1.5], [0.62, 1.68], [0.2, 1.78]], gr = G.map(([q, y], i) => Array.from({ length: n + 1 }, (_, j) => { const t = (j / n) * 6.2832, c = R * q * 0.955 * (i ? 1 : rim(t)), low = j % 2; return S.v(at([Math.cos(t) * c, y - (low ? 0.07 * q : 0) + (i ? 0 : 0.05 * Math.sin(t * 5 + seed)), Math.sin(t) * c]), dir([0, -1, 0]), W, (low ? 1.5 : 0.6) * [1, 0.95, 0.8][i], 0.8, 1); }));
    for (const T of [rows, [rows[rings], gr[0]], gr]) for (let i = 0; i < T.length - 1; i++) for (let j = 0; j < n; j++) S.quad(T[i][j + 1], T[i][j], T[i + 1][j], T[i + 1][j + 1]);
    for (let q = 0; q < spots; q++) { const t = q * 2.4 + seed, e = 0.22 + Math.sqrt((q + 0.5) / spots) * 0.98, o = [Math.sin(e) * Math.cos(t), Math.cos(e), Math.sin(e) * Math.sin(t)], c = [o[0] * R, 1.64 + o[1] * H, o[2] * R], s = S.u(0.05, 0.15) * (1.15 - 0.5 * e / 1.3), nn = unit([o[0] / R, o[1] / H, o[2] / R]), u1 = unit(cross([0.3, 0.1, 1], nn)), u2 = cross(nn, u1), mid = S.v(at(add(c, nn, 0.06)), dir(nn), W, 1.5, 0.75, 0.3), ring = Array.from({ length: 8 }, (_, j) => { const w = (j / 8) * 6.2832, z = s * (1 + 0.22 * Math.sin(w * 2 + q) + 0.12 * Math.sin(w * 3 + q * 2)); return S.v(at(add(add(add(c, u1, Math.cos(w) * z), u2, Math.sin(w) * z), nn, 0.034 - z * z * 0.3)), dir(add(nn, add([u1[0] * Math.cos(w), u1[1] * Math.cos(w), u1[2] * Math.cos(w)], u2, Math.sin(w)), 0.5)), W, 1.12, 0.85, 0.2); }); ring.forEach((_, j) => S.i.push(mid, ring[j], ring[(j + 1) % 8])); }
  };
  one(0, 0, 0, 1, 0.07, [36, 18, 10][lod], [10, 6, 4][lod], 1.3, [17, 9, 0][lod]);
  if (lod < 2) for (const [t, q, k, l] of [[0.5, 0.78, 0.30, 0.16], [2.6, 0.92, 0.21, -0.12], [4.3, 0.72, 0.38, 0.1]].slice(0, lod ? 2 : 3)) { const x = Math.cos(t) * q, z = Math.sin(t) * q; one(x, -0.02, z, k, l, lod ? 8 : 14, lod ? 3 : 5, t * 3, lod ? 0 : 5); S.tube([[x, -0.05, z], [x + l * 0.2 * k, 0.8 * k, z], [x, 1.72 * k, z]], [0.34 * k, 0.2 * k, 0.22 * k], lod ? 5 : 8, 'white', (p, i) => { const c = mix(0.24, 0.44, i); return [c, c * 0.88, c * 0.7]; }); }
  return S.geo();
}
function stem(lod) { const S = new Shape(6); lathe(S, lod ? [[0.46, -0.05], [0.26, 0.6], [0.22, 1.3], [0.25, 1.8]] : [[0.46, -0.05], [0.33, 0.22], [0.24, 0.8], [0.22, 1.3], [0.25, 1.8]], lod ? 6 : 10, (i, j) => { const k = (lod ? 0.93 : j % 2 ? 0.86 : 1) * (lod ? [0.5, 0.86, 0.95, 0.6][i] : [0.5, 0.72, 0.9, 0.95, 0.6][i]); return [0.42 * k, 0.37 * k, 0.29 * k]; }, 0, 0, true); lathe(S, [[0.23, 1.32], [0.42, 1.12], [0.4, 1.09]].slice(0, lod ? 2 : 3), lod ? 6 : 10, (i, j) => [0.45, j % 2 ? 0.32 : 0.42, 0.25][i], 0); return S.geo(); }
// kind 0: two arms. 1: a young one, a column that swells a little in the middle. 2: an old one, four arms all round, each its own length
function cactus(lod, kind = 0) {
  const S = new Shape(8 + kind), n = lod ? 8 : 20, rib = (P, Q) => { const s0 = S.p.length / 3; S.tube(P, Q, n, 'white', 1, { tint: 1, vs: 0.1 }); /* vs: at the usual pace a tall one runs off the plain part of the leaf sheet */ for (let i = s0; i < S.p.length / 3; i++) { const j = (i - s0) % (n + 1), r = Math.floor((i - s0) / (n + 1)), o = j % 2; if (!lod) for (let k = 0; k < 3; k++) S.p[i * 3 + k] = mix(P[r][k], S.p[i * 3 + k], o ? 0.84 : 1.06); const c = (lod ? 0.5 : o ? 0.26 : 0.72) * (kind === 2 && r === 0 ? 0.6 : 1); S.c.splice(i * 3, 3, c * 1.08, c * 0.86, c * (o || lod ? 0.95 : 0.78)); } }; // dusty, not lawn green
  const H = [5.3, 3.5, 6.1][kind], lean = 0, tilt = [0, 0.03, 0.045][kind], fat = [[0.92, 1, 0.98, 0.72], [0.8, 1.08, 0.94, 0.68], [1.04, 0.98, 0.9, 0.66]][kind], R = [0.46, 0.44, 0.5][kind], tip = [lean, H - 0.2 + R * 0.9];
  rib([[0, -0.2, 0], [lean * 0.25, -0.2 + H * 0.5, 0], [lean * 0.9, H - 0.2, 0], [lean, H - 0.2 + R * 0.55, 0], [lean, tip[1], 0]], [...fat.map((f) => f * R), 0.02]);
  const arm = (t, y, x, h, r) => { const c = Math.cos(t), d = Math.sin(t), P = [[0.3, y], [x * 0.72, y + 0.02], [x, y + 0.36], [x, y + h], [x, y + h + r * 0.6], [x, y + h + r * 0.95]].map(([u, v]) => [u * c + lean * 0.4, v, u * d]); rib(P, [r * 0.85, r * 0.95, r, r * 0.98, r * 0.72, 0.02]); return P[5]; };
  const tops = [[tip[0], tip[1], 0]]; if (kind === 0) { arm(0, 2.2, 1.45, 1.9, 0.29); arm(3.14, 3.0, 1.2, 1.4, 0.27); } if (kind === 2) for (const q of [[0.2, 2.0, 1.4, 2.5, 0.3], [1.9, 3.1, 1.15, 1.2, 0.25], [3.4, 2.5, 1.35, 1.9, 0.28], [4.9, 3.5, 1.05, 1.5, 0.24]]) tops.push(arm(...q));
  if (!lod && kind !== 1) for (const [x, y, z] of tops.slice(0, 3)) for (let i = 0; i < (tops.length > 1 ? 3 : 5); i++) { const a = i * (tops.length > 1 ? 2.1 : 1.25), w = tops.length > 1 ? 0.13 : 0.2; ball(S, [x + Math.cos(a) * w, y - 0.03, z + Math.sin(a) * w], 0.085, kind === 2 ? [0.85, 0.78, 0.6] : [0.8, 0.12, 0.2], 5, 3); }
  for (let i = 0; i < S.p.length; i += 3) S.p[i] += S.p[i + 1] * tilt; return S.geo(); // tilted as a whole: a bend in the column would twist its ribs
}
function barrel() { const S = new Shape(9), n = 22, P = [0, 1, 2, 3, 4, 5].map((i) => { const t = (i / 5) * 2.5; return [Math.sin(t + 0.05) * 0.72, 0.52 + Math.cos(t) * 0.62]; }); lathe(S, P, n, (i, j) => { const c = j % 2 ? 0.24 : 0.72; return [c, c, c * 0.75]; }, 1); for (let i = 0; i < S.p.length / 3; i++) if ((i % (n + 1)) % 2) { S.p[i * 3] *= 0.86; S.p[i * 3 + 2] *= 0.86; } for (let i = 0; i < 6; i++) ball(S, [Math.cos(i * 1.05) * 0.17, 1.15, Math.sin(i * 1.05) * 0.17], 0.09, i % 2 ? [0.7, 0.1, 0.18] : [0.8, 0.36, 0.06], 5, 3); return S.geo(); }

/* ---------- nothing pops ----------
   Every plant knows how far it is from you. Between two distances it hands over from one shape to the next, a few dots at a time, and small things grow out of the ground instead.
   HERE: your place, how much of the full distance is in use, how far the grass reaches. HERO: the middle of the hero, whom no plant may hide. */
const HERE = { value: new Vector4(0, 0, 1, 1) }, HERO = { value: new Vector3(0, -1e5, 0) };
// a computer has the strength to do all this further off (pace.js). HERE.z above 1 stretches what is near and leaves the far rim, where the haze begins, alone
export const PC = !!globalThis.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
const reach = (d, k) => { if (k <= 1) return d / k; const t = clamp((d - 70) / 95, 0, 1), s = t * t * (3 - 2 * t); return d / (k + (1 - k) * s); };
const DOTS = 'fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( 0.06711056, 0.00583715 ) ) ) )';
const GROUNDLIKE = { value: new Vector4(0.87, 0.995, 1.117, 0) }; // what turns the colour a blade was given into the colour the ground there shows (work/grasscol.mjs measures it). a: 1 shows every blade so
const FRAME = { value: 0 }, GLASS = (globalThis.devicePixelRatio || 1) < 2; // main.js smooths edges on exactly these screens
// band: [starts, whole, starts to go, gone] in metres. see: it makes way for the camera, and is this many metres tall. small: shrinks into the ground, each at its own moment. grass: goes by the reach of the grass
export function banded(m, band, { small = false, grass = false, see = false } = {}) {
  if (!small && GLASS) m.alphaToCoverage = true; const old = m.onBeforeCompile, key = m.customProgramCacheKey(), B = { value: new Vector4(...band) };
  m.onBeforeCompile = (sh, r) => {
    old.call(m, sh, r); sh.uniforms.uBand = B; sh.uniforms.uHere = HERE; if (see) sh.uniforms.uHero = HERO;
    sh.vertexShader = `uniform vec4 uBand; uniform vec4 uHere; ${see ? 'uniform vec3 uHero;' : ''} ${small ? '' : 'varying vec3 vBand;'}\n` + sh.vertexShader.replace('#include <project_vertex>', `${small ? '' : 'vBand = vec3( 1.0, 0.0, 1.0 );'}
      #ifdef USE_INSTANCING
      { vec2 at = instanceMatrix[3].xz; float far = distance( at, uHere.xy ), d = far / ${grass ? 'uHere.w' : '( uHere.z > 1.0 ? mix( uHere.z, 1.0, smoothstep( 70.0, 165.0, far ) ) : uHere.z )'};
        ${small ? 'd /= 0.78 + 0.22 * fract( sin( dot( floor( at * 7.0 ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); transformed *= 1.0 - smoothstep( uBand.z, uBand.w, d );' : `vBand.xy = vec2( uBand.y > 0.0 ? clamp( 2.0 * ( d - uBand.x ) / ( uBand.y - uBand.x ), 0.0, 1.0 ) : 1.0, clamp( 2.0 * ( d - uBand.z ) / ( uBand.w - uBand.z ) - 1.0, 0.0, 1.0 ) ); if ( vBand.x <= 0.0 || vBand.y >= 1.0 ) transformed *= 0.0;`}
      }
      #endif
      #include <project_vertex>
      ${see ? `#ifdef USE_INSTANCING
      { // a plant between the eye and the hero thins out by where it stands, never by the clock: a little at a time as the way opens or closes, so nothing blinks. see: how tall the plant is
        vec3 root = instanceMatrix[3].xyz; vec2 E = cameraPosition.xz, way = uHero.xz - E; float len = length( way ), size = length( instanceMatrix[1].xyz ); if ( len > 1.0 && len < 16.0 ) { way /= len;
          vec2 q = root.xz - E; float on = dot( q, way ), off = abs( q.x * way.y - q.y * way.x ), top = root.y + size * float( ${see}.0 ), eyeLine = mix( cameraPosition.y, uHero.y, clamp( on / len, 0.0, 1.0 ) );
          float a = ( 1.0 - smoothstep( 1.0, 2.8, off ) ) * ( 1.0 - smoothstep( len - 4.6, len - 0.8, on ) ) * smoothstep( -4.0, -2.0, on ), b = 1.0 - smoothstep( 2.0, 5.0, length( q ) );
          vBand.z = 1.0 - max( a, b ) * ( 1.0 - smoothstep( top - 0.6, top + 0.4, eyeLine ) ); } }
      #endif` : ''}`);
    if (grass) { // a blade comes up in the colour of the ground it stands on, and takes its own light and dark only as you come near: there is no rim to see
      m.userData.like = GROUNDLIKE; sh.uniforms.uLike = GROUNDLIKE; sh.vertexShader = 'uniform vec4 uLike; varying vec4 vGnd;\n' + sh.vertexShader.replace('{ vec2 at = instanceMatrix[3].xz;', 'vGnd.a = 1.0;\n      { vec2 at = instanceMatrix[3].xz;').replace('d /= 0.78', 'vGnd.a = max( uLike.a, smoothstep( 11.0, 22.0, d ) ); d /= 0.78').replace('vFogK = smoothstep', 'vGnd.rgb = instanceColor.rgb * uLike.rgb * lit * 0.31830988618; vFogK = smoothstep');
      sh.fragmentShader = 'varying vec4 vGnd;\n' + sh.fragmentShader.replace('leaf.rgb * diffuse * vLit', 'mix( leaf.rgb * diffuse * vLit, vGnd.rgb, vGnd.a )'); }
    if (small) return; if (see) sh.uniforms.uFrame = FRAME;
    // the new shape comes in whole before the old one leaves, so nothing behind them shows through. Where the screen smooths its edges, a dot can be partly covered and the change reads as glass; elsewhere the dots are too fine to see
    sh.fragmentShader = (see ? 'uniform float uFrame;\n' : '') + 'varying vec3 vBand;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', `float cover = 1.0;
      if ( vBand.x < 1.0 || vBand.y > 0.0 || vBand.z < 1.0 ) { cover = vBand.x * ( 1.0 - vBand.y ) * vBand.z; float dots = ${DOTS};${see ? ' if ( vBand.z < 1.0 ) dots = fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ) + uFrame * 5.588238, vec2( 0.06711056, 0.00583715 ) ) ) );' : ''} ${GLASS ? 'cover += ( dots - 0.5 ) * 0.25; if ( cover < 0.1 ) discard; cover = min( cover, 1.0 );' : 'if ( dots >= cover ) discard; cover = 1.0;'} }
      #include <clipping_planes_fragment>`).replace('#include <dithering_fragment>', 'gl_FragColor.a *= cover;');
  }; m.customProgramCacheKey = () => key + (small ? 'small' : 'band') + (grass ? 'g' : '') + (see ? 's' + see : ''); return m;
}
// shadows are only worked out round you; at the rim they fade instead of ending in a line
export function softShadowRim() { const a = 'return mix( 1.0, shadow, shadowIntensity );', c = ShaderChunk.shadowmap_pars_fragment, i = c.indexOf(a); if (i > 0) ShaderChunk.shadowmap_pars_fragment = c.slice(0, i) + `float rim = 1.0 - smoothstep( 0.7, 0.98, length( shadowCoord.xy - 0.5 ) * 2.0 );
#ifdef FAR_SHADE
 return mix( 1.0, mix( farShade(), shadow, rim ), shadowIntensity );
#else
 return mix( 1.0, shadow, shadowIntensity * rim );
#endif
` + c.slice(i + a.length); }
/* ---------- shadows far off ----------
   A second, coarser picture of what the trees and stones shade, FAR_R metres round you. It is drawn a few lists at a time into a spare picture and shown when whole, so no frame carries it all.
   The sharp shadows near you lie over it and hand over to it at their rim: a tree's shadow is always there, however far off, and nothing appears as you walk.
   red: shaded. green: how high the thing is that shades, so that a hill does not get the shadow of what stands behind it */
const FAR_R = 140, FAR = { map: { value: null }, r: { value: new Vector4() }, u: { value: new Vector4() } };
const FAR_GLSL = `uniform sampler2D uFsMap; float farAt( vec3 f ) { vec4 t = texture2D( uFsMap, f.xy ); return 1.0 - t.r * ( 1.0 - smoothstep( 0.5, 2.5, f.z - ( t.g / max( t.r, 0.01 ) * 200.0 - 50.0 ) ) ) * ( 1.0 - smoothstep( 0.8, 0.98, length( f.xy - 0.5 ) * 2.0 ) ); }\n`, FAR_AT = 'vec3( dot( uFsR, vec4( FP, 1.0 ) ), dot( uFsU, vec4( FP, 1.0 ) ), FP.y )';
const farUniforms = (sh) => { sh.uniforms.uFsMap = FAR.map; sh.uniforms.uFsR = FAR.r; sh.uniforms.uFsU = FAR.u; };
const solids = new Set(); export const shadeFar = (m) => { solids.add(m); return m; }; // a fixed thing (a house) whose shadow is to be seen from afar too
let fars = null;
export function farShadows(renderer, dir, x, y, z, part = 0.08) { // once a frame, before the picture. part: how much of it is drawn now
  if (!fars) { const T = () => new WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }), r = { value: new Vector4() }, u = { value: new Vector4() };
    fars = { pic: [T(), T()], show: 0, at: null, todo: null, r, u, scene: new Scene(), cam: new Camera(), own: new Map(), mat: new ShaderMaterial({ side: DoubleSide, depthTest: false, depthWrite: false, uniforms: { map: { value: leafTex }, r, u }, vertexShader: 'uniform vec4 r, u; varying vec2 vU; varying float vH; void main() { vec4 p = modelMatrix * instanceMatrix * vec4( position, 1.0 ); vU = uv; vH = ( p.y + 50.0 ) / 200.0; gl_Position = vec4( dot( r, vec4( p.xyz, 1.0 ) ) * 2.0 - 1.0, dot( u, vec4( p.xyz, 1.0 ) ) * 2.0 - 1.0, 0.0, 1.0 ); }', fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying float vH; void main() { if ( texture2D( map, vU ).a < 0.4 ) discard; gl_FragColor = vec4( 1.0, vH, 0.0, 1.0 ); }' }) }; fars.solid = fars.mat.clone(); fars.solid.uniforms = { r, u }; fars.solid.vertexShader = fars.mat.vertexShader.replace('* instanceMatrix ', ''); fars.solid.fragmentShader = 'varying float vH; void main() { gl_FragColor = vec4( 1.0, vH, 0.0, 1.0 ); }'; fars.scene.matrixWorldAutoUpdate = false; }
  const F = fars, leap = !F.at || Math.hypot(F.at[0] - x, F.at[1] - z) > 60;
  if (leap || (!F.todo && (Math.hypot(F.at[0] - x, F.at[1] - z) > 8 || F.at[2].distanceToSquared(dir) > 2e-5))) { // begin a new one
    const l = Math.hypot(dir.x, dir.z) || 1, R = [dir.z / l, 0, -dir.x / l], U = [dir.y * R[2], dir.z * R[0] - dir.x * R[2], -dir.y * R[0]], c = wholeSteps(x, y, z, dir, FAR_R * 2 / 1024), k = 1 / (2 * FAR_R), put = (v, a) => v.set(a[0] * k, a[1] * k, a[2] * k, 0.5 - (a[0] * c[0] + a[1] * c[1] + a[2] * c[2]) * k);
    put(F.r.value, R); put(F.u.value, U); F.at = [x, z, dir.clone()]; F.fresh = true; F.todo = [...solids].filter((m) => { if (!m.parent) return false; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateWorldMatrix(true, false); const b = m.geometry.boundingSphere; FAR_MID.copy(b.center).applyMatrix4(m.matrixWorld); return Math.hypot(FAR_MID.x - x, FAR_MID.z - z) - b.radius < FAR_R * 1.3; }).concat(lands.filter((L) => L.m.castShadow && Math.hypot(L.x - x, L.z - z) - L.r < FAR_R * 1.3)); F.all = F.todo.length;
  }
  if (!F.todo) return; const some = F.todo.splice(0, Math.max(2, Math.ceil(F.all * part)));
  for (const L of some) { let o = F.own.get(L); if (L.isMesh) { if (!o) { o = new Mesh(L.geometry, F.solid); o.frustumCulled = false; F.own.set(L, o); } o.matrixWorld.copy(L.matrixWorld); F.scene.add(o); continue; } if (!o) { const g = L.d[Math.min(1, L.d.length - 1)].o.geometry; o = new InstancedMesh(g, F.mat, 0); o.frustumCulled = false; F.own.set(L, o); } o.instanceMatrix = L.m.instanceMatrix; o.count = L.m.count; F.scene.add(o); }
  const back = F.pic[1 - F.show], was = renderer.getRenderTarget(), auto = renderer.autoClear, last = !F.todo.length; renderer.getClearColor(FAR_CLEAR); const alpha = renderer.getClearAlpha(); back.texture.generateMipmaps = last; renderer.setRenderTarget(back); renderer.autoClear = false; if (F.fresh) { renderer.setClearColor(0, 0); renderer.clear(true, false, false); renderer.setClearColor(FAR_CLEAR, alpha); F.fresh = false; }
  renderer.render(F.scene, F.cam); renderer.setRenderTarget(was); renderer.autoClear = auto; F.scene.clear(); if (last) { F.todo = null; F.show = 1 - F.show; FAR.map.value = back.texture; FAR.r.value.copy(F.r.value); FAR.u.value.copy(F.u.value); }
}
const FAR_CLEAR = new Color(), FAR_MID = new Vector3();

// the middle of the shadow picture moves in whole dots of that picture, measured along the picture itself, so the shadows' edges keep still while you walk
export function wholeSteps(x, y, z, sun, dot1) { const l = Math.hypot(sun.x, sun.z), r = [sun.z / l, 0, -sun.x / l], u = [sun.y * r[2], sun.z * r[0] - sun.x * r[2], -sun.y * r[0]], p = [x, y, z]; for (const a of [r, u]) { const d = p[0] * a[0] + p[1] * a[1] + p[2] * a[2], k = Math.round(d / dot1) * dot1 - d; for (let i = 0; i < 3; i++) p[i] += a[i] * k; } return p; }

/* ---------- materials ---------- */
let wind = { value: 0 }, sun = { value: null };
const TINT = `#if defined( USE_COLOR )
  vColor = vec3( 1.0 ) * color;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor.xyz *= mix( vec3( 1.0 ), instanceColor.xyz, leafK.x );
#endif`;
const SWAY = `#include <begin_vertex>
#ifdef USE_INSTANCING
  { vec3 ip = vec3( instanceMatrix[3] ); float ph = ip.x * 0.37 + ip.z * 0.23, hh = leafK.y * min( transformed.y * 0.05, 0.32 );
    transformed.x += ( sin( uTime * 1.25 + ph ) + 0.4 * sin( uTime * 2.9 + ph * 1.7 + position.z ) ) * hh * 0.45; transformed.z += cos( uTime * 1.05 + ph * 1.3 + position.x * 0.7 ) * hh * 0.35; }
#endif`;
// Leaves and grass cover most of what you see, so the light is worked out at their corners and each dot only looks up the leaf. Cards are lit by the crown's
// round shape, not by which way each card happens to face, and they glow a little with the sun behind them.
const LEAF_LIGHT = `#include <project_vertex>
  { vec4 lw = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    lw = instanceMatrix * lw;
  #endif
    vec3 nl = normalize( transformedNormal ), vd = normalize( ( modelMatrix * lw ).xyz - cameraPosition ); float back = pow( max( dot( vd, uSunW ), 0.0 ), 3.0 );
    float shade = 1.0;
    #ifdef LEAF_SHADE
    if ( receiveShadow ) { // the grass in the shade of a tree is dark too: four looks for each corner of a blade
      { vec3 FP = ( modelMatrix * lw ).xyz; shade = farAt( ${FAR_AT} ); }
      vec4 sc = directionalShadowMatrix[0] * ( modelMatrix * lw ); vec3 q = sc.xyz / sc.w; if ( q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0 ) { float rim = 1.0 - smoothstep( 0.7, 0.98, length( q.xy - 0.5 ) * 2.0 ); shade *= 1.0 - rim; for ( int i = 0; i < 4; i ++ ) shade += rim * 0.25 * step( q.z - 0.0015, unpackRGBAToDepth( texture2D( directionalShadowMap[0], q.xy + 0.0012 * vec2( float( i & 1 ) - 0.5, float( i >> 1 ) - 0.5 ) ) ) ); } }
    #endif
    vec3 lit = ambientLightColor + mix( hemisphereLights[0].groundColor, hemisphereLights[0].skyColor, 0.5 * dot( nl, hemisphereLights[0].direction ) + 0.5 ) + shade * max( dot( nl, directionalLights[0].direction ), 0.0 ) * directionalLights[0].color;
    #if NUM_POINT_LIGHTS > 0
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) if ( pointLights[ i ].color.r > 0.0 ) { vec3 pv = pointLights[ i ].position - mvPosition.xyz; float pd = length( pv ), pe = clamp( 1.0 - pow( pd / pointLights[ i ].distance, 4.0 ), 0.0, 1.0 ); lit += 0.5 * pointLights[ i ].color * pe * pe / max( pow( pd, pointLights[ i ].decay ), 0.01 ) * ( 0.6 + 0.4 * dot( nl, normalize( ( vec4( pv, 0.0 ) * viewMatrix ).xyz ) ) ); }
    #endif
    vLit = vColor.rgb * ( lit * 0.31830988618 + leafK.x * ( 0.5 * back + 0.05 * dot( uSunW, uSunW ) ) * vec3( 1.0, 0.95, 0.62 ) ); vFogK = smoothstep( fogNear, fogFar, - mvPosition.z );
    // a card of leaves seen almost from its edge is only a smear: it thins out as it turns away
    vEdge = 1.0;
    if ( leafK.z > 0.0 ) { vec3 cn = vec3( leafK.z * 255.0 - 128.0, 0.0, leafK.w * 255.0 - 128.0 ) / 127.0; cn.y = sqrt( max( 0.0, 1.0 - dot( cn.xz, cn.xz ) ) );
    #ifdef USE_INSTANCING
      cn = mat3( instanceMatrix ) * cn;
    #endif
      vEdge = smoothstep( 0.26, 0.68, abs( dot( normalize( mat3( modelMatrix ) * cn ), vd ) ) ); } }`;
const LEAF_VARS = `uniform vec4 uFsR, uFsU; ${FAR_GLSL}
  struct DirectionalLight { vec3 direction; vec3 color; }; struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };
  struct PointLight { vec3 position; vec3 color; float distance; float decay; };
  #if NUM_POINT_LIGHTS > 0
  uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
  #endif
  uniform bool receiveShadow; uniform mat4 directionalShadowMatrix[ 1 ]; uniform sampler2D directionalShadowMap[ 1 ]; uniform vec3 ambientLightColor; uniform DirectionalLight directionalLights[ 1 ]; uniform HemisphereLight hemisphereLights[ 1 ]; uniform vec3 uSunW; uniform float fogNear, fogFar; varying vec3 vLit; varying float vFogK, vEdge;\n`;
const LEAF_DOT = `uniform vec3 diffuse, fogColor; uniform float opacity, alphaTest; varying vec3 vLit; varying float vFogK, vEdge;
  #include <common>
  #include <map_pars_fragment>
  #include <uv_pars_fragment>
  void main() {
    #include <clipping_planes_fragment>
    vec4 leaf = texture2D( map, vMapUv ); leaf.a *= vEdge; ${GLASS ? 'float soft = max( fwidth( leaf.a ), 0.001 ), edge = smoothstep( alphaTest - 0.6 * soft, alphaTest + 0.6 * soft, leaf.a ); if ( edge <= 0.0 ) discard;' : 'if ( leaf.a < alphaTest ) discard; const float edge = 1.0;'}
    gl_FragColor = vec4( leaf.rgb * diffuse * vLit, edge );
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, vFogK );
    #include <dithering_fragment>
  }`;
// the lit plants' material, for things that shine in places: how much is in leafK.y, and they do not sway
const capShine = { value: 0.5 };
function capMaterial() { const m = plantMaterial(2.1), was = m.onBeforeCompile; m.onBeforeCompile = (sh, x) => { was(sh, x); sh.uniforms.uShine = capShine; sh.vertexShader = 'uniform float uShine;\n' + sh.vertexShader.replace(SWAY, '#include <begin_vertex>').replace('vFogK = smoothstep', 'vLit = mix( vLit, vColor.rgb * uShine, leafK.y ); vFogK = smoothstep'); }; m.customProgramCacheKey = () => 'plantcap'; return m; }
function plantMaterial(gain, basic) {
  const m = basic ? new MeshBasicMaterial({ map: leafTex, vertexColors: true }) : new MeshLambertMaterial({ map: leafTex, vertexColors: true, side: DoubleSide, alphaTest: 0.45, alphaToCoverage: GLASS }); m.color.setScalar(gain);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = wind; sh.uniforms.uSunW = sun; farUniforms(sh); sh.vertexShader = 'attribute vec4 leafK; uniform float uTime;\n' + sh.vertexShader.replace('#include <color_vertex>', TINT).replace('#include <begin_vertex>', SWAY); if (basic) return;
    sh.vertexShader = '#ifdef USE_SHADOWMAP\n#define LEAF_SHADE\n#endif\n#undef USE_SHADOWMAP\n#undef USE_FOG\n' + LEAF_VARS + sh.vertexShader.replace('#include <common>', '#include <common>\n#include <packing>').replace('#include <project_vertex>', LEAF_LIGHT); sh.fragmentShader = LEAF_DOT;
  }; m.customProgramCacheKey = () => 'plant' + (basic ? 1 : 0); return m;
}
const shiny = [], shine = (m) => { shiny.push(m); return m; }; export const dimShine = (k) => { for (const m of shiny) m.color.setScalar(k); capShine.value = 0.5 + 0.35 * (1 - k); /* by night the gills are the light of the wood */ }; // what shines by itself is softer to a night eye
function stoneMaterial() {
  const m = new MeshLambertMaterial({ map: groundTex, vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying vec3 vRp; varying vec3 vRn;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 q = vec4( transformed, 1.0 ); vec3 rn = normal;
      #ifdef USE_INSTANCING
        q = instanceMatrix * q; rn = mat3( instanceMatrix ) * ( rn / vec3( dot( instanceMatrix[0].xyz, instanceMatrix[0].xyz ), dot( instanceMatrix[1].xyz, instanceMatrix[1].xyz ), dot( instanceMatrix[2].xyz, instanceMatrix[2].xyz ) ) );
      #endif
        vRp = ( modelMatrix * q ).xyz; vRn = normalize( rn ); }`);
    // stone from three sides; moss on grey stone, snow on pale stone, dust on sand and red rock
    sh.fragmentShader = 'varying vec3 vRp; varying vec3 vRn;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      float wide, fine; { vec3 w = pow( abs( vRn ), vec3( 5.0 ) ); w /= w.x + w.y + w.z; vec3 p = vRp * 0.36; vec4 hi = texture2D( map, p.xz ), fi = texture2D( map, ( p.xz + p.yy ) * 2.9 ); wide = hi.g; fine = fi.g; float t = texture2D( map, p.zy ).b * w.x + hi.b * w.y + texture2D( map, p.xy + 0.37 ).b * w.z, f = fi.r;
        diffuseColor.rgb *= ( 0.28 + 1.3 * t + 0.35 * ( f - 0.5 ) ) * mix( 2.3, 1.0, clamp( dot( vColor.rgb, vec3( 0.4, 0.5, 0.1 ) ) * 2.0, 0.0, 1.0 ) ); }`).replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 c = vColor.rgb; float lum = dot( c, vec3( 0.3, 0.59, 0.11 ) ), warm = c.r - c.b; float top = smoothstep( 0.52, 0.8, vRn.y + 0.35 * ( wide - 0.5 ) );
        vec3 cover = lum > 0.42 && warm < 0.09 ? vec3( 0.86, 0.9, 0.95 ) : warm > 0.07 ? c * 1.35 + vec3( 0.03, 0.02, 0.0 ) : vec3( 0.15, 0.24, 0.05 ) * ( 0.5 + fine );
        diffuseColor.rgb = mix( diffuseColor.rgb, cover, top * ( warm > 0.07 ? 0.45 : 0.72 ) ); }`);
  }; m.customProgramCacheKey = () => 'stone4'; return m;
}
// the ground: lawn, bare earth, rock, sand and snow each get their own surface, picked by the colour world.js gives the land
// a soft shadow asks the shadow picture sixteen times for every dot. Where the corners and the middle agree, and nearly everywhere they do, five times is enough
function quickShadows() {
  const k = 'shadowmap_pars_fragment', s = ShaderChunk[k], a = s.indexOf('SHADOWMAP_TYPE_PCF_SOFT'), b = s.indexOf('uv -= f * texelSize;', a), c = s.indexOf('shadow = (', b), d = s.indexOf(') * ( 1.0 / 9.0 );', c); if (a < 0 || b < 0 || c < 0 || d < 0 || s.includes('sm5')) return; const end = d + ') * ( 1.0 / 9.0 );'.length, q = (x, y) => `texture2DCompare( shadowMap, uv + vec2( ${x}, ${y} ), shadowCoord.z )`;
  ShaderChunk[k] = s.slice(0, c) + `float sm5 = ${q('- dx', '- dy')} + ${q('2.0 * dx', '- dy')} + ${q('- dx', '2.0 * dy')} + ${q('2.0 * dx', '2.0 * dy')} + ${q('dx * f.x', 'dy * f.y')}; if ( sm5 < 0.5 || sm5 > 4.5 ) shadow = sm5 * 0.2; else ` + s.slice(c, end) + s.slice(end);
}
quickShadows();
function groundMaterial(m) {
  const old = m.onBeforeCompile; m.map = groundTex; m.onBeforeRender = (r, sc, cam, g, o) => { o.renderOrder = 5; }; // drawn after everything that stands on it, so hidden ground costs nothing
  m.onBeforeCompile = (sh, r) => { old(sh, r); sh.uniforms.uHere = HERE; sh.uniforms.uEve = EVE.sky; farUniforms(sh); sh.vertexShader = 'uniform vec4 uFsR, uFsU; varying vec3 vFs;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
 { vec3 FP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vFs = ${FAR_AT}; }`); sh.fragmentShader = '#define FAR_SHADE\nvarying vec3 vFs;\n' + FAR_GLSL + 'float farShade() { return farAt( vFs ); }\n' + sh.fragmentShader;
    // the twelve cave mouths are cut out of the ground dot by dot: only ask about them on the few pieces of ground that have one
    { const f = sh.fragmentShader, a = f.indexOf('for (int i = 0; i < 12; i++) { vec4 a = uTA[i]'), b = f.indexOf('discard; } }', a); if (a > 0 && b > a) { sh.fragmentShader = 'varying float vMouth;\n' + f.slice(0, a) + 'if ( vMouth > 0.0 ) ' + f.slice(a); sh.vertexShader = 'uniform vec4 uTA[12]; uniform vec4 uTB[12]; varying float vMouth;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vMouth = 0.0; for ( int i = 0; i < 12; i ++ ) if ( uTB[i].x > 0.0 && vTw.z > uTA[i].y - 8.0 && vTw.z < uTA[i].y + uTB[i].x + 11.0 && abs( vTw.x - uTA[i].x ) < uTB[i].y + 8.0 ) vMouth = 1.0;'); } } sh.fragmentShader = 'uniform vec4 uHere; uniform vec4 uEve; varying vec2 vWide;\n' + sh.fragmentShader; sh.vertexShader = 'uniform sampler2D map; varying vec2 vWide;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWide = textureLod( map, vMapUv * 0.083 + vec2( 0.13, 0.52 ), 3.0 ).rg;'); const a = sh.fragmentShader.indexOf('#ifdef USE_MAP'), b = sh.fragmentShader.indexOf('#endif', a); if (a < 0 || b < 0) return;
    sh.fragmentShader = sh.fragmentShader.slice(0, a) + `#ifdef USE_MAP
      vec4 dA = texture2D( map, vMapUv * 3.1 ), dB = texture2D( map, mat2( 0.8, 0.6, -0.6, 0.8 ) * vMapUv * 0.71 );
      vec2 dC = vWide; // the wide slow patches, looked up once for each corner of the land instead of for every dot
      float lush = smoothstep( 0.8, 1.0, vColor.g / max( vColor.r, 0.001 ) ), way = texture2D( uRoad, ( vTw.xz - uRoadBox.xy ) * uRoadBox.zw ).r * 6.0 + mix( ( dB.r - 0.5 ) * 0.9, ( dA.g - 0.5 ) * 1.1 + ( dB.g - 0.5 ) * 1.5, lush ) + ( dC.r - 0.5 ) * 2.6 + 0.35; // metres to the middle of the nearest road; its edge wanders in and out, with blades only where grass grows
      land = mix( vRoad * 2.0, vColor.rgb, smoothstep( mix( 1.0, 1.5, lush ), mix( 3.4, 2.9, lush ), way ) );
      vec3 vc = land; float gr = vc.g / max( vc.r, 0.001 ), bg = vc.b / max( vc.g, 0.001 ), lo = min( vc.r, min( vc.g, vc.b ) );
      float snow = smoothstep( 0.42, 0.62, lo ), rock = smoothstep( 0.62, 0.78, vc.b / max( vc.r, 0.001 ) ) * ( 1.0 - smoothstep( 1.08, 1.3, gr ) ) * ( 1.0 - smoothstep( 0.26, 0.4, lo ) );
      float edge = gr + ( dA.g - 0.5 ) * 0.34 + ( dC.r - 0.5 ) * 0.22, grass = smoothstep( 0.76, 0.86, edge ) * smoothstep( 0.8, 0.6, bg ) * ( 1.0 - rock ), sand = smoothstep( 0.5, 0.62, vc.r ) * smoothstep( 0.84, 0.7, bg ) * ( 1.0 - grass ) * ( 1.0 - snow ) * ( 1.0 - rock );
      float mixed = smoothstep( 0.62, 0.74, gr ) * ( 1.0 - smoothstep( 0.95, 1.5, gr ) ) * smoothstep( 0.62, 0.45, bg ) * smoothstep( 0.62, 0.5, vc.r ); // where a path meets the grass
      vc = mix( vc, mix( vc * vec3( 1.12, 0.93, 0.95 ), vc * vec3( 0.66, 1.06, 0.7 ), grass ), mixed * 0.8 );
      float far = smoothstep( 12.0, 60.0, vFogDepth ), lawn = mix( dA.g, dB.g, 0.3 ), earth = mix( dA.r, dB.r, 0.45 ), crag = mix( dB.b, dA.b, 0.3 ), dune = mix( dB.a, dA.a, 0.25 );
      float t = earth * 0.9 + 0.55; t = mix( t, crag * 1.1 + 0.42, rock ); t = mix( t, dune * 0.55 + 0.72, sand ); t = mix( t, 0.9 + 0.16 * dB.r + 0.05 * dune, snow ); t = mix( t, mix( 0.42 + lawn * 1.12, 0.9, far * 0.55 ), grass );
      vec3 gt = mix( vc, vec3( dot( vc, vec3( 0.3, 0.6, 0.1 ) ) ), 0.26 ) * mix( vec3( 1.0 ), mix( vec3( 1.12, 0.98, 0.8 ), vec3( 0.84, 0.98, 0.95 ), dC.g ), 0.8 );
      gt *= mix( vec3( 1.0 ), vec3( 1.03, 1.13, 0.94 ), smoothstep( 12.0, 22.0, distance( vTw.xz, uHere.xy ) / uHere.w ) * ( 1.0 - 0.6 * far ) ); // past the blades the ground itself takes their green
      diffuseColor.rgb *= mix( vc, gt, grass ) / max( vc, vec3( 0.001 ) ) * vc / max( land, vec3( 0.001 ) ) * t * ( 0.82 + 0.36 * dC.r ) * mix( vec3( 1.0 ), vec3( 0.90, 0.975, 1.13 ), snow );
      { vec3 vq = max( land, vec3( 0.001 ) ), c = diffuseColor.rgb * vq; float hi = max( c.r, max( c.g, c.b ) ), dk = ( 1.0 - uEve.x ) * ( 1.0 - smoothstep( 0.08, 0.2, hi ) ) * ( 1.0 - grass ); diffuseColor.rgb = mix( c, vec3( 0.27, 0.185, 0.15 ) * ( 0.5 + 0.5 * clamp( hi / 0.07, 0.0, 1.6 ) ), dk * 0.85 ) / vq; } // very dark earth (Hollow) would be a black hole under the moon. The land's own colour (vColor) is only multiplied in after this
    ` + sh.fragmentShader.slice(b).replace('#include <color_fragment>', 'diffuseColor.rgb *= land;'); sh.fragmentShader = 'uniform sampler2D uRoad; uniform vec4 uRoadBox; varying vec3 vRoad; vec3 land;\n' + sh.fragmentShader; sh.vertexShader = 'attribute vec4 aRoad; varying vec3 vRoad;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vRoad = aRoad.rgb;'); }; m.customProgramCacheKey = () => 'ground6'; m.needsUpdate = true;
}

/* ---------- near and far ----------
   Each piece of land keeps its whole list of plants. What is drawn is one mesh per shape, holding only the plants near enough (or far enough) for it. */
export const lands = []; const TREE = [[0, 0, 34, 42], [34, 42, 106, 122], [106, 122, 166, 173]], THING = [[0, 0, 28, 31], [28, 31, 150, 170]];
const ticks = [], turns = []; export const onMove = (f) => ticks.push(f), onFrame = (f) => turns.push(f), here = () => HERE.value; // onMove: a few times a second. onFrame: every frame, with (seconds, metres since the last one)
let carpet = null, wider = false, placed = false;
export function addLod(inst, geos, mat, bands = THING) { // geos and mat(i) from near to far
  const mats = geos.map((_, i) => (typeof mat === 'function' ? mat(i) : banded(like(mat || inst.mat), bands[i])));
  for (const m of new Set(inst.map.map((e) => e[0]))) {
    const c = m.boundingSphere, n = m.count, L = { m, x: c.center.x, z: c.center.z, r: c.radius, bands, last: null, seen: -1, d: geos.map((g, i) => { const o = new InstancedMesh(g, mats[i], 0); o.instanceMatrix = m.instanceMatrix; o.instanceColor = m.instanceColor; o.count = n; o.visible = i === geos.length - 1; o.boundingSphere = c; o.castShadow = m.castShadow && i < 1; o.receiveShadow = m.receiveShadow; m.add(o); return { o, own: null }; }) };
    m.layers.disableAll(); lands.push(L); // the list itself is not drawn, only what hangs on it
  }
}
const like = (m) => { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; const k = m.customProgramCacheKey(); c.customProgramCacheKey = () => k; return c; };
export function natureTick(x, z) { // a few times a second. x, z: the middle of what is kept ready, which in a tunnel is not where you stand
  if (!placed) { HERE.value.x = x; HERE.value.y = z; } // behind the title, before the first full frame
  if (Math.abs(HERE.value.x - sx) + Math.abs(HERE.value.y - sz) > 3) sortLands(); for (const f of ticks) f(x, z); if (carpet) carpet(HERE.value.x, HERE.value.y);
}
// only the part of a list that is drawn goes to the graphics chip
function send(a, n) { if (!n) return; a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true; }
let sx = 1e9, sz = 1e9, turn = 0;
// all of them at once after a leap, otherwise (part) the next few in turn, so that no frame carries the lot. They all come round while you move four metres, and each list reaches five metres past its rim
function sortLands(part = 0) {
  const x = HERE.value.x, z = HERE.value.y; sx = x; sz = z;
  const k = HERE.value.z, more = k < 0.9; if (more !== wider) { wider = more; for (const l of lands) l.d[1].o.castShadow = l.m.castShadow && more; } // a nearer changeover needs the middle shapes' shadows too
  for (let left = part ? Math.ceil(lands.length * Math.min(1, part)) : lands.length; left > 0; left--) {
    if (turn >= lands.length) turn = 0; const l = lands[turn++]; if (!l) break;
    const c = Math.hypot(l.x - x, l.z - z); if (c - l.r > 190) continue; const lo = reach(Math.max(0, c - l.r - 5), k), hi = reach(c + l.r + 5, k), v = l.m.instanceMatrix.version; let in1 = 0, only = 0; l.bands.forEach((b, i) => { if (b[0] < hi && b[3] > lo) { in1++; only = i; } });
    if (in1 < 2) { if (l.last !== only) { l.last = only; l.d.forEach((e, i) => { e.o.visible = i === only && in1 > 0; if (e.o.visible) { e.o.instanceMatrix = l.m.instanceMatrix; e.o.instanceColor = l.m.instanceColor; e.o.count = l.m.count; } }); } continue; }
    if (l.last && l.last.length && Math.hypot(l.last[0] - x, l.last[1] - z) < 2 && Math.abs(l.last[2] - k) < 0.02 && l.seen === v) continue;
    l.last = [x, z, k]; l.seen = v; const M = l.m.instanceMatrix.array, C = l.m.instanceColor && l.m.instanceColor.array, n = l.m.count;
    l.d.forEach((e, i) => {
      const b = l.bands[i]; if (!(b[0] < hi && b[3] > lo)) { e.o.visible = false; return; }
      if (!e.own) e.own = [new InstancedBufferAttribute(new Float32Array(n * 16), 16), C && new InstancedBufferAttribute(new Float32Array(n * 3), 3)]; const [A, D] = e.own; let q = 0;
      for (let j = 0; j < n; j++) { const ex = M[j * 16 + 12] - x, ez = M[j * 16 + 14] - z, d = reach(Math.sqrt(ex * ex + ez * ez), k); if (d < b[0] - 5 || d > b[3] + 5) continue; for (let w = 0; w < 16; w++) A.array[q * 16 + w] = M[j * 16 + w]; if (D) for (let w = 0; w < 3; w++) D.array[q * 3 + w] = C[j * 3 + w]; q++; }
      e.o.visible = q > 0; e.o.count = q; e.o.instanceMatrix = A; if (D) { e.o.instanceColor = D; send(D, q * 3); } send(A, q * 16);
    });
  }
}
// every frame: where you are, where the eye is, and how far the world is drawn. A new distance or a shorter grass comes in over a second or two, never at once. Answers the distance in use
export function natureHere(dt, x, z, far, grass) {
  const gone = placed ? Math.hypot(x - HERE.value.x, z - HERE.value.y) : 1e9; placed = true; FRAME.value = (FRAME.value + 1) % 64; const h = HERE.value, to = (a, b, s) => a + clamp(b - a, -s, s); h.set(x, z, to(h.z, far, dt * 0.2), to(h.w, grass, dt * 0.4));
  { const p = globalThis.lanternreach?.player; if (p) HERO.value.set(p.x, p.y + 1.15 + (p.jy || 0) * 0.45 + (p.mounted ? 0.7 : 0), p.z); }
  if (carpet) carpet(x, z); // the grass is planted a row at a time as you walk, not three rows at once
  sortLands(gone > 9 ? 0 : Math.max(dt * 4, gone / 3.8, 0.001)); for (const f of turns) f(dt, gone); // a leap, or a way out of a cave: everything at once
  return Math.min(1, h.z);
}
// work that can be done before it is needed (a town's houses, the bodies of its crowd): one piece at a time while the title is up or you stand still, never in a fight. job: { x, z, run }
const jobs = []; let idle = 0, ix = 0, iz = 0; export const ahead = (job) => { if (!jobs.length) setTimeout(rest, 900); jobs.push(job); };
function rest() {
  if (!jobs.length) return; const h = HERE.value, p = globalThis.lanternreach?.player; let wait = 350; if (Math.abs(h.x - ix) + Math.abs(h.y - iz) > 0.2 || (p && p.inCombat)) idle = 0; else if (++idle > 3) { let b = 0, far = 1e12; jobs.forEach((j, i) => { const d = (j.x - h.x) ** 2 + (j.z - h.y) ** 2; if (d < far) { far = d; b = i; } }); const t = performance.now(); jobs.splice(b, 1)[0].run(); wait = Math.max(wait, (performance.now() - t) * 8); } ix = h.x; iz = h.y; setTimeout(rest, wait);
}
// the camera calls this for a plant in its way. Nothing has to be done any more: how far a plant thins out follows from where it stands (banded, see)
export function stepAside() {}

/* ---------- grass round you ----------
   One mesh of small grass patches that follows you: a patch that falls behind is planted again ahead, always the same way in the same spot. */
function grassCarpet(parent, mat, { hAt, groundColor, collide, bare }) {
  // Dec 31: six short tufts that lean outward, each its own way. Three wide upright strips stood there before, and from the player's height one saw their upper edges: straight lines all over the lawn
  const S = new Shape(31), up = () => [0, 1, 0]; for (let i = 0; i < 6; i++) { const t = i * 2.4 + 0.3, r = i ? 0.24 + i * 0.075 : 0.05, a = t + 1.57 + [0, 0.5, -0.6, 0.35, -0.3, 0.65][i], w = 0.27 + (i % 3) * 0.05, u0 = [0, 0.6, 0.2, 0.75, 0.4, 0.08][i], l = 0.11 + (i % 2) * 0.05, y = 0.15 + (i % 3) * 0.018, ox = Math.sin(a), oz = -Math.cos(a), out = ox * Math.cos(t) + oz * Math.sin(t) < 0 ? -1 : 1;
    S.card([Math.cos(t) * r + ox * l * out, y - 0.03, Math.sin(t) * r + oz * l * out], [Math.cos(a) * w, 0, Math.sin(a) * w], [ox * l * out, y, oz * l * out], 'grassA', up, (p) => (p[1] < 0.1 ? [0.5, 0.56, 0.5] : [0.82, 1.02, 0.7]), { sway: (p) => (p[1] > 0.2 ? 0.12 : 0), u0, u1: u0 + w / 1.48 }); }
  const step = 1.2, N = PC ? 96 : 72, n = N * N, geo = S.geo(), M = new InstancedMesh(geo, mat, n), m = new Matrix4(), c = new Color(), had = new Int32Array(n * 2).fill(1e9), hash = (i, j, k) => { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  M.setColorAt(0, c); M.count = 0; const MM = new Float32Array(n * 16), CC = new Float32Array(n * 3); /* every patch; the mesh itself gets only those near enough to be seen */ M.frustumCulled = false; M.receiveShadow = true; M.castShadow = false; parent.add(M); let lx = 1e9, lz = 1e9, lw = 0, kx = 1e9, kz = 1e9, kw = 0; const grows = new Uint8Array(n);
  return (x, z) => {
    const w = HERE.value.w; if ((Math.abs(x - lx) + Math.abs(z - lz) < 1 && Math.abs(w - lw) < 0.03) || !parent.visible) return; lx = x; lz = z; lw = w; const ci = Math.round(x / step), cj = Math.round(z / step);
    for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
      const gi = ci - N / 2 + a, gj = cj - N / 2 + b, k = (((gi % N) + N) % N) * N + (((gj % N) + N) % N); if (had[k * 2] === gi && had[k * 2 + 1] === gj) continue; had[k * 2] = gi; had[k * 2 + 1] = gj;
      const px = (gi + hash(gi, gj, 1) * 0.9) * step, pz = (gj + hash(gi, gj, 2) * 0.9) * step, h = hAt(px, pz); let s = 0;
      if (h > 0.5 && h < 26 && !bare(px, pz)) { groundColor(px, pz, c); const gr = c.g / c.r, bg = c.b / c.g; s = clamp((gr - 0.86) * 3.2) * clamp((0.72 - bg) * 6); if (s > 0.05) { const e = 0.5, dx = hAt(px + e, pz) - hAt(px - e, pz), dz = hAt(px, pz + e) - hAt(px, pz - e); if (Math.abs(dx) + Math.abs(dz) > 1.3) s = 0; else { const [qx, qz] = collide(px, pz, 0.25); if (qx !== px || qz !== pz) s = 0; else {
        s *= 0.72 + hash(gi, gj, 3) * 0.62; const r = hash(gi, gj, 4) * 6.283, ca = Math.cos(r) * s, sa = Math.sin(r) * s, sy = s * (0.8 + hash(gi, gj, 5) * 0.55); // leaned with the slope so it never floats
        m.set(ca, 0, sa, px, dx * ca - dz * sa, sy, dx * sa + dz * ca, h - 0.03, -sa, 0, ca, pz, 0, 0, 0, 1); const v = 0.92 + hash(gi, gj, 6) * 0.3, y = hash(gi, gj, 7); c.setRGB(Math.min(c.r, c.g * 0.72) * v * (0.8 + y * 0.4), c.g * v, c.b * v); } } } }
      if ((grows[k] = s > 0.05 ? 1 : 0)) { m.toArray(MM, k * 16); c.toArray(CC, k * 3); }
    }
    const A = M.instanceMatrix.array, D = M.instanceColor.array, far = (30 * w + 4.7) ** 2; let q = 0; // the blades are gone at 30 m times w (lawn's band); 4.7: a patch's own size and what you go before the list is sent again
    if (Math.abs(x - kx) + Math.abs(z - kz) < 2.5 && Math.abs(w - kw) < 0.03) return; kx = x; kz = z; kw = w; // a row is planted every metre, but the list goes to the graphics chip only every two and a half: on the frog that was all of it, 13 times a second
    for (let k = 0; k < n; k++) { if (!grows[k]) continue; const o = k * 16; if ((MM[o + 12] - x) ** 2 + (MM[o + 14] - z) ** 2 > far) continue; for (let i = 0; i < 16; i++) A[q * 16 + i] = MM[o + i]; for (let i = 0; i < 3; i++) D[q * 3 + i] = CC[k * 3 + i]; q++; }
    M.count = q; M.visible = q > 0; send(M.instanceMatrix, q * 16); send(M.instanceColor, q * 3); }; // no patch grows on stone, sand or snow
}

/* ---------- putting it all in ---------- */
export function dressNature(I, { hAt, groundColor, collide, bare, region, sunDir, time, grass, terrain, dry = null }) {
  softShadowRim(); leafSheet(); groundSheet(); sun = sunDir; wind = time; groundMaterial(terrain);
  const leaf = (band, o) => banded(plantMaterial(2.1), band, o), leaves = leaf([0, 0, 150, 170], { see: 3 }), glow = shine(plantMaterial(1, true)), rock = stoneMaterial(),
    TREES = TREE.map((b, i) => leaf(b, i ? {} : { see: 9 })), THINGS = THING.map((b, i) => leaf(b, i ? {} : { see: 3 })), capM = capMaterial(), CAPS = TREE.map((b) => banded(capMaterial(), b, { see: 3 })), GLOWS = [...TREE].map((b) => shine(banded(plantMaterial(1, true), b))), ROCKS = THING.map((b, i) => banded(stoneMaterial(), b, i ? {} : { see: 3 })), meadow = leaf([0, 0, 52, 82], { small: true }), tall = leaf([0, 0, 30, 54], { small: true }), lawn = leaf([0, 0, 19, 30], { small: true, grass: true }), T = (f, ...a) => [f(...a, 0), f(...a, 1), f(...a, 2)];
  // puts the things of one list into the scene in several shapes; pick(entry, number) says which. Whoever asks for a thing by its number still finds it.
  const split = (inst, kinds, pick, mat = leaves, wide = 1) => { // wide: small light things share a bigger patch of land, so they take fewer draws
    const Inst = inst.constructor, subs = kinds.map((g) => Object.assign(new Inst(inst.scene, g[0], mat, inst.cell && inst.cell * wide, inst.cast, inst.far), { kind: g })), where = [];
    inst.list.forEach((it, i) => { const s = subs[kinds.length > 1 ? pick(it, i) : 0]; where.push([s, s.list.length]); s.list.push(it); });
    inst.at = (i) => { const [s, j] = where[i]; return s.at(j); };
    inst.build = () => { for (const s of subs) { if (!s.build()) continue; for (const [m] of s.map) m.receiveShadow = mat === rock; if (s.kind.length > 1) addLod(s, s.kind, (i) => (mat === rock ? ROCKS : mat === glow ? GLOWS : mat === capM ? CAPS : s.kind.length > 2 ? TREES : THINGS)[i], s.kind.length > 2 ? TREE : THING); } return (inst.mesh = subs.find((s) => s.mesh)?.mesh || null); };
  };
  const pair = (top, trunk) => { trunk.at = (i) => top.at(i); trunk.build = () => null; }; // trunk and leaves are one mesh now
  const spot = (it) => (Math.abs(Math.round(it[0] * 7.3 + it[2] * 3.1)) % 97) / 97, bog = (it) => { const r = region(it[0], it[2]); return r === 'swamp' || r === 'fen'; };
  const O = [[3, 8, 15].map((s) => (l) => leafy(s, l)), (l) => willow(5, l)].flat().map((f) => [f(0), f(1), f(2)]);
  split(I.oaks, O, (it) => (bog(it) ? 3 : Math.floor(spot(it) * 2.999))); pair(I.oaks, I.oakTrunks);
  split(I.birches, [[0, 1, 2].map((l) => birch(4, l))]); pair(I.birches, I.birchTrunks);
  const parched = (it) => (dry ? dry(it[0], it[2]) : 0), cold = (it) => !parched(it) && (it[1] > 15 || region(it[0], it[2]) === 'ridge'), fade = (a, b, k) => [16, 8, 0].reduce((s, q) => s | (Math.round(((a >> q) & 255) * (1 - k) + ((b >> q) & 255) * k) << q), 0);
  I.pines.list = I.pines.list.filter((it) => { const k = parched(it); if (!k) return true; it[6] = fade(it[6], 0xa3946a, k * 0.85); const stays = spot(it) < 1 - k * 0.6; if (!stays && dry.gone) dry.gone.push([it[0], it[2]]); return stays; }); // toward the desert: few and dry
  split(I.pines, [false, true].map((s) => [0, 1, 2].map((l) => Object.assign(pine(7, l, s), { name: 'pine' }))), (it) => (cold(it) ? 1 : 0)); pair(I.pines, I.pineTrunks);
  split(I.palms, [[3, 0.5], [8, 1.7]].map(([s, b]) => [0, 1, 2].map((l) => Object.assign(palm(s, l, b), { name: 'palm' }))), (it) => (spot(it) < 0.55 ? 0 : 1)); pair(I.palms, I.palmTrunks);
  for (const n of ['bushes', 'reeds', 'flowers']) if (I[n]) I[n].list = I[n].list.filter((it) => { if (!cold(it)) return true; // on the snow: shrubs under a white load, here and there a pale bloom, and no reeds
    it[6] = n === 'bushes' ? 0xb9c4bd : 0xdfe9ff; return spot(it) < (n === 'bushes' ? 0.7 : n === 'reeds' ? -1 : 0.3); });
  const SAND = [0x9a8a58, 0x8a7a4a, 0xa89a62], arid = (it) => region(it[0], it[2]) === 'desert';
  split(I.bushes, [[bush(1), bush(1)], [frosted(1), frosted(1)], [agave(0), agave(1)], [sage(0), sage(1)], [rose(0), rose(1)], [thornBush(0), thornBush(1)], [heath(0), heath(1)]], (it) => { if (cold(it)) return 1; if (arid(it) && SAND.includes(it[6])) { const q = spot(it); if (q < 0.36) return 2; if (q < 0.58) return 5; it[6] = 0xaab39a; return 3; } const g = region(it[0], it[2]); if (g === 'quarry' && spot(it) < 0.6) return 5; if (g === 'downs' && spot(it) < 0.6) return 6; return region(it[0], it[2]) === 'vale' && spot(it) < 0.22 ? 4 : 0; }, leaves, 1.5); split(I.deads, [2, 9].map((s) => [0, 1].map((l) => Object.assign(dead(s, l), { name: 'dead' }))), (it) => (spot(it) < 0.5 ? 0 : 1), leaves, 1.5);
  I.crops.cell = I.crops.cell || 48; // the farm's rows used to be drawn from everywhere in the world
  split(I.reeds, [[reeds(1), reeds(1)], [cattail(0), cattail(1)]], (it) => (spot(it) < 0.42 ? 1 : 0), leaves, 1.5); split(I.thorns, [[brambles(3)]]); split(I.flowers, [[flowers(1, false)], [flowers(2, true)]], (it) => (it[6] === 0xb08cff || it[6] === 0xc0a0e0 || it[6] === 0xffffff && spot(it) < 0.4 ? 1 : 0), meadow, 1.8); split(I.crops, [[crop(1)]], null, meadow);
  I.tufts.list = I.tufts.list.filter((it) => { if (region(it[0], it[2]) !== 'ridge') return true; it[6] = 0xb9c6d2; it[4] *= 0.8; it[5] *= 0.7; return spot(it) < 0.3; }); // on the snow: few, low and frosted
  I.tufts.far = PC ? 96 : 76; split(I.tufts, [[tallGrass(1)], [fern(2)]], (it) => { const r = region(it[0], it[2]); return (r === 'swamp' || r === 'vale') && spot(it) < 0.22 ? 1 : 0; }, tall);
  split(I.caps, [[cap(0), cap(1), cap(2)]], null, capM, 1.5); split(I.stems, [[stem(0), stem(1)]], null, leaves, 1.5); split(I.crystals, [[crystal(1)]], null, glow);
  split(I.cacti, [0, 1, 2].map((k) => [cactus(0, k), cactus(1, k)]), (it) => (spot(it) < 0.45 ? 0 : spot(it) < 0.75 ? 1 : 2)); split(I.barrels, [[barrel()], [yucca(0), yucca(1)]], (it) => { if (spot(it) >= 0.4) return 0; it[4] *= 1.4; it[5] *= 1.4; return 1; }); // a yucca's trunk stands inside the circle a barrel cactus had
  const twice = (g) => [g, g], st = [false, true].flatMap((s) => [stone(3, s), stone(17, s), stone(29, s), stone(5, s, { tall: true }), stone(8, s, { flat: true })]).map(twice); // near and far are the same shape, but only the near ones throw a shadow
  split(I.rocks, st, (it) => { const k = it[5] / it[4]; return (k > 1.7 ? 3 : k < 0.4 ? 4 : Math.floor(spot(it) * 2.999)) + (Math.max(it[4], it[5]) < 1.1 ? 5 : 0); }, rock, 1.75);
  for (const it of I.pines.list) if (cold(it)) it[6] = 0xb9c4bd; // snow on the boughs stays white
  carpet = grassCarpet(grass, lawn, { hAt, groundColor, collide, bare });
}

// leaves for Sunspan's orange trees, round the plain green shapes its own file draws (they stay as the dark heart, so the light worked out ahead still fits). spots: [x, y of the ground, z, height, turn]
export function citrus(spots) {
  const S = new Shape(61), H = 3.2, C = [[0, H - 0.15, 0, 1.42], ...[0, 1, 2, 3].map((i) => [Math.cos(i * 1.57) * 0.5, H - 0.62, Math.sin(i * 1.57) * 0.5, 1.36 + i * 0.01])]; crown(S, C, [0, H - 0.7, 0], { pics: ['oakA', 'oakB'], per: 26, size: 0.7, dark: 0.5, sway: 0.12, lift: 0.3 });
  for (let i = 0; i < 13; i++) { const a = i * 2.4, y = 0.75 - (1.45 * (i + 0.5)) / 13, r = 1.5 * Math.sqrt(1 - (y * 0.62) ** 2); ball(S, [Math.cos(a) * r, H - 0.55 + y, Math.sin(a) * r], 0.1, [1.25, 0.42, 0.045], 7, 5); }
  const g = Object.assign(S.geo(), { name: 'citrus' }), m = new InstancedMesh(g, banded(plantMaterial(2.1), [0, 0, 150, 170], { see: 3 }), spots.length), M = new Matrix4(), c = new Color(); spots.forEach(([x, y, z, h, a], i) => { m.setMatrixAt(i, M.makeRotationY(a).setPosition(x, y + h - H, z)); m.setColorAt(i, c.setHex([0x3f7030, 0x4a7a36, 0x3a692f][i % 3])); }); m.computeBoundingSphere(); m.name = 'citrus'; return m;
}

/* ---------- woods with wandering edges ----------
   The round woods are planted as before, so everything planted after them lands where it always did; what falls outside the wood's own wandering edge is taken back at once */
const EDGE = { wood: [36, 6.2, 0.74, 1, 1.78], fen: [42, 7, 2.6, 0.4, 3.3], thorns: [23.6, 2, 0.5, 5.2, 1.9] };
export const edgeOf = (name, a) => { const [r, w, p, q, s] = EDGE[name]; return r - w * (1 + 0.46 * Math.sin(2 * a + p) + 0.3 * Math.sin(3 * a + q) + 0.17 * Math.sin(5 * a + s) + 0.1 * Math.sin(11 * a + p * q) + 0.15 * Math.sin(23 * a + q) + 0.13 * Math.sin(41 * a + s)); }; // a: the direction from the middle
// trunks: the list of what stops a walker. Its lost trees go only when everything has found its place, so no creature and no quest thing stands anywhere else than before
export const takeBack = (lists, trunks) => { const n = lists.map((l) => l.length), t = trunks.length; return () => { lists.forEach((l, i) => { l.length = n[i]; }); if (trunks.length === t) return; for (let i = t; i < trunks.length; i++) trunks[i].gone = true; if (!trunks.late) { trunks.late = true; setTimeout(() => { let k = 0; for (const c of trunks) if (!c.gone) trunks[k++] = c; trunks.length = k; }); } }; };
