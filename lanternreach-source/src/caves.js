import { CLEAR, GATE_BLOCKS, ringSpots } from './gates.js';
import { STORY_CAVE, STORY_PAL, STORY_MOUTH } from './story.js'; /* story */
// Dec 22: the heart of Rustbottom Quarry. Six towering rock spires stand on the quarry floor, and two tunnel mouths lead
// down into the rat kobolds' caves: the Gnawtooth Warren and the Gilded Burrow, where the Rat King keeps his court.
// The caves are real places laid out far beyond the edge of the land (x past CAVE_X0), so walking into a tunnel mouth
// carries you down to them. Each cave is a set of chambers joined by winding tunnels, with loops so there is more than
// one way through, stone columns holding up the roof, torches, and the kobolds' junk. Everything here is original.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { W } from './warp.js';
import { ROOMS, roomBlocks, roomSize } from './rooms.js';
import { caveTops, dressFace, dressQuarry, dressTube, makeCavern } from './cavern.js'; // Dec 30: how the caves look

export const CAVE_X0 = 2000;
export const TUBE_HW = 6, TUBE_H = 8; // the walk-in tunnels: half width and roof height (Dec 23: roomier, so the camera can turn freely)
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i, j) => { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1), su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; };
const fb = (x, z) => vn(x, z) * 0.6 + vn(x * 2.3 + 7, z * 2.3 + 3) * 0.3 + vn(x * 5.1, z * 5.1 + 11) * 0.1;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// chambers: [x, z, radius, extra roof height, columns, name]; tunnels: [from, to, width, bend]
const DEFS = [
  { id: 'warren', name: 'Gnawtooth Warren', ox: 3000, oz: 0, entry: 0, exit: 7, glow: 0x6aff8a,
    nodes: [[0, 0, 12, 2, 0, 'Warren Mouth'], [4, 46, 18, 6, 3, 'Gnawing Hall'], [-58, 88, 20, 6, 2, 'Cheese Larder'], [54, 92, 22, 7, 3, 'Dig Face'], [0, 145, 28, 9, 6, 'Squeakers\u2019 Den'], [-72, 172, 16, 4, 0, 'The Midden'], [64, 192, 18, 6, 2, 'Whiskers\u2019 Nook'], [0, -24, 7, 0, 0]],
    edges: [[7, 0, 13, 0], [0, 1, 14, 0.1], [1, 2, 13, -0.15], [1, 3, 13, 0.15], [2, 4, 12, 0.2], [3, 4, 12, -0.2], [4, 5, 11, 0.1], [4, 6, 11, -0.15], [2, 5, 9, 0.25]] },
  { id: 'burrow', name: 'The Gilded Burrow', ox: 3000, oz: 600, entry: 0, exit: 8, glow: 0xffc84a,
    nodes: [[0, 0, 12, 2, 0, 'Burrow Mouth'], [0, 44, 17, 5, 2, 'Guard Hall'], [-56, 80, 18, 5, 2, 'Bone Pantry'], [52, 76, 17, 5, 2, 'Coin Gallery'], [60, 134, 19, 6, 3, 'Hoard Cellar'], [-52, 140, 21, 7, 3, 'Squeaking Shrine'], [0, 190, 22, 8, 4, 'Crown Antechamber'], [0, 252, 30, 11, 6, 'The Rat King\u2019s Hall'], [0, -24, 7, 0, 0], [-98, 178, 13, 4, 0, 'Gnash\u2019s Nest']],
    edges: [[8, 0, 13, 0], [0, 1, 14, 0], [1, 2, 13, -0.15], [1, 3, 13, 0.15], [3, 4, 12, 0.15], [2, 5, 12, -0.15], [4, 6, 12, -0.2], [5, 6, 12, 0.2], [4, 5, 9, 0.12], [6, 7, 15, 0], [5, 9, 9, -0.2]] },
  // Dec 24: two caves dug into the snow mountains, one full of frost trolls and one full of vampires
  { id: 'trollhold', name: 'Rimefang Hollow', ox: 3000, oz: 1300, entry: 0, exit: 8, glow: 0x7ad8ff, pal: 'ice',
    nodes: [[0, 0, 12, 2, 0, 'Hollow Mouth'], [6, 48, 18, 6, 3, 'Icicle Hall'], [-60, 92, 20, 7, 3, 'The Frozen Larder'], [58, 96, 20, 7, 3, 'The Steaming Pools'], [0, 152, 26, 9, 5, 'The Great Thaw'], [-78, 190, 16, 5, 2, 'Bone Drift'], [72, 200, 18, 6, 2, 'The Shaman\u2019s Grotto'], [0, 246, 28, 11, 6, 'Grimrime\u2019s Throne'], [0, -24, 7, 0, 0]],
    edges: [[8, 0, 13, 0], [0, 1, 14, 0.05], [1, 2, 13, -0.15], [1, 3, 13, 0.15], [2, 4, 12, 0.2], [3, 4, 12, -0.2], [2, 5, 11, -0.1], [3, 6, 11, 0.12], [4, 7, 15, 0], [5, 7, 10, -0.25], [6, 7, 10, 0.25]] },
  { id: 'crypt', name: 'The Duskwine Crypts', ox: 3000, oz: 1950, entry: 0, exit: 8, glow: 0xff4a6a, pal: 'crypt',
    nodes: [[0, 0, 12, 2, 0, 'Crypt Stair'], [0, 46, 17, 5, 2, 'Hall of Candles'], [-56, 84, 18, 5, 2, 'The Ossuary'], [54, 82, 18, 5, 2, 'The Frozen Cellars'], [-58, 142, 20, 7, 3, 'The Blood Chapel'], [58, 140, 19, 6, 3, 'Gallery of Masks'], [0, 198, 22, 8, 4, 'The Moonless Nave'], [0, 258, 30, 11, 6, 'The Countess\u2019s Court'], [0, -24, 7, 0, 0]],
    edges: [[8, 0, 13, 0], [0, 1, 14, 0], [1, 2, 13, -0.15], [1, 3, 13, 0.15], [2, 4, 12, -0.1], [3, 5, 12, 0.1], [4, 6, 12, 0.2], [5, 6, 12, -0.2], [4, 5, 9, 0], [6, 7, 15, 0]] },
];
// Dec 24: eight dungeons, each a run of halls to three boss rooms. Three lie under Blackmire (one reached through a whirlpool),
// five under the Sunscar Desert (one reached through a tornado, which carries you up to a hall in the clouds)
const DLAY = (fl, w) => { const f = fl ? -1 : 1; return {
  nodes: [[0, 0, 12, 2, 0, 'Entrance'], [6 * f, 48, 16, 5, 2, w[0]], [-56 * f, 88, 19, 6, 3, w[1]], [56 * f, 94, 16, 5, 2, w[2]], [0, 146, 23, 8, 4, w[3]], [-58 * f, 192, 16, 5, 2, w[4]], [0, 246, 28, 11, 6, w[5]], [0, -24, 7, 0, 0]],
  edges: [[7, 0, 13, 0], [0, 1, 14, 0.05], [1, 2, 13, -0.15 * f], [1, 3, 13, 0.15 * f], [2, 4, 12, 0.2 * f], [3, 4, 12, -0.2 * f], [4, 5, 12, -0.15 * f], [5, 6, 12, 0.2 * f], [4, 6, 13, 0]] }; };
