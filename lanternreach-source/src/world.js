import { EVE } from './hours.js';
// Terrain, scenery and collision for Mossbrook Vale.
import { dressTowns } from './towns.js';
import { addLod, dressNature, natureTick, shadeFar } from './nature.js';
import { dressProps, sledge } from './props.js';
import { frostwatch as frostCity, PLACES } from './frost-city.js';
import { sunspan } from './sun-city.js';
import { haybarrow } from './farm.js';
import { borders } from './borders.js';
import { pieces } from './pieces.js';
import { here, onFrame } from './nature.js';
import { edgeOf, takeBack } from './nature.js';
let landPieces = null; // Dec 30: makes the land a little every frame (pieces.js)
import { MORE } from './more-houses.js';
import { COTTAGE_BLOCKS } from './cottage.js';
import { buildHollowmere, HOLLOWMERE } from './village.js';
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LANTERNS as LANTERNS_W, BEACON as BEACON_W, SHRINE as SHRINE_W, SHRINES as SHRINES_W } from './data.js';
import { W, U, S, sAt, K, Z0, ZA } from './warp.js';
import { blaze, WARM } from './fires.js';
import { CAVE_X0, caveFloor, caveCollide, caveInside, inTubeArea, inTubeCorridor, beforeDoor, TUBE_UNI } from './caves.js';

export const EXT = 1310; // x reach of the land (the stretched snow and south are wide)
// Dec 24: the Sunscar Desert, a zone of its own south of the vale's mountains, reached through the Sunward Pass (all in design units)
export const DZ = 352, DH = 116, DX = 158; // the desert's centre z, half depth and half width, rim included
export const DPASS_N = 176, DPASS_S = 252, DXI = 136, DZI1 = 448; // the pass, and how far you can walk inside the desert
export const dpassX = z => 58 + Math.sin((z - 176) * 0.06) * 4;
export const inDesertD = z => z > 206;
const mDes = (x, z) => Math.min(DX - Math.abs(x), DH - Math.abs(z - DZ)); // how far inside the desert's rim a point is
export const ZE_S = Math.ceil(W(0, 214)[1] + 26); // the vale's far south edge (its map stops here)
export const ZE = Math.ceil(W(0, DZ + DH + 8)[1] + 26); // the far south edge of everything
// the height map runs from the south edge (z 210) past the snowy north and through Blackmire, the swamp beyond the mountains (z -630)
export const ZN = -630;
// two height grids: every step in the north, every other step in the wide stretched south
const XN = 720, ZNE = -150, N1 = XN * 2 + 1, NZ1 = ZNE - ZN + 1, HM1 = new Float32Array(N1 * NZ1);
const CS = 2, ZS0 = ZNE - 16, N2 = Math.round(EXT * 2 / CS) + 1, NZ2 = Math.round((ZE - ZS0) / CS) + 1, HM2 = new Float32Array(N2 * NZ2);
const N = N2, NZ = NZ2; // (kept for the water's depth map, which uses the south grid's spacing over the whole map)
export const BOUND = 182;
export const SZ = -410, ZMIN = SZ - BOUND; // Blackmire's centre and its far edge
export const PASS_N = -176, PASS_S = -238; // the mountain wall between the snow and the swamp; Northgate Pass is the one way through
export const passX = z => 1 + Math.sin((z + 176) * 0.07) * 4;
export const inSwamp = z => z < -211;

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(i, j) { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967295; }
function vn(x, z) { const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j; const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
export function fbm(x, z) { return vn(x, z) * 0.5 + vn(x * 2.1 + 5.3, z * 2.1 + 9.1) * 0.25 + vn(x * 4.3 + 11.7, z * 4.3 + 3.9) * 0.125; }
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const dist = (x, z, p) => { const a = x - p.x, b = z - p.z; return Math.sqrt(a * a + b * b); };
const gauss = (x, z, p, r) => { const q = ((x - p.x) ** 2 + (z - p.z) ** 2) / (r * r); return q > 40 ? 0 : Math.exp(-q); }; // too far off to matter

export const P = { village: { x: 0, z: 55 }, lake: { x: -55, z: 58 }, farm: { x: 44, z: 60 }, forest: { x: 48, z: -10 }, hills: { x: -52, z: -30 }, mire: { x: -80, z: 2 }, tower: { x: 0, z: -74 }, hollow: { x: 70, z: -72 }, camp: { x: -14, z: 28 },
  downs: { x: 14, z: 142 }, wayrest: { x: -6, z: 112 }, stones: { x: 44, z: 152 }, quarry: { x: 144, z: 12 }, pikecamp: { x: 114, z: 40 }, banditcamp: { x: 152, z: 66 },
  fen: { x: -142, z: 4 }, wenna: { x: -112, z: 34 }, ridge: { x: -40, z: -142 }, lodge: { x: -8, z: -114 }, den: { x: -82, z: -160 },
  northgate: { x: 2, z: -158 }, kettle: { x: 100, z: -150 }, glimmer: { x: 48, z: -142 }, whitepine: { x: 136, z: -138 }, rimeglass: { x: 150, z: -98 }, barrows: { x: -128, z: -140 }, cairns: { x: -150, z: -104 }, icecairn: { x: -104, z: -96 },
  dunehold: { x: 58, z: 268 }, saltpan: { x: -40, z: 292 }, reddunes: { x: 112, z: 318 }, palmwell: { x: 0, z: 362 }, oasis: { x: -18, z: 344 }, bonefield: { x: -108, z: 330 }, canyon: { x: 102, z: 414 }, redcliff: { x: 120, z: 384 }, ashcamp: { x: -100, z: 392 }, temple: { x: -62, z: 436 }, glass: { x: 34, z: 438 },
  murkholm: { x: 4, z: -272 }, reedwatch: { x: -112, z: -420 }, abbey: { x: 118, z: -470 }, sunkmere: { x: -64, z: -330 }, gloomwood: { x: 96, z: -330 }, drownedway: { x: -30, z: -470 }, rotgrove: { x: 2, z: -548 }, hollowfen: { x: -130, z: -540 } };
// deep pools in Blackmire you have to walk round
const MERES = [[-26, -428, 15], [-64, -330, 20], [-40, -300, 9], [60, -380, 14], [-90, -390, 12], [30, -450, 11], [-60, -510, 13], [140, -410, 12], [-150, -440, 10], [80, -540, 12]];
// flat ground for the new outposts
export const OUTPOSTS = [{ x: -6, z: 112, r: 15 }, { x: 114, z: 40, r: 12 }, { x: 152, z: 66, r: 12 }, { x: -112, z: 34, r: 10 }, { x: -8, z: -114, r: 21 },
  { x: 2, z: -158, r: 12, gate: true }, { x: 100, z: -150, r: 15 }, { x: 38, z: -124, r: 7 }, { x: -108, z: -124, r: 8 }, { x: 128, z: -122, r: 7 },
  { x: 4, z: -272, r: 17, swamp: true }, { x: -112, z: -420, r: 11, swamp: true }, { x: 118, z: -470, r: 12, swamp: true },
  // the desert's towns and camps
  { x: 58, z: 268, r: 17, des: true }, { x: 0, z: 362, r: 15, des: true }, { x: 120, z: 384, r: 11, des: true }, { x: -100, z: 392, r: 11, des: true }, { x: -48, z: 428, r: 8, des: true }];
export const PATHS_D = [
  [[0, 55], [20, 58], [32, 60]],
  [[0, 55], [4, 30], [18, 8], [36, -4], [46, -10]],
  [[4, 30], [1, 2], [-2, -30], [0, -62]],
  [[1, 2], [-24, -12], [-44, -24]],
  [[-1, 14], [-30, 12], [-58, 6], [-70, 3]],
  [[46, -10], [58, -40], [64, -60]],
  [[0, 55], [-24, 53]],
  [[-1, 22], [-12, 27]],
  [[0, 55], [8, 66], [8, 84], [-4, 100], [-6, 112], [6, 130], [18, 146], [40, 152]],
  [[46, -10], [72, 6], [96, 26], [114, 40], [132, 26], [144, 12]],
  [[114, 40], [136, 52], [152, 66]],
  [[-70, 3], [-92, 16], [-112, 34], [-130, 18], [-146, 6]],
  [[0, -62], [-9, -70], [-10, -92], [-9, -104], [-8, -114], [-20, -125], [-28, -132], [-44, -146]],
  [[-28, -132], [-62, -152], [-80, -158]],
  // the snowy north
  [[-8, -114], [-2, -128], [3, -144], [2, -158]],
  [[-2, -128], [16, -126], [38, -124], [64, -132], [84, -144], [100, -150]],
  [[100, -150], [116, -132], [128, -122], [142, -108], [150, -98]],
  [[-28, -132], [-52, -128], [-80, -124], [-108, -124], [-126, -138]],
  [[-108, -124], [-132, -112], [-150, -104]], [[-108, -124], [-106, -110], [-104, -100]],
  // Northgate Pass, down into Blackmire
  [[2, -158], ...Array.from({ length: 9 }, (_, i) => { const z = -168 - i * 10; return [+passX(z).toFixed(2), z]; }), [4, -256], [4, -272]],
  // Blackmire causeways
  [[4, -272], [-2, -300], [-12, -340], [-14, -370], [0, -420], [8, -450], [-8, -500], [2, -548]],
  [[-14, -370], [-46, -380], [-80, -404], [-112, -420]],
  [[0, -420], [40, -428], [80, -446], [118, -470]],
  [[4, -272], [40, -290], [80, -312], [96, -330]],
  [[-112, -420], [-118, -470], [-130, -540]],
  // the Sunward Pass, from the standing stones south through the mountains to Dunehold
  [[40, 152], [48, 164], ...Array.from({ length: 9 }, (_, i) => { const z = 176 + i * 9.5; return [+dpassX(z).toFixed(2), z]; }), [58, 268]],
  // the Sunscar Desert
  [[58, 268], [34, 300], [12, 330], [2, 348], [0, 362]],
  [[58, 268], [88, 290], [112, 318]],
  [[58, 268], [16, 280], [-20, 288], [-40, 292]],
  [[2, 348], [-40, 338], [-80, 332], [-108, 330]],
  [[2, 348], [40, 368], [84, 380], [120, 384]],
  [[120, 384], [112, 400], [102, 414]],
  [[-108, 330], [-106, 360], [-100, 392]],
  [[-100, 392], [-78, 414], [-62, 436]],
  [[2, 348], [8, 380], [18, 410], [34, 438]],
];
// the roads in world steps, with extra points so they bend with the land
export const PATHS = PATHS_D.map(p => { const out = []; for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 6)); for (let k = 0; k < n; k++) out.push(W(ax + (bx - ax) * k / n, az + (bz - az) * k / n)); } out.push(W(...p[p.length - 1])); return out; });
// landmarks in world steps, for the game and its maps
export const PW = Object.fromEntries(Object.entries(P).map(([k, v]) => { const [x, z] = W(v.x, v.z); return [k, { x, z }]; }));
const SEGS = [];
for (const p of PATHS_D) for (let i = 0; i < p.length - 1; i++) SEGS.push([p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]]);
// roads are looked up a lot, so each 8-step cell keeps the bits of road that pass near it
const SG = 8, SPAD = 12, SGRID = new Map();
for (const sg of SEGS) { const [ax, az, bx, bz] = sg; for (let gx = Math.floor((Math.min(ax, bx) - SPAD) / SG); gx <= Math.floor((Math.max(ax, bx) + SPAD) / SG); gx++) for (let gz = Math.floor((Math.min(az, bz) - SPAD) / SG); gz <= Math.floor((Math.max(az, bz) + SPAD) / SG); gz++) { const k = gx * 4096 + gz; let a = SGRID.get(k); if (!a) SGRID.set(k, a = []); a.push(sg); } }
function pathDistD(x, z) {
  let best = 1e9;
  const list = SGRID.get(Math.floor(x / SG) * 4096 + Math.floor(z / SG)); if (!list) return 99;
  for (const [ax, az, bx, bz] of list) {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    let t = ((x - ax) * dx + (z - az) * dz) / l2; t = Math.max(0, Math.min(1, t));
    const ex = x - (ax + dx * t), ez = z - (az + dz * t), d = Math.sqrt(ex * ex + ez * ez); if (d < best) best = d;
  }
  if (best > SPAD) return 99;
  return best * S(x, z); // in world steps, so roads keep their width where the land is stretched
}
// the world-facing versions take world positions
export const DOORS = []; // every house: [x, z, turn, size]; its door looks to (sin turn, cos turn)
export const pathDist = (x, z) => { const [a, b] = U(x, z); return pathDistD(a, b); };
export const inBounds = (x, z, lim) => { if (x > CAVE_X0) return caveInside(x, z, 1.5); if (inTubeArea(x, z)) return false; const [a, b] = U(x, z); if (b > DPASS_N) return b > DPASS_S + 4 && Math.abs(a) <= DXI - (182 - lim) && b <= DZI1 - (182 - lim); return Math.abs(a) <= lim && Math.abs(b < -211 ? b - SZ : b) <= lim; };
const MTS = [[112, -112, 26, 16], [116, 118, 26, 15], [88, 104, 14, 8], [-104, 120, 24, 15], [-132, -78, 24, 15], [-162, -120, 16, 11], [-60, 96, 12, 6], [130, -40, 16, 9], [-112, -26, 14, 7], [62, 120, 12, 5]];
export const region = (x, z) => inDesertD(z) ? 'desert' : inSwamp(z) ? 'swamp' : z < -98 ? 'ridge' : dist(x, z, P.downs) < 66 ? 'downs' : dist(x, z, P.quarry) < 40 || dist(x, z, P.banditcamp) < 22 ? 'quarry' : dist(x, z, P.fen) < 44 ? 'fen' : dist(x, z, P.ridge) < 62 || dist(x, z, P.den) < 30 ? 'ridge' : 'vale';
// Frostwatch, the second town: houses as [angle in degrees round the square, distance, size, roof colour]
const FROST_HOUSES = [[30, 15, 1, 0xe6ecf0], [58, 16, 1, 0xd4dde4], [132, 16, 1, 0xe6ecf0], [162, 15, 1, 0xc9d4dc], [192, 16, 1, 0xe6ecf0], [252, 15, 1, 0xd4dde4], [285, 17, 1.45, 0xdfe6ea], [318, 15.5, 1, 0xc9d4dc], [348, 15.5, 1, 0xe6ecf0]];
export const FROST = { x: -8, z: -114, wall: 22, forge: [-0.5, -107.5], stalls: [[-15.5, -110], [-15.5, -118.5]], sledge: [-5.0, -103.4, 0.08], cart: [-4.6, 38.6, 0.15] };
const inOutpostD = (x, z, pad = 0) => OUTPOSTS.some(o => dist(x, z, o) < o.r + pad);
export const inOutpost = (x, z, pad = 0) => { const [a, b] = U(x, z); return inOutpostD(a, b, pad); };
// Dec 20: the farm is a smaller field again now the land is stretched (about 66 by 40 steps in the world)
const inFarm = (x, z) => Math.abs(x - 46) < 6 && Math.abs(z - 61) < 3.6;

