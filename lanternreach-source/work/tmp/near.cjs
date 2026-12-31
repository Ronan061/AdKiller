const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/nature.js', [
  ["[1.3, 0.93, 2, 0], [1.9, 0.76, 5, 1]] })", "[1.14, 0.97, 3, -2], [1.9, 0.76, 5, 1]] })"],
  ["if (k % every !== from) continue;", "if (from < 0 ? k % every === -from : k % every !== from) continue; // below nought: all but that one"],
  ["pick = lod ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6];", "pick = lod > 1 ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6]; // from the middle on the trunk is the same, only with fewer sides"],
  ["Q[i] * (lod && !i ? 0.85 : 1)), [9, 5, 4][lod], 'oak', (p) => mix(1.5, 0.85, clamp(p[1] / 6)), { flare: lod ? 0 : 0.6 });", "Q[i] * (lod > 1 && !i ? 0.85 : 1)), [9, 7, 4][lod], 'oak', (p) => mix(1.5, 0.85, clamp(p[1] / 6)), { flare: lod > 1 ? 0 : 0.6 });"],
  ["lod ? [w, w * 0.7, 0.03] :", "lod ? [w * 1.18, w * 0.74, 0.03] :"], ["w * 0.5, 0.03], lod ? 3 : 6, 'oak', 1.05);", "w * 0.5, 0.03], lod ? 4 : 6, 'oak', 1.05);"],
  ["S.tube(lod ? [T[0], T[3], T[5]] : T, lod ? [0.25, 0.14, 0.02] : [0.31, 0.22, 0.18, 0.14, 0.08, 0.02], [8, 5, 3][lod], 'pale', (p) => (p[1] < 0.3 ? 0.75 : 1.2), { flare: lod ? 0 : 0.35,", "S.tube(lod > 1 ? [T[0], T[3], T[5]] : T, lod > 1 ? [0.25, 0.14, 0.02] : [0.31, 0.22, 0.18, 0.14, 0.08, 0.02], [8, 6, 3][lod], 'pale', (p) => (p[1] < 0.3 ? 0.75 : 1.2), { flare: lod > 1 ? 0 : 0.35,"],
  // houses and other fixed things in the far shadows
  ["let fars = null;", "const solids = []; export const shadeFar = (m) => { solids.push(m); return m; }; // a fixed thing (a house) whose shadow is to be seen from afar too\nlet fars = null;"],
  ["F.todo = lands.filter(", "F.todo = solids.filter((m) => { if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateWorldMatrix(true, false); const b = m.geometry.boundingSphere; FAR_MID.copy(b.center).applyMatrix4(m.matrixWorld); return Math.hypot(FAR_MID.x - x, FAR_MID.z - z) - b.radius < FAR_R * 1.3; }).concat(lands.filter("],
  ["- L.r < FAR_R * 1.3);  F.all", "- L.r < FAR_R * 1.3)); F.all"],
  ["for (const L of some) { let o = F.own.get(L);", "for (const L of some) { let o = F.own.get(L); if (L.isMesh) { if (!o) { o = new Mesh(L.geometry, F.solid); o.frustumCulled = false; F.own.set(L, o); } o.matrixWorld.copy(L.matrixWorld); F.scene.add(o); continue; }"],
  ["fars.scene.matrixWorldAutoUpdate = false; }", "fars.solid = fars.mat.clone(); fars.solid.uniforms = { r, u }; fars.solid.vertexShader = fars.mat.vertexShader.replace('* instanceMatrix ', ''); fars.solid.fragmentShader = 'varying float vH; void main() { gl_FragColor = vec4( 1.0, vH, 0.0, 1.0 ); }'; fars.scene.matrixWorldAutoUpdate = false; }"],
  ["const FAR_CLEAR = new Color();", "const FAR_CLEAR = new Color(), FAR_MID = new Vector3();"],
]);
let s = fs.readFileSync('src/nature.js', 'utf8'); if (!/import \{[^}]*\bMesh\b[^}]*\} from 'three'/.test(s)) s = s.replace("Vector4, Camera,", "Vector4, Camera, Mesh,"); fs.writeFileSync('src/nature.js', s);
edit('src/village.js', [["colorWrite: false, depthWrite: false })); caster.castShadow = true;", "colorWrite: false, depthWrite: false })); caster.castShadow = true; shadeFar(caster);"]]);
let v = fs.readFileSync('src/village.js', 'utf8'); const i = v.indexOf('import '); v = v.slice(0, i) + "import { shadeFar } from './nature.js';\n" + v.slice(i); fs.writeFileSync('src/village.js', v);
edit('src/farm.js', [["import { addLod, banded } from './nature.js';", "import { addLod, banded, shadeFar } from './nature.js';"], ["o.castShadow = o.receiveShadow = true; if (made[1])", "o.castShadow = o.receiveShadow = true; if (s * o.geometry.attributes.position.count > 0) shadeFar(o); if (made[1])"]]);
