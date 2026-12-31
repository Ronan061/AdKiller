// Hollowmere's new look: puts the houses in the world and builds the townsfolk.
// buildHollowmere() is called once from world.js, townsperson() from main.js where the villagers are made.
import { shadeFar } from './nature.js';
import { farther } from './far.js';
import { BufferAttribute, BufferGeometry, Bone, DoubleSide, Group, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, Skeleton, SkinnedMesh, Sphere, SRGBColorSpace, Texture, Vector3 } from 'three';
import { DESIGNS } from './village-houses.js';
import { COTTAGES } from './cottage.js';
import { COTTAGE_SHADE } from './cottage-shade.js';
import { lin, ROOF, SHUT } from './village-kit.js';
import { carvedHead, faceOf } from './people.js';
import { HOUSE_C, HOUSE_N, PEOPLE_C, PEOPLE_N, META, PACK, PACK_SIZE } from './village-assets.js';

/* ---------- which house stands where: same order as the first houses in world.js ----------
   roof and shutters are colours; size also scales the two circles you bump into */
export const HOLLOWMERE = [
  { design: 'low', roof: 0x9c5a47, shut: 0x7d9468, size: 1.06, H: 1.2 },
  { design: 'dormer', roof: 0x8a6354, shut: 0x7a5a40, size: 1.0, H: 1.2 },
  { design: 'thatch', roof: 0xffffff, shut: 0x6f94a8, size: 1.08, H: 1.22 },
  { design: 'gable', roof: 0x8f4f3f, shut: 0x8a9a5a, size: 1.0, H: 1.2 },
  { design: 'inn', roof: 0x55708c, shut: 0x9c5a42, size: 1.12, H: 1.32 },
  { design: 'dormer', roof: 0x5f7790, shut: 0x5d7d92, size: 1.0, H: 1.2 },
  { design: 'porch', roof: 0x8f4f3f, shut: 0x9a6048, size: 1.0, H: 1.2 },
];

/* ---------- pictures and packed models ---------- */
export const picture = (src, colour) => { const t = new Texture(), i = new Image(); if (colour) t.colorSpace = SRGBColorSpace; t.anisotropy = colour ? 4 : 1; i.onload = () => { t.image = i; t.needsUpdate = true; }; i.src = src; return t; };
let packed = null;
const pack = () => packed || (packed = unzip(PACK, PACK_SIZE));
export function unzip(text, size) { // raw deflate into bytes
  const s = atob(text), src = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) src[i] = s.charCodeAt(i);
  const out = new Uint8Array(size); let p = 0, b = 0, nb = 0, o = 0;
  const bits = (n) => { while (nb < n) { b |= src[p++] << nb; nb += 8; } const v = b & ((1 << n) - 1); b >>>= n; nb -= n; return v; };
  const table = (L) => { const c = new Uint16Array(16), f = new Uint16Array(16), sy = new Uint16Array(L.length); L.forEach((l) => c[l]++); c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; L.forEach((l, i) => { if (l) sy[f[l]++] = i; }); return [c, sy]; };
  const read = ([c, sy]) => { let code = 0, first = 0, i = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const n = c[l]; if (code - n < first) return sy[i + code - first]; i += n; first = (first + n) << 1; code <<= 1; } return 0; };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], OR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  for (let end = 0; !end; ) {
    end = bits(1); const type = bits(2); let lt, dt;
    if (type === 0) { b = nb = 0; const n = src[p] | (src[p + 1] << 8); p += 4; out.set(src.subarray(p, p + n), o); p += n; o += n; continue; }
    if (type === 1) { lt = table(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))); dt = table(Array(30).fill(5)); }
    else { const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = Array(19).fill(0); for (let i = 0; i < hc; i++) cl[OR[i]] = bits(3); const ct = table(cl), L = []; while (L.length < hl + hd) { const s2 = read(ct); if (s2 < 16) L.push(s2); else { const v = s2 === 16 ? L[L.length - 1] : 0; let n = s2 === 16 ? 3 + bits(2) : s2 === 17 ? 3 + bits(3) : 11 + bits(7); while (n--) L.push(v); } } lt = table(L.slice(0, hl)); dt = table(L.slice(hl)); }
    for (;;) { const s2 = read(lt); if (s2 < 256) out[o++] = s2; else if (s2 === 256) break; else { const n = LB[s2 - 257] + bits(LX[s2 - 257]), d = read(dt), dist = DB[d] + bits(d < 2 ? 0 : (d >> 1) - 1); for (let i = 0; i < n; i++, o++) out[o] = out[o - dist]; } }
  }
  return out;
}

