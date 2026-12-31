// How the creatures move, after Unreal's LRBeastMove.cpp. The feet follow a step cycle fitted to the speed a creature really has and the legs are
// bent to reach them, so a foot on the ground stays where it was put; the body bobs, leans and lunges above its feet. Only looks: no place, speed or blow of the game is touched.
import { Quaternion, Vector3 } from 'three';
const TAU = 6.2832, DEG = 0.017453, clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, wave = (x) => Math.sin(TAU * x), swell = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, near = (a, b, dt, q) => a + (b - a) * Math.min(1, dt * q);
const WAY = { boar: 'toss', stag: 'toss', bear: 'swipe' }, GRAZES = { stag: 1.0, boar: 0.42 };
const S = [0, 0], Q = new Quaternion(), V = new Vector3();
// where a foot is in its step: on the ground it goes back as fast as the creature goes forward, then it swings to the front
function stepAt(turn, duty) { turn -= Math.floor(turn); if (turn < duty) { S[0] = 1 - (2 * turn) / duty; S[1] = 0; return; } const s = (turn - duty) / (1 - duty), m = (-2 * (1 - duty)) / duty, s2 = s * s, s3 = s2 * s; S[0] = -(2 * s3 - 3 * s2 + 1) + (s3 - 2 * s2 + s) * m + (3 * s2 - 2 * s3) + (s3 - s2) * m; S[1] = Math.sin(Math.PI * s) ** 1.4; }
// a leg of two bones seen from the side; j: the knee and the foot at rest, seen from the hip, and which way the knee points. z, y: where the foot should be
function bend(leg, knee, j, z, y) {
  const a = j.a, b = j.b, d = clamp(Math.hypot(z, y), Math.abs(a - b) + 0.01, (a + b) * 0.9995), to = Math.atan2(z, -y), up = to + j.way * Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), kz = Math.sin(up) * a, ky = -Math.cos(up) * a, fz = Math.sin(to) * d, fy = -Math.cos(to) * d, low = Math.atan2(fz - kz, ky - fy);
  leg.rotation.x = j.u0 - up; knee.rotation.x = j.l0 - low - leg.rotation.x;
}
export const joint = (kz, ky, fz, fy, back) => { const off = kz - (fz * ky) / fy; return { a: Math.hypot(kz, ky), b: Math.hypot(fz - kz, fy - ky), u0: Math.atan2(kz, -ky), l0: Math.atan2(fz - kz, ky - fy), fz, fy, way: Math.abs(off) > 0.012 ? Math.sign(off) : back ? -1 : 1 }; };

