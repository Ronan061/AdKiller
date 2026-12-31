// Building kit for Hollowmere: turns "door here, beam there" into one mesh that reads from one picture sheet.
// Axes as in the game: y up, the front of a house faces +z. Sizes are metres.
const PXM = 512 / 2.4; // picture-sheet pixels per metre
const T = {
  stone: [0, 0, 512, 512], shingle: [512, 0, 512, 512], thatch: [0, 512, 512, 384], plaster: [512, 512, 288, 384], door: [800, 512, 224, 384],
  beam0: [0, 896, 512, 42], beam1: [0, 938, 512, 42], beam2: [0, 980, 512, 42], window: [512, 896, 160, 128], shutter: [672, 896, 80, 128],
  planks: [752, 896, 128, 128], iron: [882, 898, 60, 60], end: [946, 898, 60, 60], white: [882, 962, 60, 60], straw: [946, 962, 60, 60],
};
const STONES = [[238, 60, 392, 103], [258, 276, 356, 336], [366, 284, 454, 336], [10, 222, 110, 264], [140, 118, 240, 166], [170, 182, 278, 214], [290, 450, 366, 502], [120, 446, 200, 502]];
export const add = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
export const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a) => mul(a, 1 / (len(a) || 1));
const mix = (a, b, f) => a + (b - a) * f, mix3 = (a, b, f) => [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const lin = (h, k = 1) => [16, 8, 0].map((s) => { const c = ((h >> s) & 255) / 255; return k * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); });
export const range = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], NX = [-1, 0, 0], NZ = [0, 0, -1];
export const ROOF = 1, SHUT = 2; // marks: these parts take the house's own roof and shutter colour