function rawH1(x, z, skipO) {
  let h = (fbm(x * 0.035, z * 0.035) - 0.43) * 4 + 1.9;
  h += fbm(x * 0.12 + 40, z * 0.12) * 0.7;
  const e = Math.max(Math.abs(x), Math.abs(z));
  { const k = sm(170, 204, e); if (k) h += k * (20 + fbm(x * 0.05 + 7, z * 0.05 + 3) * 28); }
  // mountains between the regions
  for (const [mx, mz, mr, mh] of MTS) { const g = gauss(x, z, { x: mx, z: mz }, mr); if (g > 0.002) h += g * (mh + fbm(x * 0.07 + mx, z * 0.07) * mh * 0.8); }
  // Goldmeadow Downs: long rolling hills
  const dd = dist(x, z, P.downs); if (dd < 90) h += (1 - sm(40, 90, dd)) * ((fbm(x * 0.045 + 3, z * 0.045 - 8) - 0.45) * 7 + 0.8);
  // Redstone Quarry: a flat pit inside a rough rim
  const dq = dist(x, z, P.quarry); if (dq < 46) { h = mix(h, 0.9 + fbm(x * 0.2, z * 0.2) * 0.4, 1 - sm(14, 24, dq)); h += 4.5 * Math.exp(-((dq - 28) ** 2) / 40) * (0.6 + fbm(x * 0.1, z * 0.1)); }
  // Greywater Fen: pools and hummocks
  const dfn = dist(x, z, P.fen); if (dfn < 46) h = mix(h, (fbm(x * 0.11 + 9, z * 0.11) - 0.5) * 3.4 - 0.05, 1 - sm(18, 40, dfn));
  // Frostfang Ridge: a high cold plateau
  const dr = dist(x, z, P.ridge); if (dr < 90) h += (1 - sm(30, 80, dr)) * (5 + fbm(x * 0.06, z * 0.06 + 4) * 4);
  const dn = dist(x, z, P.den); if (dn < 24) h = mix(h, 5.5, 1 - sm(8, 20, dn));
  if (!skipO) for (const o of OUTPOSTS) { const d = dist(x, z, o); if (d < o.r + 8) h = mix(h, o.h, 1 - sm(o.r - 4, o.r + 8, d)); }
  h += gauss(x, z, P.tower, 15) * 10;
  h += gauss(x, z, { x: -58, z: -38 }, 13) * 6 + gauss(x, z, { x: -40, z: -22 }, 9) * 3 + gauss(x, z, { x: -68, z: -20 }, 9) * 4 + gauss(x, z, { x: -50, z: -46 }, 8) * 4;
  h += gauss(x, z, P.forest, 30) * 1.4;
  const dl = dist(x, z, P.lake); h = mix(h, -3.4 + dl * 0.06, 1 - sm(13, 25, dl));
  const dm = dist(x, z, P.mire); if (dm < 25) h = mix(h, (fbm(x * 0.13, z * 0.13) - 0.5) * 2.8 - 0.1, 1 - sm(9, 25, dm));
  const dh = dist(x, z, P.hollow); h += -4.5 * (1 - sm(7, 19, dh)) + 2.2 * Math.exp(-((dh - 21) ** 2) / 20);
  if (dh < 22) h = mix(h, Math.max(h, 0.7 + 0.35 * Math.sin(x * 0.31) * Math.cos(z * 0.27)), 1 - sm(16, 22, dh));
  h = mix(h, 1.3, 1 - sm(15, 25, dist(x, z, P.village)));
  if (Math.abs(x - 46) < 22 && Math.abs(z - 61) < 15) h = mix(h, 1.15, 1 - sm(0, 1, Math.max((Math.abs(x - 46) - 16) / 6, (Math.abs(z - 61) - 10) / 5)));
  h = mix(h, 1.4, 1 - sm(5, 10, dist(x, z, P.camp)));
  // the snowy north: Glimmermere's frozen lake, the Hushbarrows mounds, the Rimeglass spires' rocky shelf
  const dg = dist(x, z, P.glimmer); if (dg < 30) h = mix(h, 0.62 + fbm(x * 0.4, z * 0.4) * 0.06, 1 - sm(15, 24, dg));
  const db = dist(x, z, P.barrows); if (db < 34) for (const [bx, bz, br] of BARROWS) h += gauss(x, z, { x: bx, z: bz }, br) * 2.6;
  const dw = dist(x, z, P.rimeglass); if (dw < 30) h += (1 - sm(14, 28, dw)) * 2.2;
  const pd = pathDistD(x, z); h = mix(h, Math.max(h * 0.85, 0.35), (1 - sm(1.5, 4, pd)) * 0.6);
  return h;
}
export const BARROWS = [[-136, -146, 5], [-122, -152, 4.5], [-140, -130, 4], [-116, -138, 3.5], [-128, -160, 4], [-146, -150, 3.5]];
const MTS2 = [[-150, -300, 22, 10], [150, -320, 20, 9], [-146, -560, 24, 12], [152, -556, 20, 10], [64, -360, 9, 3], [-86, -470, 10, 3.5], [110, -400, 10, 3]];
// Blackmire: low hummocks round shallow black water, deep meres, raised causeways, mountains all round
function rawH2(x, z, skipO) {
  let h = (fbm(x * 0.04 + 31, z * 0.04 - 17) - 0.47) * 3.0 + 0.5;
  h += (fbm(x * 0.13 - 9, z * 0.13 + 2) - 0.5) * 0.8;
  h += Math.max(0, fbm(x * 0.018 + 50, z * 0.018 + 50) - 0.5) * 7;
  const e = Math.max(Math.abs(x), Math.abs(z - SZ));
  { const k = sm(170, 204, e); if (k) h += k * (20 + fbm(x * 0.05 + 17, z * 0.05 + 3) * 28); }
  for (const [mx, mz, mr, mh] of MTS2) { const g = gauss(x, z, { x: mx, z: mz }, mr); if (g > 0.002) h += g * (mh + fbm(x * 0.07 + mx, z * 0.07) * mh * 0.8); }
  for (const [mx, mz, mr] of MERES) { const d = dist(x, z, { x: mx, z: mz }); if (d < mr) h = mix(h, -2.4 + fbm(x * 0.2, z * 0.2) * 0.6, 1 - sm(mr * 0.45, mr, d)); }
  // the Rotheart's grove: a raised island ringed with water
  const dr = dist(x, z, P.rotgrove); if (dr < 34) { h = mix(h, -0.6, Math.exp(-((dr - 22) ** 2) / 18) * 0.8); h = mix(h, 1.3, 1 - sm(12, 18, dr)); }
  if (!skipO) for (const o of OUTPOSTS) { const d = dist(x, z, o); if (d < o.r + 8) h = mix(h, o.h, 1 - sm(o.r - 4, o.r + 8, d)); }
  const pd = pathDistD(x, z); h = mix(h, Math.max(h, 0.8), (1 - sm(1.8, 4.5, pd)) * 0.9);
  return h;
}
// the Sunscar Desert: long dunes, a white salt pan, an oasis lake, a field of old bones, red mesas, a ruined temple, a glassy crater
const DMTS = [[-130, 260, 18, 10], [140, 270, 16, 9], [-140, 446, 20, 11], [146, 452, 18, 10], [70, 452, 12, 6]];
function rawH3(x, z, skipO) {
  let h = 1.7 + (fbm(x * 0.03 + 70, z * 0.03 - 40) - 0.45) * 3.4;
  // dunes everywhere, tallest in the Red Dunes
  const dd = fbm(x * 0.011 + 5, z * 0.011 + 9), wv = 0.5 + 0.5 * Math.sin(x * 0.16 + z * 0.06 + dd * 9), drd = dist(x, z, P.reddunes);
  h += wv * wv * (1.3 + 3.4 * (1 - sm(26, 62, drd)));
  // the mountains all round
  const m = mDes(x, z); { const k = sm(24, -10, m); if (k) h += k * (20 + fbm(x * 0.05 + 27, z * 0.05 + 13) * 28); }
  for (const [mx, mz, mr, mh] of DMTS) { const g = gauss(x, z, { x: mx, z: mz }, mr); if (g > 0.002) h += g * (mh + fbm(x * 0.07 + mx, z * 0.07) * mh * 0.8); }
  // Scorpion Canyon: flat-topped red mesas with steep sides
  const dc = dist(x, z, P.canyon); if (dc < 62) { const v = fbm(x * 0.05 + 11, z * 0.05 + 3); h += (1 - sm(38, 62, dc)) * 9 * sm(0.55, 0.6, v); }
  // the Glittering Saltpan: flat and white
  const ds = dist(x, z, P.saltpan); if (ds < 40) h = mix(h, 0.95 + fbm(x * 0.3, z * 0.3) * 0.12, 1 - sm(18, 34, ds));
  // Palmwell's oasis lake
  const dl = dist(x, z, P.oasis); if (dl < 20) h = mix(h, -3.2 + dl * 0.1, 1 - sm(8, 15, dl));
  // the Bonefield: low and even
  const db = dist(x, z, P.bonefield); if (db < 36) h = mix(h, 1.5 + fbm(x * 0.15, z * 0.15) * 0.8, 1 - sm(16, 34, db));
  // the Sunken Temple: a raised stone platform
  const dt = dist(x, z, P.temple); if (dt < 20) h = mix(h, 3.2, 1 - sm(9, 16, dt));
  // the Glass Crater, where the Dune Tyrant waits: a flat floor inside a ring of glassy ridges
  const dg = dist(x, z, P.glass); if (dg < 34) { h = mix(h, 0.9, 1 - sm(13, 20, dg)); h += 3.4 * Math.exp(-((dg - 23) ** 2) / 24); }
  if (!skipO) for (const o of OUTPOSTS) { if (!o.des) continue; const d = dist(x, z, o); if (d < o.r + 8) h = mix(h, o.h, 1 - sm(o.r - 4, o.r + 8, d)); }
  const pd = pathDistD(x, z); h = mix(h, Math.max(h * 0.8, 0.6), (1 - sm(1.8, 4.5, pd)) * 0.75);
  return h;
}
// the Sunward Pass: a road cut through the mountains from the downs into the desert
function dPassCut(x, z, h) {
  if (z < 156 || z > 270) return h;
  const d = Math.abs(x - dpassX(z)); if (d > 18) return h;
  const wz = sm(156, 172, z) * sm(270, 256, z);
  const road = 1.3 + 3.4 * sm(160, 206, z) * (1 - sm(222, 262, z)) + fbm(x * 0.3, z * 0.3) * 0.2;
  return mix(h, road, (1 - sm(6.5, 16, d)) * wz);
}
let PASS_H = 5;
// the pass: a road cut through the wall, sloping down from Northgate to the swamp
function passCut(x, z, h) {
  if (z > -150 || z < -264) return h;
  const d = Math.abs(x - passX(z)); if (d > 16) return h;
  const wz = sm(-150, -166, z) * sm(-264, -248, z);
  const road = mix(PASS_H, 0.9, sm(-170, -250, z)) + fbm(x * 0.3, z * 0.3) * 0.2;
  return mix(h, road, (1 - sm(6.5, 15, d)) * wz);
}
function rawH(x, z, skipO) {
  if (z > 150) { const h = z >= 236 ? rawH3(x, z, skipO) : z <= 204 ? rawH1(x, z, skipO) : mix(rawH1(x, z, skipO), rawH3(x, z, skipO), sm(204, 236, z)); return dPassCut(x, z, h); }
  if (z >= -190) return passCut(x, z, rawH1(x, z, skipO));
  if (z <= -234) return passCut(x, z, rawH2(x, z, skipO));
  return passCut(x, z, mix(rawH1(x, z, skipO), rawH2(x, z, skipO), sm(-190, -234, z)));
}

export function bake() {
  for (const o of OUTPOSTS) { let t = 0; for (let k = 0; k < 9; k++) t += rawH(o.x + (k % 3 - 1) * 4, o.z + (Math.floor(k / 3) - 1) * 4, true); o.h = Math.max(0.9, t / 9); }
  for (const o of OUTPOSTS) if (o.swamp) o.h = Math.max(1.0, o.h);
  for (const o of OUTPOSTS) if (o.des) o.h = Math.max(1.4, Math.min(3.5, o.h));
  PASS_H = OUTPOSTS.find(o => o.gate).h;
  for (let j = 0; j < NZ1; j++) for (let i = 0; i < N1; i++) {
    const xw = i - XN, zw = j + ZN, [x, z] = U(xw, zw);
    // far out past the north's mountain wall nobody can go: just high rock
    if (Math.abs(x) > 236) { HM1[j * N1 + i] = 44 + fbm(xw * 0.05 + 7, zw * 0.05 + 3) * 22; continue; }
    HM1[j * N1 + i] = rawH(x, z);
  }
  for (let j = 0; j < NZ2; j++) for (let i = 0; i < N2; i++) {
    const xw = i * CS - EXT, zw = j * CS + ZS0, [x, z] = U(xw, zw);
    // beyond the mountains round the south and the snow: just high rock
    if (z > Z0 ? Math.abs(x) > 214 || z > DZ + DH + 4 : Math.abs(x) > 236) { HM2[j * N2 + i] = 44 + fbm(xw * 0.02 + 7, zw * 0.02 + 3) * 22; continue; }
    HM2[j * N2 + i] = rawH(x, z);
  }
}
const grid = (H, n, nz, fx, fz) => { fx = Math.min(n - 1.001, Math.max(0, fx)); fz = Math.min(nz - 1.001, Math.max(0, fz)); const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, a = H[j * n + i], b = H[j * n + i + 1], c = H[(j + 1) * n + i], d = H[(j + 1) * n + i + 1]; return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
export const hD = (x, z) => { const [a, b] = W(x, z); return hAt(a, b); };
export function hAt(x, z) {
  if (x > CAVE_X0) return caveFloor(x, z);
  if (z < ZNE - 6 && Math.abs(x) < XN - 1) return grid(HM1, N1, NZ1, x + XN, z - ZN);
  return grid(HM2, N2, NZ2, (x + EXT) / CS, (z - ZS0) / CS);
}

const C = (h) => new THREE.Color(h);
const cGrass1 = C(0x5f8f3b), cGrass2 = C(0x86ad4a), cForest1 = C(0x2f5a36), cForest2 = C(0x3f7040), cDry = C(0x8a9a4e),
  cRock = C(0x77746a), cRock2 = C(0x9a968a), cSnow = C(0xeef2f4), cPath = C(0xb39463), cSand = C(0xcdb882), cMud = C(0x4f4a2c), cMire = C(0x56603a),
  cGold = C(0xa8a24e), cGold2 = C(0xc9b35a), cRust = C(0x9a6a48), cRust2 = C(0x7e6a5c), cFen = C(0x485a3e), cFrost = C(0xb9c8c4), cHollow = C(0x3e3138), cHollow2 = C(0x55403d), cSoil = C(0x6e4f2f), cCrop = C(0x7cab48), cUnder = C(0x2f4436),
  cIce = C(0xcfe6ee), cIce2 = C(0x9fcbd8), cBog1 = C(0x47552f), cBog2 = C(0x5d6a36), cMoss = C(0x3c5a2c), cBogMud = C(0x433c26), cBogUnder = C(0x26301e), cRot = C(0x4a3a46), cSnowB = C(0xdfe6e8);
const swampC = new THREE.Color(), desC = new THREE.Color();
const cDune1 = C(0xd8b882), cDune2 = C(0xe6cf9c), cDuneR = C(0xc8875a), cDuneR2 = C(0xd89a68), cSalt = C(0xf0ece0), cSalt2 = C(0xdcd6c8), cOasis = C(0x7c9c44), cOasis2 = C(0x9aac52),
  cBone = C(0xcabd9c), cMesa = C(0xb0704a), cMesa2 = C(0xc8885a), cTemple = C(0xc8ac78), cGlass = C(0xe2b464), cGlass2 = C(0xf0d08a), cCrack = C(0xb4966a), cSandRock = C(0xa88060), cSandRock2 = C(0xc09a74);
function desertColor(x, z, h, n, out) {
  out.copy(cDune1).lerp(cDune2, n);
  if (fbm(x * 0.06 + 31, z * 0.06 - 9) > 0.64) out.lerp(cCrack, 0.5);
  const drd = dist(x, z, P.reddunes); if (drd < 70) out.lerp(cDuneR.clone().lerp(cDuneR2, n), 1 - sm(30, 70, drd));
  const ds = dist(x, z, P.saltpan); if (ds < 38) out.lerp(cSalt.clone().lerp(cSalt2, fbm(x * 0.4, z * 0.4)), 1 - sm(18, 36, ds));
  const dl = dist(x, z, P.oasis); if (dl < 26 && h > -0.2) out.lerp(cOasis.clone().lerp(cOasis2, n), (1 - sm(12, 26, dl)) * 0.85);
  const db = dist(x, z, P.bonefield); if (db < 36) out.lerp(cBone, (1 - sm(18, 36, db)) * 0.6);
  const dc = dist(x, z, P.canyon); if (dc < 64) out.lerp(cMesa.clone().lerp(cMesa2, n), (1 - sm(34, 64, dc)) * 0.85);
  const dt = dist(x, z, P.temple); if (dt < 18) out.lerp(cTemple, (1 - sm(8, 18, dt)) * 0.8);
  const dg = dist(x, z, P.glass); if (dg < 30) out.lerp(cGlass.clone().lerp(cGlass2, sm(0.35, 0.7, fbm(x * 0.3, z * 0.3))), 1 - sm(16, 30, dg));
  return out;
}
function swampColor(x, z, h, n, out) {
  out.copy(cBog1).lerp(cBog2, n);
  out.lerp(cMoss, sm(0.48, 0.7, fbm(x * 0.03 + 5, z * 0.03 - 7)) * 0.65);
  if (h < 0.4) out.lerp(cBogMud, sm(0.4, -0.05, h) * 0.85);
  const dr = dist(x, z, P.rotgrove); if (dr < 30) out.lerp(cRot, (1 - sm(12, 30, dr)) * 0.7);
  const dg = dist(x, z, P.gloomwood); if (dg < 40) out.lerp(cMoss, (1 - sm(20, 40, dg)) * 0.5);
  return out;
}
// Dec 31: ROAD < 0: the land as it is. 0 and 1: as if there were no road, or road everywhere; the ground's paint chooses between those two dot by dot (roadMap), so a road's edge no longer follows the corners of the land
let ROAD = -1; const roadless = (x, z, out) => { ROAD = 0; groundColor(x, z, out); ROAD = -1; return out; }, allRoad = (x, z, out) => { ROAD = 1; groundColor(x, z, out); ROAD = -1; return out; };
const RD = 6; // the map holds distances up to 6 m
function roadMap() {
  const q = 2, B = 6; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of PATHS) for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } x0 -= 10; z0 -= 10;
  const w = Math.ceil((x1 + 10 - x0) / q), h = Math.ceil((z1 + 10 - z0) / q), d = new Uint8Array(w * h).fill(255), had = new Uint8Array(w * h);
  for (const p of PATHS) for (let n = 1; n < p.length; n++) { const [ax, az] = p[n - 1], [bx, bz] = p[n], ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez || 1; for (let j = Math.floor((Math.min(az, bz) - B - z0) / q); j <= (Math.max(az, bz) + B - z0) / q; j++) for (let i = Math.floor((Math.min(ax, bx) - B - x0) / q); i <= (Math.max(ax, bx) + B - x0) / q; i++) { const k = j * w + i; if (i < 0 || j < 0 || i >= w || j >= h || had[k]) continue; const x = x0 + (i + 0.5) * q, z = z0 + (j + 0.5) * q, t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / l2)); if ((x - ax - ex * t) ** 2 + (z - az - ez * t) ** 2 > B * B) continue; had[k] = 1; d[k] = Math.min(255, Math.round(pathDist(x, z) / RD * 255)); } }
  const t = new THREE.DataTexture(d, w, h, THREE.RedFormat, THREE.UnsignedByteType); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return { t, box: new THREE.Vector4(x0, z0, 1 / (w * q), 1 / (h * q)) };
}
function groundColorD(x, z, out) {
  const h = hD(x, z), n = fbm(x * 0.08 + 3, z * 0.08 + 1), sw = sm(-198, -226, z);
  if (sw >= 1) swampColor(x, z, h, n, out); else {
  out.copy(cGrass1).lerp(cGrass2, n);
  const df = dist(x, z, P.forest); if (df < 38) out.lerp(cForest1.clone().lerp(cForest2, n), 1 - sm(26, 38, df));
  const dhl = dist(x, z, P.hills); if (dhl < 30) out.lerp(cDry, (1 - sm(18, 30, dhl)) * 0.6);
  const dm = dist(x, z, P.mire); if (dm < 28) out.lerp(cMire.clone().lerp(cMud, n), 1 - sm(16, 28, dm));
  const dh = dist(x, z, P.hollow); if (dh < 26) out.lerp(cHollow.clone().lerp(cHollow2, n), 1 - sm(16, 26, dh));
  const dd = dist(x, z, P.downs); if (dd < 80) out.lerp(cGold.clone().lerp(cGold2, n), (1 - sm(46, 80, dd)) * 0.75);
  const dq = dist(x, z, P.quarry); if (dq < 44) out.lerp(cRust.clone().lerp(cRust2, n), 1 - sm(24, 44, dq));
  const db = dist(x, z, P.banditcamp); if (db < 18) out.lerp(cRust2, (1 - sm(8, 18, db)) * 0.5);
  const dfn = dist(x, z, P.fen); if (dfn < 50) out.lerp(cFen.clone().lerp(cMud, n * 0.6), 1 - sm(28, 50, dfn));
  const dr = Math.min(dist(x, z, P.ridge), dist(x, z, P.den) + 10); if (dr < 80) out.lerp(cFrost.clone().lerp(cSnow, n * 0.8), 1 - sm(40, 80, dr));
  if (z < -88) out.lerp(cFrost.clone().lerp(cSnow, n * 0.8), sm(-88, -122, z) * 0.95);
  const dg = dist(x, z, P.glimmer); if (dg < 24) out.lerp(cIce.clone().lerp(cIce2, sm(0.3, 0.7, fbm(x * 0.25, z * 0.25))), 1 - sm(14, 22, dg));
  const dbw = dist(x, z, P.barrows); if (dbw < 30) out.lerp(cSnowB.clone().lerp(cRock2, n * 0.5), (1 - sm(16, 30, dbw)) * 0.6);
  if (sw > 0) out.lerp(swampColor(x, z, h, n, swampC), sw);
  const dsw = sm(196, 230, z); if (dsw > 0) out.lerp(desertColor(x, z, h, n, desC), dsw);
  }
  const slope = Math.abs(hD(x + 1, z) - hD(x - 1, z)) + Math.abs(hD(x, z + 1) - hD(x, z - 1));
  const e = Math.max(Math.abs(x), Math.abs(inSwamp(z) ? z - SZ : z)), des = z > 204, edge = des ? sm(18, -2, mDes(x, z)) : sm(172, 190, e);
  out.lerp(des ? cSandRock.clone().lerp(cSandRock2, n) : cRock.clone().lerp(cRock2, n), Math.min(1, sm(0.9, 2.2, slope) * 0.8 + edge));
  if (h > 30 && !des) out.lerp(cSnow, sm(30, 38, h + n * 4));
  if (inFarm(x, z)) { const row = (Math.sin(z * 6.6) > 0.2); out.copy(row ? cCrop : cSoil).lerp(cGrass1, 0.12); }
  const pd = ROAD < 0 ? pathDistD(x, z) : 0; if (pd < 3.2 && ROAD) out.lerp(cPath, (1 - sm(1.2, 3.2, pd)) * (0.82 + n * 0.18));
  for (const o of OUTPOSTS) { const d = dist(x, z, o); if (d < o.r) out.lerp(cPath, (1 - sm(o.r * 0.3, o.r, d)) * 0.55); }
  if (dist(x, z, P.village) < 8) out.lerp(cPath, (1 - sm(4, 8, dist(x, z, P.village))) * 0.7);
  if (h < 0.55 && dist(x, z, P.lake) < 30) out.lerp(cSand, sm(0.55, 0.0, h));
  if (h < -0.1) out.lerp(z < -210 ? cBogUnder : cUnder, sm(-0.1, -1.2, h));
  return out;
}

export function groundColor(x, z, out) { edge().tint(x, z, out); FARM.tint(x, z, out, (p, q, c) => groundColorD(...U(p, q), c)); return SUN.thaw(x, z, out); }

// ---------- scenery ----------
const geoCache = {};
const G = (k, f) => geoCache[k] || (geoCache[k] = f());
export const lambert = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c, flatShading: true }, o));
const basic = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o));
function tr(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  return g.clone().applyMatrix4(m);
}
const colorize = (g, c) => { const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const merge = parts => { const gs = parts.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k); return colorize(x, c); }); return mergeGeometries(gs); };

