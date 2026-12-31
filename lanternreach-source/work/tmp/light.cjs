const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b, many] of L) { const n = s.split(a).length - 1; if (many ? !n : n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.split(a).join(b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/caves.js', [
  ["const lane = (x, z) => { let q = 1e9;", "const lane = (x, z, wide) => { let q = 1e9;"], ["z - s.az - dz * t)); } return q; };\n    for (const [no", "z - s.az - dz * t) - (wide ? s.hw : 0)); } return q; }; // wide: from the edge of the way, where the frames of the tunnels stand\n    for (const [no"],
  ["lane(x, z) < s + 1.7 ||", "lane(x, z) < s + 1.7 || !mid && lane(x, z, true) < s + 0.3 ||"],
  ["export const caveAir = ", "// the colour of the air in each kind of dungeon, after Unreal's fog: [the dark at the end of a hall, the light that falls on people and creatures]\nconst AIR = { earth: [.10, .065, .04], ice: [.10, .17, .24], crypt: [.07, .055, .085], water: [.03, .12, .15], bog: [.055, .09, .03], mud: [.09, .06, .035], temple: [.15, .105, .05], bone: [.08, .085, .065], sand: [.17, .10, .05], amber: [.15, .085, .02], dark: [.04, .032, .07] }, airs = new Map();\nexport const caveTone = c => { const k = AIR[c && c.pal] ? c.pal : 'earth'; if (!airs.has(k)) { const f = AIR[k], m = Math.max(...f); airs.set(k, { air: new THREE.Color(...f.map(v => v * 0.12)), sky: new THREE.Color(...f.map(v => 0.5 + 0.5 * v / m)), ground: new THREE.Color(...f.map(v => 0.035 + 0.02 * v / m)) }); } return airs.get(k); };\nexport const caveAir = "],
]);
edit('src/cavern.js', [
  ["tint = mix3(warm, [1, 0.92, 0.82], 0.3)", "tint = mix3(warm, [1, 0.92, 0.82], 0.5)"],
  ["lamp(t.x, t.y + 0.5, t.z, 20, 2.5, T); }", "lamp(t.x, t.y + 0.5, t.z, 20, 2.5, T); }\n    if (!c.open) lamp(c.exitRoom.x, K.floor(c.exitRoom.x, c.exitRoom.z) + 3.5, c.exitRoom.z + 1, 15, 1.7, [0.75, 0.86, 1]); // daylight falls in at the way out"],
]);
edit('src/main.js', [
  ["  const u = underK(), inside = player.x > CAVE_X0 && !(selOpen && selModel);\n", "  const u = underK(), inside = player.x > CAVE_X0 && !(selOpen && selModel), TONE = u > 0 ? caveTone(inside ? caveAt(player.x, player.z) : (tubeOf(player.x, player.z) || { tb: {} }).tb.c) : null, CAVE_AIR = u > 0 ? TONE.air : HEMI_SKY, CAVE_SKY = u > 0 ? TONE.sky : HEMI_SKY, CAVE_GND = u > 0 ? TONE.ground : HEMI_GND;\n"],
  ["const CAVE_AIR = new THREE.Color(0x17110d), HEMI_SKY", "const HEMI_SKY"], [", CAVE_SKY = new THREE.Color(0xffdcb4), CAVE_GND = new THREE.Color(0x3a2a1c);", ";"], ["TUBE_H, PORTALS, caveAir }", "TUBE_H, PORTALS, caveAir, caveTone }"],
]);
