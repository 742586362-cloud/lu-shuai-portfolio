import{T as N,P as E,M as p,a as Q,V,W as X,L as Y,S as Z,b as $,B as ee}from"./meshopt_decoder.module-mqy0HHf3.js";import{G as te}from"./GLTFLoader-BdksO-Ci.js";import{c as oe,f as re}from"./A20Studio-DYLBSZDP.js";import{readModel as ae,modelFiles as se}from"./model-assets-C1uOUTKz.js";function G(r,d,f,u,o){const n=new V(...o);r.position.setFromSphericalCoords(u,p.degToRad(90-f),p.degToRad(90-d)).add(n),r.lookAt(n),r.updateMatrixWorld()}function ne(r,d){const f=new N,u={value:null},o={value:0},n={shotMatrix:{value:new Q},shotMap:{value:null},frontView:{value:!1},shotWeight:{value:0}};let c=!1;const v=r.filter(({view:e})=>e.texture).map(({view:e})=>{const i=new E(p.radToDeg(2*Math.atan(337/e.focal)),1.7804154302670623,1,7);e.projectionCrop&&i.setViewOffset(1200,674,...e.projectionCrop),G(i,e.yaw,e.pitch,e.distance,e.focus);const a={matrix:i.projectionMatrix.clone().multiply(i.matrixWorldInverse),requests:{}};return a.load=l=>{if(!(c||!e[l]))return a.requests[l]??=f.loadAsync(e[l]).then(s=>{if(c)return s.dispose();a[l]=s,d()}).catch(s=>console.warn("A20 参考纹理无法加载，保留实时材质",s)),a.requests[l]},a});function M(e){const i=new Set;e.traverse(t=>{t.isMesh&&i.add(t.material)});for(const t of i){const a=t.onBeforeCompile,l=t.customProgramCacheKey();t.customProgramCacheKey=()=>l+"-a20-projection",t.onBeforeCompile=function(s,T){a.call(this,s,T),Object.assign(s.uniforms,n),t.userData.cmfPart&&(s.uniforms.shotMap=u,s.uniforms.shotWeight=o),s.vertexShader=`
          uniform mat4 shotMatrix;
          varying vec4 vShot;
        `+s.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vShot = shotMatrix * modelMatrix * vec4(transformed,1.);
        `),s.fragmentShader=`
          uniform sampler2D shotMap;
          uniform bool frontView;
          uniform float shotWeight;
          varying vec4 vShot;
        `+s.fragmentShader.replace("#include <colorspace_fragment>",`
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
        `)}}}return{first:v[0].load("texture"),attach:M,update(e,i,t){const a=v[e];a?.load("texture"),t&&a?.load("linerTexture"),navigator.connection?.saveData||v[e+1]?.load("texture"),a?.texture?(n.shotMap.value=a.texture,u.value=t?a.linerTexture??null:a.texture,o.value=u.value?i:0,n.shotMatrix.value.copy(a.matrix),n.frontView.value=e===0,n.shotWeight.value=i):(n.shotWeight.value=0,o.value=0)},dispose(){c=!0;for(const e of v)e.texture?.dispose(),e.linerTexture?.dispose()}}}function I(r){const d=new Set,f=new Set,u=new Set;r?.traverse(o=>{if(o.geometry&&d.add(o.geometry),o.material)for(const n of[o.material].flat())f.add(n)});for(const o of f){for(const n of Object.values(o))n?.isTexture&&u.add(n);o.dispose()}for(const o of d)o.dispose();for(const o of u)o.dispose()}function fe(r,d,f,u,{frameView:o,placeShadow:n}){let c;try{c=new X({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{u("unsupported");return}c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.toneMapping=Y,c.domElement.setAttribute("aria-hidden","true"),r.appendChild(c.domElement);const v=new Z,M=new E(32,1,.05,30),e=oe(c);v.environment=e.texture;const i=new AbortController;let t,a,l=0;const s=ne(f,D),T=r.closest(".a20StoryImage");function j(){l=0;const m=r.clientWidth,h=r.clientHeight;if(!t||!m||!h)return;const y=d.position,b=Math.floor(y),g=f[b].view,x=f[Math.min(b+1,f.length-1)].view,P=.16,O=y-b,U=p.smoothstep(O,P,x.backdrop?.69:1-P),w=(S,W)=>p.lerp(S,W,U),k=p.smoothstep(O,.02,x.backdrop?.69:.98),A=(S,W)=>p.lerp(S,W,k);v.environmentRotation.y=w(g.light,x.light);const C=o(g,m,h,d.backdrop),F=o(x,m,h,d.backdrop),_=A(C.x,F.x),z=A(C.y,F.y)-h*.06*Math.sin(Math.PI*k),q=w(g.distance,x.distance),J=q*A(C.focal/g.distance,F.focal/x.distance)*(1-.065*Math.sin(Math.PI*k));M.fov=p.radToDeg(2*Math.atan(h/(2*J))),M.setViewOffset(m,h,m/2-_,h/2-z,m,h),G(M,w(g.yaw,x.yaw),w(g.pitch,x.pitch),q,g.focus.map((S,W)=>w(S,x.focus[W])));const R=Math.round(y),B=Math.abs(y-R),H=d.blueLiner&&!!f[R].view.linerTexture;a(H?1-p.smoothstep(B,P,.5):0),s.update(R,1-p.smoothstep(B,.015,P),H),n(T,_,z,C.scale,1-p.smoothstep(y,0,.24)),c.render(v,M)}function D(){l||(l=requestAnimationFrame(j))}d.update=()=>{cancelAnimationFrame(l),j()};const L=new ResizeObserver(()=>{!r.clientWidth||!r.clientHeight||(M.aspect=r.clientWidth/r.clientHeight,M.updateProjectionMatrix(),c.setSize(r.clientWidth,r.clientHeight),D())});L.observe(r);async function K(){try{const[m]=await Promise.all([ae(se.studio,{signal:i.signal}),s.first]);if(i.signal.aborted)return;const h=await new te().setMeshoptDecoder($).parseAsync(m,"/");if(i.signal.aborted){I(h.scene);return}t=h.scene;const y=new ee().setFromObject(t),b=y.getCenter(new V),g=2/y.getSize(new V).length();t.scale.multiplyScalar(g),t.position.addScaledVector(b,-g),a=re(h,c),s.attach(t),v.add(t),cancelAnimationFrame(l),j(),u("ready")}catch(m){i.signal.aborted||(console.error(m),u("error"))}}return K(),()=>{i.abort(),cancelAnimationFrame(l),L.disconnect(),d.update=null,I(t),s.dispose(),e.dispose(),c.dispose(),c.domElement.remove()}}export{fe as mountRenderer};
