// Dec 30: cliffs. The four rock faces of the Unreal version, slimmed in Blender (work/blender), stand where a hill is too steep to hold its earth: the same rule as there.
// They come from a file of their own once the title is up, and only after every creature, person and quest thing has its place, so nothing moves. Nothing of them is solid before they can be seen.
import { BufferGeometry, BufferAttribute, DataTexture, MeshLambertMaterial, RGBAFormat, UnsignedByteType, NoColorSpace, LinearFilter, LinearMipmapLinearFilter, Color } from 'three';
import { groundTex, banded, addLod } from './nature.js';
const STEP = 12, SPAN = 5, sm = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const rnd = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 2147483647 - 1640531527 % 65536); h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const patchy = (x, z, size) => { x /= size; z /= size; const i = Math.floor(x), j = Math.floor(z), u = sm(0, 1, x - i), v = sm(0, 1, z - j), a = rnd(i, j, 78), b = rnd(i + 1, j, 78), c = rnd(i, j + 1, 78), d = rnd(i + 1, j + 1, 78); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };

// where they stand: [x, y, z, turn, size, height, colour, which]
export function cragSpots({ hAt, rect, ok, colour, least }) {
  const out = []; let steep = 0;
  for (let j = Math.floor(rect[1] / STEP); j <= rect[3] / STEP; j++) for (let i = Math.floor(rect[0] / STEP); i <= rect[2] / STEP; i++) {
    const x = (i + rnd(i, j, 1)) * STEP, z = (j + rnd(i, j, 2)) * STEP, fx = hAt(x - SPAN, z) - hAt(x + SPAN, z), fz = hAt(x, z - SPAN) - hAt(x, z + SPAN), k = Math.hypot(fx, fz) / (2 * SPAN);
    if (k < 0.3) continue; const L = least(x, z); if (k < L) continue; steep++; const lot = (L < 0.6 ? 0.3 : 0.12) + 0.75 * sm(0.42, 0.66, patchy(x, z, 58)); if (rnd(i, j, 3) > lot + 0.9 * sm(1.1, 1.8, k)) continue;
    const y = hAt(x, z); if (y < 0.6) continue; const big = (0.65 + 0.75 * rnd(i, j, 4)) * Math.max(L < 0.6 ? 0.62 : 0.8, Math.min(1.7, k)); if (!ok(x, z, big)) continue;
    const foot = hAt(x + fx / (k * 2 * SPAN) * 4.2 * big, z + fz / (k * 2 * SPAN) * 4.2 * big), Y = Math.min(y - 0.9 * big, foot + 1.5 * big); // it grows out of the hill: its foot goes into the ground in front
    out.push([x, Y, z, Math.atan2(fx, fz) + 0.52 * (rnd(i, j, 5) - 0.5), big, big * (0.85 + 0.3 * rnd(i, j, 6)), colour(x, z, rnd(i, j, 7)), Math.floor(rnd(i, j, 8) * 4)]); // the open face looks downhill
  }
  out.steep = steep; return out;
}
// what stops a walker and the camera; rock that is buried in the hill stops nobody
export function cragFeet(s, feet, hAt) {
  const c = Math.cos(s[3]), n = Math.sin(s[3]), out = []; for (const [x, z, r, top] of feet[s[7]]) { const X = s[0] + (x * c + z * n) * s[4], Z = s[2] + (z * c - x * n) * s[4], y1 = s[1] + top * s[5]; if (hAt(X, Z) < y1 - 0.5) out.push({ x: X, z: Z, r: r * s[4] * 0.94, y0: s[1] - 4, y1 }); } return out;
}
const bytes = (s, A) => { const b = atob(s), d = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) d[i] = b.charCodeAt(i); return new A(d.buffer); };
function shape(g) {
  const o = new BufferGeometry(), p = bytes(g.p, Int16Array), n = bytes(g.n, Int8Array), f = new Float32Array(p.length); for (let i = 0; i < p.length; i++) f[i] = p[i] / 1000;
  o.setAttribute('position', new BufferAttribute(f, 3)); o.setAttribute('normal', new BufferAttribute(Float32Array.from(n, v => v / 127), 3)); o.setAttribute('uv', new BufferAttribute(bytes(g.u, Uint16Array), 2, true)); o.setIndex(new BufferAttribute(bytes(g.i, Uint16Array), 1)); o.computeBoundingSphere(); return o;
}
const sheet = src => new Promise((done, no) => { const i = new Image(); i.onerror = no; i.onload = () => { const c = document.createElement('canvas'), w = c.width = c.height = i.width, g = c.getContext('2d', { willReadFrequently: true }); g.translate(0, w); g.scale(1, -1); g.drawImage(i, 0, 0); // v runs up the picture
  const t = new DataTexture(new Uint8Array(g.getImageData(0, 0, w, w).data.buffer), w, w, RGBAFormat, UnsignedByteType); t.colorSpace = NoColorSpace; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; done(t); }; i.src = src; });
