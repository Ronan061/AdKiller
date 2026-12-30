import { Vector3 } from 'three';
import { CUT, REST_W, cutAt } from './models.js';
// Sparks, slashes, shock rings, domes, shots and the marks on the ground.
// Every spark of the game lives in one mesh and is moved by the graphics card from the moment it is born, so a big fight costs one draw instead of 160, and nothing is worked out per frame.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, Mesh, MeshLambertMaterial, NoColorSpace, PlaneGeometry, ShaderMaterial, Sprite, SpriteMaterial, SRGBColorSpace } from 'three';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };

// ---- the picture sheet: sixteen small shapes. Red says how solid a spot is, green how white-hot
const CELL = { glow: 0, streak: 1, star: 2, flame: 3, puff: 4, leaf: 5, shard: 6, chip: 7, wisp: 8, drop: 9, bubble: 10, dot: 11 };
function sheet() {
  const S = 64, c = canvas(S * 4, S * 4, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, S * 4, S * 4); g.globalCompositeOperation = 'lighter';
    const at = (n, f) => { g.save(); g.beginPath(); g.rect((n % 4) * S + 1, (n >> 2) * S + 1, S - 2, S - 2); g.clip(); g.translate((n % 4) * S + 32, (n >> 2) * S + 32); f(); g.restore(); };
    const blob = (x, y, r, a, hot = 0, sx = 1, sy = 1, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(255,${Math.round(hot * 255)},0,${a})`); q.addColorStop(0.45, `rgba(255,${Math.round(hot * 90)},0,${a * 0.42})`); q.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.restore(); };
    const shape = (P, fill) => { g.fillStyle = fill; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
    at(0, () => { blob(0, 0, 30, 0.9, 1); });
    at(1, () => { blob(0, 0, 29, 1, 1, 0.2, 1); blob(0, -10, 14, 1, 1, 0.3, 1); });
    at(2, () => { for (let i = 0; i < 4; i++) blob(0, 0, i % 2 ? 22 : 30, 0.9, 0.9, 0.12, 1, (i * Math.PI) / 4); blob(0, 0, 13, 1, 1); });
    at(3, () => { blob(0, 12, 16, 0.9, 0.8); blob(1, 0, 15, 0.75, 0.45, 0.75, 1.2); blob(-2, -13, 13, 0.6, 0.1, 0.5, 1.25, -0.15); });
    at(4, () => { for (const [x, y, r] of [[-9, 4, 18], [9, 6, 17], [0, -8, 18], [-2, 9, 16], [12, -6, 12], [-13, -7, 12]]) blob(x, y, r, 0.42, 0.15); });
    at(5, () => { const P = []; for (let i = 0; i <= 20; i++) { const t = i / 20; P.push([Math.sin(t * Math.PI) * 11, -26 + t * 52]); } for (let i = 20; i >= 0; i--) { const t = i / 20; P.push([-Math.sin(t * Math.PI) * 11, -26 + t * 52]); } shape(P, 'rgba(255,0,0,.95)'); g.strokeStyle = 'rgba(0,110,0,1)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 26); g.stroke(); });
    at(6, () => { shape([[0, -28], [9, -4], [4, 24], [-6, 20], [-9, -6]], 'rgba(255,40,0,.85)'); shape([[0, -28], [2, -2], [-1, 22], [-6, 20], [-9, -6]], 'rgba(0,150,0,1)'); });
    at(7, () => { shape([[-14, -9], [4, -15], [16, -2], [8, 13], [-10, 11]], 'rgba(255,0,0,1)'); shape([[-14, -9], [4, -15], [16, -2], [0, 0]], 'rgba(0,90,0,1)'); });
    at(8, () => { for (let i = 0; i < 26; i++) { const t = i / 25; blob(Math.sin(t * 5.2) * 7 * (1 - t * 0.4), -24 + t * 44, 4 + 6 * t, 0.42, 0.7 * t); } });
    at(9, () => { const P = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * TAU, k = 1 + 0.9 * Math.pow(Math.max(0, -Math.cos(a - Math.PI)), 5); P.push([Math.sin(a) * 9, Math.cos(a) * 11 * k]); } shape(P, 'rgba(255,0,0,.95)'); blob(-3, 4, 5, 0, 1); });
    at(10, () => { g.strokeStyle = 'rgba(255,60,0,.8)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 22, 0, TAU); g.stroke(); blob(0, 0, 24, 0.16, 0); blob(-8, -9, 7, 0.9, 1); });
    at(11, () => { blob(0, 0, 14, 1, 1); blob(0, 0, 9, 1, 1); });
  });
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; t.flipY = false; return t;
}
const END = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;
const SPARK_VS = `attribute vec4 aMore; uniform float uTime; uniform float fogNear; uniform float fogFar; varying vec2 vUv2; varying vec4 vC; varying float vA;
void main() { // the instance matrix carries: place + birth, speed + life, colour + solidness, cell + size + spin + pull
  vec4 a = instanceMatrix[0], b = instanceMatrix[1], c = instanceMatrix[2], d = instanceMatrix[3]; float t = uTime - a.w, k = t / b.w; if ( k < 0.0 || k >= 1.0 ) { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); return; }
  float drag = max( aMore.x, 0.01 ), e = exp( - drag * t ); vec3 v = b.xyz * e; v.y -= d.w * t; vec4 p = viewMatrix * vec4( a.xyz + b.xyz * ( 1.0 - e ) / drag - vec3( 0.0, 0.5 * d.w * t * t, 0.0 ), 1.0 );
  float size = d.y * max( 0.0, 1.0 + aMore.z * k ) * smoothstep( 0.0, 0.07, k ); vec2 q = position.xy * size;
  if ( aMore.y > 0.0 ) { vec2 w = ( viewMatrix * vec4( v, 0.0 ) ).xy; float l = length( w ); w = l > 0.001 ? w / l : vec2( 0.0, 1.0 ); q = w * q.y * ( 1.0 + aMore.y * l ) + vec2( w.y, - w.x ) * q.x; }
  else { float r = aMore.w * 6.283 + d.z * t; q = mat2( cos( r ), sin( r ), - sin( r ), cos( r ) ) * q; }
  p.xy += q; gl_Position = projectionMatrix * p; vUv2 = ( vec2( mod( d.x, 4.0 ), floor( d.x / 4.0 ) ) + vec2( uv.x, 1.0 - uv.y ) ) / 4.0; vC = c; vA = ( 1.0 - k * k ) * ( 1.0 - smoothstep( fogNear, fogFar, - p.z ) );
}`;
const SPARK_FS = `uniform sampler2D uMap; varying vec2 vUv2; varying vec4 vC; varying float vA;
void main() { vec2 m = texture2D( uMap, vUv2 ).rg; float a = m.r * vA; if ( a < 0.004 ) discard; gl_FragColor = vec4( mix( vC.rgb, vec3( 1.0 ), m.g * ( 0.8 - vC.a * 0.6 ) ), 1.0 );${END}
  gl_FragColor = vec4( gl_FragColor.rgb * a, a * max( vC.a, 0.5 ) ); }`;
const ARC_DIR = 1, SW_FADE = 0.17; // which way a sideways cut runs; how long the air behind a blade glows
const BLEND = { transparent: true, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 205, blendEquation: 100 }; // light adds, solid things cover: one material does both

// what a burst is made of follows from its colour, so every spell of the game gets its own kind of spark
function kindOf(hex, n, life) {
  const r = (hex >> 16) / 255, g = ((hex >> 8) & 255) / 255, b = (hex & 255) / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo, s = d ? d / (1 - Math.abs(2 * l - 1) + 1e-6) : 0, h = !d ? 0 : hi === r ? (((g - b) / d + 6) % 6) / 6 : hi === g ? ((b - r) / d + 2) / 6 : ((r - g) / d + 4) / 6;
  if (life <= 0.42 && n >= 6 && h > 0.08 && h < 0.18 && l > 0.6) return 'hit';
  if (h > 0.07 && h < 0.17 && s < 0.6 && l < 0.8) return 'dust'; if (l > 0.8 && h > 0.07 && h < 0.17 && s < 0.7) return 'bone';
  if (h > 0.045 && h < 0.108) return 'fire'; if (h >= 0.108 && h < 0.18) return 'gold';
  if (h >= 0.18 && h < 0.45) return l > 0.7 ? 'spirit' : 'leaf'; if (h >= 0.45 && h < 0.66) return 'ice'; if (h >= 0.66 && h < 0.86) return 'shade';
  return l > 0.66 ? 'bubble' : 'blood';
}
const MAX = 640;
export function makeEffects({ scene, time, hAt, TEX }) {
  const quad = new PlaneGeometry(1, 1), fog = { fogColor: { value: new Color() }, fogNear: { value: 1 }, fogFar: { value: 2 } }, map = sheet();
  const sparks = new InstancedMesh(quad, new ShaderMaterial({ ...BLEND, vertexShader: SPARK_VS, fragmentShader: SPARK_FS, fog: true, uniforms: { ...fog, uTime: time, uMap: { value: map } } }), MAX), M = sparks.instanceMatrix.array, more = new InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  quad.setAttribute('aMore', more); for (let i = 0; i < MAX; i++) M[i * 16 + 3] = -1e6; sparks.frustumCulled = false; sparks.renderOrder = 7; sparks.visible = false; scene.add(sparks); let at = 0, until = 0; const C = new Color(), lin = new Map(), rgb = (hex) => { let c = lin.get(hex); if (!c) lin.set(hex, (c = (C.setHex(hex), [C.r, C.g, C.b]))); return c; };
  sparks.onBeforeRender = () => { if (time.value > until) sparks.visible = false; };
  // one spark: cell, colour, how solid (0 only light, 1 covers), size, speed, pull down, drag, stretch along its way, growth, spin
  const spark = (x, y, z, cell, hex, solid, size, life, vx, vy, vz, { pull = 0, drag = 1, stretch = 0, grow = -0.5, spin = 0, late = 0, dim = 1 } = {}) => {
    const c = rgb(hex), o = at * 16, q = at * 4, born = time.value + late; M[o] = x; M[o + 1] = y; M[o + 2] = z; M[o + 3] = born; M[o + 4] = vx; M[o + 5] = vy; M[o + 6] = vz; M[o + 7] = life; M[o + 8] = c[0] * dim; M[o + 9] = c[1] * dim; M[o + 10] = c[2] * dim; M[o + 11] = solid; M[o + 12] = CELL[cell]; M[o + 13] = size; M[o + 14] = spin; M[o + 15] = pull;
    const A = more.array; A[q] = drag; A[q + 1] = stretch; A[q + 2] = grow; A[q + 3] = Math.random(); at = (at + 1) % MAX; until = Math.max(until, born + life); sparks.instanceMatrix.needsUpdate = more.needsUpdate = true; sparks.visible = true;
  };
  function burst(x, y, z, hex, n = 10, spd = 3, up = 2, life = 0.6, size = 0.35) {
    const kind = kindOf(hex, n, life), few = n < 3, go = (k = 1) => { const a = Math.random() * TAU, s = Math.sqrt(Math.random()) * spd * k * 1.45; return [Math.cos(a) * s, (Math.random() + 0.3) * up * 1.2, Math.sin(a) * s]; }, near = few ? 0 : 0.1 + size * 0.5, put = (cell, color, solid, sz, lf, v, o) => spark(x + rnd(-near, near), y + rnd(-near, near), z + rnd(-near, near), cell, color, solid, sz, lf * rnd(0.7, 1.3), ...v, o);
    for (let i = 0; i < n; i++) {
      const v = go(), r = few ? 0.5 : Math.random();
      if (few && kind !== 'fire' && kind !== 'dust' && kind !== 'bone' && kind !== 'blood') { put('glow', hex, 0, size * 1.7, life, v, { drag: 1.5, grow: -0.9 }); if (Math.random() < 0.4) put('dot', hex, 0, size * 0.5, life * 1.6, [v[0] * 2, v[1], v[2] * 2], { pull: 1, drag: 1 }); continue; }
      if (kind === 'hit') put('streak', hex, 0, size * 0.95, life, go(1.7), { pull: 4, drag: 4, stretch: 0.32 });
      else if (kind === 'dust') { if (r < 0.62 || few) put('puff', hex, 0.62, size * 2.6, life * 1.35, [v[0] * 0.7, v[1] * 0.45, v[2] * 0.7], { drag: 2.4, grow: 1.1, spin: rnd(-0.8, 0.8), dim: 0.8 }); else put('chip', hex, 1, size * 0.36, life, [v[0] * 1.3, v[1] * 1.7, v[2] * 1.3], { pull: 9, grow: 0, spin: rnd(-9, 9), dim: 0.6 }); }
      else if (kind === 'bone') { if (r < 0.86) put('chip', hex, 1, size * 0.5, life, [v[0], v[1] * 1.4, v[2]], { pull: 8, grow: 0, spin: rnd(-10, 10), dim: 0.85 }); else put('puff', hex, 0.35, size * 1.8, life, [v[0] * 0.5, v[1] * 0.4, v[2] * 0.5], { drag: 2, grow: 1 }); }
      else if (kind === 'fire') { put('flame', r < 0.35 ? 0xffb43a : r < 0.75 ? hex : 0xff5a1c, 0.12, size * rnd(1.5, 2.3), life * 0.9, [v[0] * 0.8, v[1] * 0.8, v[2] * 0.8], { pull: -2.6, drag: 1.8, stretch: 0.1, grow: -0.8 }); if (r < 0.5) put('dot', 0xffc060, 0, size * 0.42, life * 1.5, [v[0] * 1.4, v[1] * 1.6, v[2] * 1.4], { pull: 1.5, drag: 1.2 }); if (i % 5 === 4) put('puff', 0x2a2420, 0.75, size * 3, life * 1.8, [v[0] * 0.4, v[1] * 0.6 + 0.5, v[2] * 0.4], { pull: -0.6, drag: 1.4, grow: 1.4, late: 0.1, spin: 0.5 }); }
      else if (kind === 'gold') { put(r < 0.45 ? 'star' : 'dot', r < 0.3 ? 0xfff0b8 : hex, 0, size * (r < 0.45 ? 1.25 : 0.7), life * 1.15, v, { pull: 0.6, drag: 1.5, spin: rnd(-2, 2) }); }
      else if (kind === 'leaf') { if (r < 0.7) put('leaf', [0x4f9a34, 0x78b83e, 0x35782c][i % 3], 1, size * 1.1, life * 1.4, [v[0] * 1.2, v[1] * 1.3, v[2] * 1.2], { pull: 2.4, drag: 2.2, grow: -0.25, spin: rnd(-7, 7) }); else put('glow', hex, 0, size * 0.9, life, v, { pull: -0.5, drag: 1.5 }); }
      else if (kind === 'spirit') put(r < 0.7 ? 'wisp' : 'dot', r < 0.3 ? 0xd6ffe0 : hex, 0, size * (r < 0.7 ? 1.7 : 0.5), life * 1.2, [v[0] * 0.8, v[1], v[2] * 0.8], { pull: -1.2, drag: 1.4, stretch: r < 0.7 ? 0.12 : 0, grow: -0.6 });
      else if (kind === 'shade') { put(r < 0.6 ? 'wisp' : 'glow', hex, 0, size * (r < 0.6 ? 1.6 : 0.9), life, v, { pull: -0.8, drag: 1.6, stretch: r < 0.6 ? 0.14 : 0, grow: -0.6 }); if (i % 3 === 2) put('puff', 0x241236, 0.8, size * 2.4, life * 1.3, [v[0] * 0.6, v[1] * 0.4, v[2] * 0.6], { drag: 2, grow: 0.9, spin: rnd(-1, 1) }); }
      else if (kind === 'ice') { if (r < 0.6 && !few) put('shard', 0xbfe6ff, 0.55, size * 0.75, life, [v[0] * 1.3, v[1] * 1.3, v[2] * 1.3], { pull: 6, drag: 0.6, grow: -0.2, spin: rnd(-6, 6) }); else put(r < 0.8 ? 'glow' : 'star', hex, 0, size, life, v, { drag: 1.6, grow: -0.5 }); }
      else if (kind === 'bubble') put('bubble', hex, 0.1, size * rnd(0.6, 1.1), life * 1.2, [v[0] * 0.7, v[1] * 0.8, v[2] * 0.7], { pull: -1, drag: 1.5, grow: 0.3 });
      else put('drop', hex, 1, size * 0.5, life, v, { pull: 8, drag: 0.4, stretch: 0.12, grow: -0.2, dim: 0.75 });
    }
    if (kind === 'hit') spark(x, y, z, 'star', hex, 0, n > 9 ? 2.1 : 1.25, 0.15, 0, 0, 0, { grow: 0.5, drag: 0 }); else if (!few && n >= 12 && kind !== 'dust' && kind !== 'bone' && kind !== 'blood' && kind !== 'leaf') spark(x, y, z, 'glow', hex, 0, size * 7, 0.3, 0, 0, 0, { grow: 0.4 });
  }
  function dust(x, y, z, hex) { for (let i = 0; i < 2; i++) { const a = Math.random() * TAU, s = Math.random() * 0.6; spark(x + rnd(-0.25, 0.25), y, z + rnd(-0.25, 0.25), 'puff', hex, 0.55, 0.62, rnd(0.7, 1), Math.cos(a) * s, 0.4 + Math.random() * 0.3, Math.sin(a) * s, { drag: 1.5, grow: 1.4, spin: rnd(-0.8, 0.8), dim: 0.85 }); } }

  // ---- shapes that open and are gone: a handful of each, used again and again
  const shell = (geo, vs, fs, count, order = 6) => { const list = []; return (life, hex) => {
    let m = list.find((q) => !q.visible) || (list.length < count ? null : list.reduce((a, b) => (a.userData.end < b.userData.end ? a : b)));
    if (!m) { m = new Mesh(geo(), new ShaderMaterial({ ...BLEND, side: DoubleSide, uniforms: { uTime: time, uBorn: { value: 0 }, uLife: { value: 1 }, uTint: { value: new Color() }, uSeed: { value: 0 } }, vertexShader: vs, fragmentShader: fs })); m.frustumCulled = false; m.renderOrder = order; m.onBeforeRender = () => { if (time.value > m.userData.end) m.visible = false; }; scene.add(m); list.push(m); }
    const u = m.material.uniforms; u.uBorn.value = time.value; u.uLife.value = life; u.uTint.value.setHex(hex); u.uSeed.value = Math.random() * 50; m.userData.end = time.value + life; m.visible = true; return m; }; };
  const HEAD = 'uniform float uTime; uniform float uBorn; uniform float uLife; uniform vec3 uTint; uniform float uSeed;\n', LIFE = 'float k = clamp( ( uTime - uBorn ) / uLife, 0.0, 1.0 ); ';
  // the shock ring lies on the ground, hills and steps included
  const RN = 32, RM = [0.04, 0.28, 0.52, 0.76, 1.03], ringGeo = () => { const p = [], ix = []; RM.forEach((r, j) => { for (let i = 0; i <= RN; i++) { const a = (i / RN) * TAU; p.push(Math.cos(a) * r, 0, Math.sin(a) * r); if (j && i) { const q = j * (RN + 1) + i, o = q - RN - 1; ix.push(o - 1, o, q, o - 1, q, q - 1); } } }); const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); return g; };
  const rings = shell(ringGeo, `varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`, `${HEAD}varying vec2 vP;
void main() { ${LIFE}float r = length( vP ), a = atan( vP.y, vP.x ), f = 1.0 - pow( 1.0 - k, 2.4 ), n = 0.5 + 0.28 * sin( a * 13.0 + uSeed ) + 0.22 * sin( a * 37.0 - uSeed * 2.0 + r * 9.0 ) * sin( a * 5.0 + uSeed ); f *= 0.99 + 0.01 * sin( a * 7.0 + uSeed );
  float in1 = smoothstep( f + 0.02, f - 0.012, r ), edge = smoothstep( f - 0.075, f - 0.012, r ) * in1, trail = smoothstep( f - 0.5, f, r ) * in1 * ( 0.25 + 0.75 * n ); float v = ( edge + trail * 0.42 + in1 * 0.04 ) * pow( 1.0 - k, 1.1 ); if ( v < 0.004 ) discard;
  gl_FragColor = vec4( mix( uTint, vec3( 1.0 ), edge * edge * 0.4 ), 1.0 );${END}
  gl_FragColor = vec4( gl_FragColor.rgb * v, v * 0.6 ); }`, 8);
  function ringFx(x, y, z, r, hex, life = 0.6) { const m = rings(life * 1.1, hex), p = m.geometry.attributes.position, g0 = hAt(x, z), up = Math.max(0, y - g0) + 0.12; for (let i = 0; i < p.count; i++) p.setY(i, (hAt(x + p.getX(i) * r, z + p.getZ(i) * r) - g0) / r); p.needsUpdate = true; m.position.set(x, g0 + up, z); m.scale.set(r, r, r); }
  // the dome: light at its rim, thin veils rising
  const ballGeo = () => { const p = [], ix = [], N = 40, K = 20; for (let j = 0; j <= K; j++) for (let i = 0; i <= N; i++) { const t = (j / K) * Math.PI, a = (i / N) * TAU; p.push(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); if (j && i) { const q = j * (N + 1) + i, o = q - N - 1; ix.push(o - 1, o, q, o - 1, q, q - 1); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); return g; };
  const domes = shell(ballGeo, `${HEAD}varying vec3 vN; varying vec3 vE; varying vec3 vP; void main() { ${LIFE}vP = position; vec4 q = modelViewMatrix * vec4( position * ( 0.25 + 0.75 * ( 1.0 - pow( 1.0 - k, 2.6 ) ) ), 1.0 ); vN = normalMatrix * position; vE = - q.xyz; gl_Position = projectionMatrix * q; }`, `${HEAD}varying vec3 vN; varying vec3 vE; varying vec3 vP;
void main() { ${LIFE}float rim = 1.0 - abs( dot( normalize( vN ), normalize( vE ) ) ), a = atan( vP.z, vP.x ), n = 0.5 + 0.5 * sin( a * 9.0 + uSeed + vP.y * 5.0 - k * 7.0 ) * sin( a * 17.0 - uSeed + vP.y * 3.0 ); rim *= rim;
  float v = ( rim * rim * 0.95 + rim * n * 0.4 + 0.035 ) * ( 1.0 - k * k ); gl_FragColor = vec4( mix( uTint, vec3( 1.0 ), rim * rim * rim * 0.3 ), 1.0 );${END}
  gl_FragColor = vec4( gl_FragColor.rgb * v, v * 0.7 ); }`, 6);
  function sphereFx(x, y, z, r, hex, life = 0.5) { const m = domes(life, hex); m.position.set(x, y, z); m.scale.setScalar(r); }
  // the slash: a blade of light that runs round, thin at its ends
  const arcGeo = () => { const p = [], u = [], ix = [], N = 22, K = 3; for (let j = 0; j <= K; j++) for (let i = 0; i <= N; i++) { const t = i / N, a = (t - 0.5) * 2.5, r = 1 + (j / K) * 2.65; p.push(Math.sin(a) * r, Math.sin(t * Math.PI) * 0.12 * r - 0.1, Math.cos(a) * r); u.push(t, j / K); if (j && i) { const q = j * (N + 1) + i, o = q - N - 1; ix.push(o - 1, o, q, o - 1, q, q - 1); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(u), 2)); g.setIndex(ix); return g; };
  const arcs = shell(arcGeo, `varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`, `${HEAD}varying vec2 vU;
void main() { ${LIFE}float t = vU.x, r = vU.y, h = min( 1.15, k * 2.1 ), tail = smoothstep( h - 0.85, h, t ) * smoothstep( h + 0.02, h - 0.02, t ), tip = smoothstep( 0.0, 0.3, t ) * smoothstep( 1.0, 0.8, t ); float top = 0.55 + 0.45 * tip, edge = smoothstep( top - 0.3, top - 0.04, r ) * smoothstep( top, top - 0.05, r );
  float v = tail * tip * ( edge + r * r * 0.32 * smoothstep( top, top - 0.1, r ) * ( 0.7 + 0.3 * sin( r * 40.0 + uSeed ) ) ) * ( 1.0 - k * k ); if ( v < 0.004 ) discard; gl_FragColor = vec4( mix( uTint, vec3( 1.0 ), edge * 0.7 ), 1.0 );${END}
  gl_FragColor = vec4( gl_FragColor.rgb * v, v * 0.55 ); }`, 4);
  function arcFx(x, y, z, ry) { const m = arcs(0.26, 0xffc873), D = 0.075; m.material.uniforms.uBorn.value += D; m.userData.end += D; m.position.set(x, y + 1.05, z); m.rotation.set(0, ry, 0); m.scale.set(ARC_DIR, 1, 1); m.rotation.z = rnd(-0.14, 0.14); } // it waits for the blade and runs the same way
  // Dec 30: the light a blade leaves behind it: a ribbon between the places the blade itself has just been. They are worked out from the arm's own movement, so it is as round at 20 pictures a second as at 120
  const SN = 26, SR = 4, swGeo = () => { const u = [], ix = []; for (let i = 0; i < SN; i++) for (let j = 0; j < SR; j++) { u.push(i / (SN - 1), j / (SR - 1)); if (i && j) { const q = i * SR + j, o = q - SR; ix.push(o - 1, o, q, o - 1, q, q - 1); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(SN * SR * 3), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(u), 2)); g.setIndex(ix); g.setDrawRange(0, 0); return g; };
  const swipes = shell(swGeo, 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 ); }', `${HEAD}varying vec2 vU;
void main() { float cut = uLife - ${SW_FADE.toFixed(2)}, a = clamp( ( uTime - uBorn - vU.x * cut ) / ${SW_FADE.toFixed(2)}, 0.0, 1.0 ), r = vU.y, f = ( 1.0 - a ) * ( 1.0 - a ), in1 = smoothstep( 0.0, 0.16, vU.x );
  float edge = smoothstep( 0.6, 0.93, r ) * smoothstep( 1.0, 0.95, r ), v = f * in1 * ( edge * 0.85 + r * r * 0.4 * ( 0.75 + 0.25 * sin( r * 34.0 + uSeed ) ) * smoothstep( 1.0, 0.94, r ) ); if ( v < 0.004 ) discard;
  gl_FragColor = vec4( mix( uTint, vec3( 1.0 ), edge * f * 0.6 ), 1.0 );${END}
  gl_FragColor = vec4( gl_FragColor.rgb * v, v * 0.4 ); }`, 10);
  const LOW = new Vector3(), TOP = new Vector3(), POSE = [];
  function swipe(g, s, hex) { // after the arm has moved: s is what moves it
    const fresh = s.atk > (s.la || 0); s.la = s.atk; if (fresh) { s.rib = null; s.rn = 0; } if (!(s.atk > 0) || s.rn >= SN) return;
    const p = g.userData.p, w = p && p.weapon; if (!w || !g.visible) return; const sd = s.side || 0, [A, B] = CUT[sd], t = 1 - s.atk / s.atkDur; if (t < A) return;
    const upto = Math.min(SN, Math.floor(((t - A) / (B - A)) * (SN - 1)) + 1); if (upto <= s.rn) return;
    if (!s.rib) { if (w.userData.long === undefined) { let l = 0; w.traverse((o) => { if (o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); l = Math.max(l, o.geometry.boundingBox.max.y + o.position.y); } }); w.userData.long = l; } if (!(w.userData.long > 0.3)) { s.rn = SN; return; }
      const cut = (B - A) * s.atkDur; s.rib = swipes(cut + SW_FADE, hex); s.rib.userData.of = s; s.rib.material.uniforms.uBorn.value = time.value - (t - A) * s.atkDur; s.rib.geometry.setDrawRange(0, 0); }
    const m = s.rib; if (m.userData.of !== s) { s.rn = SN; return; } const P = m.geometry.attributes.position, keep = [p.armR.rotation.x, p.elR.rotation.x, p.torso.rotation.y, w.rotation.x, p.body.rotation.y], L = w.userData.long;
    const put = (q) => { p.armR.rotation.x = q[0]; p.elR.rotation.x = q[1]; p.torso.rotation.y = q[2]; w.rotation.x = q[3]; p.body.rotation.y = q[4]; };
    for (let i = s.rn; i < upto; i++) { const q = cutAt(sd, i / (SN - 1), POSE); q[3] += REST_W; put(q); w.updateWorldMatrix(true, false); LOW.set(0, L * 0.34, 0).applyMatrix4(w.matrixWorld); TOP.set(0, L * 1.02, 0).applyMatrix4(w.matrixWorld); for (let j = 0; j < SR; j++) { const k = j / (SR - 1); P.setXYZ(i * SR + j, LOW.x + (TOP.x - LOW.x) * k, LOW.y + (TOP.y - LOW.y) * k, LOW.z + (TOP.z - LOW.z) * k); } }
    put(keep); w.updateWorldMatrix(true, false); s.rn = upto; P.needsUpdate = true; m.geometry.setDrawRange(0, (upto - 1) * (SR - 1) * 6);
  }

  // ---- shots
  const orbs = new Map(), orbTex = new CanvasTexture(canvas(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.2, 'rgba(255,255,255,.95)'); q.addColorStop(0.34, 'rgba(210,210,210,.55)'); q.addColorStop(1, 'rgba(120,120,120,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); g.globalCompositeOperation = 'lighter'; for (let arm = 0; arm < 3; arm++) for (let i = 0; i < 22; i++) { const t = i / 21, a = (arm / 3) * TAU + t * 3.2, r = 7 + t * 21, w = 6.5 * (1 - t) + 1; const b = g.createRadialGradient(32 + Math.cos(a) * r, 32 + Math.sin(a) * r, 0, 32 + Math.cos(a) * r, 32 + Math.sin(a) * r, w); b.addColorStop(0, `rgba(255,255,255,${0.3 * (1 - t)})`); b.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = b; g.fillRect(0, 0, 64, 64); } })); orbTex.colorSpace = SRGBColorSpace;
  function orb(d) { let m = orbs.get(d.c); if (!m) orbs.set(d.c, (m = new SpriteMaterial({ map: orbTex, color: d.c, transparent: true, depthWrite: false, blending: 2 }))); const s = new Sprite(m); s.scale.setScalar(d.s * 1.9); s.renderOrder = 7; scene.add(s); return s; }
  let arrowGeo = null, arrowMat = null; function arrow(k) { // one mesh: shaft, head and three feathers; it flies along +z
    if (!arrowGeo) { const p = [], n = [], c = [], tri = (A, B, D, col) => { const u = B.map((v, i) => v - A[i]), w = D.map((v, i) => v - A[i]), q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...q) || 1; for (const v of [A, B, D]) { p.push(...v); n.push(q[0] / l, q[1] / l, q[2] / l); c.push(...col); } }, tube = (z0, r0, z1, r1, N, col) => { for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = ((i + 1) / N) * TAU, P = (t, r, z) => [Math.cos(t) * r, Math.sin(t) * r, z]; tri(P(a, r0, z0), P(b, r0, z0), P(b, r1, z1), col); tri(P(a, r0, z0), P(b, r1, z1), P(a, r1, z1), col); } };
      tube(-0.45, 0.018, 0.45, 0.018, 5, [0.36, 0.22, 0.1]); tube(0.42, 0.055, 0.64, 0, 4, [0.55, 0.58, 0.62]); tube(0.42, 0.055, 0.4, 0, 4, [0.4, 0.42, 0.46]); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5, d = [Math.cos(a), Math.sin(a)], F = (r, z) => [d[0] * r, d[1] * r, z], col = i ? [0.8, 0.77, 0.68] : [0.62, 0.16, 0.1]; for (const flip of [0, 1]) { const Q = [F(0.015, -0.2), F(0.075, -0.3), F(0.075, -0.46), F(0.015, -0.44)]; if (flip) Q.reverse(); tri(Q[0], Q[1], Q[2], col); tri(Q[0], Q[2], Q[3], col); } }
      arrowGeo = new BufferGeometry(); for (const [k2, a] of [['position', p], ['normal', n], ['color', c]]) arrowGeo.setAttribute(k2, new BufferAttribute(new Float32Array(a), 3)); arrowMat = new MeshLambertMaterial({ vertexColors: true }); }
    const g = new Group(); g.add(new Mesh(arrowGeo, arrowMat)); g.scale.setScalar(k); scene.add(g); return g; }

  // ---- the marks on the ground
  const paint = (name, f) => { const old = TEX[name]; if (!old) return; const c = canvas(256, 256, (g) => { g.translate(128, 128); f(g); }); old.image = c; old.dispose(); old.needsUpdate = true; };
  paint('ring', (g) => { g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineCap = 'round'; g.shadowColor = 'rgba(255,255,255,.7)'; g.shadowBlur = 9; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 110, a + 0.2, a + Math.PI / 2 - 0.2); g.stroke(); g.save(); g.rotate(a); g.beginPath(); g.moveTo(92, 0); g.lineTo(119, -11); g.lineTo(112, 0); g.lineTo(119, 11); g.closePath(); g.fill(); g.restore(); } g.shadowBlur = 0; g.globalAlpha = 0.45; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 96, 0, TAU); g.stroke(); });
  paint('danger', (g) => { const q = g.createRadialGradient(0, 0, 10, 0, 0, 126); q.addColorStop(0, 'rgba(255,50,30,.10)'); q.addColorStop(0.8, 'rgba(255,50,30,.34)'); q.addColorStop(0.93, 'rgba(255,90,50,.5)'); q.addColorStop(1, 'rgba(255,60,40,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 127, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,190,130,.95)'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 119, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,150,90,.6)'; for (let i = 0; i < 24; i++) { g.save(); g.rotate((i / 24) * TAU); g.beginPath(); g.moveTo(112, 0); g.lineTo(96, -5); g.lineTo(100, 0); g.lineTo(96, 5); g.closePath(); g.fill(); g.restore(); } });
  for (const make of [rings, domes, arcs, swipes]) make(0.01, 0xffffff).visible = false; // one of each is there from the start, so its paint is made ready behind the title screen
  return { burst, dust, ringFx, sphereFx, arcFx, swipe, orb, arrow };
}
