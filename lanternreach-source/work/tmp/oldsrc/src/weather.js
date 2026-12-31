import { HR } from './hours.js';
// Weather for Lanternreach: each biome has a few kinds of weather that come and go (showers, drifting spores,
// windblown leaves, quarry dust, snowfall and blizzards, swamp storms with lightning, mist). Everything is original.
// The falling things are a few thousand points that move on the graphics card (nothing is updated per particle in code),
// kept in a box that follows the camera, so the cost stays tiny.
import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a);
// each kind of weather: how much rain, snow, leaves, dust, glowing spores, mist and wind, and whether lightning comes
const KINDS = {
  clear: {}, pollen: { motes: 0.25 }, drizzle: { rain: 0.32, fog: 0.2, dim: 0.15 }, shower: { rain: 0.7, fog: 0.3, wind: 0.3, dim: 0.3 },
  spores: { motes: 0.85 }, sporeDrizzle: { motes: 0.5, rain: 0.3, fog: 0.25, dim: 0.15 },
  breezy: { leaves: 0.55, wind: 0.55 }, gusty: { leaves: 1, wind: 1 }, leafShower: { rain: 0.6, leaves: 0.35, wind: 0.5, fog: 0.25, dim: 0.25 },
  mist: { fog: 0.65, motes: 0.15, dim: 0.1 }, fenRain: { rain: 0.8, fog: 0.45, wind: 0.2, dim: 0.3 },
  dusty: { dust: 0.6, wind: 0.5 }, dustStorm: { dust: 1, wind: 1, fog: 0.35, dim: 0.15 },
  flurries: { snow: 0.3, wind: 0.2 }, snowfall: { snow: 0.6, wind: 0.3, fog: 0.15, dim: 0.1 }, heavySnow: { snow: 0.9, wind: 0.5, fog: 0.35, dim: 0.2 }, blizzard: { snow: 1, wind: 1, fog: 0.7, white: 1, dim: 0.25 },
  heat: { motes: 0.12, wind: 0.2 }, sandStorm: { dust: 1, wind: 1, fog: 0.55, dim: 0.2 },
  cave: { motes: 0.22 }, swampMist: { fog: 0.75, motes: 0.3, dim: 0.15 }, storm: { rain: 1, fog: 0.45, wind: 0.7, storm: 1, dim: 0.45 },
};
// which weather each biome gets, with how often (weights)
const BIOME_WX = {
  vale: [['clear', 5], ['pollen', 2], ['drizzle', 2], ['shower', 2]],
  forest: [['spores', 5], ['sporeDrizzle', 2]],
  downs: [['breezy', 4], ['gusty', 2], ['leafShower', 2], ['clear', 1]],
  fen: [['mist', 4], ['drizzle', 2], ['fenRain', 2]],
  quarry: [['dusty', 4], ['dustStorm', 1.5], ['clear', 2]],
  snow: [['flurries', 3], ['snowfall', 4], ['heavySnow', 2], ['blizzard', 1.2], ['clear', 1]],
  swamp: [['drizzle', 3], ['swampMist', 3], ['storm', 2]],
  desert: [['clear', 4], ['heat', 3], ['dusty', 2.5], ['sandStorm', 1.2]],
  cave: [['cave', 1]], // underground: no sky, only drifting dust in the torchlight
};
const CH = ['rain', 'snow', 'leaves', 'dust', 'motes', 'fog', 'wind', 'storm', 'white', 'dim'];

function tex(draw) { const c = document.createElement('canvas'); c.width = c.height = 64; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const DOT = () => tex(g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const STREAK = () => tex(g => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(30, 0, 4, 64); });
const LEAF = () => tex(g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, 32, 26, 12, 0.6, 0, 7); g.fill(); });

// one cloud of falling or drifting things around the camera
function cloud(n, size, map, additive, spin = 1) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = Math.random() * size.x; pos[i * 3 + 1] = Math.random() * size.y; pos[i * 3 + 2] = Math.random() * size.z; seed[i] = Math.random(); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, uTime: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uBox: { value: size.clone() }, uVel: { value: new THREE.Vector3(0, -10, 0) }, uSwirl: { value: 0 }, uAmount: { value: 0 }, uSize: { value: 6 }, uScale: { value: 400 }, uSpin: { value: 1 }, uColor: { value: new THREE.Color(1, 1, 1) }, uAlpha: { value: 0.6 } },
    vertexShader: `attribute float seed; uniform float uTime, uSwirl, uAmount, uSize, uScale, uSpin; uniform vec3 uCenter, uBox, uVel; varying float vA; varying float vRot;
      void main() {
        vec3 p = position + uVel * uTime * (0.75 + seed * 0.5);
        p.x += sin(uTime * (0.7 + seed) + seed * 40.0) * uSwirl; p.z += cos(uTime * (0.6 + seed) + seed * 31.0) * uSwirl;
        p = mod(p - uCenter, uBox) - uBox * 0.5 + uCenter;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float d = -mv.z; vA = step(seed, uAmount) * smoothstep(1.0, 4.0, d) * (1.0 - smoothstep(uBox.x * 0.35, uBox.x * 0.5, d));
        vRot = (seed * 6.283 + uTime * (seed - 0.5) * 3.0) * uSpin;
        gl_PointSize = uSize * uScale / max(d, 0.5); gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 uColor; uniform float uAlpha; varying float vA; varying float vRot;
      void main() { if (vA < 0.01) discard; vec2 c = gl_PointCoord - 0.5; float s = sin(vRot), co = cos(vRot); vec2 r = vec2(c.x * co - c.y * s, c.x * s + c.y * co) + 0.5;
        vec4 t = texture2D(map, ${additive ? 'gl_PointCoord' : 'r'}); float a = t.a * uAlpha * vA; if (a < 0.01) discard; gl_FragColor = vec4(uColor, a); }`,
    transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  if (spin === 0) mat.uniforms.uSpin.value = 0;
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.visible = false; pts.renderOrder = 5; return pts;
}