/* ---------- shared by everything built from the house sheet ---------- */
let houseMats = null;
export function houseMaterials() { // one pair for the whole world: lit walls and glowing windows
  if (houseMats) return houseMats; const map = picture(HOUSE_C, true), normalMap = picture(HOUSE_N), solid = new MeshLambertMaterial({ map, normalMap, vertexColors: true }), glow = new MeshBasicMaterial({ map, vertexColors: true }); solid.color.setRGB(2, 2, 2); glow.color.setRGB(2, 2, 2); return (houseMats = { solid, glow });
}
export function packGeometry(d) { // small number types, so a town costs little memory
  const g = new BufferGeometry(), u8 = (a, s, T) => { const o = new T(a.length); for (let i = 0; i < a.length; i++) o[i] = Math.round(a[i] * s); return o; }; g.setAttribute('position', new BufferAttribute(new Float32Array(d.p), 3)); if (d.n) { g.setAttribute('normal', new BufferAttribute(u8(d.n, 127, Int8Array), 3, true)); g.setAttribute('uv', new BufferAttribute(u8(d.uv, 65535, Uint16Array), 2, true)); g.setAttribute('color', new BufferAttribute(u8(d.c, 255, Uint8Array), 3, true)); } g.setIndex(new BufferAttribute(d.p.length / 3 < 65536 ? new Uint16Array(d.i) : new Uint32Array(d.i), 1)); return g;
}