// s: the creature's state as the game keeps it (speed, atk, hit, dead). Gives false for those that hop, wind along or fly: animCreature moves them
export function walks(g, s, dt) {
  const u = g.userData.u, body = g.userData.body, kind = g.userData.kind, L = u.legs; if (!L || !L.length || u.hop || u.fly || (L.length < 4 && !u.arms && L.length !== 2) || kind === 'lurker' || kind === 'toad' || kind === 'ridefrog') return false;
  const k = body.userData.k || 1, bug = !!u.spider || L.length > 4, four = L.length === 4 && !bug && !u.arms, tall = (u.high || (g.userData.h || 1.4) / k), hip = L[0].position.y || 0.5, size = k * (g.scale.x || 1), ride = kind === 'steed';
  if (!s.gait) { s.gait = { c: Math.random(), u: 0, turn: 0, ry: g.rotation.y, own: Math.random() * 90, side: 1, look: 0, nod: 0, down: 0, f: 0 }; if (bug) s.gait.base = L.map((l) => [l.rotation.x, l.rotation.y, l.rotation.z]); }
  const m = s.gait, v = (s.sm * (s.k || 1)) / size, stride = bug ? 0.34 : (four ? 0.66 : 0.8) * hip, U = v / stride, pace = s.dead ? 0 : clamp((s.sm * (s.k || 1)) / 0.9), t = s.t + m.own;
  m.u = near(m.u, U, dt, 5); const trot = swell(1.3, 2.5, m.u), run = swell(3.4, 5, m.u) * (kind === 'bear' || !four ? 0.5 : 1), long = 1 + 0.3 * swell(6, 13, m.u); let stretch = (0.8 + 0.3 * trot + (bug ? 0.5 : 0.75) * run) * long, duty = bug ? 0.6 - 0.06 * trot : 0.64 - 0.13 * trot - 0.17 * run; if (!four && !bug) duty = 0.6 - 0.1 * trot;
  const turns = (0.5 * U) / stretch; m.c = (m.c + turns * dt) % 1; s.ph += TAU * turns * dt; const c = m.c, reach = duty * stretch * stride * pace;
  let d = g.rotation.y - m.ry; m.ry = g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); m.turn = near(m.turn, s.dead || dt < 0.001 ? 0 : clamp(d / dt, -4.5, 4.5), dt, 5);
  // the blow: gathers itself, then throws its weight in at the moment the game has always struck, and comes slowly back
  let wind = 0, blow = 0; if (s.atk > 0 && !s.dead) { const q = 1 - s.atk / s.atkDur; if (q < (m.q || 0)) m.side = -m.side; m.q = q; wind = swell(0, 0.22, q) * (1 - swell(0.3, 0.42, q)); blow = swell(0.3, 0.45, q) * (1 - swell(0.5, 1, q)); } else m.q = 1; if (s.slam > 0) wind = Math.max(wind, swell(0, 0.5, s.slam));
  const jolt = s.hit > 0 ? Math.sin((Math.PI * Math.min(s.hit, 0.18)) / 0.18) * m.side * (tall * size > 2.6 ? 0.4 : 1) : 0, breath = wave(t * 0.3), calm = (1 - pace) * (s.wary || s.dead ? 0 : 1) * (1 - Math.max(wind, blow));
  { const e = Math.floor(t / 3.4), h = (q) => { const r = Math.sin((e + Math.floor(m.own * 7)) * 12.9898 + q) * 43758.5; return r - Math.floor(r); }; m.look = near(m.look, (h(1) * 2 - 1) * calm, dt, 4); m.nod = near(m.nod, (h(2) * 1.4 - 0.4) * calm, dt, 4); m.down = near(m.down, GRAZES[kind] && h(3) < 0.5 ? calm : 0, dt, 2.2); }
  // dying: the legs give way, then it goes over and settles
  let fall = 0; if (s.dead) { s.dt = (s.dt || 0) + dt; fall = clamp(s.dt * clamp(1.7 / Math.sqrt(Math.max(0.6, (size * tall) / 1.3)), 0.8, 2)); } else s.dt = 0; const buckle = swell(0, 0.32, fall), over = clamp((fall - 0.16) / 0.62), drop = over * over * (1 - 0.05 * (fall > 0.78 ? Math.sin((Math.PI * (fall - 0.78)) / 0.22) : 0)), shut = 1 - fall;
  let x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0; const bank = -clamp(m.turn * 0.09, -0.24, 0.24) * pace, walk = 1 - trot, way = WAY[kind] || 'bite', sway = ride ? 0.35 : 1;
  if (bug) { y = 0.012 * tall * wave(2 * c) * pace; rx = 0.02 * wave(2 * c + 0.2) * pace; ry = 0.044 * wave(c) * pace; rz = 0.026 * wave(c + 0.25) * pace; }
  else if (!four) { y = tall * pace * (-0.01 - 0.012 * run + 0.018 * trot * wave(2 * c + 0.25)); x = 0.022 * tall * walk * pace * wave(c - 0.05); rx = DEG * (3 + 4 * trot + 6 * run) * pace; ry = DEG * (5 + 3 * trot) * Math.cos(TAU * c) * pace; rz = 0.038 * wave(c - 0.05) * pace + bank; }
  else { y = tall * pace * (-0.02 - 0.02 * run + sway * (0.008 * walk * wave(2 * c) + 0.016 * trot * (1 - run) * wave(2 * c + 0.25) + 0.03 * run * wave(c + 0.3))); rx = -DEG * sway * (1.2 * walk * wave(2 * c + 0.1) + 7 * run * wave(c + 0.08)) * pace; ry = DEG * sway * 1.8 * wave(c + 0.2) * pace * (1 - run); rz = DEG * sway * 1.6 * wave(c) * pace * (1 - run) + bank * (ride ? 0 : 1); }
  y += 0.006 * tall * breath * (1 - pace); x += 0.01 * tall * Math.sin(t * 0.6) * calm * (ride ? 0 : 1);
  z += (-0.07 * wind + 0.17 * blow) * tall; y += (bug ? 0.05 * wind - 0.03 * blow : -0.05 * wind - 0.02 * blow) * tall;
  if (!four && !bug) { rx += DEG * (-6 * wind + 13 * blow); ry += DEG * m.side * (-14 * wind + 16 * blow); } else if (way === 'toss') { rx += DEG * (6 * wind - 9 * blow); rz += DEG * 4 * m.side * blow; } else if (way === 'swipe') { rx += DEG * (-15 * wind + 5 * blow); ry += DEG * m.side * (6 * wind - 9 * blow); } else { rx += DEG * (-3 * wind + 5 * blow); rz += DEG * 3 * m.side * blow; }
  z -= 0.05 * tall * Math.abs(jolt); rx -= 0.07 * Math.abs(jolt); ry += 0.087 * jolt; rz += 0.1 * jolt; rx += 0.1 * m.down;
  if (s.dead) { x = z = ry = 0; y = -0.2 * hip * 1.4 * buckle * (1 - drop); rx = 0.157 * buckle * (1 - drop); rz = 0; }
  // it leans about its middle and not about the ground under it
  const mid = hip * 1.1; z -= mid * Math.sin(rx); x += mid * Math.sin(rz);
  // rooted ones sink, bugs roll onto their backs, the rest lie down on their sides
  if (s.dead) { const wide = u.wide || 0.25; if (bug) { if (kind === 'scorpion') { rz = 0.12 * drop; y -= 0.12 * drop; } else { rz = 2.98 * drop; y += tall * 0.72 * drop; } } else { rz = 1.5 * drop; y += wide * 0.55 * drop; } }
  body.position.set(x * k, y * k - (s.dead ? Math.max(0, s.dt - 3) * 0.4 : 0), z * k); body.rotation.set(rx, ry, rz);
  // the legs
  if (bug) L.forEach((l, i) => { const B = m.base[i], n = L.length / 2, row = i >> 1, sd = l.position.x < 0 ? -1 : 1; stepAt(c + ((row + (sd < 0 ? 1 : 0)) % 2 ? 0.5 : 0) - row * 0.05, duty); const out = (u.outs && u.outs[i]) || 0.6; let lift = S[1] * pace * 0.16 * tall, fwd = S[0] * reach; if (row === 0) { lift += (0.42 * wind + 0.1 * blow) * tall; fwd += 0.12 * tall * blow; } else if (row === 1 && n > 3) lift += 0.12 * tall * wind; if (calm > 0.1 && row === Math.floor(t / 1.3) % 5) lift += 0.08 * tall * calm * Math.max(0, Math.sin(t * 5 + sd)) ** 2;
    l.rotation.set(B[0], B[1] - sd * Math.atan2(fwd, out) * shut, B[2] + sd * (Math.atan2(lift - y, out) * shut - (kind === 'scorpion' ? -0.45 : 0.75) * fall * (0.85 + 0.05 * ((i * 7) % 5)))); });
  else { Q.setFromEuler(body.rotation).invert(); let low = 0; L.forEach((l, i) => { const front = l.position.z > 0 || L.length < 4, left = l.position.x < 0; let lag = left ? 0 : 0.5; if (L.length === 4) { const w = front ? (left ? 0.25 : 0.75) : left ? 0 : 0.5, tr = front ? (left ? 0.5 : 1) : left ? 0 : 0.5, r = front ? (left ? 0.46 : 0.6) : left ? 0 : 0.13; lag = mix(mix(w, tr, trot), r, run); } stepAt(c - lag, duty);
      const j = u.joints && u.joints[i], limp = (front ? 0.24 : -0.16) + (left ? 0.16 : -0.07); let fz = S[0] * reach, fy = S[1] * pace * hip * (0.13 + 0.05 * trot + 0.1 * run); if (four && front && way === 'swipe') { if ((left ? 1 : -1) === m.side) { fz += (0.1 * wind + 0.62 * blow) * hip; fy += (0.75 * wind + 0.32 * blow) * hip; } else fy += 0.3 * wind * hip; } else if (four && front && way === 'bite') { fz += 0.18 * blow * hip; fy += 0.05 * blow * hip; }
      if (j) { V.set(l.position.x - x, l.position.y + j.fy + fy - (s.dead ? 0 : y), l.position.z + j.fz + fz - z); if (s.dead) { bend(l, u.knees[i], j, j.fz, j.fy * (1 - 0.2 * buckle)); l.rotation.x = mix(l.rotation.x, limp, drop); u.knees[i].rotation.x = mix(u.knees[i].rotation.x, 0.25 * -j.way + 0.1, drop); return; } V.applyQuaternion(Q); bend(l, u.knees[i], j, V.z - l.position.z, Math.min(-0.2 * hip, V.y - l.position.y)); }
      else { const a = Math.asin(clamp(fz / hip, -0.8, 0.8)); if (S[1] === 0) low = Math.max(low, hip * (1 - Math.cos(a))); l.rotation.x = s.dead ? limp * drop : -a - rx * 0.8; } }); if (!u.joints && !s.dead) body.position.y -= low * 0.7 * k * pace; }
  // head, arms, tail and sting
  if (u.head) { const h = u.head.rotation; let hx = -0.7 * rx * (1 - Math.max(wind, blow)) - 0.024 * breath * (1 - pace) - 0.15 * m.nod - 0.04 * wave(2 * c + 0.13) * pace + (GRAZES[kind] || 0) * m.down, hy = 0.5 * m.look - 0.8 * ry * pace + clamp(m.turn * 0.13, -0.38, 0.38), hz = -0.6 * rz; if (way === 'toss') { hx += DEG * (28 * wind - 26 * blow); hy += DEG * 10 * m.side * blow; hz += DEG * 9 * m.side * blow; } else if (way === 'bite' && four) { hx += DEG * (-15 * wind + 12 * blow); hy += DEG * 10 * m.side * blow; hz += DEG * 14 * m.side * blow; } else hx += DEG * (-8 * wind + 8 * blow); h.set((hx - 0.087 * Math.abs(jolt)) * shut + 0.12 * drop, (hy - 0.28 * jolt) * shut + 0.16 * drop, (hz + 0.14 * jolt) * shut); }
  if (u.arms) u.arms.forEach((a, i) => { const right = i > 0, w = right || kind === 'rootjaw' ? 1 : 0.35, lift = kind === 'rootjaw' ? 2.4 : 1.95, h = bug ? 0 : (right ? -1 : 1) * DEG * (18 + 8 * trot + 10 * run) * Math.cos(TAU * (c - 0.04)) * pace; a.rotation.x = (h - 0.035 * breath - (s.slam > 0 ? 2.9 * swell(0, 0.5, s.slam) : bug ? 0.45 * wind + 0.25 * blow : w * (lift * wind + 0.66 * blow))) * (1 - drop) - 0.25 * drop; });
  if (u.tail) u.tail.rotation.y = ((s.wary ? 0.09 : 0.23) * wave(t * 0.42) * (0.5 + 0.5 * wave(t * 0.11)) + 0.12 * wave(c + 0.3) * pace) * shut - clamp(m.turn * 0.09, -0.3, 0.3);
  if (u.sting) u.sting.rotation.x = (0.035 * Math.sin(t * 1.5) - 0.18 * wind + 0.75 * blow) * shut + 0.5 * fall;
  return true;
}
// how the ground lies under a creature: it is worked out ten times a second and followed smoothly
export function lie(e, dt, hAt) {
  const g = e.g, a = e.anim, u = g.userData.u; if (g.rotation.order !== 'YXZ') g.rotation.order = 'YXZ'; const L = a.lie || (a.lie = { t: Math.random() * 0.1, x: 0, z: 0 }), upright = !u || u.fly || u.arms && !u.spider || !u.legs || (u.legs.length < 4 && g.userData.kind !== 'toad');
  L.t -= dt; if (L.t <= 0 && !a.dead) { L.t = 0.1; if (upright) L.x = L.z = 0; else { const r = Math.max(0.35, (e.r || 0.5) * 0.9), s = Math.sin(e.ry) * r, c = Math.cos(e.ry) * r, f = hAt(e.x + s, e.z + c) - hAt(e.x - s, e.z - c), q = hAt(e.x + c, e.z - s) - hAt(e.x - c, e.z + s); L.x = Math.abs(f) > 2.4 * r ? 0 : clamp(-Math.atan2(f, 2 * r), -0.5, 0.5); L.z = Math.abs(q) > 2.4 * r ? 0 : clamp(Math.atan2(q, 2 * r), -0.4, 0.4); } }
  g.rotation.x = near(g.rotation.x, L.x, dt, 6); g.rotation.z = near(g.rotation.z, L.z, dt, 6);
}
