// The three Hollowmere house designs (plus the inn, which is the gabled one with a sign). Drawn with the kit in village-kit.js.
import { Kit, add, sub, mul, unit, lin, range, X, Y, Z, NX, NZ, ROOF } from './village-kit.js';
const SUM = (a, b) => a + b, WOOD = [1.35, 1.3, 1.25], DARK = [0.5, 0.47, 0.44], LIME = [1.12, 1.1, 1.06];
export const sides = (gx, gz, y) => [[[-gx, y, gz], X, Z, 2 * gx], [[gx, y, -gz], NX, NZ, 2 * gx], [[gx, y, gz], NZ, X, 2 * gz], [[-gx, y, -gz], Z, NX, 2 * gz]];

// roof slope with a sagging ridge and a kick at the eaves
export const slope = (ry, ey, zE, sg, sag, xm) => (x, t) => { const c = Math.min(t, 1); return [[x, ry + (ey - ry) * (t + 0.043 * Math.sin(Math.PI * c)) - sag * (1 - (x / xm) ** 2) * (1 - 0.7 * t), sg * zE * t], unit([0, zE, sg * (ry - ey) * (1 + 0.042 * Math.cos(Math.PI * c))])]; };
export function roof(k, ry, ey, zE, rx, sag, skip) {
  for (const sg of [1, -1]) {
    const f = slope(ry, ey, zE, sg, sag, rx), L = range(0, 1, 17).slice(1).map((t, i) => Math.hypot(...sub(f(0, t)[0], f(0, i / 16)[0]))).reduce(SUM);
    k.shingles(f, -rx, rx, L, { flip: sg > 0, skip: sg > 0 ? skip : null });
    k.with({ tint: DARK }, () => { for (let i = 0; i < 4; i++) for (let q = 0; q < 4; q++) { const xa = -rx + (rx * q) / 2, xb = xa + rx / 2, P = [[xa, i / 4], [xb, i / 4], [xb, (i + 1) / 4], [xa, (i + 1) / 4]].map(([x, t]) => { const [p, n] = f(x, t); return sub(p, mul(n, t < 0.99 ? 0.1 : 0.03)); }); k.face(sg < 0 ? P.reverse() : P, k.rect('planks')); } });
    k.with({ tint: WOOD }, () => {
      for (let x = -rx + 0.35; x < rx - 0.2; x += 0.62) { const [p, n] = f(x, 0.8), [q, m] = f(x, 1); k.beam(sub(p, mul(n, 0.1)), sub(q, mul(m, 0.09)), 0.1, 0.12, mul(m, -1)); }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const [p, n] = f(s * rx, i / 4), [q, m] = f(s * rx, (i + 1) / 4), o = [s * 0.03, 0, 0]; k.beam(add(p, mul(n, -0.06), o), add(q, mul(m, -0.06), o), 0.26, 0.07, [s, 0, 0], { back: true, ends: i === 3 }); }
    });
  }
  const f = slope(ry, ey, zE, 1, sag, rx), n = Math.round((2 * rx) / 0.42), sl = (ry - ey) / zE, w = 0.26 / Math.hypot(1, sl);
  k.with({ mark: ROOF }, () => { for (let i = 0; i < n; i++) { const st = (2 * rx + 0.08) / n, a = -rx - 0.04 + st * i, b = a + st + 0.06, l = 0.085 + k.u(-0.01, 0.015), u0 = 520 + k.int(6) * 70, tint = mul([1, 1, 1], k.u(0.75, 1)); for (const sg of [1, -1]) { const pa = add(f(a, 0)[0], [0, l, 0]), pb = add(f(b, 0)[0], [0, l - 0.02, 0]), o = [0, -w * sl + 0.02, sg * w], P = [pa, pb, add(pb, o), add(pa, o)], uv = [[u0, 70], [u0 + 90, 70], [u0 + 90, 124], [u0, 124]]; if (sg > 0) { P.reverse(); uv.reverse(); } k.face(P, uv, tint); } } });
}
export const gable = (k, x, s, z0, y0, ry, ey, zE) => { const sl = ((ry - ey) / zE) * 1.02, h = Math.min(ey + 0.6, ry - 0.1 - z0 * sl) - y0; k.poly([x, y0, 0], [0, 0, -s], Y, [[-z0, 0], [z0, 0], [z0, h], [0, ry - 0.12 - y0], [-z0, h]], 'plaster', 0.3, 0, 0.9); };
export function frame(k, o, r, n, W, H, posts, rails = [], braces = []) {
  const w = 0.2, d = 0.13, f = mul(n, d * 0.32), at = (a, b, m) => add(o, mul(r, a), [0, b, 0], mul(f, m));
  k.with({ tint: WOOD }, () => { for (const p of posts) k.beam(at(p, 0, 1), at(p, H, 1), w, d, n, { segs: 2, ends: false }); for (const y of rails) k.beam(at(0, y, 1.5), at(W, y, 1.5), w * 0.95, d, n, { segs: 3 }); for (const [a, b, c, e, bend] of braces) k.beam(at(a, b, 0.8), at(c, e, 0.8), w * 0.8, d, n, { bend, segs: 4, ends: false }); });
}
export function chimney(k, x, z, y0, y1, yt, w0, d0, w1, d1) {
  const ring = (w, d, a, b, wb = w, db = d) => { for (const [r, n, w_, d_, wt, dt] of [[X, Z, w, d, wb, db], [NX, NZ, w, d, wb, db], [NZ, X, d, w, db, wb], [Z, NX, d, w, db, wb]]) { const up = add([0, b - a, 0], mul(n, (dt - d_) / 2)), L = Math.hypot(...up); k.poly(add([x, a, z], mul(n, d_ / 2)), r, mul(up, 1 / L), [[-w_ / 2, 0], [w_ / 2, 0], [wt / 2, L], [-wt / 2, L]], 'stone', k.u(0, 2), k.u(0, 2), 0.8); } };
  let y = y0; if (y1 > y0) { ring(w0, d0, y0, y1); ring(w0, d0, y1, y1 + 0.45, w1, d1); y = y1 + 0.45; } ring(w1, d1, y, yt + 0.07);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { if (y1 > y0 && x * a > 0) k.quoins(x + (a * w0) / 2, z + (b * d0) / 2, a, b, y0 + 0.3, y1, 0.03, 0.36); k.quoins(x + (a * w1) / 2, z + (b * d1) / 2, a, b, yt - 0.95, yt - 0.05, 0.025, 0.26); }
  k.stone([x, yt + 0.05, z], [w1 + 0.22, 0.15, d1 + 0.22]); k.stone([x, yt + 0.15, z], [w1 + 0.06, 0.15, d1 + 0.06]);
  for (const s of [-1, 1]) { const c = x + s * w1 * 0.22; k.with({ tint: lin(0xb0643c, 1.9) }, () => k.tube([c, yt + 0.2, z], [c, yt + 0.56, z], 0.105, 0.085, 8, 'white')); k.with({ tint: lin(0x201814) }, () => k.tube([c, yt + 0.52, z], [c, yt + 0.55, z], 0.08, 0.08, 8, 'white', { cap: 'white', smooth: false })); }
}
// a small pitched roof whose ridge runs front to back (dormer, porch)
export const hood = (k, cx, top, hw, drop, z0, depth, curve) => { for (const s of [-1, 1]) { const f = (z, t) => [[cx + s * hw * t, top - drop * t - curve * Math.sin(Math.PI * t), z0 - z], unit([s * drop, hw, 0])]; k.shingles(f, 0, depth, Math.hypot(hw, drop), { course: 0.28, seg: 0.52, flip: s > 0 }); k.with({ tint: WOOD }, () => k.beam([cx, top - 0.05, z0 + 0.02], [cx + s * (hw + 0.02), top - 0.09 - drop, z0 + 0.02], 0.17, 0.06, Z)); } };

