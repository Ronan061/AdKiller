// Characters built from smooth, rounded shapes, with jointed limbs and eased procedural animation.
import { person as dressedPerson } from './people.js';
import { walks } from './gait.js';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { weaponArt } from './weapons.js';
import { equip } from './armory.js';

const gc = {};
const geo = (k, f) => gc[k] || (gc[k] = f());
const mc = {};
export const M = (c, o) => { const k = c + (o ? JSON.stringify(o) : ''); return mc[k] || (mc[k] = new THREE.MeshLambertMaterial(Object.assign({ color: c, flatShading: false }, o || {}))); };
const LGLOW = new Map();
function lanternGlowMat(c) { if (LGLOW.has(c)) return LGLOW.get(c); const S = 64, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.25, 'rgba(255,235,190,0.5)'); gr.addColorStop(0.6, 'rgba(255,190,120,0.12)'); gr.addColorStop(1, 'rgba(255,170,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, color: c, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }); LGLOW.set(c, m); return m; }
const GLASS = new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: 0.5, depthWrite: false });
export const MB = c => mc['b' + c] || (mc['b' + c] = new THREE.MeshBasicMaterial({ color: c }));
// smooth-shaded material for characters
const MS = (c, o) => M(c, Object.assign({ flatShading: false }, o || {}));
const sph = (r, a = 14, b = 10) => geo(`s${r},${a},${b}`, () => new THREE.SphereGeometry(r, a, b));
const hemi = (r, t = Math.PI / 2) => geo(`h${r},${t}`, () => new THREE.SphereGeometry(r, 14, 7, 0, Math.PI * 2, 0, t));
// Dec 25: every block of a hero or creature has softly rounded edges, so bodies read as shapes rather than boxes
const box = (a, b, c) => geo(`b${a},${b},${c}`, () => { const r = Math.min(a, b, c) * 0.28; return r > 0.012 ? new RoundedBoxGeometry(a, b, c, 2, r) : new THREE.BoxGeometry(a, b, c); });
const cyl = (a, b, h, s = 12, open = false) => geo(`c${a},${b},${h},${s},${open}`, () => new THREE.CylinderGeometry(a, b, h, s, 1, open));
const cone = (r, h, s = 10) => geo(`k${r},${h},${s}`, () => new THREE.ConeGeometry(r, h, s));
const cap = (r, l, s = 10) => geo(`p${r},${l},${s}`, () => new THREE.CapsuleGeometry(r, l, 4, s));
const blob = (r, d = 1) => geo(`i${r},${d}`, () => new THREE.IcosahedronGeometry(r, d));
const torus = (r, t, a = Math.PI * 2) => geo(`t${r},${t},${a}`, () => new THREE.TorusGeometry(r, t, 6, 18, a));
const lathe = (k, pts, seg = 16) => geo('l' + k, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg));
function mesh(parent, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(sx, sy, sz); parent.add(o); return o;
}
function pivot(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }

// Merge the plain meshes under each joint that share a material, so a character costs a few draw calls instead of dozens.
const mergeCache = {};
function optimize(root, key) {
  let gi = 0;
  root.traverse(obj => {
    if (obj.isMesh) return;
    const idx = gi++;
    const groups = new Map();
    for (const c of obj.children) if (c.isMesh && !c.children.length && !c.userData.keep) { const a = groups.get(c.material) || []; a.push(c); groups.set(c.material, a); }
    for (const [mat, list] of groups) {
      if (list.length < 2) continue;
      const ck = key && `${key}|${idx}|${mat.uuid}`;
      let g = ck && mergeCache[ck];
      if (!g) {
        g = mergeGeometries(list.map(m => { m.updateMatrix(); const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const n of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(n)) q.deleteAttribute(n); return q.applyMatrix4(m.matrix); }), false);
        if (ck) mergeCache[ck] = g;
      }
      for (const m of list) obj.remove(m);
      obj.add(new THREE.Mesh(g, mat));
    }
  });
  return root;
}
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

// A robe skirt that hangs from the hips and is reshaped every frame to follow the legs, so they never poke through it.
const SK_ROWS = [[0.08, 0.25], [-0.1, 0.3], [-0.28, 0.34], [-0.46, 0.38], [-0.62, 0.415], [-0.78, 0.445], [-0.9, 0.47]], SK_SEG = 22;
function robeSkirt(hips, color, W) {
  const n = SK_ROWS.length, pos = new Float32Array(n * (SK_SEG + 1) * 3), base = new Float32Array(pos.length), idx = [];
  const ang = new Float32Array(n * (SK_SEG + 1));
  for (let r = 0; r < n; r++) for (let j = 0; j <= SK_SEG; j++) {
    const i = r * (SK_SEG + 1) + j, a = j / SK_SEG * Math.PI * 2, [y, rad] = SK_ROWS[r];
    base[i * 3] = Math.sin(a) * rad * W; base[i * 3 + 1] = y; base[i * 3 + 2] = Math.cos(a) * rad * 0.8 * W; ang[i] = a;
    if (r < n - 1 && j < SK_SEG) { const b = i + SK_SEG + 1; idx.push(i, b, i + 1, i + 1, b, b + 1); }
  }
  pos.set(base);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, M(color, { flatShading: false, side: THREE.DoubleSide })); m.userData.keep = true; m.frustumCulled = false; hips.add(m);
  return { mesh: m, base, ang, W, key: '' };
}
// where a point at distance L down the leg sits, relative to the straight standing leg (dz forward, dy up)
function legShift(a, b, L) {
  if (L <= 0.43) return [-L * Math.sin(a), L * (1 - Math.cos(a))];
  const l2 = L - 0.43, kz = -0.43 * Math.sin(a), ky = -0.43 * Math.cos(a);
  return [kz - l2 * Math.sin(a + b), (ky - l2 * Math.cos(a + b)) + L];
}
function deformSkirt(sk, p) {
  const aL = p.legL.rotation.x, bL = p.kneeL.rotation.x, aR = p.legR.rotation.x, bR = p.kneeR.rotation.x;
  const key = (aL * 100 | 0) + ',' + (bL * 100 | 0) + ',' + (aR * 100 | 0) + ',' + (bR * 100 | 0);
  if (key === sk.key) return; sk.key = key;
  const pos = sk.mesh.geometry.attributes.position, arr = pos.array, base = sk.base, n = SK_ROWS.length, W = sk.W;
  for (let r = 0; r < n; r++) {
    const y0 = SK_ROWS[r][0], L = Math.max(0, -y0 + 0.02) * 1.04;
    const [zl, yl] = legShift(aL, bL, L), [zr, yr] = legShift(aR, bR, L);
    const t = Math.min(1, Math.max(0, (0.08 - y0) / 0.98));
    for (let j = 0; j <= SK_SEG; j++) {
      const i = r * (SK_SEG + 1) + j, a = sk.ang[i], sa = Math.sin(a), ca = Math.cos(a);
      // each leg pulls hardest on its own side of the skirt
      const wl = Math.min(1, Math.max(0.35, 0.62 - sa * 1.1)), wr = Math.min(1, Math.max(0.35, 0.62 + sa * 1.1));
      const fz = Math.max(zl * wl, zr * wr), bz = Math.min(zl * wl, zr * wr), f = (ca + 1) / 2;
      let dz = (bz + (fz - bz) * (f * f * (3 - 2 * f))) * (ca < 0 ? 1.5 : 1.12);
      // lift the hem on the side a raised knee or kicked-back foot points to
      const ul = yl * wl * Math.max(0, Math.sign(zl) * ca), ur = yr * wr * Math.max(0, Math.sign(zr) * ca);
      const dy = Math.max(ul, ur) * (ca < 0 ? 0.65 : 0.85);
      // flare out a little when the legs are apart, so the sides stay clear
      const spread = 1 + Math.min(0.22, Math.abs(zl - zr) * 0.35) * t;
      arr[i * 3] = base[i * 3] * spread;
      arr[i * 3 + 1] = base[i * 3 + 1] + dy;
      arr[i * 3 + 2] = base[i * 3 + 2] * (0.5 + 0.5 * spread) + dz;
    }
  }
  pos.needsUpdate = true; sk.mesh.geometry.computeVertexNormals();
}

