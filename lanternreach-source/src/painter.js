// The zone maps and cave charts used to be painted while the game was loading, all seventeen of them, before the title could show.
// Now a map is a sheet of 16 by 16 squares and only the squares someone looks at are painted: while playing, the few round the hero that the small map
// shows (at the start of play and after a jump at once, and never blank: a square that comes into view gets a rough coat first); with the big map open, the ones in view, first roughly and then finely. On the title page the rest is painted ahead, a little in every picture.
//   sheet(cv)  what is needed to paint one map: { B dots a side, S its width, im and base the dots, bg and g the two brushes, dot(i, j) works out one dot,
//              over({ x0, y0, x1, y1 }) draws roads, trees and houses on that part, warm() gets that ready in small steps }
//   now()      what is looked at: { cv, x, y, r: the hero's map, spot and how far the small map sees; mode: 'title', 'map' or 'play'; all: every map that may be wanted, with the part in view }
//   shown()    told when there is something new to see on the big map
const N = 16, Q = 6; // squares a side, and how many dots a rough dot stands for
export function mapPainter({ sheet, now, shown }) {
  const sheets = new Map(), clamp = (v, a, b) => Math.max(a, Math.min(b, v)); let on = false, job = null, last = 0, fresh = 0, told = 0;
  const get = (cv) => { let p = sheets.get(cv); if (!p) { p = sheet(cv); p.px = new Uint32Array(p.im.data.buffer); p.dots = new Uint8Array(p.B * p.B); p.sq = new Uint8Array(N * N); p.coat = new Uint8Array(N * N); p.left = N * N; p.rough = false; sheets.set(cv, p); } return p; };
  // one square: its dots and two more all round, so that no edge shows, and then what stands on them
  function* fine(p, k) {
    const { B, S } = p, tx = k % N, ty = (k / N) | 0, w = S / N, a = (t) => Math.max(0, Math.floor(t * B / N) - 2), z = (t) => Math.min(B, Math.ceil((t + 1) * B / N) + 2), i0 = a(tx), i1 = z(tx), j0 = a(ty), j1 = z(ty); let n = 0;
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { if (p.dots[j * B + i]) continue; if (!(++n & 31)) yield; p.dot(i, j); p.dots[j * B + i] = 1; }
    if (p.warm) { yield* p.warm(); p.warm = null; } yield; const g = p.g; p.bg.putImageData(p.im, 0, 0, i0, j0, i1 - i0, j1 - j0); yield;
    g.save(); g.beginPath(); g.rect(tx * w, ty * w, w, w); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(p.base, 0, 0, S, S); p.over({ x0: tx * w, y0: ty * w, x1: tx * w + w, y1: ty * w + w }); g.restore();
    p.sq[k] = 1; p.left--;
  }
  // the whole map in big dots, under the squares that are not painted yet
  function* rough(p) {
    const { B, S, px, dots, g } = p, w = S / N; let n = 0;
    for (let j = 0; j < B; j += Q) for (let i = 0; i < B; i += Q) { const k = j * B + i; if (!dots[k]) { if (!(++n & 31)) yield; p.dot(i, j); } const c = px[k]; for (let b = j; b < Math.min(B, j + Q); b++) for (let a = i; a < Math.min(B, i + Q); a++) if (!dots[b * B + a]) px[b * B + a] = c; }
    yield; p.bg.putImageData(p.im, 0, 0); g.save(); g.beginPath(); for (let k = 0; k < N * N; k++) if (!p.sq[k]) g.rect((k % N) * w, ((k / N) | 0) * w, w, w); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(p.base, 0, 0, S, S); g.restore(); p.rough = true;
  }
  // one square in big dots, right now: a millisecond
  function coat(p, k) {
    const { B, S, px, dots, g } = p, w = S / N, tx = k % N, ty = (k / N) | 0, lo = (t) => { const a = Math.max(0, Math.floor(t * B / N) - 2); return a - a % Q; }, hi = (t) => Math.min(B, Math.ceil((t + 1) * B / N) + 2), i0 = lo(tx), i1 = hi(tx), j0 = lo(ty), j1 = hi(ty);
    for (let j = j0; j < j1; j += Q) for (let i = i0; i < i1; i += Q) { const q = j * B + i; if (!dots[q]) p.dot(i, j); const c = px[q]; for (let b = j; b < Math.min(B, j + Q); b++) for (let a = i; a < Math.min(B, i + Q); a++) if (!dots[b * B + a]) px[b * B + a] = c; }
    p.bg.putImageData(p.im, 0, 0, i0, j0, i1 - i0, j1 - j0); g.save(); g.beginPath(); g.rect(tx * w, ty * w, w, w); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(p.base, 0, 0, S, S); g.restore(); p.coat[k] = 1;
  }
  // the nearest unpainted square to (x, y) that touches the box, or -1
  function nearest(p, x, y, x0, y0, x1, y1) {
    if (!p.left) return -1; const w = p.S / N, c = (v) => clamp(Math.floor(v / w), 0, N - 1); if (x1 < 0 || y1 < 0 || x0 > p.S || y0 > p.S) return -1; let best = -1, bd = 1e9;
    for (let ty = c(y0); ty <= c(y1); ty++) for (let tx = c(x0); tx <= c(x1); tx++) { const k = ty * N + tx; if (p.sq[k]) continue; const d = Math.hypot(clamp(x, tx * w, tx * w + w) - x, clamp(y, ty * w, ty * w + w) - y) + Math.hypot(tx * w + w / 2 - x, ty * w + w / 2 - y) * 1e-3; if (d < bd) { bd = d; best = k; } }
    return best;
  }
  function next(n) {
    const p = get(n.cv), k = nearest(p, n.x, n.y, n.x - n.r, n.y - n.r, n.x + n.r, n.y + n.r); if (k >= 0) { const w = p.S / N; return { run: fine(p, k), here: n.x >= (k % N) * w && n.x < (k % N) * w + w && n.y >= ((k / N) | 0) * w && n.y < ((k / N) | 0) * w + w }; }
    if (n.mode === 'play') return null;
    for (const v of n.all) if (!get(v.cv).rough && get(v.cv).left) return { run: rough(get(v.cv)), sort: 'rough' };
    for (const v of n.all) { const p = get(v.cv), k = nearest(p, (v.x0 + v.x1) / 2, (v.y0 + v.y1) / 2, v.x0, v.y0, v.x1, v.y1); if (k >= 0) return { run: fine(p, k) }; }
    return null;
  }
  function step() {
    const t0 = performance.now(), dt = last ? Math.min(500, t0 - last) : 16, n = now(); last = t0;
    if (!job) job = next(n);
    const lim = n.mode === 'title' ? 8 : n.mode === 'map' ? clamp(dt * 0.5, 12, 100) : job && job.here ? clamp(dt * 0.12, 3, 8) : clamp(dt * 0.04, 1, 3);
    while (job && performance.now() - t0 < lim) if (job.run.next().done) { fresh = job.sort === 'rough' ? 2 : Math.max(fresh, 1); job = next(n); }
    if (fresh && n.mode === 'map' && (!job || fresh > 1 || t0 - told > 600)) { fresh = 0; told = t0; shown(); }
    if (job) requestAnimationFrame(step); else { on = false; last = 0; }
  }
  // paints what the small map sees now, for so many milliseconds at most
  function finish(ms, n = now()) {
    const p = get(n.cv), end = performance.now() + ms, seen = () => nearest(p, n.x, n.y, n.x - n.r, n.y - n.r, n.x + n.r, n.y + n.r); let k; job = null; // what was begun is not lost: its dots are kept
    while ((k = seen()) >= 0) { const run = fine(p, k); while (!run.next().done) if (performance.now() > end) return; }
  }
  function atOnce() {
    const n = now(); if (n.mode !== 'play') return; const p = get(n.cv); if (!p.left || p.rough) return; const w = p.S / N, c = (v) => clamp(Math.floor(v / w), 0, N - 1), here = c(n.y) * N + c(n.x), jumped = !p.sq[here] && !p.coat[here];
    if (jumped) finish(40, n);
    // what shows on the small map gets its coat now; what lies just past its rim one square a picture, the nearest first. On the frog a whole row came into view in one picture, and that was a jolt
    const see = n.see || n.r; let best = -1, bd = 1e9; for (let ty = c(n.y - n.r); ty <= c(n.y + n.r); ty++) for (let tx = c(n.x - n.r); tx <= c(n.x + n.r); tx++) { const k = ty * N + tx; if (p.sq[k] || p.coat[k]) continue; const d = Math.hypot(clamp(n.x, tx * w, tx * w + w) - n.x, clamp(n.y, ty * w, ty * w + w) - n.y); if (d <= see) coat(p, k); else if (d < bd) { bd = d; best = k; } }
    if (best >= 0) coat(p, best);
  }
  const look = () => { atOnce(); if (on) return; if (!job) job = next(now()); if (job) { on = true; requestAnimationFrame(step); } };
  look.sheets = sheets; look.finish = finish; return look; // to be called whenever a map is drawn
}
