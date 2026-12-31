// Fuller towns: more homes for Dunehold, Palmwell and Wayrest (more-houses.js), and market stalls in every town that had none.
// Everything here is put down after the world's creatures and people have their places, so nobody who was there before has moved.
import { InstancedMesh, Matrix4, Quaternion, Vector3 } from 'three';
import { Kit, add, lin, mul, range, unit, X, Y, Z } from './village-kit.js';
import { houseMaterials } from './village.js';
import { kitMesh } from './props.js';
import { MORE } from './more-houses.js';

const TAU = Math.PI * 2, OLD = [1.2, 1.12, 1.02], CLOTHS = { vale: [[0x9a3f34, 0xe8dcc0], [0x4a6a8a, 0xe8dcc0], [0x6a7a3a, 0xe8d49a]], north: [[0x3f5a7a, 0xdfe4e8], [0x7a3a34, 0xe4dccb]], marsh: [[0x5d7d62, 0xd8d0b0], [0x7a5a3a, 0xc8c09a]], desert: [[0x2f8a8a, 0xf0e2c4], [0xc87a2a, 0xf6e8c8], [0xa83a44, 0xf0e0c0]] };
const WARES = { vale: [0xb8452f, 0x8aa03a, 0xd8a03a], north: [0xb89a6a, 0xc8b8a0, 0x8a4a34], marsh: [0x7a8a5a, 0xb0a07a, 0x6a5a7a], desert: [0xd8802a, 0x7a3f2a, 0xc8b04a] };
// a table under a striped cloth: baskets of fruit and roots, or rolls of cloth and jars
function stall(land, v) {
  const k = new Kit(300 + v * 7 + land.length), [a, b] = CLOTHS[land][v % CLOTHS[land].length], W = WARES[land], w = 1.35, H = 2.35, L = 1.95;
  k.with({ tint: OLD }, () => { for (const s of [-1, 1]) { k.tube([s * w, -0.2, -0.85], [s * w, H, -0.85], 0.055, 0.045, 6, 'beam0', { cap: 'end' }); k.tube([s * w, -0.2, 0.95], [s * w * 1.02, L, 1.0], 0.055, 0.045, 6, 'beam0', { cap: 'end' }); k.beam([s * w, H - 0.04, -0.85], [s * w, L - 0.02, 1.0], 0.07, 0.06, X, { back: true }); }
    for (const z of [0.1, 0.42, 0.74]) k.beam([-w, 0.86, z], [w, 0.86, z], 0.31, 0.06, Y, { back: true }); for (const s of [-1, 1]) for (const z of [0, 0.8]) k.beam([s * 1.15, 0, z], [s * 1.15, 0.84, z], 0.1, 0.1, X, { back: true }); k.beam([-w, 0.7, 0.88], [w, 0.7, 0.88], 0.26, 0.04, Z, { back: true }); });
  const n = 8, up = unit([0, 1.85, -0.4]); for (let i = 0; i < n; i++) { const x0 = -w - 0.12 + ((2 * w + 0.24) * i) / n, x1 = x0 + (2 * w + 0.24) / n, c = lin(i % 2 ? b : a, 1.55), dip = (x) => 0.07 * (x / w) ** 2 - 0.05, q = [[x0, L + dip(x0), 1.12], [x1, L + dip(x1), 1.12], [x1, H + 0.08, -0.95], [x0, H + 0.08, -0.95]]; k.with({ tint: c }, () => { k.face(q, k.rect('white')); k.with({ tint: mul([1.5, 1, 1.1].map((e, h) => e * c[h]), 1.6) }, () => k.face([...q].reverse(), k.rect('white'))); const m = (x0 + x1) / 2, f = [[x0, L + dip(x0) - 0.13, 1.14], [m, L + dip(m) - 0.27, 1.15], [x1, L + dip(x1) - 0.13, 1.14]]; k.face([q[0], f[0], f[1], f[2]], k.rect('white')); k.face([q[0], f[2], q[1]], k.rect('white').slice(0, 3)); }); }
  if (v % 2 === 0) for (let i = 0; i < 4; i++) { const x = -0.98 + i * 0.65, c = [x, 0.89, 0.42 + k.u(-0.05, 0.05)], t = lin(W[i % 3], 1.6); k.with({ tint: [1.25, 1.05, 0.7] }, () => k.tube(c, add(c, [0, 0.17, 0]), 0.21, 0.27, 9, 'straw')); for (let q = 0; q < 8; q++) { const g = q * 2.4, r = q ? 0.07 + (q % 3) * 0.06 : 0; k.blob(add(c, [Math.cos(g) * r, 0.18 + 0.05 * (1 - r * 3), Math.sin(g) * r]), 0.085, mul(t, k.u(0.8, 1.15)), 0.95, 6, 4, 0.04); } }
  else { for (let i = 0; i < 5; i++) { const x = -1.05 + i * 0.27; k.with({ tint: lin([W[0], b, a, W[2], W[1]][i], 1.4) }, () => k.tube([x, 0.98, 0.1], [x, 0.98, 0.78], 0.105, 0.105, 8, 'white', { cap: 'white' })); } for (let i = 0; i < 4; i++) { const x = 0.42 + (i % 2) * 0.42, z = 0.24 + ((i / 2) | 0) * 0.38, h = k.u(0.24, 0.36); k.with({ tint: lin([0xa8583a, 0xc08a5a][i % 2], 1.5) }, () => { k.tube([x, 0.89, z], [x, 0.89 + h, z], 0.09, 0.07, 8, 'plaster', { rings: 2, bulge: 0.05 }); k.tube([x, 0.89 + h, z], [x, 0.95 + h, z], 0.07, 0.09, 8, 'plaster', { cap: 'plaster' }); }); } }
  k.box([1.0, 0.22, 1.35], [0.62, 0.44, 0.5], 'planks', 0.2); k.barrel([-1.75, 0, 0.5], 0.3, 0.75); return kitMesh(k, { shade: (p) => 0.7 + 0.3 * Math.min(1, Math.max(0, p[1] / 0.8)) });
}