// ---------- humanoids ----------
export function humanoid(o, id) {
  const N = dressedPerson(o, id); if (N) return gearUp(N.look, N); // dressed from the shared wardrobe; only the walking dead go on below
  const root = new THREE.Group(), body = pivot(root, 0, 0, 0);
  const sk = MS(o.skin || 0xe2b896), tun = MS(o.tunic || 0x3f6b3a), leg = MS(o.legs || 0x3a3024), boot = MS(o.boot || 0x2a2018), dark = MB(0x1a1410);
  const W = o.big ? 1.15 : o.thin ? 0.82 : 1;
  // hips and legs: thigh -> knee -> shin -> foot
  const hips = pivot(body, 0, 0.95, 0);
  mesh(hips, sph(0.2, 14, 9), leg, 0, 0.02, 0, 0, 0, 0, 1.2 * W, 0.7, 0.85 * W);
  const legs = [], knees = [];
  for (const s of [-1, 1]) {
    const th = pivot(hips, s * 0.12 * W, 0, 0); mesh(th, cap(0.092 * W, 0.26), leg, 0, -0.2, 0);
    const kn = pivot(th, 0, -0.43, 0); mesh(kn, cap(0.08 * W, 0.24), leg, 0, -0.17, 0);
    mesh(kn, cap(0.088 * W, 0.12), boot, 0, -0.34, 0); mesh(kn, sph(0.1, 12, 8), boot, 0, -0.44, 0.06, 0, 0, 0, 1 * W, 0.7, 1.55);
    legs.push(th); knees.push(kn);
  }
  // torso: a rounded tunic shape
  const torso = pivot(body, 0, 0.95, 0);
  const tor = mesh(torso, lathe('torso', [[0, -0.06], [0.22, -0.05], [0.25, 0.05], [0.27, 0.25], [0.3, 0.48], [0.29, 0.62], [0.21, 0.72], [0.08, 0.77], [0, 0.78]]), tun, 0, 0, 0, 0, 0, 0, W, 1, 0.68 * W);
  if (o.robe) root.userData.skirt = robeSkirt(hips, o.tunic || 0x3f6b3a, W);
  mesh(torso, cyl(0.262, 0.262, 0.09, 18), MS(0x3a2414), 0, 0.05, 0, 0, 0, 0, W, 1, 0.7 * W);
  mesh(torso, sph(0.045, 8, 6), MS(0xc9a45e), 0, 0.05, 0.19 * W, 0, 0, 0, 1.3, 1, 0.5);
  if (o.ribs) for (let i = 0; i < 4; i++) mesh(torso, torus(0.2 - i * 0.012, 0.022, Math.PI * 1.2), MS(0x4a4436), 0, 0.5 - i * 0.1, 0.02, Math.PI / 2, 0, -0.3, W * 1.25, 1, 0.9);
  if (o.apron) mesh(torso, sph(0.25, 14, 10), MS(o.apron), 0, 0.12, 0.13 * W, 0, 0, 0, 0.95 * W, 1.8, 0.22);
  if (o.plate) {
    const pm = MS(o.plate, { flatShading: false });
    mesh(torso, lathe('plate', [[0.24, 0.3], [0.29, 0.38], [0.315, 0.5], [0.305, 0.62], [0.23, 0.72], [0.1, 0.76], [0, 0.765]]), pm, 0, 0, 0, 0, 0, 0, W * 1.03, 1, 0.72 * W);
    for (const s of [-1, 1]) mesh(torso, hemi(0.16), pm, s * 0.3 * W, 0.66, 0, 0, 0, s * -0.35, 1.1, 0.75, 1.05);
  }
  if (o.cape) {
    const cp = pivot(torso, 0, 0.72, -0.13 * W);
    mesh(cp, cyl(0.26, 0.36, 1.05, 12, true), MS(o.cape, { side: THREE.DoubleSide }), 0, -0.52, 0.12, 0, 0, 0, W, 1, 0.55);
    root.userData.cape = cp;
  }
  if (o.lamp) { mesh(torso, sph(0.08, 10, 8), MB(o.lampC || 0xffd36a), 0.3 * W, 0.0, 0.1, 0, 0, 0, 1, 1.15, 1); mesh(torso, cyl(0.05, 0.08, 0.05, 10), MS(0x2a2018), 0.3 * W, 0.1, 0.1); }
  // neck and head
  mesh(torso, cyl(0.08, 0.09, 0.16, 10), sk, 0, 0.82, 0);
  const head = pivot(torso, 0, 0.98, 0);
  mesh(head, sph(0.2, 16, 12), sk, 0, 0, 0, 0, 0, 0, 1, 1.08, 1.02);
  mesh(head, sph(0.03, 8, 6), MS(0xd39b74), 0, -0.02, 0.2);
  const eyes = [];
  const eyeM = o.eyeGlow ? MB(o.eyeGlow) : o.eyeC ? MS(o.eyeC) : dark;
  for (const s of [-1, 1]) eyes.push(mesh(head, sph(o.eyeGlow ? 0.04 : 0.028, 8, 6), eyeM, s * 0.075, 0.035, 0.175));
  if (o.jaw) { mesh(head, sph(0.13, 12, 8), sk, 0, -0.13, 0.06, 0, 0, 0, 1, 0.55, 1); for (const s of [-1, 0, 1]) mesh(head, sph(0.02, 6, 5), dark, s * 0.05, -0.1, 0.18); }
  if (o.hair) {
    // Dec 23: hair styles for the hero creator
    const hm = MS(o.hair), hs = o.hairStyle || 'short';
    mesh(head, hemi(0.215, 1.9), hm, 0, 0.01, -0.015, -0.55);
    if (hs === 'long') { mesh(head, sph(0.2, 14, 10), hm, 0, -0.17, -0.1, 0, 0, 0, 1.08, 1.35, 0.55); for (const s of [-1, 1]) mesh(head, sph(0.08, 10, 8), hm, s * 0.17, -0.12, -0.01, 0, 0, 0, 0.6, 1.6, 0.9); }
    else if (hs === 'top') { mesh(head, sph(0.085, 12, 9), hm, 0, 0.25, -0.08); mesh(head, cyl(0.045, 0.05, 0.05, 10), MS(0x6a4a2a), 0, 0.19, -0.06, -0.3); }
    else if (hs === 'wild') { for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; mesh(head, cone(0.06, 0.2, 7), hm, Math.sin(a) * 0.15, 0.17 + Math.cos(a) * 0.04, -0.05 - Math.abs(Math.sin(a)) * 0.04, -0.5, 0, -a * 0.9); } }
    else if (hs === 'braid') { for (let i = 0; i < 4; i++) mesh(head, sph(0.06 - i * 0.006, 10, 8), hm, 0, -0.08 - i * 0.1, -0.2 - i * 0.015); mesh(head, sph(0.03, 8, 6), MS(0xc9a45e), 0, -0.45, -0.25); }
  }
  if (o.beard) {
    const bm = MS(o.beardC || o.hair || 0x3a2414);
    if (o.beard === 'short') mesh(head, sph(0.13, 12, 9), bm, 0, -0.12, 0.08, 0, 0, 0, 1.08, 0.72, 0.78);
    else mesh(head, sph(0.14, 12, 9), bm, 0, -0.14, 0.1, 0, 0, 0, 1.15, 1, 0.8);
    if (o.beard === 'long') mesh(head, cone(0.12, 0.3, 10), bm, 0, -0.32, 0.12, Math.PI, 0, 0, 1, 1, 0.7);
  }
  if (o.helm) {
    const hm = MS(o.helm);
    mesh(head, hemi(0.235), hm, 0, 0.02, 0, 0, 0, 0, 1, 1.05, 1.05);
    mesh(head, torus(0.235, 0.025), hm, 0, 0.03, 0, Math.PI / 2, 0, 0, 1, 1.05, 1);
    mesh(head, sph(0.06, 10, 8), MS(0xf2c35b), 0, 0.22, -0.02, 0, 0, 0, 0.45, 0.9, 2.6);
  }
  if (o.hat === 'pointy') { mesh(head, cone(0.25, 0.55, 16), MS(o.hatc), 0, 0.38, -0.03, -0.22); mesh(head, cyl(0.36, 0.36, 0.03, 20), MS(o.hatc), 0, 0.13, 0); }
  if (o.hat === 'hood') {
    mesh(head, sph(0.255, 16, 12), MS(o.hatc), 0, 0.04, -0.05, 0, 0, 0, 1, 1.05, 1.05);
    mesh(head, sph(0.19, 14, 10), sk, 0, 0, 0.09);
    for (const e of eyes) e.position.z = 0.265;
  }
  // arms: shoulder -> elbow -> hand
  const arms = [], elbows = [];
  for (const s of [-1, 1]) {
    mesh(torso, sph(0.1, 12, 9), tun, s * 0.29 * W, 0.64, 0);
    const sh = pivot(torso, s * 0.33 * W, 0.66, 0); sh.rotation.z = s * 0.08;
    mesh(sh, cap(0.075 * W, 0.2), tun, 0, -0.15, 0);
    const el = pivot(sh, 0, -0.31, 0); mesh(el, cap(0.064 * W, 0.18), s < 0 && o.cape ? tun : tun, 0, -0.12, 0);
    mesh(el, sph(0.07, 12, 9), sk, 0, -0.29, 0.01, 0, 0, 0, 0.9, 1.05, 1);
    arms.push(sh); elbows.push(el);
  }
  return gearUp(o, { root, body, hips, torso, head, legs, knees, arms, elbows, hands: elbows, back: torso });
}
// what someone holds and carries, the same for both kinds of body
function gearUp(o, J) {
  const { root, body, hips, head, legs, knees } = J, torso = J.back, [armL, armR] = J.arms, [elL, elR] = J.hands;
  let weapon = null;
  const lc0 = o.flameC || 0xffb04a, WB = equip(o, elR, elL, torso); weapon = WB.weapon; o = WB.look;
  if (o.sword && !WB) {
    // held in the right hand, blade pointing forward and up, edge toward the target
    weapon = pivot(elR, 0, -0.29, 0.02); weapon.rotation.x = 1.15;
    const hilt = MS(0x5a3a22), gold = MS(0xc9a45e);
    mesh(weapon, cyl(0.03, 0.03, 0.2, 8), hilt, 0, 0.0, 0);
    mesh(weapon, sph(0.045, 10, 8), gold, 0, -0.12, 0);
    mesh(weapon, cap(0.035, 0.26, 8), gold, 0, 0.12, 0, 0, 0, Math.PI / 2);
    const bm = o.glow ? MB(o.bladeC) : MS(o.bladeC || 0xdde4ea);
    mesh(weapon, cyl(0.055, 0.045, 0.9, 4), bm, 0, 0.59, 0, 0, Math.PI / 4, 0, 1, 1, 0.28);
    mesh(weapon, cone(0.045, 0.16, 4), bm, 0, 1.12, 0, 0, Math.PI / 4, 0, 1, 1, 0.28);
  }
  if (o.shield) {
    const sh = pivot(elL, -0.07, -0.14, 0.1); sh.rotation.y = -0.25;
    mesh(sh, sph(0.34, 18, 10), MS(o.shield), 0, 0, 0, Math.PI / 2, 0, 0, 1, 0.16, 1);
    mesh(sh, torus(0.33, 0.03), MS(0x8a6a3a), 0, 0, 0.0);
    mesh(sh, sph(0.09, 10, 8), MS(0xc9a45e), 0, 0, 0.05, 0, 0, 0, 1, 1, 0.6);
  }
  let pole = WB ? WB.pole : null;
  if (o.staff) { pole = pivot(elR, 0, -0.29, 0.04); mesh(pole, cyl(0.035, 0.03, 2.0, 8), MS(0x6b4a2b), 0, 0.35, 0); mesh(pole, blob(0.12, 1), MB(0x9fdcff), 0, 1.4, 0); }
  if (o.pole) { pole = pivot(elR, 0, -0.29, 0.04); mesh(pole, cyl(0.03, 0.03, 2.4, 8), MS(0x6b4a2b), 0, 0.62, 0); mesh(pole, sph(0.1, 12, 9), MB(0xffd36a), 0, 1.86, 0.08, 0, 0, 0, 1, 1.2, 1); mesh(pole, cone(0.12, 0.1, 10), MS(0x2a2018), 0, 1.99, 0.08); }
  if (o.skullStaff && !WB) {
    pole = pivot(elR, 0, -0.29, 0.04); const wood = MS(o.staffC || 0x4a3a2e), bone = MS(0xe6dfc8);
    mesh(pole, cyl(0.035, 0.028, 2.0, 8), wood, 0, 0.3, 0);
    for (const s of [-1, 1]) mesh(pole, cone(0.035, 0.32, 6), bone, s * 0.08, 1.38, 0, 0, 0, s * -0.5);
    mesh(pole, sph(0.13, 14, 10), bone, 0, 1.42, 0, 0, 0, 0, 1, 1.05, 1.05); mesh(pole, sph(0.09, 12, 8), bone, 0, 1.33, 0.05, 0, 0, 0, 1, 0.6, 1);
    for (const s of [-1, 1]) mesh(pole, sph(0.032, 8, 6), MB(o.glowC || 0x7dff9a), s * 0.045, 1.44, 0.11);
    mesh(pole, blob(0.07, 1), MB(o.glowC || 0x7dff9a), 0, 1.62, 0);
  }
  let lantern = WB.lantern || null;
  if (lantern) { // a warm glow round the flame, flickering like a real one
    const hs = new THREE.Sprite(lanternGlowMat(lc0)); hs.position.set(0, -0.3, 0); hs.scale.setScalar(0.85); hs.renderOrder = 5; lantern.add(hs);
    hs.onBeforeRender = () => { const t = performance.now() * 0.001; hs.material.opacity = 0.5 + 0.08 * Math.sin(t * 9.3) + 0.05 * Math.sin(t * 15.7); };
  }
  if (o.handLantern) {
    // a lantern held in the left hand on a short chain: it hangs straight down whatever the arm does
    lantern = pivot(elL, 0, -0.3, 0.04);
    const iron = MS(0x2e2620), brass = MS(o.lanternC || 0xc9a45e), lc = o.flameC || 0xffb04a;
    mesh(lantern, torus(0.05, 0.012), iron, 0, -0.03, 0, Math.PI / 2);
    mesh(lantern, cyl(0.008, 0.008, 0.12, 4), iron, 0, -0.1, 0);
    mesh(lantern, cone(0.13, 0.1, 8), brass, 0, -0.18, 0);
    mesh(lantern, cyl(0.1, 0.1, 0.03, 8), brass, 0, -0.24, 0);
    mesh(lantern, cyl(0.085, 0.085, 0.22, 10, true), GLASS, 0, -0.36, 0);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; mesh(lantern, cyl(0.009, 0.009, 0.24, 4), brass, Math.sin(a) * 0.09, -0.36, Math.cos(a) * 0.09); }
    mesh(lantern, sph(0.055, 10, 8), MB(lc), 0, -0.37, 0, 0, 0, 0, 1, 1.5, 1);
    mesh(lantern, sph(0.03, 8, 6), MB(0xfff4c0), 0, -0.36, 0);
    mesh(lantern, cyl(0.11, 0.09, 0.04, 8), brass, 0, -0.49, 0);
    { // Dec 25: a warm glow around the lantern that flickers like a real flame
      const hs = new THREE.Sprite(lanternGlowMat(lc)); hs.position.set(0, -0.36, 0); hs.scale.setScalar(0.85); hs.renderOrder = 5; lantern.add(hs);
      hs.onBeforeRender = () => { const t = performance.now() * 0.001; hs.material.opacity = 0.5 + 0.08 * Math.sin(t * 9.3) + 0.05 * Math.sin(t * 15.7); }; }
  }
  let handBow = WB ? WB.handBow : null, backBow = WB ? WB.backBow : null;
  if (o.handBow && !WB) {
    // held in the left hand: limbs run up and down when the arm is raised to aim, belly facing the target
    handBow = pivot(elL, 0, -0.29, 0.03);
    const bw = MS(o.bowC || 0x6b4a2b), r = 0.55, d = 0.2;
    mesh(handBow, torus(r, 0.028, Math.PI), bw, 0, d, 0, 0, Math.PI / 2, Math.PI, 1, d / r, 1);
    mesh(handBow, cyl(0.006, 0.006, 2 * r, 4), MB(0xeae2c8), 0, d, 0, Math.PI / 2);
    mesh(handBow, cyl(0.04, 0.04, 0.16, 8), MS(0x3a2414), 0, 0, 0, Math.PI / 2);
    handBow.visible = false;
    backBow = pivot(torso, -0.02, 0.42, -0.24); backBow.rotation.z = 0.55;
    mesh(backBow, torus(r, 0.026, Math.PI), bw, 0, 0, 0, 0, 0, -Math.PI / 2, d / r * 1.6, 1, 1);
  }
  if (o.quiver) { const q = pivot(torso, 0.12, 0.4, -0.26); q.rotation.z = -0.35; q.rotation.x = -0.15; mesh(q, cyl(0.08, 0.07, 0.55, 10), MS(0x5a3a22), 0, 0, 0); for (let i = 0; i < 4; i++) mesh(q, cone(0.035, 0.12, 4), MS([0xd84a3a, 0xf0e6c8, 0xd84a3a, 0xf0e6c8][i]), (i % 2 - 0.5) * 0.05, 0.34, (i < 2 ? -0.5 : 0.5) * 0.04); }
  if (o.bow) { const b = pivot(torso, 0, 0.45, -0.22); b.rotation.z = 0.6; mesh(b, torus(0.55, 0.025, Math.PI), MS(0x6b4a2b), 0, 0, 0, 0, 0, -Math.PI / 2); }
  root.userData.p = { body, legL: legs[0], legR: legs[1], kneeL: knees[0], kneeR: knees[1], armL, armR, elL: J.elbows[0], elR: J.elbows[1], torso: J.torso, head, hips, weapon, pole, handBow, backBow, lantern };
  if (handBow) root.userData.bow = true; if (o.skullStaff || (WB && WB.t === 'staff')) root.userData.caster = true;
  root.userData.h = 1.85;
  return optimize(root, null);
}

// Dec 30: a blow is raised, cut and let go. The cut itself: where arm, elbow, upper body, wrist and turn are at each moment. side 0 down from above, 1 across, 2 once right round
export const CUT = [[0.38, 0.6], [0.38, 0.6], [0.2, 0.86]], REST_W = 1.15;
const CUTS = [[-2.7, -1.25, 0.35, 0, 0, 0.55, -0.15, -0.55, 0, 0], [-1.05, -0.6, -1.05, 1.0, 0, -1.2, -0.1, 1.0, 1.45, 0], [-1.25, -0.12, -0.2, 1.5, 0, -1.25, -0.12, 0.2, 1.5, Math.PI * 2]];
export function cutAt(side, k, out = []) { const c = CUTS[side], e = side === 2 ? k : ease(k); for (let i = 0; i < 5; i++) out[i] = c[i] + (c[i + 5] - c[i]) * e; return out; }
const CP = [];
export function animHuman(g, s, dt) {
  const p = g.userData.p; if (!p) return;
  const k = Math.min(1, dt * 10);
  s.sm = lerp(s.sm || 0, s.ride ? 0 : s.speed, Math.min(1, dt * 8));
  const sp = Math.min(1, s.sm / 5);
  s.ph = (s.ph || 0) + dt * (3.2 + s.sm * 1.45);
  s.t = (s.t || 0) + dt;
  const sn = Math.sin(s.ph), cs = Math.cos(s.ph);
  // legs with knee bend on the forward swing
  p.legL.rotation.x = sn * 0.62 * sp; p.legR.rotation.x = -sn * 0.62 * sp;
  p.kneeL.rotation.x = sp * (0.12 + 0.95 * Math.max(0, -cs)); p.kneeR.rotation.x = sp * (0.12 + 0.95 * Math.max(0, cs));
  // body bob, sway, forward lean and idle breathing
  p.body.position.y = (Math.abs(sn) * 0.06 - 0.025) * sp;
  p.hips.rotation.y = sn * 0.12 * sp;
  const lean = 0.1 * sp, breath = Math.sin(s.t * 2.1) * (1 - sp);
  p.torso.rotation.x = lerp(p.torso.rotation.x, lean + breath * 0.015, k);
  p.torso.rotation.z = -sn * 0.035 * sp;
  p.torso.scale.y = 1 + breath * 0.012;
  if (g.userData.cape) g.userData.cape.rotation.x = lerp(g.userData.cape.rotation.x, 0.08 + sp * 0.4 + Math.sin(s.ph * 0.5 + 1) * 0.06 * sp + Math.sin(s.t * 1.3) * 0.02, k);
  // left arm swings against the right leg
  let al = -sn * 0.55 * sp + Math.sin(s.t * 2.1 + 0.5) * 0.03 * (1 - sp), ell = -(0.25 + 0.3 * sp);
  if (s.cast > 0) { const c = ease(Math.min(1, s.cast * 3)); if (g.userData.bow) { al = lerp(al, -1.5, c); ell = lerp(ell, -0.05, c); p.armL.rotation.z = lerp(p.armL.rotation.z, 0.12, k); } else if (g.userData.caster) { al = lerp(al, -1.75, c); ell = lerp(ell, -0.15, c); p.armL.rotation.z = lerp(p.armL.rotation.z, 0.1, k); } else { al = lerp(al, -2.5, c); ell = lerp(ell, -0.2, c); p.armL.rotation.z = lerp(p.armL.rotation.z, -0.35, k); } }
  else p.armL.rotation.z = lerp(p.armL.rotation.z, -0.08, k);
  p.armL.rotation.x = lerp(p.armL.rotation.x, al, Math.min(1, dt * 14)); p.elL.rotation.x = lerp(p.elL.rotation.x, ell, Math.min(1, dt * 14));
  // right arm: walk swing, or an eased overhead chop when attacking
  let ar = sn * 0.45 * sp + Math.sin(s.t * 2.1) * 0.03 * (1 - sp), er = -(0.35 + 0.2 * sp), tw = 0;
  if (g.userData.fixedArm) { ar = -0.3 + Math.sin(s.t * 0.9) * 0.04; er = -0.55; }
  if (p.handBow) { const on = s.cast > 0 || s.aim > 0; p.handBow.visible = on; p.backBow.visible = !on; }
  if (g.userData.bow && s.cast > 0) { const c = ease(Math.min(1, s.cast * 3)); ar = lerp(ar, -1.45, c); er = lerp(er, -1.75, c); }
  if (g.userData.caster && s.cast > 0 && s.cast2) { const c = ease(Math.min(1, s.cast * 3)); ar = lerp(ar, -2.2, c); er = lerp(er, -0.3, c); }
  let snap = false, wr = 0, turn = 0;
  if (s.atk > 0) {
    const t = 1 - s.atk / s.atkDur;
    const sd = s.side || 0, [A, B] = CUT[sd], c = cutAt(sd, t < A ? 0 : t < B ? (t - A) / (B - A) : 1, CP), e = t < A ? ease(t / A) : t < B ? 1 : 1 - ease((t - B) / (1 - B));
    ar = lerp(ar, c[0], e); er = lerp(er, c[1], e); tw = c[2] * e; wr = c[3] * e; turn = c[4]; snap = t >= A && t < B;
    p.torso.rotation.y = tw;
  } else p.torso.rotation.y = lerp(p.torso.rotation.y, 0, k);
  const ka = snap ? 1 : Math.min(1, dt * 16);
  p.armR.rotation.x = lerp(p.armR.rotation.x, ar, ka); p.elR.rotation.x = lerp(p.elR.rotation.x, er, ka);
  if (p.weapon) p.weapon.rotation.x = REST_W + wr; if (turn || s.trn) { p.body.rotation.y = turn; s.trn = turn; }
  if (p.pole) p.pole.rotation.x = -(p.armR.rotation.x + p.elR.rotation.x);
  if (p.lantern) { const tx = -(p.armL.rotation.x + p.elL.rotation.x + p.torso.rotation.x); p.lantern.rotation.x = tx + Math.sin(s.t * 3.1) * 0.06 + Math.sin(s.ph || 0) * 0.12 * sp; p.lantern.rotation.z = -p.armL.rotation.z; }
  // head: idle look-around, steady while walking
  p.head.rotation.y = lerp(p.head.rotation.y, s.idle ? Math.sin(s.idle * 0.5) * 0.3 : -p.torso.rotation.y * 0.5, Math.min(1, dt * 4));
  p.head.rotation.x = -p.torso.rotation.x * 0.6;
  // jump: knees tuck and arms lift while in the air, a small crouch on landing
  s.airB = lerp(s.airB || 0, s.air > 0 ? 1 : 0, Math.min(1, dt * (s.air > 0 ? 18 : 10)));
  if (s.airB > 0.01) {
    const b = s.airB, up = s.air || 0;
    p.legL.rotation.x = lerp(p.legL.rotation.x, -0.75, b); p.legR.rotation.x = lerp(p.legR.rotation.x, 0.15 + 0.2 * up, b);
    p.kneeL.rotation.x = lerp(p.kneeL.rotation.x, 1.25, b); p.kneeR.rotation.x = lerp(p.kneeR.rotation.x, 0.55 + 0.4 * (1 - up), b);
    if (!(s.atk > 0)) { p.armR.rotation.x = lerp(p.armR.rotation.x, -0.9, b * 0.6); p.armR.rotation.z = lerp(p.armR.rotation.z || 0, 0.25, b * 0.6); }
    else p.armR.rotation.z = lerp(p.armR.rotation.z || 0, 0, k);
    if (!(s.cast > 0)) p.armL.rotation.z = lerp(p.armL.rotation.z, -0.45, b * 0.6);
    p.torso.rotation.x = lerp(p.torso.rotation.x, 0.18, b);
    p.body.position.y = 0;
  } else if (p.armR.rotation.z) p.armR.rotation.z = lerp(p.armR.rotation.z, 0, k);
  if (s.land > 0) { const c = Math.sin((1 - s.land / 0.22) * Math.PI); p.body.position.y -= 0.14 * c; p.kneeL.rotation.x += 0.5 * c; p.kneeR.rotation.x += 0.5 * c; p.legL.rotation.x -= 0.25 * c; p.legR.rotation.x -= 0.25 * c; }
  if (s.ride) { // sitting astride the steed: thighs forward and out, knees bent, a gentle bob with the gait
    p.legL.rotation.x = -1.25; p.legR.rotation.x = -1.25; p.legL.rotation.z = -0.38; p.legR.rotation.z = 0.38; p.kneeL.rotation.x = 1.35; p.kneeR.rotation.x = 1.35;
    p.body.position.y = 0; p.hips.rotation.y = 0; p.torso.rotation.z = 0;
  } else if (p.legL.rotation.z) { p.legL.rotation.z = 0; p.legR.rotation.z = 0; }
  if (g.userData.skirt) deformSkirt(g.userData.skirt, p);
}

