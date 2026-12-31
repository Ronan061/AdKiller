import fs from 'fs'; const ed = (f, R) => { let s = fs.readFileSync(f, 'utf8'); for (const [a, b] of R) { if (s.split(a).length !== 2) throw new Error(f + ': ' + s.split(a).length + ' ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, s); };
ed('src/people.js', [
  ["let bytes = null; const pieces = {};\n", `let bytes = null; const pieces = {};
// The carved heads and eyes (heads-assets.js): no picture, a colour at every corner. slot: whose colour it is mixed with, 0 the skin, 1 the hair, 2 nobody, 3 the iris
let carved = null; const SKIN_TONE = [2.05, 2.3, 2.32];
function carvedPiece(name) {
  const B = carved || (carved = unzip(HEADS_PACK, HEADS_SIZE)), [start, n, m] = HEADS[name]; let o = start; const u16 = (k) => { const a = new Uint16Array(k); let v = 0; for (let i = 0; i < k; i++) { const z = B[o + i] | (B[o + k + i] << 8); v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; a[i] = v; } o += k * 2; return a; }, u8 = () => { const a = B.subarray(o, o + n); o += n; return a; };
  const X = [u16(n), u16(n), u16(n)], C = [u8(), u8(), u8()], slot = u8(), idx = u16(m), p = new Float32Array(n * 3), q = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = [-0.16, 1.5, -0.16][k] + X[k][i] / 2e4; col[i * 3 + k] = (C[k][i] / 255) ** 2 * 2 * (slot[i] || name === 'eyes' ? 1 : SKIN_TONE[k]); } uv[i * 2] = 0.44; uv[i * 2 + 1] = 0.94; }
  for (let i = 0; i < m; i += 3) { const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3], u = [0, 1, 2].map((k) => p[b + k] - p[a + k]), v = [0, 1, 2].map((k) => p[c + k] - p[a + k]), w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const e of [a, b, c]) for (let k = 0; k < 3; k++) q[e + k] += w[k]; }
  for (let i = 0; i < n * 3; i += 3) { const l = Math.hypot(q[i], q[i + 1], q[i + 2]) || 1; q[i] /= l; q[i + 1] /= l; q[i + 2] /= l; }
  return { n, p, q, uv, idx, sl: null, bone: 'head', mirror: 0, sheen: 0, col, slot };
}
const FACETS = /^(head|hair|beard|hand)_|^moustache/; // cut into flat planes
`],
  ["if (pieces[name]) return pieces[name]; if", "if (pieces[name]) return pieces[name]; if (HEADS[name]) return (pieces[name] = carvedPiece(name)); if"],
  ["c = [0.0355 * s, HEAD[1] + 0.1345, HEAD[2] + 0.0765], k = 1 + face.eye;", "c = [0.0388 * s, HEAD[1] + 0.127, HEAD[2] + 0.0686], k = 1;"],
  ["A[v * 4 + q] = c16(P.col ? P.col[i * 3 + q] : t.a[q]); C[v * 4 + q] = c16(P.col ? P.col[i * 3 + q] : t.b[q]); }", "const own = P.col ? P.col[i * 3 + q] * (P.slot ? tint(t, P.slot[i], q) : 1) : 0; A[v * 4 + q] = c16(P.col ? own : t.a[q]); C[v * 4 + q] = c16(P.col ? own : t.b[q]); } C[v * 4 + 3] = facet ? 65535 : 0;"],
  ["hand = t.name.startsWith('hand_');\n", "hand = t.name.startsWith('hand_'), facet = FACETS.test(t.name);\n"],
  ["function dress(o, key) {", "const tint = (t, slot, q) => (slot === 0 ? t.a[q] : slot === 2 && !t.glow ? 1.6 : t.b[q]);\nfunction dress(o, key) {"],
  ["attribute vec4 dyeA, dyeB; varying vec4 vDyeA; varying vec3 vDyeB;\\n'", "attribute vec4 dyeA, dyeB; varying vec4 vDyeA; varying vec3 vDyeB; varying float vFacet;\\n'"],
  ["vDyeA = dyeA; vDyeB = dyeB.rgb;'", "vDyeA = dyeA; vDyeB = dyeB.rgb; vFacet = dyeB.a;'"],
  ["'varying vec4 vDyeA; varying vec3 vDyeB;\\n' + sh.fragmentShader", "'varying vec4 vDyeA; varying vec3 vDyeB; varying float vFacet;\\n' + sh.fragmentShader"],
  ["1.0 - dot( wearT, wearT ) ) ) ) );'", "1.0 - dot( wearT, wearT ) ) ) ) ); vec3 cutN = cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ); if ( vFacet > 0.5 && dot( cutN, cutN ) > 0.0 ) normal = normalize( mix( normal, normalize( cutN ), 0.88 ) );'"],
]);
let s = fs.readFileSync('src/people.js', 'utf8'); const l = s.split('\n').findIndex((x) => x.includes("from './people-assets.js'")); s = s.split('\n'); s.splice(l + 1, 0, "import { HEADS, HEADS_PACK, HEADS_SIZE } from './heads-assets.js';"); fs.writeFileSync('src/people.js', s.join('\n'));
ed('src/crowd.js', [[".replace('vDyeA = dyeA; vDyeB = dyeB.rgb;', `vDyeA = dyeA; vDyeB = dyeB.rgb; ", ".replace('vDyeA = dyeA; vDyeB = dyeB.rgb;', `vDyeA = dyeA; vDyeB = dyeB.rgb; "]]);
// Hollowmere's five: their own old face and eyes come off, the carved ones go on
ed('src/people.js', [["function grip(bone,", `export function carvedHead(id, look) { // a mesh for a body that has clothes of its own; same joints: 1 the body, 2 the head
  const o = { h: hash(id), face: traits(id), f: look.f, hat: null, L: [['head_' + look.head, look.skin, look.hair], ['eyes', 0xffffff, look.eye, 0]] }, G = dress(o, 'head ' + id); return { geometry: G.g, material: cloth(), size: SIZE };
}
function grip(bone,`]]);
