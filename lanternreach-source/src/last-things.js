// The iron door before the Unlit Hall and the First Lantern at its end, after Unreal's caves.py (FirstLantern, FirstFlame).
// storyplay.js opens the one and lights the other.
import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial } from 'three';
import { Kit, add, mul } from './village-kit.js';
import { blaze, WARM } from './fires.js';
import { houseMaterials } from './village.js';
import { kitMesh } from './props.js';

const TAU = Math.PI * 2, IRON = [2.6, 2.6, 3.0], PLATE = [0.27, 0.29, 0.38], brass = [2.2, 1.5, 0.62];
const meshes = (g, parts) => { const M = houseMaterials(); parts.forEach((geo, i) => { if (geo) { const m = new Mesh(geo, i ? M.glow : M.solid); m.castShadow = m.receiveShadow = !i; g.add(m); } }); return g; };
const rivet = (k, p, n, r = 0.07, t = 'plaster') => k.tube(p, add(p, mul(n, r * 0.7)), r, r * 0.45, 6, t, { cap: t, smooth: false });
export function ironDoor() { // 12.4 wide, 9.5 high; its face looks to -z
  const k = new Kit(911), N = [0, 0, -1]; k.with({ tint: mul(PLATE, 0.3) }, () => k.box([0, 4.2, 0.1], [12.4, 9.5, 0.5], 'plaster'));
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) k.with({ tint: mul(PLATE, k.u(0.7, 1.1)) }, () => k.box([-5.58 + i * 1.24, 0.05 + j * 1.19, -0.19 + k.u(-0.012, 0.012)], [1.2, 1.15, 0.1], 'plaster', 0, 'zxXyY'));
  k.with({ tint: mul(PLATE, 1.7) }, () => {
    for (const y of [1.4, 4.4, 7.4]) for (let i = 0; i < 9; i++) { const x = -5.5 + i * 1.375; k.box([x, y, -0.31], [1.36, 0.5, 0.16], 'plaster', 0, 'zxXyY'); for (const e of [-0.42, 0.42]) rivet(k, [x + e, y, -0.39], N); }
    for (const x of [-4.2, 4.2]) for (let j = 0; j < 7; j++) { const y = 0.1 + j * 1.35; k.box([x, y, -0.3], [0.5, 1.33, 0.14], 'plaster', 0, 'zxXyY'); for (const e of [-0.4, 0.4]) rivet(k, [x, y + e, -0.37], N); }
    for (const s of [-1, 1]) for (let j = 0; j < 7; j++) k.box([s * 0.2, 0.1 + j * 1.35, -0.3], [0.37, 1.33, 0.18], 'plaster', 0, 'zxXyY'); // where the two leaves meet
  });
  k.with({ tint: mul(PLATE, 3.2) }, () => { // the hook, at the height of a lantern
    k.box([0, 3.0, -0.44], [0.62, 1.2, 0.1], 'plaster', 0, 'zxXyY'); for (const [x, y] of [[-0.22, 3.48], [0.22, 3.48], [-0.22, 2.52], [0.22, 2.52]]) rivet(k, [x, y, -0.49], N, 0.05);
    const P = [[0, 3.3, -0.45], [0, 3.42, -0.75], [0, 3.32, -1.02], [0, 3.04, -1.08], [0, 2.86, -0.94], [0, 2.92, -0.78]]; for (let i = 0; i < 5; i++) k.tube(P[i], P[i + 1], 0.075 - i * 0.009, 0.066 - i * 0.009, 7, 'plaster', { cap: 'plaster' });
  });
  for (const x of [-2.1, 2.1]) { // two small panes, like eyes, behind bars
    k.with({ glow: true, tint: [1.0, 0.86, 2] }, () => k.box([x, 5.7, -0.26], [0.72, 0.62, 0.04], 'white', 0, 'z')); k.with({ tint: mul(PLATE, 2.0) }, () => { for (const s of [-1, 1]) { k.box([x, 5.7 + s * 0.38, -0.32], [1.0, 0.15, 0.2], 'plaster', 0, 'zxXyY'); k.box([x + s * 0.43, 5.7, -0.32], [0.15, 0.64, 0.2], 'plaster', 0, 'zxXyY'); } k.box([x, 5.7, -0.33], [0.06, 0.64, 0.05], 'plaster', 0, 'zxX'); k.box([x, 5.7, -0.33], [0.74, 0.06, 0.05], 'plaster', 0, 'zyY'); });
  }
  return meshes(new Group(), kitMesh(k, { shade: (p) => 0.6 + 0.4 * Math.min(1, p[1] / 2) }));
}
export function firstLantern() { // { g, pane, low, high }: the glass, its flame before and after
  const k = new Kit(913), g = new Group(), lo = 1.75, hi = 6.0, rad = (y) => 1.95 - 0.055 * (y - lo), dir = (a) => [Math.sin(a), 0, Math.cos(a)], side = (a) => [Math.cos(a), 0, -Math.sin(a)], at = (a, r, s, y) => add(mul(dir(a), r), mul(side(a), s), [0, y, 0]), six = (f) => { for (let i = 0; i < 6; i++) f((i / 6) * TAU, i); };
  const slab = (r0, r1, y0, y1, tint) => k.with({ tint }, () => six((a) => { const t = 0.5774, W = k.rect(tint === brass ? 'plaster' : 'iron', 0.05, 0.05, 0.95, 0.95); for (const [s0, s1] of [[-1, 0], [0, 1]]) { k.face([at(a, r0, s0 * r0 * t, y0), at(a, r0, s1 * r0 * t, y0), at(a, r1, s1 * r1 * t, y1), at(a, r1, s0 * r1 * t, y1)], W); k.face([at(a, r1, s0 * r1 * t, y1), at(a, r1, s1 * r1 * t, y1), [0, y1, 0]], W.slice(0, 3)); } }));
  for (const [r, y] of [[3.3, 0.12], [2.8, 0.5], [2.4, 0.9]]) k.with({ tint: [1.05, 0.98, 1.35] }, () => six((a) => { const w = r * 1.1547, n = r > 3 ? 3 : 2; for (let i = 0; i < n; i++) k.stone(at(a, r - 0.42, ((i + 0.5) / n - 0.5) * w * 0.93, y), [(w / n) * 0.98, 0.44, 0.92], a, 0.05); }));
  slab(2.2, 2.12, 1.08, 1.62, IRON); slab(2.0, 2.05, 6.0, 6.35, IRON);
  const roof = [[2.45, 6.35], [2.3, 6.55], [1.55, 7.05], [0.95, 7.7], [0.5, 8.2]]; for (let i = 0; i < 4; i++) slab(roof[i][0], roof[i + 1][0], roof[i][1], roof[i + 1][1], mul(IRON, i ? 0.8 : 1.1)); k.with({ tint: mul(IRON, 0.5) }, () => six((a) => { const t = 0.5774; k.face([at(a, 2.0, -2.0 * t, 6.35), at(a, 2.0, 2.0 * t, 6.35), at(a, 2.45, 2.45 * t, 6.35), at(a, 2.45, -2.45 * t, 6.35)].reverse(), k.rect('iron')); }));
  k.with({ tint: IRON }, () => six((a) => { const e = a + TAU / 12, d = dir(e); k.tube(add(mul(d, 2.32), [0, 1.5, 0]), add(mul(d, 2.05), [0, 6.2, 0]), 0.13, 0.11, 7, 'iron'); k.tube(add(mul(d, 2.3 * 1.1547), [0, 6.45, 0]), add(mul(d, 0.5 * 1.1547), [0, 8.22, 0]), 0.07, 0.05, 5, 'iron'); }));
  k.with({ tint: brass }, () => { slab(2.26, 2.24, 1.6, 1.74, brass); slab(2.1, 2.1, 5.94, 6.04, brass); six((a, i) => { if (i === 3) return; for (const y of [2.8, 3.87, 4.95]) { const w = rad(y) * 0.56; k.tube(at(a, rad(y) + 0.05, -w, y), at(a, rad(y) + 0.05, w, y), 0.036, 0.036, 5, 'plaster'); } k.tube(at(a, rad(lo) + 0.05, 0, lo), at(a, rad(hi) + 0.05, 0, hi), 0.036, 0.036, 5, 'plaster'); });
    k.blob([0, 8.35, 0], 0.4, brass, 0.75, 10, 6, 0); for (let i = 0; i < 16; i++) { const p = (j) => [Math.cos((j / 16) * TAU) * 0.44, 9.0 + Math.sin((j / 16) * TAU) * 0.44, 0]; k.tube(p(i), p(i + 1), 0.075, 0.075, 6, 'plaster'); } });
  { const a = Math.PI, tin = [2.9, 2.95, 3.2]; for (let j = 0; j < 4; j++) for (const s of [-1, 1]) { const y0 = lo + ((hi - lo) * j) / 4, y1 = lo + ((hi - lo) * (j + 1)) / 4, w = (y) => rad(y) * 0.57, f = [at(a, rad(y0), s < 0 ? -w(y0) : 0, y0), at(a, rad(y0), s < 0 ? 0 : w(y0), y0), at(a, rad(y1), s < 0 ? 0 : w(y1), y1), at(a, rad(y1), s < 0 ? -w(y1) : 0, y1)]; k.with({ tint: mul(tin, k.u(0.75, 1)) }, () => { k.face(f, k.rect('iron')); k.face([...f].reverse(), k.rect('iron')); }); } k.with({ tint: tin }, () => { for (const x of [-0.85, 0.85]) for (const y of [2.1, 2.95, 3.8, 4.65, 5.5]) rivet(k, at(a, rad(y) + 0.01, x, y), dir(a), 0.06, 'iron'); }); } // tin at the back, for somebody who could not sleep with a light in his face
  k.with({ tint: IRON }, () => { k.tube([0, 1.6, 0], [0, 2.0, 0], 0.7, 0.5, 12, 'iron', { cap: 'iron' }); }); meshes(g, kitMesh(k, { shade: () => 1 }));
  const p = [], c = [], ix = []; six((a, i) => { if (i === 3) return; for (let j = 0; j <= 8; j++) for (let q = 0; q <= 4; q++) { const y = lo + ((hi - lo) * j) / 8, s = q / 2 - 1; p.push(...at(a, rad(y), s * rad(y) * 0.57, y)); const l = Math.max(0.28, 1 - Math.hypot(s * 0.55, (y - 3.3) / 3.4)); c.push(l, l, l); if (j < 8 && q < 4) { const n = p.length / 3 - 1; ix.push(n, n + 1, n + 6, n, n + 6, n + 5); } } });
  const G = new BufferGeometry(); G.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); G.setAttribute('color', new BufferAttribute(new Float32Array(c), 3)); G.setIndex(ix); const pane = new MeshBasicMaterial({ color: 0x5a4fae, vertexColors: true, transparent: true, opacity: 0.6, side: DoubleSide, depthWrite: false }), glass = new Mesh(G, pane); glass.renderOrder = 5; g.add(glass);
  const low = blaze([[0, 1.95, 0, 0.7, 1.3, WARM, 3, 0]]), high = blaze([[0, 1.95, 0, 2.1, 3.7, WARM, 6, 0]]); for (const f of [low, high]) { f.renderOrder = 4; g.add(f); } high.visible = false;
  return { g, pane, low, high };
}
