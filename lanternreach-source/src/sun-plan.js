// The shape of Sunspan: two halves on the cliffs over the Sunward Pass, two bridges between them, a stair up from either end of the pass.
// No picture in here. Used for walking, for the camera and by the builder. x is east, z is south, measured from the middle of the big bridge.
export const SUN = {
  T: 30, G: 4.8, // height of the streets and of the pass below
  X0: 40, X1: 98, Z: 46, // each half runs from X0 to X1 and Z to either side
  main: 6, thin: [-34, 2], // half the width of the big bridge; where the thin one is, and half its width
  piers: [13.5, 2.4], // the big bridge stands on two of these
  ramp: { w: 3.5, top: 10, end: 70 },
  court: [31, 15],
  hall: [-87, 0, 9.4, 7.7, 1.7], // the Lantern House: middle, outside, inside, half a door
  dial: [-63.5, 0, 2.3],
  inn: { x0: -78, x1: -49, z0: -46, z1: -17, gate: 2, yard: [-71, -56, -39, -21], well: [-63.5, -30, 2.5] },
  bazaar: { x0: 49, x1: 93, w: 9, nave: 3.7, door: [69, 73], h: 8.8 },
  pool: [63, 24, 5.2, 2.1],
  // houses: [x0, x1, z0, z1, which way the front looks (degrees, 0 south, 90 east), floors, kind, colours]
  houses: [[-98, -88, -46, -36, 90, 2, 'lattice', 0], [-98, -88, -36, -25, 90, 3, 'loggia', 1], [-98, -88, -25, -14, 90, 2, 'shop', 2],
    [-98, -87, 24, 34, 180, 2, 'loggia', 3], [-87, -77, 24, 34, 180, 3, 'lattice', 2], [-73, -62, 24, 34, 180, 2, 'shop', 1], [-62, -51, 24, 34, 180, 3, 'loggia', 0],
    [51, 62, -26, -15, 0, 2, 'shop', 1], [62, 72, -26, -15, 0, 3, 'lattice', 3], [76, 87, -26, -15, 0, 2, 'loggia', 0], [87, 98, -26, -15, 0, 3, 'shop', 2],
    [49, 61, -46, -35, 0, 2, 'loggia', 2], [61, 72, -46, -35, 0, 2, 'lattice', 0], [72, 84, -46, -35, 0, 3, 'shop', 1], [84, 98, -46, -35, 0, 2, 'loggia', 3],
    [87, 98, 12, 23, -90, 2, 'lattice', 1], [87, 98, 23, 34, -90, 3, 'loggia', 2], [87, 98, 34, 46, -90, 2, 'shop', 0]],
  trees: [[-46.6, 14], [-46.6, 22], [-46.6, 30], [-46.6, -12.5], [-46.6, -21], [-46.6, -42], [46.6, 13], [46.6, 21], [46.6, 29], [46.6, -12.5], [46.6, -20], [46.6, -42], [-53, 13], [-74, 13], [-53, -13], [-74, -13], [55, 18.5], [71, 18.5], [55, 29.5], [71, 29.5], [-92, 40], [-82, 40], [-66, 40], [-56, 40], [80, 40], [-68, -36.4], [-59, -23.6]],
  posts: [[-41.6, 18], [-41.6, 34], [-41.6, -20], [-41.6, -40], [41.6, 18], [41.6, 34], [41.6, -20], [41.6, -40], [-57, 16], [-70, 16], [-57, -16], [-70, -16], [-79, -30], [-85, 21], [-60, 19], [58, -30.5], [80, -30.5], [81, 14], [81, 32], [60, 43.5], [74, 43.5]],
  stalls: [[-51.5, 8.5, -90, 0], [-51.5, -8.5, -90, 1], [-81.5, -38, 90, 2], [-81.5, -20, 90, 3], [52.5, -29, 180, 1], [66, -30.5, 180, 2], [90.5, -30.5, 180, 0], [79.5, 24, -90, 3], [60, 13.2, 0, 2], [76, 13.2, 0, 0]], // in the streets above: [x, z, facing, colour]
  low: [[24, -11, -90, 1], [24, -4.4, -90, 0], [24, 11.5, -90, 2], [-23, -12, 90, 3], [-6.5, -13.2, 0, 0], [7.5, 13.2, 180, 1]], // on the court under the bridge
  fountain: [21.5, 3.4, 2.2], camels: [[-22.5, -2.2, 100, 0], [-24.8, 2.4, 70, 1], [-20.4, 4.4, 150, 1], [27.6, 5.2, 200, 1]], wagon: [[-26.4, 11.6, 30, 0], [5.5, -12.6, 80, 2]], rest: [-27.8, -4.6],
  kiln: [66, 41, 1.9],
};
const S = SUN, ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// the south stair climbs along the west side of the pass, the north stair along the east; both are worked out as the south one
export const rampX = () => -36.5;
export function rampY(z) { const t = z - S.ramp.top, f = 18, l = 3; if (t <= 0) return S.T; const k = Math.min(2, Math.floor(t / (f + l))), u = Math.min(1, (t - k * (f + l)) / f); return S.T - ((S.T - S.G) * (k + u)) / 3; }
const onRamp = (x, z, m = 3.35) => { for (const n of [0, 1]) { const a = n ? -x : x, b = n ? -z : z; if (b > S.ramp.top - 0.01 && b < S.ramp.end + 0.4 && Math.abs(a - rampX(b, n)) < m) return n + 1; } return 0; };
const over = (x, z) => Math.abs(x) < S.X0 && (Math.abs(z) <= S.main + 0.4 || Math.abs(z - S.thin[0]) < S.thin[1] + 0.4); // here one can walk above and below
const landing = (x, z) => { const s = x < 0 ? 1 : -1; return x * s > -S.X0 - 0.1 && x * s < -32.6 && z * s > S.main - 0.1 && z * s <= S.ramp.top; };
let ground = () => S.G; export const setGround = (f) => { ground = f; };
const court = (x, z) => ease((S.court[0] + 3 - Math.abs(x)) / 3) * ease((S.court[1] + 3 - Math.abs(z)) / 3);
// the height of the floor; up: whoever asks came from above
export function floor(x, z, up) {
  const a = Math.abs(x); if (a >= S.X0 - 0.05) { if (a < S.X1 && Math.abs(z) < S.Z) return S.T; } else { if (up && over(x, z)) return S.T; if (landing(x, z)) return S.T; }
  const r = onRamp(x, z, 3.7); if (r) return Math.max(rampY(r === 2 ? -z : z), 0); const c = court(x, z); return c > 0 ? ground(x, z) * (1 - c) + (S.G + 0.05) * c : null;
}
// does this step settle whether you are above or below? null: keep what you were
export function level(x, z) { if (over(x, z) && !landing(x, z)) return null; const f = floor(x, z, false); return f !== null && f > 24; } // the stair counts as below until it has passed under the thin bridge