const RARC = [0x7a5a3a, 0x7a5a3a, 0x3e7d4a, 0x3a5fa8, 0x7d4ab0];
export function heroLook(eq) {
  const ar = eq.a ? eq.a.r : 1, wr = eq.w ? eq.w.r : 1;
  return { tunic: [0x4a3a2a, 0x5a4a32, 0x3f6b3a, 0x34548a, 0x5a3a7a][ar], plate: ar >= 2 ? [0, 0, 0x9aa4ad, 0xb8c4d0, 0xd6c27a][ar] : null, legs: 0x3a3024, skin: 0xe8b48a, helm: 0x9aa4ad, sword: true, shield: [0x7a5a3a, 0x7a5a3a, 0x3e6b8a, 0x2f4fa0, 0x6a3aa0][Math.max(ar, wr)], cape: [0x6a2a2a, 0x6a2a2a, 0x2f6a3a, 0x2a4a8a, 0x4a2a7a][ar], lamp: true, bladeC: [0xdde4ea, 0xdde4ea, 0xc8f0d0, 0xa8d0ff, 0xd8b0ff][wr], glow: wr >= 3 };
}
// a hero's clothes come from who they are; the weapon comes from their main talent tree
export function heroLookFor(look, style, eq, app) {
  const ar = eq.a ? eq.a.r : 1, wr = eq.w ? eq.w.r : 1;
  let o;
  if (look === 'barrow') o = { robe: true, tunic: [0x2e2638, 0x2e2638, 0x2a3a2e, 0x262e4a, 0x3a2450][ar], legs: 0x1e1a24, boot: 0x1a1612, skin: 0xcdbfae, eyeGlow: 0x8dffaa, hat: 'hood', hatc: [0x241c2c, 0x241c2c, 0x1e2e22, 0x1c2440, 0x2e1a40][ar], cape: [0x1e1826, 0x1e1826, 0x1c2a1e, 0x182038, 0x2a1638][ar], lamp: true, lampC: 0x8dffaa };
  else if (look === 'scout') o = { tunic: [0x6a5434, 0x6a5434, 0x4a6a34, 0x3a5a6a, 0x5a3a6a][ar], legs: 0x3a3024, skin: 0xd9a77e, hat: 'hood', hatc: [0x3e5a2c, 0x3e5a2c, 0x2f6a3a, 0x2a4a6a, 0x4a2a6a][ar], cape: [0x2f4a24, 0x2f4a24, 0x2a5a2e, 0x24406a, 0x40245a][ar], lamp: true };
  else if (look === 'paladin') { o = heroLook(eq); delete o.sword; delete o.shield; delete o.bladeC; delete o.glow; Object.assign(o, { tunic: [0x7a2a1e, 0x8a3a22, 0x8a4a1e, 0x7a3a5a, 0x6a2a6a][ar], cape: [0xc46a2a, 0xc46a2a, 0xd08a2a, 0xc45a3a, 0xb04a8a][ar], plate: ar >= 2 ? [0, 0, 0xc9b07a, 0xdcc48a, 0xf0d890][ar] : null, skin: 0xd9a080, lampC: 0xff9a3a }); }
  else { o = heroLook(eq); delete o.sword; delete o.shield; delete o.bladeC; delete o.glow; }
  if (app) applyApp(o, app, ar);
  // Dec 23: the weapon in the hand is drawn from the weapon itself (its kind, shape and colour come from its name)
  const TT = { valor: 'sword', grave: 'staff', thorn: 'bow', ember: 'mace' }[style] || 'sword';
  o.wart = weaponArt(eq.w && (!eq.w.t || eq.w.t === TT) ? eq.w : { n: { sword: 'Longsword', staff: 'Skull Staff', bow: 'Recurve Bow', mace: 'Mace' }[TT], r: wr, t: TT }, TT);
  if (style === 'ember') Object.assign(o, { handLantern: true, lamp: false, flameC: [0xffb04a, 0xffb04a, 0xffa040, 0xffd060, 0xff8a6a][wr] });
  else if (style === 'grave') { }
  else if (style === 'thorn') Object.assign(o, { quiver: true });
  else Object.assign(o, { shield: [0x7a5a3a, 0x7a5a3a, 0x3e6b8a, 0x2f4fa0, 0x6a3aa0][Math.max(ar, wr)] });
  return o;
}
export function hero(eq, look, style, app) {
  return humanoid(heroLookFor(app ? APP_OUTFITS[app.lk].look : look || 'warden', style || 'valor', eq, app));
}
// ---------- the hero creator: what a made hero can look like (Dec 23) ----------
export const APP_SKINS = [0xf2cfae, 0xe8b48a, 0xd9a077, 0xc08560, 0x9a6440, 0x74482c, 0x52321e, 0xcdbfae, 0xa8c0a0, 0x9ab0c8];
export const APP_HAIRC = [0x1e1a16, 0x3a2414, 0x6a4022, 0x9a6a3a, 0xd8b46a, 0xe8e2d2, 0x8a8a8a, 0xa83a22, 0x3a5a8a, 0x5a8a4a];
export const APP_CLOTH = [null, 0x7a2a22, 0x2f5a2a, 0x2a3a6a, 0x5a2a6a, 0x6a5a3a, 0x2a2a2e, 0xb8a888, 0x1e5a5a, 0x8a5a1e];
export const APP_OUTFITS = [{ look: 'warden', name: 'Warden' }, { look: 'barrow', name: 'Robed' }, { look: 'scout', name: 'Scout' }, { look: 'paladin', name: 'Crusader' }];
export const APP_BUILDS = ['Slim', 'Standard', 'Broad'];
export const APP_HAIRS = [['none', 'Bald'], ['short', 'Short'], ['long', 'Long'], ['top', 'Topknot'], ['wild', 'Wild'], ['braid', 'Braid']];
export const APP_BEARDS = [[0, 'None'], ['short', 'Trimmed'], ['full', 'Full'], ['long', 'Long']];
export const APP_EYES = [[0x1a1410, 'Dark', 0], [0x3a6aa8, 'Blue', 0], [0x4a7a3a, 'Green', 0], [0x8dffaa, 'Ghostly', 1], [0xffc860, 'Ember', 1], [0x8ad8ff, 'Frost', 1]];
export const APP_HEADS = [['none', 'Bare'], ['hood', 'Hood'], ['helm', 'Helm'], ['pointy', 'Wide hat']];
function applyApp(o, a, ar) {
  delete o.thin; delete o.big; if (a.b === 0) o.thin = true; else if (a.b === 2) o.big = true;
  o.skin = APP_SKINS[a.sk];
  const hs = APP_HAIRS[a.hs][0]; if (hs === 'none') delete o.hair; else { o.hair = APP_HAIRC[a.hc]; o.hairStyle = hs; }
  const bd = APP_BEARDS[a.bd][0]; if (bd) { o.beard = bd; o.beardC = APP_HAIRC[a.hc]; } else delete o.beard;
  const ey = APP_EYES[a.ey]; delete o.eyeGlow; delete o.eyeC; if (ey[2]) o.eyeGlow = ey[0]; else o.eyeC = ey[0];
  const hd = APP_HEADS[a.hd][0], hatc = o.hatc || [0x3e3a2c, 0x3e3a2c, 0x2f5a3a, 0x2a4a6a, 0x4a2a6a][ar];
  delete o.helm; delete o.hat;
  if (hd === 'hood') { o.hat = 'hood'; o.hatc = hatc; } else if (hd === 'helm') o.helm = [0x9aa4ad, 0x9aa4ad, 0x9aa4ad, 0xb8c4d0, 0xd6c27a][ar]; else if (hd === 'pointy') { o.hat = 'pointy'; o.hatc = hatc; }
  const cc = APP_CLOTH[a.cc]; if (cc) { o.tunic = cc; if (o.hat) o.hatc = shade(cc, 0.8); }
}
const shade = (c, f) => (Math.round(((c >> 16) & 255) * f) << 16) | (Math.round(((c >> 8) & 255) * f) << 8) | Math.round((c & 255) * f);
export function bonewalker() {
  const g = humanoid({ thin: true, skin: 0xe6dfc8, tunic: 0xd6ceb4, legs: 0xd8d0b8, boot: 0xcfc6ad, ribs: true, jaw: true, eyeGlow: 0x7dff9a, sword: true, bladeC: 0x9a8a70 });
  return g;
}

// ---------- creatures ----------
function legs4(body, pos, len, rad, mat, foot) {
  return pos.map(([x, y, z]) => { const l = pivot(body, x, y, z); mesh(l, cap(rad, Math.max(0.01, len - rad * 2), 8), mat, 0, -len / 2 + rad * 0.3, 0); if (foot) mesh(l, sph(rad * 1.15, 10, 7), foot, 0, -len + rad * 0.6, rad * 0.4, 0, 0, 0, 1, 0.7, 1.3); return l; });
}
// bigger or recoloured versions of the base creatures
const VARIANT = { ratscrap: ['ratkin', 1], rattunnel: ['ratkin', 1.02], ratsqueak: ['ratkin', 0.95], ratbrute: ['ratkin', 1.35], rathoard: ['ratkin', 1], ratq1: ['ratkin', 1.3], ratq2: ['ratkin', 1.55], ratking: ['ratkin', 1.85], spinnerq: ['spinner', 1.7], palehart: ['stag', 1.3], beetleq: ['beetle', 1.6], bogmaw: ['toad', 2.1], rimealpha: ['frostwolf', 1.35], hoarfang: ['frostwolf', 2.3],
  elk: ['stag', 1.15], snowfox: ['wolf', 0.8], icecrab: ['beetle', 1], glimmerjaw: ['beetle', 1.9], tusker: ['boar', 1.5], tuskerq: ['boar', 2.2], frostweb: ['spinner', 1.15], frostwebq: ['spinner', 2.0], rimeling: ['rootling', 1.05], snowhulk: ['bear', 1.35],
  bogfin: ['lurker', 1.2], gloomtoad: ['toad', 1.3], sludgewisp: ['wisp', 1.1], mudbeetle: ['beetle', 1.3], mudmother: ['beetle', 2.0], mirewolf: ['wolf', 1.1], shambler: ['rootling', 1.6], bogmoth: ['moth', 1.3], stalker: ['bear', 1.2], gloomgullet: ['toad', 2.4], rotheart: ['rootjaw', 1.2],
  // Dec 24: the Sunscar Desert
  jackal: ['wolf', 0.95], ashjackal: ['wolf', 1.0], grinmaw: ['wolf', 1.8], scarab: ['beetle', 1.1], saltcrab: ['beetle', 1.15], saltqueen: ['beetle', 2.1], dustdevil: ['wisp', 1.3], sunwisp: ['wisp', 1.15],
  prowler: ['bear', 1.0], wurmling: ['lurker', 1.1], sandmaw: ['lurker', 2.3], basilisk: ['lurker', 0.95], snapper: ['toad', 1.25], jadeback: ['toad', 2.4], kite: ['moth', 1.25], cliffkite: ['moth', 1.35],
  marrow: ['spinner', 1.1], scorpion: ['scorpion', 1.25], stingmother: ['scorpion', 2.3], shardling: ['rootling', 1.25], glassling: ['rootling', 1.2], tyrant: ['lurker', 3.2],
  icecrawler: ['spinner', 1.25], glacialwisp: ['wisp', 1.2], bloodbat: ['moth', 1.15], gargoyle: ['rootling', 1.35],
  // Dec 24: the dungeons
  murkfin: ['lurker', 1.15], tidewisp: ['wisp', 1.15], eelmother: ['lurker', 2.6], leviathan: ['toad', 3.2], sporeling: ['rootling', 1.2], behemoth: ['rootling', 2.6], rotheartling: ['rootjaw', 1.6],
  mudgrub: ['grubber', 1.0], mudling: ['rootling', 1.2], mudgolem: ['rootling', 2.8], grubqueen: ['beetle', 2.4], vaultscarab: ['beetle', 1.1], gserpent: ['lurker', 2.6],
  harpy: ['moth', 1.4], stormwisp: ['wisp', 1.2], skreela: ['moth', 2.6], thunderhead: ['wisp', 3.0], bonecrawler: ['spinner', 1.1], ossmaw: ['toad', 2.4], colossus: ['rootjaw', 1.7],
  wurmspawn: ['lurker', 1.1], sandling: ['rootling', 1.2], broodmother: ['spinner', 2.4], thrasher: ['lurker', 2.6], elderwurm: ['lurker', 3.4],
  hivedrone: ['scorpion', 1.1], hivewasp: ['moth', 1.2], hiveguard: ['scorpion', 2.4], venomweaver: ['spinner', 2.4], empress: ['scorpion', 3.0] };
