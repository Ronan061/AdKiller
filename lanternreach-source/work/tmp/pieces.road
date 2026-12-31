// The land is made in pieces as you come near. A piece used to be made in one go, up to a whole picture's worth of time and more; now the pieces you can't see yet are made a little every frame.
import { BufferAttribute, Mesh, PlaneGeometry } from 'three';
/* height(x, z): how high the ground is; drop(x, z, h): how far it is sunk there; color(x, z, out); one(): a new colour; add(mesh). A piece d is { cx, cz, seg, ts, m } */
export function pieces({ height, drop, color, road, one, material, add }) {
  const c = one(), put = (r, i, c) => { r[i * 4] = Math.min(65535, c.r * 1.12 * 32767); r[i * 4 + 1] = Math.min(65535, c.g * 1.12 * 32767); r[i * 4 + 2] = Math.min(65535, c.b * 1.12 * 32767); }; // the colour the road has here, halved so that it fits
  let queue = [], going = false;
  const begin = ({ cx, cz, seg, ts }) => { const g = new PlaneGeometry(ts, ts, seg, seg); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz); return { g, c: new Float32Array(g.attributes.position.count * 3), r: new Uint16Array(g.attributes.position.count * 4), i: 0 }; };
  // goes on with a piece until it is done or the time is up. True when the piece stands
  function make(d, ms = Infinity) {
    if (d.m) return true; const end = performance.now() + ms, j = d.job || (d.job = begin(d)), { position: p, normal: n, uv } = j.g.attributes, N = p.count;
    while (j.i < N) { for (const to = Math.min(N, j.i + 12); j.i < to; j.i++) { const i = j.i, x = p.getX(i), z = p.getZ(i), h = height(x, z); p.setY(i, h - drop(x, z, h)); const a = height(x - 0.7, z) - height(x + 0.7, z), b = height(x, z - 0.7) - height(x, z + 0.7), l = Math.hypot(a, 1.4, b); n.setXYZ(i, a / l, 1.4 / l, b / l); const by = road.near(x, z); if (by) { road.only(x, z, c); put(j.r, i, c); road.without(x, z, c); } else { color(x, z, c); put(j.r, i, c); } j.c[i * 3] = c.r * 1.12; j.c[i * 3 + 1] = c.g * 1.12; j.c[i * 3 + 2] = c.b * 1.12; uv.setXY(i, x / 7, z / 7); } if (j.i < N && performance.now() > end) return false; }
    j.g.setAttribute('color', new BufferAttribute(j.c, 3)); j.g.setAttribute('aRoad', new BufferAttribute(j.r, 4, true)); j.g.computeBoundingSphere(); const m = new Mesh(j.g, material); m.receiveShadow = true; m.visible = false; add(m); d.m = m; d.job = null; return true;
  }
  const frame = () => { const q = queue[0], end = performance.now() + (!q || q.need > 40 ? 0.5 : q.need > 18 ? 1.1 : 2.5); /* need: how many metres off it is from being seen */ while (queue.length && performance.now() < end) { if (!make(queue[0], end - performance.now())) break; queue.shift(); } going = queue.length > 0; if (going) requestAnimationFrame(frame); };
  return { make, soon(list) { queue = list; if (queue.length && !going) { going = true; requestAnimationFrame(frame); } } }; // list: the pieces that will be wanted, nearest first
}