export const colliders = []; // {x,z,r}
export const cells = []; // scenery chunks hidden when far from the player
let farK = 1, shown = null; // pace.js draws a little less far on slow devices; rig.js gets things ready before they come into view
export const setFar = k => { farK = k; }, onShown = f => { shown = f; };
const TDEFS = []; let makeTile = null, terrainGroup = null, firstTiles = true;
function updateTerrain(x, z) {
  if (!makeTile) return;
  const near = [];
  for (const d of TDEFS) { const dd = Math.hypot(d.cx - x, d.cz - z);
    if (d.m && dd > 640) { terrainGroup.remove(d.m); d.m.geometry.dispose(); d.m = null; }
    else if (!d.m && dd < 300 + SUN.high * 190) near.push([dd, d]);
    if (d.m) d.m.visible = dd - d.ts * 0.75 < 172 + SUN.high * 190; }
  near.sort((a, b) => a[0] - b[0]);
  const later = []; if (!firstTiles) near.forEach(([dd, d]) => { d.need = dd - d.ts * 0.75 - 172 - SUN.high * 190; if (dd - d.ts * 0.75 >= 172) later.push(d); }); if (landPieces) landPieces.soon(later); // what you cannot see yet is made bit by bit
  for (const [, d] of near) { if (later.includes(d)) continue; makeTile(d); d.m.visible = Math.hypot(d.cx - x, d.cz - z) - d.ts * 0.75 < 172 + SUN.high * 190; }
  firstTiles = false;
}
// scenery far away is taken out of the scene, not just hidden, so the renderer has fewer things to walk through each frame
let cullX = 1e9, cullZ = 1e9, cellTurn = 0;
export function cullScenery(x, z) {
  updateTerrain(x, z); natureTick(x, z);
  const leap = Math.hypot(x - cullX, z - cullZ) > 15; cullX = x; cullZ = z; if (leap) cullCells(x, z, cells.length);
}
onFrame(dt => { if (!cells.length || cullX > 1e8) return; const h = here(), by = Math.hypot(h.x - cullX, h.y - cullZ) < 30; cullCells(by ? h.x : cullX, by ? h.y : cullZ, Math.ceil(cells.length * Math.min(1, dt * 5))); }); // in a tunnel the middle is not where you stand
function cullCells(x, z, n) {
  for (; n > 0; n--) {
    const c = cells[cellTurn++ % cells.length], v = Math.sqrt((c.x - x) * (c.x - x) + (c.z - z) * (c.z - z)) - c.r < c.far * farK;
    if (c.m.visible !== v) { c.m.visible = v; if (!c.p) c.p = c.m.parent; if (v) { if (!c.m.parent && c.p) { c.p.add(c.m); if (shown) shown(c.m); } } else if (c.m.parent) c.m.parent.remove(c.m); }
  }
}
export const treeTime = { value: 0 };
export const GLOW = { eve: 0 }; // the lamp and fire glows, so they can flicker
export function updateGlow(t) { if (!GLOW.lamp) return; const e = 0.4 + 0.6 * GLOW.eve; GLOW.lamp.opacity = (0.68 + 0.05 * Math.sin(t * 2.1)) * e; GLOW.fire.size = 5.6 * (1 + 0.07 * Math.sin(t * 11.3) + 0.05 * Math.sin(t * 17.9)); GLOW.fire.opacity = 0.72 + 0.08 * Math.sin(t * 13.1); GLOW.pool.opacity = (0.3 + 0.03 * Math.sin(t * 9.7)) * e; }
export const eveGlow = (k) => { GLOW.eve = k; };
export const glowSpots = () => GLOW.at || []; // [x, y, z, a fire: how much more] of every lamp and fire
export const SUNW = { value: new THREE.Vector3(0.45, 0.68, 0.3).normalize() }; // which way the sun is, for light through the leaves
export const occl = []; // camera occluders {x,z,r,y0,y1}
export const boxes = []; // {x,z,hx,hz}
const placed = [], PG = 8, pgrid = new Map();
// placed things are kept in world steps, in a grid, so checking for room stays quick in the big south
function ppush(o) { const [x, z] = W(o.x, o.z), q = { x, z, r: o.r }, k = Math.floor(x / PG) * 8192 + Math.floor(z / PG); placed.push(q); let a = pgrid.get(k); if (!a) pgrid.set(k, a = []); a.push(q); }
function free(x, z, r) {
  const [wx, wz] = W(x, z), reach = Math.ceil((r + 6) / PG), gx = Math.floor(wx / PG), gz = Math.floor(wz / PG);
  if (inTubeCorridor(wx, wz)) return false; // Dec 24: nothing grows over the cave tunnels
  for (let i = gx - reach; i <= gx + reach; i++) for (let j = gz - reach; j <= gz + reach; j++) { const a = pgrid.get(i * 8192 + j); if (a) for (const p of a) if ((p.x - wx) ** 2 + (p.z - wz) ** 2 < (p.r + r) ** 2) return false; }
  return true;
}

let WARPING = false;
// world <-> design for the build: design objects get stretched into the world as they are stored
const dz = o => { const [x, z] = U(o.x, o.z); return Object.assign({}, o, { x, z }); };
const cpush = (...os) => { for (const o of os) { const [x, z] = W(o.x, o.z); o.x = x; o.z = z; colliders.push(o); } };
const opush = (...os) => { for (const o of os) { const [x, z] = W(o.x, o.z); o.x = x; o.z = z; occl.push(o); } };
export class Inst {
  constructor(scene, geo, mat, cell, cast = false, far = 176) { this.far = far; this.geo = geo; this.mat = mat; this.cell = cell; this.list = []; this.scene = scene; this.map = null; this.cast = cast; }
  add(x, y, z, ry, s, sy, color) { if (WARPING) [x, z] = W(x, z); this.list.push([x, y, z, ry, s, sy ?? s, color]); }
  at(i) { return this.map ? this.map[i] : [this.mesh, i]; }
  build() {
    if (!this.list.length) return null;
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    const groups = new Map();
    this.list.forEach((it, i) => { const k = this.cell ? Math.floor(it[0] / this.cell) + ',' + Math.floor(it[2] / this.cell) : 'all'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
    this.map = new Array(this.list.length);
    for (const idx of groups.values()) {
      const m = new THREE.InstancedMesh(this.geo, this.mat, idx.length);
      idx.forEach((li, j) => { const [x, y, z, ry, sc, sy, col] = this.list[li]; e.set(0, ry, 0); q.setFromEuler(e); v.set(x, y, z); s.set(sc, sy, sc); M.compose(v, q, s); m.setMatrixAt(j, M); if (col != null) m.setColorAt(j, c.set(col)); this.map[li] = [m, j]; });
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
      if (this.cell) { m.computeBoundingSphere(); m.boundingSphere.radius += 3; m.frustumCulled = true; cells.push({ m, x: m.boundingSphere.center.x, z: m.boundingSphere.center.z, r: m.boundingSphere.radius, far: this.far }); } else m.frustumCulled = false;
      m.castShadow = this.cast; this.scene.add(m); if (!this.mesh) this.mesh = m;
    }
    return this.mesh;
  }
}

// Dec 29: Frostwatch is a capital down in the valley, under a roof of rock. CITY knows its floor, walls, air and people (frost-city.js)
export const CITY = frostCity(), CITY_AT = PLACES;
const inCity = (x, z) => Math.hypot(x - CITY.x, z - CITY.z) < 60;
// Dec 30: Sunspan stands on the mountains above the desert, on both sides of the pass. SUN knows its streets, stairs, bridges, view and people (sun-city.js)
export const SUN = sunspan();
// Dec 30: Haybarrow Farm, east of Hollowmere, is a real farm: fields, yard, barn, pens and animals (farm.js)
export const FARM = haybarrow();
export function buildWorld(scene) {
  bake();
  FARM.place(W(46, 61), hAt);
  SUN.place(W(58, 210), hAt); SUN.land = hAt; SUN.shrine(SHRINES_W);
  CITY.place(W(-8, -114), hAt);
  { const q = SHRINES_W.find(s => s.name === 'Frostwatch'), [x, z] = CITY.spot(...PLACES.shrine); q.x = x; q.z = z + 2; }
  // terrain: finer mesh, world-space detail texture for grain, receives sun shadows
  const roads = roadMap(), size = EXT * 2, TILES = 35, TS = size / TILES, SEG = 50;
  const terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: detailTex() });
  terrainMat.onBeforeCompile = sh => { // blend two scales of the detail texture so the repeat is hard to see
    // Dec 22: the ground is left out inside the quarry tunnels, so you see down the tunnel and never walk under the grass
    sh.uniforms.uTA = TUBE_UNI.uTA; sh.uniforms.uTB = TUBE_UNI.uTB; sh.uniforms.uRoad = { value: roads.t }; sh.uniforms.uRoadBox = { value: roads.box };
    sh.vertexShader = 'varying vec3 vTw;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vTw = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = 'uniform vec4 uTA[12]; uniform vec4 uTB[12]; varying vec3 vTw;\n' + sh.fragmentShader.replace('void main() {', `void main() {
      for (int i = 0; i < 12; i++) { vec4 a = uTA[i], b = uTB[i]; float ts = vTw.z - a.y, tl = abs(vTw.x - a.x);
        if (b.x > 0.0 && ts > 0.05 && ts < b.x + 3.0 && tl < b.y) { float f = a.z - a.w * smoothstep(3.0, b.x, ts); if (vTw.y < f + b.z + 0.3) discard; } }`);
    // Dec 25: each kind of ground gets its own surface: blades in the grass, ripples in the sand, sparkle on snow and sand,
    // and broad patches of lighter and darker ground so big fields don't look flat
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
      vec4 dA = texture2D( map, vMapUv ); vec4 dB = texture2D( map, vMapUv * 0.23 + vec2(0.37, 0.71) ); vec4 dC = texture2D( map, vMapUv * 0.041 + vec2(0.13, 0.52) );
      vec3 vc = vColor.rgb;
      float green = clamp((vc.g - max(vc.r, vc.b)) * 5.0, 0.0, 1.0);
      float sand = clamp((vc.r - vc.b) * 3.5 - abs(vc.r - vc.g) * 5.0, 0.0, 1.0) * smoothstep(0.45, 0.6, vc.r);
      float snow = clamp((min(vc.r, min(vc.g, vc.b)) - 0.72) * 7.0, 0.0, 1.0);
      float pat = mix(dA.r, dB.r, 0.45);
      pat *= mix(1.0, 0.8 + 0.32 * mix(dA.g, dB.g, 0.35), green);
      pat *= mix(1.0, 0.88 + 0.16 * mix(dA.b, dB.b, 0.5), sand);
      pat = mix(pat, 0.97 + 0.05 * dA.r, snow * 0.75);
      diffuseColor.rgb *= pat * (0.9 + 0.2 * dC.r);
      diffuseColor.rgb += vec3(dA.a * (snow * 0.35 + sand * 0.18));
    #endif`);
  };
  // terrain in tiles so the ones behind the camera are skipped; normals come from the height field so tile edges match
  const terrain = new THREE.Group(); scene.add(terrain);
  const col = new THREE.Color(), nrm = new THREE.Vector3();
  const TZ = Math.ceil((ZE - ZN) / TS);
  // tiles are made when you come near and let go when you are far away, so the big south costs little
  for (let tj = 0; tj < TZ; tj++) for (let ti = 0; ti < TILES; ti++) {
    const cx = -EXT + (ti + 0.5) * TS, cz = ZN + (tj + 0.5) * TS;
    // only mountains out there, and nobody can reach them
    if ([[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]].every(([a, b]) => { const [x, z] = U(cx + a * TS / 2, cz + b * TS / 2); return z > Z0 ? Math.abs(x) > 209 || z > DZ + DH + 2 : Math.abs(x) > 240; })) continue;
    const [dcx, dcz] = U(cx, cz);
    TDEFS.push({ cx, cz, seg: S(dcx, dcz) > 2 ? 34 : SEG, ts: TS, m: null });
  }
  landPieces = pieces({ height: hAt, drop: (x, z, h) => CITY.low(x, z) + SUN.low(x, z, h), color: groundColor, road: { near: (x, z) => pathDist(x, z) < 9, without: roadless, only: allRoad }, one: () => new THREE.Color(), material: terrainMat, add: m => terrain.add(m) });
  makeTile = d => landPieces.make(d);
  terrainGroup = terrain;
  // water: colour by depth (shallow turquoise to deep blue), foam at the shore, rippling highlights
  const water = makeWater(size, ZE - ZN);
  water.position.set(0, 0.02, (ZE + ZN) / 2); scene.add(water);
  // from here on everything is laid out at design size and stretched into place as it is added
  WARPING = true;
  const SHRINE = dz(SHRINE_W), SHRINES = SHRINES_W.map(dz), BEACON = dz(BEACON_W);

