// The Wain cart you travel in, and what lies on the market stalls: sacks, open crates, loaves, cheeses, fish, onions, spices.
import { Kit, add, lin, mul, range, sub, unit, X, Y, Z } from './village-kit.js';
import { kitMesh } from './props.js';

const TAU = Math.PI * 2, OLD = [1.3, 1.2, 1.1], PALE = [1.75, 1.55, 1.3], NX = [-1, 0, 0];
export const WHEEL = 0.62; // radius of its wheels
// a sack that sags on its foot, tied at the neck
export const sack = (k, c, r, col = 0xc9b48a) => { const t = lin(col, 1.3); k.blob(add(c, [0, r * 0.6, 0]), r, t, 0.76, 9, 6, 0.07); k.with({ tint: t }, () => k.tube(add(c, [0, r * 1.22, 0]), add(c, [0.03, r * 1.62, 0.02]), r * 0.16, r * 0.32, 7, 'white')); k.with({ tint: [0.5, 0.36, 0.2] }, () => k.tube(add(c, [0, r * 1.25, 0]), add(c, [0, r * 1.33, 0]), r * 0.21, r * 0.21, 7, 'white')); };
// a fruit lying in a crate: only its upper half, 15 triangles
function fruit(k, c, r, col) { const n = 5, t0 = k.u(0, 6), ring = (q, y) => Array.from({ length: n }, (_, i) => add(c, [Math.cos(t0 + (i / n) * TAU) * r * q, r * y, -Math.sin(t0 + (i / n) * TAU) * r * q])), A = ring(1.05, -0.1), B = ring(0.74, 0.62), T = add(c, [0, r * 0.95, 0]), W = k.rect('white', 0.2, 0.2, 0.8, 0.8); k.smooth(); k.with({ tint: col }, () => { for (let i = 0; i < n; i++) { const j = (i + 1) % n; k.face([A[i], A[j], B[j], B[i]], W); k.face([B[i], B[j], T], W.slice(0, 3)); } }); k.g = 0; }
// an open crate of slats, full to the brim: c is the middle of its floor, s = [wide, high, deep]
export function crateOf(k, c, [a, h, b], col, r = 0.07) {
  k.with({ tint: PALE }, () => { for (const e of [-1, 1]) { for (const y of [0.27, 0.77]) { k.box(add(c, [0, h * y, (e * b) / 2]), [a, h * 0.42, 0.03], 'planks'); k.box(add(c, [(e * a) / 2, h * y, 0]), [0.03, h * 0.42, b - 0.03], 'planks'); } for (const f of [-1, 1]) k.box(add(c, [(e * (a - 0.06)) / 2, h * 0.5, (f * (b + 0.045)) / 2]), [0.055, h, 0.02], 'planks'); } });
  k.with({ tint: mul(lin(col, 1), 0.7) }, () => k.box(add(c, [0, h * 0.72, 0]), [a - 0.03, 0.03, b - 0.03], 'white', 0, 'Y')); const nx = Math.max(2, Math.round(a / r / 1.75)), nz = Math.max(2, Math.round(b / r / 1.75));
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) fruit(k, add(c, [((i + 0.5) / nx - 0.5) * (a - r) + k.u(-0.01, 0.01), h * 0.8 + k.u(0, 0.045), ((j + 0.5) / nz - 0.5) * (b - r)]), r, mul(lin(col, 1.6), k.u(0.72, 1.18)));
}
const fish = (k, p, s, col = 0x9fb0b8) => { const t = lin(col, 1.5); k.with({ tint: t }, () => { k.tube(p, add(p, [0, -0.2 * s, 0]), 0.018, 0.048 * s, 6, 'white'); k.tube(add(p, [0, -0.2 * s, 0]), add(p, [0, -0.4 * s, 0]), 0.048 * s, 0.012, 6, 'white'); const w = 0.07 * s, q = [[-w, 0.07 * s, 0], [0, -0.02, 0], [w, 0.07 * s, 0]].map((e) => add(p, e)); k.face(q, k.rect('white').slice(0, 3)); k.face([...q].reverse(), k.rect('white').slice(0, 3)); }); };
// the table's load. land: whose market; v: which of its three stalls; T: height of the table; F: the rail over the front
export function load(k, land, v, T, F, cols) {
  const G = { vale: [0xb8452f, 0x7d9a34, 0xd8a03a, 0xc86a2c], north: [0xa87848, 0xd8c8a8, 0x8a3a34, 0xb88a4a], marsh: [0x6d8a4a, 0xb0a07a, 0x7a5a8a, 0x9a6a3a], desert: [0xd8802a, 0x7a3f2a, 0xd0a83a, 0xa83a2a] }[land];
  const kind = { vale: [0, 2, 1], north: [2, 1, 0], marsh: [2, 1, 0], desert: [0, 1, 2] }[land][v % 3]; // most towns have only two stalls
  if (kind === 0) { // fruit and roots
    for (let i = 0; i < 4; i++) crateOf(k, [-0.99 + i * 0.66, T, 0.47], [0.56, 0.15, 0.5], G[i], [0.07, 0.085, 0.06, 0.075][i]);
  } else if (kind === 1) { // cloth and jars
    for (let i = 0; i < 5; i++) for (const y of i < 4 ? [0, 1] : [0]) k.with({ tint: mul(lin([cols[0], G[2], cols[1], G[0], G[1]][(i + y * 2) % 5], 1.45), k.u(0.85, 1.1)) }, () => k.tube([-1.12 + i * 0.22 + y * 0.11, T + 0.1 + y * 0.18, 0.12], [-1.12 + i * 0.22 + y * 0.11, T + 0.1 + y * 0.18, 0.82], 0.1, 0.1, 8, 'white', { cap: 'end' }));
    for (let i = 0; i < 5; i++) { const x = 0.32 + (i % 3) * 0.36, z = 0.22 + ((i / 3) | 0) * 0.4, h = k.u(0.24, 0.38), c = lin([0xa8583a, 0xc08a5a, 0x4a7a86][i % 3], 1.55); k.with({ tint: c }, () => { k.tube([x, T, z], [x, T + h, z], 0.08, 0.06, 9, 'plaster', { rings: 3, bulge: 0.065 }); k.tube([x, T + h, z], [x, T + h + 0.06, z], 0.055, 0.085, 9, 'plaster', { cap: 'plaster' }); }); }
    for (let i = 0; i < 3; i++) { const x = -0.9 + i * 0.52, c = lin([cols[0], G[2], G[1]][i], 1.4), w = 0.2, q = (a, y) => [x + a * w, F - y, 1.03 + 0.03 * Math.sin(y * 9 + a * 2)]; for (let j = 0; j < 3; j++) k.with({ tint: mul(c, j === 1 ? 1.25 : 0.95) }, () => { const f = [q(-1, 0.14 * (j + 1)), q(1, 0.14 * (j + 1)), q(1, 0.14 * j), q(-1, 0.14 * j)]; k.face(f, k.rect('white')); k.face([...f].reverse(), k.rect('white')); }); }
  } else if (land === 'desert') { // spices in cones, dates
    for (let i = 0; i < 5; i++) { const x = -1.02 + i * 0.4, z = 0.3 + (i % 2) * 0.3, c = lin([0xc8481e, 0xd8a020, 0x7a4a22, 0xa82a1e, 0x8a9a3a][i], 1.6); k.with({ tint: [1.2, 0.9, 0.55] }, () => k.tube([x, T, z], [x, T + 0.1, z], 0.15, 0.18, 10, 'straw')); k.with({ tint: c }, () => k.tube([x, T + 0.09, z], [x, T + 0.33, z], 0.165, 0.008, 10, 'plaster')); } crateOf(k, [1.0, T, 0.47], [0.5, 0.15, 0.5], 0x6a3018, 0.05);
  } else { // loaves and cheeses in the vale, fish in the snow and the fen
    if (land === 'vale') { for (let i = 0; i < 6; i++) k.blob([-1.05 + (i % 3) * 0.27, T + 0.075, 0.28 + ((i / 3) | 0) * 0.34], 0.14, mul(lin(0xb87a3a, 1.55), k.u(0.85, 1.12)), 0.62, 8, 5, 0.05); for (const [x, y, z, r] of [[0.0, 0, 0.45, 0.2], [0.02, 0.13, 0.45, 0.16], [0.5, 0, 0.35, 0.18]]) k.with({ tint: lin(0xe0b04a, 1.5) }, () => k.tube([x, T + y, z], [x, T + y + 0.13, z], r, r, 12, 'plaster', { cap: 'plaster' })); }
    else { k.with({ tint: PALE }, () => k.box([-0.45, T + 0.03, 0.45], [1.3, 0.06, 0.66], 'planks')); for (let i = 0; i < 6; i++) { const x = -0.98 + i * 0.21, t = mul(lin(i % 3 ? 0x9fb0b8 : 0xc08a70, 1.5), k.u(0.8, 1.1)); k.with({ tint: t }, () => { k.tube([x, T + 0.1, 0.72], [x, T + 0.11, 0.45], 0.02, 0.055, 6, 'white'); k.tube([x, T + 0.11, 0.45], [x, T + 0.1, 0.2], 0.055, 0.012, 6, 'white'); }); } }
    crateOf(k, [0.95, T, 0.47], [0.56, 0.15, 0.5], G[1], 0.07);
    for (let i = 0; i < 6; i++) { const x = -1.1 + i * 0.44; if (land !== 'vale') { k.with({ tint: [0.6, 0.45, 0.25] }, () => k.tube([x, F, 1.03], [x, F - 0.08, 1.03], 0.008, 0.008, 4, 'straw')); fish(k, [x, F - 0.08, 1.03], k.u(0.85, 1.1), i % 2 ? 0x9fb0b8 : 0xa89878); } else if (i % 2 === 0) for (let j = 0; j < 6; j++) k.blob([x + (j % 2 ? 0.035 : -0.035), F - 0.1 - j * 0.07, 1.03], 0.05, mul(lin(j % 3 ? 0xb8703a : 0xe0d4b8, 1.5), k.u(0.85, 1.1)), 1, 6, 4, 0.06); }
  }
  // beside it: a crate, sacks, a keg
  crateOf(k, [1.1, 0, 1.3], [0.6, 0.34, 0.46], G[(v + 1) % 4], 0.08); sack(k, [-1.72, 0, 0.1], 0.27); sack(k, [-1.62, 0, -0.42], 0.24, 0xb8a078); k.barrel([-1.78, 0, 0.68], 0.27, 0.68);
}
// the cart itself, forwards is +z: { bed: [solid, glow], wheel: [solid], at: where the four wheels turn }
export function wain() {
  const k = new Kit(531), F = 1.13; k.with({ tint: PALE }, () => { for (const x of range(-0.7, 0.7, 6)) k.beam([x, F, -1.42], [x, F, 1.42], 0.265, 0.07, Y, { back: true });
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) k.beam([s * (0.86 + i * 0.04), F + 0.13 + i * 0.2, -1.46], [s * (0.86 + i * 0.04), F + 0.13 + i * 0.2, 1.46], 0.18, 0.05, [s, 0.15, 0], { back: true }); for (const e of [-1, 1]) for (let i = 0; i < 2; i++) k.beam([-0.88, F + 0.13 + i * 0.2, e * 1.42], [0.88, F + 0.13 + i * 0.2, e * 1.42], 0.18, 0.05, [0, 0, e], { back: true }); });
  k.with({ tint: OLD }, () => {
    for (const s of [-1, 1]) { for (const z of [-1.36, -0.46, 0.46, 1.36]) { k.beam([s * 0.9, F - 0.12, z], [s * 1.0, F + 0.62, z], 0.09, 0.07, [s, 0.15, 0], { back: true }); k.box([s * 0.955, F + 0.14, z], [0.075, 0.035, 0.035], 'iron'); } k.beam([s * 1.0, F + 0.6, -1.5], [s * 1.0, F + 0.6, 1.5], 0.09, 0.06, Y, { back: true, segs: 3 }); k.beam([s * 0.5, F - 0.13, -1.45], [s * 0.5, F - 0.13, 1.45], 0.14, 0.16, X, { back: true }); }
    for (const z of [-0.9, 0.9]) { k.beam([-0.8, WHEEL + 0.17, z], [0.8, WHEEL + 0.17, z], 0.2, 0.18, Z, { back: true }); k.tube([-1.0, WHEEL, z], [1.0, WHEEL, z], 0.05, 0.05, 6, 'iron'); }
    for (const s of [-1, 1]) { const P = [[s * 0.5, 0.94, 1.3], [s * 0.47, 0.98, 1.9], [s * 0.42, 1.05, 2.5], [s * 0.4, 1.02, 3.0]]; for (let i = 0; i < 3; i++) k.tube(P[i], P[i + 1], 0.055 - i * 0.004, 0.051 - i * 0.004, 7, 'beam0'); k.tube(P[3], add(P[3], [0, -0.01, 0.12]), 0.053, 0.05, 7, 'iron', { cap: 'iron' }); }
    k.beam([-0.86, F + 0.5, 0.98], [0.86, F + 0.5, 0.98], 0.44, 0.06, Y, { back: true }); for (const s of [-1, 1]) k.box([s * 0.72, F + 0.25, 0.98], [0.07, 0.46, 0.36], 'planks'); for (const x of [-0.6, 0, 0.6]) k.beam([x, F + 0.45, 0.76], [x, F + 0.95, 0.7], 0.08, 0.05, Z, { back: true }); k.beam([-0.84, F + 0.9, 0.7], [0.84, F + 0.9, 0.7], 0.17, 0.05, Z, { back: true }); });
  for (let i = 0; i < 11; i++) { const x = -0.6 + i * 0.12, c = lin(i % 4 === 2 ? 0xe0a838 : i % 2 ? 0x8a2420 : 0xa8322a, 1.5); k.with({ tint: c }, () => { k.box([x, F + 0.555, 0.99], [0.12, 0.05, 0.46], 'white', 0, 'xXYzZ'); k.box([x, F + 0.42, 1.215], [0.115, 0.24 + (i % 2) * 0.03, 0.02], 'white', 0, 'xXyzZ'); }); }
  { const P = [[-0.93, F + 0.1, 1.3], [-0.95, F + 1.15, 1.28], [-0.9, F + 1.5, 1.34], [-0.74, F + 1.66, 1.48], [-0.56, F + 1.64, 1.6]]; k.with({ tint: OLD }, () => { for (let i = 0; i < 4; i++) k.tube(P[i], P[i + 1], 0.034 - i * 0.003, 0.031 - i * 0.003, 6, 'beam0'); }); k.lantern(sub(P[4], [0.1, 0.0, 0.06]), unit([0.84, 0, 0.54])); }
  sack(k, [-0.5, F + 0.03, -1.05], 0.3); sack(k, [0.08, F + 0.03, -1.12], 0.27, 0xb8a078); sack(k, [-0.24, F + 0.4, -1.12], 0.24, 0xd2bf98); k.barrel([0.58, F + 0.03, -1.08], 0.24, 0.58);
  const bed = kitMesh(k, { shade: (p) => 0.5 + 0.5 * Math.min(1, Math.max(0, (p[1] - 0.5) / 0.7)) });
  const q = new Kit(533), n = 14, at = (a, r, d = 0) => [d, Math.sin(a) * r, Math.cos(a) * r]; q.with({ tint: OLD }, () => { for (let i = 0; i < n; i++) q.beam(at((i / n) * TAU, WHEEL - 0.065), at(((i + 1) / n) * TAU, WHEEL - 0.065), 0.1, 0.09, X, { back: true, ends: false }); });
  q.with({ tint: PALE }, () => { for (let i = 0; i < 10; i++) q.beam(at((i / 10) * TAU, 0.08), at((i / 10) * TAU, WHEEL - 0.1), 0.05, 0.05, X, { back: true, ends: false }); }); q.with({ tint: [0.9, 0.9, 0.95] }, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, r = WHEEL, w = 0.052, i0 = WHEEL - 0.03; q.face([at(a, r, -w), at(a, r, w), at(b, r, w), at(b, r, -w)].reverse(), q.rect('iron')); for (const s of [-1, 1]) { const f = [at(a, i0, s * w), at(a, r, s * w), at(b, r, s * w), at(b, i0, s * w)]; q.face(s < 0 ? f : f.reverse(), q.rect('iron')); } } });
  q.with({ tint: OLD }, () => q.tube([-0.12, 0, 0], [0.12, 0, 0], 0.115, 0.115, 10, 'beam0', { cap: 'end', smooth: false })); for (const s of [-1, 1]) q.tube([s * 0.1, 0, 0], [s * 0.155, 0, 0], 0.075, 0.06, 8, 'iron', { cap: 'iron', smooth: false });
  return { bed, wheel: kitMesh(q, { shade: () => 0.9 }), at: [[-0.98, 0.9], [0.98, 0.9], [-0.98, -0.9], [0.98, -0.9]] };
}
