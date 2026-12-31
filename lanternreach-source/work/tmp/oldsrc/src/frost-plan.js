// The shape of Frostwatch: floors, walls and gates, without a single picture. Used by world.js for walking and by the builder for drawing.
// The city lies in a hollow under one great roof of rock: a round market at the bottom, a ring street above it, four gates.
// Places are given as [angle in degrees, distance] from the middle; 0 is east, 90 is south.
const D2R = Math.PI / 180;
export const CITY = {
  T: 7.4, M: 0.6, // height of the ring street and of the market
  RS: 29.4, RM: 34, RW: 55.6, RO: 73.5, // stairs start, market wall, rock wall, outside of the rock
  gates: [{ a: 95, w: 5.4, h: 9.4, main: true }, { a: 217, w: 3.5, h: 6.6 }, { a: 290, w: 3.5, h: 6.6 }, { a: 333, w: 3.5, h: 6.6 }],
  stairs: [[107, 133], [83, 57], [277, 251], [346, 372]], // [top, bottom]
  hall: { a: 311.5, w: 6.6, end: 69 },
  // houses round the ring street: [angle, width, front distance, design, colours]
  houses: [[115, 9.4, 48.6, 'step', 0], [128.5, 9, 48.9, 'timber', 1], [142, 10, 48.4, 'bay', 2], [155.5, 8.6, 49, 'step', 3], [168.5, 9.4, 48.6, 'timber', 0], [182, 9.4, 48.6, 'bay', 1], [195.5, 9, 48.8, 'step', 2],
    [231.5, 7.6, 49.2, 'timber', 3], [265, 13, 47.6, 'inn', 0], [279.5, 6.4, 49.4, 'tower', 1],
    [348, 9.4, 48.6, 'bay', 3], [1.5, 9, 48.9, 'timber', 2], [15, 9.4, 48.6, 'step', 1], [28.5, 9.4, 48.6, 'bay', 0], [42, 8.6, 49, 'timber', 3], [55.5, 9.4, 48.6, 'step', 2], [69.5, 9.6, 48.6, 'timber', 1]],
  falls: [248, 53.2], heart: [204, 23.2, 3.3], // the lantern of ice
  forge: { a: 95, r: 7.6, island: 11.6, moat: 15, bridge: 1.9 }, // the great forge in the middle: first furnace mouth, wall, end of the islands, edge of the lava, half a bridge
  stalls: [[338, 20.5, 0], [324, 20, 1], [310, 20.5, 2], [30, 20.5, 1], [44, 20, 0], [58, 20.5, 3], [18, 25.6, 2], [122, 19.5, 3], [138, 20, 1], [153, 20.5, 0], [262, 19.5, 2], [277, 20, 3]],
  smithy: [180, 25.6],
};
const C = CITY, deg = (x, z) => { const a = Math.atan2(z, x) / D2R; return a < 0 ? a + 360 : a; }, turn = (a, b) => ((a - b + 540) % 360) - 180; // how far a is past b
export const at = (a, r) => [Math.cos(a * D2R) * r, Math.sin(a * D2R) * r];
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const along = (g, x, z) => { const c = Math.cos(g.a * D2R), s = Math.sin(g.a * D2R); return [x * c + z * s, z * c - x * s]; }; // distance out through a gate, and to its side
export function setGround(f) { C.gates.forEach((g, i) => { const [x, z] = at(g.a, C.RO + 0.5); g.g = f(x, z, i); }); }
const stairAt = (a) => { for (const [t, b] of C.stairs) { const s = Math.sign(b - t), u = turn(a, t) * s, n = Math.abs(b - t); if (u >= -6 && u <= n) return [u, n]; } return null; };