const DUNGEONS = [
  ['drowned', 'The Drowned Depths', 2600, 0x5ad8ff, 'water', false, ['Tidewater Stair', 'The Eel Pens', 'Coral Gallery', 'The Mother\u2019s Pool', 'Wreck Hall', 'The Leviathan\u2019s Deep']],
  ['rotroot', 'The Rotroot Warrens', 3200, 0x9aff3a, 'bog', true, ['Root Gate', 'Spore Gardens', 'Witch\u2019s Larder', 'The Fungal Hall', 'Mushroom Rings', 'The Rotroot Heart']],
  ['mudwallow', 'Mudwallow Caverns', 3800, 0xc8a85a, 'mud', false, ['Mud Stair', 'The Grub Pits', 'Sludge Falls', 'The Golem Forge', 'The Wallow', 'Gloomtooth\u2019s Den']],
  ['vaults', 'The Sunken Vaults', 4400, 0xffd060, 'temple', true, ['Sun Stair', 'Hall of Kings', 'Treasury', 'The Serpent\u2019s Coil', 'Hall of Mirrors', 'The Sun-King\u2019s Tomb']],
  ['storm', 'The Eye of the Storm', 5000, 0xbfe8ff, 'sky', false, ['Landing Cloud', 'Harpy Roosts', 'Lightning Garden', 'The Thunder Ring', 'Windswept Bridge', 'The Storm Throne']],
  ['marrow', 'The Marrow Deeps', 5600, 0xe8e0c8, 'bone', true, ['Bone Stair', 'Rib Hall', 'The Ossuary Pit', 'The Gravelord\u2019s Court', 'Skull Gallery', 'The Colossus\u2019 Grave']],
  ['wurmhollow', 'Wurmhollow', 6200, 0xff8a4a, 'sand', false, ['Sand Chute', 'Egg Chambers', 'Brood Tunnels', 'The Mother\u2019s Nest', 'Shed Skins', 'The Elder\u2019s Coil']],
  ['hive', 'The Stingdeep Hive', 6800, 0xffb030, 'amber', true, ['Hive Mouth', 'Comb Halls', 'Venom Vats', 'The Guardian\u2019s Gate', 'Larva Nursery', 'The Empress\u2019s Throne']],
];
for (const [id, name, oz, glow, pal, fl, w] of DUNGEONS) DEFS.push(Object.assign({ id, name, ox: 3000, oz, entry: 0, exit: 7, glow, pal, dungeon: true, open: pal === 'sky' }, DLAY(fl, w)));
DEFS.push(STORY_CAVE);
// Dec 24: each cave's colours: rock bands, floor, roof, little stones, the face round the tunnel's foot, the ground outside, flames and their glow
const PALS = {
  earth: { strata: [0x5e4c3e, 0x6e5644, 0x4e4036, 0x7a6450, 0x584638], floorA: 0x5a4a3b, floorB: 0x76624c, roof: 0x342a22, roof2: 0x46382c, stal: [0x7a6652, 0x6a5848, 0x8a7460], face: 0x4e4036, ground: 0x9a6a48, tfloor: [0x6a5846, 0x7a6650], cfloor: 0x68563f, flame: [0xffb04a, 0xfff0a0], glow: 0xffa040, warm: 0xffa050 },
  ice: { strata: [0x7e92a4, 0x90a8bc, 0x687c90, 0xa8c0d2, 0x74889c], floorA: 0x9aacba, floorB: 0xc4d4e0, roof: 0x3e4c5a, roof2: 0x52647a, stal: [0xbfe4f8, 0x9ad0ec, 0xdaf2ff], face: 0x687c90, ground: 0xdfe8ee, tfloor: [0x8a9aa8, 0x9eaebc], cfloor: 0x9aacba, flame: [0x7ad8ff, 0xe0f8ff], glow: 0x7ad8ff, warm: 0xa8e0ff },
  crypt: { strata: [0x5a5866, 0x6a6878, 0x4a4856, 0x7a7888, 0x555366], floorA: 0x5a5864, floorB: 0x787684, roof: 0x2e2a36, roof2: 0x3e3848, stal: [0x8a8898, 0x6a6878, 0xa8b8c8], face: 0x4a4856, ground: 0xdfe8ee, tfloor: [0x6a6874, 0x7a7886], cfloor: 0x5a5864, flame: [0xff5a4a, 0xffd0a0], glow: 0xff5a4a, warm: 0xff7a6a },
};
Object.assign(PALS, {
  water: { strata: [0x3e6a7a, 0x4a7e8e, 0x345a6a, 0x5a92a0, 0x426e7e], floorA: 0x4a6a6e, floorB: 0x6a8a86, roof: 0x1e3440, roof2: 0x2a4652, stal: [0x6ac8c0, 0x4aa0a8, 0x8ae0d0], face: 0x345a6a, ground: 0x4a5a3a, tfloor: [0x4a6a6e, 0x5a7a7a], cfloor: 0x4a6a6e, flame: [0x5ad8ff, 0xd8fcff], glow: 0x5ad8ff, warm: 0x8ae8ff },
  bog: { strata: [0x4a4a32, 0x5a5a3a, 0x3e3e2a, 0x6a6a44, 0x50502e], floorA: 0x4a4430, floorB: 0x5e5a3a, roof: 0x24261a, roof2: 0x323422, stal: [0x6a7a3a, 0x5a6a2a, 0x8aa040], face: 0x3e3e2a, ground: 0x4a5a32, tfloor: [0x4a4630, 0x5a5638], cfloor: 0x4a4430, flame: [0x9aff3a, 0xeaffc0], glow: 0x9aff3a, warm: 0xb8ff6a, arch: [0x5a5a44, 0x4a4a38], drip: 0x5a8a2a, boulder: [0x5a5a44, 0x6a6a50, 0x4a4a3a] },
  mud: { strata: [0x5a4632, 0x6a523a, 0x4a3a2a, 0x7a5e42, 0x56442e], floorA: 0x584430, floorB: 0x6e5638, roof: 0x2a2016, roof2: 0x3a2c1e, stal: [0x7a5e40, 0x6a5034, 0x8a6a48], face: 0x4a3a2a, ground: 0x4a5a32, tfloor: [0x5a4632, 0x6a523a], cfloor: 0x584430, flame: [0xffb04a, 0xfff0a0], glow: 0xffa040, warm: 0xffa050, arch: [0x6a5a44, 0x5a4a38], drip: 0x4a3a22, boulder: [0x6a5a44, 0x5a4a38, 0x7a6a50] },
  temple: { strata: [0xb8925a, 0xc8a26a, 0xa8824e, 0xd8b47a, 0xb08a52], floorA: 0xb89a6a, floorB: 0xd0b07a, roof: 0x5a4428, roof2: 0x6e5434, stal: [0xd8b878, 0xc8a060, 0xffd070], face: 0xa8824e, ground: 0xd8b878, tfloor: [0xb89a6a, 0xc8a87a], cfloor: 0xb89a6a, flame: [0xffd060, 0xfff6c0], glow: 0xffc040, warm: 0xffc060, arch: [0xd8b878, 0xc8a464], drip: 0xffd060, boulder: [0xd8b878, 0xc8a464, 0xb89458] },
  sky: { strata: [0xe8f0f8, 0xf4f8fc, 0xd8e4f0, 0xffffff, 0xe0eaf4], floorA: 0xe4ecf4, floorB: 0xf8fbff, roof: 0xffffff, roof2: 0xffffff, stal: [0xbfe0ff, 0xd8ecff, 0xffffff], face: 0xd8e4f0, ground: 0xe8eef0, tfloor: [0xe4ecf4, 0xf0f4f8], cfloor: 0xe4ecf4, flame: [0x9ad8ff, 0xffffff], glow: 0x9ad8ff, warm: 0xd0ecff,
    air: { fog: 0xcfe4ff, near: 40, far: 190, hemi: 2.2, sun: 2.0 } },
  bone: { strata: [0xcabea4, 0xd8ccb2, 0xb8ac92, 0xe8dcc4, 0xc4b89c], floorA: 0xb8ac92, floorB: 0xd0c4a8, roof: 0x4a443a, roof2: 0x5a5446, stal: [0xeae2cc, 0xd8d0bc, 0xf4ecdc], face: 0xb8ac92, ground: 0xe0d0a8, tfloor: [0xb8ac92, 0xc8bca2], cfloor: 0xb8ac92, flame: [0x9aff9a, 0xe0ffe0], glow: 0x9aff9a, warm: 0xc0ffc0, arch: [0xe8e0cc, 0xd8d0bc], drip: 0xf0e8d8, boulder: [0xe8e0cc, 0xd8ccb0, 0xc8bca0] },
  sand: { strata: [0xa8502a, 0xb8603a, 0x984624, 0xc8744a, 0xa45632], floorA: 0xa86a44, floorB: 0xc08250, roof: 0x4a2414, roof2: 0x5e301c, stal: [0xc8744a, 0xb8603a, 0xd88a5a], face: 0x984624, ground: 0xd88a5a, tfloor: [0xa86a44, 0xb87a50], cfloor: 0xa86a44, flame: [0xff8a4a, 0xffe0a0], glow: 0xff8a40, warm: 0xffa060, arch: [0xb8603a, 0xa8502a], drip: 0xc8744a, boulder: [0xb8603a, 0xa8502a, 0xc8744a] },
  amber: { strata: [0x8a5a22, 0x9a6a2a, 0x7a4a1a, 0xb8802a, 0x8e5e24], floorA: 0x8a6430, floorB: 0xa8803a, roof: 0x3a240e, roof2: 0x4a3014, stal: [0xffb030, 0xe89a20, 0xffd060], face: 0x7a4a1a, ground: 0xd8a868, tfloor: [0x8a6430, 0x9a7438], cfloor: 0x8a6430, flame: [0xffb030, 0xfff0a0], glow: 0xffb030, warm: 0xffc060, arch: [0x9a6a2a, 0x8a5a22], drip: 0xffb030, boulder: [0x9a6a2a, 0xb8802a, 0x8a5a22] },
});
PALS.dark = STORY_PAL;
const palOf = c => PALS[c.pal || 'earth'];
// the colour of the air in each kind of dungeon, after Unreal's fog: [the dark at the end of a hall, the light that falls on people and creatures]
const AIR = { earth: [.10, .065, .04], ice: [.10, .17, .24], crypt: [.07, .055, .085], water: [.03, .12, .15], bog: [.055, .09, .03], mud: [.09, .06, .035], temple: [.15, .105, .05], bone: [.08, .085, .065], sand: [.17, .10, .05], amber: [.15, .085, .02], dark: [.04, .032, .07] }, airs = new Map();
export const caveTone = c => { const k = AIR[c && c.pal] ? c.pal : 'earth'; if (!airs.has(k)) { const f = AIR[k], m = Math.max(...f); airs.set(k, { air: new THREE.Color(...f.map(v => v * 0.12)), sky: new THREE.Color(...f.map(v => 0.5 + 0.5 * v / m)), ground: new THREE.Color(...f.map(v => 0.035 + 0.02 * v / m)) }); } return airs.get(k); };
export const caveAir = c => (PALS[c.pal || 'earth'] || {}).air || null;
export const CAVES = DEFS.map(d => {
  const c = { id: d.id, name: d.name, glow: d.glow, pal: d.pal || 'earth', circ: [], seg: [], rooms: [] };
  for (const [x, z, r, h, cols, name] of d.nodes) { const o = { x: d.ox + x, z: d.oz + z, r, h, cols, name }; c.circ.push(o); c.rooms.push(o); }
  for (const [a, b, w, bend] of d.edges) {
    const A = c.circ[a], B = c.circ[b], mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2, dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz), px = -dz / L, pz = dx / L;
    const cx = mx + px * L * bend, cz = mz + pz * L * bend, N = 4; let lx = A.x, lz = A.z;
    for (let i = 1; i <= N; i++) { const t = i / N, x = (1 - t) * (1 - t) * A.x + 2 * t * (1 - t) * cx + t * t * B.x, z = (1 - t) * (1 - t) * A.z + 2 * t * (1 - t) * cz + t * t * B.z; c.seg.push({ ax: lx, az: lz, bx: x, bz: z, hw: w / 2 }); lx = x; lz = z; }
  }
  const E = c.circ[d.exit], N0 = c.circ[d.entry];
  c.exitRoom = E; c.entryRoom = N0;
  c.exit = { x: E.x, z: E.z };                  // where the tunnel from the surface joins the cave
  c.arrive = { x: N0.x, z: N0.z + 7, ry: 0 };    // where you land when you come down the tunnel
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const o of c.circ) { x0 = Math.min(x0, o.x - o.r); x1 = Math.max(x1, o.x + o.r); z0 = Math.min(z0, o.z - o.r); z1 = Math.max(z1, o.z + o.r); }
  for (const s of c.seg) { x0 = Math.min(x0, s.ax - s.hw, s.bx - s.hw); x1 = Math.max(x1, s.ax + s.hw, s.bx + s.hw); z0 = Math.min(z0, s.az - s.hw, s.bz - s.hw); z1 = Math.max(z1, s.az + s.hw, s.bz + s.hw); }
  c.box = { x0: x0 - 12, x1: x1 + 12, z0: z0 - 12, z1: z1 + 12 };
  c.cx = (c.box.x0 + c.box.x1) / 2; c.cz = (c.box.z0 + c.box.z1) / 2; c.R = Math.max(c.box.x1 - c.box.x0, c.box.z1 - c.box.z0) / 2;
  c.cols = []; // columns, filled in by the builder
  return c;
});
export const inCave = x => x > CAVE_X0;
const CUTS = CAVES.map((c, i) => i ? (CAVES[i - 1].box.z1 + c.box.z0) / 2 : -1e9); // Dec 24: four caves now, each in its own stretch of z
export const caveAt = (x, z) => { if (x <= CAVE_X0) return null; for (let i = CAVES.length - 1; i > 0; i--) if (z >= CUTS[i]) return CAVES[i]; return CAVES[0]; };
export const caveById = id => CAVES.find(c => c.id === id);
// how far inside the open space a point is (negative: inside the rock)
function margin(c, x, z) {
  let m = -1e9;
  for (const o of c.circ) { const v = o.r - Math.hypot(x - o.x, z - o.z); if (v > m) m = v; }
  for (const s of c.seg) { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))), v = s.hw - Math.hypot(x - s.ax - dx * t, z - s.az - dz * t); if (v > m) m = v; }
  return m;
}
/* What each room is for (rooms.js) takes the place of the camp things strewn about before. Called when creatures, people and quest things all have their places: nothing is put on top of them.
   It has random numbers of its own, the same for every player, so nothing else in the world moves. keep: [{x, z, r}] what must stay free */
