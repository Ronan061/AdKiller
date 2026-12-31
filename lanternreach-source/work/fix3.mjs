import fs from 'fs'; const F = {}; const r = (f, a, b) => { F[f] ??= fs.readFileSync('src/' + f, 'utf8'); if (F[f].split(a).length !== 2) throw new Error(f + ' ' + a); F[f] = F[f].replace(a, () => b); };
r('nature.js', 'lit += pointLights[ i ].color * pe', 'lit += 0.5 * pointLights[ i ].color * pe');
r('main.js', 'dimShine(1 - 0.45 * HR.lamp);', 'dimShine(1 - 0.45 * HR.lamp); W.water.material.specular.setHex(0xdff4ff).multiplyScalar(0.06 + 0.94 * HR.high * (1 - HR.lamp)); // a lamp close by would lie on the water as a white patch');
// a hill as big as Frostwatch keeps its shape in the haze
r('city-draw.js', "}; m.customProgramCacheKey", "if (lit) sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', 'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, 0.74 * smoothstep( fogNear, fogFar, vFogDepth ) );');\n  }; m.customProgramCacheKey");
for (const f in F) fs.writeFileSync('src/' + f, F[f]);
