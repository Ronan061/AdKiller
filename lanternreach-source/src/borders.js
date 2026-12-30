// Zones meet in ragged, winding edges instead of straight lines and circles. The land's own colours stay as they are; the place they are read from
// wanders a little, in big bends with small frayed bits on them. Roads, water, steep ground and everything built keep their colours where they belong.
const hash = (i, j) => { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1; };
const wave = (x, z) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// how far the land's colours wander at a place, in metres
export function wander(x, z) {
  const s = (k, o) => wave(x / k + o, z / k - o * 0.7); return [66 * s(210, 3.3) + 34 * s(78, 11.7) + 17 * s(29, 23.1) + 7 * s(11, 41.9), 66 * s(210, 57.1) + 34 * s(78, 71.3) + 17 * s(29, 83.7) + 7 * s(11, 97.3)];
}
/* own(x, z, out): the old colour of a place. road(x, z): metres to the nearest road. ground(x, z): how high the land is.
   keep: [[x, z, r]] places whose surroundings must not wander. Answers the colour with wandering borders */
export function borders({ own, road, ground, keep }) {
  let mix = null;
  const G = 9, seen = new Map(), to = [0, 0];
  const calm = (x, z) => { const h = ground(x, z); let m = step(1.0, 2.2, h) * (z < 1000 ? 1 - step(18, 28, h) : 1); if (m) m *= 1 - step(0.9, 2.3, Math.abs(ground(x + 5, z) - h) + Math.abs(ground(x, z + 5) - h)); return m; }; // 1 where a colour may be moved, 0 where it has to stay. The northern wall stays as it is
  const node = (i, j) => { // worked out once for every nine metres, and kept
    const k = i * 65536 + j; let m = seen.get(k); if (m !== undefined) return m; const x = i * G, z = j * G; m = step(9, 26, road(x, z)); for (const p of keep()) { if (!m) break; const d = Math.hypot(p[0] - x, p[1] - z); if (d < p[2] + 60) m *= step(p[2], p[2] + 60, d); } if (m > 0.01) m *= calm(x, z); if (m > 0.01) { const w = wander(x, z); m *= calm(x + w[0], z + w[1]); if (m > 0.01 && road(x + w[0], z + w[1]) > 45) m += 8; } if (m <= 0.01) m = 0; seen.set(k, m); return m; // 8 more: no road anywhere near the place its colour comes from
  };
  // how much of the moved colour a place takes, and where it is read from
  const much = (x, z) => {
    const i = Math.floor(x / G), j = Math.floor(z / G); let a = node(i, j), b = node(i + 1, j), c = node(i, j + 1), d = node(i + 1, j + 1); if (!(a + b + c + d)) return 0; const clear = a > 7 && b > 7 && c > 7 && d > 7; if (a > 7) a -= 8; if (b > 7) b -= 8; if (c > 7) c -= 8; if (d > 7) d -= 8; const f = x / G - i, g = z / G - j; let m = a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g;
    const w = wander(x, z); to[0] = x + w[0]; to[1] = z + w[1]; if (!clear) m *= step(8, 15, road(to[0], to[1])); return m > 0.01 ? m : 0;
  };
  return {
    tint(x, z, out) { const m = much(x, z); if (!m) return own(x, z, out); own(to[0], to[1], out); if (m > 0.99) return out; (mix = mix || out.clone()).copy(out); own(x, z, out); return out.lerp(mix, m); },
    at(x, z) { return much(x, z) > 0.5 ? [to[0], to[1]] : [x, z]; }, // for what grows there: snow on the trees where there is snow on the ground
  };
}