function face(N, C) {
  const m = new MeshLambertMaterial({ map: groundTex });
  m.onBeforeCompile = sh => {
    sh.uniforms.cragN = { value: N }; sh.uniforms.cragC = { value: C };
    sh.vertexShader = 'varying vec3 vRp; varying mat3 vRm;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { mat3 q = mat3( instanceMatrix ); vRp = ( instanceMatrix * vec4( transformed, 1.0 ) ).xyz; vRm = mat3( q[0] / dot( q[0], q[0] ), q[1] / dot( q[1], q[1] ), q[2] / dot( q[2], q[2] ) ); }`);
    // the baked shape gives the light; the stone of the land's own sheet gives the grain, from three sides; moss, snow or dust lies on top, as on every other rock
    sh.fragmentShader = 'uniform sampler2D cragN; uniform sampler2D cragC; varying vec3 vRp; varying mat3 vRm;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec3 cn = normalize( vRm * ( texture2D( cragN, vMapUv ).xyz * 2.0 - 1.0 ) ); vec2 cc = texture2D( cragC, vMapUv ).rg; float wide, fine;
      { vec3 w = pow( abs( cn ), vec3( 5.0 ) ); w /= w.x + w.y + w.z; vec3 p = vRp * 0.21; vec4 hi = texture2D( map, p.xz ), fi = texture2D( map, ( p.xz + p.yy ) * 3.7 ); wide = hi.g; fine = fi.g; float t = texture2D( map, p.zy ).b * w.x + hi.b * w.y + texture2D( map, p.xy + 0.37 ).b * w.z;
        float bed = 0.93 + 0.14 * sin( vRp.y * 2.3 + 2.0 * wide ); diffuseColor.rgb *= ( 0.62 + 1.35 * t + 0.4 * ( fi.r - 0.5 ) ) * bed * mix( 0.5, 1.0, smoothstep( 0.1, 0.85, cc.r ) ) * ( 0.92 + 0.3 * cc.g ); }`).replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 c = vColor.rgb; float lum = dot( c, vec3( 0.3, 0.59, 0.11 ) ), warm = c.r - c.b, top = smoothstep( 0.6, 0.86, cn.y + 0.35 * ( wide - 0.5 ) );
        vec3 cover = lum > 0.36 && warm < 0.09 ? vec3( 0.86, 0.9, 0.95 ) : warm > 0.07 ? c * 1.3 + vec3( 0.03, 0.02, 0.0 ) : vec3( 0.2, 0.29, 0.08 ) * ( 0.6 + fine );
        diffuseColor.rgb = mix( diffuseColor.rgb, cover, top * ( warm > 0.07 ? 0.4 : 0.75 ) ); }`).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize( ( viewMatrix * vec4( cn, 0.0 ) ).xyz );');
  }; m.customProgramCacheKey = () => 'crag2'; return m;
}
export const CRAGS = { spots: [], state: 'no', steep: 0, solid: 0, ms: 0 };
export function openCrags(file, k) { // k: { Inst, scene, hAt, rect, ok, colour, colliders, occl, warm, done }
  if (CRAGS.state !== 'no') return; CRAGS.state = 'asked'; const s = document.createElement('script'); s.src = file; s.async = true; s.onerror = () => { CRAGS.state = 'no'; s.remove(); CRAGS.again = performance.now() + 20000; };
  s.onload = async () => { try { const D = window.__LRC; window.__LRC = null; const [N, C] = await Promise.all([sheet(D.N), sheet(D.C)]), rest = () => new Promise(r => setTimeout(r, 0)), t0 = performance.now(); const geo = D.g.map(([a, b]) => [shape(a), shape(b)]); await rest(); const spots = cragSpots(k); CRAGS.steep = spots.steep; await rest();
      const BAND = [[0, 0, 62, 70], [62, 70, 160, 172]], mat = BAND.map((b, i) => banded(face(N, C), b, i ? {} : { see: 7 })), cells = [];
      for (let q = 0; q < 4; q++) { const L = new k.Inst(k.scene, geo[q][0], mat[0], 64, true, 172); L.list = spots.filter(e => e[7] === q).map(e => e.slice(0, 7)); if (!L.list.length) continue; L.build(); for (const m of new Set(L.map.map(e => e[0]))) { m.receiveShadow = true; m.boundingSphere.radius += 12; cells.push(m); } addLod(L, geo[q], i => mat[i], BAND); await rest(); }
      for (const e of spots) { const f = cragFeet(e, D.f, k.hAt); k.colliders.push(...f); k.occl.push(...f.map(o => ({ ...o }))); CRAGS.solid += f.length; }
      CRAGS.spots = spots; CRAGS.state = 'there'; CRAGS.ms = Math.round(performance.now() - t0); k.done(cells); } catch (e) { CRAGS.state = 'bad'; console.error('crags', e); } };
  document.head.append(s);
}
