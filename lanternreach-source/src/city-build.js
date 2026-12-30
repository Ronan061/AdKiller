// The shapes of a city, without Three.js: every surface is measured in metres and names a picture tile, and the shader repeats the tile.
// frost-city.js draws Frostwatch with it. The same file runs on the workbench, where the light of every lamp is worked out ahead (city/light.c).
export const TILES = { // sheet (0 city, 1 houses), place in the picture, size in metres
  ashlar: [0, 0, 0, 512, 512, 2.4, 2.4], flag: [0, 512, 0, 512, 512, 3.6, 3.6], rock: [0, 0, 512, 512, 512, 6, 6], carve: [0, 512, 512, 512, 96, 3.2, 0.6],
  warm: [0, 526, 622, 164, 262, 1, 1], pale: [0, 718, 622, 164, 262, 1, 1], seal: [0, 896, 608, 128, 128, 1, 1], cloth: [0, 896, 736, 128, 160, 1.6, 2], star: [0, 512, 896, 256, 128, 2.4, 1.2], zig: [0, 768, 896, 128, 128, 0.8, 0.8],
  gold: [0, 898, 898, 60, 60, 0.6, 0.6], smooth: [0, 962, 898, 60, 60, 0.9, 0.9], plaster: [0, 898, 962, 124, 60, 1.6, 0.8],
  shingle: [1, 512, 0, 512, 512, 2.4, 2.4], door: [1, 800, 512, 224, 384, 1, 1], beam: [1, 0, 896, 512, 42, 2.4, 0.2], wood: [1, 752, 896, 128, 128, 1.1, 1.1], iron: [1, 884, 900, 56, 56, 0.5, 0.5],
};
export const TNAMES = Object.keys(TILES);
let TI = Object.fromEntries(TNAMES.map((n, i) => [n, i]));
export function useTiles(t) { for (const k in TILES) delete TILES[k]; Object.assign(TILES, t); TNAMES.splice(0, 99, ...Object.keys(t)); TI = Object.fromEntries(TNAMES.map((n, i) => [n, i])); } // a city with a sheet of its own
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const hex = (h, k = 1) => [16, 8, 0].map((s) => { const c = ((h >> s) & 255) / 255; return k * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); });
export const rand = (seed) => { let a = (seed * 7919 + 13) | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const D = Math.PI / 180;
export class Build {
  constructor(parts) { this.parts = Array.from({ length: parts }, () => ({ p: [], n: [], t: [], k: [], c: [], g: [], i: [] })); this.part = 0; this.lamps = []; this.tint = [1, 1, 1]; this.lit = 0; this.F = null; this.r = rand(5); }
  u(a, b) { return a + (b - a) * this.r(); }
  // work in a frame: o origin, x right, z towards you
  at(o, x, z, f) { const F = this.F, P = this.F ? (q) => this.w(q) : (q) => q; const no = P(o), nx = F ? sub(P(x), P([0, 0, 0])) : x, nz = F ? sub(P(z), P([0, 0, 0])) : z; this.F = [no, nx, nz]; f(); this.F = F; }
  yaw(o, a, f) { this.at(o, [Math.cos(a), 0, -Math.sin(a)], [Math.sin(a), 0, Math.cos(a)], f); }
  w(p) { const F = this.F; return F ? [F[0][0] + F[1][0] * p[0] + F[2][0] * p[2], F[0][1] + p[1], F[0][2] + F[1][2] * p[0] + F[2][2] * p[2]] : p; }
  wn(n) { const F = this.F; return F ? [F[1][0] * n[0] + F[2][0] * n[2], n[1], F[1][2] * n[0] + F[2][2] * n[2]] : n; }
  vert(p, n, t, tile, c = this.tint) { const q = this.parts[this.part]; p = this.w(p); n = this.wn(n); q.p.push(p[0], p[1], p[2]); q.n.push(n[0], n[1], n[2]); q.t.push(t[0], t[1]); q.k.push(TI[tile]); q.c.push(c[0], c[1], c[2]); q.g.push(this.lit); return q.p.length / 3 - 1; }
  tri(a, b, c) { this.parts[this.part].i.push(a, b, c); }
  quad(a, b, c, d) { this.parts[this.part].i.push(a, b, c, a, c, d); }
  with(o, f) { const s = {}; for (const k in o) { s[k] = this[k]; this[k] = o[k]; } f(); Object.assign(this, s); }
  lamp(p, col, power, r = 0.25) { p = this.w(p); this.lamps.push([...p, ...col.map((c) => c * power), r]); }
  // corners counter-clockwise from outside
  face(P, T, tile, c) { const n = unit(cross(sub(P[1], P[0]), sub(P[2], P[0]))), v = P.map((p, i) => this.vert(p, n, T[i], tile, c)); for (let i = 1; i < v.length - 1; i++) this.tri(v[0], v[i], v[i + 1]); }
  // a flat panel from corner o along r and u, cut fine enough for the light to fall on it
  panel(o, r, u, w, h, tile, { cut = 1.7, ou, ov = 0, hole = null, c } = {}) {
    const n = unit(cross(r, u)), nu = Math.max(1, Math.ceil(w / cut - 0.2)), nv = Math.max(1, Math.ceil(h / cut - 0.2)), V = []; ou = ou ?? this.u(0, 4); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const x = (w * i) / nu, y = (h * j) / nv; V.push(this.vert(add(add(o, r, x), u, y), n, [x + ou, y + ov], tile, c)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (hole && hole((w * (i + 0.5)) / nu, (h * (j + 0.5)) / nv)) continue; const q = j * (nu + 1) + i; this.quad(V[q], V[q + 1], V[q + nu + 2], V[q + nu + 1]); }
  }
  // any surface f(u, v) with v up; smooth normals; T(u, v) in metres
  sheet(f, nu, nv, tile, T, { skip = null, c = null, flip = false } = {}) {
    const P = [], V = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv)); const g = (i, j) => P[Math.max(0, Math.min(nv, j)) * (nu + 1) + Math.max(0, Math.min(nu, i))];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { let n = unit(cross(sub(g(i + 1, j), g(i - 1, j)), sub(g(i, j + 1), g(i, j - 1)))); if (flip) n = n.map((e) => -e); V.push(this.vert(P[j * (nu + 1) + i], n, T(i / nu, j / nv), tile, c ? c(P[j * (nu + 1) + i], n) : this.tint)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (skip && skip((i + 0.5) / nu, (j + 0.5) / nv)) continue; const q = j * (nu + 1) + i; if (flip) this.quad(V[q + 1], V[q], V[q + nu + 1], V[q + nu + 2]); else this.quad(V[q], V[q + 1], V[q + nu + 2], V[q + nu + 1]); }
  }
  box(c, s, tile = 'smooth', { yaw = 0, faces = 'xXYzZ', tint, taper = 1, cut = 2.4 } = {}) {
    const go = () => { const [hx, hy, hz] = s.map((e) => e / 2), k = taper, F = { Z: [[-hx, -hy, hz], [1, 0, 0], hx * 2], z: [[hx, -hy, -hz], [-1, 0, 0], hx * 2], X: [[hx, -hy, hz], [0, 0, -1], hz * 2], x: [[-hx, -hy, -hz], [0, 0, 1], hz * 2] };
      for (const f of faces) { if (F[f]) { const [o, r, w] = F[f]; if (k === 1) this.panel(o, r, [0, 1, 0], w, hy * 2, tile, { cut }); else { const b = add(o, r, w), t = (p) => [p[0] * k, hy, p[2] * k], x = this.u(0, 3); this.face([o, b, t(b), t(o)], [[x, 0], [x + w, 0], [x + w * (1 + k) / 2, hy * 2], [x + w * (1 - k) / 2, hy * 2]], tile); } } else if (f === 'Y') this.panel([-hx * k, hy, hz * k], [1, 0, 0], [0, 0, -1], hx * 2 * k, hz * 2 * k, tile, { cut }); else if (f === 'y') this.panel([-hx, -hy, -hz], [1, 0, 0], [0, 0, 1], hx * 2, hz * 2, tile, { cut }); } };
    this.with({ tint: tint || this.tint }, () => this.yaw(c, yaw, go));
  }
  // a bar from a to b, square, w thick
  bar(a, b, w, tile = 'beam', d = w) { const t = sub(b, a), L = Math.hypot(...t), T = unit(t), x = unit(cross(Math.abs(T[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], T)), y = cross(T, x), o = this.u(0, 2); for (const [n, s, hn, hs] of [[x, y, w, d], [y, [-x[0], -x[1], -x[2]], d, w], [[-x[0], -x[1], -x[2]], [-y[0], -y[1], -y[2]], w, d], [[-y[0], -y[1], -y[2]], x, d, w]]) { const c = add(add(a, n, hn / 2), s, -hs / 2); this.face([c, add(c, s, hs), add(add(c, s, hs), t), add(c, t)], [[o, 0], [o, hs], [o + L, hs], [o + L, 0]], tile); } }
  // turned on a lathe round a line up through c: profile [[radius, height], ...] from the bottom
  lathe(c, prof, n, tile = 'smooth', { a0 = 0, a1 = 360, flat = false, c: col = null } = {}) {
    let l = 0; const L = prof.map((p, i) => (i ? (l += Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1])) : 0)), rm = Math.max(...prof.map((p) => p[0])), a = (u) => (a0 + (a1 - a0) * (flat ? Math.round(u * n) / n : u)) * D;
    this.sheet((u, v) => { const [r, y] = prof[Math.round(v * (prof.length - 1))]; return [c[0] + Math.cos(-a(u)) * r, c[1] + y, c[2] + Math.sin(-a(u)) * r]; }, n, prof.length - 1, tile, (u, v) => [((u * (a1 - a0)) * D) * rm, L[Math.round(v * (prof.length - 1))]], { c: col && ((p) => col(p[1] - c[1])) });
  }
  // a section [[distance, height], ...] carried round the middle of the city from angle a0 to a1
  sweep(prof, a0, a1, tile, { seg = 3, skip = null, c = null, ou = 0 } = {}) {
    const n = Math.max(1, Math.round(Math.abs(a1 - a0) / seg)); for (let k = 0; k < prof.length - 1; k++) { const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], len = Math.hypot(r1 - r0, y1 - y0), m = Math.max(1, Math.round(len / 2.2)), rr = (r0 + r1) / 2;
      this.sheet((u, v) => { const a = (a0 + (a1 - a0) * u) * D, r = r0 + (r1 - r0) * v; return [Math.cos(a) * r, y0 + (y1 - y0) * v, Math.sin(a) * r]; }, n, m, tile, (u, v) => [(a0 + (a1 - a0) * u) * D * rr + ou, len * v], { skip: skip && ((u, v) => skip(a0 + (a1 - a0) * u, r0 + (r1 - r0) * v, y0 + (y1 - y0) * v)), c }); }
  }
  // a round-topped opening's outline: half width w, height h to the crown
  arch(w, h, n = 8) { const P = [[-w, 0]]; for (let i = 0; i <= n; i++) { const a = Math.PI - (Math.PI * i) / n; P.push([Math.cos(a) * w, h - w + Math.sin(a) * w]); } P.push([w, 0]); return P; }
  window(c, w, h, { warm = true, k = 1, frame = 'smooth', tint } = {}) { // c: middle of the sill, facing +z
    const P = this.arch(w / 2, h, 7), z = c[2] + 0.03, q = (p) => [c[0] + p[0], c[1] + p[1], z]; this.with({ lit: 1, tint: warm ? [k * 1.5, k * 1.3, k * 1.1] : [k * 0.5, k * 0.8, k * 1.25] }, () => { const v = P.map((p) => this.vert(q(p), [0, 0, 1], [0.02 + 0.96 * (p[0] / w + 0.5), 0.02 + (0.96 * p[1]) / h], warm ? 'warm' : 'pale')); for (let i = 1; i < v.length - 1; i++) this.tri(v[0], v[v.length - i], v[v.length - 1 - i]); });
    this.ring(c, w / 2, h, 0.17, 0.16, frame, tint); this.box([c[0], c[1] - 0.08, c[2] + 0.13], [w + 0.5, 0.16, 0.3], frame, { tint });
  }
  ring(c, w, h, t, d, tile = 'smooth', tint) { // the stones round an arched opening
    const A = this.arch(w, h, 7), B = A.map(([x, y], i) => { if (i === 0 || i === A.length - 1) return [x + Math.sign(x) * t, y]; const a = Math.atan2(y - (h - w), x); return [x + Math.cos(a) * t, y + Math.sin(a) * t]; }), z0 = c[2], z1 = c[2] + d, q = (p, z) => [c[0] + p[0], c[1] + p[1], z];
    this.with({ tint: tint || this.tint }, () => { let l = 0; for (let i = 0; i < A.length - 1; i++) { const m = Math.hypot(A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]); this.face([q(A[i + 1], z1), q(B[i + 1], z1), q(B[i], z1), q(A[i], z1)], [[l + m, 0], [l + m, t], [l, t], [l, 0]], tile); this.face([q(B[i], z0), q(B[i], z1), q(B[i + 1], z1), q(B[i + 1], z0)], [[l, 0], [l, d], [l + m, d], [l + m, 0]], tile); this.face([q(A[i], z1), q(A[i], z0), q(A[i + 1], z0), q(A[i + 1], z1)], [[l, d], [l, 0], [l + m, 0], [l + m, d]], tile); l += m; } });
  }
  door(c, w, h, tint = [1, 1, 1]) { const P = this.arch(w / 2, h, 7), v = []; this.with({ tint }, () => { for (const p of P) v.push(this.vert([c[0] + p[0], c[1] + p[1], c[2] + 0.04], [0, 0, 1], [0.03 + 0.94 * (p[0] / w + 0.5), 0.03 + (0.94 * p[1]) / h], 'door')); for (let i = 1; i < v.length - 1; i++) this.tri(v[0], v[v.length - i], v[v.length - 1 - i]); }); this.ring(c, w / 2, h, 0.24, 0.2); this.box([c[0], c[1] + 0.06, c[2] + 0.4], [w + 0.7, 0.14, 0.7]); }
  cloth(c, w, h, tint, { n = 5, point = true, seal = true } = {}) { // a hanging banner, facing +z, both sides
    for (const s of [1, -1]) this.with({ tint }, () => this.sheet((u, v) => { const x = (u - 0.5) * w * s, dip = point ? (1 - Math.abs(u - 0.5) * 2) * w * 0.4 : 0; return [c[0] + x, c[1] - h * (1 - v) - dip * (1 - v), c[2] + Math.sin(u * 7) * 0.05 * (1 - v) + s * 0.012]; }, n, 4, 'cloth', (u, v) => [u * w, v * h]));
    if (seal) for (const s of [1, -1]) { const q = w * 0.3, y = c[1] - h * 0.42; this.with({ tint: hex(0xe8b84a, 1.6) }, () => { const R = Array.from({ length: 12 }, (e, i) => [Math.cos(i * 0.5236) * s, Math.sin(i * 0.5236)]); this.face(R.map((p) => [c[0] + p[0] * q, y + p[1] * q, c[2] + s * 0.05]), R.map((p) => [0.5 + p[0] * s * 0.46, 0.5 + p[1] * 0.46]), 'seal'); }); }
  }
}
