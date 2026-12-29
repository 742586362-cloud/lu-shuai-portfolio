import{T as J,P as B,M as x,a as N,V as R,W as Q,L as X,S as Y,b as Z,B as $}from"./meshopt_decoder.module-trQ3pQXI.js";import{G as ee}from"./GLTFLoader-CF5Ro-Qp.js";import{c as te,f as oe}from"./A20Studio-BLiDVdGY.js";import{modelFiles as _,readModel as re}from"./model-assets-lX6S_Q8O.js";function H(t,n,d,f,o){const c=new R(...o);t.position.setFromSphericalCoords(f,x.degToRad(90-d),x.degToRad(90-n)).add(c),t.lookAt(c),t.updateMatrixWorld()}function ae(t,n){const d=new J,f={value:null},o={value:0},c={shotMatrix:{value:new N},shotMap:{value:null},frontView:{value:!1},shotWeight:{value:0}};let y=!1;const i=t.filter(({view:e})=>e.texture).map(({view:e})=>{const l=new B(x.radToDeg(2*Math.atan(337/e.focal)),1.7804154302670623,1,7);e.projectionCrop&&l.setViewOffset(1200,674,...e.projectionCrop),H(l,e.yaw,e.pitch,e.distance,e.focus);const s={matrix:l.projectionMatrix.clone().multiply(l.matrixWorldInverse),requests:{}};return s.load=u=>{if(!(y||!e[u]))return s.requests[u]??=d.loadAsync(e[u]).then(a=>{if(y)return a.dispose();s[u]=a,n()}).catch(a=>console.warn("A20 参考纹理无法加载，保留实时材质",a)),s.requests[u]},s});function h(e){const l=new Set;e.traverse(r=>{r.isMesh&&l.add(r.material)});for(const r of l){const s=r.onBeforeCompile,u=r.customProgramCacheKey();r.customProgramCacheKey=()=>u+"-a20-projection",r.onBeforeCompile=function(a,M){s.call(this,a,M),Object.assign(a.uniforms,c),r.userData.cmfPart&&(a.uniforms.shotMap=f,a.uniforms.shotWeight=o),a.vertexShader=`
          uniform mat4 shotMatrix;
          varying vec4 vShot;
        `+a.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vShot = shotMatrix * modelMatrix * vec4(transformed,1.);
        `),a.fragmentShader=`
          uniform sampler2D shotMap;
          uniform bool frontView;
          uniform float shotWeight;
          varying vec4 vShot;
        `+a.fragmentShader.replace("#include <colorspace_fragment>",`
          #include <colorspace_fragment>
          if (shotWeight > 0.) {
            vec3 samplePoint = .5 + .5 * vShot.xyz / vShot.w;
            vec2 uv = samplePoint.xy;
            vec2 edge = min(uv,1.-uv);
            float mask = smoothstep(.0,.115,edge.x) * smoothstep(.0,frontView ? .075 : .185,edge.y);
            // The front reference has a slightly different lens from the
            // export. Register the raised grip and keys inside the tracks.
            if (frontView) {
              float lateral = 1.-smoothstep(.085,.205,abs(uv.x-.53));
              float vertical = smoothstep(.19,.61,uv.y)*(1.-smoothstep(.61,.94,uv.y));
              uv.y += .0125 * lateral * vertical;
              // Register the wider 455 print to the calibrated film gate.
              uv = (uv * vec2(1190.7,650.7) + vec2(5.5,20.)) / vec2(1200.,674.);
            }
            vec3 finish = texture2D(shotMap,uv).rgb;
            gl_FragColor.rgb = mix(gl_FragColor.rgb,finish,mask*shotWeight);
          }
        `)}}}return{first:i[0].load("texture"),attach:h,update(e,l,r){const s=i[e];s?.load("texture"),r&&s?.load("linerTexture"),navigator.connection?.saveData||i[e+1]?.load("texture"),s?.texture?(c.shotMap.value=s.texture,f.value=r?s.linerTexture??null:s.texture,o.value=f.value?l:0,c.shotMatrix.value.copy(s.matrix),c.frontView.value=e===0,c.shotWeight.value=l):(c.shotWeight.value=0,o.value=0)},dispose(){y=!0;for(const e of i)e.texture?.dispose(),e.linerTexture?.dispose()}}}function q(t){const n=new Set,d=new Set,f=new Set;t?.traverse(o=>{if(o.geometry&&n.add(o.geometry),o.material)for(const c of[o.material].flat())d.add(c)});for(const o of d){for(const c of Object.values(o))c?.isTexture&&f.add(c);o.dispose()}for(const o of n)o.dispose();for(const o of f)o.dispose()}function le(t,n,d,f,{frameAt:o},c,y){let i;try{i=new Q({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{f("unsupported");return}i.setPixelRatio(Math.min(window.devicePixelRatio,y?1.5:2)),i.toneMapping=X,i.domElement.setAttribute("aria-hidden","true"),t.appendChild(i.domElement);const h=new Y,e=new B(32,1,.05,30),l=te(i);h.environment=l.texture;const r=new AbortController;let s,u,a=0;const M=ae(d,k),E=t.closest(".a20StoryImage");function V(){a=0;const p=t.clientWidth,m=t.clientHeight;if(!s||!p||!m)return;const w=n.position,{cx:g,cy:W,zoom:j,from:v,to:b,t:I}=o(d,n,p,m,E),C=.16,K=x.smoothstep(I,C,b.backdrop?.69:1-C),S=(A,F)=>x.lerp(A,F,K);h.environmentRotation.y=S(v.light,b.light);const L=S(v.distance,b.distance),U=L*j;e.fov=x.radToDeg(2*Math.atan(m/(2*U))),e.setViewOffset(p,m,p/2-g,m/2-W,p,m),H(e,S(v.yaw,b.yaw),S(v.pitch,b.pitch),L,v.focus.map((A,F)=>S(A,b.focus[F])));const P=Math.round(w),z=Math.abs(w-P),O=n.blueLiner&&!!d[P].view.linerTexture;u(O?1-x.smoothstep(z,C,.5):0),M.update(P,1-x.smoothstep(z,.015,C),O),i.render(h,e),n.live||(n.live=!0,n.update=T,f("ready"))}function k(){a||(a=requestAnimationFrame(V))}function T(){cancelAnimationFrame(a),V()}const D=new ResizeObserver(()=>{!t.clientWidth||!t.clientHeight||(e.aspect=t.clientWidth/t.clientHeight,e.updateProjectionMatrix(),i.setSize(t.clientWidth,t.clientHeight),k())});D.observe(t);async function G(){try{const p=y?_.studioMobile:_.studio,m=await re(p,{signal:r.signal,progress:c});if(y||await M.first,r.signal.aborted)return;const w=await new ee().setMeshoptDecoder(Z).parseAsync(m,"/");if(r.signal.aborted){q(w.scene);return}const g=w.scene,W=new $().setFromObject(g),j=W.getCenter(new R),v=2/W.getSize(new R).length();if(g.scale.multiplyScalar(v),g.position.addScaledVector(j,-v),u=oe(w,i),M.attach(g),h.add(g),await i.compileAsync(h,e),r.signal.aborted)return;s=g,T()}catch(p){r.signal.aborted||(console.error(p),f("error"))}}return G(),()=>{r.abort(),cancelAnimationFrame(a),D.disconnect(),n.live=!1,n.update===T&&(n.update=null),q(h),M.dispose(),l.dispose(),i.dispose(),i.domElement.remove()}}export{le as mountRenderer};