export const more = () => MORE; // for dressTowns()
/* W: { ground, collide, people, colliders, occl, mobs, road(x, z) }. towns: [{ x, z, r, land, stalls: how many }]. Returns the towns, each with the places of its stalls */
export function settleTowns(towns, W, { parent, cells }) {
  // the walls of the new homes, like those of the old ones. Creatures that stood there step out
  for (const [x, z, ry, , H] of MORE) { const c = Math.cos(ry), s = Math.sin(ry), y = W.ground(x, z) - 0.2; for (const t of [-1.4 * H, 1.4 * H]) { W.colliders.push({ x: x + c * t, z: z - s * t, r: 2.3 * H }); W.occl.push({ x: x + c * t, z: z - s * t, r: 2.4 * H, y0: y - 1, y1: y + 5.5 * H }); } for (const m of W.mobs) { const d = Math.hypot(m.x - x, m.z - z); if (d < 6 * H) { const a = Math.atan2(m.z - z, m.x - x); m.x = m.sx = x + Math.cos(a) * 7 * H; m.z = m.sz = z + Math.sin(a) * 7 * H; } } }
  const by = {}, pos = new Vector3(), q = new Quaternion(), one = new Vector3(1, 1, 1), M = houseMaterials();
  for (const t of towns) { t.at = []; const near = W.people.filter((p) => Math.hypot(p.x - t.x, p.z - t.z) < 40); let g = 0;
    for (const r of [8.5, 10.5, 12.5, 15, 7]) for (let i = 0; i < 14 && g < t.stalls; i++) { const a = ((i * 5) % 14) / 14 * TAU + t.x, x = t.x + Math.sin(a) * r, z = t.z + Math.cos(a) * r; if (near.some((p) => Math.hypot(p.x - x, p.z - z) < 4.2) || t.at.some((p) => Math.hypot(p[0] - x, p[1] - z) < 5) || (W.road && W.road(x, z) < 3)) continue; const [u, v] = W.collide(x, z, 2.1); if (Math.hypot(u - x, v - z) > 0.02) continue; const h = [[1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]].map(([b, c]) => W.ground(x + b, z + c)); if (Math.max(...h) - Math.min(...h) > 0.5) continue;
      const ry = Math.atan2(t.x - x, t.z - z); t.at.push([x, z, ry]); const key = t.land + ':' + (g % 3); (by[key] = by[key] || []).push([x, Math.min(...h) + 0.04, z, ry]); g++; } }
  for (const key in by) { const [land, v] = key.split(':'), [geo] = stall(land, +v), L = by[key], m = new InstancedMesh(geo, M.solid, L.length); L.forEach(([x, y, z, ry], i) => { m.setMatrixAt(i, new Matrix4().compose(pos.set(x, y, z), q.setFromAxisAngle(Y3, ry), one)); W.colliders.push({ x, z, r: 1.35 }); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); parent.add(m); if (L.length === 1 || m.boundingSphere.radius < 40) cells.push({ m, x: m.boundingSphere.center.x, z: m.boundingSphere.center.z, r: m.boundingSphere.radius, far: 172 }); }
  return towns;
}
const Y3 = new Vector3(0, 1, 0);
// someone who saved where a home now stands wakes in front of its door
export function wake(hero) { for (const [x, z, ry, , H] of MORE) { const dx = hero.x - x, dz = hero.z - z, c = Math.cos(ry), s = Math.sin(ry); if (Math.abs(dx * c - dz * s) < 2.9 * H && Math.abs(dx * s + dz * c) < 2.2 * H) { hero.x = x + s * 5.5 * H; hero.z = z + c * 5.5 * H; return true; } } return false; }
