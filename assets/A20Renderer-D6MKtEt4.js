import{T as Q,P as E,M as h,a as X,V,W as Y,L as Z,S as $,b as ee,B as te}from"./meshopt_decoder.module-mqy0HHf3.js";import{G as oe}from"./GLTFLoader-BdksO-Ci.js";import{c as re,f as ae}from"./A20Studio-DYLBSZDP.js";import{readModel as se,modelFiles as ne}from"./model-assets-C1uOUTKz.js";function G(a,c,d,f,o){const n=new V(...o);a.position.setFromSphericalCoords(f,h.degToRad(90-d),h.degToRad(90-c)).add(n),a.lookAt(n),a.updateMatrixWorld()}function ie(a,c){const d=new Q,f={value:null},o={value:0},n={shotMatrix:{value:new X},shotMap:{value:null},frontView:{value:!1},shotWeight:{value:0}};let b=!1;const i=a.filter(({view:e})=>e.texture).map(({view:e})=>{const l=new E(h.radToDeg(2*Math.atan(337/e.focal)),1.7804154302670623,1,7);e.projectionCrop&&l.setViewOffset(1200,674,...e.projectionCrop),G(l,e.yaw,e.pitch,e.distance,e.focus);const t={matrix:l.projectionMatrix.clone().multiply(l.matrixWorldInverse),requests:{}};return t.load=p=>{if(!(b||!e[p]))return t.requests[p]??=d.loadAsync(e[p]).then(r=>{if(b)return r.dispose();t[p]=r,c()}).catch(r=>console.warn("A20 参考纹理无法加载，保留实时材质",r)),t.requests[p]},t});function M(e){const l=new Set;e.traverse(s=>{s.isMesh&&l.add(s.material)});for(const s of l){const t=s.onBeforeCompile,p=s.customProgramCacheKey();s.customProgramCacheKey=()=>p+"-a20-projection",s.onBeforeCompile=function(r,y){t.call(this,r,y),Object.assign(r.uniforms,n),s.userData.cmfPart&&(r.uniforms.shotMap=f,r.uniforms.shotWeight=o),r.vertexShader=`
          uniform mat4 shotMatrix;
          varying vec4 vShot;
        `+r.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vShot = shotMatrix * modelMatrix * vec4(transformed,1.);
        `),r.fragmentShader=`
          uniform sampler2D shotMap;
          uniform bool frontView;
          uniform float shotWeight;
          varying vec4 vShot;
        `+r.fragmentShader.replace("#include <colorspace_fragment>",`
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
        `)}}}return{first:i[0].load("texture"),attach:M,update(e,l,s){const t=i[e];t?.load("texture"),s&&t?.load("linerTexture"),navigator.connection?.saveData||i[e+1]?.load("texture"),t?.texture?(n.shotMap.value=t.texture,f.value=s?t.linerTexture??null:t.texture,o.value=f.value?l:0,n.shotMatrix.value.copy(t.matrix),n.frontView.value=e===0,n.shotWeight.value=l):(n.shotWeight.value=0,o.value=0)},dispose(){b=!0;for(const e of i)e.texture?.dispose(),e.linerTexture?.dispose()}}}function I(a){const c=new Set,d=new Set,f=new Set;a?.traverse(o=>{if(o.geometry&&c.add(o.geometry),o.material)for(const n of[o.material].flat())d.add(n)});for(const o of d){for(const n of Object.values(o))n?.isTexture&&f.add(n);o.dispose()}for(const o of c)o.dispose();for(const o of f)o.dispose()}function ue(a,c,d,f,{frameView:o,placeShadow:n},b){let i;try{i=new Y({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{f("unsupported");return}i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.toneMapping=Z,i.domElement.setAttribute("aria-hidden","true"),a.appendChild(i.domElement);const M=new $,e=new E(32,1,.05,30),l=re(i);M.environment=l.texture;const s=new AbortController;let t,p,r=0;const y=ie(d,D),K=a.closest(".a20StoryImage");function j(){r=0;const m=a.clientWidth,u=a.clientHeight;if(!t||!m||!u)return;const x=c.position,w=Math.floor(x),g=d[w].view,v=d[Math.min(w+1,d.length-1)].view,C=.16,O=x-w,J=h.smoothstep(O,C,v.backdrop?.69:1-C),S=(W,P)=>h.lerp(W,P,J),k=h.smoothstep(O,.02,v.backdrop?.69:.98),A=(W,P)=>h.lerp(W,P,k);M.environmentRotation.y=S(g.light,v.light);const T=o(g,m,u,c.backdrop),F=o(v,m,u,c.backdrop),_=A(T.x,F.x),z=A(T.y,F.y)-u*.06*Math.sin(Math.PI*k),q=S(g.distance,v.distance),N=q*A(T.focal/g.distance,F.focal/v.distance)*(1-.065*Math.sin(Math.PI*k));e.fov=h.radToDeg(2*Math.atan(u/(2*N))),e.setViewOffset(m,u,m/2-_,u/2-z,m,u),G(e,S(g.yaw,v.yaw),S(g.pitch,v.pitch),q,g.focus.map((W,P)=>S(W,v.focus[P])));const R=Math.round(x),B=Math.abs(x-R),H=c.blueLiner&&!!d[R].view.linerTexture;p(H?1-h.smoothstep(B,C,.5):0),y.update(R,1-h.smoothstep(B,.015,C),H),n(K,_,z,T.scale,1-h.smoothstep(x,0,.24)),i.render(M,e)}function D(){r||(r=requestAnimationFrame(j))}c.update=()=>{cancelAnimationFrame(r),j()};const L=new ResizeObserver(()=>{!a.clientWidth||!a.clientHeight||(e.aspect=a.clientWidth/a.clientHeight,e.updateProjectionMatrix(),i.setSize(a.clientWidth,a.clientHeight),D())});L.observe(a);async function U(){try{const[m]=await Promise.all([se(ne.studio,{signal:s.signal,progress:b}),y.first]);if(s.signal.aborted)return;const u=await new oe().setMeshoptDecoder(ee).parseAsync(m,"/");if(s.signal.aborted){I(u.scene);return}t=u.scene;const x=new te().setFromObject(t),w=x.getCenter(new V),g=2/x.getSize(new V).length();t.scale.multiplyScalar(g),t.position.addScaledVector(w,-g),p=ae(u,i),y.attach(t),M.add(t),cancelAnimationFrame(r),j(),f("ready")}catch(m){s.signal.aborted||(console.error(m),f("error"))}}return U(),()=>{s.abort(),cancelAnimationFrame(r),L.disconnect(),c.update=null,I(t),y.dispose(),l.dispose(),i.dispose(),i.domElement.remove()}}export{ue as mountRenderer};
