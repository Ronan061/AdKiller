// People, creatures and houses far away are drawn with fewer triangles. The lighter copies are made here from the full one, the first time somebody is far enough off, so they cost no download.
import { BufferAttribute, BufferGeometry } from 'three';
// melts together the points that lie in one little cell of the body and hang on the same joint. Colours and pictures stay on their own side of a seam, and the seam stays closed
// kept: the first n points (a face) are not melted, they have a thin version of their own
export function lighter(g, cell) {
  const kept = g.userData.kept, K = kept ? kept.n : 0;
  const A = g.attributes, p = A.position, n = p.count, x = g.index ? g.index.array : Uint32Array.from({ length: n }, (e, i) => i), J = A.skinIndex, W = A.skinWeight, uv = !!A.uv, side = new Int32Array(n), top = (i) => { while (side[i] !== i) i = side[i] = side[side[i]]; return i; };
  if (uv) { for (let i = 0; i < n; i++) side[i] = i; for (let i = 0; i < x.length; i += 3) { const a = top(x[i]); side[top(x[i + 1])] = a; side[top(x[i + 2])] = a; } for (let i = 0; i < n; i++) side[i] = top(i); }
  else if (!g.userData.smooth) { const c = A.color, w = A.glow, seen = new Map(); for (let i = 0; i < n; i++) { const k = ((c ? (Math.round(c.getX(i) * 31) << 10) | (Math.round(c.getY(i) * 31) << 5) | Math.round(c.getZ(i) * 31) : 0) << 1) | (w ? +(w.getX(i) > 0.5) : 0); if (!seen.has(k)) seen.set(k, seen.size); side[i] = seen.get(k); } }
  // one place for each cell: the point nearest to the middle of all that melt into it
  const ids = new Map(), at = new Int32Array(n), sum = []; for (let i = K; i < n; i++) { let b = 0, m = -1; if (W) for (let q = 0; q < 4; q++) { const v = W.getComponent(i, q); if (v > m) { m = v; b = J.getComponent(i, q); } } const k = ((Math.floor(p.getX(i) / cell) + 512) * 1048576 + (Math.floor(p.getY(i) / cell) + 512) * 1024 + Math.floor(p.getZ(i) / cell) + 512) * 64 + b; let c = ids.get(k); if (c === undefined) { c = sum.length; ids.set(k, c); sum.push([0, 0, 0, 0, -1, 1e9]); } at[i] = c; const s = sum[c]; s[0] += p.getX(i); s[1] += p.getY(i); s[2] += p.getZ(i); s[3]++; }
  const off = (i) => { const s = sum[at[i]]; return (p.getX(i) - s[0] / s[3]) ** 2 + (p.getY(i) - s[1] / s[3]) ** 2 + (p.getZ(i) - s[2] / s[3]) ** 2; }; for (let i = K; i < n; i++) { const s = sum[at[i]], d = off(i); if (d < s[5]) { s[5] = d; s[4] = i; } }
  const made = new Map(), from = [], near = [], place = (i) => { const k = at[i] * n + side[i], v = made.get(k), r = sum[at[i]][4], d = (p.getX(i) - p.getX(r)) ** 2 + (p.getY(i) - p.getY(r)) ** 2 + (p.getZ(i) - p.getZ(r)) ** 2; if (v === undefined) { made.set(k, from.length); from.push([r, i]); near.push(d); return from.length - 1; } if (d < near[v]) { near[v] = d; from[v][1] = i; } return v; };
  const I = [], had = new Set(); for (let i = 0; i < x.length; i += 3) { if (x[i] < K) continue; const a = at[x[i]], b = at[x[i + 1]], c = at[x[i + 2]]; if (a === b || b === c || a === c) continue; const s = a < b && a < c ? [a, b, c] : b < c ? [b, c, a] : [c, a, b], k = (s[0] * 65536 + s[1]) * 65536 + s[2]; if (had.has(k)) continue; had.add(k); I.push(place(x[i]), place(x[i + 1]), place(x[i + 2])); }
  if (kept) { const own = new Map(); for (const i of kept.idx) { if (!own.has(i)) { own.set(i, from.length); from.push([i, i]); } I.push(own.get(i)); } }
  const o = new BufferGeometry(), m = from.length; for (const k in A) { const e = A[k], s = e.itemSize, src = e.array, a = new src.constructor(m * s), w = k === 'position' || k === 'skinIndex' || k === 'skinWeight' ? 0 : 1; for (let i = 0; i < m; i++) { const f = from[i][w] * s; for (let q = 0; q < s; q++) a[i * s + q] = src[f + q]; } o.setAttribute(k, new BufferAttribute(a, s, e.normalized)); }
  o.setIndex(new BufferAttribute(new (m > 65535 ? Uint32Array : Uint16Array)(I), 1)); o.boundingSphere = g.boundingSphere; o.boundingBox = g.boundingBox; return o;
}
const STEPS = [[12, 0.05], [27, 0.1]]; let made = 0;
// hangs on the mesh and picks the copy for the next picture; size: how big the creature is beside a grown man
export function farther(mesh, size = 1, fine = 1) { // fine: below 1 for a body with thin legs
  const full = mesh.geometry; if (!full || full.index && full.index.count < 1200) return mesh; const own = full.userData, old = mesh.onBeforeRender;
  mesh.onBeforeRender = function (r, scene, cam, ...more) {
    old.call(this, r, scene, cam, ...more); const e = this.matrixWorld.elements, c = cam.matrixWorld.elements, d = Math.hypot(e[12] - c[12], e[13] - c[13], e[14] - c[14]) / size, L = own.lighter || (own.lighter = []), now = this.geometry === full ? 0 : L.indexOf(this.geometry) + 1; let k = 0; while (k < STEPS.length && d > STEPS[k][0] * (k < now ? 0.92 : 1)) k++;
    if (k === now) return; if (k && !L[k - 1]) { const t = performance.now(); if (t - made < 40) return; made = t; L[k - 1] = lighter(full, STEPS[k - 1][1] * size * fine); } this.geometry = k ? L[k - 1] : full;
  }; return mesh;
}
