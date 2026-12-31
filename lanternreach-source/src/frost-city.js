// Frostwatch in the game: where you can walk, what the camera sees, the air inside, and who stands where.
// The pictures come from lanternreach-frostwatch.js, fetched behind the title screen. Until they are there, a plain hollow of the same shape stands in.
import { WebGLRenderTarget, PerspectiveCamera, BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, Color, DoubleSide, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, ShaderMaterial, Sphere, Vector2, Vector3, Vector4 } from 'three';
import { at, CITY as C, collide, depth, floor, reach, roofAt, setGround } from './frost-plan.js';
import { crowd } from './crowd.js';
import { LIVES } from './lives.js';
import { houseMaterials, picture } from './village.js';
const D = Math.PI / 180, CLEAR = 80, turnTo = (a, b) => ((a - b + 540) % 360) - 180, ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// who stands where: [angle, distance from the middle, facing (degrees, 0 = to the middle)]
const FOLK = { brann: [91.5, 10.5, 150], halvard: [104.5, 48.5, 25], oskar: [83, 41.5, -60], brannoc: [303, 48, 20], greta: [266, 45, 0], ilse: [217, 21.6, 180], aldous: [146, 23.2, 40], torvin: [343, 24, 30], ...Object.fromEntries(LIVES.map(n => [n.id, n.spot])) };
export const PLACES = { ride: [95, 41.5], shrine: [2, 25], area: 74 };
// the townsfolk: [look, what they do, angle, distance, ...]; walkers go round the street, smiths beat iron, keepers mind their stalls
const L = (tunic, legs, skin, hair, o) => ({ tunic, legs, skin, hair, ...o }), FACE = [0xd9a07c, 0xc98a62, 0xe6b48f, 0x8a5a3c, 0xb5764e], HAIR = [0x3a2418, 0x6a4a2d, 0xb98a4a, 0x8a3a1c, 0xb8b4ac];
const LOOKS = [L(0x4a5a78, 0x3a2f28, FACE[0], HAIR[0], { beard: true }), L(0x7a3a34, 0x2f2a28, FACE[1], HAIR[1], { hat: 'hood', hatc: 0x8a4a3a }), L(0x3f6a5c, 0x3a3230, FACE[2], HAIR[2], { robe: true }), L(0x8a6a3a, 0x3a2a20, FACE[3], HAIR[0], {}), L(0x5a4a6a, 0x2f2a30, FACE[4], HAIR[4], { beard: true, hat: 'hood', hatc: 0x4a4458 }), L(0x6a7a8a, 0x40362c, FACE[0], HAIR[3], { robe: true, hat: 'hood', hatc: 0xb8c4d0 })];
const SMITH = [L(0x4a3a30, 0x2a2420, FACE[1], HAIR[0], { beard: true, big: true }), L(0x5a4034, 0x2a2420, FACE[2], HAIR[3], { big: true }), L(0x3f3a3a, 0x2f2824, FACE[3], HAIR[0], { beard: true, big: true })];
const LIFE = [95, 185, 275, 5].map((a, i) => [SMITH[i % 3], 'smith', a]);
// the crowd: friends in groups, shoppers, keepers, walkers round the ring street, round the market and up and down the stairs
function streetPlan() {
  const p = (a, r) => at(a, r), arc = (a, b, r, n) => Array.from({ length: n + 1 }, (e, i) => p(a + ((b - a) * i) / n, r)), inward = (a) => 270 - a, shop = [], stand = [], group = (a, r, n) => [...p(a, r), n]; // inward: the way that looks at the middle, in the crowd's degrees
  for (const [i, [a, r]] of C.stalls.entries()) { const away = r < 23 ? -1 : 1; stand.push([...p(a, r + 0.35 * -away), inward(a) + (away < 0 ? 0 : 180)]); if (i % 3 !== 1) shop.push([...p(a + 1.6, r + 1.8 * away), inward(a) + (away < 0 ? 180 : 0)]); if (i % 2) shop.push([...p(a - 2.4, r + 1.7 * away), inward(a) + (away < 0 ? 195 : 15)]); }
  const stair = ([t, b]) => { const g = Math.sign(b - t); return [p(t - g * 4, 37), p(t - g * 3, 34.6), p(t - g * 2.6, 31.7), p(t, 31.7), p((t + b) / 2, 31.7), p(b, 31.7), p(b + g * 5, 30), p(b + g * 12, 26.8)]; };
  return { looks: ['cw1', 'cw2', 'cw3', 'cw4', 'cw5', 'cw6'], stand, shop,
    groups: [group(74, 24.6, 3), group(110, 25.6, 3), group(165, 26, 2), group(196, 27, 3), group(232, 26.6, 4), group(300, 25.4, 2), group(357, 27.2, 3), group(8, 20.2, 2), group(116, 46.2, 3), group(136, 45.6, 2), group(162, 46, 3), group(189, 45.8, 2), group(240, 46.2, 3), group(272, 44.8, 2), group(326, 46.2, 3), group(357, 46, 2), group(23, 45.8, 3), group(50, 46.2, 2), group(76, 46, 3), group(95, 62, 2)],
    walks: [{ path: arc(0, 360, 39.6, 36), loop: true, n: 10 }, { path: arc(360, 0, 42.4, 36), loop: true, n: 9 }, { path: arc(0, 360, 17.9, 24), loop: true, n: 5 }, { path: arc(20, 164, 27.6, 12), n: 4 }, { path: arc(262, 338, 27.6, 7), n: 3 }, ...C.stairs.map((e) => ({ path: stair(e), n: 2 })), { path: [p(95, 40), p(95, 57), p(95, 72)], n: 3 }] };
}
export function frostwatch() {
  const clearGate = (o) => { const x = o.x - X, z = o.z - Z, r = Math.hypot(x, z), a = Math.atan2(z, x) / D; for (const g of C.gates) { const t = turnTo(a, g.a); if (Math.abs(t) < 24) { const [p, q] = at(g.a + (t < 0 ? -24 : 24) + t * 0.2, r); o.x = X + p; o.z = Z + q; return; } } }; // nobody wild waits right before a gate
  let street = null, X = 0, Z = 0, on = false, art = null, steps = null, asked = false, inside = 0, plain = null, was = null; const gates = [], scene = {}, day = [], folk = [], m4 = new Matrix4(), c1 = new Color(), c2 = new Color();
  // the picture in a gate: taken once, from the road before it, with the city's own paint
  const cards = [], NEAR = 13, seesGate = (i, deg, d) => { const g = C.gates[i], o = turnTo(deg, g.a) * D; if (Math.abs(o) > 1.2) return false; const l = Math.cos(o) * d, s = Math.abs(Math.sin(o) * d); return s < g.w + 2 + (l - C.RO) * 0.8; };
  let open = false, inked = false; const shoot = (i, ready = false) => { /* ready: nothing is drawn yet, only the paints for it are made, which takes a moment and would stop the game on the road */ const g = C.gates[i], c = cards[i], l1 = C.RW + 1.2, l0 = C.RO + 24, w = g.w + 0.5, h = g.h + 0.6, cam = new PerspectiveCamera(60, 1, l0 - l1, 200), y = C.T + g.h * 0.42, q = (l) => at(g.a, l), R = scene.renderer; // looks along the axis; the picture's edge is the tunnel's inner mouth
    const [ax, az] = q(l0), [bx, bz] = q(l1), n = cam.near; cam.position.set(X + ax, y, Z + az); cam.up.set(0, 1, 0); cam.lookAt(X + bx, y, Z + bz); cam.projectionMatrix.makePerspective(-w, w, C.T + h - y, C.T - 0.05 - y, n, 200, cam.coordinateSystem); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
    const seen = new Map(), put = (m, v) => { seen.set(m, m.visible); m.visible = v; }; for (const m of scene.scene.children) if (m !== art && !m.isLight) put(m, false); /* the lights stay: without them the paints for the shadows would be made anew */ for (const [k, m] of art.children.entries()) put(m, m.name !== 'cityHill' && !(k > 8 && k < 13)); put(art, true); const bg = scene.scene.background, fog = scene.scene.fog, tm = R.toneMapping, sh = R.shadowMap.autoUpdate; scene.scene.background = null; const f0 = fog && [fog.near, fog.far]; if (fog) { fog.near = 60; fog.far = 330; } R.shadowMap.autoUpdate = false; R.setRenderTarget(c.t); if (ready) { const done = () => { inked = true; }; try { R.compileAsync(art, cam, scene.scene).then(done, done); } catch { done(); } } else { R.clear(); R.render(scene.scene, cam); } R.setRenderTarget(null); R.shadowMap.autoUpdate = sh; if (fog) [fog.near, fog.far] = f0; scene.scene.background = bg; for (const [m, v] of seen) m.visible = v; if (!ready) c.shot = true; };
  const city = {
    get on() { return on; }, set on(v) { on = v; }, get x() { return X; }, get z() { return Z; }, get inside() { return inside; }, get ready() { return !!art; },
    place([x, z], ground) { X = x; Z = z; setGround((a, b, i) => (gates[i] = ground(x + a, z + b))); },
    // the height you stand at, or null where the land goes on as it was
    y(x, z) { if (!on) return null; x -= X; z -= Z; return x * x + z * z < 5550 ? floor(x, z) : null; },
    bare(x, z) { x -= X; z -= Z; return x * x + z * z < 6000; }, // no grass grows on stone
    under(x, z, y) { const f = city.y(x, z); return f !== null && y < C.T + 1.5 ? C.M : f; }, // the floor as the camera takes it: from the market, the street above is a wall and not a hill
    low(x, z) { x -= X; z -= Z; const d = Math.hypot(x, z); return d < 71 ? 60 : 0; }, // the land itself sinks out of the way under the city
    near(x, z, r = 0) { x -= X; z -= Z; const q = C.RO + 1.5 + r; return on && x * x + z * z < q * q; },
    walk(x, z, r) { const [a, b] = collide(x - X, z - Z, r); return [a + X, b + Z]; },
    see(x, y, z, a, b, c) { return Math.hypot(x - X, z - Z) < 110 ? reach(x - X, y, z - Z, a - X, b, c - Z) : 1; },
    spot(a, r) { const [x, z] = at(a, r); return [x + X, z + Z]; },
    out(o, r = CLEAR + 4) { const x = o.x - X, z = o.z - Z, d = Math.hypot(x, z); if (d < r) { const k = r / Math.max(d, 0.01); o.x = X + x * k; o.z = Z + z * k; return true; } return false; },
    // a pack that would now stand under the hill steps outside, and so does the place it comes back to
    shift(m) { const P = m.pocket, go = (o, r) => city.out(o, r); if (Math.hypot(m.sx - X, m.sz - Z) >= CLEAR) return; const o = { x: m.sx, z: m.sz }, d = Math.hypot(o.x - X, o.z - Z); go(o, CLEAR + 5 + d * 0.12); clearGate(o); m.x = m.sx = m.tx = o.x; m.z = m.sz = m.tz = o.z; if (m.home0) { m.home0[0] = o.x; m.home0[1] = o.z; } if (P) { go(P, CLEAR + 9); clearGate(P); } },
    folk(n) { const f = FOLK[n.id]; if (!f) return false; const [x, z] = city.spot(f[0], f[1]); n.x = x; n.z = z; n.ry = Math.atan2(X - x, Z - z) + f[2] * D; return true; },
    // everything the old village left behind goes: loose things, repeated things, things to bump into
    clear(world, lists) {
      const gone = (x, z, r = CLEAR) => { const a = x - X, b = z - Z; return a * a + b * b < r * r; };
      for (const l of lists) { let n = 0; for (const o of l) if (o.keep || !gone(o.x, o.z)) l[n++] = o; l.length = n; }
      world.traverse((m) => { if (m.isInstancedMesh) { const e = m.instanceMatrix.array; let hit = false; for (let i = 0; i < m.count; i++) if (gone(e[i * 16 + 12], e[i * 16 + 14])) { e[i * 16 + 13] = -900; hit = true; } if (hit) m.instanceMatrix.needsUpdate = true; }
        else if ((m.isMesh || m.isSprite) && (m.position.x || m.position.z) && gone(m.position.x, m.position.z, 72)) { m.visible = false; m.layers.disableAll(); }
        else if (m.isPoints) { const p = m.geometry.attributes.position; let hit = false; for (let i = 0; i < p.count; i++) if (gone(p.getX(i), p.getZ(i), 72)) { p.setY(i, -900); hit = true; } if (hit) p.needsUpdate = true; } });
    },
    open(o) { Object.assign(scene, o); on = true; const g = (plain = new Group()); g.position.set(X, 0, Z); // the stand-in
      const P = [[0.1, C.M], [C.RM, C.M], [C.RM, C.T], [C.RW, C.T], [C.RW, C.T + 14]]; for (let i = 1; i <= 6; i++) { const r = C.RW * Math.cos((i * Math.PI) / 12); P.push([Math.max(0.1, r), roofAt(r)]); }
      const lg = new LatheGeometry(P.map((p) => new Vector2(...p)), 40), n = P.length, col = new Float32Array(lg.attributes.position.count * 3), tone = [0xc2a57c, 0xa08a68, 0x6a5848, 0x94805f, 0x4e4442, 0x3e3840, 0x332f3a, 0x2c2935]; for (let i = 0; i < col.length / 3; i++) c1.setHex(tone[Math.min(i % n, 7)]).toArray(col, i * 3); lg.setAttribute('color', new BufferAttribute(col, 3)); const m = new Mesh(lg, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })); g.add(m); scene.scene.add(g); g.visible = false;
      for (const [i, q] of C.gates.entries()) { const [x, z] = at(q.a, C.RO - 1.5), p = new Mesh(new PlaneGeometry(q.w * 2 + 1, q.h + 2), new MeshBasicMaterial({ color: 0xd4e2f0, transparent: true, fog: false, depthWrite: false })); p.position.set(X + x, gates[i] + q.h / 2 - 0.2, Z + z); p.rotation.y = -Math.PI / 2 - q.a * D; p.renderOrder = 7; p.visible = false; scene.scene.add(p); day.push(p); }
      if (scene.renderer) for (const g of C.gates) { const [x, z] = at(g.a, C.RW + 1.2), t = new WebGLRenderTarget(384, 384, { type: 1016 }), m = new Mesh(new PlaneGeometry(g.w * 2 + 1, g.h + 0.65), new MeshBasicMaterial({ map: t.texture, transparent: true, fog: false, depthWrite: false, toneMapped: true })); m.position.set(X + x, C.T - 0.05 + (g.h + 0.65) / 2, Z + z); m.rotation.y = Math.PI / 2 - g.a * D; m.renderOrder = 6; m.visible = false; m.name = 'gateview'; scene.scene.add(m); cards.push({ t, m, shot: false }); } },
    // is this one of the people who live under the rock, and is the city shut from where you look?
    hides(n) { return !!FOLK[n.id] && !open; },
    ask(url) { if (asked) return; asked = true; if (!window.__LRF) { const s = document.createElement('script'); s.src = url; s.async = true; s.onerror = () => { s.remove(); setTimeout(() => { asked = false; }, 8000); }; document.head.append(s); } },
    // a few milliseconds of building at a time; all: finish now, because you are standing in it
    build(ms) {
      if (art || !on || !window.__LRF) return; steps = steps || window.__LRF.make({ picture, houses: houseMaterials().solid.map, time: scene.time, gates }); const end = performance.now() + ms; let r; do r = steps.next(); while (!r.done && performance.now() < end); if (!r.done) return;
      art = r.value; steps = null; art.position.set(X, 0, Z); for (const m of art.children) { m.updateMatrixWorld(true); m.visible = false; } scene.scene.add(art); scene.scene.remove(plain); plain.children[0].geometry.dispose(); if (scene.warm) scene.warm(art); if (cards.length) shoot(0, true);
    },
    // hero, camera, and the lights and air that the open land has just set; returns true when the view changes between land and city
    tick(hero, cam, env) {
      if (!on) return false; const hx = hero.x - X, hz = hero.z - Z, cx = cam.x - X, cz = cam.z - Z, d = Math.hypot(cx, cz), far = hero.x > 1500; inside = far ? 0 : depth(hx, hz); if (city.near(hero.x, hero.z)) { const [p, q] = collide(hx, hz, 0.45); if (Math.abs(p - hx) + Math.abs(q - hz) > 0.02) { hero.x = p + X; hero.z = q + Z; } } /* a hero saved in the old village wakes on the nearest floor */ if (!art) city.build(Math.hypot(hx, hz) < 190 && !far ? 60 : 4);
      let look = 0; const deg = Math.atan2(cz, cx) / D; if (!far) { if (d < C.RO) look = 1; else if (d < 190) for (const g of C.gates) { const o = turnTo(deg, g.a) * D; if (Math.abs(o) < 1.2) { const l = Math.cos(o) * d, s = Math.abs(Math.sin(o) * d); if (s < g.w + 2 + (l - C.RO) * 0.8) look = 1; } } }
      const land = far || d > C.RW + 1.5, hill = !far && d > C.RW + 3;
      // from outside, the streets are a picture that hangs in the gate; the city itself is drawn from a few steps before it
      let gate = -1, off = 99; if (!far && d >= C.RO) for (const [i, g] of C.gates.entries()) { const o = turnTo(deg, g.a) * D, l = Math.cos(o) * d - C.RO, s = Math.abs(Math.sin(o) * d); if (l > 0 && l < off && s < g.w + 9) { off = Math.hypot(l, Math.max(0, s - g.w)); gate = i; } }
      const real = open = look === 1 && (d < C.RO || off < NEAR + 5);
      if (art) { for (const [i, m] of art.children.entries()) m.visible = m.name === 'cityHill' ? hill : i > 8 && i < 13 ? look === 1 && (d < C.RO || seesGate(i - 9, deg, d)) : real; if (scene.renderer) for (const [i, c] of cards.entries()) { const on2 = look === 1 && d >= C.RO && seesGate(i, deg, d) && (gate !== i || off > NEAR); if (on2 && !c.shot && inked) shoot(i); c.m.visible = on2 && c.shot; c.m.material.opacity = gate === i ? Math.min(1, Math.max(0, (off - NEAR) / 5)) : 1; } } else plain.visible = look === 1;
      for (const [i, g] of C.gates.entries()) { const o = turnTo(deg, g.a) * D, l = Math.cos(o) * d, in1 = Math.abs(o) < 1.5 && Math.abs(Math.sin(o) * d) < g.w + 1 ? ease((l - C.RW - 2) / 8) : 0; day[i].visible = d < C.RO && !far && in1 < 1; day[i].material.opacity = 1 - in1; if (env) day[i].material.color.setHex(0xd4e2f0).multiply(env.air); }
      if (env && inside > 0) { const k = inside, m = (a, b) => a + (b - a) * k, warm = ease(1 - Math.hypot(hx, hz) / 34); const { fog, background, hemi, sun } = env; fog.near = m(fog.near, 60); fog.far = m(fog.far, 330); fog.color.lerp(c1.setHex(0x3a3340), k); if (d < C.RO) background.copy(c2.setHex(0xd4e2f0)).multiply(env.air); hemi.intensity = m(hemi.intensity, 2.7 + warm * 0.5); hemi.color.lerp(c1.setRGB(1, 0.76 - warm * 0.12, 0.55 - warm * 0.2), k); hemi.groundColor.lerp(c2.setRGB(0.55, 0.36, 0.24), k); sun.intensity = m(sun.intensity, 0.9); if (k > 0.5) sun.shadow.intensity = 0; /* made clear, not switched off: switching makes every paint anew, a stop of a second at the gate */ }
      if (land === was) return false; was = land; return true;
    },
    // one more comes out each frame, once the city stands; far ones hold still
    life(t, hero, make, move, blob) {
      if (!art) return; const dt = Math.min(0.1, Math.max(0, t - (folk.t || t))); folk.t = t; const show = open; if (!show) { if (folk.on) { folk.on = false; for (const p of folk) p.g.visible = false; if (folk.dark) folk.dark.visible = false; } return; }
      if (folk.length < LIFE.length) { const e = LIFE[folk.length], g = make(e[0]), p = { g, e, a: e[2], anim: { speed: 0, idle: folk.length * 1.7, atk: 0, atkDur: 0.9, t: folk.length * 2.3 }, wait: folk.length * 0.21, lag: 0 };
        if (e[1] === 'smith') { const h = new Group(), iron = new MeshLambertMaterial({ color: 0x4a4a50 }); const s = new Mesh(new BoxGeometry(0.045, 0.62, 0.045), new MeshLambertMaterial({ color: 0x6b4a30 })), k = new Mesh(new BoxGeometry(0.15, 0.16, 0.3), iron); k.position.y = 0.3; h.add(s, k); const hand = g.userData.p && g.userData.p.elR; if (hand) { h.position.set(0, -0.34, 0.2); h.rotation.x = Math.PI / 2; hand.add(h); } const [c, d] = [Math.cos(p.a * D), Math.sin(p.a * D)], l = C.forge.r + 2.5, o = 2.75; p.x = c * l - d * o; p.z = d * l + c * o; p.y = C.M; g.rotation.y = Math.atan2(d, -c); }
        else { p.r = e[3]; [p.x, p.z] = at(p.a, p.r); p.y = e[1] === 'walk' ? C.T : C.M; g.rotation.y = Math.atan2(-p.x, -p.z) + (e[4] || 0) * D * (e[1] === 'stand' ? 1 : 0); }
        g.position.set(X + p.x, p.y, Z + p.z); folk.push(p); if (!folk.dark) { const b = blob(0.55); folk.dark = new InstancedMesh(b.geometry, b.material, LIFE.length); folk.dark.count = 0; folk.dark.renderOrder = b.renderOrder; folk.dark.frustumCulled = false; folk.s = b.scale.x; folk.q = b.matrix.clone(); b.updateMatrix(); folk.q.copy(b.matrix); scene.scene.add(folk.dark); } folk.dark.count = folk.length; folk.fresh = true; }
      if (!folk.on) { folk.on = true; for (const p of folk) p.g.visible = true; folk.dark.visible = true; }
      folk.n = (folk.n || 0) + 1; let i = 0; for (const p of folk) { i++; const q = Math.hypot(X + p.x - hero.x, Z + p.z - hero.z), step = q < 22 ? 1 : q < 45 ? 2 : 4; p.lag += dt; if ((folk.n + i) % step) continue; const s = p.lag; p.lag = 0;
        if (p.e[1] === 'walk') { const v = p.e[4]; p.a += (v * s) / p.r / D; [p.x, p.z] = at(p.a, p.r); p.g.position.x = X + p.x; p.g.position.z = Z + p.z; p.g.rotation.y = Math.atan2(-Math.sin(p.a * D) * v, Math.cos(p.a * D) * v); p.anim.speed = Math.abs(v); folk.fresh = true; }
        else if (p.e[1] === 'smith') { p.anim.atk = Math.max(0, p.anim.atk - s); if (p.anim.atk === 0 && (p.wait -= s) < 0) { p.anim.atk = p.anim.atkDur; p.wait = 0.35 + ((i * 7 + folk.n) % 5 === 0 ? 1.6 : 0); } }
        if (q < 70) move(p.g, p.anim, s); }
      if (folk.fresh) { folk.fresh = false; folk.forEach((p, k) => { m4.copy(folk.q); m4.setPosition(X + p.x, p.y + 0.05, Z + p.z); folk.dark.setMatrixAt(k, m4); }); folk.dark.instanceMatrix.needsUpdate = true; }
    },
    // the crowd stays home while you are outside the rock
    people(t, hero, cam, share) { if (!art) return; const d = Math.hypot(cam.position.x - X, cam.position.z - Z), show = hero.x < 1500 && open; if (!street) street = crowd(streetPlan(), (x, z) => floor(x, z) ?? C.T, (x, z, r) => { const p = collide(x, z, r); return p ? Math.hypot(p[0] - x, p[1] - z) : 0; }); if (!street.ready) { if (show) street.build(scene.scene, X, Z); return; } if (show) street.tick(t, hero, cam, share); else street.show(false); },
    get street() { return street; },
    get land() { return was !== false; },
    // the city on the map: p turns a place into a point on the picture, u is points a metre
    map(d, p, u) { const [x, y] = p(X, Z), disc = (r, c) => { d.fillStyle = c; d.beginPath(); d.arc(x, y, r * u, 0, 7); d.fill(); }, bit = (a, r, w, h, c) => { const [q, s] = at(a, r); d.save(); d.translate(x + q * u, y + s * u); d.rotate(a * D); d.fillStyle = c; d.fillRect((-h / 2) * u, (-w / 2) * u, h * u, w * u); d.restore(); };
      d.save(); disc(C.RO + 2, '#8e99a5'); disc(C.RO - 3, '#6f7986'); for (const g of C.gates) bit(g.a, 65, g.w * 2, 20, '#b9a88c'); bit(C.hall.a, 62, 13, 14, '#a08a66'); disc(C.RW, '#b9a88c'); disc(C.RM + 0.6, '#7d7266'); disc(C.RM - 0.6, '#cdb994'); for (const [a, w, r] of C.houses) bit(a, r + 3.4, w * 0.9, 6.4, '#a5493f'); for (const [t, b] of C.stairs) bit((t + b) / 2, 31.7, 13, 4, '#efe2c4'); disc(C.forge.moat, '#f08a2c'); for (let k = 0; k < 4; k++) bit(C.forge.a + 90 * k, 12, 4, 8, '#cdb994'); disc(8.4, '#6a5a50'); disc(4, '#ffb347');
      { const [q, s] = at(C.heart[0], C.heart[1]); d.fillStyle = '#7ec8f4'; d.beginPath(); d.arc(x + q * u, y + s * u, 2.6 * u, 0, 7); d.fill(); } for (const [a, r] of C.stalls) bit(a, r, 3, 2.4, '#c8683a'); d.restore(); },
  };
  window.__LRT = { ...window.__LRT, BufferAttribute, BufferGeometry, CircleGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, ShaderMaterial, Sphere, Vector3, Vector4 };
  window.__LRT.city = city; (window.__LRT.towns = window.__LRT.towns || {}).frost = city; return city;
}
