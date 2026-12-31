// Everything Sunspan is drawn from, in a file of its own (lanternreach-sunspan.js). The game fetches it as you come near the desert and puts it up in small bites.
// Three.js comes from the game (window.__LRT), so it is not downloaded twice. Uses: city-build, city-draw, sun-plan, sun-kit, sun-build, sun-light.
import { cityPaint, citySteps } from './city-draw.js';
import { sunSteps } from './sun-build.js';
import { COUNT, LIGHT, SHEET, TINTS } from './sun-light.js';
function points(unzip) { const s = unzip(LIGHT, COUNT * 2), n = COUNT, o = new Uint8Array(n * 3); let m = 0; for (let i = 0; i < n; i++) { m = (m + s[i]) & 255; const k = s[n + i] * 3; for (let q = 0; q < 3; q++) o[i * 3 + q] = (m * TINTS[k + q]) / 255; } return o; }
export function* make({ picture, houses, time, unzip, eve = null }) {
  const sheet = picture(SHEET, true), paint = cityPaint(sheet, houses, false, time, null, eve), fine = cityPaint(sheet, houses, false, time, [44, 62], eve); fine.color = paint.color; yield; const B = yield* sunSteps(); yield; const light = points(unzip); yield; const g = yield* citySteps(B.parts, light, paint, null, 1, -1, { upto: 9, size: 1.2, paint: fine }); g.paint = paint; g.lamps = B.lamps; return g;
}
