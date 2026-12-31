// A crowd for the streets: friends who stand and talk, people who walk, look at stalls and sit. Everyone who looks alike is drawn in one go.
// Bodies are the townsfolk's own, with fewer triangles (crowd-assets.js); every pose is worked out once and kept in a small picture, so a hundred people cost the processor next to nothing.
import { BufferAttribute, BufferGeometry, CircleGeometry, Color, DataTexture, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshBasicMaterial, Sphere, Vector3 } from 'three';
import { CROWD } from './crowd-looks.js';
import { THIN, THIN_PACK, THIN_SIZE } from './crowd-assets.js';
import { cloth, person } from './people.js';
import { pulled } from './models.js';
import { unzip } from './village.js';
const D = Math.PI / 180, F = 24, BONES = 12, sin = Math.sin, cos = Math.cos, CLIPS = ['stand', 'walk', 'talk', 'listen', 'browse', 'sit'], SECS = { stand: 4.4, walk: 1.06, talk: 5.2, listen: 4.8, browse: 6, sit: 5 };
// one pose: which way every joint turns, k from 0 to 1 round the loop
function pose(p, clip, k) {
  const a = k * Math.PI * 2, s = sin(a), c = cos(a), { body, hips, torso, head, legs, knees, arms, elbows } = p, cape = p.root.userData.cape; for (const o of [hips, torso, head, ...legs, ...knees, ...arms, ...elbows]) o.rotation.set(0, 0, 0); body.position.y = 0; cape.rotation.x = 0.08;
  arms[0].rotation.z = -0.1; arms[1].rotation.z = 0.1; elbows[0].rotation.x = -0.25; elbows[1].rotation.x = -0.3; torso.scale.y = 1 + s * 0.006;
  if (clip === 'walk') { legs[0].rotation.x = s * 0.46; legs[1].rotation.x = -s * 0.46; knees[0].rotation.x = 0.1 + 0.72 * Math.max(0, -c); knees[1].rotation.x = 0.1 + 0.72 * Math.max(0, c); body.position.y = Math.abs(s) * 0.045 - 0.03; hips.rotation.y = s * 0.09; arms[0].rotation.x = -s * 0.4; arms[1].rotation.x = s * 0.36; elbows[0].rotation.x = -0.4; elbows[1].rotation.x = -0.42; torso.rotation.set(0.05, -s * 0.05, -s * 0.025); cape.rotation.x = 0.26 + c * 0.04; return; }
  if (clip === 'sit') { body.position.y = -0.5; for (const i of [0, 1]) { legs[i].rotation.x = -1.42; legs[i].rotation.z = (i ? 1 : -1) * 0.1; knees[i].rotation.x = 1.45; arms[i].rotation.x = -0.5; elbows[i].rotation.x = -0.75; } torso.rotation.x = 0.06 + s * 0.012; head.rotation.set(0.04, sin(a + 1) * 0.35, 0); return; }
  torso.rotation.z = s * 0.018; legs[0].rotation.z = -0.05; legs[1].rotation.z = 0.05;
  if (clip === 'talk') { const g = Math.max(0, sin(a * 2)), h = Math.max(0, sin(a + 0.6)); arms[1].rotation.x = -0.35 - g * 0.55; elbows[1].rotation.x = -0.9 - g * 0.6 + sin(a * 4) * 0.12; arms[1].rotation.z = 0.12 + g * 0.18; arms[0].rotation.x = -0.15 - h * 0.45; elbows[0].rotation.x = -0.6 - h * 0.6; head.rotation.set(0.03 + sin(a * 4) * 0.05, sin(a) * 0.22, 0); torso.rotation.y = s * 0.07; }
  else if (clip === 'listen') { arms[0].rotation.set(-0.5, 0, 0.18); elbows[0].rotation.set(-1.45, 0, 0); arms[1].rotation.set(-0.46, 0, -0.2); elbows[1].rotation.set(-1.5, 0, 0); head.rotation.set(0.03 + Math.max(0, sin(a * 3)) * 0.12, sin(a) * 0.15, 0.03); } // arms folded, a nod now and then
  else if (clip === 'browse') { const g = Math.max(0, sin(a)); torso.rotation.x = 0.14; head.rotation.set(0.28, sin(a * 2) * 0.28, 0); arms[1].rotation.x = -0.35 - g * 0.5; elbows[1].rotation.x = -0.75 + g * 0.35; elbows[0].rotation.x = -0.5; }
  else { head.rotation.set(0, sin(a) * 0.4, 0); arms[0].rotation.x = s * 0.04; arms[1].rotation.x = -s * 0.04; }
}
let bytes = null; const bodies = {};
const doing = {}; // bodies begun and not finished
// goes on with a body for so many milliseconds. Null until it is done
export function bodyOf(id, ms = 1e9) { if (bodies[id]) return bodies[id]; const g = doing[id] || (doing[id] = body(id)), end = performance.now() + ms; do { if (g.next().done) { delete doing[id]; return bodies[id]; } } while (performance.now() < end); return null; }
function* body(id) { // thin geometry near and far, and the picture of all its poses
  const look = CROWD.find((e) => e[0] === id)[2], p = person(look, id); let skin = null; p.root.traverse((m) => { if (m.isSkinnedMesh) skin = m; }); const g = skin.geometry, all = g.attributes, B = bytes || (bytes = unzip(THIN_PACK, THIN_SIZE)); let o = 0, row = null; for (const r of THIN) { if (r[0] === id) { row = r; break; } o += (r[2] + r[3] + r[4] + r[5]) * 2; }
  const u16 = (n) => { const a = new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = B[o + i] | (B[o + n + i] << 8); o += n * 2; return a; };
  yield; const lod = []; for (const l of [0, 1]) { lod.push(((l) => { const nv = row[2 + l * 2], ni = row[3 + l * 2], od = u16(nv), ix = u16(ni); let v = 0, top = 0; for (let i = 0; i < nv; i++) { v = (v + ((od[i] >>> 1) ^ -(od[i] & 1))) & 65535; od[i] = v; } for (let i = 0; i < ni; i++) { const d = ix[i]; ix[i] = top - d; if (!d) top++; }
    const t = new BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'dyeA', 'dyeB', 'skinIndex', 'skinWeight']) { const e = all[k], s = e.itemSize, a = new e.array.constructor(nv * s); for (let i = 0; i < nv; i++) for (let q = 0; q < s; q++) a[i * s + q] = e.array[od[i] * s + q]; t.setAttribute(k, new BufferAttribute(a, s, e.normalized)); } t.setIndex(new BufferAttribute(ix, 1)); t.boundingSphere = new Sphere(new Vector3(0, 1, 0), 1.7); return t; })(l)); yield; }
  // twelve joints of three lines each across, one line a frame
  const data = new Float32Array(BONES * 3 * 4 * F * CLIPS.length), m = new Matrix4(), inv = skin.skeleton.boneInverses, bones = skin.skeleton.bones; p.root.position.set(0, 0, 0); let at = 0;
  for (const c of CLIPS) for (let f = 0; f < F; f++) { pose(p, c, f / F); p.root.updateMatrixWorld(true); for (let b = 0; b < BONES; b++) { m.multiplyMatrices(bones[b].matrixWorld, inv[b]); const e = m.elements; for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) data[at++] = e[q * 4 + r]; } if (f % 4 === 3) yield; }
  return (bodies[id] = { lod, data });
}
const clock = { value: 0 };
function paint(tex) { // the townsfolk's own cloth, moved by the picture of poses
  const base = cloth(), m = base.clone(); m.onBeforeCompile = (sh) => { base.onBeforeCompile(sh); sh.uniforms.uPose = { value: tex }; sh.uniforms.uClock = clock;
    sh.vertexShader = `uniform highp sampler2D uPose; uniform float uClock; attribute vec4 skinIndex, skinWeight, aMove; attribute vec3 aDye;
      mat4 poseAt( float line, float b ) { ivec2 p = ivec2( int( b ) * 3, int( line ) ); vec4 x = texelFetch( uPose, p, 0 ), y = texelFetch( uPose, p + ivec2( 1, 0 ), 0 ), z = texelFetch( uPose, p + ivec2( 2, 0 ), 0 ); return mat4( x.x, y.x, z.x, 0.0, x.y, y.y, z.y, 0.0, x.z, y.z, z.z, 0.0, x.w, y.w, z.w, 1.0 ); }
      mat4 poseSum( float line ) { mat4 m = poseAt( line, skinIndex.x ) * skinWeight.x; if ( skinWeight.y > 0.0 ) m += poseAt( line, skinIndex.y ) * skinWeight.y; if ( skinWeight.z > 0.0 ) m += poseAt( line, skinIndex.z ) * skinWeight.z; if ( skinWeight.w > 0.0 ) m += poseAt( line, skinIndex.w ) * skinWeight.w; return m; }
` + sh.vertexShader.replace('attribute vec4 dyeA, dyeB;', 'attribute vec4 dyeA, dyeB; attribute float dyed;')
      .replace('vDyeA = dyeA; vDyeB = dyeB.rgb;', `vDyeA = dyeA; vDyeB = dyeB.rgb; vDyeA.rgb *= mix( vec3( 1.0 ), aDye, dyed );
        float crowdF = fract( uClock * aMove.y + aMove.z ) * ${F}.0, crowdK = floor( crowdF ), crowdL = aMove.x * ${F}.0; mat4 crowdM = poseSum( crowdL + crowdK ); if ( aMove.w > 0.5 ) { float e = crowdF - crowdK; crowdM = crowdM * ( 1.0 - e ) + poseSum( crowdL + mod( crowdK + 1.0, ${F}.0 ) ) * e; }`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = mat3( crowdM ) * objectNormal;').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed = ( crowdM * vec4( transformed, 1.0 ) ).xyz;'); };
  m.customProgramCacheKey = () => 'crowd'; return m;
}
const TINTS = [[1, 1, 1], [1.12, 0.86, 0.74], [0.8, 0.95, 1.1], [1.06, 1, 0.78], [0.84, 1.02, 0.88], [1.04, 0.92, 1.02], [0.72, 0.7, 0.76], [1.2, 1.17, 1.1]];
/* plan: { looks, groups: [[x, z, how many, room between them]], walks: [[[x, z], ...] there and back, or loop: true], shop: [[x, z, facing]], sit: [[x, z, facing, height of the seat]] }
   ground(x, z): the floor; wall(x, z, r, who): how deep someone of radius r would be in a wall there; places are measured from the middle of the town */