const PAL = {
  // the rat kobolds: fur, cloth, and what each one carries
  ratscrap: { fur: 0x6e6258, belly: 0xa89a8a, cloth: 0x7a4a2a, gear: 'dagger' }, rattunnel: { fur: 0x5e5248, belly: 0x9a8a78, cloth: 0x5a5a4a, gear: 'pick', helm: 0x8a7a5a },
  ratsqueak: { fur: 0x8a8278, belly: 0xc0b4a4, cloth: 0x3a5a4a, gear: 'staff', hood: 0x2a4a3a, orb: 0x7affa0 }, ratbrute: { fur: 0x4e443c, belly: 0x8a7a6a, cloth: 0x6a2a22, gear: 'club', helm: 0x6a6a72, fat: true },
  rathoard: { fur: 0x7a6a50, belly: 0xb4a488, cloth: 0x8a6a3a, gear: 'claws', sack: 0x9a7a4a }, ratq1: { fur: 0x3a3a40, belly: 0x8a8a90, cloth: 0x2a2a3a, gear: 'rapier', cape: 0x4a1a3a },
  ratq2: { fur: 0xb0aaa0, belly: 0xdcd4c8, cloth: 0x6a4a6a, gear: 'staff', hood: 0x5a3a5a, orb: 0xff8ad0, fat: true, shawl: 0x8a6a8a },
  ratking: { fur: 0x6a5a4e, belly: 0xc8b89c, cloth: 0x7a1e1e, gear: 'sceptre', cape: 0x9a1a1a, crown: 0xffcc33, fat: true },
  palehart: { fur: 0xe8e2d4, dark: 0xb8ae9a, light: 0xffffff, horn: 0xbfe6ff },
  spinnerq: { shell: 0x3a2a4a, mark: 0xff5ad0 },
  beetleq: { shell: 0x7a2a5a, stripe: 0xffc040 },
  bogmaw: { sk: 0x4a5a3a, spot: 0x2a3420, bel: 0x9a9a6a },
  rimealpha: { fur: 0x9aa8b4, dark: 0x4a5866, light: 0xe8f0f4, thorn: 0x7ac8ff, eye: 0x7ae8ff },
  hoarfang: { fur: 0xeef4f8, dark: 0x8aa0b0, light: 0xffffff, thorn: 0x9ae0ff, eye: 0x5ad8ff },
  elk: { fur: 0xc8c0b0, dark: 0x7a6e60, light: 0xf2f0ea, horn: 0xd8ecff },
  snowfox: { fur: 0xf0f2f4, dark: 0xa8b0b8, light: 0xffffff, thorn: 0xc8d4dc, eye: 0x6ad0ff },
  icecrab: { shell: 0x6aa8c8, stripe: 0xe0f6ff }, glimmerjaw: { shell: 0x3a7aa8, stripe: 0x9af0ff },
  tusker: { fur: 0x8a6a4a, dark: 0x4a3626, snout: 0x9a7a6a, tusk: 0xfff6e0 }, tuskerq: { fur: 0xb8b0a4, dark: 0x5a524a, snout: 0x8a7a70, tusk: 0xffffff },
  frostweb: { shell: 0xcfe0ea, mark: 0x5ac8ff }, frostwebq: { shell: 0x9ab8d0, mark: 0x2a8aff },
  rimeling: { bark: 0x8a9aa8, lf: 0xdceaf4, lf2: 0xa8d8f0, eye: 0x7ae0ff }, snowhulk: { fur: 0xeef2f4, dark: 0x8090a0, frost: 0x8ad0ff },
  bogfin: { sk: 0x3a4a30, spot: 0x1e2a18, bel: 0x7a7a50 }, gloomtoad: { sk: 0x4a3a52, spot: 0x2a2030, bel: 0x8a7a7a },
  sludgewisp: { core: 0xd8ffb0, glow: 0x8ac83a }, mudbeetle: { shell: 0x4a3a24, stripe: 0x8a9a3a }, mudmother: { shell: 0x3a2e1a, stripe: 0xb0d040 },
  mirewolf: { fur: 0x4a4a38, dark: 0x2a2a1e, light: 0x6a6a50, thorn: 0x5a7a2a, eye: 0xc8ff4a },
  shambler: { bark: 0x3e3a24, lf: 0x4a5a22, lf2: 0x6a5a2a, eye: 0xd8ff5a }, bogmoth: { fz: 0x4a4a3a, wing: 0x3a4a2a, spot: 0xc8ff5a },
  stalker: { fur: 0x4a5a32, dark: 0x2a3220, frost: 0x7a9a3a }, gloomgullet: { sk: 0x3a2a40, spot: 0x1a1222, bel: 0x6a5a5a },
  rotheart: { bark: 0x3a3020, bark2: 0x2a2216, moss: 0x5a7a22, glow: 0x9aff3a, eye: 0xe0ff6a },
  jackal: { fur: 0xc8a068, dark: 0x6a4a2a, light: 0xe8d0a0, thorn: 0x8a5a2a, eye: 0xffc040 }, ashjackal: { fur: 0x7a7470, dark: 0x3a3634, light: 0xa8a29c, thorn: 0x5a3a2a, eye: 0xff6a3a },
  grinmaw: { fur: 0xa87a48, dark: 0x4a2a18, light: 0xd8b880, thorn: 0x6a2a1a, eye: 0xff4a2a },
  scarab: { shell: 0xb8902a, stripe: 0x3ad0a0 }, saltcrab: { shell: 0xe0dcd4, stripe: 0xa8c8d8 }, saltqueen: { shell: 0xf4f0ea, stripe: 0x6ab0d8 },
  dustdevil: { core: 0xf0e0b8, glow: 0xc8a870 }, sunwisp: { core: 0xffffd0, glow: 0xff9a2a },
  prowler: { fur: 0xd8b070, dark: 0x8a6030, frost: 0xb07a38 }, wurmling: { sk: 0xa84a2a, spot: 0x6a2a18, bel: 0xd89a6a }, sandmaw: { sk: 0x8a3a20, spot: 0x4a1a10, bel: 0xd8a070 },
  basilisk: { sk: 0x6a8a4a, spot: 0x3a4a2a, bel: 0xc8c08a }, snapper: { sk: 0x5a7a52, spot: 0x2a4a2a, bel: 0xd8d0a0 }, jadeback: { sk: 0x2a8a6a, spot: 0x1a4a3a, bel: 0xb8d8a0 },
  kite: { fz: 0x5a4a3a, wing: 0x3a2e24, spot: 0xd8c8a8 }, cliffkite: { fz: 0x6a2a1a, wing: 0x9a3a22, spot: 0xffd060 },
  marrow: { shell: 0xe8e0cc, mark: 0xb8a888 }, scorpion: { shell: 0xb04a26, dark: 0x5a1e10, tip: 0xffc850 }, stingmother: { shell: 0x7a1a22, dark: 0x3a0a10, tip: 0xff8a3a, eye: 0xff3a2a },
  shardling: { bark: 0xa8502a, lf: 0xd87a3a, lf2: 0xe8a050, eye: 0xffd040 }, glassling: { bark: 0x4a7a8a, lf: 0x9ae8f0, lf2: 0xd8fcff, eye: 0xff9a3a },
  tyrant: { sk: 0x5a3a2a, spot: 0xff7a2a, bel: 0xd8a868 },
  murkfin: { sk: 0x2a5a5a, spot: 0x1a3a3a, bel: 0x7aa8a0 }, tidewisp: { core: 0xd8fff8, glow: 0x3ad8c8 }, eelmother: { sk: 0x2a6a4a, spot: 0x1a3a2a, bel: 0x9ac8a0 }, leviathan: { sk: 0x1e3a5a, spot: 0x0e1e30, bel: 0x5a8aa8 },
  sporeling: { bark: 0x5a5a3a, lf: 0xc8a8d8, lf2: 0x8a6aa8, eye: 0xd8ff5a }, behemoth: { bark: 0x4a4a2a, lf: 0xb8889a, lf2: 0x7a5a8a, eye: 0xffe05a }, rotheartling: { bark: 0x3a2a1a, bark2: 0x2a1e12, moss: 0x7a4aa8, glow: 0xd87aff, eye: 0xffd0ff },
  mudling: { bark: 0x5a4430, lf: 0x6a5438, lf2: 0x7a6040, eye: 0xffd040 }, mudgolem: { bark: 0x4a3a28, lf: 0x5a4632, lf2: 0x6a5238, eye: 0xff8a3a }, grubqueen: { shell: 0xd8c8a0, stripe: 0x8a6a3a },
  vaultscarab: { shell: 0xe8b830, stripe: 0x3ad0e0 }, gserpent: { sk: 0xd8a830, spot: 0x8a5a10, bel: 0xffe8a0 },
  harpy: { fz: 0x6a6a8a, wing: 0x4a4a6a, spot: 0xbfe0ff }, stormwisp: { core: 0xffffff, glow: 0x6ab0ff }, skreela: { fz: 0x5a4a7a, wing: 0x3a2a5a, spot: 0xffe060 }, thunderhead: { core: 0xe8f4ff, glow: 0x3a4a8a },
  bonecrawler: { shell: 0xe8e0cc, mark: 0x9aff9a }, ossmaw: { sk: 0xd8ccb0, spot: 0x8a8070, bel: 0xf0e8d8 }, colossus: { bark: 0xe0d8c4, bark2: 0xc8bca4, moss: 0x8a8070, glow: 0x9aff9a, eye: 0xd8ffd8 },
  wurmspawn: { sk: 0xb8502a, spot: 0x6a2a14, bel: 0xe8a07a }, sandling: { bark: 0xc8744a, lf: 0xd88a5a, lf2: 0xe8a070, eye: 0xffd040 }, broodmother: { shell: 0x8a2a14, mark: 0xffa040 }, thrasher: { sk: 0x9a3a1a, spot: 0x4a1a0a, bel: 0xd8946a }, elderwurm: { sk: 0x7a2a14, spot: 0xff6a2a, bel: 0xe8b07a },
  hivedrone: { shell: 0xc88a20, dark: 0x5a3a0a, tip: 0xffe060 }, hivewasp: { fz: 0xd8a020, wing: 0xffe8a0, spot: 0x2a1a0a }, hiveguard: { shell: 0xa86a14, dark: 0x4a2a08, tip: 0xffd040 }, venomweaver: { shell: 0x8a5a10, mark: 0x9aff3a }, empress: { shell: 0xe8b830, dark: 0x6a4a10, tip: 0xff6a2a, eye: 0xff2a2a },
  icecrawler: { shell: 0xd8e8f2, mark: 0x7ad8ff }, glacialwisp: { core: 0xeefcff, glow: 0x7ad8ff }, bloodbat: { fz: 0x2a1a20, wing: 0x5a1a24, spot: 0xff3a4a }, gargoyle: { bark: 0x5a5a64, lf: 0x7a7a86, lf2: 0x4a4a54, eye: 0xff4a4a },
  frostwolf: { fur: 0xd0d8dc, dark: 0x7a8a94, light: 0xf4f8fa, thorn: 0xa8e0ff, eye: 0x8ae8ff },
};
export function creature(kind0) {
  const v = VARIANT[kind0], kind = v ? v[0] : kind0, C = PAL[kind0] || PAL[kind] || {};
  const root = new THREE.Group(), body = pivot(root, 0, 0, 0), u = {};
  if (kind === 'boar') {
    const fur = MS(C.fur || 0x7a5235), dark = MS(C.dark || 0x3b2a1c), snout = MS(C.snout || 0xb07a66), tusk = MS(C.tusk || 0xf0ead8);
    mesh(body, sph(0.6, 16, 12), fur, 0, 0.8, -0.05, 0, 0, 0, 0.82, 0.72, 1.2);
    mesh(body, sph(0.45, 14, 10), fur, 0, 0.85, 0.38, 0, 0, 0, 0.95, 0.9, 0.8);
    const head = pivot(body, 0, 0.76, 0.72); u.head = head;
    mesh(head, sph(0.3, 14, 10), fur, 0, 0, 0.1, 0, 0, 0, 0.9, 0.85, 1.05);
    mesh(head, cyl(0.13, 0.16, 0.24, 14), snout, 0, -0.07, 0.42, Math.PI / 2 + 0.15);
    for (const s of [-1, 1]) {
      mesh(head, sph(0.025, 6, 5), dark, s * 0.05, -0.04, 0.55);
      mesh(head, cone(0.04, 0.26, 8), tusk, s * 0.15, -0.05, 0.4, -0.5, 0, s * -0.35);
      mesh(head, cone(0.08, 0.2, 8), fur, s * 0.18, 0.25, 0.02, -0.4, 0, s * 0.35, 1, 1, 0.5);
      mesh(head, sph(0.035, 8, 6), MB(0x120a06), s * 0.12, 0.08, 0.33);
    }
    for (let i = 0; i < 7; i++) mesh(body, cone(0.06, 0.3, 6), dark, (i % 2 ? 0.05 : -0.05), 1.27 - Math.abs(i - 3) * 0.045, 0.55 - i * 0.17, -0.75);
    const tail = pivot(body, 0, 0.95, -0.72); mesh(tail, torus(0.07, 0.018, 4.5), dark, 0, 0, 0, 0, Math.PI / 2, 0); u.tail = tail;
    u.legs = legs4(body, [[-0.27, 0.56, 0.42], [0.27, 0.56, 0.42], [-0.27, 0.56, -0.45], [0.27, 0.56, -0.45]], 0.56, 0.095, fur, dark);
    root.userData.h = 1.3; root.userData.top = 1.5;
  } else if (kind === 'grubber') {
    const sk = MS(0x6f8c4c), belly = MS(0x9aab6a), sack = MS(0xc2a36a);
    mesh(body, sph(0.42, 14, 11), sk, 0, 0.62, 0, 0.3, 0, 0, 1, 0.95, 0.9); mesh(body, sph(0.32, 14, 10), belly, 0, 0.56, 0.15);
    const head = pivot(body, 0, 1.02, 0.15); u.head = head;
    mesh(head, sph(0.32, 16, 12), sk, 0, 0, 0, 0, 0, 0, 1.05, 0.95, 1);
    for (const s of [-1, 1]) {
      mesh(head, cone(0.12, 0.5, 10), sk, s * 0.36, 0.12, 0, 0, 0, s * -1.3, 1, 1, 0.55);
      mesh(head, sph(0.07, 10, 8), MB(0xffe066), s * 0.12, 0.07, 0.27); mesh(head, sph(0.03, 6, 5), MB(0x1a1a0a), s * 0.12, 0.07, 0.33);
    }
    mesh(head, sph(0.08, 10, 8), MS(0x8aa860), 0, -0.04, 0.3, 0, 0, 0, 0.9, 0.8, 1.3);
    mesh(head, torus(0.11, 0.015, Math.PI), MB(0x2a2010), 0, -0.13, 0.25, 0.3, 0, Math.PI);
    mesh(body, sph(0.3, 14, 10), sack, 0, 0.9, -0.36, 0, 0, 0, 1, 1.05, 0.9); mesh(body, cyl(0.07, 0.11, 0.12, 10), MS(0x8a6a3a), 0, 1.2, -0.36);
    u.arms = [pivot(body, -0.36, 0.82, 0.05), pivot(body, 0.36, 0.82, 0.05)]; for (const a of u.arms) { mesh(a, cap(0.055, 0.3, 8), sk, 0, -0.2, 0); mesh(a, sph(0.07, 8, 6), sk, 0, -0.4, 0); }
    u.legs = legs4(body, [[-0.16, 0.34, 0], [0.16, 0.34, 0]], 0.34, 0.08, MS(0x55703a), MS(0x55703a));
    root.userData.h = 1.3; root.userData.top = 1.6;
  } else if (kind === 'wolf' || kind === 'frostwolf') {
    const fur = MS(C.fur || 0x5d6560), dark = MS(C.dark || 0x3e4440), light = MS(C.light || 0x8a918c), thorn = MS(C.thorn || 0x5a7a32);
    mesh(body, cap(0.27, 0.62, 12), fur, 0, 0.9, -0.08, Math.PI / 2);
    mesh(body, sph(0.33, 14, 10), fur, 0, 0.95, 0.33, 0, 0, 0, 0.95, 1.0, 0.95);
    mesh(body, sph(0.22, 12, 9), light, 0, 0.82, 0.48, 0, 0, 0, 1, 1, 0.7);
    const head = pivot(body, 0, 1.12, 0.66); u.head = head;
    mesh(head, sph(0.21, 14, 11), fur, 0, 0, 0.02, 0, 0, 0, 1, 0.95, 1.05);
    mesh(head, cap(0.1, 0.18, 10), dark, 0, -0.06, 0.27, Math.PI / 2 + 0.12);
    mesh(head, sph(0.04, 8, 6), MB(0x101010), 0, -0.04, 0.44);
    for (const s of [-1, 1]) { mesh(head, cone(0.08, 0.22, 8), fur, s * 0.11, 0.22, -0.03, -0.15, 0, s * -0.2, 1, 1, 0.55); mesh(head, sph(0.035, 8, 6), MB(C.eye || 0xffb04a), s * 0.09, 0.05, 0.19); }
    for (let i = 0; i < 7; i++) mesh(body, cone(0.045, 0.3, 6), thorn, (i % 2 ? 0.1 : -0.1), 1.15, 0.45 - i * 0.15, -0.5 - (i % 3) * 0.2);
    const tail = pivot(body, 0, 1.0, -0.55); tail.rotation.x = -0.9; mesh(tail, cap(0.08, 0.45, 8), fur, 0, 0.3, 0); mesh(tail, sph(0.08, 8, 6), light, 0, 0.58, 0); u.tail = tail;
    u.legs = legs4(body, [[-0.17, 0.72, 0.38], [0.17, 0.72, 0.38], [-0.17, 0.72, -0.42], [0.17, 0.72, -0.42]], 0.72, 0.075, fur, dark);
    root.userData.h = 1.3; root.userData.top = 1.6;
  } else if (kind === 'lurker') {
    const sk = MS(C.sk || 0x5f6b36), spot = MS(C.spot || 0x3f4a24), bel = MS(C.bel || 0xb0a46a);
    mesh(body, sph(0.75, 18, 13), sk, 0, 0.62, 0, 0, 0, 0, 1.2, 0.72, 1.1); mesh(body, sph(0.6, 16, 11), bel, 0, 0.48, 0.22, 0, 0, 0, 1.1, 0.6, 1);
    for (const [x, z] of [[-0.4, -0.3], [0.3, 0.1], [0.5, -0.4], [-0.2, 0.3], [0, -0.6]]) mesh(body, sph(0.14, 10, 8), spot, x, 1.0, z, 0, 0, 0, 1, 0.4, 1);
    const head = pivot(body, 0, 0.9, 0.45); u.head = head;
    for (const s of [-1, 1]) { mesh(head, sph(0.19, 12, 10), sk, s * 0.32, 0.22, 0); mesh(head, sph(0.1, 10, 8), MB(0xe8e060), s * 0.32, 0.27, 0.13); mesh(head, sph(0.045, 8, 6), MB(0x1a1a0a), s * 0.32, 0.28, 0.21); }
    mesh(head, torus(0.4, 0.03, Math.PI), MS(0x2a2414), 0, -0.02, 0.32, 0.5, 0, Math.PI, 1, 0.5, 1);
    u.legs = [pivot(body, -0.62, 0.42, -0.2), pivot(body, 0.62, 0.42, -0.2)]; for (const l of u.legs) mesh(l, sph(0.32, 12, 9), sk, 0, -0.1, 0, 0, 0, 0, 0.7, 0.6, 1.3);
    for (const s of [-1, 1]) mesh(body, cap(0.065, 0.3, 8), sk, s * 0.4, 0.22, 0.55);
    root.userData.h = 1.4; root.userData.top = 1.9; u.hop = true;
  } else if (kind === 'rootling') {
    const bark = MS(C.bark || 0x6b4a2b), lf = MS(C.lf || 0x6b8a2a);
    mesh(body, lathe('rootling', [[0.38, 0.32], [0.32, 0.5], [0.3, 0.8], [0.27, 1.12], [0.12, 1.2], [0, 1.21]], 12), bark);
    mesh(body, blob(0.38, 1), lf, 0, 1.32, 0); mesh(body, blob(0.24, 1), MS(C.lf2 || 0x8a7a2a), 0.2, 1.48, -0.1);
    for (const s of [-1, 1]) mesh(body, sph(0.06, 8, 6), MB(C.eye || 0xa8ff6a), s * 0.11, 0.95, 0.29);
    u.arms = [pivot(body, -0.3, 0.9, 0), pivot(body, 0.3, 0.9, 0)]; for (const a of u.arms) { mesh(a, cyl(0.05, 0.025, 0.55, 7), bark, 0, -0.25, 0); }
    u.legs = legs4(body, [[-0.15, 0.36, 0], [0.15, 0.36, 0]], 0.36, 0.08, bark);
    root.userData.h = 1.3; root.userData.top = 1.6;
  } else if (kind === 'rootjaw') {
    const bark = MS(C.bark || 0x5b4026), bark2 = MS(C.bark2 || 0x46301c), moss = MS(C.moss || 0x4f6b2a);
    const k = 1.55; body.scale.setScalar(k); body.userData.k = k;
    mesh(body, lathe('rjtrunk', [[0.9, 1.0], [0.75, 1.3], [0.62, 2.1], [0.6, 2.8], [0.68, 3.2], [0, 3.25]], 14), bark);
    mesh(body, sph(0.5, 12, 9), moss, -0.35, 2.6, 0.35, 0, 0, 0, 1, 0.5, 0.7);
    u.legs = [];
    for (const [x, z, r] of [[-0.55, 0.3, 0.4], [0.55, 0.3, -0.4], [-0.5, -0.4, 0.5], [0.5, -0.4, -0.5]]) { const l = pivot(body, x, 1.2, z); l.rotation.z = r; mesh(l, cyl(0.18, 0.1, 1.3, 9), bark2, 0, -0.62, 0); u.legs.push(l); }
    const head = pivot(body, 0, 3.4, 0.1); u.head = head;
    mesh(head, sph(0.58, 16, 12), bark, 0, 0, 0, 0, 0, 0, 1, 0.8, 0.9);
    mesh(head, sph(0.3, 14, 10), MB(C.glow || 0xff9a2a), 0, -0.15, 0.4, 0, 0, 0, 1.2, 0.45, 0.4);
    for (const s of [-1, 1]) mesh(head, sph(0.08, 10, 8), MB(C.eye || 0xffd24a), s * 0.25, 0.16, 0.44, 0, 0, 0, 1.3, 0.8, 0.6);
    for (const [x, y, z, s, c] of [[0, 0.75, 0, 0.75, 0x8a5a2a], [-0.5, 0.6, -0.2, 0.55, 0xb2622a], [0.5, 0.65, -0.1, 0.6, 0x6b7a2a], [0.1, 0.95, -0.3, 0.5, 0xa0482a], [-0.2, 0.5, 0.35, 0.4, 0x7a6a24]]) mesh(head, blob(s, 1), MS(c), x, y, z);
    u.arms = [pivot(body, -0.75, 2.8, 0), pivot(body, 0.75, 2.8, 0)];
    u.arms.forEach((a, i) => { const s = i ? 1 : -1; mesh(a, cyl(0.17, 0.11, 1.5, 9), bark2, 0, -0.7, 0); mesh(a, cone(0.07, 0.5, 7), bark2, s * 0.1, -1.55, 0.1, 0.4); mesh(a, cone(0.07, 0.5, 7), bark2, -s * 0.1, -1.55, -0.05, -0.3); mesh(a, cone(0.07, 0.45, 7), bark2, 0, -1.5, 0.2, 0.9); a.rotation.z = s * 0.35; });
    root.userData.h = 6; root.userData.top = 7;
  } else if (kind === 'spinner') {
    const sh = MS(C.shell || 0x2e3a2a), leg = MS(0x22281e), mark = MB(C.mark || 0x8affc8);
    mesh(body, sph(0.46, 16, 12), sh, 0, 0.62, -0.42, 0.25, 0, 0, 1, 0.85, 1.15);
    for (const [x, z] of [[0, -0.2], [0, -0.45], [0, -0.7]]) mesh(body, sph(0.07, 8, 6), mark, x, 1.0 + z * 0.25, -0.42 + z * 0.55, 0, 0, 0, 1.6, 0.5, 1);
    mesh(body, sph(0.27, 14, 10), sh, 0, 0.55, 0.12, 0, 0, 0, 1, 0.8, 1.1);
    const head = pivot(body, 0, 0.56, 0.36); u.head = head;
    mesh(head, sph(0.17, 12, 9), sh, 0, 0, 0.04);
    for (const [x, y] of [[-0.07, 0.07], [0.07, 0.07], [-0.12, 0.02], [0.12, 0.02]]) mesh(head, sph(0.035, 8, 6), MB(0xff4a3a), x, y, 0.17);
    for (const s of [-1, 1]) mesh(head, cone(0.035, 0.16, 6), MS(0x111111), s * 0.05, -0.1, 0.16, 2.6, 0, 0);
    u.legs = [];
    for (let i = 0; i < 8; i++) {
      const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), l = pivot(body, s * 0.2, 0.58, 0.28 - k * 0.14); l.rotation.y = s * (0.5 - k * 0.38);
      const up = pivot(l, 0, 0, 0); up.rotation.z = -s * 0.9; mesh(up, cyl(0.04, 0.035, 0.6, 6), leg, 0, 0.3, 0);
      const lo = pivot(up, 0, 0.6, 0); lo.rotation.z = s * 2.1; mesh(lo, cyl(0.035, 0.015, 0.75, 6), leg, 0, 0.37, 0);
      u.legs.push(l);
    }
    u.spider = true; root.userData.h = 1.1; root.userData.top = 1.3;
  } else if (kind === 'stag') {
    const fur = MS(C.fur || 0x9a6a3c), dark = MS(C.dark || 0x5a3a22), light = MS(C.light || 0xe8d8b8), horn = MS(C.horn || 0xd8b04a);
    mesh(body, cap(0.3, 0.75, 12), fur, 0, 1.25, -0.05, Math.PI / 2);
    mesh(body, sph(0.26, 12, 9), light, 0, 1.08, -0.5, 0, 0, 0, 1, 0.9, 0.7);
    const neck = pivot(body, 0, 1.4, 0.42); neck.rotation.x = -0.6; mesh(neck, cap(0.15, 0.45, 10), fur, 0, 0.3, 0);
    const head = pivot(body, 0, 1.85, 0.68); u.head = head;
    mesh(head, sph(0.17, 12, 9), fur, 0, 0, 0, 0, 0, 0, 0.9, 0.9, 1.3); mesh(head, sph(0.1, 10, 8), dark, 0, -0.05, 0.22, 0, 0, 0, 1, 0.9, 1.1);
    for (const s of [-1, 1]) {
      mesh(head, sph(0.03, 6, 5), MB(0x120a06), s * 0.09, 0.05, 0.12);
      mesh(head, cone(0.06, 0.2, 6), fur, s * 0.15, 0.1, -0.08, 0, 0, s * -1.1, 1, 1, 0.5);
      const a = pivot(head, s * 0.08, 0.13, -0.04); a.rotation.z = s * -0.45; a.rotation.x = -0.25;
      mesh(a, cyl(0.03, 0.04, 0.6, 6), horn, 0, 0.3, 0);
      for (const [y, r] of [[0.25, 0.8], [0.45, -0.7], [0.58, 0.6]]) { const t = pivot(a, 0, y, 0); t.rotation.x = r; mesh(t, cone(0.025, 0.32, 6), horn, 0, 0.16, 0); }
    }
    const tail = pivot(body, 0, 1.35, -0.68); mesh(tail, sph(0.08, 8, 6), light, 0, 0, 0); u.tail = tail;
    u.legs = legs4(body, [[-0.17, 1.08, 0.36], [0.17, 1.08, 0.36], [-0.17, 1.08, -0.4], [0.17, 1.08, -0.4]], 1.08, 0.065, fur, dark);
    root.userData.h = 1.9; root.userData.top = 2.3;
  } else if (kind === 'steed') { // Dec 23: the hero's riding animal, a stocky shaggy pony with a saddle
    const fur = MS(C.fur || 0x7a4e2e), dark = MS(C.dark || 0x3a2416), mane = MS(C.mane || 0x2a1a10), light = MS(C.light || 0xcfb08a), cloth = MS(C.cloth || 0x8a2a22), leather = MS(0x5a3a22), brass = MS(0xd8b04a);
    mesh(body, cap(0.4, 0.95, 14), fur, 0, 1.18, -0.02, Math.PI / 2);
    mesh(body, sph(0.36, 14, 10), fur, 0, 1.2, 0.5, 0, 0, 0, 1, 1, 0.9); mesh(body, sph(0.37, 14, 10), fur, 0, 1.22, -0.58, 0, 0, 0, 1.05, 1, 0.95);
    const neck = pivot(body, 0, 1.38, 0.72); neck.rotation.x = -0.55; mesh(neck, cap(0.2, 0.5, 12), fur, 0, 0.32, 0);
    for (let i = 0; i < 6; i++) mesh(neck, sph(0.09, 8, 6), mane, 0, 0.12 + i * 0.1, -0.15, 0, 0, 0, 0.8, 1.2, 1);
    const head = pivot(body, 0, 1.92, 0.98); u.head = head; head.rotation.x = 0.35;
    mesh(head, sph(0.2, 12, 10), fur, 0, 0, 0, 0, 0, 0, 0.85, 0.9, 1.2); mesh(head, cap(0.13, 0.22, 10), light, 0, -0.07, 0.27, Math.PI / 2 - 0.25);
    mesh(head, torus(0.13, 0.02), leather, 0, -0.05, 0.2, 0, 0, 0, 1, 1, 1.3);
    for (const sd of [-1, 1]) {
      mesh(head, sph(0.032, 6, 5), MB(0x120a06), sd * 0.12, 0.06, 0.1);
      mesh(head, cone(0.06, 0.18, 6), fur, sd * 0.09, 0.2, -0.06, -0.2, 0, sd * -0.3, 1, 1, 0.6);
      mesh(head, sph(0.025, 6, 5), dark, sd * 0.05, -0.1, 0.4);
    }
    mesh(head, sph(0.08, 8, 6), mane, 0, 0.18, 0.02, 0, 0, 0, 1, 0.8, 1.6);
    // saddle blanket, saddle and stirrups
    mesh(body, box(0.86, 0.06, 0.8), cloth, 0, 1.57, -0.05); for (const sd of [-1, 1]) mesh(body, box(0.05, 0.42, 0.8), cloth, sd * 0.43, 1.37, -0.05);
    mesh(body, box(0.62, 0.12, 0.62), leather, 0, 1.64, -0.05); mesh(body, box(0.5, 0.18, 0.1), leather, 0, 1.74, 0.24); mesh(body, box(0.56, 0.14, 0.1), leather, 0, 1.72, -0.34);
    for (const sd of [-1, 1]) { mesh(body, box(0.03, 0.55, 0.04), leather, sd * 0.46, 1.38, 0.05); mesh(body, torus(0.06, 0.015), brass, sd * 0.47, 1.08, 0.05, 0, Math.PI / 2, 0); }
    const tail = pivot(body, 0, 1.3, -0.95); mesh(tail, cap(0.1, 0.55, 8), mane, 0, -0.32, -0.08, 0.35); u.tail = tail;
    u.legs = legs4(body, [[-0.22, 0.98, 0.48], [0.22, 0.98, 0.48], [-0.22, 0.98, -0.6], [0.22, 0.98, -0.6]], 0.98, 0.1, fur, dark);
    root.userData.h = 2.0; root.userData.top = 2.3; root.userData.seat = 1.66;
  } else if (kind === 'ridefrog') { // Dec 24: the hero's riding animal, a big saddled frog that hops along
    const sk = MS(C.sk || 0x5aa83a), dark = MS(C.dark || 0x2f6a24), bel = MS(C.bel || 0xe2e0a0), spot = MS(C.spot || 0x3a7a2a), cloth = MS(C.cloth || 0x8a2a22), leather = MS(0x5a3a22), brass = MS(0xd8b04a);
    mesh(body, sph(0.9, 18, 14), sk, 0, 0.78, -0.05, -0.12, 0, 0, 1.05, 0.68, 1.2); mesh(body, sph(0.8, 16, 12), bel, 0, 0.6, 0.12, -0.1, 0, 0, 1, 0.5, 1.05);
    for (const [x, z, r] of [[-0.42, -0.35, 0.13], [0.38, -0.1, 0.11], [0.5, -0.6, 0.1], [-0.2, 0.3, 0.09], [0.15, -0.85, 0.12], [-0.55, 0.05, 0.1], [0.25, 0.45, 0.08]]) mesh(body, sph(r, 8, 6), spot, x, 1.2 - Math.abs(x) * 0.25, z, 0, 0, 0, 1, 0.4, 1);
    const head = pivot(body, 0, 1.0, 0.9); u.head = head;
    mesh(head, sph(0.55, 16, 12), sk, 0, 0, 0, 0, 0, 0, 1.15, 0.6, 0.9); mesh(head, sph(0.5, 14, 10), bel, 0, -0.14, 0.06, 0, 0, 0, 1.1, 0.42, 0.85);
    for (const sd of [-1, 1]) { mesh(head, sph(0.22, 14, 10), sk, sd * 0.36, 0.26, -0.05); mesh(head, sph(0.15, 12, 9), MB(0xf2c84a), sd * 0.38, 0.32, 0.04); mesh(head, sph(0.075, 8, 6), MB(0x0a0a0a), sd * 0.39, 0.34, 0.15); mesh(head, sph(0.03, 6, 5), dark, sd * 0.12, 0.05, 0.48); }
    mesh(head, torus(0.5, 0.03, Math.PI), dark, 0, -0.08, 0.12, 0.25, 0, Math.PI, 1.1, 0.5, 1);
    mesh(head, torus(0.34, 0.03), leather, 0, -0.02, 0.1, Math.PI / 2, 0, 0, 1.3, 1, 1); // bridle
    // saddle blanket, saddle and stirrups on its back
    mesh(body, box(0.95, 0.06, 0.9), cloth, 0, 1.33, -0.12, -0.12); for (const sd of [-1, 1]) mesh(body, box(0.05, 0.4, 0.86), cloth, sd * 0.48, 1.14, -0.12, -0.12);
    mesh(body, box(0.66, 0.12, 0.66), leather, 0, 1.41, -0.12, -0.12); mesh(body, box(0.52, 0.18, 0.1), leather, 0, 1.53, 0.2, -0.12); mesh(body, box(0.58, 0.14, 0.1), leather, 0, 1.5, -0.42, -0.12);
    for (const sd of [-1, 1]) { mesh(body, box(0.03, 0.55, 0.04), leather, sd * 0.52, 1.1, -0.05); mesh(body, torus(0.06, 0.015), brass, sd * 0.53, 0.8, -0.05, 0, Math.PI / 2, 0); }
    // big folded hind legs and thin front legs
    u.legs = [];
    for (const sd of [-1, 1]) { const l = pivot(body, sd * 0.78, 0.55, -0.55); mesh(l, sph(0.42, 12, 9), sk, 0, 0, 0, 0, 0, 0, 0.55, 0.65, 1.3); mesh(l, sph(0.28, 10, 8), dark, sd * 0.05, -0.38, 0.35, 0, 0, 0, 0.7, 0.25, 1.4); u.legs.push(l); }
    for (const sd of [-1, 1]) { mesh(body, cap(0.09, 0.42, 8), sk, sd * 0.5, 0.32, 0.72, 0.25); mesh(body, sph(0.14, 8, 6), dark, sd * 0.52, 0.06, 0.82, 0, 0, 0, 1.1, 0.3, 1.2); }
    root.userData.h = 1.5; root.userData.top = 2.0; root.userData.seat = 1.52; u.hop = true;
  } else if (kind === 'moth') {
    const fz = MS(C.fz || 0x8a7a6a), wing = MS(C.wing || 0x6a5a8a, { side: THREE.DoubleSide }), spot = MB(C.spot || 0xffc860);
    mesh(body, cap(0.13, 0.45, 10), fz, 0, 0, 0, Math.PI / 2 - 0.2);
    const head = pivot(body, 0, 0.08, 0.36); u.head = head; mesh(head, sph(0.12, 10, 8), fz);
    for (const s of [-1, 1]) { mesh(head, sph(0.05, 8, 6), MB(0x2a1a3a), s * 0.07, 0.03, 0.08); const an = pivot(head, s * 0.04, 0.08, 0.06); an.rotation.set(-0.6, 0, s * -0.5); mesh(an, cyl(0.008, 0.008, 0.35, 4), fz, 0, 0.17, 0); }
    u.wings = [];
    for (const s of [-1, 1]) for (const [z, sc] of [[0.08, 1], [-0.2, 0.7]]) {
      const w = pivot(body, s * 0.08, 0.05, z); mesh(w, sph(0.5, 12, 6), wing, s * 0.5 * sc, 0, -0.05, 0, 0, 0, sc, 0.05, 0.55 * sc);
      mesh(w, sph(0.09, 8, 6), spot, s * 0.55 * sc, 0.03, -0.02, 0, 0, 0, 1, 0.3, 1); w.userData.s = s; u.wings.push(w);
    }
    u.fly = 1.8; root.userData.h = 1; root.userData.top = 2.6;
  } else if (kind === 'beetle') {
    const sh = MS(C.shell || 0x9a4a2a), dark = MS(0x2a1a14), stripe = MS(C.stripe || 0xd8a040);
    mesh(body, hemi(0.62), sh, 0, 0.45, -0.1, 0, 0, 0, 1, 0.85, 1.3);
    mesh(body, cyl(0.62, 0.62, 0.1, 18), dark, 0, 0.45, -0.1, 0, 0, 0, 1, 1, 1.3);
    mesh(body, cyl(0.035, 0.035, 1.55, 6), stripe, 0, 0.98, -0.1, Math.PI / 2, 0, 0, 1, 1, 1);
    for (const s of [-1, 1]) mesh(body, sph(0.1, 8, 6), stripe, s * 0.3, 0.85, -0.35, 0, 0, 0, 1, 0.3, 1.4);
    const head = pivot(body, 0, 0.5, 0.75); u.head = head;
    mesh(head, sph(0.24, 12, 9), dark, 0, 0, 0, 0, 0, 0, 1.1, 0.8, 0.9);
    for (const s of [-1, 1]) { mesh(head, cone(0.06, 0.4, 6), dark, s * 0.12, -0.02, 0.28, Math.PI / 2, 0, s * 0.5); mesh(head, sph(0.04, 6, 5), MB(0xffa040), s * 0.12, 0.08, 0.17); }
    u.legs = legs4(body, [[-0.5, 0.42, 0.35], [0.5, 0.42, 0.35], [-0.55, 0.42, -0.1], [0.55, 0.42, -0.1], [-0.5, 0.42, -0.5], [0.5, 0.42, -0.5]], 0.42, 0.06, dark);
    u.legs.forEach((l, i) => { l.rotation.z = (i % 2 ? -1 : 1) * 0.5; });
    root.userData.h = 1.1; root.userData.top = 1.4;
  } else if (kind === 'scorpion') { // Dec 24: desert scorpions, with claws held forward and a curled stinging tail
    const sh = MS(C.shell || 0x9a3a22), dark = MS(C.dark || 0x4a1a10), tip = MS(C.tip || 0xf0c060);
    mesh(body, sph(0.42, 14, 10), sh, 0, 0.42, 0, 0, 0, 0, 1.1, 0.55, 1.5);
    for (let i = 0; i < 4; i++) mesh(body, cyl(0.4 - i * 0.04, 0.4 - i * 0.04, 0.05, 14), dark, 0, 0.62, 0.35 - i * 0.24, 0, 0, 0, 1.05, 1, 0.5);
    const head = pivot(body, 0, 0.42, 0.62); u.head = head;
    mesh(head, sph(0.2, 12, 9), sh, 0, 0, 0, 0, 0, 0, 1.2, 0.7, 1);
    for (const s of [-1, 1]) mesh(head, sph(0.035, 6, 5), MB(C.eye || 0x1a0a08), s * 0.07, 0.1, 0.14);
    u.arms = [];
    for (const s of [-1, 1]) {
      const a = pivot(body, s * 0.3, 0.42, 0.62); a.rotation.y = s * 0.45; u.arms.push(a);
      mesh(a, cyl(0.06, 0.05, 0.42, 8), sh, 0, 0, 0.2, Math.PI / 2);
      const cl = pivot(a, 0, 0, 0.44); mesh(cl, sph(0.14, 10, 8), sh, 0, 0, 0.08, 0, 0, 0, 0.9, 0.6, 1.4);
      mesh(cl, cone(0.06, 0.28, 6), dark, s * 0.05, 0, 0.3, Math.PI / 2, 0, -s * 0.25); mesh(cl, cone(0.05, 0.24, 6), dark, -s * 0.05, 0, 0.28, Math.PI / 2, 0, s * 0.25);
    }
    const tail = pivot(body, 0, 0.5, -0.6); u.sting = tail; let seg = tail;
    for (let i = 0; i < 5; i++) { const n = pivot(seg, 0, 0, i ? 0.2 : 0); n.rotation.x = i ? -0.55 : -0.35; mesh(n, sph(0.12 - i * 0.012, 10, 8), i % 2 ? dark : sh, 0, 0, 0.1, 0, 0, 0, 0.9, 0.9, 1.3); seg = n; }
    const st = pivot(seg, 0, 0, 0.22); mesh(st, sph(0.1, 10, 8), tip, 0, 0, 0); mesh(st, cone(0.04, 0.22, 6), dark, 0, -0.08, 0.1, 2.4, 0, 0);
    tail.rotation.y = Math.PI;
    u.legs = [];
    for (let i = 0; i < 8; i++) {
      const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), l = pivot(body, s * 0.32, 0.4, 0.3 - k * 0.22); l.rotation.y = s * (0.3 - k * 0.25);
      const up = pivot(l, 0, 0, 0); up.rotation.z = -s * 1.0; mesh(up, cyl(0.035, 0.03, 0.42, 6), dark, 0, 0.21, 0);
      const lo = pivot(up, 0, 0.42, 0); lo.rotation.z = s * 1.9; mesh(lo, cyl(0.03, 0.012, 0.5, 6), dark, 0, 0.25, 0);
      u.legs.push(l);
    }
    u.spider = true; root.userData.h = 1.0; root.userData.top = 1.4;
  } else if (kind === 'toad') {
    const sk = MS(C.sk || 0x6a7a62), spot = MS(C.spot || 0x3a4a34), bel = MS(C.bel || 0xc8c09a);
    mesh(body, sph(0.55, 16, 12), sk, 0, 0.5, 0, 0, 0, 0, 1.15, 0.75, 1.1); mesh(body, sph(0.45, 14, 10), bel, 0, 0.4, 0.15, 0, 0, 0, 1.1, 0.6, 1);
    for (const [x, z] of [[-0.3, -0.2], [0.25, 0.05], [0.35, -0.3], [-0.1, 0.25], [0.05, -0.45], [-0.4, 0.1]]) mesh(body, sph(0.08, 8, 6), spot, x, 0.84, z, 0, 0, 0, 1, 0.5, 1);
    const head = pivot(body, 0, 0.7, 0.35); u.head = head;
    for (const s of [-1, 1]) { mesh(head, sph(0.15, 12, 9), sk, s * 0.24, 0.12, 0); mesh(head, sph(0.08, 10, 8), MB(0xffa030), s * 0.25, 0.17, 0.1); mesh(head, sph(0.04, 6, 5), MB(0x0a0a0a), s * 0.25, 0.18, 0.15); }
    mesh(head, torus(0.3, 0.025, Math.PI), MS(0x2a2a1a), 0, -0.04, 0.24, 0.5, 0, Math.PI, 1, 0.5, 1);
    u.legs = [pivot(body, -0.5, 0.3, -0.2), pivot(body, 0.5, 0.3, -0.2)]; for (const l of u.legs) mesh(l, sph(0.24, 10, 8), sk, 0, -0.06, 0, 0, 0, 0, 0.7, 0.6, 1.4);
    for (const s of [-1, 1]) mesh(body, cap(0.05, 0.22, 8), sk, s * 0.32, 0.18, 0.45);
    root.userData.h = 1; root.userData.top = 1.3; u.hop = true;
  } else if (kind === 'wisp') {
    const core = MB(C.core || 0xd8fff4), glow = new THREE.MeshBasicMaterial({ color: C.glow || 0x7affd8, transparent: true, opacity: 0.35, depthWrite: false });
    mesh(body, sph(0.22, 12, 9), core); mesh(body, sph(0.42, 12, 9), glow);
    const orbit = pivot(body, 0, 0, 0); u.orbit = orbit;
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; mesh(orbit, sph(0.07, 6, 5), core, Math.cos(a) * 0.6, Math.sin(a * 2) * 0.15, Math.sin(a) * 0.6); }
    const head = pivot(body, 0, 0, 0); u.head = head;
    u.fly = 1.6; root.userData.h = 0.9; root.userData.top = 2.4;
  } else if (kind === 'ratkin') {
    // a hunched, bipedal rat kobold: long snout, round ears, bare pink tail, ragged clothes
    const fur = MS(C.fur || 0x6e6258), belly = MS(C.belly || 0xa89a8a), pink = MS(0xe8a0a0), cloth = M(C.cloth || 0x7a4a2a), wood = M(0x5a3e24), iron = M(0x8a8a90), fat = C.fat ? 1.2 : 1;
    u.legs = legs4(body, [[-0.17, 0.56, -0.02], [0.17, 0.56, -0.02]], 0.56, 0.085, fur, pink);
    const torso = pivot(body, 0, 0.62, 0); torso.rotation.x = 0.32;
    mesh(torso, sph(0.36, 14, 10), fur, 0, 0.38, 0, 0, 0, 0, fat, 1.15, 0.9 * fat);
    mesh(torso, sph(0.3, 12, 9), belly, 0, 0.32, 0.12 * fat, 0, 0, 0, fat, 1.05, 0.85);
    mesh(torso, sph(0.375, 12, 9, 0), cloth, 0, 0.42, 0, 0, 0, 0, fat * 1.02, 0.7, 0.92 * fat);
    if (C.cape) mesh(torso, cyl(0.3, 0.55, 1.0, 10, true), M(C.cape, { side: THREE.DoubleSide }), 0, 0.18, -0.12, 0.18, 0, 0, 1, 1, 0.6);
    if (C.shawl) mesh(torso, torus(0.33, 0.1), M(C.shawl), 0, 0.66, 0, Math.PI / 2, 0, 0);
    if (C.sack) { mesh(torso, sph(0.32, 10, 8), M(C.sack), 0, 0.5, -0.34, 0, 0, 0, 1, 1.1, 0.8); mesh(torso, cyl(0.03, 0.03, 0.8, 4), M(0x4a3424), 0, 0.5, -0.05, 0, 0, 0.9); }
    const head = pivot(body, 0, 1.38, 0.22); u.head = head;
    mesh(head, sph(0.23, 14, 10), fur, 0, 0, 0, 0, 0, 0, 1, 0.92, 1.08);
    mesh(head, cone(0.15, 0.42, 10), fur, 0, -0.05, 0.3, Math.PI / 2, 0, 0, 1, 1, 0.8);
    mesh(head, sph(0.055, 8, 6), pink, 0, -0.05, 0.5);
    mesh(head, cyl(0.055, 0.05, 0.08, 6), MB(0xf4f0e0), 0, -0.16, 0.36, 0.2);
    for (const s of [-1, 1]) {
      mesh(head, sph(0.045, 8, 6), MB(C.gear === 'staff' ? (C.orb || 0xff4a4a) : 0x1a0a0a), s * 0.1, 0.06, 0.18);
      mesh(head, sph(0.13, 10, 8), fur, s * 0.17, 0.2, -0.04, 0, 0, s * 0.3, 1, 1, 0.35); mesh(head, sph(0.09, 8, 6), pink, s * 0.17, 0.2, -0.02, 0, 0, s * 0.3, 1, 1, 0.3);
      for (const w of [-0.06, 0.04]) mesh(head, cyl(0.006, 0.006, 0.36, 3), MB(0xe8e0d0), s * 0.14, -0.04 + w, 0.4, 0, 0, Math.PI / 2 + s * w * 3);
    }
    if (C.hood) mesh(head, cone(0.3, 0.5, 9), M(C.hood), 0, 0.22, -0.06, -0.35);
    if (C.helm) { mesh(head, hemi(0.26), M(C.helm), 0, 0.08, -0.02, -0.2); if (C.gear === 'club') for (const s of [-1, 1]) mesh(head, cone(0.04, 0.16, 5), M(0xd8d0c0), s * 0.18, 0.24, -0.04, 0, 0, -s * 0.6); }
    if (C.crown) { // a goofy golden crown, far too big and slipping sideways
      const cr = pivot(head, 0.05, 0.26, -0.02); cr.rotation.set(-0.15, 0, -0.38); const gold = M(C.crown, { emissive: 0x3a2800 });
      mesh(cr, cyl(0.3, 0.27, 0.22, 14, true), M(C.crown, { side: THREE.DoubleSide, emissive: 0x3a2800 }), 0, 0.08, 0);
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; mesh(cr, cone(0.06, 0.24, 5), gold, Math.sin(a) * 0.29, 0.3, Math.cos(a) * 0.29); mesh(cr, sph(0.04, 6, 5), gold, Math.sin(a) * 0.29, 0.44, Math.cos(a) * 0.29); }
      mesh(cr, sph(0.06, 8, 6), MB(0xff2a3a), 0, 0.1, 0.29); mesh(cr, sph(0.045, 8, 6), MB(0x3a8aff), 0.2, 0.1, 0.21); mesh(cr, sph(0.045, 8, 6), MB(0x3aff8a), -0.2, 0.1, 0.21);
      mesh(cr, torus(0.29, 0.035), M(0xf4f0e8), 0, -0.02, 0, Math.PI / 2, 0, 0);
    }
    u.arms = [pivot(body, -0.3 * fat, 1.12, 0.12), pivot(body, 0.3 * fat, 1.12, 0.12)];
    u.arms.forEach((a, i) => { mesh(a, cap(0.065, 0.36, 8), fur, 0, -0.22, 0.04); mesh(a, sph(0.07, 8, 6), pink, 0, -0.46, 0.06); a.rotation.z = (i ? 1 : -1) * 0.18; });
    const hand = pivot(u.arms[1], 0, -0.46, 0.08), g = C.gear;
    if (g === 'dagger') { mesh(hand, box(0.05, 0.4, 0.02), iron, 0, 0.05, 0.22, Math.PI / 2); mesh(hand, cyl(0.03, 0.03, 0.14, 5), wood, 0, 0, 0.02, Math.PI / 2); }
    else if (g === 'rapier') { mesh(hand, cyl(0.014, 0.014, 0.9, 5), M(0xd8dce4), 0, 0, 0.5, Math.PI / 2); mesh(hand, torus(0.06, 0.012), M(0xd8b050), 0, 0, 0.06); }
    else if (g === 'pick') { mesh(hand, cyl(0.03, 0.03, 0.9, 5), wood, 0, 0.28, 0.06); mesh(hand, box(0.5, 0.07, 0.06), iron, 0, 0.7, 0.06, 0, 0, 0.12); }
    else if (g === 'club') { mesh(hand, cyl(0.05, 0.13, 0.85, 7), wood, 0, 0.3, 0.1, 0.3); for (let i = 0; i < 3; i++) mesh(hand, cone(0.03, 0.1, 4), iron, Math.sin(i * 2.1) * 0.12, 0.62, 0.15 + Math.cos(i * 2.1) * 0.12, 0, 0, Math.sin(i * 2.1) * 1.4); }
    else if (g === 'staff') { mesh(hand, cyl(0.03, 0.035, 1.5, 5), wood, 0, 0.35, 0.06); mesh(hand, sph(0.11, 10, 8), MB(C.orb || 0x7affa0), 0, 1.12, 0.06); mesh(hand, sph(0.06, 6, 5), M(0xe8e0c8), 0, 0.98, 0.06, 0, 0, 0, 1.3, 0.8, 1); }
    else if (g === 'claws') { for (let i = 0; i < 3; i++) mesh(hand, cone(0.02, 0.18, 4), MB(0xe8e0d0), (i - 1) * 0.04, -0.06, 0.1, 1.2); }
    else if (g === 'sceptre') { mesh(hand, cyl(0.035, 0.035, 1.1, 6), M(C.crown || 0xffcc33, { emissive: 0x3a2800 }), 0, 0.3, 0.08); const ch = pivot(hand, 0, 0.92, 0.08); mesh(ch, cyl(0.22, 0.22, 0.16, 12, false), M(0xf2c84b), 0, 0, 0, Math.PI / 2, 0, 0); for (const [x, y] of [[0.08, 0.05], [-0.06, -0.08], [0.02, 0.12]]) mesh(ch, sph(0.03, 5, 4), M(0xc89a2a), x, y, 0.08); }
    // the tail: a long, bare, curling rope
    const tail = pivot(body, 0, 0.72, -0.3); u.tail = tail; let tp = tail;
    for (let i = 0; i < 4; i++) { const seg = pivot(tp, 0, 0, i ? -0.32 : 0); seg.rotation.x = i ? 0.28 : -0.9; mesh(seg, cyl(0.05 - i * 0.01, 0.06 - i * 0.01, 0.34, 5), pink, 0, 0, -0.17, Math.PI / 2); tp = seg; }
    root.userData.h = 1.7; root.userData.top = 2.0;
  } else if (kind === 'bear') {
    const fur = MS(C.fur || 0xd8dcd6), dark = MS(C.dark || 0x6a706c), frost = MS(C.frost || 0xb8e4ff);
    mesh(body, sph(0.8, 16, 12), fur, 0, 1.15, -0.15, 0, 0, 0, 0.95, 0.85, 1.35);
    mesh(body, sph(0.55, 14, 10), fur, 0, 1.45, 0.25, 0, 0, 0, 1, 0.9, 1);
    for (let i = 0; i < 6; i++) mesh(body, cone(0.08, 0.35, 6), frost, (i % 2 ? 0.12 : -0.12), 1.95 - Math.abs(i - 2) * 0.05, 0.3 - i * 0.2, -0.5);
    const head = pivot(body, 0, 1.45, 0.85); u.head = head;
    mesh(head, sph(0.34, 14, 10), fur, 0, 0, 0, 0, 0, 0, 1, 0.9, 1.05); mesh(head, sph(0.16, 12, 9), dark, 0, -0.08, 0.3, 0, 0, 0, 1, 0.85, 1.1);
    mesh(head, sph(0.05, 8, 6), MB(0x101010), 0, -0.02, 0.45);
    for (const s of [-1, 1]) { mesh(head, sph(0.1, 8, 6), fur, s * 0.22, 0.28, -0.05); mesh(head, sph(0.035, 8, 6), MB(0x2a1a10), s * 0.13, 0.08, 0.28); }
    u.legs = legs4(body, [[-0.38, 0.85, 0.45], [0.38, 0.85, 0.45], [-0.38, 0.85, -0.6], [0.38, 0.85, -0.6]], 0.85, 0.17, fur, dark);
    root.userData.h = 2; root.userData.top = 2.4;
  }
  if (v) { const k0 = body.userData.k || 1; body.scale.setScalar(k0 * v[1]); body.userData.k = k0 * v[1]; root.userData.h *= v[1]; root.userData.top *= v[1]; if (u.fly) u.fly *= 1; }
  root.userData.u = u; root.userData.kind = kind; root.userData.body = body;
  return optimize(root, kind0);
}