/* ---------- houses ---------- */
// spots: [x, z, turn] for each entry of HOLLOWMERE, ground(x, z) gives the height
export function buildHollowmere(parent, spots, ground) {
  const solid = { p: [], n: [], uv: [], c: [], i: [] }, glow = { p: [], n: [], uv: [], c: [], i: [] }, shade = { p: [], i: [] }, made = {};
  spots.forEach(([x, z, turn], h) => {
    const H = HOLLOWMERE[h], y = ground(x, z) - 0.2 * H.size, ca = Math.cos(turn) * H.size, sa = Math.sin(turn) * H.size, roof = lin(H.roof, H.roof === 0xffffff ? 1 : 1.75), shut = lin(H.shut, 1.5);
    let k = made[H.design]; if (!k) { k = made[H.design] = (DESIGNS[H.design] || COTTAGES[H.design])(); k.normals(); k.ao = villageShade(H.design, k.v.length) || (() => 0.8); } // shading only fits the shapes it was made for
    const at = [new Map(), new Map()];
    for (const [L, out, m] of [[k.idx, solid, at[0]], [k.gidx, glow, at[1]]]) for (const i of L) {
      let j = m.get(i); if (j === undefined) {
        const v = k.v[i], [a, b, c] = v.p, [d, e, f] = v.n, t = v.m === ROOF ? roof : v.m === SHUT ? shut : null, s = v.l ? 1 : 0.3 + 0.7 * Math.min(1, k.ao(i) / 0.8) ** 1.25; m.set(i, (j = out.p.length / 3));
        out.p.push(x + a * ca + c * sa, y + b * H.size, z - a * sa + c * ca); out.n.push((d * ca + f * sa) / H.size, e, (-d * sa + f * ca) / H.size); out.uv.push(v.uv[0] / 1024, 1 - v.uv[1] / 1024); for (let q = 0; q < 3; q++) out.c.push(Math.min(1, v.c[q] * (t ? t[q] : 1) * s * 0.5));
      } out.i.push(j);
    }
    // a plain block with a pitched top casts the shadow: far cheaper than every shingle
    const S = { low: [3.0, 2.4, 2.62, 5.6, 3.35, 3.0], gable: [3.0, 2.5, 4.1, 6.9, 3.5, 3.1], inn: [3.0, 2.5, 4.1, 6.9, 3.5, 3.1], thatch: [3.0, 2.4, 2.6, 5.95, 3.5, 2.95], dormer: [3.72, 2.58, 2.4, 6.1, 4.1, 3.2], porch: [3.62, 2.1, 2.5, 5.9, 4.05, 3.2] }[H.design], C = { low: [1.55, -0.75, 6.8], gable: [-3.26, -0.35, 7.8], inn: [-3.26, -0.35, 7.8], thatch: [-3.29, 0, 7.0], dormer: [-4.05, 0, 7.0], porch: [-3.95, 0, 7.0] }[H.design];
    const add = (P, F) => { const o = shade.p.length / 3; P.forEach(([a, b, c]) => shade.p.push(x + a * ca + c * sa, y + b * H.size, z - a * sa + c * ca)); F.forEach((f) => shade.i.push(...f.map((e) => e + o))); };
    const [wx, wz, wy, ry, rx, rz] = S, box = (x0, x1, z0, z1, y0, y1) => add([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[0, 5, 1], [0, 4, 5], [1, 6, 2], [1, 5, 6], [2, 7, 3], [2, 6, 7], [3, 4, 0], [3, 7, 4], [4, 6, 5], [4, 7, 6]]);
    box(-wx + 0.1, wx - 0.1, -wz + 0.1, wz - 0.1, -0.5, wy + 0.4); box(C[0] - 0.36, C[0] + 0.36, C[1] - 0.36, C[1] + 0.36, 1, C[2]);
    add([[-rx, ry, 0], [rx, ry, 0], [rx, wy - 0.05, rz], [-rx, wy - 0.05, rz], [rx, wy - 0.05, -rz], [-rx, wy - 0.05, -rz]], [[0, 2, 1], [0, 3, 2], [0, 1, 4], [0, 4, 5], [1, 2, 4], [0, 5, 3], [3, 4, 2], [3, 5, 4]]);
  });
  const walls = new Mesh(packGeometry(solid), houseMaterials().solid); walls.receiveShadow = true;
  const lights = new Mesh(packGeometry(glow), houseMaterials().glow);
  const caster = new Mesh(packGeometry(shade), new MeshBasicMaterial({ colorWrite: false, depthWrite: false })); caster.castShadow = true; shadeFar(caster);
  parent.add(walls, lights, caster); return { walls, lights, caster };
}

// shading baked for a Hollowmere design: corner number to 0..1
export const villageShade = (name, n) => { if (COTTAGE_SHADE[name]) { const [m, t] = COTTAGE_SHADE[name], s = m === n ? atob(t) : ''; return s ? (i) => ((s.charCodeAt(i >> 1) >> (i & 1 ? 4 : 0)) & 15) / 15 : null; } const b = pack(), [at, m] = META.ao[name] || []; return m === n ? (i) => ((b[at + (i >> 1)] >> (i & 1 ? 4 : 0)) & 15) / 15 : null; };