  const R = rng(1337);
  const vc = { vertexColors: true };
  // geometries (merged, vertex coloured)
  // trees: tall trunks with branches, full canopies of rounded leaf clusters (shaded darker underneath), gentle sway in the wind
  const TR = rng(77);
  const shade = (g, c, lo, hi, y0, y1, cx = 0, cz = 0) => { // vertex colour: darker low and inside, lighter on top and outside
    const col = new THREE.Color(c), pos = g.attributes.position, n = pos.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const y = pos.getY(i), t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0))), out = Math.min(1, Math.hypot(pos.getX(i) - cx, pos.getZ(i) - cz) / 2.4); const k = lo + (hi - lo) * (0.7 * t + 0.3 * out) + (TR() - 0.5) * 0.06; a[i * 3] = col.r * k; a[i * 3 + 1] = col.g * k; a[i * 3 + 2] = col.b * k; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
  };
  const lumpy = (g, amt) => { const pos = g.attributes.position, v = new THREE.Vector3(), seen = new Map(); for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const key = v.x.toFixed(3) + ',' + v.y.toFixed(3) + ',' + v.z.toFixed(3); let f = seen.get(key); if (f == null) { f = 1 + (TR() - 0.5) * amt; seen.set(key, f); } pos.setXYZ(i, v.x * f, v.y * f, v.z * f); } g.computeVertexNormals(); return g; };
  const blob = (r, x, y, z, sy = 0.85) => { const g0 = new THREE.IcosahedronGeometry(r, 1); g0.deleteAttribute('uv'); return tr(lumpy(mergeVertices(g0), 0.22), x, y, z, 0, TR() * 6, 0, 1, sy, 1); };
  const shadedMerge = parts => mergeGeometries(parts.map(([g, c, lo, hi, y0, y1]) => { const x = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k); return shade(x, c, lo, hi, y0, y1); }));
  const bark = 0xffffff;
  const limb = (len, r0, r1, x, y, z, rx, ry, rz) => { const g = new THREE.CylinderGeometry(r1, r0, len, 6); g.translate(0, len / 2, 0); return tr(g, x, y, z, rx, ry, rz); };
  // oak: about 8.5 m tall at scale 1 (was about 5)
  const oakTrunkG = shadedMerge([
    [new THREE.CylinderGeometry(0.3, 0.5, 4.6, 8).translate(0, 2.3, 0), bark, 0.7, 1.05, 0, 4.6],
    ...[0, 2.1, 4.2].map(a => [limb(0.9, 0.22, 0.06, Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3, Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1), bark, 0.55, 0.8, 0, 0.6]),
    [limb(2.2, 0.17, 0.07, 0, 3.6, 0, 0, 0, -0.75), bark, 0.8, 1, 3.6, 5.4],
    [limb(2.0, 0.15, 0.06, 0, 3.9, 0, 0.7, 0, 0.45), bark, 0.8, 1, 3.9, 5.4],
    [limb(1.9, 0.14, 0.06, 0, 4.1, 0, -0.65, 0, 0.35), bark, 0.8, 1, 4.1, 5.6],
  ]);
  const oakParts = [[blob(2.4, 0, 6.4, 0), 0.82, 1.08], [blob(1.6, 0.4, 7.7, -0.3), 0.9, 1.12]];
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + TR() * 0.4, d = 1.9 + TR() * 0.4; oakParts.push([blob(1.6 + TR() * 0.35, Math.cos(a) * d, 5.3 + TR() * 0.9, Math.sin(a) * d), 0.7, 1.05]); }
  for (let i = 0; i < 2; i++) { const a = i * 3.14 + 0.4 + TR() * 0.5; oakParts.push([blob(1.35, Math.cos(a) * 1.2, 7.0 + TR() * 0.3, Math.sin(a) * 1.2), 0.88, 1.12]); } // Dec 25: a fuller, rounder crown
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + 0.9, d = 2.3; oakParts.push([blob(1.25, Math.cos(a) * d, 4.4 + TR() * 0.4, Math.sin(a) * d, 0.75), 0.58, 0.85]); }
  const oakTopG = shadedMerge(oakParts.map(([g, lo, hi]) => [g, 0xffffff, lo, hi, 3.4, 8.8]));
  // pine: about 9.5 m tall at scale 1 (was about 5.6), seven ragged tiers
  const pineTrunkG = shadedMerge([[new THREE.CylinderGeometry(0.16, 0.36, 6.5, 7).translate(0, 3.25, 0), bark, 0.65, 1, 0, 6.5]]);
  const tier = (r, h, y) => { const g = new THREE.ConeGeometry(r, h, 11, 2); const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const py = pos.getY(i); if (py < -h / 2 + 0.01) { const f = 1 + (TR() - 0.5) * 0.3; pos.setXYZ(i, pos.getX(i) * f, py - TR() * 0.35, pos.getZ(i) * f); } else if (py < h / 2 - 0.01) { const f = 1 + (TR() - 0.5) * 0.12; pos.setX(i, pos.getX(i) * f); pos.setZ(i, pos.getZ(i) * f); } } g.computeVertexNormals(); g.translate(0, y, 0); return g; };
  const pineParts = []; const tiers = 7;
  for (let t = 0; t < tiers; t++) { const k = t / (tiers - 1), r = 2.5 - k * 1.95, h = 2.3 - k * 0.9, y = 2.3 + k * 6.3; pineParts.push([tr(tier(r, h, 0), 0, y, 0, 0, TR() * 6), 0xffffff, 0.55 + k * 0.25, 0.9 + k * 0.2, y - h / 2, y + h / 2]); }
  const pineTopG = shadedMerge(pineParts);
  // Dec 25: birch: a slim pale trunk with dark marks, and a tall airy crown of light leaves
  const birchTrunkG = (() => { const g = shadedMerge([[new THREE.CylinderGeometry(0.12, 0.24, 6.8, 7, 9).translate(0, 3.4, 0), bark, 0.8, 1.05, 0, 6.8],
      ...[[0.5, 3.3, 1.2], [3.6, 4.4, -1.0]].map(([a, y, rz]) => [limb(1.5, 0.09, 0.04, 0, y, 0, Math.sin(a) * 0.7, a, rz * 0.6), bark, 0.8, 1, y, y + 1.5])]);
    const c = g.attributes.color, p = g.attributes.position; const band = new Map();
    for (let i = 0; i < c.count; i++) { const y = Math.round(p.getY(i) * 1.3), a = Math.round(Math.atan2(p.getZ(i), p.getX(i)) * 1.1); const k = y + ',' + a; if (!band.has(k)) band.set(k, TR() < 0.3 ? 0.3 : 1); const f = band.get(k); c.setXYZ(i, c.getX(i) * f, c.getY(i) * f, c.getZ(i) * f); }
    return g; })();
  const birchParts = [[blob(1.25, 0, 8.3, 0, 1.15), 0.9, 1.15]];
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + TR() * 0.5, d = 0.9 + TR() * 0.3; birchParts.push([blob(1.05 + TR() * 0.3, Math.cos(a) * d, 5.4 + i * 0.5 + TR() * 0.4, Math.sin(a) * d, 1.2), 0.7, 1.1]); }
  const birchTopG = shadedMerge(birchParts.map(([g, lo, hi]) => [g, 0xffffff, lo, hi, 4.2, 9.4]));
  const capG = merge([[tr(new THREE.SphereGeometry(1.2, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0, 1.7, 0, 0, 0, 0, 1, 0.55, 1), 0xffffff], [tr(new THREE.CylinderGeometry(1.18, 1.18, 0.12, 9), 0, 1.68), 0xdddddd]]);
  const stemG = merge([[tr(new THREE.CylinderGeometry(0.22, 0.34, 1.8, 6), 0, 0.9), 0xe8dcc8]]);
  const rockG = (() => { const g0 = new THREE.IcosahedronGeometry(1, 1); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0); g.computeVertexNormals(); const c = new Float32Array(g.attributes.position.count * 3).fill(1); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; })(); // Dec 25: rounder, lumpier rocks
  const bushG = merge([[tr(new THREE.IcosahedronGeometry(0.8, 0), 0, 0.5, 0, 0, 0, 0, 1, 0.75, 1), 0xffffff], [tr(new THREE.IcosahedronGeometry(0.55, 0), 0.5, 0.4, 0.2), 0xffffff]]);
  const deadG = merge([[tr(new THREE.CylinderGeometry(0.16, 0.3, 3.2, 5), 0, 1.6), 0xffffff], [tr(new THREE.CylinderGeometry(0.06, 0.12, 1.6, 4), 0.5, 2.6, 0, 0, 0, -0.9), 0xffffff], [tr(new THREE.CylinderGeometry(0.05, 0.1, 1.3, 4), -0.45, 2.2, 0.1, 0.3, 0, 0.9), 0xffffff], [tr(new THREE.CylinderGeometry(0.04, 0.08, 1.0, 4), 0.1, 3.3, -0.3, -0.7, 0, 0.2), 0xffffff]]);
  const reedG = merge([[tr(new THREE.ConeGeometry(0.05, 1.4, 3), 0, 0.7, 0, 0.1, 0, 0.1), 0x7a8a3a], [tr(new THREE.ConeGeometry(0.05, 1.2, 3), 0.2, 0.6, 0.1, -0.1, 0, -0.15), 0x6a7a32], [tr(new THREE.ConeGeometry(0.05, 1.5, 3), -0.15, 0.75, -0.1, 0, 0, 0.2), 0x8a9a42], [tr(new THREE.CylinderGeometry(0.07, 0.07, 0.25, 5), -0.15, 1.45, -0.1, 0, 0, 0.2), 0x5a3a22]]);
  const thornG = merge([[tr(new THREE.ConeGeometry(0.18, 2.2, 4), 0, 1.0, 0, 0.3, 0, 0.2), 0x3a2430], [tr(new THREE.ConeGeometry(0.14, 1.8, 4), 0.4, 0.8, 0.2, -0.2, 0, -0.6), 0x4a2a35], [tr(new THREE.ConeGeometry(0.12, 1.6, 4), -0.4, 0.7, -0.1, 0.4, 0, 0.7), 0x3a2430], [tr(new THREE.ConeGeometry(0.12, 1.4, 4), 0.1, 0.6, -0.5, -0.6, 0, 0), 0x52303a]]);
  const flowerG = merge([[tr(new THREE.IcosahedronGeometry(0.12, 0), 0, 0.25), 0xffffff], [tr(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 3), 0, 0.12), 0x4a7a2a]]);
  const cropG = merge([[tr(new THREE.ConeGeometry(0.22, 0.5, 5), 0, 0.25), 0x5a9a3a], [tr(new THREE.SphereGeometry(0.16, 5, 4), 0, 0.08), 0xe8e0d8]]);

  const mat = lambert(0xffffff, vc);
  const treeMat = lambert(0xffffff, { vertexColors: true, flatShading: false });
  treeMat.onBeforeCompile = sh => { sh.uniforms.uTime = treeTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    { vec3 ip = vec3(instanceMatrix[3]); float ph = ip.x * 0.37 + ip.z * 0.23; float hh = max(transformed.y - 2.6, 0.0); hh *= hh * 0.012;
      transformed.x += (sin(uTime * 1.25 + ph) + 0.35 * sin(uTime * 2.9 + ph * 1.7)) * hh; transformed.z += cos(uTime * 1.05 + ph * 1.3) * hh * 0.7; }
    #endif
    vTw = (modelMatrix * vec4(transformed, 1.0)).xyz;
    #ifdef USE_INSTANCING
    vTw = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
    #endif`).replace('void main() {', 'varying vec3 vTw;\nvoid main() {');
    // Dec 25: leaves get clumps of light and shade, and glow where the sun shines through them; bark stays as it was
    sh.uniforms.uSunW = SUNW;
    sh.fragmentShader = 'uniform vec3 uSunW; varying vec3 vTw;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float leafK = clamp((diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * 9.0, 0.0, 1.0);
      float clump = sin(vTw.x * 2.3 + sin(vTw.y * 1.9) * 1.5) * sin(vTw.z * 2.1 + vTw.y * 1.1) + 0.5 * sin(vTw.y * 3.7 + vTw.x * 1.3);
      diffuseColor.rgb *= 1.0 + 0.2 * clump * leafK;`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 vd = normalize(vTw - cameraPosition); float back = pow(max(dot(vd, uSunW), 0.0), 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * leafK * (0.55 * back + 0.08 * dot(uSunW, uSunW)) * vec3(1.0, 0.95, 0.7); }`); };
  const rockMat = lambert(0xffffff, vc);
  rockMat.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vTw;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 ip = vec3(instanceMatrix[3]); float hs = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.283;
        transformed *= 1.0 + 0.16 * sin(position.x * 2.7 + hs) * sin(position.y * 2.3 + hs * 1.7) + 0.1 * sin(position.z * 3.1 - hs) ;
        transformed.y *= 0.82 + 0.3 * fract(hs * 3.1); }
      #endif`).replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
      vTw = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #ifdef USE_INSTANCING
      vTw = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #endif`);
    if (!sh.vertexShader.includes('vTw = (modelMatrix')) sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vTw = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #ifdef USE_INSTANCING
      vTw = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #endif`);
    // moss on grey and green stone, snow on pale stone, a lighter dusting on sand and red rock; fine layers in the stone
    sh.fragmentShader = 'varying vec3 vTw;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 nw = normalize(cross(dFdx(vTw), dFdy(vTw))); vec3 c = diffuseColor.rgb; float lum = dot(c, vec3(0.3, 0.59, 0.11)), warm = c.r - c.b;
        float layer = 0.93 + 0.07 * sin(vTw.y * 5.5 + sin(vTw.x * 1.3 + vTw.z * 0.9) * 2.0);
        c *= layer * (0.94 + 0.12 * fract(sin(dot(floor(vTw * 1.7), vec3(12.99, 78.23, 37.71))) * 43758.5));
        float top = smoothstep(0.5, 0.85, abs(nw.y)) * (0.75 + 0.25 * sin(vTw.x * 3.1) * sin(vTw.z * 2.7));
        vec3 cover = lum > 0.62 && warm < 0.07 ? vec3(0.95, 0.97, 1.0) : warm > 0.07 ? c * 1.25 + vec3(0.05, 0.04, 0.02) : vec3(0.27, 0.42, 0.16) * (0.85 + 0.3 * lum);
        diffuseColor.rgb = mix(c, cover, top * (warm > 0.07 ? 0.5 : 0.8)); }`);
  };
  const birches = new Inst(scene, birchTopG, treeMat, 48, true), birchTrunks = new Inst(scene, birchTrunkG, treeMat, 48, true), BR = rng(2512);
  const oaks = new Inst(scene, oakTopG, treeMat, 48, true), oakTrunks = new Inst(scene, oakTrunkG, treeMat, 48, true), pines = new Inst(scene, pineTopG, treeMat, 48, true), pineTrunks = new Inst(scene, pineTrunkG, treeMat, 48, true), caps = new Inst(scene, capG, basic(0xffffff, vc), 48, true), stems = new Inst(scene, stemG, mat, 48),
    rocks = new Inst(scene, rockG, rockMat, 48, true), bushes = new Inst(scene, bushG, mat, 48, true), deads = new Inst(scene, deadG, mat, 48, true), reeds = new Inst(scene, reedG, mat, 48, false, 120),
    thorns = new Inst(scene, thornG, mat, 48), flowers = new Inst(scene, flowerG, mat, 40, false, 90), crops = new Inst(scene, cropG, mat);

  const leaf = () => new THREE.Color().setHSL(0.24 + R() * 0.08, 0.45 + R() * 0.2, 0.3 + R() * 0.1).getHex();
  const goldLeaf = () => new THREE.Color().setHSL(0.13 + R() * 0.06, 0.5 + R() * 0.2, 0.36 + R() * 0.1).getHex();
  const snowLeaf = () => R() < 0.35 ? new THREE.Color().setHSL(0.44 + R() * 0.05, 0.14 + R() * 0.08, 0.56 + R() * 0.1).getHex() : new THREE.Color().setHSL(0.40 + R() * 0.06, 0.3 + R() * 0.12, 0.25 + R() * 0.1).getHex();
  const darkLeaf = () => new THREE.Color().setHSL(0.36 + R() * 0.08, 0.35 + R() * 0.2, 0.22 + R() * 0.08).getHex();
  const DR = rng(9091), dense = (x, z) => DR() < (S(x, z) / K) ** 2; // keep scenery as thick where the land is stretched
  const okGround = (x, z, pd = 3.5) => { const h = hD(x, z); return h > 0.5 && pathDistD(x, z) > pd && !inFarm(x, z) && dist(x, z, P.village) > 22 && dist(x, z, P.camp) > 8 && dist(x, z, P.hollow) > 26 && !inOutpostD(x, z, 6) && dist(x, z, P.quarry) > 22 && dist(x, z, P.banditcamp) > 14 && dist(x, z, P.stones) > 14 && dist(x, z, P.den) > 22 && dist(x, z, P.glimmer) > 22 && Math.abs(x) < 180 && Math.abs(z) < 180; };
  const barkCol = () => new THREE.Color().setHSL(0.07 + TR() * 0.03, 0.3 + TR() * 0.15, 0.2 + TR() * 0.07).getHex();
  const tree = (inst, x, z, s, color, cr) => { if (inst === oaks && z > -228 && BR() < 0.3) { inst = birches; color = new THREE.Color().setHSL(0.21 + BR() * 0.05, 0.42 + BR() * 0.12, 0.32 + BR() * 0.07).getHex(); } const pine = inst === pines, trunks = pine ? pineTrunks : inst === birches ? birchTrunks : oakTrunks, ry = R() * 6.28, sy = s * (0.9 + R() * 0.25), gy = hD(x, z); inst.add(x, gy - 0.1, z, ry, s, sy, color); trunks.add(x, gy - 0.1, z, ry, s, sy, inst === birches ? 0xece8dc : barkCol()); ppush({ x, z, r: cr * s }); cpush({ x, z, r: 0.6 * s }); const ref = { inst, i: inst.list.length - 1, also: { inst: trunks, i: trunks.list.length - 1 } }; opush({ x, z, r: Math.min(3.4, (pine ? 2.2 : 3.2) * s), y0: gy + (pine ? 1.1 : 3.2) * sy, y1: gy + (pine ? 9.8 : 8.9) * sy, ref }, { x, z, r: 0.6 * s, y0: gy - 1, y1: gy + 3.4 * sy, ref }); };

  // the round woods have wandering edges of their own (nature.js)
  const past = (name, rr, a) => rr > edgeOf(name, a) && takeBack([stems, caps, oaks, birches, oakTrunks, birchTrunks, bushes, deads, reeds].map(i => i.list).concat([occl]), colliders);
  // Glowcap Wood
  for (let i = 0; i < 27000; i++) {
    const a = R() * 6.283, rr = Math.sqrt(R()) * 36, x = P.forest.x + Math.cos(a) * rr, z = P.forest.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    if (!okGround(x, z, 3.5) || !free(x, z, 2.2)) continue;
    const back = past('wood', rr, a), k = R();
    if (k < 0.32) { const s = 0.8 + R() * 0.9; stems.add(x, hD(x, z) - 0.1, z, 0, s, s * (0.9 + R() * 0.4)); caps.add(x, hD(x, z) - 0.1, z, R() * 6, s, s * (0.9 + R() * 0.4), [0x5fe0d0, 0x7fb8ff, 0xb48cff, 0x6ff0a0][Math.floor(R() * 4)]); ppush({ x, z, r: 1.6 * s }); cpush({ x, z, r: 0.4 * s }); { const gy = hD(x, z); opush({ x, z, r: 1.4 * s, y0: gy + 0.9 * s, y1: gy + 3.4 * s, ref: { inst: caps, i: caps.list.length - 1, also: { inst: stems, i: stems.list.length - 1 } } }); } }
    else if (k < 0.8) tree(oaks, x, z, 0.9 + R() * 0.6, darkLeaf(), 1.5);
    else { bushes.add(x, hD(x, z), z, R() * 6, 0.8 + R() * 0.6, null, darkLeaf()); ppush({ x, z, r: 1 }); }
    if (back) back();
  }
  // meadows
  for (let i = 0; i < 140000; i++) {
    const x = (R() * 2 - 1) * 172, z = (R() * 2 - 1) * 172; if (!dense(x, z)) continue;
    if (!okGround(x, z, 4) || dist(x, z, P.forest) < 36 || dist(x, z, P.mire) < 22 || dist(x, z, P.fen) < 40 || !free(x, z, 4)) continue;
    const k = R(), rg = region(x, z), hill = dist(x, z, P.hills) < 26 || rg === 'ridge' || (Math.abs(x) > 100 || Math.abs(z) > 100) && R() < 0.4;
    if (rg === 'downs' && k < 0.3 && R() < 0.75) { const s = 0.6 + R() * 1.2; rocks.add(x, hD(x, z) + 0.1 * s, z, R() * 6, s, s * 0.7, 0x9a968a); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.85 }); continue; }
    if (k < 0.3) { if (rg === 'ridge') tree(pines, x, z, 0.9 + R() * 0.6, snowLeaf(), 1.4); else if (rg === 'quarry') { const s = 0.8 + R() * 1.6; rocks.add(x, hD(x, z) + 0.1 * s, z, R() * 6, s, s * 0.8, [0x9a6a48, 0x8a5a40, 0x7e6a5c][Math.floor(R() * 3)]); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.85 }); } else if (hill) tree(pines, x, z, 0.9 + R() * 0.5, darkLeaf(), 1.4); else tree(oaks, x, z, 0.9 + R() * 0.5, rg === 'downs' ? goldLeaf() : leaf(), 1.6); }
    else if (k < 0.5) { bushes.add(x, hD(x, z), z, R() * 6, 0.7 + R() * 0.5, null, leaf()); ppush({ x, z, r: 1 }); }
    else if (k < 0.62) { const s = 0.5 + R() * 0.9; rocks.add(x, hD(x, z) + 0.1 * s, z, R() * 6, s, s * 0.7, [0x8a877c, 0x77746a, 0x9a968a][Math.floor(R() * 3)]); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.85 }); }
    else for (let f = 0; f < 4; f++) { const fx = x + (R() - 0.5) * 3, fz = z + (R() - 0.5) * 3; if (hD(fx, fz) > 0.5) flowers.add(fx, hD(fx, fz), fz, 0, 0.8 + R() * 0.6, null, [0xffe066, 0xff8fb0, 0xffffff, 0xb08cff, 0xff9a4a][Math.floor(R() * 5)]); }
  }
  // mountain foot
  for (let i = 0; i < 150000; i++) {
    const x = (R() * 2 - 1) * 196, z = (R() * 2 - 1) * 196, e = Math.max(Math.abs(x), Math.abs(z)); if (!dense(x, z)) continue;
    let mt = 0; for (const [mx, mz, mr] of MTS) mt = Math.max(mt, gauss(x, z, { x: mx, z: mz }, mr));
    if ((e < 164 && mt < 0.25) || e > 196 || hD(x, z) < 0.5 || hD(x, z) > 30 || pathDistD(x, z) < 4 || inOutpostD(x, z, 4) || !free(x, z, 3)) continue;
    if (Math.abs(x - passX(z)) < 10 && z < -150) continue;
    if (R() < 0.7) tree(pines, x, z, 1 + R() * 0.8, region(x, z) === 'ridge' || hD(x, z) > 16 ? snowLeaf() : darkLeaf(), 1.3);
    else { const s = 1 + R() * 2.2; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.8, 0x7d7a70); ppush({ x, z, r: s }); }
  }
  // Sunkmire
  for (let i = 0; i < 15000; i++) {
    const a = R() * 6.283, rr = Math.sqrt(R()) * 26, x = P.mire.x + Math.cos(a) * rr, z = P.mire.z + Math.sin(a) * rr, h = hD(x, z); if (!dense(x, z)) continue;
    if (Math.abs(x) > 104) continue;
    if (h > -0.5 && h < 0.5 && R() < 0.7) reeds.add(x, Math.max(h, -0.3), z, R() * 6, 0.9 + R() * 0.6);
    else if (h > 0.2 && R() < 0.12 && free(x, z, 3)) { deads.add(x, h - 0.2, z, R() * 6, 0.9 + R() * 0.5, null, 0x5a5040); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.4 }); }
  }
  // lake shore reeds
  for (let i = 0; i < 1450; i++) { const a = R() * 6.283, rr = 18 + R() * 8, x = P.lake.x + Math.cos(a) * rr, z = P.lake.z + Math.sin(a) * rr, h = hD(x, z); if (h > -0.4 && h < 0.4) reeds.add(x, Math.max(h, -0.3), z, R() * 6, 0.8 + R() * 0.5); }
  // Bramble Hollow
  for (let i = 0; i < 4000; i++) {
    const a = R() * 6.283, rr = 12 + R() * 12, x = P.hollow.x + Math.cos(a) * rr, z = P.hollow.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    const toPath = Math.abs(Math.atan2(z - P.hollow.z, x - P.hollow.x) - Math.atan2(-62 - P.hollow.z, 64 - P.hollow.x));
    if (toPath < 0.35 || !free(x, z, 1.4)) continue;
    thorns.add(x, hD(x, z) - 0.2, z, R() * 6, 1 + R() * 1.2); if (rr > edgeOf('thorns', a)) thorns.list.pop(); ppush({ x, z, r: 1.4 }); if (rr < 20) cpush({ x, z, r: 0.8 });
  }
  for (let i = 0; i < 12; i++) { const a = R() * 6.283, rr = 8 + R() * 10, x = P.hollow.x + Math.cos(a) * rr, z = P.hollow.z + Math.sin(a) * rr; if (!free(x, z, 2)) continue; deads.add(x, hD(x, z) - 0.2, z, R() * 6, 1.2 + R() * 0.6, null, 0x4a3a34); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.5 }); }
  // Greywater Fen: reeds in the shallows, drowned trees, dark willows
  for (let i = 0; i < 39000; i++) {
    const a = R() * 6.283, rr = Math.sqrt(R()) * 42, x = P.fen.x + Math.cos(a) * rr, z = P.fen.z + Math.sin(a) * rr, h = hD(x, z); if (!dense(x, z)) continue;
    if (Math.abs(x) > 178 || pathDistD(x, z) < 3 || inOutpostD(x, z, 3)) continue;
    const back = past('fen', rr, a);
    if (h > -0.5 && h < 0.45 && R() < 0.6) reeds.add(x, Math.max(h, -0.3), z, R() * 6, 0.9 + R() * 0.7);
    else if (h > 0.3 && free(x, z, 2.6)) { const k = R(); if (k < 0.25) { deads.add(x, h - 0.2, z, R() * 6, 0.9 + R() * 0.6, null, 0x4a4a3a); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.4 }); } else if (k < 0.45) tree(oaks, x, z, 0.8 + R() * 0.4, new THREE.Color().setHSL(0.2 + R() * 0.05, 0.3, 0.2 + R() * 0.06).getHex(), 1.5); else if (k < 0.6) { bushes.add(x, h, z, R() * 6, 0.7 + R() * 0.5, null, 0x3a4a2a); ppush({ x, z, r: 1 }); } else if (k < 0.66) { const s = 0.5 + R() * 0.5; stems.add(x, h - 0.1, z, 0, s, s); caps.add(x, h - 0.1, z, R() * 6, s, s, [0x8fe0c0, 0xc0f080][Math.floor(R() * 2)]); ppush({ x, z, r: 1.2 }); } }
    if (back) back();
  }
  // Frostfang Ridge: thick snowy pines, boulders; bones around the den
  for (let i = 0; i < 27000; i++) {
    const a = R() * 6.283, rr = Math.sqrt(R()) * 58, x = P.ridge.x + Math.cos(a) * rr, z = P.ridge.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    if (!okGround(x, z, 4) || dist(x, z, P.den) < 18 || !free(x, z, 3)) continue;
    if (R() < 0.6) tree(pines, x, z, 0.9 + R() * 0.7, snowLeaf(), 1.4);
    else { const s = 0.7 + R() * 1.8; rocks.add(x, hD(x, z) + 0.1 * s, z, R() * 6, s, s * 0.75, [0xb8c0c4, 0x9aa2a6, 0xe8eef0][Math.floor(R() * 3)]); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.85 }); }
  }
  for (let i = 0; i < 121; i++) { const a = i / 121 * 6.283 + R() * 0.2, rr = 18 + R() * 4, x = P.den.x + Math.cos(a) * rr, z = P.den.z + Math.sin(a) * rr; if (Math.abs(Math.atan2(z - P.den.z, x - P.den.x) - Math.atan2(-152 - P.den.z, -62 - P.den.x)) < 0.4 || Math.abs(z) > 180) continue; const s = 1.6 + R() * 2; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.9, 0xa8b0b4); ppush({ x, z, r: s }); cpush({ x, z, r: s * 0.8 }); }
  for (let i = 0; i < 80; i++) { const a = R() * 6.283, rr = 4 + R() * 10, x = P.den.x + Math.cos(a) * rr, z = P.den.z + Math.sin(a) * rr; deads.add(x, hD(x, z) - 0.4, z, R() * 6, 0.5 + R() * 0.3, 0.4, 0xe8e0cc); }
  // the snowy north beyond Frostwatch
  const iceRock = () => [0xb8c0c4, 0x9aa2a6, 0xe8eef0][Math.floor(R() * 3)], rock = (x, z, s, c, sy = 0.75) => { rocks.add(x, hD(x, z) + 0.1 * s, z, R() * 6, s, s * sy, c); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.85 }); };
  for (let i = 0; i < 27000; i++) { // Whitepine Reach: the thickest snow forest in the north
    const a = R() * 6.283, rr = Math.sqrt(R()) * 34, x = P.whitepine.x + Math.cos(a) * rr, z = P.whitepine.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    if (!okGround(x, z, 4) || !free(x, z, 2.6)) continue;
    if (R() < 0.8) tree(pines, x, z, 1.0 + R() * 0.8, snowLeaf(), 1.25); else rock(x, z, 0.6 + R() * 1.2, iceRock());
  }
  const crystals = new Inst(scene, merge([[tr(new THREE.OctahedronGeometry(0.7, 0), 0, 1.6, 0, 0, 0, 0, 0.55, 2.4, 0.55), 0xffffff], [tr(new THREE.OctahedronGeometry(0.45, 0), 0.5, 0.9, 0.2, 0.3, 0, 0.4, 0.5, 1.6, 0.5), 0xffffff], [tr(new THREE.OctahedronGeometry(0.38, 0), -0.45, 0.7, -0.2, -0.3, 0, -0.5, 0.5, 1.4, 0.5), 0xffffff]]), basic(0xffffff, vc), 48, true);
  for (let i = 0; i < 7800; i++) { // Rimeglass Hollows: spires of blue ice on a rocky shelf
    const a = R() * 6.283, rr = Math.sqrt(R()) * 24, x = P.rimeglass.x + Math.cos(a) * rr, z = P.rimeglass.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    if (!okGround(x, z, 3.5) || !free(x, z, 2)) continue;
    const k = R(); if (k < 0.45) { const s = 0.8 + R() * 1.4; crystals.add(x, hD(x, z) - 0.2, z, R() * 6, s, s * (0.8 + R() * 0.8), [0x9fe6ff, 0x7fc8f0, 0xc8f0ff, 0xa8d8ff][Math.floor(R() * 4)]); ppush({ x, z, r: 1.4 * s }); cpush({ x, z, r: 0.6 * s }); }
    else if (k < 0.8) rock(x, z, 0.7 + R() * 1.6, [0x9aa8b4, 0x8a98a6, 0xc8d4dc][Math.floor(R() * 3)]); else tree(pines, x, z, 0.8 + R() * 0.5, snowLeaf(), 1.3);
  }
  for (const [bx, bz, br] of BARROWS) { // the Hushbarrows: old grave mounds, each with a ring of standing stones
    const n = Math.round((6 + br) * S(bx, bz)); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R() * 0.2, x = bx + Math.cos(a) * (br + 1.5), z = bz + Math.sin(a) * (br + 1.5); if (pathDistD(x, z) < 3) continue; rocks.add(x, hD(x, z) - 0.3, z, a, 0.6, 2.2 + R() * 1.2, 0x8e9294); cpush({ x, z, r: 0.6 }); ppush({ x, z, r: 1.6 }); }
    ppush({ x: bx, z: bz, r: br });
  }
  for (let i = 0; i < 4800; i++) { const a = R() * 6.283, rr = Math.sqrt(R()) * 30, x = P.barrows.x + Math.cos(a) * rr, z = P.barrows.z + Math.sin(a) * rr; if (!dense(x, z) || !okGround(x, z, 3.5) || !free(x, z, 3)) continue; if (R() < 0.45) { deads.add(x, hD(x, z) - 0.2, z, R() * 6, 0.9 + R() * 0.5, null, 0x5a5650); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.4 }); } else rock(x, z, 0.5 + R() * 1.0, iceRock()); }
  for (let i = 0; i < 2700; i++) { const a = R() * 6.283, rr = 21 + R() * 9, x = P.glimmer.x + Math.cos(a) * rr, z = P.glimmer.z + Math.sin(a) * rr; if (!dense(x, z) || pathDistD(x, z) < 3.5 || inOutpostD(x, z, 2) || !free(x, z, 1.4)) continue; if (R() < 0.6) rock(x, z, 0.5 + R() * 1.0, iceRock()); else reeds.add(x, hD(x, z), z, R() * 6, 0.7 + R() * 0.4); }
  for (let i = 0; i < 1200; i++) { const a = R() * 6.283, rr = Math.sqrt(R()) * 14, x = P.glimmer.x + Math.cos(a) * rr, z = P.glimmer.z + Math.sin(a) * rr; if (!dense(x, z) || !free(x, z, 2)) continue; rocks.add(x, hD(x, z) - 0.05, z, R() * 6, 0.5 + R() * 0.5, 0.12, 0xe8f4f8); ppush({ x, z, r: 1 }); }
  // Blackmire: willows and drowned trees, reeds in the black water, sickly glowcaps, moss-grown stones
  const willow = () => new THREE.Color().setHSL(0.2 + R() * 0.07, 0.28 + R() * 0.15, 0.2 + R() * 0.08).getHex();
  const okBog = (x, z, pd = 3.5) => Math.abs(x) < 176 && z < -226 && z > ZMIN + 6 && pathDistD(x, z) > pd && !inOutpostD(x, z, 5) && dist(x, z, P.rotgrove) > 14 && Math.max(Math.abs(x), Math.abs(z - SZ)) < 176;
  for (let i = 0; i < 9000; i++) {
    const x = (R() * 2 - 1) * 176, z = SZ + (R() * 2 - 1) * 176, h = hD(x, z);
    if (!okBog(x, z, 3)) continue;
    const gw = dist(x, z, P.gloomwood) < 38;
    if (h > -0.6 && h < 0.42) { if (R() < 0.55) reeds.add(x, Math.max(h, -0.3), z, R() * 6, 0.9 + R() * 0.8); else if (R() < 0.12 && free(x, z, 2.5)) { deads.add(x, h - 0.3, z, R() * 6, 0.8 + R() * 0.7, null, 0x3e3a2e); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.4 }); } continue; }
    if (h < 0.42 || h > 18 || !free(x, z, gw ? 2.4 : 3.4)) continue;
    const k = R();
    if (k < (gw ? 0.55 : 0.26)) tree(oaks, x, z, 0.8 + R() * 0.55, willow(), 1.5);
    else if (k < 0.4) { deads.add(x, h - 0.2, z, R() * 6, 0.9 + R() * 0.7, null, 0x4a4434); ppush({ x, z, r: 2 }); cpush({ x, z, r: 0.4 }); }
    else if (k < 0.5) { const s = 0.5 + R() * 0.8; stems.add(x, h - 0.1, z, 0, s, s * (0.9 + R() * 0.5)); caps.add(x, h - 0.1, z, R() * 6, s, s, [0x9fe070, 0xc070e0, 0x70e0b0, 0xd0e060][Math.floor(R() * 4)]); ppush({ x, z, r: 1.4 * s }); cpush({ x, z, r: 0.35 * s }); }
    else if (k < 0.66) { bushes.add(x, h, z, R() * 6, 0.7 + R() * 0.6, null, willow()); ppush({ x, z, r: 1 }); }
    else if (k < 0.76) rock(x, z, 0.5 + R() * 1.3, [0x5a6a4a, 0x6a6e5a, 0x4e5a44][Math.floor(R() * 3)]);
    else for (let f = 0; f < 3; f++) { const fx = x + (R() - 0.5) * 3, fz = z + (R() - 0.5) * 3; if (hD(fx, fz) > 0.3) flowers.add(fx, hD(fx, fz), fz, 0, 0.7 + R() * 0.5, null, [0xf0f0d8, 0xd8e070, 0xc0a0e0][Math.floor(R() * 3)]); }
  }
  // the Rotheart's grove: a ring of dead black trees round the island
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + R() * 0.15, rr = 13 + R() * 2, x = P.rotgrove.x + Math.cos(a) * rr, z = P.rotgrove.z + Math.sin(a) * rr; if (pathDistD(x, z) < 3.5) continue; deads.add(x, hD(x, z) - 0.3, z, R() * 6, 1.3 + R() * 0.6, null, 0x2e2630); cpush({ x, z, r: 0.5 }); ppush({ x, z, r: 2 }); }
  // mountains round Blackmire and the wall between it and the snow
  for (let i = 0; i < 5200; i++) {
    const x = (R() * 2 - 1) * 196, z = SZ + (R() * 2 - 1) * 216, e = Math.max(Math.abs(x), Math.abs(z - SZ));
    let mt = 0; for (const [mx, mz, mr] of MTS2) mt = Math.max(mt, gauss(x, z, { x: mx, z: mz }, mr));
    if (z > -170 || (e < 164 && mt < 0.25 && z < -244) || hD(x, z) < 0.5 || hD(x, z) > 30 || pathDistD(x, z) < 5 || inOutpostD(x, z, 4) || !free(x, z, 3)) continue;
    if (Math.abs(x - passX(z)) < 10 && z > -262) continue;
    if (R() < 0.7) tree(pines, x, z, 1 + R() * 0.8, z > -230 || hD(x, z) > 16 ? snowLeaf() : darkLeaf(), 1.3);
    else { const s = 1 + R() * 2.2; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.8, 0x6d6e64); ppush({ x, z, r: s }); }
  }
  // ---------- Dec 24: the Sunscar Desert ----------
  const cactusG = shadedMerge([
    [new THREE.CylinderGeometry(0.42, 0.5, 5.2, 9).translate(0, 2.6, 0), 0xffffff, 0.75, 1.05, 0, 5.2], [new THREE.SphereGeometry(0.42, 9, 5, 0, 6.283, 0, 1.6).translate(0, 5.2, 0), 0xffffff, 0.95, 1.1, 5, 5.6],
    [new THREE.CylinderGeometry(0.28, 0.3, 1.5, 8).rotateZ(Math.PI / 2).translate(0.8, 2.2, 0), 0xffffff, 0.75, 1, 2, 2.4], [new THREE.CylinderGeometry(0.28, 0.3, 2.2, 8).translate(1.5, 3.2, 0), 0xffffff, 0.8, 1.05, 2.2, 4.3], [new THREE.SphereGeometry(0.28, 8, 4, 0, 6.283, 0, 1.6).translate(1.5, 4.3, 0), 0xffffff, 1, 1.1, 4.2, 4.6],
    [new THREE.CylinderGeometry(0.26, 0.28, 1.2, 8).rotateZ(Math.PI / 2).translate(-0.7, 3.0, 0), 0xffffff, 0.75, 1, 2.8, 3.2], [new THREE.CylinderGeometry(0.26, 0.28, 1.6, 8).translate(-1.25, 3.7, 0), 0xffffff, 0.8, 1.05, 3, 4.5], [new THREE.SphereGeometry(0.26, 8, 4, 0, 6.283, 0, 1.6).translate(-1.25, 4.5, 0), 0xffffff, 1, 1.1, 4.4, 4.8],
  ]);
  const barrelG = shadedMerge([[new THREE.SphereGeometry(0.7, 10, 8).scale(1, 0.85, 1).translate(0, 0.5, 0), 0xffffff, 0.7, 1.05, 0, 1.1], [new THREE.SphereGeometry(0.16, 6, 4).translate(0, 1.15, 0), 0xff7aa0, 1, 1, 1, 1.3]]);
  const palmTrunkG = shadedMerge([0, 1, 2, 3, 4, 5].map(i => [new THREE.CylinderGeometry(0.24 - i * 0.015, 0.3 - i * 0.015, 1.3, 7).translate(0.12 * i * i * 0.18, 0.65 + i * 1.2, 0), bark, i % 2 ? 0.7 : 0.9, i % 2 ? 0.85 : 1.05, i * 1.2, i * 1.2 + 1.3]));
  const palmTopG = shadedMerge(Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283, g = new THREE.ConeGeometry(0.5, 3.6, 4, 1); g.scale(1, 1, 0.18); g.rotateZ(Math.PI / 2 + 0.35); g.translate(1.75, 0, 0); g.rotateY(a); g.translate(0.8, 7.3, 0); return [g, 0xffffff, 0.6, 1.05, 6.4, 8]; }).concat([[new THREE.SphereGeometry(0.42, 8, 6).translate(0.8, 7.2, 0), 0x6a4a2a, 0.8, 1, 7, 7.6]]));
  const cacti = new Inst(scene, cactusG, treeMat, 48, true), barrels = new Inst(scene, barrelG, mat, 48), palms = new Inst(scene, palmTopG, treeMat, 48, true), palmTrunks = new Inst(scene, palmTrunkG, treeMat, 48, true);
  const cactusC = () => new THREE.Color().setHSL(0.27 + R() * 0.06, 0.32 + R() * 0.15, 0.3 + R() * 0.08).getHex(), palmC = () => new THREE.Color().setHSL(0.22 + R() * 0.07, 0.45 + R() * 0.2, 0.3 + R() * 0.1).getHex();
  const sandRock = () => [0xb08a64, 0xc49a70, 0x9a7656, 0xd0aa80][Math.floor(R() * 4)], redRock = () => [0xa8644a, 0xb87452, 0x8e5440][Math.floor(R() * 3)];
  const cactus = (x, z, s) => { const ry = R() * 6.28, gy = hD(x, z) - 0.15; cacti.add(x, gy, z, ry, s, s * (0.85 + R() * 0.3), cactusC()); ppush({ x, z, r: 1.4 * s }); cpush({ x, z, r: 0.45 * s }); };
  const palm = (x, z, s) => { const ry = R() * 6.28, gy = hD(x, z) - 0.1, sy = s * (0.9 + R() * 0.25); palms.add(x, gy, z, ry, s, sy, palmC()); palmTrunks.add(x, gy, z, ry, s, sy, 0x8a6a48); ppush({ x, z, r: 1.8 }); cpush({ x, z, r: 0.35 * s }); };
  const okDes = (x, z, pd = 3.5) => z > 240 && Math.abs(x) < 150 && z < 460 && hD(x, z) > 0.4 && pathDistD(x, z) > pd && !inOutpostD(x, z, 6) && dist(x, z, P.glass) > 16 && dist(x, z, P.temple) > 14;
  for (let i = 0; i < 60000; i++) {
    const x = (R() * 2 - 1) * 150, z = DZ + (R() * 2 - 1) * DH; if (!dense(x, z) || !okDes(x, z)) continue;
    const h = hD(x, z), m = mDes(x, z), ds = dist(x, z, P.saltpan), dl = dist(x, z, P.oasis), db = dist(x, z, P.bonefield), dc = dist(x, z, P.canyon), drd = dist(x, z, P.reddunes);
    if (h > 26 || !free(x, z, 3)) continue;
    if (m < 14) { if (R() < 0.6) { const s = 1 + R() * 2.4; rocks.add(x, h, z, R() * 6, s, s * 0.8, sandRock()); ppush({ x, z, r: s }); if (s > 1.2) cpush({ x, z, r: s * 0.8 }); } continue; }
    if (ds < 30) { if (R() < 0.05) rock(x, z, 0.3 + R() * 0.5, 0xe8e2d4, 0.5); continue; } // the salt pan stays bare and bright
    if (dl < 24) { if (dl > 11 && R() < 0.5) palm(x, z, 0.85 + R() * 0.45); else if (dl > 10 && R() < 0.4) { bushes.add(x, h, z, R() * 6, 0.7 + R() * 0.5, null, palmC()); ppush({ x, z, r: 1 }); } continue; }
    if (db < 34) { const k = R(); if (k < 0.35) { deads.add(x, h - 0.4, z, R() * 6, 0.6 + R() * 0.5, 0.45, 0xeae2cc); ppush({ x, z, r: 1.4 }); } else if (k < 0.45) rock(x, z, 0.5 + R() * 1, 0xd8d0bc); continue; }
    if (dc < 60) { const k = R(); if (k < 0.3) rock(x, z, 0.8 + R() * 2.2, redRock()); else if (k < 0.42) cactus(x, z, 0.8 + R() * 0.4); else if (k < 0.5) { barrels.add(x, h - 0.05, z, R() * 6, 0.7 + R() * 0.5, null, cactusC()); cpush({ x, z, r: 0.5 }); } continue; }
    const k = R(), sparse = drd < 60 ? 0.35 : 1;
    if (k < 0.14 * sparse) cactus(x, z, 0.75 + R() * 0.55);
    else if (k < 0.24 * sparse) { barrels.add(x, h - 0.05, z, R() * 6, 0.6 + R() * 0.6, null, cactusC()); ppush({ x, z, r: 1 }); cpush({ x, z, r: 0.45 }); }
    else if (k < 0.34) { bushes.add(x, h - 0.05, z, R() * 6, 0.5 + R() * 0.5, null, [0x9a8a58, 0x8a7a4a, 0xa89a62][Math.floor(R() * 3)]); ppush({ x, z, r: 0.8 }); }
    else if (k < 0.42) rock(x, z, 0.5 + R() * 1.4, drd < 60 ? redRock() : sandRock());
    else if (k < 0.45) { deads.add(x, h - 0.2, z, R() * 6, 0.8 + R() * 0.5, null, 0x8a7a62); ppush({ x, z, r: 1.6 }); cpush({ x, z, r: 0.35 }); }
  }
  // the bones of something enormous in the Bonefield: a spine of arches and great ribs
  for (let i = 0; i < 14; i++) { const t = i / 13, x = P.bonefield.x - 14 + t * 28, z = P.bonefield.z + Math.sin(t * 3) * 3, y = hD(x, z); rocks.add(x, y + 1.6, z, t * 2, 0.9, 1.1, 0xf0e8d4); cpush({ x, z, r: 0.8 }); ppush({ x, z, r: 2 });
    if (i % 2 === 0 && i > 1 && i < 12) for (const sd of [-1, 1]) for (let k = 0; k < 5; k++) { const xx = x, zz = z + sd * (1.5 + k * 1.2), yy = y + 4 - Math.pow(k - 1.5, 2) * 0.55; rocks.add(xx, yy, zz, 0, 0.35, 0.9, 0xece4cc); } }
  // the Sunken Temple: broken pillars round a raised floor
  ppush({ x: P.temple.x, z: P.temple.z, r: 34 }); ppush({ x: P.temple.x, z: P.temple.z - 7, r: 14 }); // the pyramid and the stair down in front of it
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, x = P.temple.x + Math.cos(a) * 10, z = P.temple.z + Math.sin(a) * 10; if (pathDistD(x, z) < 3 || i === 12) continue; const tall = 2 + (i * 7 % 5) * 0.9; rocks.add(x, hD(x, z) - 0.3, z, a, 0.8, tall, 0xd2b886); cpush({ x, z, r: 0.9 }); ppush({ x, z, r: 2 }); }
  for (let i = 0; i < 30; i++) { const a = R() * 6.283, rr = 4 + R() * 12, x = P.temple.x + Math.cos(a) * rr, z = P.temple.z + Math.sin(a) * rr; if (pathDistD(x, z) < 2.5 || !free(x, z, 1.2)) continue; rocks.add(x, hD(x, z) - 0.1, z, R() * 6, 0.5 + R() * 0.6, 0.6, 0xc8ae7e); ppush({ x, z, r: 1 }); }
  // the Glass Crater: shards of sun-melted glass on the ridge
  for (let i = 0; i < 1600; i++) { const a = R() * 6.283, rr = 18 + R() * 12, x = P.glass.x + Math.cos(a) * rr, z = P.glass.z + Math.sin(a) * rr; if (!dense(x, z) || pathDistD(x, z) < 3.5 || !free(x, z, 1.8)) continue; const s = 0.6 + R() * 1.2; crystals.add(x, hD(x, z) - 0.2, z, R() * 6, s, s * (0.7 + R() * 0.7), [0xffc060, 0xffa040, 0xfff0a0, 0xe89a50][Math.floor(R() * 4)]); ppush({ x, z, r: 1.4 * s }); cpush({ x, z, r: 0.55 * s }); }
  // palms round the towns and in the pass
  for (const c of [P.dunehold, P.palmwell, P.redcliff, P.ashcamp]) for (let i = 0; i < 26; i++) { const a = R() * 6.283, rr = 18 + R() * 10, x = c.x + Math.cos(a) * rr, z = c.z + Math.sin(a) * rr; if (pathDistD(x, z) < 4 || inOutpostD(x, z, 3) || !free(x, z, 2.5)) continue; palm(x, z, 0.8 + R() * 0.4); }
  for (let i = 0; i < 3000; i++) { // rocks along the Sunward Pass
    const z = 160 + R() * 100, x = dpassX(z) + (R() < 0.5 ? -1 : 1) * (8 + R() * 10); if (!dense(x, z) || hD(x, z) > 26 || pathDistD(x, z) < 4 || !free(x, z, 2.5)) continue;
    const s = 0.8 + R() * 2; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.8, z > 220 ? sandRock() : 0x7d7a70); ppush({ x, z, r: s }); if (s > 1.2) cpush({ x, z, r: s * 0.8 });
  }
  // Redstone Quarry: boulders on the rim, ore piles on the floor
  for (let i = 0; i < 7800; i++) {
    const a = R() * 6.283, rr = 14 + R() * 22, x = P.quarry.x + Math.cos(a) * rr, z = P.quarry.z + Math.sin(a) * rr; if (!dense(x, z)) continue;
    if (Math.abs(x) > 178 || pathDistD(x, z) < 4 || !free(x, z, 1.8) || inTubeCorridor(...W(x, z))) continue;
    const s = rr < 22 ? 0.5 + R() * 0.8 : 1 + R() * 2.2; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.8, [0x9a6a48, 0x8a5a40, 0xb07a52, 0x7e6a5c][Math.floor(R() * 4)]); ppush({ x, z, r: s }); if (s > 0.9) cpush({ x, z, r: s * 0.8 });
  }
  // the old standing stones on the downs
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, x = P.stones.x + Math.cos(a) * 9, z = P.stones.z + Math.sin(a) * 9; rocks.add(x, hD(x, z) - 0.3, z, a, 0.9, 3.4, 0x8e8c84); cpush({ x, z, r: 0.9 }); ppush({ x, z, r: 2 }); }
  rocks.add(P.stones.x, hD(P.stones.x, P.stones.z) - 0.2, P.stones.z, 0.3, 1.6, 0.5, 0x77746a); cpush({ x: P.stones.x, z: P.stones.z, r: 1.4 }); ppush({ x: P.stones.x, z: P.stones.z, r: 3 });
  // crops
  for (let x = 33; x < 60; x += 1.6 / K) for (let z = 53.5; z < 69; z += 3 / K) { if (Math.sin(z * 2.1) > 0.2 || R() < 0.25) continue; crops.add(x + (R() - 0.5) * 0.4, hD(x, z), z, R() * 6, 0.8 + R() * 0.5); }
  for (let x = 33; x < 60; x += 1.5 / K) for (let z = 53; z < 69; z += 1.5 / K) { const zz = z + (R() - 0.5); if (Math.sin(zz * 2.1) > 0.2 && R() < 0.55) crops.add(x, hD(x, zz), zz, R() * 6, 0.7 + R() * 0.4); }

  // ---------- village & landmarks ----------
  const stat = new THREE.Group(); scene.add(stat);
  const addRaw = (g, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = !(m.isMeshBasicMaterial); o.receiveShadow = !!m.isMeshLambertMaterial; stat.add(o); return o; };
  const add = (g, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(g, m); [x, z] = W(x, z); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = !(m.isMeshBasicMaterial); o.receiveShadow = !!m.isMeshLambertMaterial; stat.add(o); return o; };
  const houseG = merge([
    [tr(new THREE.BoxGeometry(5, 0.6, 4), 0, 0.3), 0x6f6658], [tr(new THREE.BoxGeometry(4.8, 2.6, 3.8), 0, 1.9), 0xe9dcbf],
    [tr(new THREE.BoxGeometry(5.0, 0.22, 4.0), 0, 3.2), 0x6b4a2b], [tr(new THREE.BoxGeometry(0.22, 2.6, 0.12), -2.3, 1.9, 1.92), 0x6b4a2b], [tr(new THREE.BoxGeometry(0.22, 2.6, 0.12), 2.3, 1.9, 1.92), 0x6b4a2b],
    [tr(new THREE.BoxGeometry(0.22, 2.6, 0.12), 0.9, 1.9, 1.92), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.0, 1.8, 0.14), -0.6, 1.5, 1.93), 0x4a3020],
    [tr(new THREE.BoxGeometry(0.7, 1.8, 0.7), 1.6, 5.2, -0.6), 0x8a8478],
  ]);
  const winG = merge([[tr(new THREE.BoxGeometry(0.8, 0.7, 0.1), 1.6, 2.1, 1.95), 0xffd27a], [tr(new THREE.BoxGeometry(0.1, 0.7, 0.8), 2.45, 2.1, 0), 0xffd27a], [tr(new THREE.BoxGeometry(0.1, 0.7, 0.8), -2.45, 2.1, 0), 0xffd27a]]);
  const houses = [[-13, 45, 0.25, 0x8a3b2e], [12, 43, -0.3, 0x3c4a5e], [-16, 65, 2.6, 0x5a4a3a], [15, 69, 3.4, 0x8a3b2e], [-3, 74, 3.1, 0x3c4a5e], [22, 52, -1.5, 0x6a3b2e], [-22, 56, 1.4, 0x5a4a3a],
    [-15, 106, 0.5, 0x3c4a5e], [6, 103, -0.4, 0x8a3b2e], [-17, 119, 2.3, 0x5a4a3a], [123, 47, -2.2, 0x6a5a3a], [-119, 40, 2.6, 0x4a5a3a]];
  // Frostwatch, the northern town: a ring of snow-roofed houses round a square, with a big inn on the far side
  for (const [deg, r, sc, rc] of FROST_HOUSES) { const a = deg * Math.PI / 180, x = P.lodge.x + Math.cos(a) * r, z = P.lodge.z + Math.sin(a) * r; houses.push([+x.toFixed(2), +z.toFixed(2), +Math.atan2(-Math.cos(a), -Math.sin(a)).toFixed(3), rc, sc]); }
  // Kettlehearth, the hot-spring village of the north, and Murkholm, the stilt town at the edge of Blackmire
  const ring = (c, list) => { for (const [deg, r, sc, rc] of list) { const a = deg * Math.PI / 180, x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r; if (pathDistD(x, z) < 4.5) continue; houses.push([+x.toFixed(2), +z.toFixed(2), +Math.atan2(-Math.cos(a), -Math.sin(a)).toFixed(3), rc, sc]); } };
  ring(P.kettle, [[20, 11, 1, 0xe6ecf0], [70, 12, 1, 0xc9d4dc], [115, 11.5, 1, 0xe6ecf0], [165, 12, 1.3, 0xd4dde4], [245, 12, 1, 0xe6ecf0], [290, 11.5, 1, 0xc9d4dc], [335, 12, 1, 0xd4dde4]]);
  ring(P.murkholm, [[15, 13, 1, 0x4a5a3a], [60, 14, 1, 0x5a4a32], [110, 13.5, 1, 0x3e4e36], [150, 14, 1.35, 0x5a4a32], [200, 13, 1, 0x4a5a3a], [250, 14, 1, 0x3e4e36], [300, 13.5, 1, 0x5a4a32], [340, 14, 1, 0x4a5a3a]]);
  ring(P.northgate, [[120, 8.5, 1, 0xc9d4dc], [230, 8.5, 1, 0xe6ecf0]]);
  // the desert towns: whitewashed houses with sun-baked roofs
  ring(P.dunehold, [[10, 13, 1, 0xc8884a], [55, 14, 1, 0xd8a060], [105, 13.5, 1, 0xb87a46], [150, 14, 1.35, 0xc8884a], [200, 13, 1, 0xd8a060], [250, 14, 1, 0xb87a46], [300, 13.5, 1, 0xd8a060], [340, 14, 1, 0xc8884a]]);
  ring(P.palmwell, [[20, 12, 1, 0xd8a060], [70, 12.5, 1, 0xc8884a], [120, 12, 1.3, 0xb87a46], [200, 12, 1, 0xd8a060], [250, 12.5, 1, 0xc8884a], [300, 12, 1, 0xb87a46]]);
  HOLLOWMERE.forEach((h, i) => { houses[i][4] = h.H; }); // the first houses are Hollowmere's, drawn by village.js
  const houseM = lambert(0xffffff, vc), winM = basic(0xffffff, vc);
  const roofG = tr(new THREE.CylinderGeometry(2.95, 2.95, 5.7, 3), 0, 4.42, 0, 0, 0, Math.PI / 2).toNonIndexed(); roofG.deleteAttribute('uv');
  // every house in the world is drawn as three meshes in all, so a town costs the phone almost nothing
  const hParts = [], wParts = [], rParts = [];
  for (const h of houses) { const [wx, wz] = W(h[0], h[1]); h[0] = +wx.toFixed(2); h[1] = +wz.toFixed(2); }
  for (const [i, [x, z, ry, rc, sc = 1]] of houses.entries()) {
    const y = hAt(x, z) - 0.2;
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const d of [-1.4 * sc, 1.4 * sc]) { colliders.push({ x: x + c * d, z: z - s * d, r: 2.3 * sc }); occl.push({ x: x + c * d, z: z - s * d, r: 2.4 * sc, y0: y - 1, y1: y + 5.5 * sc }); }
  }
  for (const [x, z, ry, , s = 1] of houses.concat(MORE)) DOORS.push([x, z, ry, s]);
  buildHollowmere(stat, houses.slice(0, HOLLOWMERE.length), hAt);
  const block = (x, z, ry, s, kind) => { const c = Math.cos(ry), n = Math.sin(ry); for (const [a, b, q] of COTTAGE_BLOCKS[kind] || []) colliders.push({ x: x + (c * a + n * b) * s, z: z + (c * b - n * a) * s, r: q * s }); }; HOLLOWMERE.forEach((h, i) => block(houses[i][0], houses[i][1], houses[i][2], h.size, h.design));
  const dressed = dressTowns(stat, houses.slice(HOLLOWMERE.length).filter(h => !inCity(h[0], h[1])).concat(MORE), hAt, (x, z) => { const [a, b] = U(x, z), r = region(a, b); return b > 204 ? 'desert' : r === 'swamp' || r === 'fen' ? 'marsh' : r === 'ridge' ? 'north' : 'vale'; }); for (const q of dressed) for (const kind in q.by) for (const [x, z, ry, , s] of q.by[kind]) block(x, z, ry, s, kind);
  // well
  const wellG = merge([[tr(new THREE.CylinderGeometry(1.1, 1.2, 0.9, 10), 0, 0.45), 0x8a877c], [tr(new THREE.CylinderGeometry(0.85, 0.85, 0.92, 10), 0, 0.5), 0x223040], [tr(new THREE.BoxGeometry(0.15, 2.2, 0.15), -1, 1.1), 0x6b4a2b], [tr(new THREE.BoxGeometry(0.15, 2.2, 0.15), 1, 1.1), 0x6b4a2b], [tr(new THREE.ConeGeometry(1.7, 0.9, 4), 0, 2.5, 0, 0, Math.PI / 4), 0x8a3b2e]]);
  add(wellG, lambert(0xffffff, vc), 3, hD(3, 55), 55); cpush({ x: 3, z: 55, r: 1.3 });
  // shrine lantern (respawn point)
  const shrineG = merge([[tr(new THREE.CylinderGeometry(1.3, 1.5, 0.4, 8), 0, 0.2), 0x9a968a], [tr(new THREE.CylinderGeometry(0.18, 0.22, 3.6, 6), 0, 2.0), 0x3a2e24], [tr(new THREE.BoxGeometry(1.2, 0.12, 0.12), 0.4, 3.7), 0x3a2e24]]);
  add(shrineG, lambert(0xffffff, vc), SHRINE.x, hD(SHRINE.x, SHRINE.z) - 0.1, SHRINE.z - 2 / S(SHRINE.x, SHRINE.z));
  const shrineLamp = add(new THREE.OctahedronGeometry(0.35, 0), basic(0xffd36a), SHRINE.x + 0.9, hD(SHRINE.x, SHRINE.z) + 3.25, SHRINE.z - 2 / S(SHRINE.x, SHRINE.z));
  cpush({ x: SHRINE.x, z: SHRINE.z - 2 / S(SHRINE.x, SHRINE.z), r: 0.6 });
  // forge
  const forgeG = merge([[tr(new THREE.BoxGeometry(2.2, 1.4, 1.6), 0, 0.7), 0x6f6658], [tr(new THREE.BoxGeometry(0.9, 0.6, 0.12), 0, 0.9, 0.81), 0xff7a2a], [tr(new THREE.BoxGeometry(0.6, 2.6, 0.6), 0.6, 2.0, -0.4), 0x5a554c],
    [tr(new THREE.BoxGeometry(0.9, 0.35, 0.4), -1.9, 0.8, 0.8), 0x3a3a3e], [tr(new THREE.BoxGeometry(0.35, 0.6, 0.3), -1.9, 0.35, 0.8), 0x3a3a3e],
    [tr(new THREE.BoxGeometry(0.12, 2.8, 0.12), -3, 1.4, 2), 0x6b4a2b], [tr(new THREE.BoxGeometry(0.12, 2.8, 0.12), 2, 1.4, 2), 0x6b4a2b], [tr(new THREE.BoxGeometry(5.4, 0.12, 3.2), -0.5, 2.85, 0.6, 0.12), 0xa0542e]]);
  add(forgeG, lambert(0xffffff, vc), 15.5, hD(15.5, 58.5), 58.5, -Math.PI / 2 - 0.3); cpush({ x: 15.5, z: 58.5, r: 1.3 });
  // big oak in the square
  oaks.add(-9, hD(-9, 59) - 0.1, 59, 1, 1.45, 1.45, 0x5f8f3b); oakTrunks.add(-9, hD(-9, 59) - 0.1, 59, 1, 1.45, 1.45, 0x6b4a2b); cpush({ x: -9, z: 59, r: 0.9 }); { const gy = hD(-9, 59), ref = { inst: oaks, i: oaks.list.length - 1, also: { inst: oakTrunks, i: oakTrunks.list.length - 1 } }; opush({ x: -9, z: 59, r: 3.4, y0: gy + 4.6, y1: gy + 12.8, ref }); }
  // camp
  const tentG = merge([[tr(new THREE.ConeGeometry(2.0, 2.6, 4), 0, 1.3, 0, 0, Math.PI / 4), 0x7a6a4a], [tr(new THREE.BoxGeometry(0.7, 1.2, 0.1), 0, 0.6, 1.43, 0, 0, 0), 0x3a2e20]]);
  add(tentG, lambert(0xffffff, vc), -17, hD(-17, 26), 26, 0.4); cpush({ x: -17, z: 26, r: 1.6 });
  const logsG = merge([[tr(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 5), 0, 0.12, 0, 0, 0.5, Math.PI / 2), 0x5a3a22], [tr(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 5), 0, 0.12, 0, 0, -0.7, Math.PI / 2), 0x5a3a22], [tr(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 5), 0, 0.12, 0, 0, 1.6, Math.PI / 2), 0x5a3a22]]);
  add(logsG, lambert(0xffffff, vc), -12, hD(-12, 27.5), 27.5);
  const fireG = new THREE.ConeGeometry(0.35, 0.9, 6), fire2G = new THREE.ConeGeometry(0.2, 0.6, 6), fireM = basic(0xffa23a, { transparent: true, opacity: 0.9 }), fire2M = basic(0xfff0a0);
  const fires = [];
  const campfire = (x, z, logs) => { if (logs) add(logsG, lambert(0xffffff, vc), x, hD(x, z), z); const f = add(fireG, fireM, x, hD(x, z) + 0.55, z), f2 = add(fire2G, fire2M, x, hD(x, z) + 0.45, z); fires.push([f, f2]); cpush({ x, z, r: 0.5 }); return [f, f2]; };
  const [fire, fire2] = campfire(-12, 27.5, false); colliders.pop();
  // outposts beyond the vale: tents, cook fires, crates, shrines, and a palisade round the bandit camp
  const tentAt = (x, z, ry, c) => { add(c ? merge([[tr(new THREE.ConeGeometry(2.0, 2.6, 4), 0, 1.3, 0, 0, Math.PI / 4), c], [tr(new THREE.BoxGeometry(0.7, 1.2, 0.1), 0, 0.6, 1.43), 0x3a2e20]]) : tentG, lambert(0xffffff, vc), x, hD(x, z), z, ry); cpush({ x, z, r: 1.6 }); tents.push([x, z, ry, c || 0x7a6a4a]); };
  const tents = [[-17, 26, 0.4, 0x7a6a4a]];
  const crateG = merge([[tr(new THREE.BoxGeometry(1, 1, 1), 0, 0.5), 0x8a6a42], [tr(new THREE.BoxGeometry(1.04, 0.12, 1.04), 0, 0.85), 0x5a4428], [tr(new THREE.BoxGeometry(1.04, 0.12, 1.04), 0, 0.15), 0x5a4428]]);
  const crates = new Inst(scene, crateG, mat, 48, true), stakes = new Inst(scene, merge([[tr(new THREE.CylinderGeometry(0.16, 0.2, 3, 6), 0, 1.5), 0x6b4a2b], [tr(new THREE.ConeGeometry(0.2, 0.5, 6), 0, 3.25), 0x5a3a22]]), mat, 48, true);
  const crate = (x, z, s = 1) => { crates.add(x, hD(x, z) - 0.05, z, R() * 1.5, s); cpush({ x, z, r: 0.6 * s }); };
  // ---------- Frostwatch ----------
  const townLamps = [];
  const frostwatch = () => {
    const C = FROST, ang = (x, z, tx, tz) => Math.atan2(tx - x, tz - z), parts = [], put = (g, x, y, z, ry = 0) => { [x, z] = W(x, z); parts.push([x, y, z, ry]); };
    // the great bonfire in the square
    const pitG = merge([[tr(new THREE.CylinderGeometry(1.7, 1.9, 0.45, 12), 0, 0.22), 0x8a877c], [tr(new THREE.CylinderGeometry(1.35, 1.35, 0.47, 12), 0, 0.25), 0x2a221c],
      [tr(new THREE.CylinderGeometry(0.14, 0.14, 2.2, 5), 0, 0.6, 0, 0, 0.4, 1.1), 0x5a3a22], [tr(new THREE.CylinderGeometry(0.14, 0.14, 2.2, 5), 0, 0.6, 0, 0, 2.5, 1.1), 0x5a3a22], [tr(new THREE.CylinderGeometry(0.14, 0.14, 2.2, 5), 0, 0.6, 0, 0, 4.6, 1.1), 0x5a3a22]]);
    const py = hD(C.x, C.z); put(pitG, C.x, py, C.z);
    fires.push([add(new THREE.ConeGeometry(0.85, 2.0, 7), fireM, C.x, py + 1.35, C.z), add(new THREE.ConeGeometry(0.5, 1.3, 7), fire2M, C.x, py + 1.1, C.z)]); cpush({ x: C.x, z: C.z, r: 1.9 });
    // the smithy
    const [fx, fz] = C.forge; put(forgeG, fx, hD(fx, fz), fz, ang(fx, fz, C.x, C.z)); cpush({ x: fx, z: fz, r: 1.3 });
    // market stalls with striped awnings
    const stallG = (c1, c2) => merge([[tr(new THREE.BoxGeometry(2.6, 0.9, 1.0), 0, 0.45, 0.4), 0x7a5a3a], [tr(new THREE.BoxGeometry(2.7, 0.08, 1.1), 0, 0.92, 0.4), 0x9a7a4a],
      ...[[-1.3, -0.6], [1.3, -0.6], [-1.3, 0.95], [1.3, 0.95]].map(([x, z]) => [tr(new THREE.BoxGeometry(0.12, 2.3, 0.12), x, 1.15, z), 0x5a3a22]),
      [tr(new THREE.BoxGeometry(0.95, 0.1, 2.0), -0.95, 2.35, 0.2, -0.22), c1], [tr(new THREE.BoxGeometry(0.95, 0.1, 2.0), 0, 2.35, 0.2, -0.22), c2], [tr(new THREE.BoxGeometry(0.95, 0.1, 2.0), 0.95, 2.35, 0.2, -0.22), c1],
      [tr(new THREE.SphereGeometry(0.22, 6, 4), -0.7, 1.12, 0.4), 0xb84a3a], [tr(new THREE.SphereGeometry(0.2, 6, 4), -0.3, 1.1, 0.5), 0xd8a040], [tr(new THREE.BoxGeometry(0.6, 0.3, 0.4), 0.6, 1.1, 0.4), 0xe8e0d0]]);
    C.stalls.forEach(([x, z], i) => { put(stallG(i ? 0x3a6a8a : 0x8a3a3a, 0xece4d4), x, hD(x, z), z, ang(x, z, C.x, C.z)); cpush({ x, z, r: 1.35 }); crate(x - 1.6, z + (i ? -1.2 : 1.2), 0.75); });
    // barrels and woodpiles by the houses
    for (const [x, z, s] of [[-19.5, -105.5, 0.8], [-18.6, -104.6, 0.7], [7.5, -110.8, 0.85], [-2.2, -124.5, 0.8], [2.0, -101.5, 0.75]]) crate(x, z, s);
    // lamps round the square
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + 0.3, x = C.x + Math.cos(a) * 11.2, z = C.z + Math.sin(a) * 11.2; const [wx, wz] = W(x, z); if (pathDistD(x, z) < 2.4 || colliders.some(c => Math.hypot(c.x - wx, c.z - wz) < c.r + 0.8)) continue; townLamps.push([x, z, a]); }
    // a palisade of sharpened logs, open where the roads come in
    const n = Math.round(C.wall * S(C.x + C.wall, C.z) * 6.283 / 1.35);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = C.x + Math.cos(a) * C.wall, z = C.z + Math.sin(a) * C.wall; if (pathDistD(x, z) < 3.8) continue; stakes.add(x, hD(x, z) - 0.25, z, R() * 6, 1, 1.0 + R() * 0.35); cpush({ x, z, r: 0.5 }); }
    // gate towers either side of each road
    const towerG = merge([[tr(new THREE.BoxGeometry(1.3, 4.4, 1.3), 0, 2.2), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.8, 0.25, 1.8), 0, 4.5), 0x5a3a22], [tr(new THREE.ConeGeometry(1.4, 1.2, 4), 0, 5.2, 0, 0, Math.PI / 4), 0xe6ecf0]]);
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * 6.283, x = C.x + Math.cos(a) * C.wall, z = C.z + Math.sin(a) * C.wall, a2 = (i + 1) / (n * 2) * 6.283, x2 = C.x + Math.cos(a2) * C.wall, z2 = C.z + Math.sin(a2) * C.wall;
      const inA = pathDistD(x, z) < 3.8, inB = pathDistD(x2, z2) < 3.8; if (inA !== inB) { const [tx, tz] = inA ? [x2, z2] : [x, z]; put(towerG, tx, hD(tx, tz) - 0.2, tz, a); cpush({ x: tx, z: tz, r: 0.9 }); } }
    // the sledge that runs to Hollowmere, and the cart that waits in Hollowmere
    const sledG = merge([[tr(new THREE.BoxGeometry(0.12, 0.12, 3.6), -0.7, 0.08, 0), 0x3a2e24], [tr(new THREE.BoxGeometry(0.12, 0.12, 3.6), 0.7, 0.08, 0), 0x3a2e24], [tr(new THREE.BoxGeometry(0.12, 0.5, 0.12), -0.7, 0.3, 1.85, 0.6), 0x3a2e24], [tr(new THREE.BoxGeometry(0.12, 0.5, 0.12), 0.7, 0.3, 1.85, 0.6), 0x3a2e24],
      [tr(new THREE.BoxGeometry(1.6, 0.35, 2.8), 0, 0.5, -0.1), 0x8a6a42], [tr(new THREE.BoxGeometry(1.6, 0.9, 0.15), 0, 1.0, -1.45), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.5, 0.25, 1.2), 0, 0.8, -0.7), 0x8a3a3a], [tr(new THREE.BoxGeometry(0.8, 0.6, 0.7), 0.2, 0.95, 0.7), 0x9a7a4a],
      [tr(new THREE.BoxGeometry(0.08, 0.08, 2.0), -0.35, 0.45, 2.6), 0x5a3a22], [tr(new THREE.BoxGeometry(0.08, 0.08, 2.0), 0.35, 0.45, 2.6), 0x5a3a22]]);
    { const [x, z, ry] = C.sledge; put(sledG, x, hD(x, z), z, ry); cpush({ x: x - Math.sin(ry) * 0.9, z: z - Math.cos(ry) * 0.9, r: 1.0 }, { x: x + Math.sin(ry) * 0.9, z: z + Math.cos(ry) * 0.9, r: 1.0 }); }
    { const [x, z] = CITY.spot(88.5, 44.6); sledge(stat, [x, 7.4, z, Math.atan2(CITY.x - x, CITY.z - z) + 1.45]); } // Oskar's sledge waits on the ring street
    const wheel = (x, z) => [tr(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 10), x, 0.55, z, 0, 0, Math.PI / 2), 0x4a3424];
    const cartG = merge([[tr(new THREE.BoxGeometry(1.6, 0.5, 2.6), 0, 0.95), 0x8a6a42], [tr(new THREE.BoxGeometry(1.7, 0.4, 0.1), 0, 1.35, 1.3), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.7, 0.4, 0.1), 0, 1.35, -1.3), 0x6b4a2b], wheel(-0.88, 0.8), wheel(0.88, 0.8), wheel(-0.88, -0.8), wheel(0.88, -0.8),
      [tr(new THREE.BoxGeometry(0.08, 0.08, 2.0), -0.4, 0.9, 2.2), 0x5a3a22], [tr(new THREE.BoxGeometry(0.08, 0.08, 2.0), 0.4, 0.9, 2.2), 0x5a3a22], [tr(new THREE.BoxGeometry(1.2, 0.5, 0.9), 0, 1.45, -0.5), 0xd8ccb0], [tr(new THREE.BoxGeometry(0.7, 0.45, 0.6), 0.2, 1.42, 0.6), 0x9a7a4a]]);
    { const [x, z, ry] = C.cart; add(cartG, lambert(0xffffff, vc), x, hD(x, z), z, ry); cpush({ x: x - Math.sin(ry) * 0.8, z: z - Math.cos(ry) * 0.8, r: 1.0 }, { x: x + Math.sin(ry) * 0.8, z: z + Math.cos(ry) * 0.8, r: 1.0 }); }
  };
  campfire(-2, 116, true); crate(-12, 112); crate(-11, 113.4, 0.8); crate(9, 108);
  tentAt(110, 46, 0.3, 0x8a7a5a); tentAt(118, 34, -2.6, 0x6a7a8a); campfire(115, 41, true); for (const [x, z] of [[121, 38], [122, 39.3], [107, 41], [111, 50], [112, 51.2], [120.5, 36.6]]) crate(x, z, 0.8 + R() * 0.4);
  tentAt(148, 61, 0.8, 0x6a3a3a); tentAt(158, 66, -1.4, 0x5a3a3a); tentAt(150, 73, 2.8, 0x6a4a3a); campfire(152, 66, true); for (const [x, z] of [[145, 69], [156, 60], [146, 63]]) crate(x, z, 0.9);
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, x = P.banditcamp.x + Math.cos(a) * 13, z = P.banditcamp.z + Math.sin(a) * 13; if (pathDistD(x, z) < 3.5) continue; stakes.add(x, hD(x, z) - 0.2, z, R() * 6, 1, 0.85 + R() * 0.3); cpush({ x, z, r: 0.45 }); }
  campfire(-110, 38, true); crate(-116, 30, 0.8);
  frostwatch();
  // the northern camps
  tentAt(34, -120, 0.6, 0x8a9aa8); campfire(38, -126, true); crate(42, -121, 0.8); // Glimmermere ice-fishers
  tentAt(-112, -120, -0.8, 0x5a5a6a); campfire(-106, -126, true); crate(-102, -121, 0.8); // the barrow keepers
  tentAt(124, -118, 2.2, 0x6a5a3a); campfire(130, -124, true); crate(133, -119, 0.9); crate(134, -120.3, 0.7); // Whitepine woodcutters
  campfire(P.kettle.x, P.kettle.z, true); crate(P.kettle.x + 6, P.kettle.z - 4); crate(P.kettle.x - 5, P.kettle.z + 5, 0.8);
  // hot springs steaming in Kettlehearth
  for (const [x, z] of [[P.kettle.x - 5, P.kettle.z - 6], [P.kettle.x + 6, P.kettle.z + 5]]) { add(merge([[tr(new THREE.CylinderGeometry(1.9, 2.1, 0.35, 12), 0, 0.15), 0x8a877c], [tr(new THREE.CylinderGeometry(1.6, 1.6, 0.37, 12), 0, 0.18), 0x5fc8c8]]), lambert(0xffffff, vc), x, hD(x, z), z); cpush({ x, z, r: 2 }); }
  // Northgate: a palisade across the road into the pass, with a fire for the gate guards
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, x = P.northgate.x + Math.cos(a) * 13, z = P.northgate.z + Math.sin(a) * 13; if (pathDistD(x, z) < 4) continue; stakes.add(x, hD(x, z) - 0.2, z, R() * 6, 1.1, 1.1 + R() * 0.3); cpush({ x, z, r: 0.5 }); }
  campfire(P.northgate.x - 4, P.northgate.z + 3, true); crate(P.northgate.x + 5, P.northgate.z + 4); crate(P.northgate.x + 6, P.northgate.z + 2.6, 0.8);
  // Murkholm, Reedwatch, the drowned abbey
  campfire(P.murkholm.x, P.murkholm.z, true); crate(P.murkholm.x + 7, P.murkholm.z - 3); crate(P.murkholm.x - 6, P.murkholm.z + 6, 0.8); crate(P.murkholm.x - 7, P.murkholm.z + 4.8, 0.7);
  tentAt(-116, -415, 0.4, 0x4a5a3a); tentAt(-106, -424, -2.4, 0x5a4a32); campfire(-112, -420, true); crate(-118, -425, 0.8);
  tentAt(113, -466, 0.9, 0x5a5a6a); campfire(118, -470, true);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, x = P.abbey.x + 8 + Math.cos(a) * 9, z = P.abbey.z - 10 + Math.sin(a) * 6; if (pathDistD(x, z) < 3) continue; rocks.add(x, hD(x, z) - 0.2, z, a, 0.7, 2 + (i % 3) * 1.1, 0x7a7c70); cpush({ x, z, r: 0.7 }); }
  // desert camps
  campfire(P.dunehold.x, P.dunehold.z, true); crate(P.dunehold.x + 6, P.dunehold.z - 4); crate(P.dunehold.x - 6, P.dunehold.z + 5, 0.8); crate(P.dunehold.x - 7, P.dunehold.z + 3.8, 0.7);
  { // Dec 24: the Sunken Temple's pyramid, five sandstone steps with a golden cap and a beam of sunlight, seen from far off
    const [tx, tz] = W(P.temple.x, P.temple.z), ty = hD(P.temple.x, P.temple.z) - 0.6, parts = [];
    for (let k = 0; k < 5; k++) { const w = 44 - k * 8; parts.push([tr(new THREE.BoxGeometry(w, 6, w), 0, 3 + k * 6), k % 2 ? 0xd8c09a : 0xc8ac80]); parts.push([tr(new THREE.BoxGeometry(w + 0.6, 0.5, w + 0.6), 0, 6 + k * 6), 0xb89a6a]); }
    for (let k = 0; k < 10; k++) parts.push([tr(new THREE.BoxGeometry(6, 0.6, 2.4), 0, 0.3 + k * 3, -22 + k * 1.6), 0xb8986a]); // a stair up the north face
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push([tr(new THREE.BoxGeometry(2.4, 8, 2.4), sx * 21, 4, sz * 21), 0xa88a5a], [tr(new THREE.SphereGeometry(1.3, 8, 6), sx * 21, 8.8, sz * 21), 0xffd060]);
    parts.push([tr(new THREE.ConeGeometry(5, 8, 4), 0, 34, 0, 0, Math.PI / 4), 0xffd870], [tr(new THREE.TorusGeometry(2.4, 0.4, 8, 24), 0, 40, 0), 0xffe27a]);
    const pm = new THREE.Mesh(merge(parts), mat); pm.position.set(tx, ty, tz); pm.castShadow = true; pm.receiveShadow = true; stat.add(pm);
    // its beam of sunlight is drawn by main.js (templeBeam), so it can be seen from far across the desert
    colliders.push({ x: tx, z: tz, r: 23 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) colliders.push({ x: tx + sx * 16, z: tz + sz * 16, r: 8 });
    occl.push({ x: tx, z: tz, r: 22, y0: ty, y1: ty + 32 });
  }
  campfire(P.palmwell.x, P.palmwell.z, true); crate(6, 358); crate(-5, 367, 0.8);
  tentAt(115, 380, 0.6, 0xb8784a); tentAt(125, 389, -2.2, 0xc89a62); campfire(120, 384, true); crate(126, 379, 0.9); crate(127, 380.3, 0.7);
  tentAt(-104, 388, 0.4, 0x8a5a3a); tentAt(-95, 396, -2.6, 0xa86a42); campfire(-100, 392, true); crate(-106, 397, 0.8);
  tentAt(-52, 425, 0.8, 0xd8c8a0); campfire(-48, 428, true); crate(-44, 425, 0.8);
  for (const sh of SHRINES.slice(1)) { const up = inCity(...W(sh.x, sh.z)) ? 0.6 : sh.name === 'Sunspan' ? 30 : hD(sh.x, sh.z); add(shrineG, lambert(0xffffff, vc), sh.x, up - 0.1, sh.z - 2 / S(sh.x, sh.z)); add(new THREE.OctahedronGeometry(0.35, 0), basic(0xffd36a), sh.x + 0.9, up + 3.25, sh.z - 2 / S(sh.x, sh.z)); cpush({ x: sh.x, z: sh.z - 2, r: 0.6, keep: true }); }
  // tower
  const tx = P.tower.x, tz = P.tower.z, ty = hD(tx, tz) - 1;
  const towerG = merge([[tr(new THREE.CylinderGeometry(4, 4.8, 11, 12), 0, 5.5), 0x8d897d], [tr(new THREE.CylinderGeometry(4.3, 4.3, 0.6, 12), 0, 7.5), 0x77736a],
    [tr(new THREE.BoxGeometry(1.4, 1.8, 0.8), 0, 11.6, 3.9), 0x8d897d], [tr(new THREE.BoxGeometry(1.4, 2.6, 0.8), 3.3, 12, 2.1, 0, 1.0), 0x8d897d], [tr(new THREE.BoxGeometry(1.4, 1.2, 0.8), -3.4, 11.4, 2.0, 0, -1.0), 0x8d897d], [tr(new THREE.BoxGeometry(1.4, 2.2, 0.8), -2.6, 11.8, -3.0, 0, 0.7), 0x8d897d],
    [tr(new THREE.BoxGeometry(1.6, 2.6, 0.3), 0, 1.3, 4.75), 0x2a2520], [tr(new THREE.BoxGeometry(0.5, 1.0, 0.3), 2.2, 6, 4.1, 0, 0.5), 0x2a2520]]);
  add(towerG, lambert(0xffffff, vc), tx, ty, tz); cpush({ x: tx, z: tz, r: 4.9 }); opush({ x: tx, z: tz, r: 4.9, y0: ty - 2, y1: ty + 16 });
  for (let i = 0; i < 9; i++) { const a = R() * 6.283, rr = 6 + R() * 3, x = tx + Math.cos(a) * rr, z = tz + Math.sin(a) * rr, s = 0.4 + R() * 0.7; rocks.add(x, hD(x, z), z, R() * 6, s, s * 0.7, 0x8d897d); }
  // beacon brazier
  const bz = BEACON, by = hD(bz.x, bz.z);
  const brazG = merge([[tr(new THREE.CylinderGeometry(0.9, 1.2, 0.5, 8), 0, 0.25), 0x77736a], [tr(new THREE.CylinderGeometry(0.25, 0.35, 1.4, 6), 0, 1.2), 0x3a3530], [tr(new THREE.CylinderGeometry(1.1, 0.5, 0.6, 8), 0, 2.1), 0x4a4038]]);
  add(brazG, lambert(0xffffff, vc), bz.x, by, bz.z); cpush({ x: bz.x, z: bz.z, r: 1.1 });
  const beaconFire = new THREE.Group(); beaconFire.position.set(BEACON_W.x, by + 2.4, BEACON_W.z); stat.add(beaconFire);
  beaconFire.add(blaze([[0, -1.1, 0, 2.7, 4.2, WARM, 6, 1.2]]));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 1.0, 40, 10, 1, true), basic(0xffc85a, { transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 20; beaconFire.add(beam);
  beaconFire.visible = false;
  // lamp posts along roads
  const postG = merge([[tr(new THREE.CylinderGeometry(0.08, 0.1, 2.8, 5), 0, 1.4), 0x3a2e24], [tr(new THREE.BoxGeometry(0.7, 0.08, 0.08), 0.3, 2.75), 0x3a2e24]]);
  const posts = new Inst(scene, postG, mat, 64), glows = new Inst(scene, new THREE.OctahedronGeometry(0.22, 0), basic(0xffd36a), 64);
  const lampSpots = townLamps.slice();
  for (const p of PATHS_D) {
    let carry = 6;
    for (let i = 0; i < p.length - 1; i++) {
      const [ax, az] = p[i], [bx, bz2] = p[i + 1], L = Math.hypot(bx - ax, bz2 - az), nx = (bz2 - az) / L, nz = -(bx - ax) / L;
      for (let d = carry; d < L; d += 16) { const px = ax + (bx - ax) * d / L, pz = az + (bz2 - az) * d / L, kk = 2.6 / S(px, pz), x = px + nx * kk, z = pz + nz * kk; if (dist(x, z, P.village) < 12 || hD(x, z) < 0.3) continue; lampSpots.push([x, z, Math.atan2(-nx, -nz)]); }
      carry = 16 - ((L - carry) % 16);
    }
  }
  for (const [x, z, ry] of lampSpots) { const y = hD(x, z); posts.add(x, y, z, ry + Math.PI / 2, 1); const c = Math.cos(ry + Math.PI / 2), s = Math.sin(ry + Math.PI / 2); glows.add(x + c * 0.55, y + 2.45, z - s * 0.55, 0, 1); cpush({ x, z, r: 0.25 }); }
  // farm fence and scarecrow
  const fpost = new Inst(scene, merge([[tr(new THREE.BoxGeometry(0.16, 1.1, 0.16), 0, 0.55), 0x7a5a3a]]), mat), rail = new Inst(scene, merge([[tr(new THREE.BoxGeometry(2.5, 0.1, 0.08), 0, 0.75), 0x8a6a45], [tr(new THREE.BoxGeometry(2.5, 0.1, 0.08), 0, 0.4), 0x8a6a45]]), mat);
  const fenceLine = (x0, z0, x1, z1, gapAt) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L * S((x0 + x1) / 2, (z0 + z1) / 2) / 2.5); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; fpost.add(x, hD(x, z), z, 0, 1); if (i < n && !(gapAt && Math.abs(i - gapAt) < 1.5)) { const mx = x + (x1 - x0) / n / 2, mz = z + (z1 - z0) / n / 2; rail.add(mx, hD(mx, mz), mz, -Math.atan2(z1 - z0, x1 - x0), 1, 1); } } };
  fenceLine(40, 57.4, 52, 57.4, 6); fenceLine(40, 64.6, 52, 64.6); fenceLine(52, 57.4, 52, 64.6, 3);
  const scareG = merge([[tr(new THREE.BoxGeometry(0.12, 2.4, 0.12), 0, 1.2), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.8, 0.1, 0.1), 0, 1.8), 0x6b4a2b], [tr(new THREE.BoxGeometry(0.6, 0.8, 0.3), 0, 1.6), 0x8a5a3a], [tr(new THREE.SphereGeometry(0.25, 6, 5), 0, 2.3), 0xd9b56a], [tr(new THREE.ConeGeometry(0.5, 0.4, 7), 0, 2.6), 0x5a4a2a]]);
  add(scareG, lambert(0xffffff, vc), 48, hD(48, 61), 61, 0.8);
  // signpost at crossroads
  const signG = merge([[tr(new THREE.BoxGeometry(0.15, 2.4, 0.15), 0, 1.2), 0x6b4a2b], [tr(new THREE.BoxGeometry(1.3, 0.3, 0.06), 0.55, 2.0, 0, 0, 0, 0.05), 0xb58a55], [tr(new THREE.BoxGeometry(1.3, 0.3, 0.06), -0.5, 1.6, 0, 0, 1.2, -0.05), 0xb58a55], [tr(new THREE.BoxGeometry(1.3, 0.3, 0.06), 0.3, 1.2, 0, 0, -0.8, 0), 0xb58a55]]);
  add(signG, lambert(0xffffff, vc), 3.5, hD(3.5, 3), 3);

  // lantern pickups
  const lanternG = merge([[tr(new THREE.BoxGeometry(0.34, 0.08, 0.34), 0, 0.02), 0x3a2e24], [tr(new THREE.BoxGeometry(0.3, 0.44, 0.3), 0, 0.28), 0xffd36a], [tr(new THREE.ConeGeometry(0.26, 0.2, 4), 0, 0.6, 0, 0, Math.PI / 4), 0x3a2e24], [tr(new THREE.TorusGeometry(0.09, 0.025, 4, 8), 0, 0.76), 0x3a2e24]]);
  const lanterns = LANTERNS_W.map(([x, z], i) => { const g = new THREE.Group(); const m = new THREE.Mesh(lanternG, basic(0xffffff, vc)); g.add(m); const halo = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), basic(0xffd36a, { transparent: true, opacity: 0.22, depthWrite: false })); halo.position.y = 0.3; g.add(halo); g.position.set(x, hAt(x, z) + 0.15, z); scene.add(g); return { i, x, z, g }; });

  // grass tufts across the meadows, swaying with the trees
  const grass = new THREE.Group(); scene.add(grass);
  const tufts = new Inst(grass, grassGeo(), grassMat(), 32, false, 64), GR = rng(4242), gc = new THREE.Color(), cgrid = new Map();
  for (const c of colliders) for (let gx = Math.floor((c.x - c.r - 0.3) / 6); gx <= Math.floor((c.x + c.r + 0.3) / 6); gx++) for (let gz = Math.floor((c.z - c.r - 0.3) / 6); gz <= Math.floor((c.z + c.r + 0.3) / 6); gz++) { const k = gx + ',' + gz; if (!cgrid.has(k)) cgrid.set(k, []); cgrid.get(k).push(c); }
  for (let i = 0; i < 700000 && tufts.list.length < 100000; i++) {
    const x = (GR() * 2 - 1) * 172, z = (GR() * 2 - 1) * 172; if (GR() >= (S(x, z) / K) ** 2) continue; const h = hD(x, z), [wx, wz] = W(x, z);
    if (h < 0.55 || h > 26 || inOutpostD(x, z, 1) || dist(x, z, P.quarry) < 24 || dist(x, z, P.fen) < 22 || dist(x, z, P.den) < 16 || (region(x, z) === 'ridge' && GR() < 0.6) || pathDistD(x, z) < 2.4 || inFarm(x, z) || dist(x, z, P.village) < 9 || dist(x, z, P.hollow) < 17 || dist(x, z, P.mire) < 12 || dist(x, z, P.camp) < 4) continue;
    const slope = Math.abs(hD(x + 1, z) - hD(x - 1, z)) + Math.abs(hD(x, z + 1) - hD(x, z - 1)); if (slope > 1.3) continue;
    let near = false; for (const c of cgrid.get(Math.floor(wx / 6) + ',' + Math.floor(wz / 6)) || []) if (Math.abs(c.x - wx) < c.r + 0.3 && Math.abs(c.z - wz) < c.r + 0.3) { near = true; break; } if (near) continue;
    groundColorD(x, z, gc); gc.multiplyScalar(1.05 + GR() * 0.35); gc.offsetHSL((GR() - 0.5) * 0.03, 0.05, 0);
    tufts.add(x, h - 0.04, z, GR() * 6.28, 0.9 + GR() * 0.7, 0.8 + GR() * 0.6, gc.getHex());
  }
    for (let i = 0; i < 60000 && tufts.list.length < 30000; i++) { // grass in Blackmire
    const x = (GR() * 2 - 1) * 172, z = SZ + (GR() * 2 - 1) * 172, h = hD(x, z);
    if (z > -228 || h < 0.5 || h > 16 || inOutpostD(x, z, 1) || pathDistD(x, z) < 2.4) continue;
    let near = false; for (const c of cgrid.get(Math.floor(x / 6) + ',' + Math.floor(z / 6)) || []) if (Math.abs(c.x - x) < c.r + 0.3 && Math.abs(c.z - z) < c.r + 0.3) { near = true; break; } if (near) continue;
    groundColorD(x, z, gc); gc.multiplyScalar(1.1 + GR() * 0.35); tufts.add(x, h - 0.04, z, GR() * 6.28, 1 + GR() * 0.8, 1 + GR() * 0.8, gc.getHex());
  }
  // the new look: same places, same sizes, same collisions; only what is drawn changes
  FARM.clear([birches, birchTrunks, oaks, oakTrunks, pines, pineTrunks, caps, stems, rocks, bushes, deads, thorns], [tufts, flowers], crops); // trees and stones make room
  dressNature({ birches, birchTrunks, oaks, oakTrunks, pines, pineTrunks, caps, stems, rocks, bushes, deads, reeds, thorns, flowers, crops, tufts, crystals, cacti, barrels, palms, palmTrunks },
    { hAt, groundColor, collide, bare: (x, z) => x > CAVE_X0 || inTubeCorridor(x, z) || CITY.bare(x, z) || SUN.bare(x, z), dry: SUN.dry, region: (x, z) => region(...U(...edge().at(x, z))), sunDir: SUNW, time: treeTime, grass, terrain: terrainMat });
  dressProps(stat, { well: wellG, shrine: shrineG, forge: forgeG, logs: logsG, tower: towerG, brazier: brazG, scarecrow: scareG, sign: signG, fire: fireG, fire2: fire2G, cart: W(FROST.cart[0], FROST.cart[1]), spring: [W(P.kettle.x - 5, P.kettle.z - 6), W(P.kettle.x + 6, P.kettle.z + 5)], pyramid: W(P.temple.x, P.temple.z) },
    { posts, glows, stakes, fpost, rail, crates }, tents.map(([x, z, ry, c]) => [...W(x, z), ry, c]), addLod);
  FARM.dress({ crops, fpost, rail, cells, scene: stat });
  stat.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.castShadow) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius * o.scale.x > 1.2) shadeFar(o); } }); // wells, stalls, towers: their shadows are seen from afar too
  { // Dec 30: nothing tall stands right before a dungeon's door. They are shrunk away, not left out, so every other plant keeps its place
    const gone = new Set(); for (const inst of [birches, birchTrunks, oaks, oakTrunks, pines, pineTrunks, caps, stems, deads, cacti, barrels, palms, palmTrunks]) for (const it of inst.list) if (beforeDoor(it[0], it[2])) { it[4] = it[5] = 1e-3; gone.add(it[0].toFixed(2) + ',' + it[2].toFixed(2)); }
    const kept = q => !gone.has(q.x.toFixed(2) + ',' + q.z.toFixed(2)); for (const L of [colliders, occl]) for (let i = L.length - 1; i >= 0; i--) if (!kept(L[i])) L.splice(i, 1);
  }
  for (const inst of [birches, birchTrunks, oaks, oakTrunks, pines, pineTrunks, caps, stems, rocks, bushes, deads, reeds, thorns, flowers, crops, posts, glows, fpost, rail, tufts, crates, stakes, crystals, cacti, barrels, palms, palmTrunks]) inst.build();

  // what the maps draw
  const pick = inst => inst.list.map(([x, , z, ry, s]) => [x, z, s, ry]);
  const feat = { cacti: pick(cacti).concat(pick(barrels)), palms: pick(palms), oaks: pick(oaks).concat(pick(birches)), pines: pick(pines), caps: caps.list.map(([x, , z, , s, , c]) => [x, z, s, c]), rocks: pick(rocks), bushes: pick(bushes), deads: pick(deads), reeds: pick(reeds), thorns: pick(thorns),
    houses: houses.map(([x, z, ry, rc, s = 1]) => [x, z, ry, rc, s]), fences: [].map(([a, b, c, d]) => [...W(a, b), ...W(c, d)]), lamps: lampSpots.map(([x, z]) => W(x, z)), tents: tents.map(([x, z, ry, c]) => [...W(x, z), ry, c]), crates: pick(crates), stakes: pick(stakes), stones: [W(P.stones.x, P.stones.z)], shrines: SHRINES_W.map(s => [s.x, s.z - 2]), fires: fires.map(([f]) => [f.position.x, f.position.z]) };

  WARPING = false;
  for (const l of lampSpots) { const [x, z] = W(l[0], l[1]); l[0] = x; l[1] = z; }
  { // Dec 25: a soft warm glow around every lamp and fire, two draw calls for the whole world
    const halo = (pts, size, op) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const o = new THREE.Points(g, new THREE.PointsMaterial({ size, map: glowTex(), color: 0xffc070, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: true }));
      o.frustumCulled = false; o.renderOrder = 4; scene.add(o); return o; };
    const lp = []; for (const e of glows.list) lp.push(e[0], e[1], e[2]); lp.push(shrineLamp.position.x, shrineLamp.position.y, shrineLamp.position.z);
    const fp = []; for (const [f] of fires) fp.push(f.position.x, f.position.y + 0.2, f.position.z);
    GLOW.at = []; for (let i = 0; i < lp.length; i += 3) GLOW.at.push([lp[i], lp[i + 1], lp[i + 2]]); for (let i = 0; i < fp.length; i += 3) GLOW.at.push([fp[i], fp[i + 1], fp[i + 2], 1.3]);
    GLOW.lamp = halo(lp, 3.0, 0.7).material; GLOW.fire = halo(fp, 5.6, 0.75).material;
    // Dec 25: a pool of warm light on the ground under every lamp and round every fire, one draw call
    const spots = []; for (let i = 0; i < lp.length; i += 3) spots.push([lp[i], lp[i + 2], 5.5]); for (let i = 0; i < fp.length; i += 3) spots.push([fp[i], fp[i + 2], 9]);
    const pm = new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xffb060, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), pm, Math.max(1, spots.length)), M4 = new THREE.Matrix4();
    spots.forEach(([x, z, r], i) => { M4.makeScale(r, 1, r); M4.setPosition(x, hAt(x, z) + 0.07, z); pool.setMatrixAt(i, M4); }); pool.count = spots.length;
    pool.frustumCulled = false; pool.renderOrder = 3; scene.add(pool); GLOW.pool = pm;
  }
  return { terrain, water, beaconFire, fire, fire2, fires, shrineLamp, lanterns, lampSpots, grass, feat };
}


// ---------- graphics helpers ----------
function detailTex() { // red: soft speckled grain; green: grass blades; blue: sand ripples; alpha: sparkle points (Dec 25)
  const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), im = g.createImageData(S, S), r = rng(91);
  const base = new Float32Array(S * S); for (let i = 0; i < S * S; i++) base[i] = r();
  const at = (x, y) => base[((y + S) % S) * S + ((x + S) % S)];
  const blades = new Float32Array(S * S).fill(0.5); // short strokes leaning every way, lighter tips
  for (let n = 0; n < 2600; n++) { let x = r() * S, y = r() * S; const a = r() * 6.283, len = 4 + r() * 7, lt = r() < 0.5 ? 1 : 0; for (let t = 0; t < len; t++) { const i = ((Math.floor(y) + S) % S) * S + ((Math.floor(x) + S) % S); blades[i] = lt ? Math.min(1, 0.6 + t / len * 0.5) : Math.max(0, 0.45 - t / len * 0.35); x += Math.cos(a) * 0.8; y += Math.sin(a) * 0.8; } }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const b = (at(x, y) * 4 + at(x + 1, y) + at(x - 1, y) + at(x, y + 1) + at(x, y - 1)) / 8;
    const v = 0.80 + 0.2 * (0.55 * b + 0.45 * (0.5 + 0.5 * Math.sin(x * 0.19 + Math.sin(y * 0.13) * 2.2) * Math.cos(y * 0.17)));
    const rip = 0.5 + 0.5 * Math.sin((x + Math.sin(y * 0.09) * 9 + b * 6) * 0.42);
    const k = (y * S + x) * 4; im.data[k] = v * 255; im.data[k + 1] = blades[y * S + x] * 255; im.data[k + 2] = rip * 255; im.data[k + 3] = at(x * 7, y * 3) > 0.993 ? 255 : 0;
  }
  // a data texture, not a canvas: a canvas would wipe the colour of every pixel whose sparkle (alpha) is zero
  const t = new THREE.DataTexture(new Uint8Array(im.data.buffer.slice(0)), S, S, THREE.RGBAFormat, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
let glowT = null;
function glowTex() { if (glowT) return glowT; const S = 64, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.2, 'rgba(255,240,210,0.55)'); gr.addColorStop(0.55, 'rgba(255,200,140,0.14)'); gr.addColorStop(1, 'rgba(255,180,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
  glowT = new THREE.CanvasTexture(cv); glowT.colorSpace = THREE.SRGBColorSpace; return glowT; }
export const waterTime = { value: 0 };
function makeWater(sx, sz) {
  // depth map: 0 on land, up to 1 at 4 m deep
  const WN = N2, WNZ = Math.round((ZE - ZN) / CS) + 1, d = new Uint8Array(WN * WNZ);
  for (let j = 0; j < WNZ; j++) for (let i = 0; i < WN; i++) d[j * WN + i] = Math.max(0, Math.min(255, Math.round((0.5 - hAt(i * CS - EXT, j * CS + ZN)) / 4 * 255)));
  const tex = new THREE.DataTexture(d, WN, WNZ, THREE.RedFormat, THREE.UnsignedByteType); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const wg = new THREE.PlaneGeometry(sx, sz, 1, 1); wg.rotateX(-Math.PI / 2);
  const m = new THREE.MeshPhongMaterial({ color: 0x3f8fa6, specular: 0xdff4ff, shininess: 120, transparent: true, opacity: 0.85, depthWrite: false });
  m.onBeforeCompile = sh => {
    sh.uniforms.uDepth = { value: tex }; sh.uniforms.uTone = EVE.tone; sh.uniforms.uTime = waterTime;
    sh.vertexShader = 'varying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vWp = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = 'uniform sampler2D uDepth; uniform vec3 uTone; uniform float uTime; varying vec3 vWp;\n' + sh.fragmentShader
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `
        vec2 duv = vec2(((vWp.x + ${EXT.toFixed(1)}) / ${CS.toFixed(1)} + 0.5) / ${WN.toFixed(1)}, ((vWp.z - (${ZN.toFixed(1)})) / ${CS.toFixed(1)} + 0.5) / ${WNZ.toFixed(1)});
        float wd = texture2D(uDepth, duv).r * 4.0 - 0.48; if (wd < -0.465) discard;
        float rip = sin(vWp.x * 0.9 + uTime * 1.6) * sin(vWp.z * 0.7 - uTime * 1.2);
        vec3 shallow = vec3(0.30, 0.66, 0.62), deepc = vec3(0.09, 0.27, 0.40);
        vec3 wc = mix(shallow, deepc, smoothstep(0.0, 2.6, wd));
        float mk = max(1.0 - smoothstep(24.0, 45.0, length(vWp.xz - vec2(${W(-80, 2)[0].toFixed(1)}, ${W(-80, 2)[1].toFixed(1)}))), 1.0 - smoothstep(42.0, 73.0, length(vWp.xz - vec2(${W(-142, 4)[0].toFixed(1)}, ${W(-142, 4)[1].toFixed(1)}))));
        wc = mix(wc, vec3(0.25, 0.33, 0.2), mk * 0.6);
        float bog = smoothstep(-200.0, -232.0, vWp.z); mk = max(mk, bog * 0.85);
        wc = mix(wc, mix(vec3(0.2, 0.27, 0.16), vec3(0.11, 0.15, 0.1), smoothstep(0.0, 2.4, wd)), bog * 0.8);
        float foam = smoothstep(0.2, 0.0, wd) * (0.5 + 0.5 * sin(wd * 30.0 - uTime * 2.4 + rip)) * (1.0 - mk * 0.7);
        wc = mix(wc, vec3(0.93, 0.97, 0.98), clamp(foam, 0.0, 1.0) * 0.6);
        // Dec 25: the water mirrors the sky when you look across it, and the sun glints on the ripples
        { vec3 vd = normalize(cameraPosition - vWp); float fr = pow(1.0 - clamp(vd.y, 0.0, 1.0), 3.0);
          wc = mix(wc, vec3(0.74, 0.86, 0.96), fr * 0.55 * (1.0 - mk * 0.8)); }
        vec4 diffuseColor = vec4(wc, mix(0.55, 0.9, smoothstep(0.0, 1.4, wd)) + foam * 0.2);`)
      .replace('vec3 totalEmissiveRadiance = emissive;', `vec3 totalEmissiveRadiance = emissive;
        { float g1 = sin(vWp.x * 2.3 + uTime * 2.7) * sin(vWp.z * 2.1 - uTime * 2.2) * sin((vWp.x + vWp.z) * 1.3 + uTime * 1.7);
          totalEmissiveRadiance += vec3(1.0, 0.95, 0.8) * pow(max(g1, 0.0), 18.0) * 0.9 * (1.0 - mk) * uTone; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec2 q = vWp.xz; float t = uTime;
          vec2 w = vec2(cos(q.x * 0.55 + t * 1.3) + 0.6 * cos(q.x * 1.7 + q.y * 0.8 + t * 2.1), sin(q.y * 0.6 - t * 1.1) + 0.6 * sin(q.y * 1.5 - q.x * 0.9 - t * 1.9));
          normal = normalize(normal + (viewMatrix * vec4(w.x * 0.09, 0.0, w.y * 0.09, 0.0)).xyz); }`);
  };
  const water = new THREE.Mesh(wg, m); water.renderOrder = 2; water.receiveShadow = false; return water;
}
function grassGeo() { // seven short thin blades, darker at the root
  const pos = [], col = [];
  for (let b = 0; b < 7; b++) {
    const a = b / 7 * 6.283 + 0.4, r = 0.06 + (b % 3) * 0.07, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.26 + (b * 37 % 5) * 0.04, w = 0.035, lean = 0.12;
    const px = Math.cos(a + 1.57) * w, pz = Math.sin(a + 1.57) * w, tx = x + Math.cos(a) * lean, tz = z + Math.sin(a) * lean;
    pos.push(x - px, 0, z - pz, x + px, 0, z + pz, tx, h, tz); col.push(0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 1.15, 1.15, 1.1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length / 3).fill([0, 1, 0]).flat(), 3)); return g;
}
function grassMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = sh => { sh.uniforms.uTime = treeTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    { vec3 ip = vec3(instanceMatrix[3]); float ph = ip.x * 0.41 + ip.z * 0.29; float k = transformed.y * transformed.y * 0.9;
      transformed.x += (sin(uTime * 1.9 + ph) + 0.4 * sin(uTime * 3.7 + ph * 1.9)) * 0.09 * k; transformed.z += cos(uTime * 1.6 + ph * 1.3) * 0.07 * k; }
    #endif`); };
  return m;
}

