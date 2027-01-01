// rig.js: fewer things for the processor to walk through and draw.
import { farther } from './far.js';
import { wild } from './wild.js';
import { BufferAttribute, BufferGeometry, Color, Matrix4, MeshLambertMaterial, Object3D, Skeleton, SkinnedMesh, Sphere, Vector3, DoubleSide } from 'three';
/* ---------- a creature of twenty loose pieces becomes one skin ----------
   Every piece keeps moving with the joint it hung on, so the animation code stays as it is. Glowing eyes keep their glow through one more number per point. */
const skins = new Map(), mats = {}; let still = null;
const skinMat = (two) => mats[+two] || (mats[+two] = Object.assign(new MeshLambertMaterial({ vertexColors: true, ...(two ? { side: DoubleSide } : {}) }), {
  onBeforeCompile(sh) { // a lit colour, or its own light where glow is 1
    sh.vertexShader = 'attribute float glow; varying float vGlow;\n' + sh.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vGlow = glow;');
    sh.fragmentShader = 'varying float vGlow;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix( outgoingLight, diffuseColor.rgb, vGlow );\n#include <opaque_fragment>');
  }, customProgramCacheKey: () => 'oneskin' }));
export function oneSkin(model, key, shade) {
  const sculpted = wild(model, key, shade); if (sculpted || shade) return sculpted || model; // most creatures have a sculpted body by now (wild.js)
  const u = model.userData.u || {}, parts = new Set(); for (const e of Object.values(u)) for (const o of Array.isArray(e) ? e : [e]) if (o && o.isObject3D) parts.add(o);
  model.updateMatrixWorld(true); const list = [], bones = [], num = new Map(); let two = false;
  model.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || Array.isArray(m.material)) return; const t = m.material;
    if (t.transparent || t.map || !(t.isMeshLambertMaterial || t.isMeshBasicMaterial) || (t.emissive && t.emissive.getHex())) return;
    const b = parts.has(m) || m.children.length ? m : m.parent; if (!num.has(b)) { num.set(b, bones.length); bones.push(b); } if (t.side === DoubleSide) two = true; list.push([m, num.get(b)]);
  });
  if (list.length < 3 || bones.length > 60) return model;
  const inv = new Matrix4().copy(model.matrixWorld).invert(); let g = skins.get(key);
  if (!g) {
    const P = [], N = [], C = [], J = [], G = [], c = new Color(), q = new Matrix4(), v = new Vector3(), n = new Vector3(), I = [];
    for (const [m, b] of list) {
      let geo = m.geometry; const flat = m.material.flatShading; if (flat && geo.index) geo = geo.toNonIndexed(); if (flat) { if (geo === m.geometry) geo = geo.clone(); geo.computeVertexNormals(); }
      q.multiplyMatrices(inv, m.matrixWorld); const nm = q.clone().invert().transpose(), base = P.length / 3, p = geo.attributes.position, r = geo.attributes.normal; c.copy(m.material.color); const flip = q.determinant() < 0;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(q); P.push(v.x, v.y, v.z); n.fromBufferAttribute(r, i).transformDirection(nm); N.push(Math.round(n.x * 127), Math.round(n.y * 127), Math.round(n.z * 127), 0); C.push(c.r, c.g, c.b); J.push(b, 0, 0, 0); G.push(m.material.isMeshBasicMaterial ? 1 : 0); }
      const x = geo.index ? geo.index.array : null, k = x ? x.length : p.count; for (let i = 0; i < k; i += 3) { const a = x ? x[i] : i, d = x ? x[i + 1] : i + 1, e = x ? x[i + 2] : i + 2; I.push(base + a, base + (flip ? e : d), base + (flip ? d : e)); }
    }
    g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Int8Array(N), 4, true)); g.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); g.setAttribute('glow', new BufferAttribute(new Uint8Array(G), 1));
    g.setAttribute('skinIndex', new BufferAttribute(new Uint8Array(J), 4)); const w = new Uint8Array(J.length); for (let i = 0; i < w.length; i += 4) w[i] = 255; g.setAttribute('skinWeight', new BufferAttribute(w, 4, true)); g.setIndex(new BufferAttribute(P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I), 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.5; g.n = list.length; skins.set(key, g);
  }
  if (g.n !== list.length) return model; // not the creature this skin was made for
  const s = new SkinnedMesh(g, skinMat(two)); model.add(s); s.updateMatrixWorld(true);
  s.bind(new Skeleton(bones, bones.map((b) => new Matrix4().copy(b.matrixWorld).invert().multiply(model.matrixWorld))), new Matrix4());
  s.boundingSphere = new Sphere().copy(g.boundingSphere); s.castShadow = true; farther(s, Math.min(3, Math.max(0.6, g.boundingSphere.radius / 1.7))); for (const [m] of list) if (parts.has(m) || m.children.length) m.material = none(); else m.parent.remove(m);
  return model;
}
const none = () => still || (still = Object.assign(new MeshLambertMaterial(), { visible: false })); // a joint that used to be a piece itself