export function furnishCaves(colliders, keep) {
  const gone = new Set(), fresh = [];
  for (const c of CAVES) {
    const plan = ROOMS[c.id]; if (!plan || !c.kit) continue; const R = rng(977 + CAVES.indexOf(c) * 41), camp = c.id === 'warren' || c.id === 'burrow', out = new Set(camp ? ['junk', 'crate'] : ['tent', 'junk', 'crate', 'coffin', 'banner']);
    for (let i = c.kit.length - 1; i >= 0; i--) if (out.has(c.kit[i][0])) { gone.add(c.kit[i][1] + ',' + c.kit[i][2]); c.kit.splice(i, 1); }
    const taken = [...c.cols.map(p => ({ x: p.x, z: p.z, r: p.r * 1.4 })), ...c.torches.map(p => ({ x: p.x, z: p.z, r: 0.7 })), ...c.kit.map(e => ({ x: e[1], z: e[2], r: e[0] === 'throne' ? 4.5 : 1.6 })), ...keep.filter(k => Math.abs(k.x - c.cx) < c.R + 20 && Math.abs(k.z - c.cz) < c.R + 20), { x: c.exit.x, z: c.exit.z, r: 6 }, { x: c.arrive.x, z: c.arrive.z, r: 5 }];
    const lane = (x, z, wide) => { let q = 1e9; for (const s of c.seg) { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))); q = Math.min(q, Math.hypot(x - s.ax - dx * t, z - s.az - dz * t) - (wide ? s.hw : 0)); } return q; }; // wide: from the edge of the way, where the frames of the tunnels stand
    for (const [no, list] of Object.entries(plan)) {
      const o = c.circ[no]; if (!o) continue; const todo = list.split(' ').flatMap(e => { const [w, n = 1] = e.split('*'); return Array(+n).fill(w); }).sort((a, b) => roomSize(b) - roomSize(a)), a0 = R() * 6.283;
      todo.forEach((w, i) => { const s = roomSize(w), mid = o.r > 14 && i % 2 === 1;
        for (let t = 0; t < 40; t++) { const a = a0 + (i / todo.length) * 6.283 + (t % 2 ? -1 : 1) * Math.ceil(t / 2) * 0.16, q = (mid ? o.r * 0.6 : o.r - s - 0.9) - (t > 20 ? 1.5 : 0), x = o.x + Math.cos(a) * q, z = o.z + Math.sin(a) * q; if (q < 1 || margin(c, x, z) < s + 0.35 || lane(x, z) < s + 1.7 || !mid && lane(x, z, true) < s + 0.3 || taken.some(k => Math.hypot(k.x - x, k.z - z) < k.r + s + 0.25)) continue;
          const ry = Math.atan2(o.x - x, o.z - z) + (R() - 0.5) * 0.28; c.kit.push([w, x, z, caveFloor(x, z), ry]); taken.push({ x, z, r: s }); fresh.push(...roomBlocks(w, x, z, ry)); break; } });
    }
    c.look.again();
  }
  for (let i = colliders.length - 1; i >= 0; i--) if (colliders[i].x > CAVE_X0 && gone.has(colliders[i].x + ',' + colliders[i].z)) colliders.splice(i, 1); colliders.push(...fresh);
}
export const caveMargin = (x, z) => { const c = caveAt(x, z); return c ? margin(c, x, z) : -1e9; };
export const caveInside = (x, z, r = 0) => caveMargin(x, z) >= r;
// keep something of radius r inside the open space, sliding along the walls
export function caveCollide(x, z, r) {
  const c = caveAt(x, z); let best = -1e9, bp = null;
  for (const o of c.circ) { const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz), v = o.r - r - d; if (v >= 0) return [x, z]; if (v > best) { best = v; bp = d > 1e-6 ? [o.x + dx / d * (o.r - r), o.z + dz / d * (o.r - r)] : [o.x, o.z]; } }
  for (const s of c.seg) {
    const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))), qx = s.ax + dx * t, qz = s.az + dz * t, ex = x - qx, ez = z - qz, d = Math.hypot(ex, ez), v = s.hw - r - d;
    if (v >= 0) return [x, z]; if (v > best) { best = v; bp = d > 1e-6 ? [qx + ex / d * (s.hw - r), qz + ez / d * (s.hw - r)] : [qx, qz]; }
  }
  return bp || [x, z];
}
export function caveFloor(x, z) { return 1 + (fb(x * 0.05, z * 0.05) - 0.5) * 1.4; }
export function caveCeil(x, z) {
  const c = caveAt(x, z); let h = 0;
  for (const o of c.circ) { const v = o.h * (1 - sm(o.r * 0.4, o.r + 7, Math.hypot(x - o.x, z - o.z))); if (v > h) h = v; }
  const e = c.exitRoom, k = 1 - sm(3, 20, Math.hypot(x - e.x, z - e.z)), base = 9 + h * 0.72 + (fb(x * 0.08 + 3, z * 0.08) - 0.5) * 2;
  return base * (1 - k) + (caveFloor(x, z) + TUBE_H) * k; // the roof comes down to the tunnel's height where the tunnel joins
}

// ---------- building ----------
const colorize = (g, col) => { const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
function tr(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); return g.clone().applyMatrix4(m); }
const merge = parts => mergeGeometries(parts.map(([g, c]) => { const x = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k); return colorize(x, c); }));
const lam = o => new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true, flatShading: true }, o || {}));
const glowTex = (() => { let t = null; return () => { if (t) return t; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }; })();
const STRATA = [0x5e4c3e, 0x6e5644, 0x4e4036, 0x7a6450, 0x584638].map(c => new THREE.Color(c));

// the rock of one cave: floor and walls as one surface, the roof as another
function caveRock(c, torches) {
  const cut = c.exitRoom.z - 1.3; c.top = -1e9;
  const RES = 1.25, b = c.box, nx = Math.ceil((b.x1 - b.x0) / RES) + 1, nz = Math.ceil((b.z1 - b.z0) / RES) + 1;
  const PL = palOf(c), STR = PL.strata.map(v => new THREE.Color(v));
  const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), idx = [], cc = new THREE.Color(), warm = new THREE.Color(PL.warm), tint = new THREE.Color(c.glow);
  const floorA = new THREE.Color(PL.floorA), floorB = new THREE.Color(PL.floorB);
  const glowAt = (x, y, z, k) => { let g = 0; for (const t of torches) { const d2 = (t.x - x) ** 2 + (t.z - z) ** 2 + ((t.y - y) * 1.3) ** 2; if (d2 < 900) g += Math.exp(-d2 / k); } return Math.min(1.3, g); };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = b.x0 + i * RES, z = b.z0 + j * RES, m = margin(c, x, z), d = -m, f = caveFloor(x, z), k = j * nx + i; let y;
    if (d <= 0) { y = f + (fb(x * 0.4, z * 0.4) - 0.5) * 0.3 + (d > -1.6 ? (1.6 + d) * 0.35 : 0); cc.copy(floorA).lerp(floorB, fb(x * 0.15, z * 0.15)); if (fb(x * 0.09 + 9, z * 0.09) > 0.7) cc.multiplyScalar(0.8); }
    else { y = Math.min(caveCeil(x, z) + 2.5, f + 0.6 + d * 3.4 + 6 * sm(0, 2.2, d) + (fb(x * 0.3, z * 0.3) - 0.3) * 2.4 * Math.min(1, d)); const t = y * 0.32 + fb(x * 0.1, z * 0.1) * 2.2; cc.copy(STR[((Math.floor(t) % 5) + 5) % 5]).multiplyScalar(1 - Math.min(0.45, Math.max(0, y - f - 6) * 0.025)); }
    if (vn(x * 0.06 + 40, z * 0.06) > 0.72) cc.lerp(tint, 0.12 * (d <= 0 ? 0.6 : 1));
    const g = glowAt(x, y, z, 70); if (g > 0.01) cc.lerp(warm, g * 0.55).multiplyScalar(1 + g * 0.35);
    pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; col[k * 3] = cc.r; col[k * 3 + 1] = cc.g; col[k * 3 + 2] = cc.b;
    if (y > c.top) c.top = y;
    if (i < nx - 1 && j < nz - 1 && z >= cut) { const a = k, b1 = k + 1, c1 = k + nx, d1 = k + nx + 1; idx.push(a, c1, b1, b1, c1, d1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  // the roof, hung with stalactites
  const R2 = 2.5, mx = Math.ceil((b.x1 - b.x0) / R2) + 1, mz = Math.ceil((b.z1 - b.z0) / R2) + 1, p2 = new Float32Array(mx * mz * 3), c2 = new Float32Array(mx * mz * 3), i2 = [], roof = new THREE.Color(PL.roof), roof2 = new THREE.Color(PL.roof2);
  for (let j = 0; j < mz; j++) for (let i = 0; i < mx; i++) {
    const x = b.x0 + i * R2, z = b.z0 + j * R2, k = j * mx + i, st = Math.max(0, vn(x * 0.45, z * 0.45) - 0.62) * 9, y = caveCeil(x, z) - st;
    cc.copy(roof).lerp(roof2, fb(x * 0.2, z * 0.2)); const gl = glowAt(x, y, z, 160); if (gl > 0.01) cc.lerp(warm, gl * 0.3);
    p2[k * 3] = x; p2[k * 3 + 1] = y; p2[k * 3 + 2] = z; c2[k * 3] = cc.r; c2[k * 3 + 1] = cc.g; c2[k * 3 + 2] = cc.b;
    if (y > c.top) c.top = y;
    if (i < mx - 1 && j < mz - 1 && z >= cut) { const a = k, b1 = k + 1, c1 = k + mx, d1 = k + mx + 1; i2.push(a, b1, c1, b1, d1, c1); }
  }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(p2, 3)); g2.setAttribute('color', new THREE.BufferAttribute(c2, 3)); g2.setIndex(i2); g2.computeVertexNormals();
  return [g, g2];
}

