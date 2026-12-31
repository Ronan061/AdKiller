import fs from 'fs'; const F = {}; const ed = (f, a, b) => { F[f] ??= fs.readFileSync('src/' + f, 'utf8'); const n = F[f].split(a).length - 1; if (n !== 1) throw new Error(f + ' found ' + n + ': ' + a.slice(0, 70)); F[f] = F[f].replace(a, () => b); };
const M = 'main.js';
ed(M, "import { initStory,", "import { HR, EVE, pass, look, clock, awake, makeLamps } from './hours.js';\nimport { initStory,");
ed(M, "function applyWeatherAir() {\n", "function applyWeatherAir() {\n  setHour();\n");
ed(M, "hemi.color.copy(HEMI_SKY).lerp(CAVE_SKY, u); hemi.groundColor.copy(HEMI_GND).lerp(CAVE_GND, u);", "hemi.color.copy(HEMI_SKY).multiply(HR.above).lerp(CAVE_SKY, u); hemi.groundColor.copy(HEMI_GND).multiply(HR.above).lerp(CAVE_GND, u); sun.color.copy(SUN_COL).multiply(HR.beam).lerp(SUN_COL, u);");
ed(M, "  if (WX.flash > 0) scene.fog.color.lerp(WHITE, WX.flash * 0.5);", "  scene.fog.color.multiply(HR.air); if (WX.flash > 0) scene.fog.color.lerp(WHITE, WX.flash * 0.5 * (0.3 + 0.7 * HR.day));");
ed(M, "hemi.intensity = HEMI_I * (1 - 0.35 * w.dim) + WX.flash * 2.5;", "hemi.intensity = HEMI_I * HR.fill * (1 - 0.35 * w.dim) + WX.flash * 2.5;");
ed(M, "let shadowsOn = null;", `const SUN_COL = sun.color.clone(), LAMPS = makeLamps(scene), LAMP_AT = []; let hourSaid = '', hourT = 0;
// the hour you see: on the hero screen, in the caves and in the hall in the clouds it is always the same bright morning
function setHour() {
  const kept = selOpen && selModel, inside = player.x > CAVE_X0, open = !kept && !inside; look(open ? HR.h : 9.5); SUN_DIR.copy(HR.light); SUNW.value.copy(SUN_DIR).multiplyScalar(Math.cbrt(HR.high > 0 ? HR.high : 0.05 * HR.low));
  const G = houseMaterials().glow.color; G.setScalar(0.75 + 1.45 * HR.lamp); eveGlow(open ? HR.lamp : 0);
  const rock = CITY.inside > 0.5; LAMPS.tick(open && !rock, player, LAMP_AT, S && S.opt.gfx === 2); const t = SUN.lamps; if (t) LAMPS.town(open ? t : [], camera.position.x, camera.position.y, camera.position.z);
}
let shadowsOn = null;`);
ed(M, "below: HEMI_GND, sun: sun.color }", "below: HEMI_GND, sun: SUN_COL }");
ed(M, "const W = buildWorld(LAND);", "const W = buildWorld(LAND); for (const e of glowSpots()) LAMP_AT.push(e);");
ed(M, "treeTime, SUNW, updateGlow,", "treeTime, SUNW, updateGlow, eveGlow, glowSpots,");
ed(M, "moteCol.copy(motePollen).lerp(moteGlow, forest)", "moteCol.copy(motePollen).lerp(moteFly, HR.night).lerp(moteGlow, forest)");
ed(M, "moteMire = new THREE.Color(0xc6ff7a);", "moteMire = new THREE.Color(0xc6ff7a), moteFly = new THREE.Color(0xffd860);");
ed(M, "  updateAmbient(dt);\n", `  updateAmbient(dt);
  if (started && !paused) { pass(dt * TS); if ((hourT -= dt) <= 0) { hourT = 1; const s = HR.dark ? 'No hour' : clock(HR.h); if (s !== hourSaid) $('hour').textContent = hourSaid = s; if (mpOn() && NET.isHost && (hourN = (hourN + 1) % 10) === 0) NET.send({ t: 'hr', h: r2(HR.h) }); } }
`);
ed(M, "NET.on('welcome', m => {\n", `let hourN = 0; const hostHour = h => { if (NET.isHost || HR.dark || !(h >= 0 && h < 24)) return; let off = h - HR.h; if (off > 12) off -= 24; if (off < -12) off += 24; HR.h = Math.abs(off) > 0.15 ? h : (HR.h + off * 0.3 + 24) % 24; }; // everybody keeps the host's hour
NET.on('hr', m => { if (m.f === NET.hostId || !m.f) hostHour(+m.h); });
NET.on('welcome', m => {
  if (m.world) hostHour(+m.world.h);
`);
ed(M, "r2(m.respawn)) : -1]); return { m: a }; };", "r2(m.respawn)) : -1]); return { m: a, h: r2(HR.h) }; };");
ed(M, "{ fog: scene.fog, background: scene.background, hemi, sun })) LAND", "{ fog: scene.fog, background: scene.background, hemi, sun, air: HR.air })) LAND");
ed(M, "FOLK.tick(now, player, camera, scene, share); SUN.people(now, player, camera, share);", "const up = awake(HR.h); FOLK.tick(now, player, camera, scene, share, up); SUN.people(now, player, camera, share, up);");
ed(M, "initStory({ THREE,", "initStory({ longDark: on => { if (on === HR.dark) return; HR.dark = on; HR.h = on ? 0 : 6.6; }, THREE,");
ed(M, "  dbg: { raiseMinion,", "  dbg: { HR, hour(h) { HR.h = h; }, raiseMinion,");
F[M].includes('houseMaterials') && !/import .*houseMaterials/.test(F[M]) && (F[M] = "import { houseMaterials } from './village.js';\n" + F[M]);
const W = 'world.js';
ed(W, "GLOW.lamp.opacity = 0.68 + 0.05 * Math.sin(t * 2.1);", "const e = 0.4 + 0.6 * GLOW.eve; GLOW.lamp.opacity = (0.68 + 0.05 * Math.sin(t * 2.1)) * e;");
ed(W, "GLOW.pool.opacity = 0.3 + 0.03 * Math.sin(t * 9.7); }", "GLOW.pool.opacity = (0.3 + 0.03 * Math.sin(t * 9.7)) * e; }\nexport const eveGlow = (k) => { GLOW.eve = k; };\nexport const glowSpots = () => GLOW.at || []; // [x, y, z, a fire: how much more] of every lamp and fire");
ed(W, "export const GLOW = {};", "export const GLOW = { eve: 0 };");
ed(W, "    GLOW.lamp = halo(lp, 3.0, 0.7).material;", "    GLOW.at = []; for (let i = 0; i < lp.length; i += 3) GLOW.at.push([lp[i], lp[i + 1], lp[i + 2]]); for (let i = 0; i < fp.length; i += 3) GLOW.at.push([fp[i], fp[i + 1], fp[i + 2], 1.3]);\n    GLOW.lamp = halo(lp, 3.0, 0.7).material;");
ed(W, "leafK * (0.55 * back + 0.08)", "leafK * (0.55 * back + 0.08 * dot(uSunW, uSunW))");
ed(W, "sh.uniforms.uDepth = { value: tex };", "sh.uniforms.uDepth = { value: tex }; sh.uniforms.uTone = EVE.tone;");
ed(W, "'uniform sampler2D uDepth; uniform float uTime; varying vec3 vWp;\\n'", "'uniform sampler2D uDepth; uniform vec3 uTone; uniform float uTime; varying vec3 vWp;\\n'");
ed(W, "pow(max(g1, 0.0), 18.0) * 0.9 * (1.0 - mk);", "pow(max(g1, 0.0), 18.0) * 0.9 * (1.0 - mk) * uTone;");
F[W] = "import { EVE } from './hours.js';\n" + F[W];
const N = 'nature.js';
ed(N, "( 0.5 * back + 0.05 ) * vec3( 1.0, 0.95, 0.62 ) );", "( 0.5 * back + 0.05 * dot( uSunW, uSunW ) ) * vec3( 1.0, 0.95, 0.62 ) );");
ed(N, "* directionalLights[0].color;\n", `* directionalLights[0].color;
    #if NUM_POINT_LIGHTS > 0
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) if ( pointLights[ i ].color.r > 0.0 ) { vec3 pv = pointLights[ i ].position - mvPosition.xyz; float pd = length( pv ), pe = clamp( 1.0 - pow( pd / pointLights[ i ].distance, 4.0 ), 0.0, 1.0 ); lit += pointLights[ i ].color * pe * pe / max( pow( pd, pointLights[ i ].decay ), 0.01 ) * ( 0.6 + 0.4 * dot( nl, normalize( ( vec4( pv, 0.0 ) * viewMatrix ).xyz ) ) ); }
    #endif
`);
ed(N, "struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };\n", "struct HemisphereLight { vec3 direction; vec3 skyColor; vec3 groundColor; };\n  struct PointLight { vec3 position; vec3 color; float distance; float decay; };\n  #if NUM_POINT_LIGHTS > 0\n  uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n  #endif\n");
const C = 'city-draw.js';
ed(C, "time, trims = null) { // map:", "time, trims = null, eve = null) { // eve: { tone, near, at }, the evening's light for a town under the open sky. map:");
ed(C, "float cityK = cityC.a * 65535.0; if ( cityK > 63.5 )", "float cityK = cityC.a * 65535.0; ${eve ? 'vOwn = 0.0; vCw = ( modelMatrix * vec4( position, 1.0 ) ).xyz; ' : ''}if ( cityK > 127.5 ) { cityK -= 128.0;${eve ? ' vOwn = 1.0;' : ''} } if ( cityK > 63.5 )");
ed(C, "flat varying vec3 vS;\\n` + sh.vertexShader.replace", "flat varying vec3 vS;\\n${eve ? 'varying float vOwn; varying vec3 vCw;\\n' : ''}` + sh.vertexShader.replace");
ed(C, "diffuseColor.rgb *= t * vC; }`);", "${eve ? `vec3 li = uTone; if ( uEve > 0.0 ) { for ( int i = 0; i < 8; i ++ ) if ( uNear[ i ].w > 0.0 ) { float d = distance( uNear[ i ].xyz, vCw ); li += vec3( 1.0, 0.62, 0.30 ) * uNear[ i ].w * 2.2 / ( 1.0 + d * d * 0.11 ) * ( 1.0 - smoothstep( 12.0, 18.0, d ) ); } } diffuseColor.rgb *= t * vC * mix( li, vec3( 0.8 + 0.5 * uEve ), vOwn );` : 'diffuseColor.rgb *= t * vC;'} }`);\n    if (eve) { sh.uniforms.uTone = eve.tone; sh.uniforms.uEve = eve.lamp; sh.uniforms.uNear = eve.near; sh.fragmentShader = 'uniform vec3 uTone; uniform float uEve; uniform vec4 uNear[ 8 ]; varying float vOwn; varying vec3 vCw;\\n' + sh.fragmentShader; }");
ed(C, "+ (trims ? 't' + trims : '');", "+ (trims ? 't' + trims : '') + (eve ? 'e' : '');");
ed(C, "c[i * 4 + 3] = p.k[i] + (", "c[i * 4 + 3] = p.k[i] + (p.g[i] === 1 ? 128 : 0) + (");
const A = 'sunspan-art.js';
ed(A, "make({ picture, houses, time, unzip })", "make({ picture, houses, time, unzip, eve = null })"); ed(A, "paint = cityPaint(sheet, houses, false, time), fine = cityPaint(sheet, houses, false, time, [44, 62])", "paint = cityPaint(sheet, houses, false, time, null, eve), fine = cityPaint(sheet, houses, false, time, [44, 62], eve)"); ed(A, "g.paint = paint; return g;", "g.paint = paint; g.lamps = B.lamps; return g;");
const S = 'sun-city.js';
ed(S, "time: scene.time, unzip })", "time: scene.time, unzip, eve: EVE })");
ed(S, "if (scene.warm) scene.warm(art);\n", "if (scene.warm) scene.warm(art); lamps = (art.lamps || []).map((l) => [X + l[0], l[1], Z + l[2]]);\n");
ed(S, "const e = (env.hemi.intensity / 1.5) * 0.4 + (env.sun.intensity / 3) * 0.6;", "const e = (env.hemi.intensity / 1.5 / HR.fill) * 0.4 + (env.sun.intensity / 3) * 0.6; /* the hour is in the paint itself */");
ed(S, "    get top() { return k; },", "    get top() { return k; }, get lamps() { return art && art.visible !== false ? lamps : null; },");
ed(S, "people(t, hero, cam, share) {", "people(t, hero, cam, share, up = 1) {"); ed(S, "street.tick(t, hero, cam, share);", "street.tick(t, hero, cam, share, 0, up);");
F[S] = F[S].replace(/^import /m, "import { EVE, HR } from './hours.js';\nimport ").replace(/export function /, 'let lamps = null;\nexport function ');
const O = 'folk.js'; ed(O, "tick(now, hero, cam, scene, share = 1) {", "tick(now, hero, cam, scene, share = 1, up = 1) {"); ed(O, "o.c.tick(now, hero, cam, share);", "o.c.tick(now, hero, cam, share, 0, up);");
const R = 'crowd.js'; ed(R, "cam, share = 1, sunk = 0) =>", "cam, share = 1, sunk = 0, up = 1) =>"); ed(R, "+ (p.y - cy) ** 2 * 0.5; if (d2 > 6400", "+ (p.y - cy) ** 2 * 0.5; if (p.home === undefined || d2 > 1600 || dx * fx + dz * fz < -3) p.home = p.rank > up * share; /* gone home, but not before one's eyes */ if (p.home) continue; if (d2 > 6400");
const T = 'frost-city.js'; ed(T, "background.copy(c2.setHex(0xd4e2f0));", "background.copy(c2.setHex(0xd4e2f0)).multiply(env.air);"); ed(T, "day[i].material.opacity = 1 - in1; }", "day[i].material.opacity = 1 - in1; if (env) day[i].material.color.setHex(0xd4e2f0).multiply(env.air); }");
const X = 'weather.js'; ed(X, "u.uColor.value.set(col);", "u.uColor.value.set(col); if (p !== motes) u.uColor.value.multiply(HR.tone).addScalar(0.05 * HR.night);"); F[X] = "import { HR } from './hours.js';\n" + F[X];
const P = 'storyplay.js'; ed(P, "$('stdark').classList.toggle('on', dark && out);", "if (C.longDark) C.longDark(dark); $('stdark').classList.toggle('on', dark && out);");
ed('page.html', '<div id="zone">Mossbrook Vale</div>', '<div id="zone">Mossbrook Vale</div><div id="hour"></div>'); ed('page.html', "#zone{font:700", "#hour{font:600 10px/1 Cinzel,serif;color:#e6dcc4;opacity:.85;text-shadow:0 1px 3px #000;text-align:center;width:108px;margin-top:2px;min-height:10px}\n#zone{font:700");
// the sky
const K = 'sky.js';
ed(K, "const VS = `uniform vec3 uSun;", "const VS = `uniform vec4 uHour; uniform vec3 uSun;");
ed(K, "  vSky = mix( mix( high, low,", "  float day = uHour.x, gold = uHour.y, toSun = 0.45 + 0.55 * dot( normalize( position.xz + 1e-4 ), normalize( uSun.xz + 1e-4 ) );\n  low = mix( mix( vec3( 0.15, 0.20, 0.30 ), low, day ), mix( vec3( 0.72, 0.52, 0.56 ), vec3( 1.0, 0.66, 0.36 ), toSun ), gold * 0.85 ); high = mix( mix( vec3( 0.035, 0.06, 0.14 ), high, day ), vec3( 0.27, 0.32, 0.54 ), gold * 0.6 );\n  vSky = mix( mix( high, low,");
ed(K, "mix( vec3( 0.50, 0.55, 0.61 ), fogColor,", "mix( vec3( 0.50, 0.55, 0.61 ) * mix( 0.22, 1.0, day ), fogColor,");
ed(K, "s8 * 0.2 * clear );\n", "s8 * ( 0.2 + 0.4 * gold ) * clear * uHour.w );\n");
ed(K, "vec3( 0.74, 0.77, 0.81 ), grey );\n", "vec3( 0.74, 0.77, 0.81 ), grey ); shade = mix( shade * vec3( 0.13, 0.17, 0.28 ), shade, day ); lit = mix( lit * vec3( 0.24, 0.29, 0.42 ), lit, day ); shade = mix( shade, vec3( 0.50, 0.40, 0.50 ), gold * 0.7 ); lit = mix( lit, vec3( 1.0, 0.74, 0.52 ), gold * 0.8 );\n");
ed(K, "vGlow = s8 * 0.1 * clear;", "vGlow = s8 * 0.1 * clear * uHour.w;");
ed(K, "const FS = `uniform sampler2D uClouds;", "const FS = `uniform vec4 uHour; uniform vec3 uMoon; uniform vec3 uTone;\nfloat dice( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }\nuniform sampler2D uClouds;");
ed(K, "g * 0.75 * ( 1.0 - grey ) );", "g * 0.75 * ( 1.0 - grey ) * uHour.w );"); ed(K, "( 1.0 - c.r * 0.85 ) * ( 1.0 - grey ); }\n", `( 1.0 - c.r * 0.85 ) * ( 1.0 - grey ) * uHour.w; }
  if ( uHour.z > 0.0 ) { // the night: stars that keep their places, and the moon with its seas
    vec3 d = normalize( vDir ), q = d * 105.0, i = floor( q ); float n = dice( i ), far = 0.0; if ( n > 0.982 ) { vec3 o = i + 0.3 + 0.4 * vec3( dice( i + 7.0 ), dice( i + 13.0 ), dice( i + 19.0 ) ); far = ( 1.0 - smoothstep( 0.05, 0.05 + 0.13 * ( n - 0.982 ) / 0.018, length( q - o ) ) ) * ( 0.45 + 0.55 * dice( i + 3.0 ) ); }
    float clear = uHour.z * ( 1.0 - grey ); sky += far * mix( vec3( 0.75, 0.85, 1.0 ), vec3( 1.0, 0.9, 0.75 ), dice( i + 5.0 ) ) * clear * smoothstep( 0.02, 0.22, d.y );
    float m = dot( d, uMoon ); if ( m > 0.9 ) { float a = acos( min( m, 1.0 ) ); sky += vec3( 0.30, 0.38, 0.52 ) * ( 0.55 * exp( - a * 26.0 ) + 0.18 * exp( - a * 7.0 ) ) * clear; vec3 r = normalize( cross( uMoon, vec3( 0.0, 1.0, 0.0 ) ) ), u = cross( r, uMoon ); vec2 p = vec2( dot( d, r ), dot( d, u ) ) / 0.030; float R = length( p );
      if ( R < 1.05 ) { float seas = smoothstep( 0.35, 0.75, texture2D( uClouds, p * 0.09 + vec2( 0.37, 0.42 ) ).g ); sky = mix( sky, vec3( 0.93, 0.94, 0.90 ) * ( 1.0 - 0.24 * seas ) * ( 0.80 + 0.20 * sqrt( max( 0.0, 1.0 - R * R ) ) ), ( 1.0 - smoothstep( 0.95, 1.03, R ) ) * clear ); } } }
`);
ed(K, "sky = mix( mix( sky, vec3( 0.97, 0.98, 1.0 ), thin ),", "sky = mix( mix( sky, vec3( 0.97, 0.98, 1.0 ) * uTone, thin * mix( 0.5, 1.0, uHour.x ) ),");
ed(K, "mix( stone * 1.5, vHaze.rgb,", "mix( stone * 1.5 * uTone, vHaze.rgb,");
ed(K, "uFlash: v(0),", "uFlash: v(0), uHour: EVE.sky, uMoon: v(HR.moon), uTone: EVE.tone,"); ed(K, "    const A = U.uAir.value,", "    U.uSun.value.copy(HR.sun); const A = U.uAir.value,");
F[K] = "import { EVE, HR } from './hours.js';\n" + F[K];
for (const f in F) fs.writeFileSync('src/' + f, F[f]); console.log('edited', Object.keys(F).join(' '));
