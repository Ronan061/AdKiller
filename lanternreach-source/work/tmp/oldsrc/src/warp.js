// The south half of the map is laid out at a smaller "design" size and stretched out when the world is built.
// Towns are kept at a walkable size inside the stretch, and towns in the north are widened so their houses have room.
// W turns a design position into a world position, U turns it back, and S gives how much the land is stretched there.
const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
export const Z0 = -86, BAND = 44; // south of Z0 the stretch eases in over BAND design units, so the snow lines up
const NORTH_TOWNS = [{ x: -8, z: -114, a: 1.35, r1: 24, r2: 42 }, { x: 100, z: -150, a: 1.4, r1: 17, r2: 34 }, { x: 4, z: -272, a: 1.35, r1: 19, r2: 36 }];
// south towns, in design units: inside r1 they keep the size they had when the south was 1.75 times stretched
const SOUTH_TOWNS = [{ x: 0, z: 52, r1: 26, r2: 38 }, { x: -6, z: 112, r1: 16, r2: 22 }, { x: 114, z: 40, r1: 12, r2: 20 }, { x: 152, z: 66, r1: 15, r2: 24 }, { x: -112, z: 34, r1: 12, r2: 22 }, { x: 44, z: 152, r1: 11, r2: 18 }];
const TOWN_K = 1.75;
// north: the snow keeps Blackmire where it is (design z -238 and beyond stays put); through the mountain wall the stretch eases in,
// and from the snow's north edge (-176) south it is the full K, so the snow gets the same room as the south
export const ZA = -238, ZB = -176;
export function makeWarp(K, southTowns, north) {
  const z0 = north ? ZA : Z0;
  const sAt = north ? (z => z <= ZA ? 1 : 1 + (K - 1) * sm((z - ZA) / (ZB - ZA))) : (z => z <= Z0 ? 1 : 1 + (K - 1) * sm((z - Z0) / BAND));
  const STEP = 0.25, TAB = new Float64Array(900 / STEP + 1);
  for (let i = 1; i < TAB.length; i++) { const t0 = (i - 1) * STEP, t1 = i * STEP; TAB[i] = TAB[i - 1] + STEP * (sAt(z0 + t0) + sAt(z0 + t1)) / 2; }
  const F = t => { const f = t / STEP, i = Math.min(TAB.length - 2, Math.floor(f)), u = f - i; return TAB[i] + (TAB[i + 1] - TAB[i]) * u; };
  let lastY = NaN, lastT = 0;
  const Finv = y => { if (y === lastY) return lastT; let lo = 0, hi = TAB.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (TAB[m] < y) lo = m; else hi = m; } const u = (y - TAB[lo]) / ((TAB[hi] - TAB[lo]) || 1); lastY = y; return lastT = (lo + u) * STEP; };
  const ws = (x, z) => z <= z0 ? [x, z] : [x * sAt(z), z0 + F(z - z0)];
  const us = (x, z) => { if (z <= z0) return [x, z]; const t = Finv(z - z0); return [x / sAt(z0 + t), z0 + t]; };
  // every town works in the land after the stretch: within r1 the scale is a, between r1 and r2 it eases back
  const towns = [];
  for (const t of NORTH_TOWNS) { const k = north ? sAt(t.z) : 1, [x, z] = ws(t.x, t.z); towns.push({ x, z, a: t.a / k, r1: t.r1 * k, r2: t.r2 * k }); }
  if (southTowns) for (const t of SOUTH_TOWNS) { const [x, z] = ws(t.x, t.z); towns.push({ x, z, a: TOWN_K / K, r1: t.r1 * K, r2: t.r2 * K, south: true }); }
  const tf = (T, r) => r <= T.r1 ? r * T.a : r >= T.r2 ? r : T.a * T.r1 + (r - T.r1) * (T.r2 - T.a * T.r1) / (T.r2 - T.r1);
  const ti = (T, r) => { const m = T.a * T.r1; return r <= m ? r / T.a : r >= T.r2 ? r : T.r1 + (r - m) * (T.r2 - T.r1) / (T.r2 - m); };
  const wt = (x, z) => { for (const T of towns) { const dx = x - T.x, dz = z - T.z; if (dx > T.r2 || dx < -T.r2 || dz > T.r2 || dz < -T.r2) continue; const r = Math.hypot(dx, dz); if (r < T.r2 && r > 1e-9) { const k = tf(T, r) / r; return [T.x + dx * k, T.z + dz * k]; } } return [x, z]; };
  const ut = (x, z) => { for (const T of towns) { const dx = x - T.x, dz = z - T.z; if (dx > T.r2 || dx < -T.r2 || dz > T.r2 || dz < -T.r2) continue; const r = Math.hypot(dx, dz); if (r < T.r2 && r > 1e-9) { const k = ti(T, r) / r; return [T.x + dx * k, T.z + dz * k]; } } return [x, z]; };
  const W = (x, z) => { const [a, b] = ws(x, z); return wt(a, b); };
  const U = (x, z) => { const [a, b] = ut(x, z); return us(a, b); };
  // how much a design length near (x, z) grows in the world
  const S = (x, z) => {
    const s = sAt(z), [a, b] = ws(x, z);
    for (const T of towns) { const dx = a - T.x, dz = b - T.z; if (dx > T.r2 || dx < -T.r2 || dz > T.r2 || dz < -T.r2) continue; const r = Math.hypot(dx, dz); if (r < T.r2) { const ring = (T.r2 - T.a * T.r1) / (T.r2 - T.r1); return s * (r <= T.r1 ? T.a : T.a + (ring - T.a) * Math.min(1, (r - T.r1) / (T.r2 - T.r1) * 4)); } }
    return s;
  };
  return { K, sAt, W, U, S };
}
// the south is now 5.5 times stretched each way: ten times the area it had at 1.75
export const K = 5.5;
// Dec 19: the snow is stretched the same 5.5 times as the south (wv 4)
const cur = makeWarp(K, true, true);
export const { W, U, S, sAt } = cur;
// earlier layouts, so old saves can be moved to the same spot
export const OLD2 = makeWarp(1.75, false), OLD3 = makeWarp(5.5, true, false);
// move a design {x, z, r} into the world, growing r with the land
export const warpObj = o => { if (o.x > 1500) return o; // the caves are laid out in the world already
  const s = o.r != null ? S(o.x, o.z) : 1, [x, z] = W(o.x, o.z); o.x = +x.toFixed(2); o.z = +z.toFixed(2); if (o.r != null) o.r = +(o.r * s).toFixed(2); return o; };
