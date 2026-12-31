const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/caves.js', [
  ["import { caveTops, dressFace,", "import { ROOMS, roomBlocks, roomSize } from './rooms.js';\nimport { caveTops, dressFace,"],
  ["lane(x, z) < s + 1.7 && lane(x, z) < o.r * 0.5 ||", "lane(x, z) < s + 1.7 ||"],
]);
edit('src/cavern.js', [
  ["import { blaze } from './fires.js';", "import { blaze } from './fires.js';\nimport { ROOM_LAMP, makeRooms, roomScale, roomSize } from './rooms.js';"],
  ["const TRIM = {", "Object.assign(THINGS, makeRooms({ bone, curve, skull, flame, candle, cap, cloth, chain }));\nconst TRIM = {"],
]);
edit('src/world.js', [["let cgN = -1;", "let cgN = -1; export const newGrid = () => { cgN = -1; }; // after things that block were exchanged for others"]]);
edit('src/main.js', [
  ["\nconst NODE_LOOK = {", "\nfurnishCaves(colliders, [...mobs.map(m => { const h = m.home0 || [m.sx, m.sz]; return { x: h[0], z: h[1], r: m.def.boss ? 4 : 1.6 }; }), ...qnodes.map(n => ({ x: n.x, z: n.z, r: 1.6 })), ...npcs.map(n => ({ x: n.x, z: n.z, r: 2.5 }))]); newGrid(); // what each room of a dungeon is for\nconst NODE_LOOK = {"],
  ["buildCaves, buildQuarry,", "buildCaves, furnishCaves, buildQuarry,"], ["import { Inst as LandInst,", "import { newGrid, Inst as LandInst,"],
]);