export function animCreature(g, s, dt) {
  const u = g.userData.u, body = g.userData.body, kind = g.userData.kind;
  s.sm = lerp(s.sm || 0, s.speed, Math.min(1, dt * 7));
  const sp = Math.min(1, s.sm / 4);
  s.ph = s.ph || 0; s.t = (s.t || 0) + dt; const bk0 = body.userData.k || 1;
  if (walks(g, s, dt)) { if (s.hit > 0) { const k = 1 + Math.sin(s.hit / 0.18 * Math.PI) * 0.05; body.scale.set(k * bk0, (2 - k) * bk0, k * bk0); } else body.scale.set(bk0, bk0 * (1 + Math.sin(s.t * 2.2) * (1 - sp) * 0.012), bk0); return; }
  s.ph += dt * (4 + s.sm * 2.1);
  const sw = Math.sin(s.ph), breath = Math.sin(s.t * (kind === 'rootjaw' ? 1.1 : 2.2)) * (1 - sp);
  if (u.hop) {
    const hp = Math.abs(sw) * sp;
    body.position.y = lerp(body.position.y, hp * 0.45, Math.min(1, dt * 18));
    for (const l of u.legs) l.rotation.x = -hp * 0.8;
  } else if (u.spider) {
    u.legs.forEach((l, i) => { l.rotation.x = Math.sin(s.ph * 1.6 + i * 1.3) * 0.35 * sp; });
    body.position.y = Math.abs(sw) * 0.03 * sp;
  } else if (u.legs) {
    u.legs.forEach((l, i) => { const ph = (i === 0 || i === 3 || i === 4) ? 1 : -1; l.rotation.x = sw * (kind === 'rootjaw' ? 0.35 : 0.65) * sp * ph; });
    body.position.y = Math.abs(sw) * 0.05 * sp;
  }
  if (u.wings) { const f = Math.sin(s.t * (s.atk > 0 ? 22 : 13)); u.wings.forEach(w => { w.rotation.z = w.userData.s * (0.15 + f * 0.65); }); }
  if (u.orbit) u.orbit.rotation.y += dt * 2.4;
  if (u.fly && !s.dead) body.position.y = u.fly + Math.sin(s.t * 2.4) * 0.22;
  body.rotation.x = lerp(body.rotation.x, kind === 'wolf' || kind === 'frostwolf' || kind === 'boar' ? -sw * 0.03 * sp : 0, Math.min(1, dt * 10));
  if (u.arms) u.arms.forEach((a, i) => { a.rotation.x = lerp(a.rotation.x, (i ? sw : -sw) * 0.55 * sp + breath * 0.04, Math.min(1, dt * 12)); });
  if (u.tail) u.tail.rotation.y = Math.sin(s.t * (3 + sp * 4)) * (0.25 + sp * 0.2);
  let lunge = 0;
  if (s.atk > 0) {
    const t = 1 - s.atk / s.atkDur; lunge = t < 0.45 ? ease(t / 0.45) : 1 - ease((t - 0.45) / 0.55);
    if (u.arms) u.arms.forEach(a => { a.rotation.x = (kind === 'rootjaw' ? -2.4 : -1.6) * lunge; });
  }
  if (s.slam > 0 && u.arms) { const t = ease(Math.min(1, s.slam * 2)); u.arms.forEach(a => { a.rotation.x = -2.9 * t; }); }
  if (u.head) { u.head.rotation.x = lerp(u.head.rotation.x, -lunge * 0.4 + breath * 0.04, Math.min(1, dt * 14)); u.head.rotation.y = (1 - sp) * Math.sin(s.t * 0.7) * 0.15; }
  body.position.z = lunge * 0.25;
  if (u.sting) u.sting.rotation.x = lerp(u.sting.rotation.x, -lunge * 0.7 + breath * 0.05, Math.min(1, dt * 14));
  // death
  if (s.dead) { s.dt = (s.dt || 0) + dt; const t = ease(Math.min(1, s.dt * 2.2)); body.rotation.z = t * Math.PI / 2 * 0.95; body.position.y = (u.fly ? u.fly * (1 - t) : 0) - t * 0.2 - Math.max(0, s.dt - 3) * 0.4; }
  else { s.dt = 0; body.rotation.z = 0; if (u.fly) { let d = g.rotation.y - (s.was ?? g.rotation.y); s.was = g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); s.turn = lerp(s.turn || 0, dt > 0.001 ? Math.max(-4, Math.min(4, d / dt)) : 0, Math.min(1, dt * 5)); body.rotation.z = -Math.max(-0.4, Math.min(0.4, s.turn * 0.15)) * sp; body.rotation.x = 0.16 * sp + 0.14 * lunge; } // flyers lean into their turns
    else if (kind === 'toad') body.rotation.x = -0.26 * Math.cos(s.ph) * Math.sign(sw) * sp; } // up nose first, down nose first
  const bk = body.userData.k || 1;
  if (s.hit > 0) { const k = 1 + Math.sin(s.hit / 0.18 * Math.PI) * 0.08; body.scale.set(k * bk, (2 - k) * bk, k * bk); }
  else body.scale.set(bk, bk * (1 + breath * 0.015), bk);
}

