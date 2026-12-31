// The people of the smaller towns and of Haybarrow Farm: a few neighbours who chat, look about and walk their rounds between the houses.
// They have no names and nothing to say, and they keep well clear of everyone who has. Where they go is worked out from the town itself the first time you come near.
import { bodyOf, crowd } from './crowd.js';
import { ahead } from './nature.js';
import { wake } from './market.js';

const LOOKS = { vale: ['cv1', 'cv2', 'cv3', 'cv4', 'cv5', 'cv6'], marsh: ['cm1', 'cm2', 'cm3', 'cm4', 'cv5'], north: ['cw1', 'cw2', 'cw3', 'cw4', 'cw5', 'cw6'], desert: ['cs1', 'cs2', 'cs3', 'cs4', 'cs5', 'cs6'] };
const SEE = 125;
// the towns with a crowd and a market of their own: the middle of the square, how far they reach, how many people and stalls. Frostwatch and Sunspan look after themselves
export const TOWNS = [
  { x: 0, z: 1223, r: 34, land: 'vale', m: 16, stalls: 2 }, { x: 550, z: 107, r: 24, land: 'north', m: 14, stalls: 2 }, { x: 4, z: -272, r: 28, land: 'marsh', m: 14, stalls: 2 }, // Hollowmere, Kettlehearth, Murkholm
  { x: -32, z: 1549, r: 30, land: 'vale', m: 12, stalls: 2 }, { x: 319, z: 2405, r: 40, land: 'desert', m: 26, stalls: 5 }, { x: 0, z: 2923, r: 38, land: 'desert', m: 20, stalls: 3 }, // Wayrest, Dunehold, Palmwell
];

// a town on squared paper: where feet can go, how far each square is from a wall, and the way from one square to another
function* survey(T, W) {
  const R = Math.min(62, T.r + 5), STEP = R > 42 ? 1.75 : 1.25, n = Math.ceil((R * 2) / STEP) + 1, at = (i) => (i - (n - 1) / 2) * STEP, H = new Float32Array(n * n), free = new Uint8Array(n * n), room = new Float32Array(n * n), keep = [...W.people, ...(globalThis.lanternreach?.qnodes || [])].filter((p) => Math.hypot(p.x - T.x, p.z - T.z) < R + 6);
  for (let j = 0; j < n; j++) { yield; for (let i = 0; i < n; i++) { const x = T.x + at(i), z = T.z + at(j), k = j * n + i; H[k] = W.ground(x, z); if (Math.hypot(at(i), at(j)) > R) continue; const [a, b] = W.collide(x, z, 0.7); if (Math.hypot(a - x, b - z) > 0.02 || W.wet(x, z)) continue; if (keep.some((p) => Math.hypot(p.x - x, p.z - z) < (p.room || 2.6))) continue; free[k] = 1; } }
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const k = j * n + i; if (free[k] && Math.max(Math.abs(H[k + 1] - H[k - 1]), Math.abs(H[k + n] - H[k - n])) > 1.5) free[k] = 0; }
  for (let k = 0; k < n * n; k++) { if (k % 40 === 0) yield; if (!free[k]) continue; const i = k % n, j = (k / n) | 0; let d = 5; for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) { const q = (j + b) * n + i + a; if (i + a < 0 || i + a >= n || j + b < 0 || j + b >= n || !free[q]) d = Math.min(d, Math.hypot(a, b)); } room[k] = d * STEP; }
  const way = (s, e) => { // the shortest walk that keeps off the walls
    const cost = new Float32Array(n * n).fill(1e9), from = new Int32Array(n * n).fill(-1), open = [[0, s]]; cost[s] = 0; let guard = 0;
    while (open.length && guard++ < 9000) { let b = 0; for (let q = 1; q < open.length; q++) if (open[q][0] < open[b][0]) b = q; const [, k] = open.splice(b, 1)[0]; if (k === e) break; const i = k % n, j = (k / n) | 0; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { if (i + a < 0 || i + a >= n || j + c < 0 || j + c >= n) continue; const q = k + a + c * n; if (!free[q] || (a && c && (!free[k + a] || !free[k + c * n]))) continue; const g = cost[k] + Math.hypot(a, c) * (1 + 2.4 / (room[q] + 0.4)); if (g < cost[q]) { cost[q] = g; from[q] = k; open.push([g + Math.hypot((e % n) - i - a, ((e / n) | 0) - j - c), q]); } } }
    if (from[e] < 0) return null; const P = []; for (let k = e; k >= 0; k = from[k]) P.push([at(k % n), at((k / n) | 0)]); P.reverse(); const o = [P[0]]; for (let i = 3; i < P.length - 2; i += 3) o.push([(P[i - 1][0] + P[i][0] + P[i + 1][0]) / 3, (P[i - 1][1] + P[i][1] + P[i + 1][1]) / 3]); o.push(P[P.length - 1]); return o;
  };
  return { n, at, free, room, way, R };
}
// who is out and about: m people in all, a third of them walking
function* planTown(T, W) { // in small parts, so that nobody sees the game stop
  const S = yield* survey(T, W), { n, at, room } = S; let seed = Math.abs(Math.round(T.x * 13.7 + T.z * 7.3)) % 2147483646 + 1; const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647, spots = [], taken = [], plan = { looks: LOOKS[T.land] || LOOKS.vale, groups: [], stand: [], shop: [], walks: [] };
  for (let k = 0; k < n * n; k++) if (room[k] > 1.2) spots.push(k); if (spots.length < 40) return null; const far = (x, z, d) => taken.every(([a, b]) => Math.hypot(a - x, b - z) > d), xz = (k) => [at(k % n), at((k / n) | 0)];
  const m = T.m, walkers = Math.max(3, Math.round(m * 0.3)), groups = Math.max(1, Math.round(m / 9)); let left = m - walkers;
  for (const [x, z, ry] of T.at || []) { const d = 180 / Math.PI, [u, v] = [x - T.x, z - T.z], s = Math.sin(ry), c = Math.cos(ry); plan.stand.push([u - s * 0.45, v - c * 0.45, ry * d]); taken.push([u, v]); left--; if (left > m * 0.35) { plan.shop.push([u + s * 2.0 + c * 0.4, v + c * 2.0 - s * 0.4, ry * d + 180 + (r() - 0.5) * 30]); taken.push([u + s * 2, v + c * 2]); left--; } } // someone behind every stall, and a shopper
  for (let g = 0, tries = 0; g < groups && tries < 400; tries++) { const k = spots[(r() * spots.length) | 0], [x, z] = xz(k), size = g % 2 ? 2 : 3; if (room[k] < 2.2 || Math.hypot(x, z) > S.R * 0.8 || !far(x, z, 7)) continue; plan.groups.push([x, z, size, 0.8]); taken.push([x, z]); left -= size; g++; }
  for (let g = 0, tries = 0; g < Math.round(m / 9) && left > 0 && tries < 300; tries++) { const k = spots[(r() * spots.length) | 0], [x, z] = xz(k); if (room[k] > 2.4 || !far(x, z, 4.5)) continue; plan.stand.push([x, z, (Math.atan2(-x, -z) * 180) / Math.PI + (r() - 0.5) * 60]); taken.push([x, z]); left--; g++; } // by a wall, looking at the square
  left = walkers; for (let tries = 0; left > 0 && tries < 60; tries++) { const a = spots[(r() * spots.length) | 0], b = spots[(r() * spots.length) | 0], [x, z] = xz(a), [u, v] = xz(b), d = Math.hypot(x - u, z - v); if (d < S.R * 0.7 || d > 60) continue; const P = S.way(a, b); yield; if (!P || P.length < 4) continue; if (P.some(([p, q]) => taken.some(([c, e]) => Math.hypot(c - p, e - q) < 1.5))) continue; const c = Math.min(left, 2); plan.walks.push({ path: P, n: c }); left -= c; }
  return plan;
}
/* towns: [{ x, z, r, n: houses, land: which part of the land, m: how many people }] or { ..., plan } with places of its own
   W: { ground, collide, wet, people: [named people] } */