// what stands in the way above: boxes [x0, x1, z0, z1, height] and rounds [x, z, radius, height]
export const BOX = [], ROUND = [];
{ for (const [a, b, c, d, , n] of S.houses) BOX.push([a, b, c, d, 3.9 + (n - 1) * 3.5 + 1]); const I = S.inn, [y0, y1, w0, w1] = I.yard, m = (y0 + y1) / 2; BOX.push([I.x0, I.x1, I.z0, w0, 9], [y1, I.x1, w0, I.z1, 9], [I.x0, y0, w0, I.z1, 9], [y0, m - I.gate, w1, I.z1, 9], [m + I.gate, y1, w1, I.z1, 9]);
  const Z = S.bazaar; for (const s of [-1, 1]) for (const [p, q] of [[Z.x0, Z.door[0]], [Z.door[1], Z.x1]]) BOX.push([p, q, s < 0 ? -Z.w : Z.nave, s < 0 ? -Z.nave : Z.w, 7]);
  BOX.push([S.pool[0] - S.pool[2], S.pool[0] + S.pool[2], S.pool[1] - S.pool[3], S.pool[1] + S.pool[3], 0.6]);
  ROUND.push([S.dial[0], S.dial[1], S.dial[2], 14], [...I.well, 1.4], [...S.kiln, 3.4]); for (const [x, z] of S.trees) ROUND.push([x, z, 1, 1]); for (const [x, z] of S.posts) ROUND.push([x, z, 0.3, 1]); for (const [x, z] of S.stalls) ROUND.push([x, z, 1.5, 3]);
  for (const s of [-1, 1]) for (const z of [-3.9, 3.9]) ROUND.push([s * 6.6, z, 0.75, 7]); } // the pillars of the bridge house