// ---------- sprites, rings, shadows ----------
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const TEX = {};
export function makeTextures() {
  TEX.shadow = canvasTex(64, 64, (g, w) => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const scroll = (g, ready) => {
    g.translate(64, 64);
    const glow = g.createRadialGradient(0, 0, 10, 0, 0, 62); glow.addColorStop(0, ready ? 'rgba(120,255,140,.55)' : 'rgba(255,210,100,.55)'); glow.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = glow; g.fillRect(-64, -64, 128, 128);
    if (!ready) {
      g.fillStyle = '#f7e2a8'; g.strokeStyle = '#7a4f12'; g.lineWidth = 5;
      g.beginPath(); g.roundRect(-26, -34, 52, 66, 8); g.fill(); g.stroke();
      g.fillStyle = '#d9a440'; for (const y of [-36, 30]) { g.beginPath(); g.roundRect(-32, y - 5, 64, 12, 6); g.fill(); g.stroke(); }
      g.strokeStyle = '#a0742a'; g.lineWidth = 4; for (const y of [-14, 0, 14]) { g.beginPath(); g.moveTo(-15, y); g.lineTo(15, y); g.stroke(); }
    } else {
      g.fillStyle = '#58d36a'; g.strokeStyle = '#1e5a26'; g.lineWidth = 5;
      g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 30 : 38; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-3, 12); g.lineTo(16, -12); g.stroke();
    }
  };
  TEX.offer = canvasTex(128, 128, g => scroll(g, false));
  TEX.ready = canvasTex(128, 128, g => scroll(g, true));
  TEX.ring = canvasTex(128, 128, (g) => { g.translate(64, 64); g.strokeStyle = '#fff'; g.lineWidth = 7; g.setLineDash([22, 10]); g.beginPath(); g.arc(0, 0, 54, 0, Math.PI * 2); g.stroke(); });
  TEX.danger = canvasTex(128, 128, (g) => { g.translate(64, 64); const r = g.createRadialGradient(0, 0, 10, 0, 0, 63); r.addColorStop(0, 'rgba(255,60,40,.15)'); r.addColorStop(.85, 'rgba(255,60,40,.45)'); r.addColorStop(.95, 'rgba(255,120,80,.95)'); r.addColorStop(1, 'rgba(255,60,40,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 64, 0, Math.PI * 2); g.fill(); });
  TEX.spark = canvasTex(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 15); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.4, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
}
export function label(text, color = '#fff', sub) { let wide = 1;
  const t = canvasTex(256, 64, (g) => { g.font = '700 26px Outfit, system-ui, sans-serif'; g.textAlign = 'center'; wide = g.measureText(text).width; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(text, 128, sub ? 26 : 38); g.fillStyle = color; g.fillText(text, 128, sub ? 26 : 38); if (sub) { g.font = '600 18px Outfit, system-ui, sans-serif'; wide = Math.max(wide, g.measureText(sub).width); g.lineWidth = 5; g.strokeText(sub, 128, 52); g.fillStyle = '#e8dcb8'; g.fillText(sub, 128, 52); } });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, transparent: true })); s.scale.set(2.6, 0.65, 1); s.renderOrder = 5; s.userData.wide = Math.min(1, (wide + 8) / 256); return s;
}
// a dark spot on the ground is measured a little nearer to the eye than it is (its place on the screen stays the same), so that no floor, ring or strip can swallow it, however coarsely a phone measures depth
export function pulled(m) { m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{ float away = max(0.5, -mvPosition.z); gl_Position = projectionMatrix * vec4(mvPosition.xyz * (1.0 - min(0.3, 0.12 / away + 0.012)), 1.0); }'); }; m.customProgramCacheKey = () => 'pulled'; return m; }
export function shadow(r) { const m = new THREE.Mesh(geo('shadowplane', () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), mc.shadowM || (mc.shadowM = pulled(new THREE.MeshBasicMaterial({ map: TEX.shadow, transparent: true, depthWrite: false })))); m.scale.set(r * 2.4, 1, r * 2.4); m.renderOrder = 1; return m; }
// Dec 23: other players' heroes: the many small parts hanging off each joint are melted into one mesh per joint,
// with their colours kept as vertex colours, so nine extra heroes cost the graphics card little
const slimMats = {};
export function slimHero(root) {
  const ref = new Set(Object.values(root.userData.p || {}).filter(Boolean));
  const groups = new Map();
  root.traverse(o => {
    if (!o.isMesh || ref.has(o) || o.children.length || o.userData.keep || !o.parent) return;
    const m = o.material; if (!m || !m.isMeshLambertMaterial || m.transparent || m.map || (m.emissive && m.emissive.getHex())) return;
    const key = o.parent.uuid + '|' + (m.flatShading ? 1 : 0) + '|' + m.side;
    if (!groups.has(key)) groups.set(key, { parent: o.parent, flat: m.flatShading, side: m.side, list: [] });
    groups.get(key).list.push(o);
  });
  for (const gr of groups.values()) {
    if (gr.list.length < 2) continue;
    const geos = [];
    for (const o of gr.list) {
      o.updateMatrix(); let g = o.geometry.clone(); if (g.index) g = g.toNonIndexed();
      for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
      if (!g.attributes.normal) g.computeVertexNormals();
      g.applyMatrix4(o.matrix);
      const n = g.attributes.position.count, c = new Float32Array(n * 3), col = o.material.color;
      for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3)); geos.push(g);
    }
    const merged = mergeGeometries(geos, false); if (!merged) continue;
    const mk = (gr.flat ? 'f' : 's') + gr.side;
    const mat = slimMats[mk] || (slimMats[mk] = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: gr.flat, side: gr.side }));
    for (const o of gr.list) o.parent.remove(o);
    const mesh = new THREE.Mesh(merged, mat); gr.parent.add(mesh);
  }
  root.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return root;
}