// height of the floor at a place measured from the middle, or null where there is none
export function floor(x, z) {
  const d = Math.hypot(x, z); if (d > C.RO + 1) return null; if (d < C.RS) return C.M;
  if (d < C.RM) { const s = stairAt(deg(x, z)); return !s ? C.M : s[0] <= 0 ? C.T : C.T + (C.M - C.T) * (s[0] / s[1]); }
  if (d < C.RW + 1) return C.T;
  for (const g of C.gates) { const [l, o] = along(g, x, z); if (l > 0 && Math.abs(o) < g.w + 1) return C.T + ((g.g ?? C.T) - C.T) * ease((l - 57) / (C.RO - 57)); }
  { const [l, o] = along(C.hall, x, z); if (l > 0 && l < C.hall.end + 1 && Math.abs(o) < C.hall.w + 1) return C.T; } return null;
}
// the high seat at the end of the hall: where its wall stands (metres from the middle of the city), how deep the niche is, how far the steps come out and half their width
export const SEAT = { wall: 67.65, deep: 0.38, front: 2.4, half: 2.9 };
// round things in the way: [x, z, radius, height]
export const SOLID = []; { const put = (a, r, q, h) => { const [x, z] = at(a, r); SOLID.push([x, z, q, h]); }; put(...C.heart, 7); for (const [a, r] of C.stalls) put(a, r, 1.55, 3); put(C.smithy[0] - 9, C.smithy[1] - 0.6, 1.5, 3); put(C.smithy[0] + 8, C.smithy[1] - 0.6, 1.2, 2); put(2, 25, 0.55, 3); }
// the towers of the gates and the two stone wardens before the main one (frost-gate.js), from outside
for (const g of C.gates) for (const q of [-1, 1]) { const u = g.main ? 1 : 0.68, c = Math.cos(g.a * D2R), s = Math.sin(g.a * D2R), put = (side, z, r) => SOLID.push([c * (C.RO + 0.4 + z) + s * side * q, s * (C.RO + 0.4 + z) - c * side * q, r, 6]); if (g.main) put(g.w + 3.1, C.RW - 2.25 - C.RO - 0.4, 1.5); put(g.w + 3.5 * u, 1.9 - 0.9 * u, 1.9 * u); if (g.main) put(g.w + 4.25, 5.45, 2.1); }
const FRONT = C.houses.map(([a, w, r]) => [a, w / 2 + 0.15, r - 0.1]); FRONT.push([C.falls[0], 5.4, C.falls[1] - 2.6]);

