const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/caves.js', [
  ["    c.look = makeCavern(c, {", "    c.kit = kit; c.look = makeCavern(c, {"],
  ["export const caveMargin = ", `/* What each room is for (rooms.js) takes the place of the camp things strewn about before. Called when creatures, people and quest things all have their places: nothing is put on top of them.
   It has random numbers of its own, the same for every player, so nothing else in the world moves. keep: [{x, z, r}] what must stay free */
export function furnishCaves(colliders, keep) {
  const gone = new Set(), fresh = [];
  for (const c of CAVES) {
    const plan = ROOMS[c.id]; if (!plan || !c.kit) continue; const R = rng(977 + CAVES.indexOf(c) * 41), camp = c.id === 'warren' || c.id === 'burrow', out = new Set(camp ? ['junk', 'crate'] : ['tent', 'junk', 'crate', 'coffin', 'banner']);
    for (let i = c.kit.length - 1; i >= 0; i--) if (out.has(c.kit[i][0])) { gone.add(c.kit[i][1] + ',' + c.kit[i][2]); c.kit.splice(i, 1); }
    const taken = [...c.cols.map(p => ({ x: p.x, z: p.z, r: p.r * 1.4 })), ...c.torches.map(p => ({ x: p.x, z: p.z, r: 0.7 })), ...c.kit.map(e => ({ x: e[1], z: e[2], r: e[0] === 'throne' ? 4.5 : 1.6 })), ...keep.filter(k => Math.abs(k.x - c.cx) < c.R + 20 && Math.abs(k.z - c.cz) < c.R + 20), { x: c.exit.x, z: c.exit.z, r: 6 }, { x: c.arrive.x, z: c.arrive.z, r: 5 }];
    const lane = (x, z) => { let q = 1e9; for (const s of c.seg) { const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / (dx * dx + dz * dz))); q = Math.min(q, Math.hypot(x - s.ax - dx * t, z - s.az - dz * t)); } return q; };
    for (const [no, list] of Object.entries(plan)) {
      const o = c.circ[no]; if (!o) continue; const todo = list.split(' ').flatMap(e => { const [w, n = 1] = e.split('*'); return Array(+n).fill(w); }).sort((a, b) => roomSize(b) - roomSize(a)), a0 = R() * 6.283;
      todo.forEach((w, i) => { const s = roomSize(w), mid = o.r > 14 && i % 2 === 1;
        for (let t = 0; t < 40; t++) { const a = a0 + (i / todo.length) * 6.283 + (t % 2 ? -1 : 1) * Math.ceil(t / 2) * 0.16, q = (mid ? o.r * 0.6 : o.r - s - 0.9) - (t > 20 ? 1.5 : 0), x = o.x + Math.cos(a) * q, z = o.z + Math.sin(a) * q; if (q < 1 || margin(c, x, z) < s + 0.35 || lane(x, z) < s + 1.7 && lane(x, z) < o.r * 0.5 || taken.some(k => Math.hypot(k.x - x, k.z - z) < k.r + s + 0.25)) continue;
          const ry = Math.atan2(o.x - x, o.z - z) + (R() - 0.5) * 0.28; c.kit.push([w, x, z, caveFloor(x, z), ry]); taken.push({ x, z, r: s }); fresh.push(...roomBlocks(w, x, z, ry)); break; } });
    }
  }
  for (let i = colliders.length - 1; i >= 0; i--) if (colliders[i].x > CAVE_X0 && gone.has(colliders[i].x + ',' + colliders[i].z)) colliders.splice(i, 1); colliders.push(...fresh);
}
export const caveMargin = `],
]);
edit('src/cavern.js', [
  ["ry: what === 'tent' ? a :", "ry: what === 'tent' || roomSize(what) ? a :"],
  ["if (LAMP[what]) lamp(x, y + 1.2, z, 7, LAMP[what] * 1.2, what === 'crystal' ? GL : T); }", "if (LAMP[what]) lamp(x, y + 1.2, z, 7, LAMP[what] * 1.2, what === 'crystal' ? GL : T); const m = ROOM_LAMP[what]; if (m) lamp(x, y + m[0] * roomScale(what), z, 9, m[2] * 1.3, m[1]); }"],
  ["...K.kit.map((e) => ({ x: e[1], z: e[2] }))].some((e) => Math.hypot(e.x - x, e.z - z) < 2.6)", "...K.kit.map((e) => ({ x: e[1], z: e[2], q: roomSize(e[0]) }))].some((e) => Math.hypot(e.x - x, e.z - z) < Math.max(2.6, (e.q || 0) + 0.8))"],
  [": THINGS[o.what])(k, a); k.normals();", ": THINGS[o.what])(k, a); if (!o.trim && roomSize(o.what)) { const s = roomScale(o.what); for (const v of k.v) v.p = mul(v.p, s); for (const f of k.fires || []) { f[0] = mul(f[0], s); f[1] *= s; } } k.normals();"],
  ["/^(candles|coffin|shelf|tomb|ring)$/.test(o.what)", "/^(candles|coffin|shelf|tomb|ring|[A-Z].*)$/.test(o.what)"],
]);
let r = fs.readFileSync('src/rooms.js', 'utf8'); r = r.replace("export const roomSize = (w) => SIZE[w] * roomScale(w);", "export const roomSize = (w) => (SIZE[w] || 0) * roomScale(w);"); fs.writeFileSync('src/rooms.js', r);