// Dec 23: each weapon's own shape. a = weaponArt(): t kind, v shape, c main colour, g glow colour, glow true for bright metal
function buildWeapon(a, elR, elL, torso) {
  const out = { t: a.t, weapon: null, pole: null, handBow: null, backBow: null };
  const metal = a.glow ? MB(a.c) : MS(a.c), wood = MS(0x5a3a22), dark = MS(0x2e2620), gold = MS(0xc9a45e), glowM = MB(a.g);
  if (a.t === 'sword' || a.t === 'mace') {
    const w = pivot(elR, 0, -0.29, 0.02); w.rotation.x = 1.15; out.weapon = w;
    if (a.t === 'sword') {
      if (a.v === 'axe') { mesh(w, cyl(0.03, 0.03, 1.0, 8), wood, 0, 0.32, 0); mesh(w, box(0.24, 0.2, 0.03), metal, 0.12, 0.72, 0); mesh(w, cyl(0.14, 0.14, 0.03, 12, false), metal, 0.22, 0.72, 0, Math.PI / 2, 0, 0, 0.7, 1, 1.25); mesh(w, cone(0.04, 0.12, 4), dark, -0.07, 0.72, 0, 0, 0, Math.PI / 2); }
      else if (a.v === 'spear') { mesh(w, cyl(0.025, 0.025, 1.9, 8), wood, 0, 0.42, 0); mesh(w, cyl(0.035, 0.035, 0.06, 8), gold, 0, 1.36, 0); mesh(w, cone(0.06, 0.32, 4), metal, 0, 1.55, 0, 0, Math.PI / 4, 0, 1, 1, 0.35); }
      else {
        const hl = a.v === 'great' ? 0.3 : 0.2;
        mesh(w, cyl(0.03, 0.03, hl, 8), wood, 0, 0, 0); mesh(w, sph(0.045, 10, 8), gold, 0, -hl / 2 - 0.03, 0);
        if (a.v === 'rapier') { mesh(w, sph(0.1, 12, 8), gold, 0, 0.1, 0, 0, 0, 0, 1, 0.45, 1); mesh(w, torus(0.08, 0.01), gold, 0.06, 0.0, 0, 0, Math.PI / 2, 0); mesh(w, cyl(0.016, 0.01, 1.05, 6), metal, 0, 0.66, 0); }
        else if (a.v === 'saber') { mesh(w, torus(0.09, 0.012, Math.PI), gold, 0.02, 0.02, 0, 0, Math.PI / 2, -Math.PI / 2); for (let i = 0; i < 4; i++) mesh(w, box(0.075, 0.25, 0.018), metal, Math.pow(i / 3, 1.6) * 0.12, 0.22 + i * 0.23, 0, 0, 0, -0.12 - i * 0.1); }
        else if (a.v === 'cleaver') { mesh(w, cap(0.035, 0.18, 8), gold, 0, 0.12, 0, 0, 0, Math.PI / 2); mesh(w, box(0.24, 0.52, 0.026), metal, 0.06, 0.45, 0); mesh(w, box(0.03, 0.52, 0.04), dark, -0.07, 0.45, 0); }
        else {
          const L = a.v === 'short' ? 0.55 : a.v === 'great' ? 1.25 : 0.9, W = a.v === 'great' ? 0.075 : 0.055;
          mesh(w, cap(a.v === 'great' ? 0.04 : 0.035, a.v === 'great' ? 0.42 : 0.26, 8), gold, 0, hl / 2 + 0.02, 0, 0, 0, Math.PI / 2);
          mesh(w, cyl(W, W * 0.82, L, 4), metal, 0, hl / 2 + 0.04 + L / 2, 0, 0, Math.PI / 4, 0, 1, 1, 0.28); mesh(w, cone(W * 0.82, 0.16, 4), metal, 0, hl / 2 + 0.04 + L + 0.08, 0, 0, Math.PI / 4, 0, 1, 1, 0.28);
        }
      }
    } else {
      if (a.v === 'club') { mesh(w, cyl(0.11, 0.04, 0.85, 8), a.r >= 2 ? metal : MS(0x7a5a3a), 0, 0.36, 0); for (const [y, x] of [[0.5, 0.09], [0.65, -0.09], [0.3, 0.06]]) mesh(w, sph(0.04, 6, 5), MS(0x5a4028), x, y, 0.02); mesh(w, torus(0.1, 0.012), dark, 0, 0.62, 0, Math.PI / 2); }
      else {
        const hl = a.v === 'hammer' ? 0.8 : 0.62; mesh(w, cyl(0.03, 0.028, hl, 8), wood, 0, hl / 2 - 0.1, 0); mesh(w, torus(0.035, 0.01), gold, 0, 0.02, 0, Math.PI / 2);
        const hy = hl - 0.08;
        if (a.v === 'hammer') { mesh(w, box(0.36, 0.16, 0.16), metal, 0, hy, 0); for (const sx of [-1, 1]) mesh(w, box(0.03, 0.19, 0.19), dark, sx * 0.18, hy, 0); }
        else if (a.v === 'star') { mesh(w, sph(0.11, 12, 9), metal, 0, hy, 0); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; mesh(w, cone(0.03, 0.1, 5), metal, Math.cos(q) * 0.12, hy + (i % 2 ? 0.04 : -0.04), Math.sin(q) * 0.12, Math.sin(q) * 1.57, 0, -Math.cos(q) * 1.57); } mesh(w, cone(0.03, 0.1, 5), metal, 0, hy + 0.15, 0); }
        else { mesh(w, cyl(0.07, 0.07, 0.2, 8), metal, 0, hy, 0); for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3; mesh(w, box(0.1, 0.18, 0.02), metal, Math.cos(q) * 0.08, hy, Math.sin(q) * 0.08, 0, -q, 0); } mesh(w, cone(0.05, 0.08, 6), metal, 0, hy + 0.14, 0); }
      }
    }
  } else if (a.t === 'staff') {
    const pole = pivot(elR, 0, -0.29, 0.04); out.pole = pole; const shaft = MS(a.c);
    if (a.v === 'wand') { mesh(pole, cyl(0.025, 0.018, 0.62, 8), shaft, 0, 0.18, 0); mesh(pole, torus(0.035, 0.01), gold, 0, 0.44, 0, Math.PI / 2); mesh(pole, sph(0.065, 10, 8), glowM, 0, 0.52, 0); }
    else if (a.v === 'crystal') { mesh(pole, cyl(0.03, 0.026, 1.9, 8), shaft, 0, 0.28, 0); for (let i = 0; i < 3; i++) { const q = i * Math.PI * 2 / 3; mesh(pole, cone(0.02, 0.2, 4), gold, Math.cos(q) * 0.05, 1.3, Math.sin(q) * 0.05, Math.sin(q) * 0.4, 0, -Math.cos(q) * 0.4); } mesh(pole, cone(0.075, 0.24, 4), glowM, 0, 1.52, 0); mesh(pole, cone(0.075, 0.14, 4), glowM, 0, 1.33, 0, Math.PI, 0, 0); }
    else if (a.v === 'gnarl') { mesh(pole, cyl(0.045, 0.03, 2.0, 7), shaft, 0, 0.3, 0); for (const [y, x] of [[-0.2, 0.04], [0.4, -0.04], [0.9, 0.04]]) mesh(pole, sph(0.05, 6, 5), shaft, x, y, 0); mesh(pole, torus(0.12, 0.03, Math.PI * 1.35), shaft, 0.06, 1.38, 0, 0, 0, -0.4); mesh(pole, blob(0.075, 1), glowM, 0.08, 1.4, 0); }
    else { const bone = MS(0xe6dfc8); mesh(pole, cyl(0.035, 0.028, 2.0, 8), shaft, 0, 0.3, 0); for (const sx of [-1, 1]) mesh(pole, cone(0.035, 0.32, 6), bone, sx * 0.08, 1.38, 0, 0, 0, sx * -0.5); mesh(pole, sph(0.13, 14, 10), bone, 0, 1.42, 0, 0, 0, 0, 1, 1.05, 1.05); mesh(pole, sph(0.09, 12, 8), bone, 0, 1.33, 0.05, 0, 0, 0, 1, 0.6, 1); for (const sx of [-1, 1]) mesh(pole, sph(0.032, 8, 6), glowM, sx * 0.045, 1.44, 0.11); mesh(pole, blob(0.07, 1), glowM, 0, 1.62, 0); }
  } else {
    const hb = pivot(elL, 0, -0.29, 0.03); out.handBow = hb;
    const bw = MS(a.c), r = a.v === 'long' ? 0.72 : a.v === 'short' ? 0.43 : 0.55, d = a.v === 'long' ? 0.16 : 0.2, th = a.v === 'long' ? 0.024 : 0.028;
    mesh(hb, torus(r, th, Math.PI), bw, 0, d, 0, 0, Math.PI / 2, Math.PI, 1, d / r, 1);
    if (a.v === 'recurve') for (const sy of [-1, 1]) mesh(hb, cone(0.03, 0.16, 5), bw, 0, d * 0.1, sy * r * 0.98, sy * 0.9, 0, 0);
    if (a.glow) for (const sy of [-1, 1]) mesh(hb, sph(0.035, 8, 6), glowM, 0, d * 0.4, sy * r * 0.75);
    mesh(hb, cyl(0.006, 0.006, 2 * r, 4), MB(0xeae2c8), 0, d, 0, Math.PI / 2);
    mesh(hb, cyl(0.04, 0.04, 0.16, 8), MS(0x3a2414), 0, 0, 0, Math.PI / 2);
    hb.visible = false;
    const bb = pivot(torso, -0.02, 0.42, -0.24); bb.rotation.z = 0.55; out.backBow = bb;
    mesh(bb, torus(r, th * 0.95, Math.PI), bw, 0, 0, 0, 0, 0, -Math.PI / 2, d / r * 1.6, 1, 1);
  }
  return out;
}