const ROOM = 0.95; // between the hero and someone who walks round them
export function crowd(plan, ground, wall = () => 0) {
  const folk = [], id = (i) => plan.looks[i % plan.looks.length]; let n = 0; const rnd = (i, k) => { const v = sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  const add = (x, z, ry, clip, more) => { const i = n++; folk.push({ i, look: id(Math.floor(rnd(i, 9) * 97) + i), x, z, y: 0, ry, clip, ph: rnd(i, 1), rate: (0.85 + rnd(i, 2) * 0.3) / SECS[clip], size: 0.95 + rnd(i, 3) * 0.1, dye: TINTS[Math.floor(rnd(i, 4) * TINTS.length)], rank: rnd(i, 5), ...more }); return folk[folk.length - 1]; };
  for (const [x, z, m, room = 0.85, low] of plan.groups || []) { const a0 = rnd(n, 6) * 6.28; for (let k = 0; k < m; k++) { const a = a0 + (k / m) * 6.2832 + (rnd(n, 7) - 0.5) * 0.35, r = room * (m > 2 ? 1.12 : 0.82); add(x + sin(a) * r, z + cos(a) * r, a + Math.PI + (rnd(n, 8) - 0.5) * 0.3, k === 0 ? 'talk' : (k + n) % 3 ? 'listen' : 'talk', { low }); } }
  for (const [x, z, f, low] of plan.shop || []) add(x, z, f * D, 'browse', { low }); for (const [x, z, f, h = 0.5, low] of plan.sit || []) add(x, z, f * D, 'sit', { seat: h - 0.5, sat: true, low }); for (const [x, z, f, low] of plan.stand || []) add(x, z, f * D, 'stand', { low });
  for (const w of plan.walks || []) { const P = w.path, L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); for (let k = 0; k < (w.n || 1); k++) add(P[0][0], P[0][1], 0, 'walk', { P, L, low: w.low, loop: w.loop, d: ((k + rnd(n, 1) * 0.6) / (w.n || 1)) * L[L.length - 1] * (w.loop ? 1 : 2), v: (1.05 + rnd(n, 2) * 0.45), side: 0.45 + rnd(n, 3) * 0.5 }); }
  for (const p of folk) { if (p.clip === 'walk') p.rate = p.v / 1.42; else p.y = ground(p.x, p.z, p) + (p.seat || 0); }
  const looks = [...new Set(folk.map((p) => p.look))], C = { folk, ready: false, tris: 0 }; let close = 100, sets = null, dark = null, built = 0, last = 0, wait = 0; const m4 = new Matrix4(), col = new Color(), flat = new Matrix4();
  // along the path, on the right-hand side, there and back. Someone who meets the hero stops, waits a moment, picks the side with room and walks round.
  // If there is no room on either side they turn back
  const step = (p, dt, hx, hz, hy) => {
    if (p.lat === undefined) { p.lat = p.side; p.wait = p.way = p.late = 0; }
    const total = p.L[p.L.length - 1], round = p.loop ? total : total * 2, ax = hx - p.x, az = hz - p.z, gap = Math.hypot(ax, az), level = Math.abs(hy - p.y) < 2, meet = level && gap < 1.5 && ax * sin(p.ry) + az * cos(p.ry) > 0 && !(p.way && Math.abs(p.off) > ROOM - 0.12);
    p.hold = meet ? Math.min(1, (p.hold || 0) + dt * 5) : Math.max(0, (p.hold || 0) - dt * 3); const go = p.v * (1 - p.hold) * dt; p.ph += (go / p.v) * p.rate; p.d = (p.d + go) % round;
    const back = !p.loop && p.d > total, d = back ? round - p.d : p.d; let i = 1; while (i < p.L.length - 1 && p.L[i] < d) i++; const a = p.P[i - 1], b = p.P[i], t = (d - p.L[i - 1]) / Math.max(0.01, p.L[i] - p.L[i - 1]); let ux = b[0] - a[0], uz = b[1] - a[1]; const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l; if (back) { ux = -ux; uz = -uz; }
    const mx = a[0] + (b[0] - a[0]) * t, mz = a[1] + (b[1] - a[1]) * t, hs = (hx - mx) * uz - (hz - mz) * ux, ha = (hx - mx) * ux + (hz - mz) * uz; // the hero is hs to the right of the path and ha ahead
    if (meet) p.wait += dt; else if (!level || gap > 3.4 || (gap > 1.3 && ax * ux + az * uz < -0.9)) p.wait = p.way = p.late = 0;
    if (p.way) { p.late += meet ? dt : 0; if (p.late > 2.5) { p.way = -p.way; p.late = 0; } } // no luck there: the other side
    else if (p.wait > 0.8) { const tight = (w) => { let m = 0; for (const s of [-1, 0, 1]) m = Math.max(m, wall(mx + ux * (ha + s) + uz * (hs + w * ROOM), mz + uz * (ha + s) - ux * (hs + w * ROOM), 0.25, p)); return m; }, r = tight(1), q = tight(-1), near = Math.abs(hs + ROOM - p.lat) <= Math.abs(hs - ROOM - p.lat) ? 1 : -1;
      if (Math.min(r, q) > 0.3 && !p.loop) { p.d = round - p.d; p.lat = -p.lat; p.wait = 0; } else p.way = r < 0.12 && q < 0.12 ? near : r < q ? 1 : -1; }
    const want = p.way ? hs + p.way * ROOM : p.side; p.lat += (want - p.lat) * Math.min(1, dt * 2.6); p.off = hs - p.lat; const tx = mx + uz * p.lat, tz = mz - ux * p.lat;
    const e = p.set ? Math.min(1, dt * 4) : 1; p.x += (tx - p.x) * e; p.z += (tz - p.z) * e;
    if (level) { const qx = p.x - hx, qz = p.z - hz, q = Math.hypot(qx, qz); if (q < 0.62) { const s = q > 0.01 ? 0.62 / q : 0, nx = s ? hx + qx * s : hx + uz * 0.62, nz = s ? hz + qz * s : hz - ux * 0.62; if (wall(nx, nz, 0.25, p) < 0.12) { p.x = nx; p.z = nz; } } } // never through the hero
    let r = Math.atan2(ux, uz) - p.ry; r = Math.atan2(sin(r), cos(r)); p.ry += r * (p.set ? Math.min(1, dt * 5) : 1); p.set = true; p.y = ground(p.x, p.z, p); };
  // makes a part of a body a call, so that nobody sees the game stop
  C.build = (scene, X, Z) => { if (C.ready) return; if (!sets) { sets = []; C.X = X; C.Z = Z; } if (built < looks.length) { const id2 = looks[built], b = bodyOf(id2, 1.2); if (!b) return; built++; const most = folk.filter((p) => p.look === id2).length; if (!b.mat) { const tex = new DataTexture(b.data, BONES * 3, F * CLIPS.length, 1023, 1015); tex.needsUpdate = true; b.mat = paint(tex); }
      const pair = b.lod.map((g0, l) => { const g = new BufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); const nv = g0.attributes.position.count, dy = new Float32Array(nv), nn = g0.attributes.normal; for (let i = 0; i < nv; i++) dy[i] = nn.array[i * 4 + 3] > 60 ? 1 : 0; g.setAttribute('dyed', new BufferAttribute(dy, 1)); g.setIndex(g0.index); g.boundingSphere = g0.boundingSphere; const mv = new InstancedBufferAttribute(new Float32Array(most * 4), 4), dye = new InstancedBufferAttribute(new Float32Array(most * 3), 3); g.setAttribute('aMove', mv); g.setAttribute('aDye', dye); const m = new InstancedMesh(g, b.mat, most); m.count = 0; m.frustumCulled = false; m.name = 'crowd'; m.receiveShadow = true; scene.add(m); return { m, mv, dye, l }; }); sets.push({ id: id2, pair }); return; }
    dark = new InstancedMesh(new CircleGeometry(0.42, 12).rotateX(-Math.PI / 2), pulled(new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false })), folk.length); dark.count = 0; dark.frustumCulled = false; dark.renderOrder = 1; dark.name = 'crowd'; scene.add(dark); C.ready = true; };
  C.step = step; C.show = (on) => { if (sets) for (const s of sets) for (const q of s.pair) q.m.visible = on; if (dark) dark.visible = on; };
  // hero and camera in the world; share: how much of the crowd is out (less on a slow device)
  C.tick = (t, hero, cam, share = 1, sunk = 0, up = 1) => { if (!C.ready) return; const dt = Math.min(0.1, Math.max(0, t - last)); last = t; clock.value = t % 4096; const e = cam.matrixWorld.elements, fx = -e[8], fz = -e[10], cx = e[12] - C.X, cy = e[13], cz = e[14] - C.Z, hx = hero.x - C.X, hz = hero.z - C.Z; for (const s of sets) for (const q of s.pair) q.n = 0; let nd = 0, full = 0; C.tris = 0;
    for (const p of folk) { if (p.rank > share) continue; if (p.clip === 'walk') step(p, dt, hx, hz, hero.y); const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz + (p.y - cy) ** 2 * 0.5; if (p.home === undefined || d2 > 1600 || dx * fx + dz * fz < -3) p.home = p.rank > up * share; /* gone home, but not before one's eyes */ if (p.home) continue; if (d2 > 6400 || dx * fx + dz * fz < -3 || (cy < p.y - 4 && !p.low)) continue; const l = d2 < close ? 0 : 1, s = sets[looks.indexOf(p.look)], q = s.pair[l], k = q.n++; if (!l) full++; const c = cos(p.ry) * p.size, r = sin(p.ry) * p.size, a = q.m.instanceMatrix.array, o = k * 16; a[o] = c; a[o + 1] = 0; a[o + 2] = -r; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = p.size; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = r; a[o + 9] = 0; a[o + 10] = c; a[o + 11] = 0; a[o + 12] = p.x + C.X; a[o + 13] = p.y; a[o + 14] = p.z + C.Z; a[o + 15] = 1;
      const v = q.mv.array; v[k * 4] = CLIPS.indexOf(p.hold > 0.6 ? 'stand' : p.clip); v[k * 4 + 1] = p.clip === 'walk' ? 0 : p.rate; v[k * 4 + 2] = p.ph; v[k * 4 + 3] = q.l ? 0 : 1; q.dye.array.set(p.dye, k * 3); if (d2 < 1600 && !p.sat) { flat.makeTranslation(p.x + C.X, p.y + 0.03, p.z + C.Z); dark.setMatrixAt(nd++, flat); } }
    for (const s of sets) for (const q of s.pair) { q.m.count = q.n; q.m.visible = q.n > 0; if (q.n) { q.m.instanceMatrix.needsUpdate = q.mv.needsUpdate = q.dye.needsUpdate = true; C.tris += (q.n * q.m.geometry.index.count) / 3; } } close = full > 9 ? close * 0.96 : Math.min(120, close * 1.01); dark.count = nd; dark.visible = nd > 0; if (nd) dark.instanceMatrix.needsUpdate = true; };
  return C;
}
