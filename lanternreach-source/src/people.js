// The game's people: heroes, villagers and human foes, each dressed from one shared wardrobe (people-assets.js).
// person(look, id) gives humanoid() in models.js the same joints it always had, so every walk, swing and wave works as before.
import { farther } from './far.js';
import { Bone, BufferAttribute, BufferGeometry, DoubleSide, Group, Matrix4, MeshLambertMaterial, Skeleton, SkinnedMesh, Sphere, Vector3 } from 'three';
import { picture, unzip } from './village.js';
import { lin } from './village-kit.js';
import { CROWD } from './crowd-looks.js';
import { boneMat, boneShape } from './bones.js';
import { REGALIA, regalia } from './regalia.js';
import { WEAR_C, WEAR_N, WEAR, WEAR_PACK, WEAR_SIZE } from './people-assets.js';
import { HEADS, HEADS_PACK, HEADS_SIZE } from './heads-assets.js';

/* ---------- who wears what: words from the wardrobe, on top of the colours each look already has ----------
   f: a woman's face and build   old: an older face   then hair, beard, clothes and hats by name */
const CAST = {
  hedda: 'f bun work scarf', corwin: 'old full coat', pike: 'cap full work jerkin', lise: 'f braid coat', wenna: 'f old wide long robe shawl', tamsin: 'f jerkin bracer', aldous: 'fur full jerkin mantle bracer', ilse: 'f long robe shawl',
  brann: 'full crop work bracer', greta: 'f braid work shawl', halvard: 'full', oskar: 'fur full coat scarf', brannoc: 'short full', tova: 'f fur braid coat scarf', hesk: 'f old robe shawl', garrow: 'full jerkin bracer', mott: 'cap moustache work scarf',
  fenna: 'f jerkin bracer', ylva: 'f robe', ostrava: 'f braid', runa: 'f top work bracer', maudrey: 'f old robe shawl', cobb: 'full coat', nessa: 'f bun work', tull: 'fringe robe cowl', iska: 'f jerkin bracer', orvel: 'old fringe long robe mantle',
  mags: 'f cap long work', odo: 'full crop work jerkin', saffa: 'f braid', oren: 'wrap full tunic mantle', ilsa: 'f wrap scarf jerkin bracer', halim: 'old fringe full robe cowl', nadira: 'f robe', tobi: 'straw short work', yusel: 'wrap full work',
  mara: 'f bun coat', garrick: 'crop full work jerkin', vey: 'wrap scarf jerkin bracer', osric: 'moustache', lin: 'f long robe mantle', tamsa: 'f old robe shawl', hulda: 'f fur braid jerkin bracer', bjarn: 'old long', ysmay: 'f robe', doran: 'wide short moustache coat bracer',
  perrin: 'cap short coat scarf', gunnar: 'old fur long coat', elsie: 'f straw long coat', tamsinw: 'f wrap long tunic mantle', rafi: 'wrap short jerkin', aldreth: 'f braid', vesper: 'long robe', osanne: 'f long robe', sable: 'f braid', merle: 'f robe mantle', dob: 'full crop coat',
  sedge: 'f robe', torvin: 'old long robe', una: 'f bun robe', wynn: 'short', nettie: 'f old long robe', morwen: 'f old robe', kasim: 'wrap short robe', ibbi: 'f top robe scarf', tallis: 'wild coat scarf', selim: 'blind robe', dagny: 'f bun work', ulf: 'old fringe robe', signy: 'f braid robe', pell: 'wild work bracer', dalia: 'f braid robe', zafir: 'full crop work', noor: 'f long robe', marrash: 'short robe', pimm: 'old wrap full tunic', rasha: 'f bun work', ashka: 'f top work', bebo: 'crop jerkin scarf', hadi: 'wrap full jerkin', grette: 'f old robe shawl',
};
for (const [id, words] of CROWD) CAST[id] = words;
const HAIR = ['short', 'crop', 'fringe', 'long', 'wild', 'bun', 'top', 'braid'], HATS = { wide: 'wide', straw: 'straw', cap: 'cap', fur: 'fur', wrap: 'wrap' };
const TRIM = [0xd9c79a, 0xb98f45, 0x5a3f2a, 0x8f4a34, 0x51656e, 0xe6dcc4], LEATHER = 0x7d5534, BELT = 0x6b4728, BRASS = 0xd6a24e;
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h ^ (h >>> 13)) >>> 0; };
const lum = (c) => ((c >> 16) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11) / 255, grey = (c) => Math.max(c >> 16, (c >> 8) & 255, c & 255) - Math.min(c >> 16, (c >> 8) & 255, c & 255) < 46;