export const LOW = [], LOWR = []; for (const s of [-1, 1]) { LOW.push([s * S.piers[0] - S.piers[1], s * S.piers[0] + S.piers[1], -S.main - 0.6, S.main + 0.6]); LOW.push([s * S.piers[0] - 1.5, s * S.piers[0] + 1.5, S.thin[0] - 2, S.thin[0] + 2]); LOW.push([s < 0 ? -S.X1 - 30 : S.X0, s < 0 ? -S.X0 : S.X1 + 30, -S.Z, S.Z]); LOW.push(s < 0 ? [-S.X0, -32.8, -S.main, S.ramp.top] : [32.8, S.X0, -S.ramp.top, S.main]); }
for (const [x, z] of S.low) LOWR.push([x, z, 1.5]); LOWR.push([...S.fountain]); for (const [x, z] of S.camels) LOWR.push([x, z, 1.25]); for (const [x, z] of S.wagon) LOWR.push([x, z, 1.5]);
const box = (p, [a, b, c, d], r) => { const [x, z] = p; if (x <= a - r || x >= b + r || z <= c - r || z >= d + r) return; const l = x - a + r, q = b + r - x, t = z - c + r, u = d + r - z, m = Math.min(l, q, t, u); if (m === l) p[0] = a - r; else if (m === q) p[0] = b + r; else if (m === t) p[1] = c - r; else p[1] = d + r; };
const round = (p, x, z, r) => { const dx = p[0] - x, dz = p[1] - z, d = dx * dx + dz * dz; if (d < r * r && d > 1e-6) { const k = r / Math.sqrt(d); p[0] = x + dx * k; p[1] = z + dz * k; } };
// where a walker may be above: the nearest place on any of these floors
const EDGE = [[-97, -40.65, -45.3, 45.3], [40.65, 97, -45.3, 45.3], [-42, 42, -5.4, 5.4], [-42, 42, S.thin[0] - 1.5, S.thin[0] + 1.5], [-42, -33.6, 3, 11], [33.6, 42, -11, -3]];
export const above = (x, z, up) => up || onRamp(x, z) > 0;
export function walk(x, z, r, up = true) { // someone above, or on a stair
  const p = [x, z], H = S.hall; for (const b of BOX) if (Math.abs(x - b[0]) < 32) box(p, b, r); for (const [a, b, q] of ROUND) round(p, a, b, q + r);
  { const dx = p[0] - H[0], dz = p[1] - H[1], d = Math.hypot(dx, dz); if (d < H[2] + r && d > H[3] - r) { if (dx > 0 && Math.abs(dz) < H[4] + 0.5) p[1] = H[1] + clamp(dz, -H[4] + r, H[4] - r); else { const q = d < (H[2] + H[3]) / 2 ? H[3] - r : H[2] + r; p[0] = H[0] + (dx * q) / d; p[1] = H[1] + (dz * q) / d; } } round(p, H[0], H[1], 1.7 + r); }
  let best = 1e9, bx = p[0], bz = p[1]; const k = r - 0.45, see = (a, b) => { const d = (a - p[0]) ** 2 + (b - p[1]) ** 2; if (d < best) { best = d; bx = a; bz = b; } };
  if (up) for (const e of EDGE) see(clamp(p[0], e[0] + k, e[1] - k), clamp(p[1], e[2] + k, e[3] - k)); for (const n of up && z < -28 ? [0] : [0, 1]) { const s = n ? -1 : 1, b = clamp(p[1] * s, 9, S.ramp.end + 3), c = rampX(b, n), w = b > S.ramp.end - 0.4 ? 30 : 3 - k; see(s * clamp(p[0] * s, c - w, c + w), s * b); }
  return [bx, bz];
}
export function foot(x, z, r) { // someone down in the pass
  const p = [x, z]; for (const b of LOW) box(p, b, r); for (const [a, b, q] of LOWR) round(p, a, b, q + r);
  for (const n of [0, 1]) { const s = n ? -1 : 1, a = p[0] * s, b = p[1] * s; if (b < S.main || b > S.ramp.end + r) continue; const c = rampX(b, n), d = a - c, w = 3.7 + r; if (Math.abs(d) < w) { if (b > S.ramp.end - 1 && Math.abs(d) <= 2.9) continue; if (b > S.ramp.end - 0.6 && Math.abs(d) > 2.9) { p[1] = s * (S.ramp.end + r); continue; } p[0] = s * (c + (n || d > -2 ? w : -w)); } } return p;
}
// is this a place a camera can be?
const deck = (y, x) => y > S.T + 0.4 || y < S.T - 2.2 - ((Math.abs(x) % 27) / 13.5 - 1) ** 2 * 5;
function free(x, y, z) {
  const a = Math.abs(x), b = Math.abs(z);
  if (a > S.X0 - 0.4 && a < S.X1 + 0.6 && b < S.Z + 0.6) { if (y < S.T + 0.4) return false; if (a < S.X0 + 1 && y < S.T + 1.3) return true; const h = y - S.T; for (const q of BOX) if (h < q[4] + 0.5 && x > q[0] - 0.4 && x < q[1] + 0.4 && z > q[2] - 0.4 && z < q[3] + 0.4) return false; for (const q of ROUND) if (q[3] > 2 && h < q[3] && (x - q[0]) ** 2 + (z - q[1]) ** 2 < (q[2] + 0.3) ** 2) return false;
    if (h > 1.4 && h < 4.7) for (const [tx, tz] of S.trees) if ((x - tx) ** 2 + (z - tz) ** 2 < 2.9) return false;
    const Z = S.bazaar; if (x > Z.x0 - 0.5 && x < Z.x1 + 0.5 && b < Z.nave + 0.6) return h < Z.h - 0.9 - (z / Z.nave) ** 2 * 3; if (x > Z.door[0] && x < Z.door[1] && b < Z.w + 0.4) return h < 3.6;
    const I = S.inn; if (z > I.yard[3] - 0.4 && z < I.z1 + 0.4 && x > I.yard[0] && x < I.yard[1]) return h < 3.6; const d = Math.hypot(x - S.hall[0], z - S.hall[1]); if (d < S.hall[2] + 0.4) { if (d < S.hall[3] - 0.4) return h < 9.5 && (d > 2 || h > 6); return x > S.hall[0] && Math.abs(z) < S.hall[4] - 0.3 && h < 3.6; } return true; }
  if (a < S.X0) { if (b < S.main + 0.3 && !deck(y, x)) return false; if (Math.abs(z - S.thin[0]) < S.thin[1] + 0.3 && !deck(y, x)) return false; if (y < S.T - 6) for (const q of LOW) if (x > q[0] - 0.4 && x < q[1] + 0.4 && z > q[2] - 0.4 && z < q[3] + 0.4) return false; if (landing(x, z) && y < S.T + 0.4) return false; const r = onRamp(x, z, 3.8); if (r && y < rampY(r === 2 ? -z : z) + 0.5) return false; if (a < 7.4 && b < 5 && y > S.T + 7) return false; }
  return true;
}
// how much of the way from the hero's head to the camera is clear, 0 to 1
export function reach(x, y, z, cx, cy, cz) { const n = 16; for (let i = 1; i <= n; i++) { const t = i / n; if (!free(x + (cx - x) * t, y + (cy - y) * t, z + (cz - z) * t)) return Math.max(0.12, (i - 1) / n); } return 1; }
// how far the mountain must come down here so that the city can stand on it and look out over the sand
export function press(x, z) { const a = Math.abs(x), m = Math.max(a - S.X1, Math.abs(z) - S.Z); if (a > S.X0 - 2 && m < 7) return S.T - 1.4 + Math.max(0, m - 4) * 1.2; if (z > S.Z && z < 230) return S.T - 3 - (z - S.Z) * 0.11 + Math.max(0, a - 110) * 0.35; if (court(x, z) > 0.02) return S.G - 0.35; return 999; }
export const inside = (x, z) => (Math.abs(z) < S.Z && Math.abs(x) < S.X1 ? 1 : 0);
