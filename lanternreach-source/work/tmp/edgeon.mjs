import fs from 'fs'; let s=fs.readFileSync('src/nature.js','utf8');
const r=(a,b,n=1)=>{const c=s.split(a).length-1; if(c!==n) throw Error(c+' x '+a.slice(0,70)); s=s.split(a).join(b);};
r(`and [takes the plant's own colour, sways in the wind]. */`,`and [takes the plant's own colour, sways in the wind, which way a leaf card faces (two numbers, 0 where it isn't one)]. */`);
r(`  v(p, n, uv, c, tint = 0, sway = 0) {`,`  v(p, n, uv, c, tint = 0, sway = 0, fx = 0, fz = 0) {`);
r(`this.k.push(tint, sway); return`,`this.k.push(tint, sway, fx, fz); return`);
r(`v1 = 1, flip = false } = {}) {`,`v1 = 1, flip = false, face = null } = {}) {
    const F = face ? (face[1] < 0 ? [-face[0], -face[2]] : [face[0], face[2]]).map((e) => (128 + 127 * e) / 255) : [0, 0]; // a card has no back, so it always counts as facing up`);
r(`typeof sway === 'function' ? sway(p) : sway); }); this.quad(...q);`,`typeof sway === 'function' ? sway(p) : sway, ...F); }); this.quad(...q);`);
r(`g.setAttribute('leafK', new BufferAttribute(k8, 2, true))`,`g.setAttribute('leafK', new BufferAttribute(k8, 4, true))`);
r(`{ sway, flip: i % 2 > 0 });`,`{ sway, flip: i % 2 > 0, face });`);
r(`vFogK = smoothstep( fogNear, fogFar, - mvPosition.z ); }\``,`vFogK = smoothstep( fogNear, fogFar, - mvPosition.z );
    // a card of leaves seen almost from its edge is only a smear: it thins out as it turns away
    vEdge = 1.0;
    if ( leafK.z > 0.0 ) { vec3 cn = vec3( leafK.z * 255.0 - 128.0, 0.0, leafK.w * 255.0 - 128.0 ) / 127.0; cn.y = sqrt( max( 0.0, 1.0 - dot( cn.xz, cn.xz ) ) );
    #ifdef USE_INSTANCING
      cn = mat3( instanceMatrix ) * cn;
    #endif
      vEdge = smoothstep( EDGE0, EDGE1, abs( dot( normalize( mat3( modelMatrix ) * cn ), vd ) ) ); } }\``.replace('EDGE0','0.14').replace('EDGE1','0.42'));
r(`varying vec3 vLit; varying float vFogK;\\n\``,`varying vec3 vLit; varying float vFogK, vEdge;\\n\``);
r(`varying vec3 vLit; varying float vFogK;
  #include <common>`,`varying vec3 vLit; varying float vFogK, vEdge;
  #include <common>`);
r("vec4 leaf = texture2D( map, vMapUv ); ${GLASS","vec4 leaf = texture2D( map, vMapUv ); leaf.a *= vEdge; ${GLASS");
r("'attribute vec2 leafK; uniform float uTime;","'attribute vec4 leafK; uniform float uTime;"); fs.writeFileSync('src/nature.js',s);
