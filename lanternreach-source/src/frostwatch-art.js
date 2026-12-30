// Everything Frostwatch is drawn from, in a file of its own (lanternreach-frostwatch.js). The game fetches it behind the title screen and puts it up in small bites.
// Three.js comes from the game (window.__LRT), so it is not downloaded twice. Uses: city-build, city-draw, frost-plan, frost-build, frost-forge, frost-light.
import { cityPaint, citySteps, embers, FORGE_EMBERS, lava } from './city-draw.js';
import { frostSteps } from './frost-build.js';
import { LIGHT, SHEET, TINTS } from './frost-light.js';
import { CITY, setGround } from './frost-plan.js';
function points() { const s = atob(LIGHT), n = s.length / 2, o = new Uint8Array(n * 3); for (let i = 0; i < n; i++) { const m = s.charCodeAt(i), k = s.charCodeAt(n + i) * 3; for (let q = 0; q < 3; q++) o[i * 3 + q] = (m * TINTS[k + q]) / 255; } return o; }
// kit: picture(url, colour), the house sheet, the clock; gates: how high the land is at each gate
export function* make({ picture, houses, time, gates }) {
  setGround((x, z, i) => gates[i]); const paint = cityPaint(picture(SHEET, true), houses, false, time), hill = cityPaint(paint.map, houses, true, time); yield;
  const B = yield* frostSteps(); yield; const light = points(); yield; const g = yield* citySteps(B.parts, light, paint, hill);
  const l = lava(CITY.forge.moat + 0.1, time); l.position.y = CITY.M - 0.62; l.name = 'lava'; const e = embers(FORGE_EMBERS(CITY.forge, CITY.M), time); g.add(l, e); return g;
}
