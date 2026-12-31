// Houses of the towns beyond Hollowmere. dressTowns() is called once from buildWorld() with every house that isn't Hollowmere's.
// Each town draws one shape per design however many houses it has, a plain version from afar, and makes the detailed one when you first come near.
import { BufferAttribute, Color, Euler, InstancedMesh, Matrix4, MeshBasicMaterial, Quaternion, Vector3 } from 'three';
import { lighter } from './far.js';
import { ahead, onMove } from './nature.js';
import { SHADE, SHADE_PACK, SHADE_SIZE } from './town-assets.js';
import { plain, TOWN_DESIGNS } from './town-houses.js';
import { COTTAGES } from './cottage.js';
import { DESIGNS } from './village-houses.js';
import { lin, ROOF, SHUT } from './village-kit.js';
import { houseMaterials, packGeometry, unzip, villageShade } from './village.js';

const SEE = 172, MAKE = 190, CAST = 60, FULL = [38, 84], MELT = 0.16;
const STYLE = {
  north: { big: 'hall', kinds: ['log', 'dormerSnow', 'logTall'], roofs: [0x59636c, 0x6b5a4c, 0x4e5f58], shut: 0x9a4a3c },
  marsh: { big: 'stiltHall', kinds: ['stilt', 'dormerMarsh', 'reed'], roofs: [0x6a7058, 0x5e6250, 0x71694f], shut: 0x5d7d72 },
  desert: { big: 'clayTall', kinds: ['clay', 'clayDome', 'clayTower', 'clayTall'], roofs: null, shut: 0x3f8a8a },
  vale: { big: 'inn', kinds: ['gable', 'dormer', 'porch', 'low', 'thatch'], roofs: [0x8f4f3f, 0x5f7790, 0x7d5a48], shut: 0x6f94a8 },
};
let shadeBytes = null, mats = null;
function shadeOf(name, n) { if (DESIGNS[name] || COTTAGES[name]) return villageShade(name, n); shadeBytes = shadeBytes || unzip(SHADE_PACK, SHADE_SIZE); const [at, m] = SHADE[name] || []; return m === n ? (i) => ((shadeBytes[at + (i >> 1)] >> (i & 1 ? 4 : 0)) & 15) / 14 : null; }
function shapes(k, ao, shut) { // kit to [lit, glowing]; roofK marks the corners that take a house's own roof colour
  if (!k.lit) k.normals(); k.lit = true; const S = lin(shut, 1.5); return [k.idx, k.gidx].map((L, glow) => { if (!L.length) return null; const m = new Map(), o = { p: [], n: [], uv: [], c: [], i: [] }, r = []; for (const i of L) { let j = m.get(i); if (j === undefined) { m.set(i, (j = o.p.length / 3)); const v = k.v[i], s = glow ? 1 : ao ? 0.3 + 0.7 * Math.min(1, ao(i) / 0.8) ** 1.25 : 0.9; o.p.push(...v.p); o.n.push(...v.n); o.uv.push(v.uv[0] / 1024, 1 - v.uv[1] / 1024); for (let q = 0; q < 3; q++) o.c.push(Math.min(1, Math.max(0, v.c[q] * (v.m === SHUT ? S[q] : 1) * s * 0.5))); r.push(v.m === ROOF ? 255 : 0); } o.i.push(j); } const g = packGeometry(o); if (!glow) g.setAttribute('roofK', new BufferAttribute(new Uint8Array(r), 1, true)); return g; });
}
function materials() {
  if (mats) return mats; const M = houseMaterials(), solid = M.solid.clone(); solid.onBeforeCompile = (sh) => { sh.vertexShader = 'attribute float roofK;\n' + sh.vertexShader.replace('#include <color_vertex>', 'vColor = vec3( 1.0 ) * color;\n#ifdef USE_INSTANCING_COLOR\n vColor.xyz *= mix( vec3( 1.0 ), instanceColor.xyz, roofK );\n#endif'); }; solid.customProgramCacheKey = () => 'town'; return (mats = { solid, glow: M.glow, cast: new MeshBasicMaterial({ colorWrite: false, depthWrite: false }) });
}