export function houseGable(seed, inn = false) { // stone below, timber above, dormer in a steep roof
  const k = new Kit(seed), gx = 2.9, gz = 2.3, ux = 3.12, uz = 2.62, y1 = 2.55, y2 = 2.76, ey = 4.18, ry = 7.05, zE = 3.22, rx = 3.55, H = ey - y2 + 0.35;
  for (const [o, r, , W] of sides(gx, gz, -0.6)) k.wall(o, r, W, y1 + 0.7, 'stone');
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.quoins(a * gx, b * gz, a, b, -0.25, y1 - 0.02);
  k.with({ tint: DARK }, () => k.face([[-ux, y1 + 0.02, -uz], [ux, y1 + 0.02, -uz], [ux, y1 + 0.02, uz], [-ux, y1 + 0.02, uz]], k.rect('planks')));
  k.with({ tint: WOOD }, () => { for (const s of [1, -1]) { k.beam([-ux - 0.05, y1 + 0.13, s * (uz - 0.02)], [ux + 0.05, y1 + 0.13, s * (uz - 0.02)], 0.25, 0.24, [0, 0, s], { segs: 3 }); k.beam([s * (ux - 0.02), y1 + 0.13, -uz], [s * (ux - 0.02), y1 + 0.13, uz], 0.25, 0.24, [s, 0, 0], { segs: 2 }); for (const x of range(-gx + 0.25, gx - 0.25, 8)) k.box([x, y1 - 0.04, s * (gz + 0.2)], [0.15, 0.17, 0.42], 'end'); } });
  for (const [o, r, n, W] of sides(ux, uz, y2).slice(0, 2)) { k.with({ tint: LIME }, () => k.wall(o, r, W, H, 'plaster')); frame(k, o, r, n, W, H, [0.1, 1.62, 2.5, W - 2.5, W - 1.62, W - 0.1], [H - 0.42], [[0.18, 0.12, 0.95, H - 0.5, 0.05], [W - 0.18, 0.12, W - 0.95, H - 0.5, -0.05]]); }
  for (const s of [1, -1]) {
    const o = [s * ux, y2, s * uz], r = [0, 0, -s], n = [s, 0, 0], W = 2 * uz, yy = H - 0.3, at = (a, b, d) => add(o, mul(r, a), [0, b, 0], mul(n, d));
    k.with({ tint: LIME }, () => gable(k, s * ux, s, uz, y2, ry, ey, zE)); frame(k, o, r, n, W, H - 0.1, [0.1, W / 2 - 0.62, W / 2 + 0.62, W - 0.1], [H - 0.36], [[0.2, 0.1, 1.2, H - 0.42, 0.06], [W - 0.2, 0.1, W - 1.2, H - 0.42, -0.06]]);
    k.with({ tint: WOOD }, () => { k.beam(at(W / 2, yy, 0.04), at(W / 2, ry - y2 - 0.35, 0.04), 0.18, 0.13, n); k.beam(at(W / 2 - 1.12, yy + 0.92, 0.05), at(W / 2 + 1.12, yy + 0.92, 0.05), 0.17, 0.13, n); for (const e of [-1, 1]) k.beam(at(W / 2 + e * 1.7, yy, 0.03), at(W / 2 + e * 0.75, yy + 0.9, 0.03), 0.15, 0.12, n, { bend: 0.05 * e, segs: 3, ends: false }); });
  }
  const dz = 2.42, dy = slope(ry, ey, zE, 1, 0.1, rx)(0, dz / zE)[0][1], dw = 0.62, dh = 1.02;
  roof(k, ry, ey, zE, rx, 0.1, (x, t) => Math.abs(x) < dw - 0.12 && t > 0.36 && t < 0.66);
  k.with({ tint: LIME }, () => { k.wall([-dw, dy - 0.2, dz], X, 2 * dw, dh + 0.2, 'plaster'); k.poly([0, dy + dh, dz], X, Y, [[-dw, 0], [dw, 0], [0, 0.62]], 'plaster'); for (const s of [1, -1]) k.wall([s * dw, dy - 0.1, s > 0 ? dz : dz - 1.7], [0, 0, -s], 1.7, dh + 0.1, 'plaster'); });
  k.with({ tint: WOOD }, () => { for (const s of [-1, 1]) k.beam([s * (dw - 0.06), dy - 0.2, dz + 0.04], [s * (dw - 0.06), dy + dh, dz + 0.04], 0.15, 0.12, Z, { ends: false }); k.beam([-dw - 0.1, dy + dh, dz + 0.05], [dw + 0.1, dy + dh, dz + 0.05], 0.15, 0.13, Z); });
  k.window([0, dy + 0.52, dz + 0.02], X, Z, 0.72, 0.72); hood(k, 0, dy + dh + 0.78, dw + 0.3, 0.86, dz + 0.3, 2.3, 0);
  k.door([-0.95, 0.32, gz], X, Z, 1.12, 2.0, true); k.window([1.25, 1.45, gz], X, Z, 1.05, 0.9, { shut: true, box: true });
  for (const x of [-2.06, 2.06]) k.window([x, 3.42, uz + 0.03], X, Z, 0.66, 0.8, { box: x > 0 }); k.window([0, 3.42, uz + 0.03], X, Z, 0.95, 0.8);
  k.window([gx, 1.5, 0.2], NZ, X, 0.85, 0.85, { shut: true }); k.window([ux + 0.03, 3.4, 0], NZ, X, 0.95, 0.8); k.window([-0.6, 1.5, -gz], NX, NZ, 0.95, 0.85, { shut: true }); k.window([1, 3.42, -uz - 0.03], NX, NZ, 0.8, 0.8);
  chimney(k, -gx - 0.36, -0.35, -0.6, 3.4, 7.75, 1.05, 1.5, 0.78, 0.78);
  k.lantern([-1.95, 2.15, gz + 0.02], Z); k.barrel([-2.35, 0.16, gz + 0.52]); k.barrel([-2.78, 0.16, gz + 0.3], 0.26, 0.7); k.box([2.55, 0.43, gz + 0.45], [0.6, 0.55, 0.5], 'planks', 0.3);
  if (inn) { // hanging board with a painted lantern
    k.with({ tint: WOOD }, () => { k.beam([2, 2.42, gz + 0.1], [2, 2.42, gz + 1.0], 0.09, 0.09, Y, { back: true }); k.beam([2, 1.87, gz + 0.05], [2, 2.38, gz + 0.6], 0.06, 0.06, X, { back: true }); });
    const c = [2, 1.98, gz + 0.66]; k.box(c, [0.07, 0.56, 0.62], 'planks'); k.with({ glow: true, tint: [1.25, 0.82, 0.3] }, () => { for (const s of [-1, 1]) k.box(add(c, [s * 0.04, -0.02, 0]), [0.012, 0.22, 0.15], 'white'); }); k.box(add(c, [0, 0.14, 0]), [0.1, 0.05, 0.24], 'iron'); k.box(add(c, [0, -0.17, 0]), [0.1, 0.04, 0.2], 'iron'); for (const z of [-0.2, 0.2]) k.box(add(c, [0, 0.35, z]), [0.02, 0.2, 0.02], 'iron');
  }
  k.ivy([gx, 0.1, gz - 0.1], NZ, X, 1.5, 2.3, 90); for (const [c, r] of [[[2.95, 0.15, gz + 0.1], 0.35], [[-3.1, 0.15, -gz - 0.25], 0.4], [[1.6, 0.15, -gz - 0.3], 0.36]]) k.shrub(c, r);
  return k;
}
export function houseLow(seed) { // low cottage: stone to the sills, porch hood, lean-to with firewood
  const k = new Kit(seed), gx = 2.95, gz = 2.35, ey = 2.72, ry = 5.75, zE = 3.12, rx = 3.42, sh = 1.05, H = ey - sh + 0.42, dx = -0.55, pz = gz + 1.02;
  for (const [o, r, n, W] of sides(gx, gz, -0.6)) { const b = add(o, mul(n, 0.07)), a = add(b, [0, sh + 0.6, 0]), c = add(a, mul(n, -0.1), [0, 0.03, 0]); k.wall(b, r, W, sh + 0.6, 'stone'); k.face([a, add(a, mul(r, W)), add(c, mul(r, W)), c], k.rect('stone', 0.1, 0.12, 0.9, 0.18)); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.quoins(a * (gx + 0.07), b * (gz + 0.07), a, b, -0.25, sh + 0.04);
  for (const [o, r, n, W] of sides(gx, gz, sh).slice(0, 2)) { k.with({ tint: LIME }, () => k.wall(o, r, W, H, 'plaster')); frame(k, o, r, n, W, H, n[2] > 0 ? [0.1, 1.75, 3.05, 4.35, W - 0.1] : [0.1, 1.9, 3.95, W - 0.1], [0.1, H - 0.5], [[0.2, 0.18, 0.95, H - 0.55, 0.06], [W - 0.2, 0.18, W - 0.95, H - 0.55, -0.06]]); }
  for (const s of [1, -1]) {
    const o = [s * gx, sh, s * gz], r = [0, 0, -s], n = [s, 0, 0], W = 2 * gz, at = (a, b, d) => add(o, mul(r, a), [0, b, 0], mul(n, d)); k.with({ tint: LIME }, () => gable(k, s * gx, s, gz, sh, ry, ey, zE));
    frame(k, o, r, n, W, H - 0.15, [0.1, W / 2 - 0.65, W / 2 + 0.65, W - 0.1], [0.1, H - 0.38], [[0.2, 0.18, 1.2, H - 0.45, 0.06], [W - 0.2, 0.18, W - 1.2, H - 0.45, -0.06]]);
    k.with({ tint: WOOD }, () => { k.beam(at(W / 2, H - 0.3, 0.05), at(W / 2, ry - sh - 0.4, 0.05), 0.18, 0.13, n); for (const e of [-1, 1]) k.beam(at(W / 2 + e * 1.55, H - 0.3, 0.03), at(W / 2, ry - sh - 1, 0.03), 0.16, 0.12, n, { bend: 0.1 * e, segs: 3, ends: false }); });
  }
  roof(k, ry, ey, zE, rx, 0.16);
  k.door([dx, 0.32, gz + 0.05], X, Z); for (const x of [-2, 1.75]) k.window([x, 1.92, gz + 0.03], X, Z, 0.8, 0.78, { shut: true, box: true }); k.window([0.2, 1.9, -gz - 0.03], NX, NZ, 0.9, 0.8, { shut: true }); k.window([-gx - 0.03, 1.95, 0], Z, NX, 0.85, 0.8, { shut: true });
  k.with({ tint: WOOD }, () => { for (const s of [-1, 1]) { const x = dx + s * 0.88; k.beam([x, 0.1, pz], [x, 2.5, pz], 0.15, 0.15, Z, { back: true, segs: 2 }); k.beam([x, 2.48, gz], [x, 2.48, pz + 0.15], 0.14, 0.15, [s, 0, 0], { back: true }); k.beam([x, 1.95, pz], [dx + s * 0.42, 2.48, pz], 0.09, 0.09, Z, { back: true, ends: false }); } k.beam([dx - 1.05, 2.56, pz], [dx + 1.05, 2.56, pz], 0.15, 0.15, Z, { back: true }); k.poly([dx, 2.62, pz - 0.02], X, Y, [[-0.9, 0], [0.9, 0], [0, 0.72]], 'planks'); });
  for (const s of [-1, 1]) k.stone([dx + s * 0.88, 0.12, pz], [0.32, 0.3, 0.32]);
  hood(k, dx, 3.52, 1.22, 1.05, pz + 0.28, 1.75, 0.06); k.with({ tint: DARK }, () => { for (const s of [-1, 1]) { const a = [dx, 3.44, pz + 0.27], b = [dx + s * 1.22, 2.4, pz + 0.27], o = [0, 0, -1.7], P = [a, b, add(b, o), add(a, o)]; k.face(s < 0 ? P : P.reverse(), k.rect('planks')); } });
  k.with({ tint: WOOD }, () => { const x = gx + 1.22; for (const z of [-1.7, 1.35]) k.beam([x, 0, z], [x, 1.95, z], 0.14, 0.14, X, { back: true, segs: 2 }); k.beam([x, 1.95, -1.9], [x, 1.95, 1.55], 0.14, 0.14, X, { back: true }); });
  k.shingles((z, t) => [[gx + 0.02 + 1.5 * t, 2.72 - 0.72 * t, -z], unit([0.72, 1.5, 0])], -1.65, 2, 1.66, { course: 0.28, flip: true }); k.with({ tint: DARK }, () => k.face([[gx, 2.68, -1.95], [gx + 1.5, 1.97, -1.95], [gx + 1.5, 1.97, 1.6], [gx, 2.68, 1.6]], k.rect('planks')));
  k.woodpile([gx + 0.55, 0.14, -0.55], Z, X, 2.0, 5, 0.62); k.barrel([gx + 0.62, 0.16, 0.95]); chimney(k, 1.55, -0.75, 3.6, 3.0, 6.75, 0.95, 0.95, 0.86, 0.74);
  k.lantern([dx + 0.8, 2.12, gz + 0.12], Z); k.box([2.55, 0.38, gz + 0.55], [1, 0.08, 0.34]); for (const s of [-1, 1]) k.box([2.55 + s * 0.38, 0.22, gz + 0.55], [0.08, 0.3, 0.28]);
  k.ivy([-gx, 0.1, gz], X, Z, 1.1, 2.5, 60); k.ivy([-gx, 0.1, -gz + 0.2], Z, NX, 1.6, 2.4, 70); for (const [c, r] of [[[-3.05, 0.15, gz + 0.35], 0.38], [[-1.85, 0.15, gz + 0.42], 0.3], [[0.95, 0.15, gz + 0.4], 0.28], [[-3.2, 0.15, -1.6], 0.42]]) k.shrub(c, r);
  return k;
}
export function houseThatch(seed) { // lime-washed cottage under thick thatch that lifts over the door
  const k = new Kit(seed), gx = 2.95, gz = 2.35, ry = 5.75, ey = 2.62, zE = 2.95, rx = 3.6, th = 0.36, dx = 0.55, nx = 12, nt = 10;
  for (const [o, r, n, W] of sides(gx, gz, -0.6)) { const b = add(o, mul(n, 0.08)), a = add(b, [0, 1.2, 0]), c = add(a, mul(n, -0.12), [0, 0.04, 0]); k.wall(b, r, W, 1.2, 'stone'); k.face([a, add(a, mul(r, W)), add(c, mul(r, W)), c], k.rect('stone', 0.1, 0.12, 0.9, 0.18)); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) { k.quoins(a * (gx + 0.08), b * (gz + 0.08), a, b, -0.25, 0.62, 0.04, 0.34); k.with({ tint: WOOD }, () => { k.beam([a * (gx - 0.07), 0.6, b * gz], [a * (gx - 0.07), 2.9, b * gz], 0.2, 0.12, [0, 0, b], { segs: 2, ends: false }); k.beam([a * gx, 0.6, b * (gz - 0.07)], [a * gx, 2.9, b * (gz - 0.07)], 0.2, 0.12, [a, 0, 0], { segs: 2, ends: false }); }); }
  k.with({ tint: LIME }, () => { k.wall([-gx, 0.6, gz], X, 2 * gx, 2.75, 'plaster'); k.wall([gx, 0.6, -gz], NX, 2 * gx, 2.4, 'plaster'); for (const s of [1, -1]) gable(k, s * gx, s, gz, 0.6, ry + 0.1, ey + 0.1, zE); });
  k.with({ tint: WOOD }, () => { for (const s of [1, -1]) { const n = [s, 0, 0]; k.beam([s * (gx + 0.03), 2.75, -gz], [s * (gx + 0.03), 2.75, gz], 0.2, 0.13, n, { segs: 2 }); k.beam([s * (gx + 0.04), 2.8, 0], [s * (gx + 0.04), ry - 0.35, 0], 0.18, 0.13, n); for (const e of [-1, 1]) k.beam([s * (gx + 0.03), 2.85, e * 1.5], [s * (gx + 0.03), 4.35, e * 0.1], 0.16, 0.12, n, { bend: 0.1 * e * s, segs: 3, ends: false }); } });
  const rag = Array.from({ length: 3 * (nx + 1) * (nt + 1) }, () => k.u(-1, 1)), nrm = (sg) => unit([0, zE, sg * (ry - ey)]), end = (x) => Math.max(0, Math.abs(x) / rx - 0.8) / 0.2;
  const base = (x, t, sg) => [x, ry + (ey - ry) * (t + 0.055 * Math.sin(Math.PI * Math.min(t, 1))) - 0.12 * (1 - (x / rx) ** 2) * (1 - t) + (sg > 0 ? 1.15 * Math.exp(-(((x - dx) / 0.95) ** 4)) * Math.max(0, t - 0.35) ** 1.4 : 0), sg * zE * t];
  const put = (sg, P, uv, tint) => (sg > 0 ? k.face([...P].reverse(), [...uv].reverse(), tint) : k.face(P, uv, tint)), xi = (i) => -rx + (2 * rx * i) / nx, straw = k.rect('straw').reverse();
  [1, -1].forEach((sg, si) => {
    k.smooth(); const n = nrm(sg), R = [];
    for (let j = 0; j <= nt; j++) R.push(range(0, nx, nx + 1).map((i) => { const x = xi(i), p = base(x, j / nt, sg), r = rag[si * 143 + j * 13 + i]; return j ? add(p, mul(n, th * (1 - 0.4 * end(x)) + r * 0.028), [0, -0.1 * end(x), 0]) : [x, p[1] + th * 1.12 + rag[i] * 0.02 - 0.1 * end(x), 0]; }));
    for (let j = 0; j < nt; j++) for (let i = 0; i < nx; i++) { const u = 128 * (i % 4), v = 512 + 96 * (j % 4); put(sg, [R[j][i], R[j][i + 1], R[j + 1][i + 1], R[j + 1][i]], [[u + 0.6, v + 0.6], [u + 127.4, v + 0.6], [u + 127.4, v + 95.4], [u + 0.6, v + 95.4]]); }
    const g = k.smooth(), low = (i, f) => { const x = xi(i); return f === 0 ? R[nt][i] : f === 1 ? add(base(x, 1, sg), [0, -0.02, sg * 0.1]) : add(base(x, 0.8, sg), [0, -0.02, 0]); };
    for (let i = 0; i < nx; i++) for (const f of [0, 1]) { k.g = f ? 0 : g; put(sg, [low(i, f), low(i + 1, f), low(i + 1, f + 1), low(i, f + 1)], straw, f ? DARK : [0.95, 0.92, 0.85]); } k.g = 0;
    for (const [i, s] of [[0, -1], [nx, 1]]) for (let j = 0; j < nt; j++) { const x = xi(i) * 0.985, p = base(x, j / nt, sg), q = base(x, (j + 1) / nt, sg), w = s * (gx - 0.05), pp = base(w, j / nt, sg), qq = base(w, (j + 1) / nt, sg), e = k.rect('straw'), f = s * sg > 0; k.face(f ? [q, p, R[j][i], R[j + 1][i]] : [p, q, R[j + 1][i], R[j][i]], e, [0.92, 0.88, 0.8]); k.face(f ? [p, q, qq, pp] : [q, p, pp, qq], e, DARK); }
  });
  const cap = (x, s, sg) => (s === 0 ? [x * 1.012, base(x, 0, 1)[1] + th * 1.12 + 0.1 - 0.1 * end(x), 0] : ((p) => [x * 1.012, p[1], p[2]])(add(base(x, s, sg), mul(nrm(sg), th + 0.075), [0, -0.1 * end(x), 0]))), m = 24, cx = (i) => -rx + (2 * rx * i) / m, gr = k.smooth();
  for (const sg of [1, -1]) {
    const edge = (i) => 0.235 + (i % 2 ? 0.045 : -0.045), rod = (a, b, w) => k.with({ tint: WOOD }, () => k.beam(add(a, [0, 0.022, 0]), add(b, [0, 0.022, 0]), w, w, [0, 1, sg], { ends: false }));
    for (let i = 0; i < m; i++) { const u = 64 * (i % 8), q = [cap(cx(i), 0, sg), cap(cx(i + 1), 0, sg), cap(cx(i + 1), 0.12, sg), cap(cx(i), 0.12, sg), cap(cx(i + 1), edge(i + 1), sg), cap(cx(i), edge(i), sg)], uv = (a, b) => [[u + 0.6, a], [u + 63.4, a], [u + 63.4, b], [u + 0.6, b]], t = [1.12, 1.06, 0.95]; k.g = gr; put(sg, q.slice(0, 4), uv(608.6, 655), t); put(sg, [q[3], q[2], q[4], q[5]], uv(656, 703.4), t); k.g = 0; const d = mul(nrm(sg), -0.11); put(sg, [q[5], q[4], add(q[4], d), add(q[5], d)], straw, [0.78, 0.72, 0.62]); }
    for (const s of [0.075, 0.175]) for (let i = 0; i < m; i += 4) rod(cap(cx(i), s, sg), cap(cx(i + 4), s, sg), 0.035);
    for (let i = 0; i < m; i += 2) { rod(cap(cx(i), 0.075, sg), cap(cx(i + 1), 0.175, sg), 0.028); rod(cap(cx(i + 1), 0.175, sg), cap(cx(i + 2), 0.075, sg), 0.028); }
  }
  k.with({ tint: WOOD }, () => { k.beam([-gx, 2.68, gz + 0.04], [dx - 1.15, 2.68, gz + 0.04], 0.18, 0.12, Z); k.beam([dx + 1.15, 2.68, gz + 0.04], [gx, 2.68, gz + 0.04], 0.18, 0.12, Z); });
  k.door([dx, 0.32, gz], X, Z, 1.12, 2.05); k.window([-1.55, 1.78, gz], X, Z, 0.92, 0.86, { shut: true, box: true }); k.window([2.2, 1.78, gz], X, Z, 0.72, 0.86, { shut: true, box: true }); k.window([-0.3, 1.75, -gz], NX, NZ, 0.95, 0.85, { shut: true }); k.window([gx, 1.75, -0.1], NZ, X, 0.9, 0.85, { shut: true, box: true });
  chimney(k, -gx - 0.34, 0, -0.6, 2.7, 6.95, 1.0, 1.55, 0.78, 0.8); k.lantern([dx - 0.92, 2.05, gz + 0.02], Z); k.woodpile([-1.9, 0.14, -gz - 0.32], X, NZ, 1.7, 4, 0.45); k.barrel([-2.7, 0.16, gz + 0.45]); k.ivy([gx - 0.75, 0.1, gz], X, Z, 0.7, 2.2, 34); k.ivy([-gx, 0.1, -gz + 0.1], Z, NX, 1.2, 2.6, 50);
  for (const [c, r] of [[[-1.5, 0.15, gz + 0.5], 0.36], [[-0.55, 0.15, gz + 0.42], 0.27], [[2, 0.15, gz + 0.45], 0.34], [[3.15, 0.15, 1], 0.4], [[3.2, 0.15, -1.3], 0.34]]) k.shrub(c, r);
  return k;
}
export const DESIGNS = { low: () => houseLow(7), inn: () => houseGable(8, true), gable: () => houseGable(6), thatch: () => houseThatch(5) };
