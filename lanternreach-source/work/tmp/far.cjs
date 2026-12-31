const fs = require('fs'); const edit = (f, L) => { let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n'); if (crlf) s = s.replace(/\r\n/g, '\n'); for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(f + ' ' + n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); };
edit('src/nature.js', [
  ["c.slice(0, i) + 'return mix( 1.0, shadow, shadowIntensity * ( 1.0 - smoothstep( 0.7, 0.98, length( shadowCoord.xy - 0.5 ) * 2.0 ) ) );' + c.slice(i + a.length); }",
   "c.slice(0, i) + `float rim = 1.0 - smoothstep( 0.7, 0.98, length( shadowCoord.xy - 0.5 ) * 2.0 );\n#ifdef FAR_SHADE\n return mix( 1.0, mix( farShade(), shadow, rim ), shadowIntensity );\n#else\n return mix( 1.0, shadow, shadowIntensity * rim );\n#endif\n` + c.slice(i + a.length); }\n" +
`/* ---------- shadows far off ----------
   A second, coarser picture of what the trees and stones shade, FAR_R metres round you. It is drawn a few lists at a time into a spare picture and shown when whole, so no frame carries it all.
   The sharp shadows near you lie over it and hand over to it at their rim: a tree's shadow is always there, however far off, and nothing appears as you walk.
   red: shaded. green: how high the thing is that shades, so that a hill does not get the shadow of what stands behind it */
const FAR_R = 140, FAR = { map: { value: null }, r: { value: new Vector4() }, u: { value: new Vector4() } };
const FAR_GLSL = \`uniform sampler2D uFsMap; float farAt( vec3 f ) { vec4 t = texture2D( uFsMap, f.xy ); return 1.0 - t.r * ( 1.0 - smoothstep( 0.5, 2.5, f.z - ( t.g / max( t.r, 0.01 ) * 200.0 - 50.0 ) ) ) * ( 1.0 - smoothstep( 0.8, 0.98, length( f.xy - 0.5 ) * 2.0 ) ); }\\n\`, FAR_AT = 'vec3( dot( uFsR, vec4( FP, 1.0 ) ), dot( uFsU, vec4( FP, 1.0 ) ), FP.y )';
const farUniforms = (sh) => { sh.uniforms.uFsMap = FAR.map; sh.uniforms.uFsR = FAR.r; sh.uniforms.uFsU = FAR.u; };
let fars = null;
export function farShadows(renderer, dir, x, y, z, part = 0.08) { // once a frame, before the picture. part: how much of it is drawn now
  if (!fars) { const T = () => new WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }), r = { value: new Vector4() }, u = { value: new Vector4() };
    fars = { pic: [T(), T()], show: 0, at: null, todo: null, r, u, scene: new Scene(), cam: new Camera(), own: new Map(), mat: new ShaderMaterial({ side: DoubleSide, depthTest: false, depthWrite: false, uniforms: { map: { value: leafTex }, r, u }, vertexShader: 'uniform vec4 r, u; varying vec2 vU; varying float vH; void main() { vec4 p = modelMatrix * instanceMatrix * vec4( position, 1.0 ); vU = uv; vH = ( p.y + 50.0 ) / 200.0; gl_Position = vec4( dot( r, vec4( p.xyz, 1.0 ) ) * 2.0 - 1.0, dot( u, vec4( p.xyz, 1.0 ) ) * 2.0 - 1.0, 0.0, 1.0 ); }', fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying float vH; void main() { if ( texture2D( map, vU ).a < 0.4 ) discard; gl_FragColor = vec4( 1.0, vH, 0.0, 1.0 ); }' }) }; fars.scene.matrixWorldAutoUpdate = false; }
  const F = fars, leap = !F.at || Math.hypot(F.at[0] - x, F.at[1] - z) > 60;
  if (leap || (!F.todo && (Math.hypot(F.at[0] - x, F.at[1] - z) > 8 || F.at[2].distanceToSquared(dir) > 2e-5))) { // begin a new one
    const l = Math.hypot(dir.x, dir.z) || 1, R = [dir.z / l, 0, -dir.x / l], U = [dir.y * R[2], dir.z * R[0] - dir.x * R[2], -dir.y * R[0]], c = wholeSteps(x, y, z, dir, FAR_R * 2 / 1024), k = 1 / (2 * FAR_R), put = (v, a) => v.set(a[0] * k, a[1] * k, a[2] * k, 0.5 - (a[0] * c[0] + a[1] * c[1] + a[2] * c[2]) * k);
    put(F.r.value, R); put(F.u.value, U); F.at = [x, z, dir.clone()]; F.fresh = true; F.todo = lands.filter((L) => L.m.castShadow && Math.hypot(L.x - x, L.z - z) - L.r < FAR_R * 1.3);  F.all = F.todo.length;
  }
  if (!F.todo) return; const some = F.todo.splice(0, leap ? 1e9 : Math.max(2, Math.ceil(F.all * part)));
  for (const L of some) { let o = F.own.get(L); if (!o) { const g = L.d[Math.min(1, L.d.length - 1)].o.geometry; o = new InstancedMesh(g, F.mat, 0); o.frustumCulled = false; F.own.set(L, o); } o.instanceMatrix = L.m.instanceMatrix; o.count = L.m.count; F.scene.add(o); }
  const back = F.pic[1 - F.show], was = renderer.getRenderTarget(), auto = renderer.autoClear, last = !F.todo.length; renderer.getClearColor(FAR_CLEAR); const alpha = renderer.getClearAlpha(); back.texture.generateMipmaps = last; renderer.setRenderTarget(back); renderer.autoClear = false; if (F.fresh) { renderer.setClearColor(0, 0); renderer.clear(true, false, false); renderer.setClearColor(FAR_CLEAR, alpha); F.fresh = false; }
  renderer.render(F.scene, F.cam); renderer.setRenderTarget(was); renderer.autoClear = auto; F.scene.clear(); if (last) { F.todo = null; F.show = 1 - F.show; FAR.map.value = back.texture; FAR.r.value.copy(F.r.value); FAR.u.value.copy(F.u.value); }
}
const FAR_CLEAR = new Color();`],
  ["{ shade = 0.0; for ( int i = 0; i < 4; i ++ )", "{ float rim = 1.0 - smoothstep( 0.7, 0.98, length( q.xy - 0.5 ) * 2.0 ); shade *= 1.0 - rim; for ( int i = 0; i < 4; i ++ )"],
  ["      vec4 sc = directionalShadowMatrix[0]", "      { vec3 FP = ( modelMatrix * lw ).xyz; shade = farAt( ${FAR_AT} ); }\n      vec4 sc = directionalShadowMatrix[0]"],
  ["shade += 0.25 * step( q.z", "shade += rim * 0.25 * step( q.z"],
  ["const LEAF_VARS = `", "const LEAF_VARS = `uniform vec4 uFsR, uFsU; ${FAR_GLSL}\n  "],
  ["sh.uniforms.uTime = wind; sh.uniforms.uSunW = sun; sh.vertexShader = 'attribute vec2 leafK;", "sh.uniforms.uTime = wind; sh.uniforms.uSunW = sun; farUniforms(sh); sh.vertexShader = 'attribute vec2 leafK;"],
  ["old(sh, r); sh.uniforms.uHere = HERE; sh.uniforms.uEve = EVE.sky;", "old(sh, r); sh.uniforms.uHere = HERE; sh.uniforms.uEve = EVE.sky; farUniforms(sh); sh.vertexShader = 'uniform vec4 uFsR, uFsU; varying vec3 vFs;\\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>\n { vec3 FP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vFs = ${FAR_AT}; }`); sh.fragmentShader = '#define FAR_SHADE\\nvarying vec3 vFs;\\n' + FAR_GLSL + 'float farShade() { return farAt( vFs ); }\\n' + sh.fragmentShader;"],
  ["() => 'ground4'", "() => 'ground5'"],
]);
let s = fs.readFileSync('src/nature.js', 'utf8'); const m = s.match(/import \{([^}]*)\} from 'three';/); const have = m[1].split(',').map((t) => t.trim()), add = ['Camera', 'LinearMipmapLinearFilter', 'Scene', 'ShaderMaterial', 'WebGLRenderTarget', 'Vector4', 'Color', 'InstancedMesh', 'DoubleSide'].filter((t) => !have.includes(t)); s = s.replace(m[0], () => `import { ${[...have, ...add].filter(Boolean).join(', ')} } from 'three';`); fs.writeFileSync('src/nature.js', s); console.log('added', add.join(' '));
