const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); for (const [a, b] of L) { if (s.split(a).length !== 2) throw new Error(f + ' not once: ' + a.slice(0, 70)); s = s.replace(a, () => b); } fs.writeFileSync(f, s); };
edit('src/world.js', [
 ["function groundColorD(x, z, out) {", `// Dec 31: ROAD < 0: the land as it is. 0 and 1: as if there were no road, or road everywhere; the ground's paint chooses between those two dot by dot (roadMap), so a road's edge no longer follows the corners of the land
let ROAD = -1; const roadless = (x, z, out) => { ROAD = 0; groundColor(x, z, out); ROAD = -1; return out; }, allRoad = (x, z, out) => { ROAD = 1; groundColor(x, z, out); ROAD = -1; return out; };
const RD = 6; // the map holds distances up to 6 m
function roadMap() {
  const q = 1.25, B = 7; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of PATHS) for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } x0 -= 10; z0 -= 10;
  const w = Math.ceil((x1 + 10 - x0) / q), h = Math.ceil((z1 + 10 - z0) / q), d = new Uint8Array(w * h).fill(255), had = new Uint8Array(w * h);
  for (const p of PATHS) for (let n = 1; n < p.length; n++) { const [ax, az] = p[n - 1], [bx, bz] = p[n], ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez || 1; for (let j = Math.floor((Math.min(az, bz) - B - z0) / q); j <= (Math.max(az, bz) + B - z0) / q; j++) for (let i = Math.floor((Math.min(ax, bx) - B - x0) / q); i <= (Math.max(ax, bx) + B - x0) / q; i++) { const k = j * w + i; if (i < 0 || j < 0 || i >= w || j >= h || had[k]) continue; const x = x0 + (i + 0.5) * q, z = z0 + (j + 0.5) * q, t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / l2)); if ((x - ax - ex * t) ** 2 + (z - az - ez * t) ** 2 > B * B) continue; had[k] = 1; d[k] = Math.min(255, Math.round(pathDist(x, z) / RD * 255)); } }
  const t = new THREE.DataTexture(d, w, h, THREE.RedFormat, THREE.UnsignedByteType); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return { t, box: new THREE.Vector4(x0, z0, 1 / (w * q), 1 / (h * q)) };
}
function groundColorD(x, z, out) {`],
 ["const pd = pathDistD(x, z); if (pd < 3.2) out.lerp(cPath, (1 - sm(1.2, 3.2, pd)) * (0.82 + n * 0.18));", "const pd = ROAD < 0 ? pathDistD(x, z) : 0; if (pd < 3.2 && ROAD) out.lerp(cPath, (1 - sm(1.2, 3.2, pd)) * (0.82 + n * 0.18));"],
 ["sh.uniforms.uTA = TUBE_UNI.uTA; sh.uniforms.uTB = TUBE_UNI.uTB;\n    sh.vertexShader = 'varying vec3 vTw;", "sh.uniforms.uTA = TUBE_UNI.uTA; sh.uniforms.uTB = TUBE_UNI.uTB; sh.uniforms.uRoad = { value: roads.t }; sh.uniforms.uRoadBox = { value: roads.box };\n    sh.vertexShader = 'varying vec3 vTw;"],
 ["const size = EXT * 2, TILES = 35,", "const roads = roadMap(), size = EXT * 2, TILES = 35,"],
 ["color: groundColor, one: () => new THREE.Color()", "color: groundColor, road: { near: (x, z) => pathDist(x, z) < 9, without: roadless, only: allRoad }, one: () => new THREE.Color()"],
]);
edit('src/pieces.js', [
 ["export function pieces({ height, drop, color, one,", "export function pieces({ height, drop, color, road, one,"],
 ["c: new Float32Array(g.attributes.position.count * 3), i: 0 }", "c: new Float32Array(g.attributes.position.count * 3), r: new Uint16Array(g.attributes.position.count * 4), i: 0 }"],
 ["color(x, z, c); j.c[i * 3]", "const by = road.near(x, z); if (by) { road.only(x, z, c); put(j.r, i, c); road.without(x, z, c); } else { color(x, z, c); put(j.r, i, c); } j.c[i * 3]"],
 ["  const c = one();", "  const c = one(), put = (r, i, c) => { r[i * 4] = Math.min(65535, c.r * 1.12 * 32767); r[i * 4 + 1] = Math.min(65535, c.g * 1.12 * 32767); r[i * 4 + 2] = Math.min(65535, c.b * 1.12 * 32767); }; // the colour the road has here, halved so that it fits\n "],
 ["j.g.setAttribute('color', new BufferAttribute(j.c, 3));", "j.g.setAttribute('color', new BufferAttribute(j.c, 3)); j.g.setAttribute('aRoad', new BufferAttribute(j.r, 4, true));"],
]);
let s = fs.readFileSync('src/nature.js', 'utf8'); const a = s.indexOf('function groundMaterial(m) {'), b = s.indexOf("customProgramCacheKey = () => 'ground5'", a); let g = s.slice(a, b); const rep = (x, y) => { if (g.split(x).length !== 2) throw new Error('ground not once: ' + x.slice(0, 60)); g = g.replace(x, () => y); };
rep("vec3 vc = vColor.rgb; float gr", `float way = texture2D( uRoad, ( vTw.xz - uRoadBox.xy ) * uRoadBox.zw ).r * 6.0 + ( dA.g - 0.5 ) * 0.7; // metres to the middle of the nearest road, a little ragged
      land = mix( vRoad * 2.0, vColor.rgb, smoothstep( 1.2, 3.2, way ) );
      vec3 vc = land; float gr`);
rep("/ max( vColor.rgb, vec3( 0.001 ) ) * t", "/ max( land, vec3( 0.001 ) ) * t"); rep("vec3 vq = max( vColor.rgb, vec3( 0.001 ) )", "vec3 vq = max( land, vec3( 0.001 ) )");
rep("` + sh.fragmentShader.slice(b); };", "` + sh.fragmentShader.slice(b).replace('#include <color_fragment>', 'diffuseColor.rgb *= land;'); sh.fragmentShader = 'uniform sampler2D uRoad; uniform vec4 uRoadBox; varying vec3 vRoad; vec3 land;\\n' + sh.fragmentShader; sh.vertexShader = 'attribute vec4 aRoad; varying vec3 vRoad;\\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\\n vRoad = aRoad.rgb;'); };");
s = s.slice(0, a) + g + s.slice(b).replace("'ground5'", "'ground6'"); fs.writeFileSync('src/nature.js', s);
