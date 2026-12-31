// Names keep out of each other's way, after Unreal's LRNameRoom: the nearest come first, whoever has a quest keeps theirs, a name that would lie over
// another fades out, and all of them come in gently when they enter the view.
import { Vector3 } from 'three';
const V = new Vector3(), rooms = [], list = []; let used = 0;
// people: each { lab, mk }, those with lab.visible take part
export function nameRoom(people, camera, dt) {
  let n = 0; const T = Math.tan((camera.fov * 0.0087266) / (camera.zoom || 1)), wide = T * camera.aspect;
  for (const e of people) { const l = e.lab; if (!l) continue; if (!l.visible) { if (!e.said) l.material.opacity = 0; continue; } V.copy(l.position).applyMatrix4(camera.matrixWorldInverse); const d = -V.z; if (d < 0.3) { if (!e.said) l.material.opacity = 0; continue; } const q = list[n] || (list[n] = {}); n++; q.l = l; q.d = d; q.said = !!e.said; q.first = e.said ? -1 : e.mk && e.mk.visible ? 0 : 1; // names give way to what somebody says
    q.x = V.x / (d * wide); q.y = V.y / (d * T); q.w = (l.scale.x * 0.5 * (l.userData.wide || 1)) / (d * wide); q.h = (l.scale.y * 0.4) / (d * T); }
  for (let i = n; i < list.length; i++) list[i].l = null; list.length = n; list.sort((a, b) => a.first - b.first || a.d - b.d); used = 0;
  for (const q of list) {
    const m = q.l.material; if (!q.said && (Math.abs(q.x) - q.w > 1 || Math.abs(q.y) - q.h > 1)) { m.opacity = 0; q.l.visible = false; continue; } // out of view: it comes in gently after the next turn
    const k = m.opacity > 0.5 ? 0.85 : 1.05; let free = true; if (q.first > 0 || (q.first === 0 && used && rooms[0].said)) for (let i = 0; i < used; i++) { const r = rooms[i]; if (Math.abs(r.x - q.x) < r.w + q.w * k && (q.first > 0 || r.said) && Math.abs(r.y - q.y) < r.h + q.h * k) { free = false; break; } } // one already on view needs a real overlap before it goes, so nothing flickers
    if (free) { const r = rooms[used] || (rooms[used] = {}); used++; r.x = q.x; r.y = q.y; r.w = q.w; r.h = q.h; r.said = q.said; } if (q.said) continue;
    m.opacity = free ? Math.min(1, m.opacity + dt * 5) : Math.max(0, m.opacity - dt * 5); if (!free && m.opacity <= 0) q.l.visible = false;
  }
}