// the forge: a walker may cross the four bridges and stand on the islands before the furnaces
function atForge(x, z, r) {
  const F = C.forge, d = Math.hypot(x, z), e = F.moat + 0.75 + r; if (d >= e) return null;
  for (let k = 0; k < 4; k++) { const a = F.a + 90 * k, [l, o] = along({ a }, x, z), w = 3.25 - r, b = F.bridge - 0.2 - r; if (l < 4 || Math.abs(o) > (l < F.island ? 4.4 : F.bridge + 0.4)) continue;
    let q = Math.max(F.r + 1.35 + r, l), p = q < F.island - 0.25 - r ? Math.max(-w, Math.min(w, o)) : Math.max(-b, Math.min(b, o)); if (p !== o && q >= F.island - 0.25 - r && q < F.island + 0.3 && Math.abs(o) <= w) { q = F.island - 0.25 - r; p = o; }
    { const dx = p - 1.7, dz = q - F.r - 2.5, m = 0.6 + r, h = Math.hypot(dx, dz); if (h < m && h > 1e-6) { p = 1.7 + (dx * m) / h; q = F.r + 2.5 + (dz * m) / h; } }
    const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [q * c - p * s, q * s + p * c]; }
  return d < 0.01 ? [e, 0] : [(x * e) / d, (z * e) / d];
}
export function collide(x, z, r) { // keeps a walker of radius r out of walls, stalls and houses
  if (x * x + z * z < 400) { const f = atForge(x, z, r); if (f) return f; }
  for (const [sx, sz, q] of SOLID) { const dx = x - sx, dz = z - sz, m = q + r, d2 = dx * dx + dz * dz; if (d2 < m * m && d2 > 1e-6) { const k = m / Math.sqrt(d2); x = sx + dx * k; z = sz + dz * k; } }
  let d = Math.hypot(x, z); if (d < C.RS - 1.2 || d > C.RO + 1.5) return [x, z]; let a = deg(x, z); const out = (n) => { const k = n / d; x *= k; z *= k; d = n; };
  if (d < C.RM + 2) {
    const s = stairAt(a), open = s && s[0] < 0.2 && s[0] > -5.6;
    if (!open && d > C.RM - 0.15 - r && d < C.RM + 0.75 + r) out(d < C.RM + 0.3 ? C.RM - 0.15 - r : C.RM + 0.75 + r); // the wall under the street and its railing
    if (d > C.RS - 1.2 && d < C.RM + 0.8) for (const [t, b] of C.stairs) { const g = Math.sign(b - t), u = turn(a, t) * g, n = Math.abs(b - t), m = d * D2R; if (u < -8 || u > n) continue;
      if (Math.abs(d - C.RS) < 0.3 + r && u < n - 2.2 && u > -6.4) out(d < C.RS ? C.RS - 0.3 - r : C.RS + 0.3 + r); // side wall of the stairs
      const e = (u + 6) * m; if (d > C.RS && Math.abs(e) < 0.3 + r) { const v = t + g * (-6 + ((e < 0 ? -0.3 - r : 0.3 + r) / m)); [x, z] = at(v, d); a = deg(x, z); } }
    return [x, z];
  }
  if (d > C.RW - r) { // the rock, with its gates and the great hall
    for (const g of C.gates) { const [l, o] = along(g, x, z); if (l > 0 && Math.abs(o) < g.w + 0.4) { const m = g.w - 0.35 - r, p = Math.max(-m, Math.min(m, o)); return p === o ? [x, z] : [x + (o - p) * Math.sin(g.a * D2R), z - (o - p) * Math.cos(g.a * D2R)]; } }
    { const g = C.hall, [l, o] = along(g, x, z); if (l > 0 && l < g.end + 2 && Math.abs(o) < g.w + 0.4) { const w = l < C.RW + 1.6 ? 3.9 : g.w - 0.5; let p = Math.max(-w + r, Math.min(w - r, o)), c = Math.cos(g.a * D2R), s = Math.sin(g.a * D2R); let q = Math.min(l, SEAT.wall - 0.2 - r); { const f = q - (SEAT.wall - SEAT.front - r), e = SEAT.half + r - Math.abs(p); if (f > 0 && e > 0) { if (f <= e) q -= f; else p += Math.sign(p) * e; } } return [q * c - p * s, q * s + p * c]; } }
    out(d < 64.5 ? C.RW - r : C.RO + 1.5); return [x, z];
  }
  for (const [ha, hw, hr] of FRONT) { const t = turn(a, ha), o = t * D2R * d; if (Math.abs(o) < hw + r && d > hr - r) { const side = hw + r - Math.abs(o), front = d - hr + r; if (front <= side || side > 1) out(hr - r); else [x, z] = at(ha + (Math.sign(o) * (hw + r)) / d / D2R, d); break; } }
  return [x, z];
}
// how far out the forge reaches at a height above the market
const forgeReach = (y) => (y < 10.4 ? 9.3 : y < 12.4 ? 9.6 : y < 19 ? 7 : y < 21.6 ? 7.5 : y < 29 ? 7 : 0);
export const roofAt = (d) => C.T + 12 + 20 * Math.sqrt(Math.max(0, 1 - (d / 58) ** 2)); // about how high the rock hangs
const free = (x, y, z) => { // is this a place a camera can be?
  const d = Math.hypot(x, z), a = deg(x, z); if (d < 28 && y < C.M + 7) for (const [sx, sz, q, h] of SOLID) if (h > 1 && y < C.M + h + 0.4 && (x - sx) ** 2 + (z - sz) ** 2 < (q + 0.5) ** 2) return false; if (d < 9.8 && d < forgeReach(y - C.M) + 0.3) return false;
  if (d > C.RM - 0.5 && d < C.RM + 0.9 && y < C.T + 1.3 && !(stairAt(a) && stairAt(a)[0] < 0.4)) return false; if (d > C.RM && d < C.RW && y < C.T + 0.4) return false; if (d > C.RS - 0.4 && d < C.RM && y < floor(x, z) + 0.4) return false;
  if (d < C.RW - 0.4) { if (y > roofAt(d) - 1.5) return false; if (d > 46) for (const [ha, hw, hr] of FRONT) if (d > hr - 0.3 && Math.abs(turn(a, ha) * D2R * d) < hw + 0.3 && y < C.T + 11) return false; return true; }
  for (const g of C.gates) { const [l, o] = along(g, x, z); if (l > 0 && l < C.RO + 0.6 && Math.abs(o) < g.w - 0.3) return y < floor(x, z) + g.h - 0.7 - (o / g.w) ** 2 * 2; }
  { const g = C.hall, [l, o] = along(g, x, z); if (l > 0 && l < SEAT.wall - 0.3 && Math.abs(o) < g.w - 0.4) return y < C.T + 7.5 && !(l > SEAT.wall - 1.6 && Math.abs(o) < 1.5 && y < C.T + 6); }
  return d > C.RO + 0.5 + Math.max(0, 0) || y > C.T + 16 + (C.RO - d) * 1.6;
};
// how much of the way from the hero's head to the camera is clear, 0 to 1
export function reach(x, y, z, cx, cy, cz) { const n = 14; for (let i = 1; i <= n; i++) { const t = i / n; if (!free(x + (cx - x) * t, y + (cy - y) * t, z + (cz - z) * t)) return Math.max(0.12, (i - 1) / n); } return 1; }
// 0 out in the open, 1 inside the city; rises as you walk in through a gate
export function depth(x, z) { const d = Math.hypot(x, z); if (d > C.RO) return 0; if (d < C.RW) return 1; for (const g of C.gates) { const [l, o] = along(g, x, z); if (l > 0 && Math.abs(o) < g.w + 1) return ease((C.RO - l) / 12); } return 1; }
