import fs from 'fs'; const ed = (f, R) => { let s = fs.readFileSync(f, 'utf8'); for (const [a, b] of R) { if (s.split(a).length !== 2) throw new Error(f + ': ' + s.split(a).length + ' ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, s); };
ed('src/village.js', [
  ["import { faceOf } from './people.js';", "import { carvedHead, faceOf } from './people.js';"],
  ["export function townsperson(id) {", `// the carved heads they wear, in the colours their own faces were painted in
const HEAD_OF = { maren: { head: 'fo', f: true, skin: 0xe0b090, hair: 0xb8b4ac, eye: 0x5a7f98 }, pip: { head: 'm', skin: 0xe6b48f, hair: 0x8a4a22, eye: 0x5a7a46 }, tobbin: { head: 'm', skin: 0xc98a62, hair: 0x4a3020, eye: 0x6a4a2a }, ysolde: { head: 'f', f: true, skin: 0xe2b896, hair: 0x5a3420, eye: 0x5a7a46 }, jory: { head: 'm', skin: 0xd9a07c, hair: 0x8a5a2c, eye: 0x4f7f9c } };
function faceless(pos, idx, joint) { // the corners without the old face and eyes: whole parts of the body, found by where they lie
  const n = pos.length / 3, par = [], key = new Map(), at = new Int32Array(n), top = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }; for (let i = 0; i < n; i++) { const k = Math.round(pos[i * 3] * 5e3) + ',' + Math.round(pos[i * 3 + 1] * 5e3) + ',' + Math.round(pos[i * 3 + 2] * 5e3); let c = key.get(k); if (c === undefined) { c = par.length; key.set(k, c); par.push(c); } at[i] = c; }
  for (let i = 0; i < idx.length; i += 3) { const a = top(at[idx[i]]); par[top(at[idx[i + 1]])] = a; par[top(at[idx[i + 2]])] = a; } const box = new Map();
  for (let i = 0; i < n; i++) { const c = top(at[i]); let b = box.get(c); if (!b) box.set(c, (b = [9, -9, 9, -9, 9, -9, true])); for (let k = 0; k < 3; k++) { b[k * 2] = Math.min(b[k * 2], pos[i * 3 + k]); b[k * 2 + 1] = Math.max(b[k * 2 + 1], pos[i * 3 + k]); } if (joint(i) !== 2) b[6] = false; }
  const off = (b) => b[6] && ((b[2] < 1.57 && b[3] > 1.8 && b[5] > 0.135) || (b[2] > 1.73 && b[3] < 1.8 && b[4] > 0.07 && b[0] > -0.062 && b[1] < 0.062)), I = []; let gone = 0; for (let i = 0; i < idx.length; i += 3) if (off(box.get(top(at[idx[i]])))) gone++; else I.push(idx[i], idx[i + 1], idx[i + 2]); return Uint16Array.from(I);
}
export function townsperson(id) {`],
  ["  const face = faceOf(id); for (let i = 0;", "  const joint = (i) => (W[i] > 127 ? J1[i] : J0[i]), old = pos.slice(); const face = faceOf(id); for (let i = 0;"],
  ["g.setIndex(new BufferAttribute(idx, 1));\n  if (!peopleMat)", "g.setIndex(new BufferAttribute(faceless(old, idx, joint), 1));\n  if (!peopleMat)"],
  ["m.receiveShadow = true; root.add(m); farther(m);", "m.receiveShadow = true; root.add(m); farther(m);\n  { const H = carvedHead(id, HEAD_OF[id]), h = new SkinnedMesh(H.geometry, H.material); h.bind(m.skeleton, new Matrix4()); h.boundingSphere = m.boundingSphere; h.receiveShadow = true; root.add(h); farther(h); }"],
]);
ed('src/people.js', [["G = dress(o, 'head ' + id); return { geometry: G.g, material: cloth(), size: SIZE };", "had = cache.get('head ' + id), G = dress(o, 'head ' + id); if (!had) { const a = G.g.attributes.position.array; for (let i = 0; i < a.length; i++) a[i] /= SIZE; } return { geometry: G.g, material: cloth() }; // these bodies are enlarged as a whole"]]);