/* ---------- townsfolk ---------- */
// Same joints and names as humanoid() in models.js, so the game's own idle, walk and look-around moves drive them.
let peopleMat = null;
const BIND = { armL: [0, 0, -0.08], elL: [-0.25, 0, 0], armR: [0, 0, 0], elR: [-0.35, 0, 0], cape: [0.08, 0, 0] };
// the carved heads they wear, in the colours their own faces were painted in
const HEAD_OF = { maren: { head: 'fo', f: true, skin: 0xe0b090, hair: 0xb8b4ac, eye: 0x5a7f98 }, pip: { head: 'm', skin: 0xe6b48f, hair: 0x8a4a22, eye: 0x5a7a46 }, tobbin: { head: 'm', skin: 0xc98a62, hair: 0x4a3020, eye: 0x6a4a2a }, ysolde: { head: 'f', f: true, skin: 0xe2b896, hair: 0x5a3420, eye: 0x5a7a46 }, jory: { head: 'm', skin: 0xd9a07c, hair: 0x8a5a2c, eye: 0x4f7f9c } };
function faceless(pos, idx, joint) { // the corners without the old face and eyes: whole parts of the body, found by where they lie
  const n = pos.length / 3, par = [], key = new Map(), at = new Int32Array(n), top = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }; for (let i = 0; i < n; i++) { const k = Math.round(pos[i * 3] * 5e3) + ',' + Math.round(pos[i * 3 + 1] * 5e3) + ',' + Math.round(pos[i * 3 + 2] * 5e3); let c = key.get(k); if (c === undefined) { c = par.length; key.set(k, c); par.push(c); } at[i] = c; }
  for (let i = 0; i < idx.length; i += 3) { const a = top(at[idx[i]]); par[top(at[idx[i + 1]])] = a; par[top(at[idx[i + 2]])] = a; } const box = new Map();
  for (let i = 0; i < n; i++) { const c = top(at[i]); let b = box.get(c); if (!b) box.set(c, (b = [9, -9, 9, -9, 9, -9, true])); for (let k = 0; k < 3; k++) { b[k * 2] = Math.min(b[k * 2], pos[i * 3 + k]); b[k * 2 + 1] = Math.max(b[k * 2 + 1], pos[i * 3 + k]); } if (joint(i) !== 2) b[6] = false; }
  const off = (b) => b[6] && ((b[2] < 1.57 && b[3] > 1.8 && b[5] > 0.135) || (b[2] > 1.73 && b[3] < 1.8 && b[4] > 0.07 && b[0] > -0.062 && b[1] < 0.062)), I = []; let gone = 0; for (let i = 0; i < idx.length; i += 3) if (off(box.get(top(at[idx[i]])))) gone++; else I.push(idx[i], idx[i + 1], idx[i + 2]); return Uint16Array.from(I);
}
export function townsperson(id) {
  const M = META.people[id]; if (!M) return null;
  const B = pack(), nv = M.nv, ni = M.ni; let o = M.at;
  const plane = () => { const a = new Uint16Array(nv); let v = 0; for (let i = 0; i < nv; i++) { const z = B[o + i] | (B[o + nv + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; a[i] = v; } o += nv * 2; return a; };
  const P = [plane(), plane(), plane()], U = [plane(), plane()], i8 = () => { const a = new Int8Array(B.buffer, o, nv); o += nv; return a; }, u8 = () => { const a = new Uint8Array(B.buffer, o, nv); o += nv; return a; }, OX = i8(), OY = i8(), J0 = u8(), J1 = u8(), W = u8();
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), idx = new Uint16Array(ni);
  for (let i = 0; i < nv; i++) {
    for (let k = 0; k < 3; k++) pos[i * 3 + k] = M.lo[k] + (P[k][i] / META.q) * (M.hi[k] - M.lo[k]);
    let x = OX[i] / META.nq, z = OY[i] / META.nq, y = 1 - Math.abs(x) - Math.abs(z); if (y < 0) { const t = x; x = (1 - Math.abs(z)) * (x >= 0 ? 1 : -1); z = (1 - Math.abs(t)) * (z >= 0 ? 1 : -1); } const l = Math.hypot(x, y, z) || 1; nor.set([x / l, y / l, z / l], i * 3);
    uv[i * 2] = U[0][i] / META.uq[0]; uv[i * 2 + 1] = U[1][i] / META.uq[1]; si[i * 4] = J0[i]; si[i * 4 + 1] = J1[i]; sw[i * 4] = 255 - W[i]; sw[i * 4 + 1] = W[i];
  }
  const joint = (i) => (W[i] > 127 ? J1[i] : J0[i]), old = pos.slice(); const face = faceOf(id); for (let i = 0; i < nv; i++) if ((W[i] > 127 ? J1[i] : J0[i]) === 2) { const r = face([pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]]); pos[i * 3] = r[0]; pos[i * 3 + 1] = r[1]; pos[i * 3 + 2] = r[2]; }
  for (let i = 0, top = 0; i < ni; i++) { const d = B[o + i] | (B[o + ni + i] << 8); idx[i] = top - d; if (!d) top++; }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new BufferAttribute(si, 4)); g.setAttribute('skinWeight', new BufferAttribute(sw, 4, true)); g.setIndex(new BufferAttribute(faceless(old, idx, joint), 1));
  if (!peopleMat) peopleMat = new MeshLambertMaterial({ map: picture(PEOPLE_C, true), normalMap: picture(PEOPLE_N), side: DoubleSide }); peopleMat.color.setRGB(1.45, 1.42, 1.36);
  const holds = M.glow.length > 0, root = new Group(), body = new Group(), up = (v, y = 1) => [v[0], v[1] - y, v[2]];
  const bone = (parent, world, rot) => { const b = new Bone(); parent.updateWorldMatrix(true, false); b.position.fromArray(world).applyMatrix4(new Matrix4().copy(parent.matrixWorld).invert()); if (rot) b.rotation.set(...rot); parent.add(b); b.updateMatrixWorld(); return b; };
  root.add(body); const hips = bone(body, [0, 1, 0]), torso = bone(body, [0, 1, 0]), head = bone(torso, [0, 1.63, 0]);
  const legL = bone(hips, M.hip[0]), kneeL = bone(legL, M.kn[0]), legR = bone(hips, M.hip[1]), kneeR = bone(legR, M.kn[1]);
  const armL = bone(torso, M.sh[0], BIND.armL), elL = bone(armL, M.el[0], BIND.elL), armR = bone(torso, M.sh[1], holds ? [-0.3, 0, 0] : BIND.armR), elR = bone(armR, M.el[1], holds ? [-0.55, 0, 0] : BIND.elR);
  const pole = bone(elR, holds ? M.pole : M.wr[1], holds ? [0.85, 0, 0] : null), cape = bone(torso, [0, 1.4, -0.12], BIND.cape), bones = [hips, torso, head, armL, elL, armR, elR, pole, cape, kneeL, kneeR, legL, legR];
  const m = new SkinnedMesh(g, peopleMat); m.bind(new Skeleton(bones), new Matrix4()); m.boundingSphere = new Sphere(new Vector3(0, 1.2, 0), 1.6); m.receiveShadow = true; root.add(m); farther(m);
  { const H = carvedHead(id, HEAD_OF[id]), h = new SkinnedMesh(H.geometry, H.material); h.bind(m.skeleton, new Matrix4()); h.boundingSphere = m.boundingSphere; h.receiveShadow = true; root.add(h); farther(h); }
  for (const [x, y, z, r, c] of M.glow) { const f = new Mesh(FLAME, new MeshBasicMaterial({ color: c })); f.scale.setScalar(r); f.position.set(x, y, z).applyMatrix4(new Matrix4().copy(pole.matrixWorld).invert()); pole.add(f); }
  root.scale.setScalar(1.06); root.userData.h = 1.85; root.userData.cape = cape;
  root.userData.p = { body, hips, torso, head, legL, legR, kneeL, kneeR, armL, armR, elL, elR, weapon: null, pole: holds ? pole : null, handBow: null, backBow: null, lantern: null };
  return root;
}
const FLAME = (() => { const p = [], i = [], n = 8; for (let a = 0; a <= 4; a++) for (let b = 0; b < n; b++) { const t = (a / 4) * Math.PI, q = (b / n) * 6.2832, y = Math.cos(t); p.push(Math.sin(t) * Math.cos(q) * (y > 0 ? 1 - y * 0.35 : 1), y > 0 ? y * 1.5 : y, Math.sin(t) * Math.sin(q) * (y > 0 ? 1 - y * 0.35 : 1)); } for (let a = 0; a < 4; a++) for (let b = 0; b < n; b++) { const c = (b + 1) % n; i.push(a * n + b, a * n + c, (a + 1) * n + b, a * n + c, (a + 1) * n + c, (a + 1) * n + b); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(i); g.computeVertexNormals(); return g; })();