// a stone column from floor to roof, wider at both ends, with rough sides
function columnGeo(x, z, R, seed, STR = STRATA) {
  const f = caveFloor(x, z) - 0.6, top = caveCeil(x, z) + 1.5, H = top - f, g = new THREE.CylinderGeometry(R, R, H, 10, 10), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), t = (vy + H / 2) / H, a = Math.atan2(vz, vx), s = 1 + 0.95 * (1 - sm(0, 0.22, t)) + 0.8 * sm(0.72, 1, t) + (vn(a * 1.6 + seed, t * 6) - 0.5) * 0.35; p.setXYZ(i, vx * s, vy, vz * s); }
  g.translate(x, f + H / 2, z); g.computeVertexNormals();
  const n = p.count, col = new Float32Array(n * 3), cc = new THREE.Color();
  for (let i = 0; i < n; i++) { const y = p.getY(i); cc.copy(STR[((Math.floor(y * 0.45 + seed) % 5) + 5) % 5]).multiplyScalar(1.12); col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.deleteAttribute('uv'); return g.toNonIndexed();
}

export function buildCaves(scene, colliders, occl) {
  const out = [];
  for (const c of CAVES) {
    const R = rng(31 + CAVES.indexOf(c) * 26), grp = new THREE.Group(), PL = palOf(c), STR = PL.strata.map(v => new THREE.Color(v)), ICE = c.pal === 'ice', CRYPT = c.pal === 'crypt'; grp.visible = false; scene.add(grp);
    // torches along every tunnel (alternating sides) and round every chamber
    const torches = [], kit = [], stal = []; // kit: what stands on the floor, drawn by cavern.js
    for (const s of c.seg) { const L = Math.hypot(s.bx - s.ax, s.bz - s.az), n = Math.max(1, Math.round(L / 22)), px = -(s.bz - s.az) / L, pz = (s.bx - s.ax) / L; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, side = (torches.length % 2) ? 1 : -1, x = s.ax + (s.bx - s.ax) * t + px * side * (s.hw - 0.9), z = s.az + (s.bz - s.az) * t + pz * side * (s.hw - 0.9); if (margin(c, x, z) > 0.5 && margin(c, x, z) < 2.5 && z > c.exitRoom.z + 4) torches.push({ x, z, y: caveFloor(x, z) + 2.6 }); } }
    for (const o of c.circ) { if (o.r < 8) continue; const n = o.r > 20 ? 5 : 3; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R(); for (let k = 0; k < 6; k++) { const rr = o.r - 0.9 - k * 0.8, x = o.x + Math.cos(a) * rr, z = o.z + Math.sin(a) * rr, m = margin(c, x, z); if (m > 0.5 && m < 2.5) { torches.push({ x, z, y: caveFloor(x, z) + 2.6 }); break; } } } }
    // columns in the bigger chambers, kept off the middle and the doorways
    const colParts = [];
    c.circ.forEach((o, oi) => {
      if (!o.cols) return; const king = c.id === 'burrow' && oi === 7;
      for (let i = 0; i < o.cols; i++) {
        let placed = false;
        for (let k = 0; k < 30 && !placed; k++) {
          const a = king ? (i / o.cols * 6.283 + 0.52) : (i / o.cols * 6.283 + R() * 0.8), rr = o.r * (king ? 0.66 : 0.45 + R() * 0.2), x = o.x + Math.cos(a) * rr, z = o.z + Math.sin(a) * rr, Rr = king ? 2.6 : 1.5 + R() * 1.0;
          if (margin(c, x, z) < Rr + 3.5) continue;
          // stay out of the tunnels that lead into the room
          if (c.seg.some(s => { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - s.ax - dx * t, z - s.az - dz * t) < s.hw + Rr + 1.5 && Math.hypot(x - o.x, z - o.z) > o.r * 0.5; })) continue;
          if (c.cols.some(q => Math.hypot(q.x - x, q.z - z) < q.r + Rr + 5)) continue;
          if (king && z > o.z + o.r * 0.45 && Math.abs(x - o.x) < 9) continue; // the throne stands clear
          c.cols.push({ x, z, r: Rr }); colParts.push(columnGeo(x, z, Rr, R() * 10, STR)); colliders.push({ x, z, r: Rr * 1.35 }); if (occl) occl.push({ x, z, r: Rr * 1.5, y0: caveFloor(x, z) - 1, y1: caveCeil(x, z) + 2 }); placed = true;
        }
      }
    });
    // stalagmites near the walls
    const parts = [], gold = [];
    for (let i = 0; i < 260; i++) { const x = c.box.x0 + R() * (c.box.x1 - c.box.x0), z = c.box.z0 + R() * (c.box.z1 - c.box.z0), m = margin(c, x, z); if (m < 0.6 || m > 3.5) continue; if (Math.hypot(x - c.exit.x, z - c.exit.z) < 14 || z < c.exitRoom.z) continue; const s = 0.4 + R() * 0.9, h = 1.2 + R() * 3; parts.push([tr(new THREE.ConeGeometry(s, h, 6), x, caveFloor(x, z) + h / 2 - 0.2, z, (R() - 0.5) * 0.2, R() * 6, (R() - 0.5) * 0.2), PL.stal[Math.floor(R() * 3)]]); stal.push([x, z, s, h]); if (s > 0.9) colliders.push({ x, z, r: s * 0.8 }); }
    // the kobolds' camp things in each chamber
    const free = (x, z, r) => margin(c, x, z) > r + 0.5 && !c.cols.some(q => Math.hypot(q.x - x, q.z - z) < q.r + r + 0.5);
    const spot = (o, rr0, rr1, r) => { for (let k = 0; k < 20; k++) { const a = R() * 6.283, rr = o.r * (rr0 + R() * (rr1 - rr0)), x = o.x + Math.cos(a) * rr, z = o.z + Math.sin(a) * rr; if (free(x, z, r)) return [x, z, caveFloor(x, z)]; } return null; };
    const tent = (x, z, y, ry) => { kit.push(['tent', x, z, y, ry]); const cl = [0x7a5a3a, 0x5a4a3a, 0x8a3a2a, 0x6a6a4a][Math.floor(R() * 4)]; parts.push([tr(new THREE.ConeGeometry(1.7, 2.6, 5), x, y + 1.2, z, 0, ry, 0), cl]); parts.push([tr(new THREE.BoxGeometry(0.9, 0.5, 0.05), x + Math.sin(ry) * 1.2, y + 1.4, z + Math.cos(ry) * 1.2, 0.4, ry, 0.3), 0xb09a70]); parts.push([tr(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 4), x, y + 1.6, z), 0x4a3424]); colliders.push({ x, z, r: 1.6 }); };
    const junk = (x, z, y) => { kit.push(['junk', x, z, y]); for (let k = 0; k < 7; k++) { const a = R() * 6.283, rr = R() * 1.4, s = 0.25 + R() * 0.45; parts.push([tr(R() < 0.5 ? new THREE.BoxGeometry(s * 1.4, s, s) : new THREE.DodecahedronGeometry(s * 0.7, 0), x + Math.cos(a) * rr, y + s * 0.4 + R() * 0.6, z + Math.sin(a) * rr, R(), R() * 6, R()), [0x6a4a2a, 0x8a8a8a, 0x5a3a24, 0xa08050, 0x6a6a72, 0x9a5a3a][Math.floor(R() * 6)]]); } colliders.push({ x, z, r: 1.3 }); };
    const cheese = (x, z, y) => { kit.push(['cheese', x, z, y]); const n = 1 + Math.floor(R() * 3); for (let k = 0; k < n; k++) parts.push([tr(new THREE.CylinderGeometry(0.7, 0.7, 0.42, 12), x + (k % 2) * 0.2, y + 0.21 + k * 0.42, z, 0, R() * 6, 0), k % 2 ? 0xf2c84b : 0xe8b83a]); parts.push([tr(new THREE.CylinderGeometry(0.7, 0.7, 0.42, 12, 1, false, 0, 1.2), x + 1.3, y + 0.21, z + 0.3, 0, R() * 6, 0), 0xf2c84b]); colliders.push({ x, z, r: 0.9 }); };
    const bones = (x, z, y) => { kit.push(['bones', x, z, y]); for (let k = 0; k < 5; k++) parts.push([tr(new THREE.CylinderGeometry(0.06, 0.06, 0.7 + R() * 0.5, 4), x + (R() - 0.5) * 2, y + 0.06, z + (R() - 0.5) * 2, Math.PI / 2, R() * 6, 0), 0xe8e0c8]); parts.push([tr(new THREE.SphereGeometry(0.22, 6, 5), x, y + 0.18, z, 0, 0, 0, 1, 0.8, 1.2), 0xe8e0c8]); };
    const banner = (x, z, y) => { kit.push(['banner', x, z, y]); parts.push([tr(new THREE.CylinderGeometry(0.07, 0.08, 3.6, 5), x, y + 1.8, z), 0x4a3424]); parts.push([tr(new THREE.PlaneGeometry(1.1, 1.5), x + 0.55, y + 2.7, z, 0, R() * 6, 0), [0x8a2a22, 0x6a4a2a, 0x5a6a3a][Math.floor(R() * 3)]]); parts.push([tr(new THREE.SphereGeometry(0.18, 6, 5), x, y + 3.65, z, 0, 0, 0, 1, 0.8, 1.3), 0xe8e0c8]); };
    const coins = (x, z, y, s) => { kit.push(['coins', x, z, y, s]); gold.push([tr(new THREE.SphereGeometry(1, 9, 6, 0, 6.283, 0, 1.4), x, y - 0.1, z, 0, R() * 6, 0, s * 1.3, s * 0.55, s * 1.3), 0xf2c040]); for (let k = 0; k < 14; k++) gold.push([tr(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 8), x + (R() - 0.5) * s * 4, y + 0.03, z + (R() - 0.5) * s * 4, (R() - 0.5) * 0.6, 0, (R() - 0.5) * 0.6), 0xffd24a]); colliders.push({ x, z, r: s * 1.1 }); };
    const crate = (x, z, y) => { kit.push(['crate', x, z, y]); parts.push([tr(new THREE.BoxGeometry(1.1, 0.9, 0.9), x, y + 0.45, z, 0, R() * 6, 0), 0x8a6a3a]); if (R() < 0.5) parts.push([tr(new THREE.BoxGeometry(0.8, 0.7, 0.7), x, y + 1.25, z, 0, R() * 6, 0), 0x7a5a32]); colliders.push({ x, z, r: 0.9 }); };
    // Dec 24: the frost trolls keep ice crystals, hides and gnawed bones; the vampires keep coffins and candles
    const flames0 = [];
    const crystal = (x, z, y) => { kit.push(['crystal', x, z, y]); for (let k = 0; k < 5; k++) { const a = R() * 6.283, rr = R() * 1.2, h = 1 + R() * 2.4; parts.push([tr(new THREE.ConeGeometry(0.25 + R() * 0.3, h, 5), x + Math.cos(a) * rr, y + h / 2 - 0.2, z + Math.sin(a) * rr, (R() - 0.5) * 0.6, R() * 6, (R() - 0.5) * 0.6), [0xbfe8ff, 0x9ad8f8, 0xe0f8ff][Math.floor(R() * 3)]]); } colliders.push({ x, z, r: 1.4 }); };
    const hide = (x, z, y) => { kit.push(['hide', x, z, y]); parts.push([tr(new THREE.CylinderGeometry(1.4, 1.5, 0.12, 9), x, y + 0.06, z, 0, R() * 6, 0, 1, 1, 0.7), [0xb8a888, 0x8a7a64, 0xe8e0d0][Math.floor(R() * 3)]]); };
    const coffin = (x, z, y) => { kit.push(['coffin', x, z, y]); const ry = R() * 6; parts.push([tr(new THREE.BoxGeometry(1.0, 0.7, 2.3), x, y + 0.35, z, 0, ry, 0), 0x3a2a2a], [tr(new THREE.BoxGeometry(1.1, 0.12, 2.4), x, y + 0.76, z, 0, ry + (R() < 0.4 ? 0.4 : 0), 0), 0x4a2a30]); colliders.push({ x, z, r: 1.3 }); };
    const candles = (x, z, y) => { kit.push(['candles', x, z, y]); for (let k = 0; k < 5; k++) { const a = R() * 6.283, rr = R() * 0.9, h = 0.3 + R() * 0.6, cx = x + Math.cos(a) * rr, cz = z + Math.sin(a) * rr; parts.push([tr(new THREE.CylinderGeometry(0.07, 0.08, h, 6), cx, y + h / 2, cz), 0xf0e8d8]); flames0.push([tr(new THREE.ConeGeometry(0.06, 0.18, 5), cx, y + h + 0.09, cz), 0xffb04a]); } };
    c.circ.forEach((o, oi) => {
      if (o.r < 8) return; const big = o.r >= 18, king = c.id === 'burrow' && oi === 7;
      if (king) return;
      if (c.dungeon) { const n2 = big ? 6 : 3; for (let k = 0; k < n2; k++) { const p = spot(o, 0.5, 0.85, 1.8); if (!p) continue; const r = R(); if (c.pal === 'temple') { if (r < 0.3) coins(p[0], p[1], p[2], 0.6 + R() * 0.6); else if (r < 0.55) candles(...p); else if (r < 0.75) coffin(...p); else crate(...p); } else if (c.pal === 'sky') { if (r < 0.5) crystal(...p); else banner(...p); } else if (c.pal === 'bone') { if (r < 0.5) bones(...p); else if (r < 0.75) coffin(...p); else candles(...p); } else { if (r < 0.3) bones(...p); else if (r < 0.55) crystal(...p); else if (r < 0.8) junk(...p); else banner(...p); } } return; }
      if (ICE || CRYPT) { const n2 = big ? 7 : 4; for (let k = 0; k < n2; k++) { const p = spot(o, 0.5, 0.85, 1.8); if (!p) continue; const r = R(); if (ICE) { if (r < 0.35) crystal(...p); else if (r < 0.55) hide(...p); else if (r < 0.75) bones(...p); else if (r < 0.88) junk(...p); else banner(...p); } else { if (r < 0.3 && oi > 0) coffin(...p); else if (r < 0.55) candles(...p); else if (r < 0.75) bones(...p); else if (r < 0.88) banner(...p); else crate(...p); } } return; }
      const n = big ? 6 : 4;
      for (let k = 0; k < n; k++) { const p = spot(o, 0.55, 0.85, 1.8); if (!p) continue; const r = R(); if (r < 0.25 && oi > 0) tent(p[0], p[1], p[2], R() * 6); else if (r < 0.5) junk(...p); else if (r < 0.65) bones(...p); else if (r < 0.8) crate(...p); else banner(...p); }
      if (c.id === 'warren' && oi === 2) for (let k = 0; k < 6; k++) { const p = spot(o, 0.4, 0.85, 1.4); if (p) cheese(...p); }
      if (c.id === 'burrow' && (oi === 3 || oi === 4 || oi === 6)) for (let k = 0; k < (oi === 4 ? 6 : 3); k++) { const p = spot(o, 0.45, 0.85, 1.6); if (p) coins(p[0], p[1], p[2], 0.7 + R() * 0.7); }
    });
    // the Rat King's throne at the far end of his hall, with a carpet up to it and his treasure piled round
    if (c.id === 'burrow') {
      const o = c.circ[7], tx = o.x, tz = o.z + o.r - 6, ty = caveFloor(tx, tz); kit.push(['throne', tx, tz, ty]);
      parts.push([tr(new THREE.BoxGeometry(7, 0.8, 5), tx, ty + 0.4, tz), 0x6a5848], [tr(new THREE.BoxGeometry(5, 0.8, 3.6), tx, ty + 1.2, tz + 0.3), 0x7a6652]);
      parts.push([tr(new THREE.BoxGeometry(2.6, 1.1, 2.2), tx, ty + 2.1, tz + 0.4), 0x8a2a22], [tr(new THREE.BoxGeometry(3, 4.6, 0.6), tx, ty + 4.1, tz + 1.6), 0x6a4a2a]);
      for (let k = 0; k < 5; k++) parts.push([tr(new THREE.BoxGeometry(0.9 + R() * 0.5, 0.8, 0.8), tx - 1.6 + k * 0.8, ty + 6.6 + (k % 2) * 0.3, tz + 1.6, 0, 0, (R() - 0.5) * 0.4), [0x8a6a3a, 0x6a6a72, 0x9a5a3a][k % 3]]);
      parts.push([tr(new THREE.CylinderGeometry(1.3, 1.3, 0.8, 14), tx, ty + 7.6, tz + 1.6, Math.PI / 2, 0, 0), 0xf2c84b]); // a giant cheese wheel crowns the throne
      for (const s of [-1, 1]) { parts.push([tr(new THREE.BoxGeometry(0.6, 2.2, 2.6), tx + s * 1.6, ty + 2.6, tz + 0.4), 0x6a4a2a]); coins(tx + s * 5.5, tz - 0.5, ty, 1.6); coins(tx + s * 9, tz - 4, caveFloor(tx + s * 9, tz - 4), 1.1); }
      // carpet strip following the floor
      const cp = [], cl = []; const z0 = o.z - o.r + 3, z1 = tz - 3, n = Math.ceil((z1 - z0) / 1.2);
      for (let i = 0; i <= n; i++) { const z = z0 + (z1 - z0) * i / n; for (const x of [tx - 2.4, tx + 2.4]) cp.push(x, Math.max(caveFloor(tx - 2.4, z), caveFloor(tx, z), caveFloor(tx + 2.4, z)) + 0.35, z); }
      for (let i = 0; i < n; i++) { const a = i * 2; cl.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cg.setIndex(cl); cg.computeVertexNormals();
      colliders.push({ x: tx, z: tz + 0.5, r: 3.2 });
      c.throne = { x: tx, z: tz - 3.5 };
    }
    // torch posts and flames
    const flames = [];
    for (const t of torches) { const f = caveFloor(t.x, t.z); parts.push([tr(new THREE.CylinderGeometry(0.1, 0.14, 2.4, 5), t.x, f + 1.2, t.z), ICE || CRYPT ? 0x3a3a44 : 0x4a3424], [tr(new THREE.CylinderGeometry(0.22, 0.14, 0.35, 6), t.x, f + 2.45, t.z), 0x3a3a3e]); flames.push([tr(new THREE.ConeGeometry(0.2, 0.62, 6), t.x, t.y + 0.15, t.z), PL.flame[0]], [tr(new THREE.ConeGeometry(0.11, 0.4, 5), t.x, t.y + 0.08, t.z), PL.flame[1]]); }
    flames.push(...flames0);
    if (caveTops[c.id]) c.top = caveTops[c.id]; else caveRock(c, torches);
    c.kit = kit; c.look = makeCavern(c, { grp, PL, margin, floor: caveFloor, ceil: caveCeil, torches, kit, stal });
    const gp = new Float32Array(torches.length * 3); torches.forEach((t, i) => { gp[i * 3] = t.x; gp[i * 3 + 1] = t.y + 0.2; gp[i * 3 + 2] = t.z; });
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(gp, 3));
    const glow = new THREE.Points(gg, new THREE.PointsMaterial({ map: glowTex(), color: PL.glow, size: 3.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.frustumCulled = false; grp.add(glow);
    c.torches = torches; c.grp = grp; c.glow = glow;
    out.push(c);
  }
  let t = 0;
  return {
    caves: out,
    update(dt, x, z) {
      t += dt;
      for (const c of out) {
        const tb = c.tube, here = x > CAVE_X0 && caveAt(x, z) === c;
        // walking down the tunnel on the surface you see the cave beyond it, drawn deep under the quarry
        const below = !here && tb && x < CAVE_X0 && (() => { const [s, l] = tubeSL(tb, x, z); return Math.abs(l) < TUBE_HW + 14 && s > -18 && s < tb.Ls + 12; })();
        // the rock is built piece by piece as you come near: from 70 steps before the mouth, and at once around you inside
        const near = !here && !below && tb && x < CAVE_X0 && Math.abs(x - tb.mx) < 30 && z > tb.mz - 70 && z < tb.mz + tb.Ls;
        if (here) c.look.tick(x, z, true); else if (below || near) c.look.tick(Math.max(c.exitRoom.x - 9, Math.min(c.exitRoom.x + 9, x - tb.T.x)), Math.max(c.exitRoom.z, z - tb.T.z), below && z > tb.mz + tb.Ls * 0.4);
        c.grp.visible = here || below;
        if (here) c.grp.position.set(0, 0, 0); else if (below) c.grp.position.set(tb.T.x, tb.T.y, tb.T.z);
        if (c.copy) c.copy.visible = here;
        if (c.grp.visible) c.glow.material.size = 3.4 * (1 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.03);
      }
    },
  };
}

// ---------- on the quarry floor ----------
// six great spires (design offsets from the quarry's centre, world radius and height), and the two tunnel mouths
const QC = [144, 12];
// Dec 22: smaller and thinner, all inside the bare middle of the floor (within 14 design units, where no loose rocks lie)
const SPIRES = [[-8, -4, 3.2, 20], [-3, -9, 2.7, 15], [3, -7, 3.0, 18], [8, -2, 3.4, 21], [0, 4, 2.6, 14], [-12, 0, 2.9, 17]];
const MOUTHS_LATE = [];
export const MOUTHS = [{ cave: 'warren', d: [-16, 2] }, { cave: 'burrow', d: [6, 6] }].map(m => { const [x, z] = W(QC[0] + m.d[0], QC[1] + m.d[1]); return { cave: m.cave, x, z, dx: 0, dz: -1 }; });
// Dec 24: the two snow caves open at the north foot of two of the snow mountains (design units), and their tunnels run south into the rock
// Dec 24: tunnel mouths of the dungeons (design units; dw is an extra offset in world steps, used to stand the temple's stair out in front of the pyramid)
export const DUN_MOUTHS = [{ cave: 'rotroot', d: [-150, -330] }, { cave: 'mudwallow', d: [148, -346] }, { cave: 'vaults', d: [-62, 436], dw: [0, -38], noRidge: true }, { cave: 'marrow', d: [-124, 354] }, { cave: 'wurmhollow', d: [100, 360] }, { cave: 'hive', d: [120, 428] }];
DUN_MOUTHS.push(STORY_MOUTH);
for (const m of DUN_MOUTHS) { const [x0, z0] = W(m.d[0], m.d[1]), [ox, oz] = m.dw || [0, 0]; MOUTHS_LATE.push({ cave: m.cave, x: x0 + ox, z: z0 + oz, dx: 0, dz: -1, snow: true, noRidge: !!m.noRidge }); }
// the whirlpool in the middle of Blackmire and the tornado over the salt pan: walk in and you are pulled down, or up, into the dungeon
export const PORTALS = [{ cave: 'drowned', kind: 'whirl', d: [-26, -428], r: 13.5 }, { cave: 'storm', kind: 'tornado', d: [-40, 292], r: 6 }].map(p => { const [x, z] = W(p.d[0], p.d[1]); return Object.assign(p, { x, z }); });
export const SNOW_MOUTHS = [{ cave: 'trollhold', d: [126, -140] }, { cave: 'crypt', d: [-162, -138] }];
for (const m of SNOW_MOUTHS) { const [x, z] = W(m.d[0], m.d[1]); MOUTHS.push({ cave: m.cave, x, z, dx: 0, dz: -1, snow: true }); }
MOUTHS.push(...MOUTHS_LATE);
// Dec 22: the tunnels are real passages: from each mouth a tunnel slopes down to the south, deep under the quarry floor,
// and at its foot it joins its cave. The cave is drawn under the tunnel while you are in it, so you see it ahead as you walk
// down; at the foot you carry on into the cave itself with nothing to wait for.
export const TUBES = [];
// Dec 23: the strip each tunnel runs under, known before the tunnels are built, so loose rocks are kept out of it
export const beforeDoor = (x, z) => MOUTHS.some(m => { const s = m.z - z; return s > 7 && s < 27 && Math.abs(x - m.x) < 5 + s * 0.28; });
export const inTubeCorridor = (x, z) => MOUTHS.some(m => { const s = z - m.z; return s > -8 && s < (m.snow ? 90 : 48) && Math.abs(x - m.x) < TUBE_HW + 9; });
// for the ground's shader: each tunnel's mouth x, mouth z, floor at the mouth, depth / length, half width, roof height
export const TUBE_N = 12; // Dec 24: room for every tunnel (the ground's shader cuts a hole for each)
export const TUBE_UNI = { uTA: { value: Array.from({ length: TUBE_N }, () => new THREE.Vector4()) }, uTB: { value: Array.from({ length: TUBE_N }, () => new THREE.Vector4()) } };
// along (s, into the tunnel) and across (l) a tunnel, from its mouth
export const tubeSL = (tb, x, z) => { const dx = x - tb.mx, dz = z - tb.mz; return [dx * tb.ux + dz * tb.uz, dx * tb.uz - dz * tb.ux]; };
export const tubeFloorS = (tb, s) => tb.fs - tb.D * sm(3, tb.Ls, s);
// Dec 23: the floor right at the mouth follows the ground around it, then eases onto the slope, so there is no step where you walk in
export const tubeFloorXZ = (tb, s, x, z) => s >= 4 || !tb.hW ? tubeFloorS(tb, s) : tb.hW(x, z) + (tubeFloorS(tb, s) - tb.hW(x, z)) * sm(0, 4, s);
// the floor inside a tunnel on the surface side (null outside every tunnel)
export function tubeFloorAt(x, z) {
  for (const tb of TUBES) { if (Math.abs(x - tb.mx) > 20 || z < tb.mz - 2 || z > tb.mz + tb.Ls + 4) continue; const [s, l] = tubeSL(tb, x, z); if (s >= -0.2 && s <= tb.Ls + 2 && Math.abs(l) <= TUBE_HW + 0.8) return tubeFloorXZ(tb, Math.max(0, s), x, z); }
  return null;
}
// the ground a tunnel and its ridge take up, kept free of creatures and quest things
export function inTubeArea(x, z) { for (const tb of TUBES) { const [s, l] = tubeSL(tb, x, z); if (s > -3 && s < tb.Ls + 5 && Math.abs(l) < TUBE_HW + 9) return true; } return false; }
// which tunnel a point is in, on the surface side or, from inside a cave, in the tunnel's copy at its join
export function tubeOf(x, z, ext = 0) {
  for (const tb of TUBES) {
    let sx = x, sz = z; if (x > CAVE_X0) { if (caveAt(x, z) !== tb.c) continue; sx += tb.T.x; sz += tb.T.z; }
    const [s, l] = tubeSL(tb, sx, sz); if (s > -0.5 - ext && s < tb.Ls + 2 + ext && Math.abs(l) < TUBE_HW + 1.5) return { tb, s, l };
  }
  return null;
}
export const CAMP = (() => { const [x, z] = W(QC[0] - 2, QC[1] - 2); return { x, z }; })();
function spireGeo(x0, y0, z0, R0, H, seed) {
  const N = 16, RINGS = 18, pos = [], idx = [], col = [], cc = new THREE.Color(), bands = [0x9a5a3a, 0xb07a4a, 0xc49a74, 0x7a4a34, 0xa86a44].map(c => new THREE.Color(c));
  const ph = seed * 3.1, lean = (seed % 1) * 6.283;
  for (let r = 0; r <= RINGS; r++) {
    const t = r / RINGS, y = y0 + t * H, prof = R0 * (1.15 - 0.5 * Math.pow(t, 0.85)) * (1 + 0.16 * Math.sin(t * 9.4 + ph)) * (t > 0.92 ? 1 - (t - 0.92) * 7 : 1);
    const cx = x0 + Math.cos(lean) * Math.sin(t * 2.2) * R0 * 0.18, cz = z0 + Math.sin(lean) * Math.sin(t * 2.2) * R0 * 0.18;
    for (let i = 0; i < N; i++) {
      const a = i / N * 6.283, j = 1 + (vn(a * 2.1 + seed * 7, t * 7) - 0.5) * 0.42 + (vn(a * 5 + seed, t * 15) - 0.5) * 0.12, rr = Math.max(0.3, prof * j);
      pos.push(cx + Math.cos(a) * rr, y + (vn(a * 3 + seed, t * 4) - 0.5) * 1.2, cz + Math.sin(a) * rr);
      cc.copy(bands[((Math.floor(y * 0.22 + vn(a + seed, t * 3) * 1.4) % 5) + 5) % 5]); if (vn(a * 4 + 9, t * 12 + seed) > 0.7) cc.multiplyScalar(0.82); col.push(cc.r, cc.g, cc.b);
      if (r < RINGS) { const a0 = r * N + i, a1 = r * N + (i + 1) % N, b0 = a0 + N, b1 = a1 + N; idx.push(a0, b0, a1, a1, b0, b1); }
    }
  }
  const top = pos.length / 3; pos.push(x0 + Math.cos(lean) * Math.sin(2.2) * R0 * 0.18, y0 + H + 2, z0 + Math.sin(lean) * Math.sin(2.2) * R0 * 0.18); col.push(0.62, 0.42, 0.3);
  for (let i = 0; i < N; i++) idx.push(RINGS * N + i, top, RINGS * N + (i + 1) % N);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g.toNonIndexed();
}
// lay out one tunnel: how deep it must go so its cave, drawn under it, stays under the ground everywhere, and how long the slope is
function makeTube(m, hAt, colliders, parts, R) {
  const c = caveById(m.cave), E = c.exitRoom, fs = hAt(m.x, m.z), fC = caveFloor(E.x, E.z), tb = { cave: m.cave, c, mx: m.x, mz: m.z, ux: -m.dx, uz: -m.dz, fs, hW: hAt };
  let D = (c.top - fC) + 2.5;
  for (let it = 0; it < 3; it++) {
    tb.D = D; tb.Ls = Math.round(D / 0.85 + 4); // Dec 23: a steeper, more dramatic slope down
    const sx = m.x + tb.ux * tb.Ls, sz = m.z + tb.uz * tb.Ls; tb.T = { x: sx - E.x, z: sz - E.z };
    let minT = 1e9; for (let x = c.box.x0; x <= c.box.x1; x += 6) for (let z = c.box.z0; z <= c.box.z1; z += 6) if (margin(c, x, z) > -14) minT = Math.min(minT, hAt(x + tb.T.x, z + tb.T.z));
    const need = (c.top - fC) + (fs - minT) + 2; if (need <= D + 0.01) break; D = need;
  }
  tb.T.y = (fs - tb.D) - fC; c.tube = tb; TUBES.push(tb);
  { const i = TUBES.length - 1; if (i < TUBE_N) { TUBE_UNI.uTA.value[i].set(m.x, m.z, fs, tb.D); TUBE_UNI.uTB.value[i].set(tb.Ls, TUBE_HW - 0.02, TUBE_H, 0); } }
  const at = (s, l) => [m.x + tb.ux * s + tb.uz * l, m.z + tb.uz * s - tb.ux * l];
  // walls you cannot walk through, and a ridge of boulders over the tunnel so nobody walks on top of it
  for (let s = -0.6; s <= tb.Ls + 2.4; s += 1.4) for (const side of [-1, 1]) { const [x, z] = at(s, side * (TUBE_HW + 1.1)); colliders.push({ x, z, r: 1.15 }); }
  for (let l = -TUBE_HW - 1; l <= TUBE_HW + 1.01; l += 1.4) { const [x, z] = at(tb.Ls + 2.8, l); colliders.push({ x, z, r: 1.15 }); }
  for (const [l, o, r, only] of GATE_BLOCKS[m.cave] || []) for (const side of only ? [only] : [-1, 1]) { const [x, z] = at(-o, side * l); colliders.push({ x, z, r }); } // what stands beside the great entrances
  const PB = palOf(c).boulder, open = CLEAR.has(m.cave) ? parts.length : -1;
  if (!m.noRidge) for (let s = 0; s < tb.Ls + 4; s += 3.2) for (const side of [-1, 1]) { const l = side * (TUBE_HW + 2.6 + R() * 2.5), [x, z] = at(s + R() * 1.5, l), r = Math.min(Math.abs(l) - TUBE_HW - 0.4, 1.8 + R() * 1.6 + (s < 8 ? 1.5 : 0)); parts.push([tr(new THREE.DodecahedronGeometry(r, 0), x, hAt(x, z) + r * 0.45, z, R(), R() * 6, R(), 1, 0.8, 1), (PB || (m.snow ? [0x9aa6b0, 0xb8c2ca, 0x8a96a0] : [0x8a5a40, 0x9a6a48, 0x7e6a5c]))[Math.floor(R() * 3)]]); }
  if (!m.noRidge) for (let s = 2; s < tb.Ls + 4; s += 3.5) { const [x, z] = at(s, (R() - 0.5) * 4), r = s < 9 ? 3.2 + R() : 1.6 + R() * 1.4; parts.push([tr(new THREE.DodecahedronGeometry(r, 0), x, Math.max(hAt(x, z), tubeFloorS(tb, s) + TUBE_H) + r * 0.75, z, R(), R() * 6, R(), 1.2, 0.7, 1), (PB || (m.snow ? [0x9aa6b0, 0xe8eef2] : [0x8a5a40, 0x7e6a5c]))[Math.floor(R() * 2)]]); }
  if (open >= 0) for (let i = parts.length - 1; i >= open; i--) { const q = parts[i][0]; q.computeBoundingBox(); if (q.boundingBox.max.y > fs + 6 || Math.abs((q.boundingBox.min.z + q.boundingBox.max.z) / 2 - m.z) < 26) parts.splice(i, 1); }
  return tb;
}
// the tunnel's inside: floor, walls and an arched roof following the slope, darker the deeper it goes, with two torches
function tubeGeometry(tb, ox, oy, oz, ext = 0) {
  // Dec 23: the walls run 3 below the floor, so no gap shows where the ground beside the tunnel dips; the floor is its own strip that meets the ground at the mouth
  const P = [[-TUBE_HW, -3], [TUBE_HW, -3], [TUBE_HW, TUBE_H * 0.62], [TUBE_HW * 0.72, TUBE_H * 0.9], [0, TUBE_H], [-TUBE_HW * 0.72, TUBE_H * 0.9], [-TUBE_HW, TUBE_H * 0.62]];
  const PL = palOf(tb.c), STR = PL.strata.map(v => new THREE.Color(v)), TF0 = new THREE.Color(PL.tfloor[0]), TF1 = new THREE.Color(PL.tfloor[1]);
  const FL = [-TUBE_HW - 0.3, -TUBE_HW * 0.33, TUBE_HW * 0.33, TUBE_HW + 0.3], GROUND = new THREE.Color(PL.ground), CAVE_FLOOR = new THREE.Color(PL.cfloor);
  // ext: on the surface side the tunnel runs on a few steps past its end into darkness, so the camera never looks out of its open end
  const SS = []; for (let r = 0; r < tb.Ls; r++) SS.push(r); SS.push(tb.Ls); if (ext) for (let e = 2; e <= ext; e += 2) SS.push(tb.Ls + e);
  const N = P.length, rows = SS.length - 1, pos = [], col = [], idx = [], cc = new THREE.Color(), warm = new THREE.Color(PL.warm), torches = [[tb.Ls * 0.42, -1], [tb.Ls * 0.8, 1]];
  // darkest in the middle, and lighter again near the foot where the cave's torches reach, so the tunnel and the cave read as one
  const shade = (s) => { cc.multiplyScalar(1 - 0.5 * sm(0, tb.Ls * 0.55, s) + 0.32 * sm(tb.Ls * 0.6, tb.Ls, s)); if (s > tb.Ls * 0.7) cc.lerp(warm, 0.22 * sm(tb.Ls * 0.7, tb.Ls, s)); let g = 0; for (const [ts] of torches) g += Math.exp(-((s - ts) ** 2) / 18); if (g > 0.01) cc.lerp(warm, Math.min(0.6, g * 0.45)); col.push(cc.r, cc.g, cc.b); };
  for (let r = 0; r <= rows; r++) {
    const s = SS[r], f = tubeFloorS(tb, Math.min(tb.Ls, s));
    for (let i = 0; i < N; i++) {
      const [l0, h0] = P[i], inner = r > 0 && r < rows, jl = h0 > 0 && inner ? (vn(i * 3.1, s * 0.6) - 0.5) * 0.5 : 0, jh = h0 > 0 && inner ? (vn(i * 5.3 + 2, s * 0.7) - 0.5) * 0.4 : 0;
      const l = l0 + Math.sign(l0) * jl, x = tb.mx + tb.ux * s + tb.uz * l, z = tb.mz + tb.uz * s - tb.ux * l, y = f + h0 + jh;
      pos.push(x + ox, y + oy, z + oz); cc.copy(STR[((Math.floor(y * 0.45 + vn(i, s * 0.2) * 2) % 5) + 5) % 5]); shade(s);
      if (r < rows) { const a = r * N + i, b = r * N + (i + 1) % N, c2 = a + N, d = b + N; idx.push(a, c2, b, b, c2, d); }
    }
  }
  const F0 = pos.length / 3, NF = FL.length;
  for (let r = 0; r <= rows; r++) {
    const s = SS[r];
    for (let i = 0; i < NF; i++) {
      const l = FL[i], x = tb.mx + tb.ux * s + tb.uz * l, z = tb.mz + tb.uz * s - tb.ux * l, y = tubeFloorXZ(tb, Math.min(tb.Ls, s), x, z);
      pos.push(x + ox, y + oy, z + oz); cc.copy(TF0).lerp(TF1, vn(s * 0.3, i)); cc.lerp(GROUND, 1 - sm(0, 6, s)); cc.lerp(CAVE_FLOOR, sm(tb.Ls * 0.6, tb.Ls, s)); shade(s);
      if (r < rows && i < NF - 1) { const a = F0 + r * NF + i, b = a + 1, c2 = a + NF, d = b + NF; idx.push(a, c2, b, b, c2, d); }
    }
  }
  if (ext) { // a dark wall closing the far end, lost in the gloom
    const e0 = rows * N, C0 = pos.length / 3; let cx = 0, cy = 0, cz = 0; for (let i = 0; i < N; i++) { cx += pos[(e0 + i) * 3]; cy += pos[(e0 + i) * 3 + 1]; cz += pos[(e0 + i) * 3 + 2]; }
    pos.push(cx / N, cy / N, cz / N); col.push(0.07, 0.055, 0.045); for (let i = 0; i < N; i++) { const k = e0 + i; pos.push(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]); col.push(0.07, 0.055, 0.045); }
    for (let i = 0; i < N; i++) idx.push(C0, C0 + 1 + i, C0 + 1 + (i + 1) % N);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const tp = [], fl = [], gp = [];
  for (const [ts, side] of torches) { const l = side * (TUBE_HW - 0.5), x = tb.mx + tb.ux * ts + tb.uz * l + ox, z = tb.mz + tb.uz * ts - tb.ux * l + oz, f = tubeFloorS(tb, ts) + oy; tp.push([tr(new THREE.CylinderGeometry(0.1, 0.14, 2.4, 5), x, f + 1.2, z), 0x4a3424], [tr(new THREE.CylinderGeometry(0.22, 0.14, 0.35, 6), x, f + 2.45, z), 0x3a3a3e]); fl.push([tr(new THREE.ConeGeometry(0.2, 0.62, 6), x, f + 2.75, z), PL.flame[0]], [tr(new THREE.ConeGeometry(0.11, 0.4, 5), x, f + 2.68, z), PL.flame[1]]); gp.push(x, f + 2.8, z); }
  return { g, tp, fl, gp };
}
function tubeGroup(tb, ox, oy, oz, ext = 0) {
  const grp = new THREE.Group(), { g, tp, fl, gp } = tubeGeometry(tb, ox, oy, oz, ext);
  grp.add(dressTube(tb, [ox, oy, oz], { PL: palOf(tb.c), floorS: tubeFloorS, floorXZ: tubeFloorXZ, HW: TUBE_HW, H: TUBE_H }));
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: glowTex(), color: palOf(tb.c).glow, size: 3.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; grp.add(pts);
  return grp;
}
function buildTubeMeshes(scene, tb) {
  scene.add(tubeGroup(tb, 0, 0, 0)); // Dec 23: no dark cap at the far end; the cave itself is drawn under the tunnel as you go down
  // the same tunnel inside the cave, so looking back from the cave you see the slope up to the daylight
  const c = tb.c, copy = tubeGroup(tb, -tb.T.x, -tb.T.y, -tb.T.z), sky = new THREE.Mesh(new THREE.PlaneGeometry(TUBE_HW * 2.2, TUBE_H * 1.2), new THREE.MeshBasicMaterial({ color: tb.c.pal === 'earth' ? 0xdfe8d4 : 0xeef4fa, fog: false }));
  sky.position.set(tb.mx - tb.ux * 0.8 - tb.T.x, tb.fs + TUBE_H * 0.55 - tb.T.y, tb.mz - tb.uz * 0.8 - tb.T.z); sky.rotation.y = Math.atan2(tb.ux, tb.uz); copy.add(sky);
  // a rock face round the foot of the tunnel, closing the gap between the tunnel and the cave's own walls
  const sh = new THREE.Shape(); sh.moveTo(-16, -10); sh.lineTo(16, -10); sh.lineTo(16, 16); sh.lineTo(-16, 16); sh.lineTo(-16, -10);
  const hole = new THREE.Path(); hole.moveTo(-TUBE_HW, 0); hole.lineTo(TUBE_HW, 0); hole.lineTo(TUBE_HW, TUBE_H * 0.62); hole.lineTo(0, TUBE_H); hole.lineTo(-TUBE_HW, TUBE_H * 0.62); hole.lineTo(-TUBE_HW, 0); sh.holes.push(hole);
  c.grp.add(dressFace(tb, { PL: palOf(c), floor: caveFloor, HW: TUBE_HW, H: TUBE_H })); // part of the cave, so it also closes the gap when the cave is seen from the tunnel above
  c.copy = copy; c.grp.add(copy);
}
export function buildQuarry(scene, hAt, colliders, occl) {
  const R = rng(4242), parts = [], spireGeos = [], spires = [];
  SPIRES.forEach(([dx, dz, R0, H], i) => {
    const [x, z] = W(QC[0] + dx, QC[1] + dz), y = hAt(x, z) - 2.5;
    spireGeos.push(spireGeo(x, y, z, R0, H, i + 0.37 * i));
    // a few lesser pinnacles leaning on the big one, and boulders round the foot
    for (let k = 0; k < 3; k++) { const a = R() * 6.283, rr = R0 * (0.9 + R() * 0.25), px = x + Math.cos(a) * rr, pz = z + Math.sin(a) * rr, r2 = R0 * (0.28 + R() * 0.16), h2 = H * (0.25 + R() * 0.25); spireGeos.push(spireGeo(px, hAt(px, pz) - 1.5, pz, r2, h2, i * 3 + k + 1.7)); colliders.push({ x: px, z: pz, r: r2 * 1.2 }); }
    for (let k = 0; k < 10; k++) { const a = R() * 6.283, rr = R0 * (1.4 + R() * 0.7), px = x + Math.cos(a) * rr, pz = z + Math.sin(a) * rr, s = 0.5 + R() * 0.9; parts.push([tr(new THREE.DodecahedronGeometry(s, 0), px, hAt(px, pz) + s * 0.3, pz, R(), R() * 6, R(), 1, 0.75, 1), [0x9a6a48, 0x8a5a40, 0xb07a52][Math.floor(R() * 3)]]); if (s > 1.2) colliders.push({ x: px, z: pz, r: s * 0.85 }); }
    colliders.push({ x, z, r: R0 * 1.3 }); occl.push({ x, z, r: R0 * 1.25, y0: y, y1: y + H });
    spires.push({ x, z, r: R0, h: H });
  });
  // tunnel mouths: a timber frame, a rocky ridge over the tunnel, and the tunnel itself sloping down to its cave
  const mouths = [];
  for (const m of MOUTHS) {
    const y = hAt(m.x, m.z), ry = Math.atan2(m.dx, m.dz), px = m.dz, pz = -m.dx;
    const tb = makeTube(m, hAt, colliders, parts, R); mouths.push(Object.assign({}, m, { y, tb }));
    if (m.snow) { // Dec 24: a rough stone arch hung with icicles, with a troll's skull or a vampire's crimson banners
      const PA = palOf(caveById(m.cave)), st = PA.arch || (m.cave === 'crypt' ? [0x6a6878, 0x5a5866] : [0x8a9aa8, 0x7a8a98]);
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) parts.push([tr(new THREE.BoxGeometry(1.6, 2.2, 1.6), m.x + px * s * (TUBE_HW + 0.9), y + 1.1 + k * 2.1, m.z + pz * s * (TUBE_HW + 0.9), R() * 0.1, ry + R() * 0.3, R() * 0.1), st[k % 2]]);
      parts.push([tr(new THREE.BoxGeometry(TUBE_HW * 2 + 4, 1.6, 1.8), m.x, y + TUBE_H + 0.6, m.z, 0, ry, 0.03), st[0]]);
      for (let k = 0; k < 9; k++) { const l = -TUBE_HW + k * TUBE_HW / 4, h = 0.6 + R() * 1.4; parts.push([tr(new THREE.ConeGeometry(0.18, h, 5), m.x + px * l, y + TUBE_H - 0.2 - h / 2, m.z + pz * l - 0.9, Math.PI, 0, 0), PA.drip || 0xd8f0ff]); }
      if (m.cave === 'crypt') { for (const s of [-1, 1]) parts.push([tr(new THREE.PlaneGeometry(1.4, 3.2), m.x + px * s * (TUBE_HW + 0.9), y + 5.4, m.z + pz * s * (TUBE_HW + 0.9) - 0.85, 0, ry, 0), 0x8a1a2a]); }
      else if (m.cave === 'trollhold') parts.push([tr(new THREE.SphereGeometry(0.8, 7, 5), m.x, y + TUBE_H + 1.8, m.z - 0.6, 0, ry, 0, 1.2, 0.9, 1.1), 0xe8e0c8], [tr(new THREE.ConeGeometry(0.18, 0.8, 5), m.x - 0.55, y + TUBE_H + 1.4, m.z - 1.2, 2.6, 0, 0), 0xf0e8d0], [tr(new THREE.ConeGeometry(0.18, 0.8, 5), m.x + 0.55, y + TUBE_H + 1.4, m.z - 1.2, 2.6, 0, 0), 0xf0e8d0]);
      continue;
    }
    for (const s of [-1, 1]) parts.push([tr(new THREE.BoxGeometry(0.7, TUBE_H * 0.96, 0.7), m.x + px * s * (TUBE_HW + 0.7), y + TUBE_H * 0.46, m.z + pz * s * (TUBE_HW + 0.7), 0, ry, s * 0.06), 0x5a3e24]);
    parts.push([tr(new THREE.BoxGeometry(TUBE_HW * 2 + 2.6, 0.8, 0.9), m.x, y + TUBE_H * 0.93, m.z, 0, ry, 0.04), 0x5a3e24]);
    // a crooked kobold sign: two planks nailed across, and a gnawed rat-skull charm
    parts.push([tr(new THREE.BoxGeometry(2.6, 0.5, 0.12), m.x + px * (TUBE_HW + 1.9) + m.dx * 0.4, y + 2.2, m.z + pz * (TUBE_HW + 1.9) + m.dz * 0.4, 0, ry, 0.3), 0x8a6a3a], [tr(new THREE.BoxGeometry(2.2, 0.45, 0.12), m.x + px * (TUBE_HW + 1.9) + m.dx * 0.45, y + 1.5, m.z + pz * (TUBE_HW + 1.9) + m.dz * 0.45, 0, ry, -0.2), 0x7a5a32]);
    parts.push([tr(new THREE.SphereGeometry(0.45, 7, 5), m.x, y + TUBE_H * 0.93 - 0.7, m.z + 0.01, 0, ry, 0, 1, 0.8, 1.3), 0xe8e0c8]);
  }
  // the ratcatchers' camp between the two mouths
  { const { x, z } = CAMP, y = hAt(x, z); parts.push([tr(new THREE.ConeGeometry(2.4, 3.2, 4), x - 5, hAt(x - 5, z - 4) + 1.6, z - 4, 0, 0.7, 0), 0x6a7a4a], [tr(new THREE.BoxGeometry(1.1, 0.9, 0.9), x + 4, y + 0.45, z - 3), 0x8a6a3a], [tr(new THREE.BoxGeometry(0.9, 0.8, 0.8), x + 4.3, y + 1.3, z - 3, 0, 0.5, 0), 0x7a5a32]);
    for (let k = 0; k < 6; k++) parts.push([tr(new THREE.BoxGeometry(0.5, 0.12, 0.5), x + 4 + Math.cos(k) * 1.4, y + 0.06, z + 1 + Math.sin(k) * 1.4, 0, k, 0), 0x5a5a60]); // empty rat traps
    colliders.push({ x: x - 5, z: z - 4, r: 2.2 }, { x: x + 4, z: z - 3, r: 1 }); }
  for (const P of PORTALS) for (const [a, c, , w] of ringSpots(P.cave)) colliders.push({ x: P.x + a, z: P.z + c, r: w * 0.9 }); // the old stones round them
  scene.add(dressQuarry({ parts, rings: PORTALS, spires: spireGeos, camp: CAMP, hAt, pals: id => palOf(caveById(id)), floorS: tubeFloorS, mouths: mouths.map(m => ({ ...m, pal: caveById(m.cave).pal })), HW: TUBE_HW, HT: TUBE_H }));
  for (const m of mouths) buildTubeMeshes(scene, m.tb);
  return { spires, mouths };
}