// houses: [x, z, turn, roof colour, size] in world places; style(x, z) says which part of the land that is
export function dressTowns(parent, houses, ground, style) { parent.userData.still = true; // rig.js: nothing in this group ever moves
 
  const M = materials(), towns = [], made = {}, far = {}; for (const [x, z, ry, rc, sc = 1] of houses) { let t = towns.find((q) => Math.hypot(q.x - x, q.z - z) < 90); if (!t) towns.push((t = { x, z, s: STYLE[style(x, z)] || STYLE.vale, n: 0, by: {}, all: [] })); const S = t.s, kind = sc > 1.2 ? S.big : S.kinds[t.n % S.kinds.length], roof = S.roofs ? S.roofs[t.n % S.roofs.length] : rc; t.n++; t.all.push([x, z]); (t.by[kind] = t.by[kind] || []).push([x, z, ry, kind === 'thatch' ? 0xffffff : roof, sc]); }
  const m = new Matrix4(), q = new Quaternion(), e = new Euler(), v = new Vector3(), s = new Vector3();
  for (const t of towns) { t.x = t.all.reduce((a, p) => a + p[0], 0) / t.all.length; t.z = t.all.reduce((a, p) => a + p[1], 0) / t.all.length; t.r = Math.max(...t.all.map((p) => Math.hypot(p[0] - t.x, p[1] - t.z))) + 5; t.set = [];
    for (const kind in t.by) { const L = t.by[kind], F = far[kind] || (far[kind] = shapes(plain(kind), null, t.s.shut)), mk = (g, mt) => { const o = new InstancedMesh(g, mt, L.length); parent.add(o); o.visible = false; return o; }, d = mk(F[0], M.cast); d.castShadow = true;
      const homes = L.map(([x, z, ry, roof, sc], i) => { q.setFromEuler(e.set(0, ry, 0)); m.compose(v.set(x, ground(x, z) - 0.2 * sc, z), q, s.set(sc, sc, sc)); d.setMatrixAt(i, m); return { x, z, m: m.clone(), c: new Color().setRGB(...lin(roof, roof === 0xffffff ? 1 : 1.75)), k: -1 }; }); d.computeBoundingSphere(); d.boundingSphere.radius += 4;
      t.set.push({ kind, d, F, homes, step: [0, 1, 2].map(() => { const a = mk(F[0], M.solid), b = mk(F[1], M.glow); a.receiveShadow = true; for (const o of [a, b]) { o.count = 0; o.boundingSphere = d.boundingSphere.clone(); } a.setColorAt(0, homes[0].c); return [a, b]; }) }); } }
  // every home for itself: the detailed one close by, a lighter copy of it down the street, the plain one from afar
  const half = {}, ready = (o, t) => { // makes the next part of a kind of house. False when there is nothing left to make
    if (made[o.kind] && made[o.kind][1]) return false; const k = half[o.kind]; if (!made[o.kind] && !k) half[o.kind] = (TOWN_DESIGNS[o.kind] || DESIGNS[o.kind] || COTTAGES[o.kind])(); else if (k && !k.lit) { k.normals(); k.lit = true; } else if (k) { delete half[o.kind]; made[o.kind] = [shapes(k, shadeOf(o.kind, k.v.length), t.s.shut), null]; } else { const g = made[o.kind][0]; made[o.kind][1] = [lighter(g[0], MELT), g[1]]; } return true; };
  { const had = new Set(); for (const t of towns) for (const o of t.set) if (!had.has(o.kind)) { had.add(o.kind); for (let i = 0; i < 4; i++) ahead({ x: t.x, z: t.z, run: () => ready(o, t) }); } }
  onMove((x, z) => { let made1 = false; for (const t of towns) { const l = Math.hypot(t.x - x, t.z - z) - t.r, on = l < SEE; for (const o of t.set) { o.d.visible = l < CAST; if (!on) { for (const [a, b] of o.step) a.visible = b.visible = false; continue; }
    if (l < MAKE && !made1 && ready(o, t)) made1 = true;
    const D = made[o.kind], ok = D && D[1]; let moved = ok && !o.ready; if (moved) { o.ready = true; D.forEach((g, i) => { [o.step[i][0].geometry, o.step[i][1].geometry] = g; }); }
    for (const h of o.homes) { const r = Math.hypot(h.x - x, h.z - z), k = !ok || r > FULL[1] + (h.k < 2 ? 4 : 0) ? 2 : r > FULL[0] + (h.k < 1 ? 3 : 0) ? 1 : 0; if (k !== h.k) { h.k = k; moved = true; } }
    if (moved) for (const [i, [a, b]] of o.step.entries()) { let n = 0; for (const h of o.homes) if (h.k === i) { a.setMatrixAt(n, h.m); b.setMatrixAt(n, h.m); a.setColorAt(n++, h.c); } a.count = b.count = n; a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = a.instanceColor.needsUpdate = true; if (n) { a.computeBoundingSphere(); b.boundingSphere = a.boundingSphere; } }
    for (const [a, b] of o.step) a.visible = b.visible = a.count > 0; } } });
  return towns;
}
