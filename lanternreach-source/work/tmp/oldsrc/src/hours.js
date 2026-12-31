// The hours of the day, after Unreal's ALRDirector::UpdateSun: a day lasts 48 minutes, nights pass quicker; the sun goes over the land, the moon takes over when it has gone, and lamps, windows and the hero's own light come up at dusk.
// At half past nine in the morning everything is as the game was drawn before there were hours. Caves and the hero screen always keep that hour.
import { Color, PointLight, ShaderChunk, Vector3 } from 'three';
const TAU = Math.PI * 2, RAD = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
export const START = 9.5, DAY_MIN = 48, NEAR = 8; const AZ = Math.atan2(40, 60), TOP = Math.asin(90 / Math.hypot(60, 90, 40)) / Math.sin(TAU * (START / 24 - 0.25)); // so that the sun stands at half past nine where it always stood
export const height = (h) => 90 * Math.sin(TAU * (h / 24 - 0.25));
export const HR = { h: START, day: 1, gold: 0, night: 0, lamp: 0, stars: 0, high: 1, low: 0, dark: false, sun: new Vector3(), moon: new Vector3(), light: new Vector3(), beam: new Color(1, 1, 1), above: new Color(1, 1, 1), fill: 1, air: new Color(1, 1, 1), tone: new Color(1, 1, 1) };
// for shaders: tone is what the open sky's light does to a thing whose light was worked out ahead; lamps are the nearest ones, [x, y, z, how strong]
export const EVE = { tone: { value: HR.tone }, lamp: { value: 0 }, near: { value: Float32Array.from({ length: NEAR * 4 }, () => 0) }, sky: { value: { x: 1, y: 0, z: 0, w: 1 } } };
const GOLD = new Color(1, 0.56, 0.24), MOON = new Color(0.5, 0.68, 1), BLUE = new Color(0.43, 0.54, 1), NAVY = new Color(0.026, 0.046, 0.105), RUST = new Color(1, 0.74, 0.55), ONE = new Color(1, 1, 1), way = (v, el, az) => v.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
const now = new Vector3(); let seen = -1;
export function pass(dt) { if (HR.dark) { HR.h = 0; return; } HR.h = (HR.h + (24 * dt * (height(HR.h) < -6 ? 2.5 : 1)) / (DAY_MIN * 60)) % 24; }
// what the light is at hour h. It only counts when the hour has moved
export function look(h) {
  if (h === seen) return HR; const jump = Math.abs(h - seen) > 0.2; seen = h; const e = height(h), turn = AZ + ((h - START) / 24) * TAU;
  HR.day = ease(-9, 18, e); HR.gold = ease(-9, 1, e) * (1 - ease(4, 28, e)); HR.night = 1 - ease(-14, -3, e); HR.lamp = HR.dark ? 0 : clamp((12 - e) / 14); HR.stars = HR.dark ? 0 : HR.night; HR.high = ease(-2, 9, e); HR.low = ease(5, 9, -e) * (HR.dark ? 0.3 : 1);
  way(HR.sun, TOP * (e / 90), turn); way(HR.moon, clamp(-e * 0.4, 11, 24) * RAD, turn + Math.PI);
  if (e > -3.5) way(now, Math.max(7 * RAD, TOP * (e / 90)), turn); else now.copy(HR.moon); if (jump || now.dot(HR.light) < 0.99999) HR.light.copy(now); // in steps of a quarter of a degree, so shadows do not crawl
  const up = e > -3.5; HR.beam.copy(up ? ONE : MOON); if (up) HR.beam.lerp(GOLD, HR.gold); HR.beam.multiplyScalar(up ? HR.high : 0.17 * HR.low); // the sun, or the moon
  HR.above.copy(BLUE).lerp(ONE, HR.day); HR.fill = mix(HR.dark ? 0.18 : 0.33, 1, HR.day); HR.air.copy(NAVY).lerp(ONE, HR.day).lerp(RUST, HR.gold * 0.55 * HR.day); HR.tone.setRGB(mix(0.13, 1, HR.day), mix(0.2, 1, HR.day), mix(0.4, 1, HR.day)).lerp(GOLD, HR.gold * 0.35 * HR.day);
  EVE.lamp.value = HR.lamp; const s = EVE.sky.value; s.x = HR.day; s.y = HR.gold; s.z = HR.stars; s.w = HR.high; return HR;
}
export const clock = (h) => { const m = Math.floor(h * 6) * 10, a = Math.floor(m / 60) % 24; return `${a % 12 || 12}:${String(m % 60).padStart(2, '0')} ${a < 12 ? 'AM' : 'PM'}`; };
// how many of the people in the streets are out of doors
export const awake = (h) => Math.max(0.14, ease(5.3, 6.7, h) * (1 - ease(20.4, 21.8, h)));
// ---------- lamps ----------
// Four real lights at most: the hero's own and the three nearest lamps. A light that is out costs one question a dot, so by day there is nothing to pay.
{ const k = 'lights_fragment_begin', a = 'pointLight = pointLights[ i ];', s = ShaderChunk[k], b = s.indexOf(a), end = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );', c = s.indexOf(end, b); if (b > 0 && c > 0) ShaderChunk[k] = s.slice(0, b) + a + '\n if ( pointLight.color.r > 0.0 ) {' + s.slice(b + a.length, c + end.length) + '\n }' + s.slice(c + end.length); }
export function makeLamps(scene, n = 3) {
  const own = new PointLight(0xffbe78, 0, 15, 1.25), L = Array.from({ length: n }, () => new PointLight(0xffb468, 0, 19, 1.3)); for (const l of [own, ...L]) scene.add(l);
  // the nearest of a list, each fading as another comes as near as it: nothing jumps
  const nearest = (list, x, y, z, k, far) => { const q = []; for (const e of list) { const d = Math.hypot(e[0] - x, e[2] - z) + Math.abs(e[1] - y) * 0.5; if (d < far && (q.length <= k || d < q[q.length - 1][0])) { q.push([d, e]); q.sort((a, b) => a[0] - b[0]); if (q.length > k + 1) q.pop(); } } const edge = q.length > k ? q[k][0] : far; return q.slice(0, k).map(([d, e]) => [e, clamp((edge - d) / 4) * clamp((far - d) / 8)]); };
  return { own, L, tick(on, hero, list, few) { // few: a slow device keeps to its own light and one lamp
    const g = on ? HR.lamp : 0; own.intensity = on ? (HR.dark ? 6 : 3.6 * g) : 0; own.position.set(hero.x + Math.sin(hero.ry + 0.9) * 0.55, hero.y + 1.55, hero.z + Math.cos(hero.ry + 0.9) * 0.55);
    const q = g > 0.02 ? nearest(list, hero.x, hero.y, hero.z, few ? 1 : n, 46) : []; for (let i = 0; i < n; i++) { const l = L[i]; if (q[i]) { const e = q[i][0]; l.position.set(e[0], e[1] + (e[3] ? 0.9 : 0), e[2]); l.intensity = 9 * g * q[i][1] * (e[3] || 1); } else l.intensity = 0; } },
    // a town whose light was worked out ahead takes its nearest lamps as plain numbers
    town(list, x, y, z) { const a = EVE.near.value; a.fill(0); if (HR.lamp < 0.02) return; nearest(list, x, y, z, NEAR, 60).forEach(([e, k], i) => a.set([e[0], e[1], e[2], k * HR.lamp], i * 4)); } };
}
