// Unreal's cottages with a gable over the door (4 in the vale, 10 in the snow, 13 in the swamp), drawn with the web game's own building kit and picture sheet at Unreal's measurements: arched door under a gable on posts, curved braces, a sagging roof and a frog on the weathervane.
import { Kit, add, sub, mul, unit, lin, range, X, Y, Z, NX, NZ, ROOF, SHUT } from './village-kit.js';
import { sides, slope, gable, frame, chimney, hood } from './village-houses.js';
import { arch, awning, blanket, CLAY, clay, LIMEWASH, pot, rim, slit, SNOW } from './town-houses.js';
const WOOD = [1.35, 1.3, 1.25], DARK = [0.5, 0.47, 0.44], LIME = [1.12, 1.1, 1.06];

function roof(k, ry, ey, zEs, rx, sag, cut, look = {}) { // like the other houses' roof, with a piece left out at the front for the gable
  const [c0, c1, ct] = cut;
  for (const sg of [1, -1]) {
    const zE = zEs.length ? zEs[sg > 0 ? 0 : 1] : zEs, f = slope(ry, ey, zE, sg, sag, rx), hole = (x, t) => sg > 0 && x > c0 && x < c1 && t > ct;
    k.shingles(f, -rx, rx, Math.hypot(ry - ey, zE) * 1.01, { flip: sg > 0, skip: hole, ...look });
    const xs = [-rx, -rx / 2, c0, c1, 2.7, rx], ts = [0, 0.25, 0.5, ct, 1];
    k.with({ tint: DARK }, () => { for (let i = 0; i < 4; i++) for (let q = 0; q < 5; q++) { if (xs[q + 1] - xs[q] < 0.01 || hole((xs[q] + xs[q + 1]) / 2, (ts[i] + ts[i + 1]) / 2)) continue; const P = [[xs[q], ts[i]], [xs[q + 1], ts[i]], [xs[q + 1], ts[i + 1]], [xs[q], ts[i + 1]]].map(([x, t]) => { const [p, n] = f(x, t); return sub(p, mul(n, t < 0.99 ? 0.1 : 0.03)); }); k.face(sg < 0 ? P.reverse() : P, k.rect('planks')); } });
    k.with({ tint: WOOD }, () => {
      for (let x = -rx + 0.35; x < rx - 0.2; x += 0.62) if (!hole(x, 0.9)) { const [p, n] = f(x, 0.8), [q, m] = f(x, 1); k.beam(sub(p, mul(n, 0.1)), sub(q, mul(m, 0.09)), 0.1, 0.12, mul(m, -1)); }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const [p, n] = f(s * rx, i / 4), [q, m] = f(s * rx, (i + 1) / 4), o = [s * 0.03, 0, 0]; k.beam(add(p, mul(n, -0.06), o), add(q, mul(m, -0.06), o), 0.28, 0.08, [s, 0, 0], { back: true, ends: i === 3 }); }
    });
  }
  const f = slope(ry, ey, zEs.length ? zEs[0] : zEs, 1, sag, rx); k.with({ tint: WOOD }, () => { const X8 = range(-rx - 0.05, rx + 0.05, 9); for (let i = 0; i < 8; i++) k.beam(add(f(X8[i], 0)[0], [0, -0.03, 0]), add(f(X8[i + 1], 0)[0], [0, -0.03, 0]), 0.2, 0.24, Y, { back: true, ends: i % 7 === 0 }); });
}
function archDoor(k, c, w, side, top) { // boards cut to a round head, with a timber arch around them
  const at = (a, b, d) => add(c, [a, b, d]), R = k.rect('door'), n = 8, u = (a) => R[0][0] + (R[1][0] - R[0][0]) * (a / w + 0.5), v = (b) => R[0][1] + (R[2][1] - R[0][1]) * (b / top), rise = (a, hw, s, t) => s + (t - s) * Math.sqrt(Math.max(0, 1 - (a / hw) ** 2)), A = range(-w / 2, w / 2, n + 1);
  k.with({ tint: [1.25, 1.2, 1.15] }, () => { for (let i = 0; i < n; i++) { const a = A[i], b = A[i + 1], ya = rise(a, w / 2, side, top), yb = rise(b, w / 2, side, top); k.face([at(a, 0, 0.03), at(b, 0, 0.03), at(b, yb, 0.03), at(a, ya, 0.03)], [[u(a), v(0)], [u(b), v(0)], [u(b), v(yb)], [u(a), v(ya)]]); } });
  k.with({ tint: WOOD }, () => { const hw = w / 2 + 0.09, P = range(0, Math.PI, 7).map((q) => at(-Math.cos(q) * hw, side + (top + 0.09 - side) * Math.sin(q), 0.08)); for (const s of [-1, 1]) k.beam(at(s * hw, 0, 0.08), at(s * hw, side + 0.04, 0.08), 0.2, 0.2, Z, { segs: 2, ends: false }); for (let i = 0; i < 6; i++) { const e = mul(sub(P[i + 1], P[i]), 0.17); k.beam(sub(P[i], e), add(P[i + 1], e), 0.21, 0.2 + (i % 2) * 0.012, Z, { ends: false }); }; });
}
function lath(k, c, r, n, w, h) { // a place where the plaster has come off the laths
  const at = (a, b, d) => add(c, mul(r, a), [0, b, 0], mul(n, d)), E = range(0, 2 * Math.PI, 10).slice(0, 9).map((q) => [Math.cos(q) * w * k.u(0.38, 0.55), Math.sin(q) * h * k.u(0.38, 0.55)]);
  k.with({ tint: [0.3, 0.27, 0.24] }, () => k.poly(at(0, 0, 0.012), r, Y, E, 'planks'));
  k.with({ tint: [1.2, 1.1, 1] }, () => { for (let y = -h * 0.36; y < h * 0.38; y += 0.085) { const q = Math.sqrt(Math.max(0, 1 - (y / (h * 0.5)) ** 2)) * w * 0.42; k.beam(at(-q, y, 0.02), at(q, y, 0.02), 0.045, 0.02, n, { ends: false }); } });
}
// the gable over the door, carried by two posts
function porch(k, dx, gz, pz, { wood = false, foot = 0.25, box = true } = {}) {
  if (wood) boards(k, [dx, 2.76, pz - 0.05], X, [[-1.2, 0], [1.2, 0], [1.2, 0.66], [0, 2.1], [-1.2, 0.66]]); k.with({ tint: LIME }, () => { if (!wood) k.poly([dx, 2.76, pz - 0.05], X, Y, [[-1.2, 0], [1.2, 0], [1.2, 0.66], [0, 2.1], [-1.2, 0.66]], 'plaster', 0.4, 0, 0.9); for (const s of [1, -1]) k.wall([dx + s * 1.2, 2.7, s > 0 ? pz - 0.05 : 2.3], [0, 0, -s], pz - 2.35, 0.72, wood ? 'planks' : 'plaster'); });
  k.with({ tint: DARK }, () => k.face([[dx - 1.2, 2.74, 2.55], [dx + 1.2, 2.74, 2.55], [dx + 1.2, 2.74, pz], [dx - 1.2, 2.74, pz]], k.rect('planks')));
  k.with({ tint: WOOD }, () => {
    k.beam([dx - 1.34, 2.72, pz], [dx + 1.34, 2.72, pz], 0.23, 0.24, Z, { back: true, segs: 3 }); for (const x of range(-1.05, 1.05, 5)) k.box([dx + x, 2.55, pz - 0.02], [0.13, 0.13, 0.34], 'end');
    for (const s of [-1, 1]) {
      const x = dx + s * 1.17; k.beam([x, foot, pz], [x, 2.62, pz], 0.21, 0.21, Z, { back: true, segs: 3, bend: 0.03 * s }); k.beam([x, 2.6, gz], [x, 2.6, pz], 0.16, 0.16, [s, 0, 0], { back: true }); k.beam([x, 1.75, pz], [x - s * 0.72, 2.6, pz], 0.12, 0.13, Z, { back: true, ends: false, bend: 0.16 * -s, segs: 4 });
      k.beam([x - s * 0.04, 2.82, pz], [x - s * 0.04, 3.5, pz], 0.18, 0.13, Z, { ends: false }); k.beam([x - s * 0.1, 2.9, pz - 0.01], [x - s * 0.5, 3.86, pz - 0.01], 0.11, 0.1, Z, { ends: false, bend: 0.12 * -s, segs: 4 });
      k.beam([dx + s * 0.49, 2.82, pz - 0.01], [dx + s * 0.49, 3.92, pz - 0.01], 0.12, 0.1, Z, { ends: false });
    }
    k.beam([dx - 0.76, 3.98, pz + 0.01], [dx + 0.76, 3.98, pz + 0.01], 0.17, 0.13, Z); k.beam([dx, 4.04, pz], [dx, 4.85, pz], 0.15, 0.12, Z, { ends: false });
  });
  hood(k, dx, 5.08, 1.6, 1.86, pz + 0.38, 2.85, 0.05);
  k.with({ tint: DARK }, () => { for (const s of [-1, 1]) { const a = [dx, 5.0, pz + 0.36], b = [dx + s * 1.58, 3.15, pz + 0.36], o = [0, 0, -1.3], P = [a, b, add(b, o), add(a, o)]; k.face(s < 0 ? P : P.reverse(), k.rect('planks')); } });
  k.with({ tint: WOOD }, () => k.beam([dx, 5.06, pz + 0.44], [dx, 5.06, 1.0], 0.17, 0.2, Y, { back: true, segs: 3 }));
  k.window([dx, 3.44, pz], X, Z, 0.68, 0.74, { shut: true, box });
}
const boards = (k, o, r, P, tint = [1.25, 1.2, 1.1]) => k.with({ tint }, () => k.poly(o, r, Y, P, 'planks', 0.2, 0, 0.6)), OLD = [1.3, 1.34, 1.22], MOSS = [0x55702c, 0x4d6428, 0x647a34];
export function houseDormer(seed, skin = 'vale') {
  if (skin !== 'vale') return skinned(seed, skin === 'snow');
  const k = new Kit(seed), gx = 3.72, gz = 2.58, sh = 0.62, ry = 6.2, ey = 2.36, zE = 3.22, rx = 4.1, H = 2.22, dx = 0.37, pz = 3.24;
  for (const [o, r, n, W] of sides(gx, gz, -0.6)) { const b = add(o, mul(n, 0.08)), a = add(b, [0, sh + 0.6, 0]), c = add(a, mul(n, -0.12), [0, 0.03, 0]); k.wall(b, r, W, sh + 0.6, 'stone'); k.face([a, add(a, mul(r, W)), add(c, mul(r, W)), c], k.rect('stone', 0.1, 0.12, 0.9, 0.18)); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.quoins(a * (gx + 0.08), b * (gz + 0.08), a, b, -0.25, sh + 0.03, 0.04, 0.3);
  for (const [o, r, n, W] of sides(gx, gz, sh).slice(0, 2)) {
    k.with({ tint: LIME }, () => k.wall(o, r, W, H, 'plaster')); const front = n[2] > 0;
    frame(k, o, r, n, W, H, front ? [0.12, 2.7, 5.5, W - 0.12] : [0.12, 1.95, 4.15, 6.25, W - 0.12], front ? [H - 0.14] : [0.08, H - 0.14], front ? [[0.2, 1.3, 1.0, H - 0.2, 0.16], [W - 0.2, 1.3, W - 1.0, H - 0.2, -0.16]] : [[0.2, 0.45, 1.7, H - 0.2, 0.24], [W - 0.2, 0.55, W - 1.05, H - 0.2, -0.2]]);
    if (front) k.with({ tint: WOOD }, () => { for (const [a, b] of [[0, dx + gx - 0.65], [dx + gx + 0.65, W]]) k.beam(add(o, [a, 0.08, 0.07]), add(o, [b, 0.08, 0.07]), 0.19, 0.13, Z, { segs: 2 }); });
  }
  for (const s of [1, -1]) {
    const o = [s * gx, sh, s * gz], r = [0, 0, -s], n = [s, 0, 0], W = 2 * gz, at = (a, b, d) => add(o, mul(r, a), [0, b, 0], mul(n, d)), yy = H - 0.05; k.with({ tint: LIME }, () => gable(k, s * gx, s, gz, sh, ry, ey, zE));
    frame(k, o, r, n, W, H, [0.12, 1.42, W - 1.42, W - 0.12], [0.08, yy], [[0.2, 0.4, 1.3, H - 0.18, 0.2], [W - 0.2, 0.4, W - 1.3, H - 0.18, -0.2]]);
    k.with({ tint: WOOD }, () => { k.beam(at(W / 2 - 1.3, 3.7, 0.05), at(W / 2 + 1.3, 3.7, 0.05), 0.17, 0.13, n); k.beam(at(W / 2, 3.7, 0.03), at(W / 2, ry - sh - 0.3, 0.03), 0.17, 0.12, n, { ends: false }); for (const e of [-1, 1]) k.beam(at(W / 2 + e * 1.85, yy, 0.03), at(W / 2 + e * 0.85, 3.66, 0.03), 0.16, 0.12, n, { bend: 0.2 * -e, segs: 4, ends: false }); });
  }
  roof(k, ry, ey, zE, rx, 0.2, [dx - 1.22, dx + 1.22, 0.76]);
  porch(k, dx, gz, pz);
  for (const s of [-1, 1]) k.stone([dx + s * 1.17, 0.12, pz], [0.4, 0.34, 0.4]); k.stone([dx, 0.2, gz + 0.42], [1.7, 0.2, 0.7]); k.stone([dx, 0.05, gz + 1.0], [1.95, 0.2, 0.62]);
  archDoor(k, [dx, 0.3, gz + 0.09], 0.98, 1.4, 1.98); k.window([-2.32, 1.62, gz], X, Z, 1.0, 0.94, { shut: true, box: true }); k.window([2.5, 1.62, gz], X, Z, 0.76, 0.94, { shut: true, box: true });
  k.window([gx, 1.6, 0], NZ, X, 0.8, 0.9, { shut: true }); k.window([gx, 3.72, 0.08], NZ, X, 0.52, 0.62, { shut: true }); k.window([0.85, 1.6, -gz], NX, NZ, 0.72, 0.72, { shut: true });
  lath(k, [-1.7, 1.3, -gz], NX, NZ, 0.85, 0.75); lath(k, [gx, 1.95, -1.75], NZ, X, 0.8, 0.55); lath(k, [-gx, 1.2, 1.8], Z, NX, 0.55, 0.62);
  chimney(k, -gx - 0.33, 0, -0.6, 1.95, 6.95, 0.95, 1.66, 0.78, 0.92); k.lantern([dx + 0.72, 2.5, gz + 0.1], Z);
  { // the frog
    const c = [dx, 5.72, pz - 0.05], ir = [0.1, 0.105, 0.12], rod = (a, b, w) => k.tube(add(c, a), add(c, b), w, w, 5, 'iron'); rod([0, -0.62, 0], [0, -0.08, 0], 0.018); rod([-0.2, -0.4, 0], [0.2, -0.4, 0], 0.012); rod([0, -0.4, -0.2], [0, -0.4, 0.2], 0.012);
    k.blob(add(c, [0, 0, -0.1]), 0.13, ir, 0.8, 7, 4, 0.03); k.blob(add(c, [0, 0.07, 0.04]), 0.115, ir, 0.8, 7, 4, 0.03); k.blob(add(c, [0, 0.14, 0.18]), 0.1, ir, 0.7, 7, 4, 0.03); for (const s of [-1, 1]) { k.blob(add(c, [s * 0.055, 0.21, 0.17]), 0.036, ir, 1, 5, 3, 0); rod([s * 0.09, 0.05, 0.1], [s * 0.1, -0.09, 0.2], 0.02); rod([s * 0.11, -0.02, -0.16], [s * 0.13, -0.09, 0.02], 0.028); }
  }
  k.ivy([gx - 0.95, 0.1, gz], X, Z, 0.95, 2.2, 45); k.ivy([gx, 0.1, gz], NZ, X, 1.7, 2.9, 130); for (const [c, r] of [[[-3.3, 0.12, gz + 0.38], 0.32], [[3.3, 0.12, gz + 0.4], 0.34], [[-1.5, 0.12, gz + 0.36], 0.26], [[gx + 0.35, 0.12, -1.7], 0.36]]) k.shrub(c, r);
  return k;
}
function skinned(seed, snow) { // the snow and the swamp cottage
  const k = new Kit(seed), gx = snow ? 3.62 : 3.52, gz = snow ? 2.58 : 2.45, y0 = snow ? -0.6 : 0.92, ry = snow ? 5.78 : 5.8, ey = snow ? 2.36 : 2.42, zE = 3.22, rx = 3.95, dx = snow ? 1.12 : 0.35, pz = 3.24, wood = snow ? WOOD : OLD, sl = ((ry - ey) / zE) * 1.02, top = 2.8, C = [dx - 1.22, dx + 1.22, 0.76], sag = snow ? 0.08 : 0.24;
  const end = (s, tile, tint, cell) => { const h = Math.min(ey + 0.6, ry - 0.1 - gz * sl) - y0; k.with({ tint }, () => k.poly([s * gx, y0, 0], [0, 0, -s], Y, [[-gz, 0], [gz, 0], [gz, h], [0, ry - 0.12 - y0], [-gz, h]], tile, k.u(0, 2), 0, cell)); };
  if (snow) {
    for (const [o, r, , W] of sides(gx, gz, y0).slice(0, 2)) k.wall(o, r, W, top - y0, 'stone'); for (const s of [1, -1]) end(s, 'stone', [1, 1, 1], 0.9);
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.quoins(a * gx, b * gz, a, b, -0.25, top - 0.1, 0.04, 0.32);
    k.with({ tint: wood }, () => { for (const s of [1, -1]) k.beam([-gx, top - 0.02, s * (gz + 0.02)], [gx, top - 0.02, s * (gz + 0.02)], 0.18, 0.12, [0, 0, s], { segs: 3 }); });
  } else {
    const H = top - y0; k.with({ tint: wood }, () => {
      for (const x of [-3.25, -1.1, 1.05, 3.25]) for (const z of [-gz + 0.12, 0, gz - 0.12]) if (z || Math.abs(x) > 3) { const a = k.u(-0.1, 0.1); k.tube([x + a, -0.95, z + k.u(-0.08, 0.08)], [x, y0 - 0.2, z], 0.17, 0.135, 7, 'beam' + k.int(3)); }
      for (const s of [1, -1]) { k.tube([-gx - 0.18, y0 - 0.2, s * (gz + 0.02)], [gx + 0.18, y0 - 0.2, s * (gz + 0.02)], 0.15, 0.14, 7, 'beam0', { cap: 'end' }); k.tube([s * (gx + 0.02), y0 - 0.05, -gz - 0.2], [s * (gx + 0.02), y0 - 0.05, gz + 0.2], 0.14, 0.15, 7, 'beam1', { cap: 'end' }); }
    }); k.with({ tint: DARK }, () => k.face([[-gx, y0 - 0.1, -gz], [gx, y0 - 0.1, -gz], [gx, y0 - 0.1, gz], [-gx, y0 - 0.1, gz]], k.rect('planks')));
    for (const [o, r, n, W] of sides(gx, gz, y0).slice(0, 2)) { const f = n[2] > 0, c = dx + gx; k.with({ tint: LIME }, () => k.wall(o, r, W, H, 'plaster')); k.with({ tint: [0.95, 1, 0.9] }, () => frame(k, o, r, n, W, H, f ? [0.12, c - 1.38, c + 1.38, W - 0.12] : [0.12, 1.95, 4.15, 6, W - 0.12], [0.08, H - 0.12], f ? [[0.2, 0.75, 0.85, H - 0.18, 0.12], [W - 0.2, 0.75, W - 0.85, H - 0.18, -0.12]] : [[0.2, 0.35, 1.7, H - 0.18, 0.2], [W - 0.2, 0.35, W - 0.95, H - 0.18, -0.16]])); }
    for (const s of [1, -1]) { const o = [s * gx, y0, s * gz], r = [0, 0, -s], n = [s, 0, 0], W = 2 * gz, at = (a, b, d) => add(o, mul(r, a), [0, b, 0], mul(n, d)); end(s, 'plaster', LIME, 0.9); frame(k, o, r, n, W, H, [0.12, W - 0.12], [0.08, H - 0.4, H + 0.82].slice(0, 2), [[0.2, 0.4, 1.1, H - 0.48, 0.16], [W - 0.2, 0.4, W - 1.1, H - 0.48, -0.16]]); k.with({ tint: WOOD }, () => { for (const e of [-1, 1]) k.beam(at(W / 2 + e * 0.92, 0.1, 0.03), at(W / 2 + e * 0.92, ry - y0 - 0.25 - 0.92 * sl, 0.03), 0.16, 0.12, n, { segs: 3, ends: false }); k.beam(at(W / 2 - 1.55, H + 0.8, 0.05), at(W / 2 + 1.55, H + 0.8, 0.05), 0.16, 0.13, n, { segs: 2 }); }); }
  }
  roof(k, ry, ey, zE, rx, sag, C, snow ? {} : { course: 0.23, rag: 0.075, thick: 0.065, seg: 0.5 }); porch(k, dx, gz, pz, { wood: true, foot: snow ? 0.25 : -0.7, box: !snow });
  const F = (sg, lift = 0) => slope(ry + lift, ey + lift, zE, sg, sag, rx);
  if (snow) { // deep snow on every slope, icicles at the eaves, drifts against the walls
    blanket(k, F(-1, 0.03), -rx - 0.03, rx + 0.03, -0.012, 0.99, 0.27, { nx: 14 }); const f = F(1, 0.03); blanket(k, f, -rx - 0.03, C[0] + 0.25, -0.012, 0.99, 0.27, { flip: true, nx: 9 }); blanket(k, f, C[1] - 0.25, rx + 0.03, -0.012, 0.99, 0.27, { flip: true, nx: 5 }); blanket(k, f, C[0] - 0.35, C[1] + 0.35, -0.012, 0.7, 0.26, { flip: true, nx: 5, lip: false, side: false });
    for (const s of [-1, 1]) blanket(k, (z, q) => [[dx + s * 1.6 * q, 5.1 - 1.86 * q - 0.05 * Math.sin(Math.PI * q), pz + 0.36 - z], unit([s * 1.86, 1.6, 0])], 0, 2.7, -0.01, 0.97, 0.2, { flip: s > 0, nx: 5, nt: 4, rag: 0.04 });
    k.with({ tint: [1.35, 1.6, 1.9] }, () => { for (let i = 0; i < 34; i++) { const s = i % 3 ? 1 : -1, x = k.u(-rx + 0.1, rx - 0.1); if (s > 0 && x > C[0] - 0.35 && x < C[1] + 0.35) continue; const p = [x, ey + 0.02, s * (zE - 0.03)], l = k.u(0.12, 0.46); k.tube(p, add(p, [0, -l, 0]), 0.028, 0.004, 5, 'white'); } });
    for (const [x, z, q] of [[-2.9, -gz - 0.2, 0.55], [-1.9, -gz - 0.25, 0.62], [-0.8, -gz - 0.2, 0.52], [0.3, -gz - 0.25, 0.6], [1.5, -gz - 0.22, 0.56], [2.7, -gz - 0.2, 0.62], [gx + 0.25, 0.7, 0.55], [gx + 0.25, -0.3, 0.62], [gx + 0.22, -1.5, 0.5], [-3.1, gz + 0.35, 0.42]]) k.blob([x, 0.08, z], q, SNOW, 0.62, 8, 4, 0.1);
    for (const s of [-1, 1]) k.stone([dx + s * 1.17, 0.12, pz], [0.4, 0.34, 0.4]); k.stone([dx, 0.2, gz + 0.42], [1.7, 0.2, 0.7]); k.stone([dx, 0.05, gz + 1.0], [1.95, 0.2, 0.62]); archDoor(k, [dx, 0.3, gz], 0.98, 1.4, 1.98);
    k.window([-2.72, 1.62, gz], X, Z, 0.62, 0.94); k.window([-1.12, 1.62, gz], X, Z, 0.88, 0.94, { shut: true }); k.window([gx, 1.62, 0.2], NZ, X, 0.78, 0.86, { shut: true }); k.window([gx, 3.5, 0.08], NZ, X, 0.52, 0.62, { shut: true }); k.window([-1.2, 1.62, -gz], NX, NZ, 0.7, 0.7, { shut: true });
    k.woodpile([2.95, 0.1, gz + 0.32], X, Z, 1.1, 5, 0.5);
  } else {
    for (const sg of [1, -1]) for (const [a, b, c, d] of sg > 0 ? [[-3.6, -2.2, 0.02, 0.3], [-3.3, -1.7, 0.66, 0.95], [2.3, 3.8, 0.4, 0.75]] : [[-3.7, -1.9, 0, 0.35], [-0.8, 1, 0.55, 0.9], [2, 3.7, 0.15, 0.5]]) blanket(k, F(sg), a, b, c, d, 0.11, { tint: lin(k.pick(MOSS), 1.05), flip: sg > 0, nx: 7, nt: 3, rag: 0.12, side: false });
    k.with({ tint: [1.6, 1.62, 1.55] }, () => { for (const z of range(gz + 0.1, pz + 0.1, 5)) k.beam([dx - 1.25, y0 - 0.12, z], [dx + 1.25, y0 - 0.12, z], 0.21, 0.07, Y, { back: true }); for (let i = 0; i < 3; i++) k.beam([dx - 0.62, 0.6 - i * 0.25, pz + 0.28 + i * 0.22], [dx + 0.62, 0.6 - i * 0.25, pz + 0.28 + i * 0.22], 0.25, 0.07, Y, { back: true }); });
    k.with({ tint: OLD }, () => { for (const s of [-1, 1]) k.beam([dx + s * 0.6, y0 - 0.1, pz + 0.1], [dx + s * 0.6, -0.2, pz + 1.0], 0.13, 0.08, [s, 0, 0], { back: true }); });
    archDoor(k, [dx, y0 - 0.08, gz], 0.98, 1.0, 1.55); k.window([-2.1, 1.92, gz], X, Z, 0.84, 0.86, { shut: true }); k.window([2.42, 1.92, gz], X, Z, 0.66, 0.86, { shut: true }); k.window([gx, 1.86, 0], NZ, X, 0.76, 0.8, { shut: true }); k.window([gx, 3.72, 0], NZ, X, 0.5, 0.56, { shut: true }); k.window([0.8, 1.86, -gz], NX, NZ, 0.72, 0.72, { shut: true });
    lath(k, [-1.6, 1.7, -gz], NX, NZ, 0.8, 0.6); lath(k, [gx, 1.95, -1.7], NZ, X, 0.6, 0.45);
    for (const [x, l] of [[-3.05, 0.2], [-1.35, 0.26], [1.85, 0.26], [2.98, 0.2]]) { const y = 2.5; k.with({ tint: [1.1, 1, 0.72] }, () => k.tube([x, y, gz + 0.55], [x, y - 0.28, gz + 0.55], 0.008, 0.008, 3, 'straw')); k.with({ tint: [1.0, 1.1, 1.15] }, () => { k.tube([x, y - 0.28, gz + 0.55], [x, y - 0.3 - l, gz + 0.55], 0.02, 0.035, 6, 'white', { rings: 2, bulge: 0.045 }); k.tube([x, y - 0.29 - l, gz + 0.55], [x, y - 0.4 - l, gz + 0.55], 0.015, 0.06, 4, 'white'); }); } // fish hung out to dry
    k.ivy([gx - 0.9, 0.5, gz], X, Z, 0.9, 1.9, 40); k.ivy([gx, 0.4, gz], NZ, X, 1.6, 2.6, 110); for (const [c, q] of [[[-gx - 0.1, 0.05, 1.9], 0.4], [[gx + 0.3, 0.05, -1.5], 0.42], [[-1.9, 0.05, gz + 0.5], 0.3]]) k.shrub(c, q);
  }
  chimney(k, -gx - 0.33, 0, -0.9, snow ? 1.95 : 2.1, snow ? 6.75 : 6.7, 0.95, 1.6, 0.78, 0.9); if (snow) k.with({ tint: SNOW }, () => k.box([-gx - 0.33, 6.98, 0], [0.8, 0.07, 0.94], 'white')); k.lantern([dx + 0.72, 2.5, gz + 0.1], Z); return k;
}
export function housePorch(seed) { // Unreal's fifth cottage: the front slope runs on over a deck on five posts. Drawn with the ridge at z 0, then moved back a little
  const k = new Kit(seed), gx = 3.62, zF = 2.22, zB = -2.05, sh = 0.62, ry = 5.98, ey = 2.52, zf = 3.62, zb = 2.78, rx = 4.05, sag = 0.15, hF = 3.52, hB = 3.06, dx = -0.55, dk = 0.3, pz = 3.4, PX = [-3.44, -1.71, 0.38, 1.75, 3.41];
  const face = { F: [[-gx, 0, zF], X, Z, 2 * gx, hF], B: [[gx, 0, zB], NX, NZ, 2 * gx, hB], R: [[gx, 0, zF], NZ, X, zF - zB, 0], L: [[-gx, 0, zB], Z, NX, zF - zB, 0] };
  for (const q in face) { const [o, r, n, W, h] = face[q], b = add(o, [0, -0.6, 0], mul(n, 0.08)), a = add(b, [0, sh + 0.6, 0]), c = add(a, mul(n, -0.12), [0, 0.03, 0]); k.wall(b, r, W, sh + 0.6, 'stone'); k.face([a, add(a, mul(r, W)), add(c, mul(r, W)), c], k.rect('stone', 0.1, 0.12, 0.9, 0.18));
    if (h) k.with({ tint: LIME }, () => k.wall(add(o, [0, sh, 0]), r, W, h - sh, 'plaster')); else { const at = (z) => (q === 'R' ? zF - z : z - zB), P = [[at(zF), 0], [at(zB), 0], [at(zB), hB - sh], [at(0), ry - 0.16 - sh], [at(zF), hF - sh]]; k.with({ tint: LIME }, () => k.poly(add(o, [0, sh, 0]), r, Y, q === 'R' ? P : [P[1], P[0], P[4], P[3], P[2]], 'plaster', 0.3, 0, 0.9)); } }
  for (const a of [-1, 1]) for (const [z, b] of [[zF, 1], [zB, -1]]) k.quoins(a * (gx + 0.08), z + b * 0.08, a, b, -0.25, sh + 0.03, 0.04, 0.3);
  { const [o, r, n, W] = face.F, c = dx + gx, H = 2.72 - sh; frame(k, add(o, [0, sh, 0]), r, n, W, H, [0.12, c - 0.85, c + 0.85, W - 0.12], [H - 0.02], []); k.with({ tint: WOOD }, () => { for (const [a, b] of [[0, c - 0.6], [c + 0.6, W]]) k.beam(add(o, [a, sh + 0.08, 0.07]), add(o, [b, sh + 0.08, 0.07]), 0.19, 0.13, Z, { segs: 2 }); }); }
  { const [o, r, n, W] = face.B, H = 2.7 - sh; frame(k, add(o, [0, sh, 0]), r, n, W, H, [0.12, 1.5, 2.9, 5.7, W - 0.12], [0.08, H - 0.04], [[0.2, 0.45, 0.9, H - 0.1, 0.14], [W - 0.2, 0.45, W - 0.9, H - 0.1, -0.14]]); }
  for (const s of [1, -1]) { const [o0, r, n, W] = s > 0 ? face.R : face.L, o = add(o0, [0, sh, 0]), u = (z) => (s > 0 ? zF - z : z - zB), at = (z, y, d) => add(o, mul(r, u(z)), [0, y - sh, 0], mul(n, d));
    frame(k, o, r, n, W, 2.62 - sh + 0.3, [0.12, u(-0.55), W - 0.12], [0.08, 2.5], []); k.with({ tint: WOOD }, () => { k.beam(at(zF - 0.12, 2.9, 0.04), at(zF - 0.12, hF - 0.1, 0.04), 0.2, 0.13, n, { ends: false }); k.beam(at(-0.55, 3.1, 0.03), at(-0.55, 4.95, 0.03), 0.17, 0.12, n, { segs: 2, ends: false }); k.beam(at(1.35, 4.3, 0.05), at(-1.05, 4.3, 0.05), 0.17, 0.13, n, { segs: 2 }); for (const [a, b, c, d, e] of [[1.95, 1.75, 1.1, 3.0, 0.12], [-1.9, 1.1, -1.0, 3.0, -0.2]]) k.beam(at(a, b, 0.02), at(c, d, 0.02), 0.15, 0.12, n, { bend: e * s, segs: 4, ends: false }); }); }
  roof(k, ry, ey, [zf, zb], rx, sag, [0, 0, 0.76]);
  // the deck, its posts with a brace to each side, and the beam they carry
  k.with({ tint: [1.5, 1.42, 1.3] }, () => { for (const z of range(zF + 0.16, pz + 0.12, 6)) k.beam([-gx, dk - 0.05, z], [gx, dk - 0.05, z], 0.235, 0.08, Y, { back: true, segs: 2 }); }); k.with({ tint: WOOD }, () => k.beam([-gx, dk - 0.16, pz + 0.12], [gx, dk - 0.16, pz + 0.12], 0.16, 0.12, Z, { back: true, segs: 2 }));
  k.with({ tint: WOOD }, () => { k.beam([-rx + 0.15, 2.45, pz], [rx - 0.15, 2.45, pz], 0.17, 0.18, Z, { back: true, segs: 3 }); for (const x of PX) { k.beam([x, dk - 0.1, pz], [x, 2.4, pz], 0.19, 0.19, Z, { back: true, segs: 3, bend: k.u(-0.03, 0.03) }); for (const s of [-1, 1]) k.beam([x, 1.92, pz], [x + s * 0.48, 2.4, pz], 0.1, 0.11, Z, { back: true, ends: false, bend: -0.09 * s, segs: 3 }); } for (const x of [PX[0], PX[4]]) k.beam([x, 2.45, zF], [x, 2.45, pz], 0.14, 0.15, X, { back: true }); });
  for (const x of PX) k.stone([x, 0.06, pz + 0.02], [0.42, 0.36, 0.42]); k.stone([dx + 0.1, 0.1, pz + 0.42], [1.7, 0.2, 0.55]);
  archDoor(k, [dx, dk, zF + 0.09], 0.98, 1.4, 1.98); k.window([-2.52, 1.66, zF], X, Z, 0.8, 0.9, { shut: true, box: true }); k.window([1.3, 1.66, zF], X, Z, 0.8, 0.9, { shut: true, box: true }); k.window([2.8, 1.66, zF], X, Z, 0.58, 0.9, { box: true });
  k.window([gx, 1.62, 0.45], NZ, X, 0.78, 0.86, { shut: true }); k.window([gx, 3.72, 0.1], NZ, X, 0.5, 0.6, { shut: true }); k.window([-1.2, 1.6, zB], NX, NZ, 0.7, 0.7, { shut: true }); lath(k, [0.95, 1.45, zB], NX, NZ, 0.75, 0.7); lath(k, [gx, 1.9, -1.25], NZ, X, 0.72, 0.5);
  k.woodpile([-2.5, dk, zF + 0.34], X, Z, 1.0, 5, 0.45); k.with({ tint: WOOD }, () => { k.box([2.5, dk + 0.44, zF + 0.4], [1.15, 0.07, 0.36]); k.box([2.5, dk + 0.78, zF + 0.2], [1.15, 0.2, 0.05]); for (const s of [-1, 1]) k.box([2.5 + s * 0.45, dk + 0.22, zF + 0.4], [0.08, 0.4, 0.3]); });
  chimney(k, -gx - 0.33, 0.3, -0.6, 1.95, 7.0, 0.95, 1.6, 0.78, 0.9); k.lantern([dx + 0.74, 2.42, zF + 0.1], Z); k.ivy([gx, 0.1, zF], NZ, X, 1.4, 2.7, 110); k.ivy([gx - 0.6, 0.1, zF], X, Z, 0.6, 2.2, 30);
  for (const [c, q] of [[[3.55, 0.1, pz + 0.5], 0.3], [[-3.3, 0.1, pz + 0.48], 0.32], [[gx + 0.35, 0.1, -1.2], 0.36], [[-1.6, 0.1, zB - 0.35], 0.32]]) k.shrub(c, q); for (const v of k.v) v.p = [v.p[0], v.p[1], v.p[2] - 0.3]; return k;
}
export function houseTower(seed) { // Unreal's third desert house: a wind tower that catches the breeze, a palm-leaf terrace, a stair up the side
  const k = new Kit(seed), gx = 2.98, gz = 2.2, h = 3.35, lean = 0.12, tx = gx - lean, tz = gz - lean, dx = 0.68, tc = [-1.68, -0.92], hx = 1.17, hz = 1.12, y2 = 6.75, wash = LIMEWASH;
  clay(k, gx, gz, -0.5, h, lean, wash); clay(k, gx + 0.035, gz + 0.035, -0.5, 0.42, 0.02, mul(CLAY, 0.95)); rim(k, tx + 0.05, tz + 0.05, h, 0.5, 0.26, wash); k.with({ tint: mul(CLAY, 0.95) }, () => k.poly([-tx, h + 0.08, tz], X, NZ, [[0, 0], [2 * tx, 0], [2 * tx, 2 * tz], [0, 2 * tz]], 'plaster', 0, 0, 2.4));
  const horn = (x, z, y, s) => { k.with({ tint: wash }, () => k.tube([x, y, z], [x, y + 0.3 * s, z], 0.24 * s, 0.13 * s, 8, 'plaster')); k.blob([x, y + 0.3 * s, z], 0.135 * s, wash, 0.9, 8, 4, 0.02); }; for (const a of [-1, 1]) for (const b of [-1, 1]) horn(a * (tx - 0.1), b * (tz - 0.1), h + 0.45, 1);
  // the tower: three tall vents and two rows of beam ends on every side
  clay(k, hx, hz, h, y2, 0.05, wash, { x: tc[0], z: tc[1], corner: 0.18 }); rim(k, hx - 0.03, hz - 0.03, y2, 0.24, 0.2, wash, { x: tc[0], z: tc[1] }); k.with({ tint: mul(CLAY, 0.8) }, () => k.poly([tc[0] - hx + 0.1, y2 + 0.04, tc[1] + hz - 0.1], X, NZ, [[0, 0], [2 * hx - 0.2, 0], [2 * hx - 0.2, 2 * hz - 0.2], [0, 2 * hz - 0.2]], 'plaster', 0, 0, 2.4)); for (const a of [-1, 1]) for (const b of [-1, 1]) horn(tc[0] + a * (hx - 0.14), tc[1] + b * (hz - 0.14), y2 + 0.2, 0.9);
  for (const [n, q, d, w] of [[Z, X, hz, hx], [NZ, NX, hz, hx], [X, NZ, hx, hz], [NX, Z, hx, hz]]) {
    const at = (a, y, o) => add([tc[0], y, tc[1]], mul(q, a), mul(n, d - 0.05 + o)), yaw = Math.atan2(n[0], n[2]), arc = range(0, Math.PI, 6);
    for (const a of [-0.61, 0, 0.61]) { const v = 0.165; k.with({ tint: [0.3, 0.21, 0.14] }, () => { k.face([at(a - v, 5.28, 0.025), at(a + v, 5.28, 0.025), at(a + v, 6.05, 0.025), at(a - v, 6.05, 0.025)], k.rect('plaster', 0.1, 0.1, 0.3, 0.6)); for (let i = 0; i < 5; i++) k.face([at(a, 6.05, 0.025), at(a + Math.cos(arc[i]) * v, 6.05 + Math.sin(arc[i]) * 0.2, 0.025), at(a + Math.cos(arc[i + 1]) * v, 6.05 + Math.sin(arc[i + 1]) * 0.2, 0.025)], k.rect('plaster', 0.1, 0.1, 0.3, 0.3).slice(0, 3)); }); }
    k.with({ tint: mul(wash, 1.02) }, () => { for (const a of [-0.915, -0.305, 0.305, 0.915]) k.box(at(a, 5.72, 0.05), [0.2, 1.1, 0.13], 'plaster', yaw); k.box(at(0, 5.2, 0.06), [2.03, 0.14, 0.17], 'plaster', yaw); k.box(at(0, 6.33, 0.05), [2.03, 0.13, 0.13], 'plaster', yaw); });
    k.with({ tint: WOOD }, () => { for (const y of [4.97, 6.52]) for (const a of [-0.8, 0, 0.8]) k.tube(at(a * (w / 1.17), y, -0.05), at(a * (w / 1.17), y + 0.01, 0.42), 0.075, 0.07, 7, 'beam1', { cap: 'end' }); });
  }
  slit(k, [tc[0], 4.22, tc[1] + hz], X, Z, 0.55, 0.8);
  // the terrace under palm leaves
  k.with({ tint: WOOD }, () => { for (const x of [0.4, 2.55]) { for (const z of [1.65, -1.35]) k.beam([x, h, z], [x, 4.78, z], 0.1, 0.1, Z, { back: true, segs: 2 }); k.beam([x, 4.8, 1.9], [x, 4.8, -1.6], 0.09, 0.09, Y, { back: true, segs: 2 }); } for (const z of [1.5, 0.15, -1.2]) k.beam([0.1, 4.88, z], [2.85, 4.88, z], 0.07, 0.07, Y, { back: true }); });
  for (let i = 0; i < 58; i++) { const x = k.u(0.05, 2.9), z = k.u(-1.65, 1.95), a = k.u(-0.5, 0.5), l = k.u(0.5, 0.85), w = k.u(0.1, 0.17), y = 4.95 + k.u(0, 0.09), d = [Math.cos(a) * l, k.u(-0.06, 0.06), Math.sin(a) * l], s = [-Math.sin(a) * w, 0, Math.cos(a) * w], P = [sub([x, y, z], d), add([x, y, z], s), add([x, y, z], d), sub([x, y, z], s)], t = mul(lin(k.pick([0xb8ac62, 0xc9b56e, 0x92a04e]), 3.2), k.u(0.8, 1.15)); k.face([...P].reverse(), k.rect('straw'), t); k.face(P, k.rect('straw'), mul(t, 0.75)); }
  k.with({ mark: ROOF, tint: [0.9, 0.9, 0.9] }, () => k.box([1.6, h + 0.2, -0.4], [1.5, 0.16, 0.85], 'white')); pot(k, [2.45, h + 0.1, 0.9], 0.26); pot(k, [0.35, h + 0.1, 1.55], 0.2, 0xd0a068);
  // the front: beam ends, windows with painted shutters, a door under a cloth, sloping buttresses
  k.with({ tint: WOOD }, () => { for (const x of range(-2.6, 2.6, 7)) for (const s of [1, -1]) k.tube([x, 3.0, s * (tz - 0.05)], [x, 3.01, s * (tz + 0.45)], 0.085, 0.08, 7, 'beam1', { cap: 'end' }); });
  arch(k, [dx, 0.32, gz - 0.06], 1.02, 1.8); awning(k, dx - 0.98, dx + 0.98, 3.28, gz - 0.12, 1.1, 0.34); k.lantern([dx + 1.0, 2.55, gz - 0.02], Z);
  const shut = (x, y, z, n, w, hh) => k.with({ mark: SHUT }, () => { for (const s of [-1, 1]) k.box(n[2] ? [x + s * (w / 2 + 0.26), y, z + n[2] * 0.06] : [x + n[0] * 0.06, y, z + s * (w / 2 + 0.26)], n[2] ? [0.3, hh, 0.05] : [0.05, hh, 0.3], 'shutter'); });
  slit(k, [-1.5, 1.68, gz - 0.08], X, Z, 0.7, 0.9); shut(-1.5, 1.68, gz - 0.06, Z, 0.7, 0.9); slit(k, [2.2, 1.68, gz - 0.08], X, Z, 0.62, 0.9); slit(k, [-0.5, 1.7, -gz + 0.08], NX, NZ, 0.6, 0.8); shut(-0.5, 1.7, -gz + 0.06, NZ, 0.6, 0.8); slit(k, [-gx + 0.08, 1.7, 0.3], Z, NX, 0.55, 0.8);
  for (const s of [-1, 1]) { k.with({ tint: mul(wash, 0.98) }, () => { k.box([s * 2.93, 0.86, gz + 0.22], [0.62, 2.7, 0.66], 'plaster', 0, 'xXYzZ', 0.9); k.box([s * 2.88, 2.5, gz + 0.06], [0.46, 0.95, 0.42], 'plaster', 0, 'xXYzZ', 0.82); }); }
  k.with({ tint: mul(wash, 0.97) }, () => { for (let i = 0; i < 11; i++) k.box([gx + 0.42, ((i + 1) * 0.31) / 2 - 0.1, 1.72 - i * 0.355], [0.84, (i + 1) * 0.31 + 0.2, 0.365], 'plaster', 0, 'xXYzZ'); });
  pot(k, [1.95, 0.02, gz + 0.62], 0.34, 0xd0a068); pot(k, [1.5, 0.02, gz + 0.78], 0.21); pot(k, [-2.2, 0.02, gz + 0.45], 0.24); return k;
}
export const COTTAGES = { clayTower: () => houseTower(3), porch: () => housePorch(5), dormer: () => houseDormer(4), dormerSnow: () => houseDormer(10, 'snow'), dormerMarsh: () => houseDormer(13, 'marsh') };
// what stands in the hero's way besides the two circles every house has: [x, z, radius] in the house's own space
export const COTTAGE_BLOCKS = { clayTower: [[-2.95, 2.4, 0.42], [2.95, 2.4, 0.42], [-2.5, -1.75, 0.5], [3.4, -1.75, 0.5], [3.4, -0.8, 0.5], [3.4, 0.15, 0.5], [3.4, 1.1, 0.5], [3.4, 1.5, 0.45], [-0.24, 3.15, 0.17], [1.6, 3.15, 0.17]], porch: [[-3.05, 1.4, 0.6], [3.05, 1.4, 0.6], [-3.05, -1.75, 0.6], [3.05, -1.75, 0.6], [0, 1, 0.92], [0, -1.4, 0.92], [-3.95, 0.38, 0.52], [-3.95, -0.38, 0.52], ...[-3.44, -1.71, 0.38, 1.75, 3.41].map((x) => [x, 3.1, 0.17])], dormer: [[-3.15, 2, 0.65], [3.15, 2, 0.65], [-3.15, -2, 0.65], [3.15, -2, 0.65], [0, 1.65, 0.95], [0, -1.65, 0.95], [-4, 0.38, 0.52], [-4, -0.38, 0.52], [-0.8, 3.24, 0.17], [1.54, 3.24, 0.17]], ...Object.fromEntries([['dormerSnow', 1.12, 3.05, 3.95], ['dormerMarsh', 0.35, 2.95, 3.85]].map(([n, dx, x, c]) => [n, [[-x, 2, 0.65], [x, 2, 0.65], [-x, -2, 0.65], [x, -2, 0.65], [0, 1.65, 0.95], [0, -1.65, 0.95], [-c, 0.38, 0.52], [-c, -0.38, 0.52], [dx - 1.17, 3.24, 0.17], [dx + 1.17, 3.24, 0.17]]])) };