function outfit(o, id, v) { // look and name to a list of [piece, first colour, second colour]
  const h = hash(id || JSON.stringify(o) + v), pick = (a, n) => a[(h >>> n) % a.length], w = new Set((CAST[id] || '').split(' ')), named = id in CAST, hero = !!o.wart, L = [], add = (...a) => L.push(a);
  const beard = o.beard && !['moustache'].some((k) => w.has(k)) ? (o.beard === true ? ['full', 'long', 'short'].find((k) => w.has(k)) || 'full' : o.beard === 'full' ? 'full' : o.beard) : w.has('long') && w.has('old') && o.beard ? 'long' : null;
  const f = o.garb ? !!REGALIA[o.garb].f : named ? w.has('f') : !beard && (['long', 'braid', 'top'].includes(o.hairStyle) || (!hero && v % 2 === 1)), hairC = o.hair || [0x3a2a1c, 0x5a3c22, 0x2a201a, 0x7a5430][(h >>> 5) % 4], old = w.has('old') || (!named && lum(hairC) > 0.5 && grey(hairC));
  const hat = Object.keys(HATS).find((k) => w.has(k)) || (o.helm ? 'helm' : o.hat === 'hood' ? 'hood' : o.hat === 'pointy' ? 'wide' : null), hood = hat === 'hood', plate = o.plate, robe = o.robe && !(plate && !o.robe);
  const skin = hero && o.skin === 0xcdbfae ? 0xcf9d7e : o.skin || 0xe2b896, /* the Gravecaller stays paler than the others, but alive */ tun = o.tunic || 0x3f6b3a, trim = lum(tun) > 0.55 ? pick([0x8a6a3c, 0x7a4a34, 0x5d6f70], 7) : pick(TRIM, 7), hatc = o.hatc || tun, boot = o.boot || 0x4a3524;
  add('head_' + (f ? 'f' : 'm') + (old || (!f && !beard && w.has('moustache')) ? 'o' : ''), skin, f ? hairC : hairC); add('eyes', o.eyeGlow || 0xffffff, o.eyeGlow || o.eyeC || pick([0x5a7f98, 0x6a4a2a, 0x5a7a46, 0x4a3524, 0x7a8a92], 11), o.eyeGlow ? 1 : 0);
  // hair and beard
  const style = HAIR.find((k) => w.has(k) && !(k === 'long' && beard === 'long')) || (o.hair ? o.hairStyle || (f ? pick(['long', 'braid', 'bun'], 3) : pick(['short', 'short', 'crop'], 3)) : hero && !o.hair && o.hat !== 'hood' && !o.helm ? null : 'crop');
  if (hood) { if (o.hair || !hero) add('hair_locks', hairC, hairC); } else if (style) { let s = style; if (hat && (s === 'wild' || s === 'top')) s = s === 'wild' ? 'short' : 'bun'; if ((hat === 'helm' || hat === 'wrap') && (s === 'bun' || s === 'short')) s = 'crop'; add('hair_' + s, hairC, hairC); }
  if (beard) add('beard_' + beard, o.beardC || hairC); else if (w.has('moustache')) add('moustache', hairC);
  if (hat === 'helm') add('helm', o.helm === true ? plate || 0x9aa4ad : o.helm, BRASS); else if (hood) add('hood', hatc, lum(hatc) > 0.5 ? 0x7a6a50 : trim); else if (hat) add('hat_' + hat, hat === 'straw' ? 0xd2ac62 : hat === 'fur' ? 0x6a4a34 : hatc, hat === 'fur' ? (lum(hatc) > 0.45 ? hatc : 0xa8937a) : hat === 'straw' ? hatc : trim);
  if (w.has('blind')) add('blindfold', 0x3a3040);
  // clothes
  const work = w.has('work') || (!named && o.apron && !robe), coat = w.has('coat') && !plate, jerkin = !plate && !robe && !coat && (w.has('jerkin') || (!named && !o.apron && (hero || (h >>> 9) % 3 > 0)));
  if (robe) add('robe', tun, trim); else if (coat) { add('waistcoat', 0xd8ccb0, pick([0x7a4f33, 0x6a3a34, 0x4a5a5a, 0x6d5f3a], 13)); add('coat', tun, trim); } else if (work) { add('workshirt', tun); add('roll', tun); } else add('tunic', tun, trim);
  if (jerkin) add('jerkin', pick([LEATHER, 0x6a4a34, 0x8a6240, 0x5a4634], 15), 0xd2b98a);
  if (o.apron) { add('apron', o.apron, lum(o.apron) > 0.5 ? 0x9a8464 : 0xb08a58); add('brace0', LEATHER); add('brace1', LEATHER); }
  if (!coat) { add('belt', BELT); add('buckle', BRASS, BRASS); if (!o.apron && (h >>> 17) % 3) add('pouch', 0x7a5432, BRASS); }
  if (plate) { add('cuirass', plate, BRASS); add('pauldron', plate, BRASS); add('vambrace', plate, BRASS); if (!robe) add('greaves', plate, BRASS); } else if (w.has('bracer') || (hero && !robe)) add('bracer', 0x6a4528, 0xb08a58);
  if (o.cape) add('cape', o.cape, trim); if (w.has('shawl') && !hood) add('mantle_shawl', mix(tun, 0xb9aea0, 0.55), trim); else if (!hood && !plate && (w.has('mantle') || (o.cape && !w.has('cowl')))) { add('mantle_short', o.cape || mix(tun, 0x3a3028, 0.35), trim); add('brooch', BRASS, 0xc8543a); }
  if (w.has('cowl')) add('cowl', mix(tun, 0x5a4a38, 0.4)); if (w.has('scarf')) add('scarf', pick([0xa8432f, 0xb98a3c, 0x4a6a7a, 0x6a7a48], 19), 0xe0d2b0);
  if (o.bow) add('bow', 0x8a5a30, 0x3c2616); if (o.bow || o.quiver) add('quiver', 0x74492a, 0xe0d4b8);
  if (o.shield) add('shield', o.shield === true ? 0x7a5a3a : o.shield, 0x8d9298);
  if (o.lamp) { add('lamp', 0x6a5440); add('lamp_glow', o.lampC || 0xffc861, 0, 1); }
  if (!robe) add('trousers', o.legs || 0x3a3024); add(robe ? 'boots_low' : 'boots_tall', boot === 0x2a2018 ? 0x4a3524 : boot, mix(boot, 0x8a6a48, 0.5));
  const glove = plate ? 0x5a4634 : o.gloves || skin, grips = (o.sword || o.staff || o.pole || o.skullStaff || o.wart ? 1 : 0) | (o.handLantern || o.shield || (o.wart && o.wart.t === 'bow') ? 2 : 0); add('hand_grip', glove, 0, 0, grips); add('hand_rest', glove, 0, 0, 3 ^ grips); // 1 right, 2 left
  if (o.garb) { const G = REGALIA[o.garb]; for (let i = L.length - 1; i >= 0; i--) if (G.drop.some((d) => L[i][0].startsWith(d))) L.splice(i, 1); add('garb_' + o.garb, 0xffffff); } // a boss: some things off, their own things on
  return { L, f, h, hat, big: o.big, thin: o.thin, face: traits(id) };
}
const mix = (a, b, t) => [16, 8, 0].reduce((s, k) => s | (Math.round(((a >> k) & 255) * (1 - t) + ((b >> k) & 255) * t) << k), 0);

