// Where the floating numbers stand, after Unreal's LRClearOf: the newest keeps its place, older ones move up out of its way, and at the top of the
// screen they go beside it. Nothing here touches the page, so it can be tried by itself: node work/floatcheck.mjs
const SIZE = { crit: 26, xp: 14, gold: 14, ally: 14 };
export const sizeOf = (text, cls) => { const s = SIZE[cls] || 18; return [text.length * s * 0.29 + 2, s * 0.56]; }; // half as wide, half as high
const boxes = []; let n = 0;
const put = (x0, y0, x1, y1) => { const b = boxes[n] || (boxes[n] = { x0: 0, y0: 0, x1: 0, y1: 0 }); n++; b.x0 = x0; b.y0 = y0; b.x1 = x1; b.y1 = y1; };
const at = { x: 0, y: 0 };
function clear(mx, my, w, h, top) {
  let x = mx, y = my, beside = false;
  for (let i = 0; i < 16; i++) {
    let hit = null; for (let j = 0; j < n; j++) { const b = boxes[j]; if (b.x0 < x + w && b.x1 > x - w && b.y0 < y + h && b.y1 > y - h) { hit = b; break; } } if (!hit) break;
    if (!beside && hit.y0 - h * 2 - 1 >= top) y = hit.y0 - h - 1; else { if (!beside) y = Math.max(my, top + h); beside = true; x = hit.x1 + w + 2; }
  }
  at.x = x; at.y = y;
}
// list: oldest first, each { sx, sy, w, h, on }; dx and dy are where it is moved to, gently. taken: [x0, y0, x1, y1] of what else is on the screen
export function spread(list, taken, dt, wide, high) {
  n = 0; for (const t of taken) put(t[0], t[1], t[2], t[3]); const k = 1 - Math.exp(-dt * 16);
  for (let i = list.length - 1; i >= 0; i--) {
    const o = list[i]; if (!o.on || o.sx + o.w < 0 || o.sx - o.w > wide || o.sy < 0 || o.sy > high) continue;
    clear(o.sx, o.sy, o.w, o.h, 6); put(at.x - o.w, at.y - o.h, at.x + o.w, at.y + o.h); const x = at.x - o.sx, y = at.y - o.sy;
    if (o.placed) { o.dx += (x - o.dx) * k; o.dy += (y - o.dy) * k; } else { o.dx = x; o.dy = y; o.placed = true; }
  }
}