export function smallCrowds(towns, W) {
  const L = towns.map((t) => ({ t, c: null, off: false })); let looked = false;
  const settle = (o, ms = 1e9) => { let p = o.t.plan; if (!p) { const g = o.begun || (o.begun = planTown(o.t, W)), end = performance.now() + ms; let r; do r = g.next(); while (!r.done && performance.now() < end); if (!r.done) return; o.begun = null; p = r.value; } if (!p) { o.off = true; return; } o.c = crowd(p, (x, z) => W.ground(x + o.t.x, z + o.t.z), (x, z, r) => { const a = x + o.t.x, b = z + o.t.z, q = W.collide(a, b, r); return Math.hypot(q[0] - a, q[1] - b); }); o.plan = p; };
  for (const o of L) { ahead({ x: o.t.x, z: o.t.z, run: () => { if (!o.c && !o.off) settle(o); } }); for (const id of o.t.plan ? o.t.plan.looks : LOOKS[o.t.land] || LOOKS.vale) ahead({ x: o.t.x, z: o.t.z + 40, run: () => bodyOf(id) }); }
  return { list: L, tick(now, hero, cam, scene, share = 1, up = 1) {
    if (!looked) { looked = true; wake(hero); } const e = cam.position; for (const o of L) { const d = Math.hypot(o.t.x - e.x, o.t.z - e.z) - o.t.r, on = !o.off && d < SEE && e.x < 1500, soon = !o.off && d < SEE + 90 && e.x < 1500; if (!o.c) { if (soon) settle(o, 1.2); continue; }
      if (!o.c.ready) { if (soon) o.c.build(scene, o.t.x, o.t.z); continue; } if (on) { o.shown = true; o.c.tick(now, hero, cam, share, 0, up); } else if (o.shown) { o.shown = false; o.c.show(false); } }
  } };
}
