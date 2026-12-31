import { EVE, HR } from './hours.js';
import { groundTex } from './nature.js';
// The sky: a clear blue, heaped clouds that drift, thin cloud above them, the sun, and far land all the way round: green hills and peaks over the vale and the marsh, ice over the snow, flat-topped rock over the desert.
// It is drawn from the direction you look in and never from where you stand, so it sits right from the valley floor and from Sunspan's walls. Two small pictures, painted by tools/sky; everything else is made here.
import { BackSide, BufferAttribute, BufferGeometry, Color, LinearFilter, Mesh, NoColorSpace, RepeatWrapping, ClampToEdgeWrapping, ShaderMaterial, Texture, Vector3 } from 'three';
import { CLOUDS, HILLS } from './sky-assets.js';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), RAD = Math.PI / 180;
function picture(src) { // an empty sky until it has loaded
  const t = new Texture(); t.colorSpace = NoColorSpace; t.wrapS = RepeatWrapping; t.wrapT = ClampToEdgeWrapping; t.minFilter = t.magFilter = LinearFilter; t.generateMipmaps = false; t.flipY = false; const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; }; im.src = src; return t;
}
function dome() { // rings close together low down, where the far land is
  const E = [-90, -30, -10, -3, 0, 0.6, 1.3, 2.2, 3.3, 4.6, 6, 7.6, 9.5, 12, 15, 18, 22, 27, 33, 40, 48, 57, 68, 80, 90], N = 40, p = [], u = [], ix = [];
  E.forEach((e, j) => { for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, c = Math.cos(e * RAD); p.push(c * Math.cos(a), Math.sin(e * RAD), c * Math.sin(a)); u.push(i / N, e); if (j && i < N) { const q = j * (N + 1) + i, o = q - N - 1; ix.push(o, q, o + 1, o + 1, q, q + 1); } } });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(u), 2)); g.setIndex(ix); return g;
}
// All that changes slowly over the sky is worked out at the dome's corners; a pixel only looks up the clouds, and the hills or the sun where they are.
const VS = `uniform vec4 uHour; uniform vec3 uSun; uniform vec3 fogColor; uniform vec4 uAir; uniform vec4 uLand;
varying vec3 vDir; varying vec2 vC; varying vec2 vAt; varying vec3 vSky; varying vec3 vShade; varying vec3 vGap; varying vec4 vHaze; varying float vGlow;
void main() {
  float up = max( uv.y, 0.0 ), snow = uLand.x, sand = uLand.y, grey = uAir.z, clear = 1.0 - grey, s = max( dot( normalize( position ), uSun ), 0.0 ), s2 = s * s, s8 = s2 * s2 * s2 * s2, h = 1.0 - pow( clamp( uv.y / 80.0, 0.0, 1.0 ), 1.0 / 1.45 );
  vec3 low = mix( mix( vec3( 0.63, 0.77, 0.88 ), vec3( 0.68, 0.77, 0.86 ), snow ), vec3( 0.86, 0.80, 0.68 ), sand ), high = mix( mix( vec3( 0.19, 0.41, 0.73 ), vec3( 0.25, 0.42, 0.68 ), snow ), vec3( 0.20, 0.47, 0.76 ), sand );
  float day = uHour.x, gold = uHour.y, toSun = 0.45 + 0.55 * dot( normalize( position.xz + 1e-4 ), normalize( uSun.xz + 1e-4 ) );
  low = mix( mix( vec3( 0.15, 0.20, 0.30 ), low, day ), mix( vec3( 0.72, 0.52, 0.56 ), vec3( 1.0, 0.66, 0.36 ), toSun ), gold * 0.85 ); high = mix( mix( vec3( 0.035, 0.06, 0.14 ), high, day ), vec3( 0.27, 0.32, 0.54 ), gold * 0.6 );
  vSky = mix( mix( high, low, exp( - up / 21.0 ) ), mix( vec3( 0.50, 0.55, 0.61 ) * mix( 0.22, 1.0, day ), fogColor, exp( - up / 24.0 ) ), grey ); vSky = mix( vSky, vec3( 1.0, 0.94, 0.80 ), s8 * ( 0.2 + 0.4 * gold ) * clear * uHour.w );
  vec3 shade = mix( mix( vec3( 0.55, 0.64, 0.78 ), vec3( 0.72, 0.66, 0.66 ), sand ), vec3( 0.40, 0.44, 0.50 ), grey ), lit = mix( vec3( 1.0, 0.975, 0.93 ), vec3( 0.74, 0.77, 0.81 ), grey ); shade = mix( shade * vec3( 0.13, 0.17, 0.28 ), shade, day ); lit = mix( lit * vec3( 0.24, 0.29, 0.42 ), lit, day ); shade = mix( shade, vec3( 0.50, 0.40, 0.50 ), gold * 0.7 ); lit = mix( lit, vec3( 1.0, 0.74, 0.52 ), gold * 0.8 );
  vShade = shade; vGap = lit - shade; vGlow = s8 * 0.1 * clear * uHour.w; vHaze = vec4( mix( fogColor, low, 0.45 * clear ), exp( - up / uAir.w ) );
  vDir = position; vAt = vec2( uv.x, 1.0 - uv.y / 15.0 ); vC = vec2( uv.x + uAir.x, h ); vec4 q = projectionMatrix * vec4( mat3( viewMatrix ) * position, 1.0 ); gl_Position = q.xyww;
}`;
const FS = `uniform vec4 uHour; uniform vec3 uMoon; uniform vec3 uTone;
float dice( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
uniform sampler2D uClouds; uniform sampler2D uHills; uniform vec3 uSun; uniform vec3 fogColor; uniform vec4 uAir; uniform vec4 uLand; uniform float uFlash;
varying vec3 vDir; varying vec2 vC; varying vec2 vAt; varying vec3 vSky; varying vec3 vShade; varying vec3 vGap; varying vec4 vHaze; varying float vGlow;
uniform sampler2D uStone;
// the painted far land is stretched to twice its size on a phone: the ground's own rock lies over it, breaks up the light and gives the snow a sharp edge
vec4 land( float k ) { vec4 a = texture2D( uHills, vec2( vAt.x, ( k + clamp( vAt.y, 0.012, 0.988 ) ) / 3.0 ) ); float d = texture2D( uStone, vec2( vAt.x * 66.0, vAt.y * 2.1 ) ).b - 0.5, up = smoothstep( 0.2, 0.45, a.g );
  return vec4( a.r * ( 1.0 + d * mix( 0.5, 1.1, up ) ), a.g, mix( a.b, smoothstep( 0.34, 0.66, a.b + d * 0.6 ), up ), a.a ); }
void main() {
  if ( vAt.y > 1.2 ) { gl_FragColor = vec4( fogColor + uFlash, 1.0 ); return; }
  float grey = uAir.z; vec3 c = texture2D( uClouds, vC ).rgb; float thin = c.b * ( 0.5 - 0.35 * grey ), disc = 0.0;
  vec3 sky = vSky; float s = dot( vDir, uSun ); // the dome's corners lie at 1, so this is the cosine but for a hair
  if ( s > 0.93 ) { s = s / length( vDir ); float g = s * s; g *= g; g *= g; g *= g; g *= g; g *= g; sky = mix( sky, vec3( 1.0, 0.94, 0.80 ), g * 0.75 * ( 1.0 - grey ) * uHour.w ); disc = smoothstep( 0.99915, 0.9996, s ) * ( 1.0 - c.r * 0.85 ) * ( 1.0 - grey ) * uHour.w; }
  if ( uHour.z > 0.0 ) { // the night: stars that keep their places, and the moon with its seas
    vec3 d = normalize( vDir ), q = d * 105.0, i = floor( q ); float n = dice( i ), far = 0.0; if ( n > 0.972 ) { vec3 o = i + 0.3 + 0.4 * vec3( dice( i + 7.0 ), dice( i + 13.0 ), dice( i + 19.0 ) ); far = ( 1.0 - smoothstep( 0.0, 0.14 + 0.16 * pow( ( n - 0.972 ) / 0.028, 3.0 ), length( q - o ) ) ) * ( 0.7 + 0.9 * dice( i + 3.0 ) ); }
    float clear = uHour.z * ( 1.0 - grey ); sky += far * mix( vec3( 0.75, 0.85, 1.0 ), vec3( 1.0, 0.9, 0.75 ), dice( i + 5.0 ) ) * clear * smoothstep( 0.02, 0.22, d.y );
    float m = dot( d, uMoon ); if ( m > 0.9 ) { float a = acos( min( m, 1.0 ) ); sky += vec3( 0.30, 0.38, 0.52 ) * ( 0.55 * exp( - a * 26.0 ) + 0.18 * exp( - a * 7.0 ) ) * clear; vec3 r = normalize( cross( uMoon, vec3( 0.0, 1.0, 0.0 ) ) ), u = cross( r, uMoon ); vec2 p = vec2( dot( d, r ), dot( d, u ) ) / 0.036; float R = length( p );
      if ( R < 1.05 ) { float seas = smoothstep( 0.35, 0.75, texture2D( uClouds, p * 0.09 + vec2( 0.37, 0.42 ) ).g ); sky = mix( sky, vec3( 0.93, 0.94, 0.90 ) * ( 1.0 - 0.24 * seas ) * ( 0.80 + 0.20 * sqrt( max( 0.0, 1.0 - R * R ) ) ), ( 1.0 - smoothstep( 0.95, 1.03, R ) ) * clear ); } } }
  sky = mix( mix( sky, vec3( 0.97, 0.98, 1.0 ) * uTone, thin * mix( 0.5, 1.0, uHour.x ) ), vShade + vGap * clamp( c.g * 1.42 - 0.24 + vGlow, 0.0, 1.0 ), c.r * uLand.w ); sky = mix( sky, vec3( 1.0, 0.985, 0.94 ), disc );
  if ( vAt.y > 0.0 ) { if ( uLand.z > 0.0 ) { float snow = uLand.x, k = max( snow, uLand.y ); k = smoothstep( 0.4, 0.6, k + 2.0 * k * ( 1.0 - k ) * ( snow > 0.0 ? - vDir.z : vDir.z ) ); /* on a border each side has its own land: ice to the north, mesas to the south */ vec3 stone = vec3( 0.0 ); float far = 0.0, on = 0.0;
    if ( k < 1.0 ) { vec4 b = land( 0.0 ); /* near hills are green, but not the thin edge where a far peak meets the sky */ stone = mix( b.g < 0.42 && fwidth( b.g ) < 0.05 ? vec3( 0.20, 0.30, 0.12 ) : vec3( 0.36, 0.37, 0.40 ), vec3( 0.95, 0.97, 1.0 ), b.b ) * b.r * ( 1.0 - k ); far = b.g * ( 1.0 - k ); on = smoothstep( 0.14, 0.18, b.g ) * ( 1.0 - k ); }
    if ( k > 0.0 ) { vec4 a = land( snow > 0.0 ? 1.0 : 2.0 ); stone += ( snow > 0.0 ? mix( vec3( 0.36, 0.41, 0.49 ), vec3( 0.92, 0.96, 1.0 ), a.b ) : mix( vec3( 0.62, 0.35, 0.20 ), vec3( 0.88, 0.62, 0.40 ), a.b ) ) * a.r * k; far += a.g * k; on += smoothstep( 0.14, 0.18, a.g ) * k; }
    far = mix( far, 0.75, smoothstep( 0.03, 0.10, fwidth( far ) ) ); // a crest against the sky is as hazy as its peak, not a dark line
    sky = mix( sky, mix( stone * 1.5 * uTone, vHaze.rgb, clamp( 0.24 + 0.6 * far + grey * 0.35, 0.0, 1.0 ) ), on * uLand.z ); }
    sky = mix( sky, fogColor, vHaze.a ); }
  gl_FragColor = vec4( sky + uFlash, 1.0 );
}`;