export class Kit {
  constructor(seed) {
    let a = seed * 7919 + 13;
    this.rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    this.v = []; this.idx = []; this.gidx = []; this.tint = [1, 1, 1]; this.mark = 0; this.glow = false; this.g = 0; this.gid = 0;
  }
  u(a, b) { return a + (b - a) * this.rnd(); }
  int(n) { return Math.floor(this.rnd() * n); }
  pick(l) { return l[this.int(l.length)]; }
  norm() { return (this.rnd() + this.rnd() + this.rnd() + this.rnd() - 2) * 1.73; }
  smooth() { return (this.g = ++this.gid); }
  face(P, uv, col) { // 3 or 4 corners, counter-clockwise from outside
    const n = this.v.length, L = this.glow ? this.gidx : this.idx, c = col || this.tint;
    const N = cross(sub(P[1], P[0]), sub(P[2], P[0]));
    P.forEach((p, i) => this.v.push({ p, uv: uv[i], c: c.length === P.length && Array.isArray(c[0]) ? c[i] : c, n: N, g: this.g, m: this.mark, l: this.glow }));
    L.push(n, n + 1, n + 2); if (P.length === 4) L.push(n, n + 2, n + 3);
  }
  flat(f) { const g = this.g; this.g = 0; f(); this.g = g; }
  with(o, f) { const s = {}; for (const k in o) { s[k] = this[k]; this[k] = o[k]; } f(); Object.assign(this, s); }
  rect(name, x0 = 0, y0 = 0, x1 = 1, y1 = 1) {
    const [x, y, w, h] = T[name], a = x + 1 + (w - 2) * x0, b = y + 1 + (h - 2) * y0, c = x + 1 + (w - 2) * x1, d = y + 1 + (h - 2) * y1;
    return [[a, d], [c, d], [c, b], [a, b]];
  }
  // flat polygon (points in metres along r and u), cut where the picture repeats
  poly(o, r, u, pts, tile, ou = 0, ov = 0, cell = 0) {
    const [x, y, w, h] = T[tile], tw = w / PXM, th = h / PXM, cu = tw / Math.max(1, Math.round(tw / (cell || tw))), cv = th / Math.max(1, Math.round(th / (cell || th)));
    const clip = (P, ax, val, sg) => { const out = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = (a[ax] - val) * sg, db = (b[ax] - val) * sg; if (da >= -1e-9) out.push(a); if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) { const f = da / (da - db); out.push([mix(a[0], b[0], f), mix(a[1], b[1], f)]); } }); return out; };
    const m = (f, i) => f(...pts.map((p) => p[i]));
    for (let i = Math.floor((m(Math.min, 0) + ou) / cu + 1e-6); i < Math.ceil((m(Math.max, 0) + ou) / cu - 1e-6); i++)
      for (let j = Math.floor((m(Math.min, 1) + ov) / cv + 1e-6); j < Math.ceil((m(Math.max, 1) + ov) / cv - 1e-6); j++) {
        let P = pts; for (const [ax, val, sg] of [[0, i * cu - ou, 1], [0, (i + 1) * cu - ou, -1], [1, j * cv - ov, 1], [1, (j + 1) * cv - ov, -1]]) if (P.length > 2) P = clip(P, ax, val, sg);
        if (P.length < 3) continue;
        const bu = Math.floor(((i + 0.5) * cu) / tw) * tw, bv = Math.floor(((j + 0.5) * cv) / th) * th;
        const uv = P.map((p) => [x + clamp((p[0] + ou - bu) * PXM, 0.6, w - 0.6), y + h - clamp((p[1] + ov - bv) * PXM, 0.6, h - 0.6)]), q = P.map((p) => add(o, mul(r, p[0]), mul(u, p[1])));
        for (let k = 1; k < P.length - 1; k += 2) { const l = k + 2 < P.length ? [0, k, k + 1, k + 2] : [0, k, k + 1]; if (len(cross(sub(q[l[1]], q[0]), sub(q[l[2]], q[0]))) > 1e-6) this.face(l.map((e) => q[e]), l.map((e) => uv[e])); }
      }
  }
  wall(o, r, w, h, tile, cell = 0.9) { this.poly(o, r, Y, [[0, 0], [w, 0], [w, h], [0, h]], tile, this.u(0, 2), tile === 'plaster' ? 0 : this.u(0, 1), cell); }
  // timber from a to b: w across the face, d deep, n points out of the wall
  beam(a, b, w = 0.2, d = 0.14, n = Z, { back = false, ends = true, bend = 0, segs = 1 } = {}) {
    const L = len(sub(b, a)), t = mul(sub(b, a), 1 / L), sd = unit(cross(unit(n), t)), nn = unit(cross(t, sd)), [x, y, W, H] = T['beam' + this.int(3)], px = L * PXM, N = Math.max(segs, Math.ceil(px / W));
    const off = this.u(0, Math.max(0, W - px / N)), tint = mul(this.tint, this.u(0.86, 1.12)), pts = [];
    for (let i = 0; i <= N; i++) { const f = i / N, c = add(mix3(a, b, f), mul(sd, bend * 4 * f * (1 - f)), [this.u(-0.006, 0.006), this.u(-0.006, 0.006), this.u(-0.006, 0.006)]), ww = (w / 2) * this.u(0.95, 1.05), dd = (d / 2) * this.u(0.94, 1.06); pts.push([[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([i2, j]) => add(c, mul(sd, ww * i2), mul(nn, dd * j)))); }
    this.flat(() => this.with({ tint }, () => {
      for (let i = 0; i < N; i++) for (let q = 0; q < 4; q++) { if (q === 2 && !back) continue; const A = pts[i], B = pts[i + 1], q2 = (q + 1) % 4, v0 = y + H - 1.5, v1 = v0 - (H - 3) * (q % 2 ? Math.min(1, d / w) : 1), u0 = x + off + 0.5, u1 = x + off + px / N - 0.5; this.face([B[q], B[q2], A[q2], A[q]], [[u1, v0], [u1, v1], [u0, v1], [u0, v0]]); }
      if (ends) { const e = this.rect('end', 0.18, 0.18, 0.82, 0.82), B = pts[N]; this.face(pts[0], e); this.face([B[3], B[2], B[1], B[0]], e); }
    }));
  }
  box(c, s, tile = 'planks', yaw = 0, faces = 'xXyYzZ', taper = 1) {
    const [hx, hy, hz] = mul(s, 0.5), ca = Math.cos(yaw), sa = Math.sin(yaw), p = (a, b, d) => { const k = b > 0 ? taper : 1, x = a * hx * k, z = d * hz * k; return add(c, [x * ca + z * sa, b * hy, -x * sa + z * ca]); };
    const F = { Z: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], hx, hy], z: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1], hx, hy], X: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1], hz, hy], x: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1], hz, hy], Y: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1], hx, hz], y: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], hx, hz] };
    this.flat(() => { for (const f of faces) { const q = F[f], [, , W, H] = T[tile], a = Math.min(1, (2 * q[4] * PXM) / W), b = Math.min(1, (2 * q[5] * PXM) / H), x = this.u(0, 1 - a), y = this.u(0, 1 - b); this.face(q.slice(0, 4).map((e) => p(...e)), this.rect(tile, x, y, x + a, y + b)); } });
  }
  // dressed stone with worn edges
  stone(c, s, yaw = 0, ch = 0.035) {
    this.smooth(); const h = s.map((e) => (e / 2) * this.u(0.95, 1.05)), ca = Math.cos(yaw), sa = Math.sin(yaw), [x0, y0, x1, y1] = this.pick(STONES), J = {}; ch = Math.min(ch, Math.min(...h) * 0.6);
    const p = (k, ax) => { const j = (J[k] = J[k] || [this.u(-0.012, 0.012), this.u(-0.012, 0.012), this.u(-0.012, 0.012)]), q = k.map((e, a) => e * (h[a] - (a === ax ? 0 : ch)) + j[a]); return add(c, [q[0] * ca + q[2] * sa, q[1], -q[0] * sa + q[2] * ca]); };
    const uv = (k, ax) => { const [a, b] = ax === 0 ? [2, 1] : ax === 1 ? [0, 2] : [0, 1]; return [x0 + (x1 - x0) * (k[a] * 0.42 + 0.5), y1 - (y1 - y0) * (k[b] * 0.42 + 0.5)]; };
    const out = (P, U) => { const n = cross(sub(P[1], P[0]), sub(P[2], P[0])), mid = mul(P.reduce((a, b) => add(a, b)), 1 / P.length); if (dot(n, sub(mid, c)) < 0) { P.reverse(); U.reverse(); } this.face(P, U); };
    this.with({ tint: mul(this.tint, this.u(0.85, 1.12)) }, () => {
      for (let ax = 0; ax < 3; ax++) {
        const o = [0, 1, 2].filter((i) => i !== ax);
        for (const sg of [-1, 1]) if (!(ax === 1 && sg < 0)) { const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const k = [0, 0, 0]; k[ax] = sg; k[o[0]] = u; k[o[1]] = v; return k; }); out(cs.map((k) => p(k, ax)), cs.map((k) => uv(k, ax))); }
        for (const u of [-1, 1]) for (const v of [-1, 1]) { const k0 = [0, 0, 0]; k0[o[0]] = u; k0[o[1]] = v; if (k0[1] < 0) continue; const k1 = [...k0]; k0[ax] = -1; k1[ax] = 1; if (ax === 1 ) k0[1] = -1; out([p(k0, o[0]), p(k1, o[0]), p(k1, o[1]), p(k0, o[1])], [uv(k0, o[0]), uv(k1, o[0]), uv(k1, o[0]), uv(k0, o[0])]); }
      }
      for (const a of [-1, 1]) for (const b of [-1, 1]) { const k = [a, 1, b], t = uv(k, 0); out([p(k, 0), p(k, 1), p(k, 2)], [t, t, t]); }
    });
    this.g = 0;
  }
  tube(a, b, r0, r1, n = 8, tile = 'planks', { cap = null, smooth = true, rings = 1, bulge = 0, wrap = 1 } = {}) {
    const t = unit(sub(b, a)), x = unit(cross(t, Math.abs(t[2]) < 0.9 ? Z : Y)), y = cross(t, x), [tx, ty, W, H] = T[tile], R = []; if (smooth) this.smooth(); else this.g = 0;
    for (let i = 0; i <= rings; i++) { const f = i / rings, r = mix(r0, r1, f) + bulge * 4 * f * (1 - f); R.push(range(0, 2 * Math.PI, n + 1).map((q) => add(mix3(a, b, f), mul(x, Math.cos(q) * r), mul(y, Math.sin(q) * r)))); }
    for (let i = 0; i < rings; i++) for (let j = 0; j < n; j++) { const u0 = tx + 1 + ((W - 2) * wrap * j) / n, u1 = tx + 1 + ((W - 2) * wrap * (j + 1)) / n, v0 = ty + H - 1 - ((H - 2) * i) / rings, v1 = ty + H - 1 - ((H - 2) * (i + 1)) / rings; this.face([R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); }
    this.g = 0;
    if (cap) { const [cx, cy, cw, ch] = T[cap], q = (k) => [cx + cw / 2 + cw * 0.47 * Math.cos((k * 2 * Math.PI) / n), cy + ch / 2 + ch * 0.47 * Math.sin((k * 2 * Math.PI) / n)]; for (const [ring, sg] of [[R[0], -1], [R[rings], 1]]) for (let j = 0; j < n - 1; j += 2) { const l = j + 3 <= n ? [0, j + 1, j + 2, Math.min(n - 1, j + 3)] : null; if (!l || l[2] >= n) continue; const L = l[3] === l[2] ? l.slice(0, 3) : l; if (sg < 0) L.reverse(); this.face(L.map((k) => ring[k]), L.map(q)); } }
  }
  blob(c, r, col, sq = 0.8, n = 7, m = 4, rough = 0.18) { // leaves and flowers
    this.smooth(); const [x, y, W, H] = T.white, k = Array.from({ length: (m + 1) * n }, () => this.u(1 - rough, 1 + rough)), R = [];
    for (let i = 0; i <= m; i++) { const th = (Math.PI * i) / m; R.push(range(0, 1, n + 1).map((_, j) => add(c, mul([Math.sin(th) * Math.cos((j * 2 * Math.PI) / n + i * 0.4), Math.cos(th) * sq, Math.sin(th) * Math.sin((j * 2 * Math.PI) / n + i * 0.4)], r * (i > 0 && i < m ? k[i * n + (j % n)] : 1))))); }
    this.with({ tint: col }, () => { for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const u0 = x + (W * (j + 0.1)) / (n + 1), u1 = x + (W * (j + 1)) / (n + 1), v0 = y + (H * i) / m + 1, v1 = y + (H * (i + 1)) / m - 1, a = R[i + 1][j + 1], b = R[i + 1][j], d = R[i][j], e = R[i][j + 1]; if (i === 0) this.face([a, b, d], [[u1, v1], [u0, v1], [u0, v0]]); else if (i === m - 1) this.face([a, d, e], [[u1, v1], [u0, v0], [u1, v0]]); else this.face([a, b, d, e], [[u1, v1], [u0, v1], [u0, v0], [u1, v0]]); } });
    this.g = 0;
  }
  leaf(p, n, s, col) {
    n = unit(add(n, [this.u(-0.55, 0.55), this.u(-0.55, 0.55), this.u(-0.55, 0.55)])); const a = this.u(-1.2, 1.2), r0 = unit(cross(Y, n)), u0 = cross(n, r0), r = add(mul(r0, Math.cos(a)), mul(u0, Math.sin(a))), u = sub(mul(u0, Math.cos(a)), mul(r0, Math.sin(a)));
    this.face([sub(p, mul(u, s)), add(p, mul(r, s * 0.62)), add(p, mul(u, s * 0.9)), sub(p, mul(r, s * 0.62))], this.rect('white', 0.2, 0.2, 0.8, 0.8), col);
  }
  // rows of shingles on a slope. f(x, t) gives [point, normal]; t runs 0 at the ridge to 1 at the eave
  shingles(f, x0, x1, slope, { course = 0.3, seg = 0.62, thick = 0.055, flip = false, rag = 0.03, skip = null } = {}) {
    const n = Math.max(2, Math.round(slope / course)), keep = this.mark; this.mark = ROOF;
    for (let i = 0; i < n; i++) {
      const row = this.int(6), off = this.u(0, 2.4), ta = Math.max(0, (i - 0.25) / n), tb = (i + 1) / n; let xs = range(x0, x1, Math.max(2, Math.round((x1 - x0) / seg) + 1));
      for (let k = Math.floor((x0 + off) / 2.4) + 1; k * 2.4 - off < x1; k++) xs.push(k * 2.4 - off);
      xs = xs.sort((a, b) => a - b).filter((x, a, l) => a === 0 || x - l[a - 1] > 1e-4); const js = xs.map((_, a) => [a === 0 || a === xs.length - 1 ? 0 : this.u(-rag, rag) / slope, this.u(-0.012, 0.016)]), g = this.smooth(), tint = mul(this.tint, this.u(0.92, 1.07)), at = (x, t, l) => { const [p, q] = f(x, Math.min(t, 1.02)); return add(p, mul(q, l)); };
      for (let a = 0; a < xs.length - 1; a++) {
        const xa = xs[a], xb = xs[a + 1], [ja, la] = js[a], [jb, lb] = js[a + 1]; if (skip && skip((xa + xb) / 2, (ta + tb) / 2)) continue;
        const A = at(xa, ta, 0.006), B = at(xb, ta, 0.006), C = at(xb, tb + jb, thick + lb), D = at(xa, tb + ja, thick + la), C2 = at(xb, tb + jb, -0.01), D2 = at(xa, tb + ja, -0.01), bu = Math.floor(((xa + xb) / 2 + off) / 2.4) * 2.4, ua = clamp(512 + (xa + off - bu) * PXM, 512.6, 1023.4), ub = clamp(512 + (xb + off - bu) * PXM, 512.6, 1023.4), v0 = row * 64 + 5, v1 = v0 + 64, dark = mul(tint, 0.62);
        this.g = g; if (flip) this.face([D, C, B, A], [[ua, v1], [ub, v1], [ub, v0], [ua, v0]], tint); else this.face([A, B, C, D], [[ua, v0], [ub, v0], [ub, v1], [ua, v1]], tint);
        this.g = 0; if (flip) this.face([D2, C2, C, D], [[ua, v1 - 3], [ub, v1 - 3], [ub, v1 - 9], [ua, v1 - 9]], dark); else this.face([D, C, C2, D2], [[ua, v1 - 9], [ub, v1 - 9], [ub, v1 - 3], [ua, v1 - 3]], dark);
      }
    }
    this.g = 0; this.mark = keep;
  }
  door(c, r, n, w = 1.12, h = 2.0, stone = false) {
    const at = (a, b, d) => add(c, mul(r, a), [0, b, 0], mul(n, d)), yaw = Math.atan2(n[0], n[2]); this.face([at(-w / 2, 0, 0.03), at(w / 2, 0, 0.03), at(w / 2, h, 0.03), at(-w / 2, h, 0.03)], this.rect('door'), [1.25, 1.2, 1.15]);
    if (stone) { for (const s of [-1, 1]) for (let k = 0; k < 5; k++) this.stone(at(s * (w / 2 + 0.14 + (k % 2) * 0.05), (h * (k + 0.5)) / 5, 0.03), [0.32 + (k % 2) * 0.12, h / 5, 0.26], yaw); for (let k = -1; k < 2; k++) this.stone(at(k * (w / 3 + 0.13), h + 0.17 + (k ? 0 : 0.07), 0.05), [w / 3 + 0.15, 0.36, 0.3], yaw); }
    else { for (const s of [-1, 1]) this.beam(at(s * (w / 2 + 0.08), 0, 0.06), at(s * (w / 2 + 0.08), h + 0.02, 0.06), 0.19, 0.18, n); this.beam(at(-w / 2 - 0.26, h + 0.1, 0.08), at(w / 2 + 0.26, h + 0.1, 0.08), 0.24, 0.22, n); }
    this.stone(at(0, -0.02, 0.36), [w + 0.5, 0.2, 0.62], yaw); this.stone(at(0, -0.15, 0.74), [w + 0.85, 0.2, 0.55], yaw);
  }
  window(c, r, n, w = 0.9, h = 0.95, { shut = false, box = false } = {}) {
    const at = (a, b, d) => add(c, mul(r, a), [0, b, 0], mul(n, d));
    this.with({ glow: true, tint: [1, 1, 1] }, () => this.face([at(-w / 2, -h / 2, 0.035), at(w / 2, -h / 2, 0.035), at(w / 2, h / 2, 0.035), at(-w / 2, h / 2, 0.035)], this.rect('window')));
    for (const s of [-1, 1]) this.beam(at(s * (w / 2 + 0.045), -h / 2 - 0.02, 0.07), at(s * (w / 2 + 0.045), h / 2 + 0.02, 0.07), 0.11, 0.13, n, { ends: false });
    this.beam(at(-w / 2 - 0.16, h / 2 + 0.06, 0.09), at(w / 2 + 0.16, h / 2 + 0.06, 0.09), 0.14, 0.17, n); this.beam(at(-w / 2 - 0.18, -h / 2 - 0.06, 0.12), at(w / 2 + 0.18, -h / 2 - 0.06, 0.12), 0.1, 0.24, n);
    if (shut) this.with({ mark: SHUT }, () => { for (const s of [-1, 1]) {
      const an = this.u(0.1, 0.34), sw = w * 0.52, dr = unit(add(mul(r, s * Math.cos(an)), mul(n, Math.sin(an)))), o = at(s * (w / 2 + 0.11), -h / 2 - 0.02, 0.09), H = [0, h + 0.04, 0]; let nn = unit(cross(Y, dr)); if (dot(nn, n) < 0) nn = mul(nn, -1);
      let p = [o, add(o, mul(dr, sw)), add(o, mul(dr, sw), H), add(o, H)]; if (s < 0) p = [p[1], p[0], p[3], p[2]]; p = p.map((e) => add(e, mul(nn, 0.022))); const b = p.map((e) => sub(e, mul(nn, 0.044))), q = this.rect('shutter'), e = this.rect('shutter', 0.1, 0.3, 0.2, 0.5);
      this.face(p, q); this.face([b[1], b[0], b[3], b[2]], q); for (let i = 0; i < 4; i++) this.face([p[(i + 1) % 4], p[i], b[i], b[(i + 1) % 4]], e); } });
    if (box) { const b = at(0, -h / 2 - 0.2, 0.27), g = [0x4d7a34, 0x3f6b2e, 0x5f8c3c], pal = [0xd8483a, 0xf0c24a, 0xe7e2f0, 0xc65a9a, 0x7a6ad0], a = this.int(5), pc = [pal[a], pal[(a + 1 + this.int(4)) % 5]]; this.box(b, [w + 0.12, 0.2, 0.24], 'planks', Math.atan2(n[0], n[2]));
      const spot = (y0, y1, d) => add(b, mul(r, this.u(-w / 2, w / 2)), [0, this.u(y0, y1), 0], mul(n, this.u(-0.06, d))); for (let i = 0; i < 7; i++) this.blob(spot(0.1, 0.17, 0.1), this.u(0.08, 0.12), lin(this.pick(g), 1.5), 0.8, 5, 3); for (let i = 0; i < 10; i++) this.blob(spot(0.18, 0.3, 0.15), this.u(0.038, 0.055), lin(pc[i % 2], 1.3), 0.7, 4, 2); }
  }
  lantern(p, n) {
    const yaw = Math.atan2(n[0], n[2]), h = add(p, mul(n, 0.3)), c = add(h, [0, -0.3, 0]); this.beam(p, add(p, mul(n, 0.34)), 0.045, 0.045, Y, { back: true, ends: false }); this.box(add(h, [0, -0.09, 0]), [0.03, 0.14, 0.03], 'iron');
    this.box(add(c, [0, 0.13, 0]), [0.2, 0.07, 0.2], 'iron', yaw, 'xXyYzZ', 0.35); this.box(add(c, [0, -0.13, 0]), [0.18, 0.03, 0.18], 'iron', yaw); for (const a of [-1, 1]) for (const b of [-1, 1]) this.box(add(c, [a * 0.07, 0, b * 0.07]), [0.018, 0.24, 0.018], 'iron', 0, 'xXzZ');
    this.with({ glow: true, tint: [1.25, 0.82, 0.32] }, () => this.box(c, [0.115, 0.21, 0.115], 'white', yaw, 'xXzZ'));
  }
  barrel(c, r = 0.3, h = 0.82) { const y = (e) => add(c, [0, e, 0]); this.with({ tint: [1.15, 1.1, 1.05] }, () => { this.tube(c, y(h), r * 0.86, r * 0.86, 9, 'planks', { rings: 2, bulge: r * 0.16 }); this.tube(y(h - 0.03), y(h - 0.02), r * 0.84, r * 0.84, 9, 'planks', { cap: 'end', smooth: false }); }); for (const f of [0.16, 0.84]) this.tube(y(h * f - 0.03), y(h * f + 0.03), r * 0.955 + 0.012, r * 0.955 + 0.012, 9, 'iron'); }
  woodpile(c, r, n, L, rows = 4, ln = 0.5) { const d = 0.17; for (let i = 0; i < rows; i++) for (let j = 0, m = Math.floor(L / d) - (i % 2) - Math.floor(i / 3); j < m; j++) { const rr = d * this.u(0.42, 0.52), p = add(c, mul(r, -L / 2 + d * (j + 0.5 + (i % 2) * 0.5)), [0, d * 0.5 + i * d * 0.86, 0]); this.with({ tint: mul([1.2, 1.15, 1.1], this.u(0.8, 1.15)) }, () => this.tube(sub(p, mul(n, ln * 0.5)), add(p, mul(n, ln * 0.5 + this.u(-0.05, 0.05))), rr, rr * 0.95, 6, 'beam' + this.int(3), { cap: 'end', wrap: 0.25 })); } }
  quoins(x, z, sx, sz, y0, y1, out = 0.035, h = 0.33) { for (let y = y0, k = 0; y < y1 - 0.12; k++) { const hh = Math.min(h * this.u(0.88, 1.12), y1 - y), [a, b] = k % 2 ? [0.52, 0.3] : [0.3, 0.52]; this.stone([x - sx * (a / 2 - out), y + hh / 2, z - sz * (b / 2 - out)], [a, hh - 0.012, b]); y += hh; } }
  ivy(o, r, n, W, H, count) { const st = Array.from({ length: 5 }, () => [this.u(0.1, 0.9) * W, this.u(-0.5, 0.5)]); for (let i = 0; i < count; i++) { const [x0, k] = st[i % 5], t = this.rnd() ** 0.8, x = x0 + k * t * H * 0.6 + this.norm() * (0.13 + 0.22 * (1 - t)); if (x > 0 && x < W) this.leaf(add(o, mul(r, x), [0, t * H, 0], mul(n, this.u(0.03, 0.1))), n, this.u(0.075, 0.13), lin(this.pick([0x3f6d2c, 0x5a8a38, 0x2f5524]), 1.4 * this.u(0.8, 1.25))); } }
  shrub(c, r, k = 6) { for (let i = 0; i < k; i++) { const a = this.u(0, 6.28), q = this.u(0, 0.7) * r; this.blob(add(c, [Math.cos(a) * q, r * this.u(0.25, 0.65), Math.sin(a) * q]), r * this.u(0.38, 0.6), lin(this.pick([0x3f6b2c, 0x4f7e34, 0x5d8c3a]), 1.45 * this.u(0.85, 1.15)), 0.85, 6, 4, 0.25); } }
  normals() { // parts drawn smooth share normals where their corners meet
    const M = new Map(); for (const v of this.v) if (v.g) { const k = v.g + '|' + v.p.map((e) => Math.round(e * 400)).join(); v.k = k; M.set(k, add(M.get(k) || [0, 0, 0], v.n)); } for (const v of this.v) v.n = unit(v.g ? M.get(v.k) : v.n);
  }
}