/* ---------- things that never move are not worked out again ---------- */
const nothing = () => {};
export function freeze(o) { o.updateMatrixWorld(true); o.updateMatrixWorld = nothing; o.updateWorldMatrix = nothing; return o; }
// the scenery in patches, and the town group that dressTowns() marks as standing still
export function freezeWorld(scene, cells) { let n = 0; for (const c of cells) { freeze(c.m); n++; } scene.traverse((g) => { if (g.userData.still) for (const m of g.children) if (m.isMesh) { freeze(m); n++; } }); return n; }

// Jan 1: when a picture is drawn, what is hidden is not worked out either. It is once, the first time, and again as soon as it shows
export function skipHidden(scene) {
  const P = Object3D.prototype, old = P.updateMatrixWorld; let on = false;
  P.updateMatrixWorld = function (force) {
    if (!on) return old.call(this, force);
    if (this.matrixAutoUpdate) this.updateMatrix();
    if (this.matrixWorldNeedsUpdate || force) { if (this.matrixWorldAutoUpdate === true) { if (this.parent === null) this.matrixWorld.copy(this.matrix); else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix); } this.matrixWorldNeedsUpdate = false; force = true; }
    for (const o of this.children) { if (o.visible) o.updateMatrixWorld(force); else if (!once.has(o)) { once.add(o); o.updateMatrixWorld(force); } else if (force) o.matrixWorldNeedsUpdate = true; }
  };
  const once = new WeakSet(); scene.updateMatrixWorld = function (force) { on = true; try { P.updateMatrixWorld.call(this, force); } finally { on = false; } };
}

// little flames and lamp glows are only drawn when they are in view
export function cullSparks(scene) { scene.traverse((o) => { const p = o.isPoints && !o.frustumCulled && o.geometry.attributes.position; if (!p || p.count > 4 || !p.count) return; o.geometry.computeBoundingSphere(); o.geometry.boundingSphere.radius += 3; o.frustumCulled = true; }); }

/* ---------- first looks without a stumble ----------
   A thing drawn for the first time has to be sent to the graphics chip, and its paint made ready. warm() does that for a couple of things a frame, before they come into view. */
export function makeWarm(renderer, scene, camera) {
  const seen = new WeakSet(), queue = [], on = []; let made = false;
  return {
    // every kind of paint in the world, made ready behind the title screen
    paints(extra) { if (made) return; made = true; const list = [], had = new Set(), take = (o) => { if (!o.material || !(o.isMesh || o.isPoints || o.isSprite || o.isLine)) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { const k = m.uuid + (o.isInstancedMesh ? 'i' + !!o.instanceColor : '') + (o.isSkinnedMesh ? 's' : '') + o.receiveShadow; if (had.has(k)) return; had.add(k); } list.push(o); };
      scene.traverse(take); for (const o of extra) o.traverse(take); const f = { traverse: (g) => list.forEach(g), traverseVisible: nothing }; try { renderer.compileAsync(f, camera, scene).catch(nothing); } catch { /* it will be made ready when it is first seen */ } return list.length; },
    also(g) { try { renderer.compileAsync(g, camera, scene).catch(nothing); } catch { /* made ready when first seen */ } },
    add(o) { if (!seen.has(o)) { seen.add(o); queue.push(o); } },
    before() { for (let i = 0; i < 2 && queue.length;) { const o = queue.shift(); if (!o.parent || !o.visible || !o.frustumCulled) { if (o.frustumCulled) seen.delete(o); continue; } o.frustumCulled = false; on.push(o); i++; } },
    after() { while (on.length) on.pop().frustumCulled = true; },
  };
}