// weather: what the sky is doing now (fog, dim, storm, from the game's own weather). land(z): how snowy and how sandy it is there. inside(x): places under ground or out of the world, with no land round them.
// light: the day's colours, { above, below, sun }, which lean cooler over snow and warmer over sand
export function makeSky({ sunDir, weather, land, outside, light }) {
  const v = (value) => ({ value }), U = { fogColor: v(new Color()), fogNear: v(1), fogFar: v(2), color: v(new Color(1, 1, 1)), uSun: v(new Vector3().copy(sunDir).normalize()), uFlash: v(0), uHour: EVE.sky, uMoon: v(HR.moon), uTone: EVE.tone, uAir: v({ x: 0, y: 0, z: 0, w: 1.5 }), uLand: v({ x: 0, y: 0, z: 1, w: 1 }), uClouds: v(picture(CLOUDS)), uHills: v(picture(HILLS)), uStone: v(groundTex) };
  const m = new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U, side: BackSide, fog: true, depthWrite: false, toneMapped: false }); m.color = U.color.value; // the game tints the sky through .material.color
  const sky = new Mesh(dome(), m), day = light && { above: light.above.clone(), below: light.below.clone(), sun: light.sun.clone() }, C = (h) => new Color(h), COLD = { above: C(0xc6dcff), below: C(0x7c8898), sun: C(0xf7f3f4) }, HOT = { above: C(0xdbe6f2), below: C(0x9a7a4c), sun: C(0xffdca6) }; let grey = 0, last = 0;
  sky.frustumCulled = false; sky.renderOrder = 900; // after all solid things, so only the sky you can see is worked out
  sky.onBeforeRender = (r, scene, cam) => {
    const t = performance.now() / 1000, dt = t - last < 0.5 ? t - last : 9; last = t; /* after a pause it is simply there */ const w = weather() || {}, e = cam.matrixWorld.elements, x = e[12], z = e[14], [snow, sand] = land(z), out = outside(x), want = clamp((w.dim || 0) * 1.05 + (w.fog || 0) * 0.45 + (w.storm || 0) * 0.4 + (w.rain || 0) * 0.35 + (w.snow || 0) * 0.3); grey += (want - grey) * Math.min(1, dt * 1.5);
    U.uSun.value.copy(HR.sun); const A = U.uAir.value, L = U.uLand.value; A.x = (t / 2600) % 1; A.z = grey; A.w = 1.5 + 3 * (w.fog || 0); L.x = snow; L.y = sand; L.z = out ? 0 : clamp(1 - (w.fog || 0) * 1.1); L.w = 1; U.uFlash.value = w.flash ? w.flash * 0.35 : 0;
    if (day) for (const k of ['above', 'below', 'sun']) light[k].copy(day[k]).lerp(COLD[k], snow).lerp(HOT[k], sand);
  };
  return sky;
}
// a shaft of light h high, brightest in the middle, melting away at its sides and at its top. It is flat: turn it to the one who looks. The colours are for an additive material with vertexColors.
export function softBeam(h) {
  const X = [[-4.6, 0], [-2.6, 0.22], [-0.9, 0.8], [0, 1], [0.9, 0.8], [2.6, 0.22], [4.6, 0]], Y = [[0, 0.75], [0.12, 1], [0.4, 0.8], [0.7, 0.4], [1, 0]], p = [], c = [], ix = [], n = X.length;
  Y.forEach(([y, a], j) => X.forEach(([x, b], i) => { p.push(x * (1 - 0.25 * y), (y - 0.5) * h, 0); c.push(a * b, a * b, a * b); if (j && i) { const q = j * n + i, o = q - n; ix.push(o - 1, o, q, o - 1, q, q - 1); } }));
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(c), 3)); g.setIndex(ix); return g;
}
