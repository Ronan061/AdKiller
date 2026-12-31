import fs from 'fs'; const F = {}; const r = (f, a, b) => { F[f] ??= fs.readFileSync('src/' + f, 'utf8'); if (F[f].split(a).length !== 2) throw new Error(f + ' ' + a); F[f] = F[f].replace(a, () => b); }; const N = 'nature.js';
r(N, 'function birch(seed, lod) {', `// after Unreal's broadleaf trees: a stout trunk that forks low, limbs you can see, and an open, uneven crown with sky between its parts
const LEAFY = { // height, how far the limbs reach, how low the first one leaves the trunk, thickness, limbs
  3: [8.6, 2.9, 2.0, 1, 5], 8: [9.4, 3.1, 2.5, 1.16, 6], 15: [8.0, 2.5, 2.3, 0.95, 5] };
function leafy(seed, lod) {
  const S = new Shape(seed), [H, W, low, R, N] = LEAFY[seed], fork = low + 0.9, lean = S.u(-0.35, 0.35), top = [lean * 0.5 + S.u(-0.4, 0.4), H - 1.1, S.u(-0.4, 0.4)], at = (y) => { const t = clamp(y / top[1]); return [lean * Math.sin(t * 2.6) + top[0] * t * t, y, top[2] * t * t]; };
  const limbs = [], clumps = [[top[0], top[1], top[2], 1.05], [top[0] * 0.7 + S.u(-0.5, 0.5), top[1] - 1.35, S.u(-0.5, 0.5), 1.2]], a0 = S.u(0, 6.28);
  for (let i = 0; i < N; i++) { // each limb goes out and then up, with one bough at its end and one part of the way along on the side
    const a = a0 + i * 2.4 + S.u(-0.2, 0.2), t = i / (N - 1), b = at(mix(low, fork + 1.7, t)), d = W * mix(1.02, 0.66, t) * S.u(0.86, 1.1), y = mix(low + 2.1, H - 2.0, t) + S.u(-0.3, 0.35), e = [b[0] + Math.cos(a) * d, y, b[2] + Math.sin(a) * d], m = [mix(b[0], e[0], 0.5), mix(b[1], e[1], 0.36), mix(b[2], e[2], 0.5)], q = a + (i % 2 ? 0.75 : -0.75), s = [m[0] + Math.cos(q) * d * 0.5, mix(m[1], e[1], 0.95) + S.u(0, 0.4), m[2] + Math.sin(q) * d * 0.5];
    limbs.push([b, m, e, s, mix(0.2, 0.13, t) * R]); clumps.push([e[0], e[1] + 0.15, e[2], S.u(1.0, 1.25)], [s[0], s[1] + 0.1, s[2], S.u(0.85, 1.05)]);
  }
  const T = [[0, -0.35, 0], [0.02, 0.35, 0], at(1.4), at(low + 0.2), at(fork + 1), at(H * 0.72), top], Q = [0.62, 0.42, 0.33, 0.3, 0.2, 0.11, 0.03].map((v) => v * R), pick = lod ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6];
  S.tube(pick.map((i) => T[i]), pick.map((i) => Q[i] * (lod && !i ? 0.85 : 1)), [9, 5, 4][lod], 'oak', (p) => mix(1.5, 0.85, clamp(p[1] / 6)), { flare: lod ? 0 : 0.6 });
  for (const [b, m, e, s, w] of limbs) { if (lod > 1) { S.tube([b, e], [w * 0.9, 0.03], 3, 'oak', 1); continue; } S.tube(lod ? [b, m, e] : [b, add(b, add(m, b, -1), 0.5), m, add(add(m, add(e, m, -1), 0.5), [0, 0.12, 0]), e], lod ? [w, w * 0.7, 0.03] : [w * 1.25, w * 0.9, w * 0.72, w * 0.5, 0.03], lod ? 3 : 6, 'oak', 1.05); S.tube([m, s], [w * 0.5, 0.02], lod ? 3 : 4, 'oak', 1); }
  crown(S, clumps, [top[0] * 0.5, H * 0.62, 0], { pics: ['oakA', 'oakB'], per: 7.4, size: 1.5, dark: 0.36, sway: 0.55, lod }); return S.geo();
}
function birch(seed, lod) {`);
r(N, '[[1, 2].map((s) => (l) => oak(s * 11, l)), (l) => willow(5, l)]', '[[3, 8, 15].map((s) => (l) => leafy(s, l)), (l) => willow(5, l)]'); r(N, '(bog(it) ? 2 : spot(it) < 0.5 ? 0 : 1)', '(bog(it) ? 3 : Math.floor(spot(it) * 2.999))');
F[N] = F[N].replace(/function oak\(seed, lod\) \{[\s\S]*?\n\}\n/, '');
r(N, "sh.uniforms.uHere = HERE;\n    // the twelve", "sh.uniforms.uHere = HERE; sh.uniforms.uEve = EVE.sky;\n    // the twelve"); r(N, "( 0.82 + 0.36 * dC.r ) * mix( vec3( 1.0 ), vec3( 0.90, 0.975, 1.13 ), snow );\n", "( 0.82 + 0.36 * dC.r ) * mix( vec3( 1.0 ), vec3( 0.90, 0.975, 1.13 ), snow );\n      { vec3 c = diffuseColor.rgb; float hi = max( c.r, max( c.g, c.b ) ), lw = min( c.r, min( c.g, c.b ) ); diffuseColor.rgb = mix( c, vec3( hi ) * vec3( 0.8, 0.62, 0.6 ), ( 1.0 - uEve.x ) * 0.6 * smoothstep( 0.55, 0.95, 1.0 - lw / max( hi, 0.001 ) ) * step( c.g, c.r ) * smoothstep( 0.75, 0.45, c.g / max( c.r, 0.001 ) ) ); } // red earth under a blue moon would be black: by night the eye sees less colour\n"); r(N, "'ground3'", "'ground4'");
if (!/import .*EVE/.test(F[N])) F[N] = "import { EVE } from './hours.js';\n" + F[N];
const M = 'main.js'; r(M, "fr.userData.sp = 1.2 + i * 0.6; g.add(fr); parts.push(fr); }", "fr.userData.sp = 1.2 + i * 0.6; fr.onBeforeRender = () => { const t = EVE.tone.value; fr.material.color.setRGB(0.807 * t.r, 0.965 * t.g, t.b); }; g.add(fr); parts.push(fr); }");
for (const f in F) fs.writeFileSync('src/' + f, F[f]);