/* ---------- pieces ---------- */
let bytes = null; const pieces = {};
// The carved heads and eyes (heads-assets.js): no picture, a colour at every corner. slot: whose colour it is mixed with, 0 the skin, 1 the hair, 2 nobody, 3 the iris
let carved = null; const SKIN_TONE = [1.72, 1.72, 1.5];
function carvedPiece(name) {
  const B = carved || (carved = unzip(HEADS_PACK, HEADS_SIZE)), [start, n, m, f] = HEADS[name]; let o = start; const u16 = (k) => { const a = new Uint16Array(k); let v = 0; for (let i = 0; i < k; i++) { const z = B[o + i] | (B[o + k + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; a[i] = v; } o += k * 2; return a; }, u8 = () => { const a = B.subarray(o, o + n); o += n; return a; };
  const X = [u16(n), u16(n), u16(n)], C = [u8(), u8(), u8()], slot = u8(), idx = u16(m), far = u16(f), p = new Float32Array(n * 3), q = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = [-0.16, 1.5, -0.16][k] + X[k][i] / 2e4; col[i * 3 + k] = (C[k][i] / 255) ** 2 * 2 * (slot[i] || name === 'eyes' ? 1 : SKIN_TONE[k]); } uv[i * 2] = 0.44; uv[i * 2 + 1] = 0.94; }
  for (let i = 0; i < m; i += 3) { const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3], u = [0, 1, 2].map((k) => p[b + k] - p[a + k]), v = [0, 1, 2].map((k) => p[c + k] - p[a + k]), w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const e of [a, b, c]) for (let k = 0; k < 3; k++) q[e + k] += w[k]; }
  for (let i = 0; i < n * 3; i += 3) { const l = Math.hypot(q[i], q[i + 1], q[i + 2]) || 1; q[i] /= l; q[i + 1] /= l; q[i + 2] /= l; }
  return { n, p, q, uv, idx, sl: null, bone: 'head', mirror: 0, sheen: 0, col, slot, far };
}
const FACETS = /^(head|hair|beard|hand)_|^moustache/; // cut into flat planes
function piece(name) { // unpacked once, in metres, standing and facing +z
  if (pieces[name]) return pieces[name]; if (HEADS[name]) return (pieces[name] = carvedPiece(name)); if (name.startsWith('garb_')) return (pieces[name] = regalia(name.slice(5))); const M = WEAR.parts[name]; if (!M) return null; const B = bytes || (bytes = unzip(WEAR_PACK, WEAR_SIZE)), n = M.nv, m = M.ni; let o = M.at;
  const plane = () => { const a = new Uint16Array(n); let v = 0; for (let i = 0; i < n; i++) { const z = B[o + i] | (B[o + n + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; a[i] = v; } o += n * 2; return a; }, i8 = () => { const a = new Int8Array(B.buffer, o, n); o += n; return a; };
  const P = [plane(), plane(), plane()], U = [plane(), plane()], X = i8(), Z = i8(), sl = M.sl ? new Uint8Array(B.buffer, o, n) : null, p = new Float32Array(n * 3), q = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = new Uint16Array(m);
  if (sl) o += n;
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = WEAR.lo[k] + P[k][i] * WEAR.step; let x = X[i] / 63, z = Z[i] / 63, y = 1 - Math.abs(x) - Math.abs(z); if (y < 0) { const t = x; x = (1 - Math.abs(z)) * (x >= 0 ? 1 : -1); z = (1 - Math.abs(t)) * (z >= 0 ? 1 : -1); } const l = Math.hypot(x, y, z) || 1; q[i * 3] = x / l; q[i * 3 + 1] = y / l; q[i * 3 + 2] = z / l; uv[i * 2] = U[0][i] / WEAR.uv; uv[i * 2 + 1] = U[1][i] / WEAR.uv; }
  for (let i = 0, top = 0; i < m; i++) { const d = B[o + i] | (B[o + m + i] << 8); idx[i] = top - d; if (!d) top++; }
  return (pieces[name] = { n, p, q, uv, idx, sl, bone: M.bone, mirror: M.mirror, sheen: M.sheen });
}

/* ---------- body: joints, build, face ---------- */
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, SIZE = 1.06, J = WEAR.joints, HEAD = [0, 1.628, 0.014];
const HIPS = 0, TORSO = 1, SKULL = 2, ARM = [3, 5], ELB = [4, 6], CAPE = 7, KNEE = [8, 9], LEG = [10, 11];
/* one or two strong features for everybody with a name, the same as in the Unreal version (traits.py), so nobody is the average of all the others.
   w face width, j jaw, cl cw chin length and width, ch full cheeks, cb cheekbones, e ears, nw nl nb nt nose width, length, bridge and tip, l lips, mw mh mouth width and height, bh bd brow height and depth */
const TRAITS = { orvel: 'w-.5 cl.5 nl.6 nb.5 ch-.5', aldous: 'e.8 nt.6 cw-.4', bjarn: 'nw.8 bd.7 j.5 cb.4', brannoc: 'j.7 cw.7 bd.5 w.3', brann: 'nw.5 nb.6 j.8 bd.8', halim: 'cb.8 ch-.4 nb.7 l.3', tull: 'ch.9 w.5 nt.4 bh.6 cl-.4', ostrava: 'nb.8 cb.7 j.4 l-.3', saffa: 'j.5 l.5 bd.5 cb.5', cobb: 'nl.8 nt.5 ch-.5 e.6 mw.4', corwin: 'w-.3 bh.6 cl.5 e.4', doran: 'j.6 nw.5 bd.6', maren: 'cb.7 nl.4 ch-.4 mw.3', tamsa: 'ch-.7 cb.8 nl.7 cl.4 e.5', elsie: 'ch.8 nt.7 cl-.4 mw.5 e.3', fenna: 'nt.6 bh.5 w-.3 l.3', pike: 'j.8 cw.8 mw.7 nw.6', garrick: 'nb.8 nl.5 j.5 bd.5 mw.3', garrow: 'ch-.6 bd.8 cl.6 nw.3', greta: 'ch.9 w.6 nw.5 cw.4', gunnar: 'nl.5 e.8 j-.3 mw.3', halvard: 'cw.9 j.6 bh.3 mw.4', hedda: 'ch.7 w.4 l.4 nt.4 cl-.2', hulda: 'j.7 cb.6 nb.6 bd.4', ilsa: 'w-.5 nl.5 l-.4 cb.5', iska: 'cl-.5 mw-.4 bd.3 cb.4 nw-.3', jory: 'nt.8 e.7 cw-.5 ch.4', ylva: 'cb.8 w-.3 nb.5 cl.3', lin: 'w-.4 l.4 cw-.5 nw-.4 bh.4', lise: 'j.4 nt.5 ch.3 bh-.3', mags: 'nl.7 cl.6 mw.6 ch-.3', mara: 'w-.4 bh.7 e.5 nt.5', hesk: 'nw.5 nl.6 ch-.5 cl.7', mott: 'ch.7 nw.7 e.5 mw.5', nadira: 'l.6 cb.5 j.3 nb.5 ch.3', nessa: 'j.5 nb-.5 nt.4 bd.4', odo: 'nl-.4 nw.6 ch.6 cl-.5', wenna: 'ch-.8 cl.5 nl.8 e.7 l-.5', oren: 'nl.8 bd.7 mw.6 ch-.3', oskar: 'ch.9 j.6 nt.6 l.4', osric: 'bd.9 j.7 nb.7 l-.4', perrin: 'w-.3 e.9 bh.6 cw-.3', pip: 'e.8 nt.8 bh.7 cl-.5 ch.4', rafi: 'nb.7 cb.6 mw.6', maudrey: 'j.4 l-.4 nl.5 bh.5 w.3', runa: 'cb.6 ch.3 nw.3 cw.3', ilse: 'w-.3 l-.2 bh.5 nl.3 ch-.3', ysmay: 'ch.5 nt.3 l.5 cl-.3', tamsin: 'j.5 nb.5 mw.4', tamsinw: 'nw.5 ch.6 mw.7 e.4', tobbin: 'nw.9 j.6 ch.5 cw.5', tobi: 'nl.7 w-.5 e.6', tova: 'bd.6 j.5 cb.7', vey: 'ch-.8 cb.8 nb.7 cl.4', ysolde: 'cb.9 nb.5 j.3 ch-.5 cl.2', yusel: 'nl.9 nt.4 mw.8 bh.6 cw-.3' };
const traits = (id) => { const T = {}; for (const m of (TRAITS[id] || '').matchAll(/([a-z]+)(-?\.\d)/g)) T[m[1]] = +m[2]; return Object.keys(T).length ? T : null; };
function build(o) { // how this body differs from the one the clothes were cut on
  const W = o.big ? 1.13 : o.thin ? 0.9 : 1, D = o.big ? 1.12 : o.thin ? 0.92 : 1, F = o.f ? 1 : 0, r = (k, a) => (((o.h >>> k) % 32) / 31 - 0.5) * 2 * a;
  const face = { jaw: r(2, 0.13) + (o.big ? 0.08 : 0) - F * 0.03, long: r(7, 0.09), wide: r(12, 0.045), nose: 0.003 + r(17, 0.0065), nw: r(22, 0.2), cheek: r(4, 0.006), brow: r(9, 0.0035), tilt: r(14, 0.12), lip: r(19, 0.003), eye: r(24, 0.07), chin: r(27, 0.006) };
  const T = o.face, q = (k) => (T[k] || 0) * 2.1; if (T) { for (const [k, m] of [['w', 'wide'], ['j', 'jaw'], ['nl', 'nose'], ['nw', 'nw'], ['cb', 'cheek'], ['l', 'lip'], ['cl', 'long']]) if (T[m === 'long' ? 'cl' : k]) face[m] *= 0.3; face.wide += q('w') * 0.055; face.jaw += q('j') * 0.13; } // a chosen feature wins from a drawn one
  const shift = (x) => (W - 1) * x - F * 0.013 * Math.sign(x); // arms move out or in with the shoulders
  const at = (q, side) => [q[0] * side + shift(q[0] * side), q[1], q[2]];
  const flesh = (v, limb) => { // cloth and armour
    let [x, y, z] = v; if (limb) return [x + shift(x > 0 ? 0.24 : -0.24) + (x - Math.sign(x) * 0.24) * (W - 1) * 0.6, y, z * (1 + (D - 1) * 0.6)];
    const a = ss(0.17, 0.24, Math.abs(x)) * ss(0.9, 1.0, y), ws = 1 - F * 0.1 * Math.exp(-(((y - 1.14) / 0.1) ** 2)), belly = o.big ? 0.05 * Math.exp(-(((y - 1.12) / 0.16) ** 2)) : 0; const bx = x * W * ws * (1 - F * 0.075 * ss(1.28, 1.48, y)), ax = x + shift(x) + 0; x = bx * (1 - a) + ax * a; z = z * D * ws + (z > 0 ? belly * (1 - a) * ss(0, 0.08, z) : 0);
    if (F && z > 0) z += 0.030 * (Math.exp(-(((y - 1.375) / 0.065) ** 2) - ((Math.abs(x) - 0.07) / 0.06) ** 2)) * ss(0.02, 0.09, z); return [x, y, z]; };
  const skull = (v, hair, hat) => { // the same few bones, moved a little: enough to tell people apart
    let x = v[0], y = v[1] - HEAD[1], z = v[2] - HEAD[2]; const s = Math.sign(x), ax = Math.abs(x), g = (a, b, c, r2) => Math.exp(-((ax - a) ** 2 + (y - b) ** 2 + (z - c) ** 2) / (r2 * r2)), hd = ss(-0.03, 0.03, y);
    if (hat && hat !== 'hood') { const k = ss(hair ? 0.165 : 0.2, hair ? 0.2 : 0.235, y) * (hair ? (hat === 'helm' ? 0.16 : 0.24) : 0.13); x *= 1 - k; z = -0.018 + (z + 0.018) * (1 - k); y = 0.176 + (y - 0.176) * (y > 0.176 ? 1 - k * 1.8 : 1); }
    const n = g(0, 0.1, 0.112, 0.02), ck = g(0.05, 0.1, 0.066, 0.028), br = g(0.036, 0.158, 0.085, 0.022); z += n * face.nose + br * face.brow + g(0, 0.056, 0.1, 0.02) * face.lip + g(0, 0.018, 0.08, 0.024) * face.chin; x += s * ck * face.cheek + x * n * face.nw; y += (ax - 0.036) * face.tilt * Math.exp(-(((y - 0.148) / 0.022) ** 2)) * (z > 0.04 ? 1 : 0) - n * face.nose * 0.5;
    if (T) { // the named ones
      const nose = g(0, 0.1, 0.112, 0.024), tip = g(0, 0.094, 0.122, 0.016), bridge = g(0, 0.127, 0.098, 0.019), full = g(0.05, 0.062, 0.062, 0.034), bone = g(0.056, 0.104, 0.062, 0.025), brow = g(0.034, 0.158, 0.085, 0.024), mouth = Math.exp(-(((y - 0.056) / 0.016) ** 2)) * ss(0.05, 0.08, z), chin = ss(0.05, 0.012, y) * ss(0.0, 0.05, z) * hd, ear = hair ? 0 : g(0.082, 0.112, -0.004, 0.034);
      const dy = -nose * 0.011 * q('nl') + tip * 0.005 * q('nt') + mouth * 0.006 * q('mh') + brow * 0.007 * q('bh') - chin * 0.013 * q('cl') + ear * (y - 0.112) * 0.5 * q('e');
      z += nose * 0.009 * q('nl') + tip * 0.009 * q('nt') + bridge * 0.011 * q('nb') + full * 0.007 * q('ch') + bone * 0.004 * q('cb') + brow * 0.01 * q('bd') + mouth * 0.005 * q('l') + chin * 0.006 * q('cl'); x += x * (nose * 0.5 * q('nw') + tip * 0.35 * q('nt') + mouth * 0.24 * q('mw') + chin * 0.26 * Math.exp(-((ax / 0.05) ** 2)) * q('cw')) + s * (full * 0.013 * q('ch') + bone * 0.009 * q('cb') + ear * 0.017 * q('e')); y += dy; }
    x *= 1 + (face.wide + face.jaw * ss(0.115, 0.02, y)) * hd; if (y < 0.13) y = 0.13 + (y - 0.13) * (1 + face.long * hd); return [x, y + HEAD[1], z + HEAD[2]]; };
  const eye = (v) => { const s = v[0] < 0 ? -1 : 1, c = [0.0388 * s, HEAD[1] + 0.127, HEAD[2] + 0.0686], k = 1; return skull([c[0] + (v[0] - c[0]) * k, c[1] + (v[1] - c[1]) * k, c[2] + (v[2] - c[2])]); };
  return { flesh, skull, eye, shift, at, W, tall: 1 + r(1, 0.025) - F * 0.028 + (o.big ? 0.015 : 0) };
}
const along = (x, y, z, p, r) => { const d = [r[0] - p[0], r[1] - p[1], r[2] - p[2]]; return ((x - p[0]) * d[0] + (y - p[1]) * d[1] + (z - p[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2); };
// Hollowmere's five have clothes of their own; this gives each a face of their own too
export const faceOf = (id) => build({ h: hash(id), face: traits(id) }).skull;
export function carvedHead(id, look) { // a mesh for a body that has clothes of its own; same joints: 1 the body, 2 the head
  const o = { h: hash(id), face: traits(id), f: look.f, hat: null, L: [['head_' + look.head, look.skin, look.hair], ['eyes', 0xffffff, look.eye, 0]] }, had = cache.get('head ' + id), G = dress(o, 'head ' + id); if (!had) { const a = G.g.attributes.position.array; for (let i = 0; i < a.length; i++) a[i] /= SIZE; } return { geometry: G.g, material: cloth() }; // these bodies are enlarged as a whole
}
function grip(bone, x, y, z, sleeve, out) { // which joints pull this corner, and how hard: [joint, weight, ...]
  const sd = x < 0 ? 0 : 1, ax = Math.abs(x); let t;
  switch (bone) {
    case 'skull': return out(SKULL, 1); case 'stiff': return out(TORSO, 1); case 'arm': return out(ARM[sd], 0.6, TORSO, 0.4); case 'skirt': bone = 'robe'; break; // what a boss wears
    case 'head': t = ss(1.55, 1.61, y); return out(TORSO, 1 - t, SKULL, t);
    case 'elL': return out(ELB[0], 1); case 'elR': return out(ELB[sd], 1); case 'armR': return out(ARM[sd], 0.6, TORSO, 0.4); case 'boot': t = ss(0.5, 0.58, y); return out(KNEE[sd], 1 - t * 0.6, LEG[sd], t * 0.6);
    case 'hips': return out(HIPS, 1); case 'torso': return out(TORSO, 1); case 'cape': t = ss(1.44, 1.16, y); return out(TORSO, 1 - t, CAPE, t);
    case 'legs': { const top = ss(0.84, 1.0, y), k = ss(0.62, 0.44, y), r = ss(-0.03, 0.03, x), s = 1 - top; return ax < 0.03 && k < 0.01 ? out(HIPS, top, LEG[0], s * (1 - r), LEG[1], s * r) : out(HIPS, top, LEG[sd], s * (1 - k), KNEE[sd], s * k); }
    case 'plate': t = ss(1.0, 1.12, y); return out(HIPS, 1 - t, TORSO, t);
    case 'hood': t = ss(1.55, 1.66, y); if (t > 0) return out(TORSO, 1 - t, SKULL, t); // falls through
    case 'mantle': t = 0.3 * ss(0.14, 0.27, ax) * ss(1.62, 1.5, y); return out(TORSO, 1 - t, ARM[sd], t);
  }
  // the sleeves, sharing with the body near the shoulder; then the body; then the skirt that follows the legs
  if (sleeve > 0) { const a = J.sh, e = J.el, w = J.wr, u = along(ax, y, z, a, e), u2 = along(ax, y, z, e, w), arm = sleeve * ss(-0.08, 0.26, u), low = ss(-0.12, 0.2, u2); if (arm > 0) return out(TORSO, 1 - arm, ARM[sd], arm * (1 - low), ELB[sd], arm * low); }
  if (y > 0.98) { t = ss(1.0, 1.14, y); return out(HIPS, 1 - t, TORSO, t); }
  const long = bone === 'robe', pull = long ? 0.92 * ss(1.0, 0.66, y) : 0.8 * ss(1.0, 0.68, y), r = ss(-0.13, 0.13, x), kn = long ? 0.62 * ss(0.62, 0.22, y) : 0; // three joints at most
  return kn > 0 ? out(LEG[0], pull * (1 - r) * (1 - kn) + (1 - pull) * 0.5, LEG[1], pull * r * (1 - kn) + (1 - pull) * 0.5, KNEE[sd], pull * kn) : out(HIPS, 1 - pull, LEG[0], pull * (1 - r), LEG[1], pull * r);
}
const DYED = new Set(['tunic', 'robe', 'coat', 'workshirt', 'roll', 'cape', 'cowl', 'mantle_shawl', 'mantle_short', 'hat_wrap', 'hood', 'scarf']), cache = new Map(), dye = (c) => { const l = lin(c, 1.6), g = l[0] * 0.3 + l[1] * 0.59 + l[2] * 0.11; return l.map((x) => (x + (g - x) * 0.32) * 0.97 + 0.012); }; // cloth is never quite as bright, or as black, as paint
const tint = (t, slot, q) => (slot === 0 ? t.a[q] : slot === 2 && !t.glow ? 1.6 : t.b[q]);
function dress(o, key) { // one mesh per person
  const hit = cache.get(key); if (hit) { cache.delete(key); cache.set(key, hit); return hit; }
  const B = build(o), T = o.L.map(([name, a, b, glow, side]) => ({ P: piece(name), name, a: dye(a || 0xffffff), b: dye(b || a || 0xffffff), glow, side })).filter((t) => t.P); let nv = 0, ni = 0; const both = (t) => (t.P.mirror ? [0, 1, 1, 2][t.side ?? 3] : 1); for (const t of T) { nv += t.P.n * both(t); ni += t.P.idx.length * both(t); }
  const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), uv = new Float32Array(nv * 2), A = new Uint16Array(nv * 4), C = new Uint16Array(nv * 4), si = new Uint8Array(nv * 4), sw = new Uint8Array(nv * 4), idx = new (nv > 65535 ? Uint32Array : Uint16Array)(ni); let v = 0, n = 0; const c16 = (x) => Math.min(65535, Math.round(x * 32768));
  const over = T.some((t) => t.name.startsWith('mantle') || t.name === 'hood'), steel = T.some((t) => t.name === 'greaves'), leg = (x, y, z) => { const s = Math.sign(x), c = s * (0.1 + 0.008 * ss(0.9, 0.3, y)), k = steel ? 1 - 0.3 * ss(0.74, 0.62, y) : 1, l = ss(0.62, 0.9, y); return y > 0.85 ? B.flesh([x * (1 - 0.07 * ss(0.86, 0.9, y)), y, z * (1 - 0.09 * ss(0.86, 0.9, y))]) : [(c + (x - c) * k) * (1 + (B.W - 1) * l) + (1 - l) * (B.W - 1) * 0.11 * s, y, z * k]; }; // under plate the trousers are tied close
  const parts = []; for (const t of T) { parts.push([t.name, n]); const P = t.P, hb = P.bone === 'head', hair = t.name.startsWith('hair_'), limb = P.bone === 'elL' || P.bone === 'elR' || P.bone === 'armR', boot = P.bone === 'boot', hand = t.name.startsWith('hand_'), facet = FACETS.test(t.name);
    for (const m of P.mirror ? [1, -1] : [1]) { if (P.mirror && !((t.side ?? 3) & (m > 0 ? 1 : 2))) continue; const base = v;
      for (let i = 0; i < P.n; i++, v++) { let x = P.p[i * 3] * m, y = P.p[i * 3 + 1], z = P.p[i * 3 + 2], k = 0, sum = 0;
        const tag = P.tags ? P.tags[i] : P.bone; grip(tag, x, y, z, P.sl ? P.sl[i] / 255 : 0, (...g) => { for (let q = 0; q < g.length; q += 2) if (g[q + 1] > 0.004) { si[v * 4 + k] = g[q]; const u = Math.round(g[q + 1] * 255); sw[v * 4 + k++] = u; sum += u; } sw[v * 4] += 255 - sum; });
        const r = P.tags ? (tag === 'skull' || tag === 'stiff' ? [x, y, z] : B.flesh([x, y, z], tag === 'arm')) : t.name === 'eyes' ? B.eye([x, y, z]) : hb || (P.bone === 'hood' && y > 1.6) ? B.skull([x, y, z], hair, o.hat) : hand ? [x + B.shift(x), y, z] : boot ? [x + (B.W - 1) * 0.11 * m, y, z] : P.bone === 'legs' ? leg(x, y, z) : B.flesh([x, y, t.name === 'apron' ? z + 0.009 : over && t.name === 'cape' ? z * (1 - 0.16 * ss(1.27, 1.36, y)) : z], limb);
        pos[v * 3] = r[0] * SIZE; pos[v * 3 + 1] = r[1] * SIZE; pos[v * 3 + 2] = r[2] * SIZE; nor[v * 4] = P.q[i * 3] * m * 127; nor[v * 4 + 1] = P.q[i * 3 + 1] * 127; nor[v * 4 + 2] = P.q[i * 3 + 2] * 127; nor[v * 4 + 3] = DYED.has(t.name) ? 127 : 0; uv[v * 2] = P.uv[i * 2]; uv[v * 2 + 1] = P.uv[i * 2 + 1];
        for (let q = 0; q < 3; q++) { const own = P.col ? P.col[i * 3 + q] * (P.slot ? tint(t, P.slot[i], q) : 1) : 0; A[v * 4 + q] = c16(P.col ? own : t.a[q]); C[v * 4 + q] = c16(P.col ? own : t.b[q]); } C[v * 4 + 3] = facet ? 65535 : 0; A[v * 4 + 3] = P.gleam ? (P.gleam[i] > 1 ? 65535 : Math.round(P.gleam[i] * 60000)) : t.glow ? 65535 : Math.round(P.sheen * 60000); }
      for (let i = 0; i < P.idx.length; i += 3) { idx[n++] = base + P.idx[i]; idx[n++] = base + P.idx[i + (m > 0 ? 1 : 2)]; idx[n++] = base + P.idx[i + (m > 0 ? 2 : 1)]; } } }
  const g = new BufferGeometry(), at = (k, a, s, nm) => g.setAttribute(k, new BufferAttribute(a, s, nm)); at('position', pos, 3); at('normal', nor, 4, true); at('uv', uv, 2); at('dyeA', A, 4, true); at('dyeB', C, 4, true); at('skinIndex', si, 4); at('skinWeight', sw, 4, true); g.setIndex(new BufferAttribute(idx, 1)); g.boundingSphere = new Sphere(new Vector3(0, 1.1, 0), 1.7);
  if (T.length > 1 && T[0].P.far && T[1].P.far) { const a = T[0].P, b = T[1].P; g.userData.kept = { n: a.n + b.n, idx: [...a.far, ...Array.from(b.far, (i) => i + a.n)] }; } // far away the face stays a face (far.js)
  const r = { g, B, parts }; cache.set(key, r); if (cache.size > 220) { const [k, x] = cache.entries().next().value; cache.delete(k); x.g.dispose(); } return r;
}
let mat = null;
export function cloth() { // one material for everyone: the piece's own colours, dyed twice, with a cheap gleam for metal and hair
  if (mat) return mat; mat = new MeshLambertMaterial({ map: picture(WEAR_C, true), normalMap: picture(WEAR_N), side: DoubleSide });
  mat.onBeforeCompile = (sh) => { sh.vertexShader = 'attribute vec4 dyeA, dyeB; varying vec4 vDyeA; varying vec3 vDyeB; varying float vFacet;\n' + sh.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vDyeA = dyeA; vDyeB = dyeB.rgb; vFacet = dyeB.a;');
    sh.fragmentShader = 'varying vec4 vDyeA; varying vec3 vDyeB; varying float vFacet;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n vec3 wearN = texture2D( normalMap, vNormalMapUv ).xyz; diffuseColor.rgb *= 2.0 * mix( vDyeA.rgb, vDyeB, smoothstep( 0.25, 0.75, wearN.z ) );')
      .replace('#include <normal_fragment_maps>', 'vec2 wearT = wearN.xy * 2.0 - 1.0; normal = normalize( tbn * vec3( wearT, sqrt( max( 0.05, 1.0 - dot( wearT, wearT ) ) ) ) ); vec3 cutN = cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ); if ( vFacet > 0.5 && dot( cutN, cutN ) > 0.0 ) normal = normalize( mix( normal, normalize( cutN ), 0.88 ) );')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { float glow = step( 0.99, vDyeA.a ), sheen = vDyeA.a * ( 1.0 - glow ); vec3 up = ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz; float h = dot( reflect( - normalize( vViewPosition ), normal ), up );
          vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse; float sky = mix( 0.35, 1.0, smoothstep( -0.2, 0.0, h ) ) * mix( 1.0, 0.55, smoothstep( 0.0, 0.16, h ) ) + 1.5 * smoothstep( 0.42, 0.95, h );
          reflectedLight.directDiffuse *= mix( 1.0, 0.75 + 1.1 * smoothstep( 0.35, 1.0, lit.g / max( diffuseColor.g, 0.02 ) ), sheen ); reflectedLight.indirectDiffuse *= mix( 1.0, sky, sheen ); totalEmissiveRadiance += diffuseColor.rgb * glow; }`); };
  mat.customProgramCacheKey = () => 'wear'; return mat;
}
let turn = 0;
const REST = { armL: [0, 0, -0.08], elL: [-0.25, 0, 0], armR: [0, 0, 0], elR: [-0.35, 0, 0], cape: [0.08, 0, 0] };
export function person(o, id) {
  const dead = o.ribs || o.jaw, v = id || o.garb ? 0 : o.wart ? 0 : turn++ % 4, { a: _, ...rest } = o, key = (id || v) + JSON.stringify(rest, (k, x) => (k === 'wart' ? 1 : x)), hit = cache.get(key), O = dead ? {} : hit ? hit.O : outfit(o, id, v), G = dead ? { g: boneShape(SIZE, J), B: build({ h: 0 }), parts: [] } : dress(O, key), B = G.B; if (!dead) G.O = O;
  const root = new Group(), body = new Group(); root.add(body); const S = (p) => p.map((x) => x * SIZE), bone = (parent, p, rot) => { const b = new Bone(); parent.updateWorldMatrix(true, false); b.position.fromArray(S(p)).applyMatrix4(new Matrix4().copy(parent.matrixWorld).invert()); if (rot) b.rotation.set(...rot); parent.add(b); b.updateMatrixWorld(); return b; };
  const hips = bone(body, [0, 1, 0]), torso = bone(body, [0, 1, 0]), head = bone(torso, [0, 1.6, 0]), leg = [-1, 1].map((s) => bone(hips, [J.hip[0] * s * B.W, J.hip[1], J.hip[2]])), knee = [-1, 1].map((s, i) => bone(leg[i], [J.kn[0] * s * B.W, J.kn[1], J.kn[2]]));
  const armL = bone(torso, B.at(J.sh, -1), REST.armL), elL = bone(armL, B.at(J.el, -1), REST.elL), armR = bone(torso, B.at(J.sh, 1), REST.armR), elR = bone(armR, B.at(J.el, 1), REST.elR), cape = bone(torso, [0, 1.4, -0.12], REST.cape);
  const m = new SkinnedMesh(G.g, dead ? boneMat() : cloth()); m.bind(new Skeleton([hips, torso, head, armL, elL, armR, elR, cape, ...knee, ...leg]), new Matrix4()); m.boundingSphere = new Sphere(new Vector3(0, 1.1, 0), 1.9); m.receiveShadow = true; root.add(m); farther(m);
  // weapons were made for the old hands and back: these stand where those were
  const hold = (el, s, lower = 0) => { const w = B.at(J.wr, s), e = B.at(J.el, s), l = Math.hypot(w[0] - e[0], w[1] - e[1], w[2] - e[2]), p = w.map((x, i) => (x + ((x - e[i]) / l) * 0.088) * SIZE); const h = new Group(); el.updateWorldMatrix(true, false); h.position.fromArray(p).applyMatrix4(new Matrix4().copy(el.matrixWorld).invert()); h.position.y += 0.29 * Math.cos(lower) + 0.02 * Math.sin(lower); h.position.z += 0.29 * Math.sin(lower) - 0.02 * Math.cos(lower); h.rotation.x = lower; el.add(h); return h; }, back = new Group(); back.scale.x = 0.7; back.position.set(-0.03, 0.95 - SIZE, o.cape || O.hat === 'hood' ? -0.07 : -0.03); torso.add(back);
  body.scale.setScalar(B.tall); root.userData.cape = cape; root.userData.parts = G.parts; root.userData.keep = true;
  return { look: { ...o, who: id, shield: 0, bow: 0, quiver: 0 }, root, body, hips, torso, head, legs: leg, knees: knee, arms: [armL, armR], elbows: [elL, elR], hands: [hold(elL, -1), hold(elR, 1, o.sword && !o.wart ? (id ? 0.8 : 0.45) : 0)], back };
}