export function makeWeather(scene, renderer) {
  const box = new THREE.Vector3(42, 22, 42);
  const rain = cloud(3000, box, STREAK(), false, 0), flakes = cloud(4200, box, DOT(), false), leaves = cloud(600, box, LEAF(), false), motes = cloud(900, box, DOT(), true);
  for (const p of [rain, flakes, leaves, motes]) scene.add(p);
  const cur = {}, tgt = {}; for (const c of CH) cur[c] = tgt[c] = 0;
  let biome = null, kind = 'clear', left = 0, t = 0, flash = 0, nextBolt = rnd(6, 14), boltNow = false;
  const choose = b => { const list = BIOME_WX[b] || BIOME_WX.vale; let s = 0; for (const [, wt] of list) s += wt; let r = Math.random() * s; for (const [k, wt] of list) { r -= wt; if (r <= 0) return k; } return list[0][0]; };
  // Dec 22: each spell lasts about ten minutes, and each biome remembers its weather, so stepping out and back keeps it
  const memo = {};
  const setKind = (k, keep) => { kind = k; const v = KINDS[k] || {}; for (const c of CH) tgt[c] = v[c] || 0; left = keep != null ? keep : rnd(540, 660); if (biome) memo[biome] = { k, until: t + left }; };
  const enter = b => { const m = memo[b]; if (m && m.until > t + 5) setKind(m.k, m.until - t); else setKind(choose(b)); };
  const api = {
    get kind() { return kind; }, get state() { return cur; }, get flash() { return flash; }, get bolt() { const b = boltNow; boltNow = false; return b; },
    // jump straight to a biome's weather (when the game starts or you travel)
    snap(b) { biome = b; enter(b); for (const c of CH) cur[c] = tgt[c]; },
    force(k) { setKind(k); for (const c of CH) cur[c] = tgt[c]; },
    update(dt, cx, cz, b, camY) {
      t += dt;
      if (b !== biome) { biome = b; enter(b); } else if ((left -= dt) <= 0) { let k = choose(b); for (let i = 0; i < 6 && k === kind; i++) k = choose(b); setKind(k); } // a new spell is a change of weather
      // changes ease in over about ten seconds
      const k = Math.min(1, dt / 10); for (const c of CH) cur[c] += (tgt[c] - cur[c]) * k;
      const wind = cur.wind, wx = 1.5 + wind * 7, wz = 0.6 + wind * 2.5, center = [cx, camY + 4, cz];
      const set = (p, amt, vel, swirl, size, col, alpha) => { p.visible = amt > 0.01; if (!p.visible) return; const u = p.material.uniforms; u.uTime.value = t; u.uCenter.value.set(...center); u.uVel.value.set(...vel); u.uSwirl.value = swirl; u.uAmount.value = Math.min(1, amt); u.uSize.value = size; u.uScale.value = renderer.domElement.height * 0.5; u.uColor.value.set(col); if (p !== motes) u.uColor.value.multiply(HR.tone).addScalar(0.05 * HR.night); u.uAlpha.value = alpha; };
      set(rain, cur.rain, [wx * 0.5, -22, wz * 0.5], 0, 1.9, 0xc8d4e0, 0.6);
      set(flakes, Math.max(cur.snow, cur.dust), cur.snow >= cur.dust ? [wx * 0.55, -2.4 - wind * 1.5, wz * 0.55] : [wx * 0.9, 0.15, wz], cur.snow >= cur.dust ? 0.8 : 0.4, cur.snow >= cur.dust ? 0.42 : 0.2, cur.snow >= cur.dust ? 0xffffff : 0xd8c4a0, cur.snow >= cur.dust ? 0.85 : 0.45);
      set(leaves, cur.leaves, [wx * 1.1, -1.1, wz * 0.9], 1.4, 0.4, 0xd8a040, 0.95);
      set(motes, cur.motes, [0.2, 0.25, 0.15], 1.2, 0.32, biome === 'forest' ? 0x8fffd8 : biome === 'swamp' ? 0xc8ff90 : 0xfff2b0, 0.75);
      // lightning in storms: a quick double flash; the thunder follows a moment later in the sound
      flash = Math.max(0, flash - dt * 5);
      if (cur.storm > 0.5) { if ((nextBolt -= dt) <= 0) { nextBolt = rnd(7, 18); flash = 1; boltNow = true; setTimeout(() => { flash = Math.max(flash, 0.7); }, 140); } } else nextBolt = rnd(4, 10);
    },
  };
  return api;
}