// Resolve a moving circle against scenery. Returns adjusted [x,z].
let cgN = -1; export const newGrid = () => { cgN = -1; }; /* after things that block were exchanged for others */ const CG = 8, cg = new Map();
function cgBuild() { cg.clear(); for (const c of colliders) for (let gx = Math.floor((c.x - c.r - 2) / CG); gx <= Math.floor((c.x + c.r + 2) / CG); gx++) for (let gz = Math.floor((c.z - c.r - 2) / CG); gz <= Math.floor((c.z + c.r + 2) / CG); gz++) { const k = gx * 4096 + gz; let a = cg.get(k); if (!a) cg.set(k, a = []); a.push(c); } cgN = colliders.length; }
const og = new Map(); let ogN = -1;
// camera occluders near a point (grid of 16 m cells)
export function occlAround(x, z, r, out) {
  if (ogN !== occl.length) { og.clear(); for (const o of occl) for (let gx = Math.floor((o.x - o.r) / 16); gx <= Math.floor((o.x + o.r) / 16); gx++) for (let gz = Math.floor((o.z - o.r) / 16); gz <= Math.floor((o.z + o.r) / 16); gz++) { const k = gx * 4096 + gz; let a = og.get(k); if (!a) og.set(k, a = []); a.push(o); } ogN = occl.length; }
  out.length = 0; const seen = out.seen || (out.seen = new Set()); seen.clear();
  for (let gx = Math.floor((x - r) / 16); gx <= Math.floor((x + r) / 16); gx++) for (let gz = Math.floor((z - r) / 16); gz <= Math.floor((z + r) / 16); gz++) { const a = og.get(gx * 4096 + gz); if (a) for (const o of a) if (!seen.has(o)) { seen.add(o); out.push(o); } }
  return out;
}
export function collide(x, z, r) {
  if (CITY.near(x, z, r)) return CITY.walk(x, z, r);
  return SUN.near(x, z, r) ? SUN.walk(x, z, r, collideLand) : collideLand(x, z, r);
}
function collideLand(x, z, r) {
  if (cgN !== colliders.length) cgBuild();
  const cl = cg.get(Math.floor(x / CG) * 4096 + Math.floor(z / CG)) || [];
  for (const c of cl) {
    const dx = x - c.x, dz = z - c.z, rr = r + c.r, d2 = dx * dx + dz * dz;
    if (d2 < rr * rr && d2 > 1e-6) { const d = Math.sqrt(d2), k = (rr - d) / d; x += dx * k; z += dz * k; }
  }
  if (x > CAVE_X0) return caveCollide(x, z, r);
  // edges and the pass are worked out at design size, then put back into the stretched world
  if (z > ZA - 2) {
    let [a, b] = U(x, z); const a0 = a, b0 = b;
    if (b > DPASS_N) { // the Sunward Pass and the desert beyond it
      if (b < DPASS_S) { const px = dpassX(b), PW = 6.5; if (Math.abs(a - px) > PW) { if (b < DPASS_N + 4) b = DPASS_N; else if (b > DPASS_S - 4) b = DPASS_S; else a = Math.max(px - PW, Math.min(px + PW, a)); } }
      else { a = Math.max(-DXI, Math.min(DXI, a)); b = Math.min(DZI1, b); }
    } else { a = Math.max(-BOUND, Math.min(BOUND, a)); b = Math.min(BOUND, b); }
    if (b < PASS_N && b > PASS_S) { const px = passX(b), PW = 6.5; if (Math.abs(a - px) > PW) { if (b > PASS_N - 4) b = PASS_N; else if (b < PASS_S + 4) b = PASS_S; else a = Math.max(px - PW, Math.min(px + PW, a)); } }
    if (a !== a0 || b !== b0) [x, z] = W(a, b);
    return [x, z];
  }
  x = Math.max(-BOUND, Math.min(BOUND, x)); z = Math.max(ZMIN, z);
  // the mountain wall between the snow and Blackmire: only the pass goes through
  if (z < PASS_N && z > PASS_S) {
    const px = passX(z), W = 6.5;
    if (Math.abs(x - px) > W) { if (z > PASS_N - 4) z = PASS_N; else if (z < PASS_S + 4) z = PASS_S; else x = Math.max(px - W, Math.min(px + W, x)); }
  }
  return [x, z];
}
export const deep = (x, z) => hAt(x, z) < -0.85;

// Dec 30: the zones meet in winding edges (borders.js); roads, water, steep ground, the two capitals and the farm keep their colours
let edges = null;
function edge() { return edges || (edges = borders({ own: (x, z, c) => { const [a, b] = U(x, z); return groundColorD(a, b, c); }, road: pathDist, ground: hAt, keep: () => [[SUN.x, SUN.z, 150], [CITY.x, CITY.z, 70], [FARM.x, FARM.z, 70]] })); }
