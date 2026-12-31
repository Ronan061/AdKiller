// Everything Frostwatch is drawn from, in a file of its own (lanternreach-frostwatch.js). The game fetches it behind the title screen and puts it up in small bites.
// Three.js comes from the game (window.__LRT), so it is not downloaded twice. Uses: city-build, city-draw, frost-plan, frost-build, frost-forge, frost-light.
import { cityPaint, citySteps, embers, FORGE_EMBERS, lava } from './city-draw.js';
import { blaze, WARM } from './fires.js';
import { frostSteps } from './frost-build.js';
import { clear, portals } from './frost-portals.js';
import { throne } from './frost-throne.js';
import { LIGHT, SHEET, TINTS } from './frost-light.js';
import { CITY, setGround } from './frost-plan.js';
function points() { const s = atob(LIGHT), n = s.length / 2, o = new Uint8Array(n * 3); for (let i = 0; i < n; i++) { const m = s.charCodeAt(i), k = s.charCodeAt(n + i) * 3; for (let q = 0; q < 3; q++) o[i * 3 + q] = (m * TINTS[k + q]) / 255; } return o; }
// kit: picture(url, colour), the house sheet, the clock; gates: how high the land is at each gate
export function* make({ picture, houses, time, gates }) {
  setGround((x, z, i) => gates[i]); const paint = cityPaint(picture(SHEET, true), houses, false, time), hill = cityPaint(paint.map, houses, true, time); yield;
  const B = yield* frostSteps(); yield; const light = points(); yield* clear(B.parts); yield; const g = yield* citySteps(B.parts, light, paint, hill);
  const l = lava(CITY.forge.moat + 0.1, time); l.position.y = CITY.M - 0.62; l.name = 'lava'; const e = embers(FORGE_EMBERS(CITY.forge, CITY.M), time); g.add(l, e); const F = B.fires, by = new Map(); for (const f of F) { const k = Math.floor(f[0] / 34) + ',' + Math.floor(f[2] / 34); if (!by.has(k)) by.set(k, []); by.get(k).push([...f, WARM, f[3] > 1 ? 2 : 1]); } const R = CITY.forge, flare = []; for (let i = 0; i < 26; i++) { const a = i * 13.85 + ((i * 7) % 5), r = R.island + 0.7 + ((i * 0.618) % 1) * (R.moat - R.island - 1.5); if (Math.abs(((a - R.a + 765) % 90) - 45) < 13) continue; const k = [0.7, 1, 1.35, 0.85, 1.15][i % 5]; flare.push([Math.cos((a * Math.PI) / 180) * r, CITY.M - 0.66, Math.sin((a * Math.PI) / 180) * r, 1.1 * k, 1.7 * k, WARM, 2, -1]); } by.set('lava', flare); yield; const E = throne(), end = (yield* citySteps(E.parts, E.light, paint, hill, 1, -1)).children[0]; end.name = 'hallEnd'; const Q = yield* portals(B.parts, light), arches = (yield* citySteps(Q.parts, Q.light, paint, hill, 1, -1)).children[0]; arches.name = 'portals'; by.set('seat', E.fires.map((f) => [...f, WARM, 3])); for (const l2 of by.values()) g.add(blaze(l2, time)); g.add(end, arches); return g;
}
