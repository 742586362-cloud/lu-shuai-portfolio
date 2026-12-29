import{T as K,P as q,M as x,a as U,V as R,W as J,L as N,S as Q,b as X,B as Y}from"./meshopt_decoder.module-mqy0HHf3.js";import{G as Z}from"./GLTFLoader-BdksO-Ci.js";import{c as $,f as ee}from"./A20Studio-DYLBSZDP.js";import{readModel as te,modelFiles as oe}from"./model-assets-C1uOUTKz.js";function B(t,n,p,d,o){const i=new R(...o);t.position.setFromSphericalCoords(d,x.degToRad(90-p),x.degToRad(90-n)).add(i),t.lookAt(i),t.updateMatrixWorld()}function re(t,n){const p=new K,d={value:null},o={value:0},i={shotMatrix:{value:new U},shotMap:{value:null},frontView:{value:!1},shotWeight:{value:0}};let c=!1;const u=t.filter(({view:e})=>e.texture).map(({view:e})=>{const s=new q(x.radToDeg(2*Math.atan(337/e.focal)),1.7804154302670623,1,7);e.projectionCrop&&s.setViewOffset(1200,674,...e.projectionCrop),B(s,e.yaw,e.pitch,e.distance,e.focus);const r={matrix:s.projectionMatrix.clone().multiply(s.matrixWorldInverse),requests:{}};return r.load=f=>{if(!(c||!e[f]))return r.requests[f]??=p.loadAsync(e[f]).then(a=>{if(c)return a.dispose();r[f]=a,n()}).catch(a=>console.warn("A20 参考纹理无法加载，保留实时材质",a)),r.requests[f]},r});function m(e){const s=new Set;e.traverse(l=>{l.isMesh&&s.add(l.material)});for(const l of s){const r=l.onBeforeCompile,f=l.customProgramCacheKey();l.customProgramCacheKey=()=>f+"-a20-projection",l.onBeforeCompile=function(a,C){r.call(this,a,C),Object.assign(a.uniforms,i),l.userData.cmfPart&&(a.uniforms.shotMap=d,a.uniforms.shotWeight=o),a.vertexShader=`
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
        `)}}}return{first:u[0].load("texture"),attach:m,update(e,s,l){const r=u[e];r?.load("texture"),l&&r?.load("linerTexture"),navigator.connection?.saveData||u[e+1]?.load("texture"),r?.texture?(i.shotMap.value=r.texture,d.value=l?r.linerTexture??null:r.texture,o.value=d.value?s:0,i.shotMatrix.value.copy(r.matrix),i.frontView.value=e===0,i.shotWeight.value=s):(i.shotWeight.value=0,o.value=0)},dispose(){c=!0;for(const e of u)e.texture?.dispose(),e.linerTexture?.dispose()}}}function _(t){const n=new Set,p=new Set,d=new Set;t?.traverse(o=>{if(o.geometry&&n.add(o.geometry),o.material)for(const i of[o.material].flat())p.add(i)});for(const o of p){for(const i of Object.values(o))i?.isTexture&&d.add(i);o.dispose()}for(const o of n)o.dispose();for(const o of d)o.dispose()}function ce(t,n,p,d,{frameAt:o},i){let c;try{c=new J({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{d("unsupported");return}c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.toneMapping=N,c.domElement.setAttribute("aria-hidden","true"),t.appendChild(c.domElement);const u=new Q,m=new q(32,1,.05,30),e=$(c);u.environment=e.texture;const s=new AbortController;let l,r,f=0;const a=re(p,k),C=t.closest(".a20StoryImage");function V(){f=0;const g=t.clientWidth,h=t.clientHeight;if(!l||!g||!h)return;const v=n.position,{cx:b,cy:P,zoom:S,from:M,to:y,t:E}=o(p,n,g,h,C),W=.16,G=x.smoothstep(E,W,y.backdrop?.69:1-W),w=(A,F)=>x.lerp(A,F,G);u.environmentRotation.y=w(M.light,y.light);const L=w(M.distance,y.distance),I=L*S;m.fov=x.radToDeg(2*Math.atan(h/(2*I))),m.setViewOffset(g,h,g/2-b,h/2-P,g,h),B(m,w(M.yaw,y.yaw),w(M.pitch,y.pitch),L,M.focus.map((A,F)=>w(A,y.focus[F])));const j=Math.round(v),z=Math.abs(v-j),O=n.blueLiner&&!!p[j].view.linerTexture;r(O?1-x.smoothstep(z,W,.5):0),a.update(j,1-x.smoothstep(z,.015,W),O),c.render(u,m),n.live||(n.live=!0,n.update=T,d("ready"))}function k(){f||(f=requestAnimationFrame(V))}function T(){cancelAnimationFrame(f),V()}const D=new ResizeObserver(()=>{!t.clientWidth||!t.clientHeight||(m.aspect=t.clientWidth/t.clientHeight,m.updateProjectionMatrix(),c.setSize(t.clientWidth,t.clientHeight),k())});D.observe(t);async function H(){try{const[g]=await Promise.all([te(oe.studio,{signal:s.signal,progress:i}),a.first]);if(s.signal.aborted)return;const h=await new Z().setMeshoptDecoder(X).parseAsync(g,"/");if(s.signal.aborted){_(h.scene);return}const v=h.scene,b=new Y().setFromObject(v),P=b.getCenter(new R),S=2/b.getSize(new R).length();if(v.scale.multiplyScalar(S),v.position.addScaledVector(P,-S),r=ee(h,c),a.attach(v),u.add(v),await c.compileAsync(u,m),s.signal.aborted)return;l=v,T()}catch(g){s.signal.aborted||(console.error(g),d("error"))}}return H(),()=>{s.abort(),cancelAnimationFrame(f),D.disconnect(),n.live=!1,n.update===T&&(n.update=null),_(u),a.dispose(),e.dispose(),c.dispose(),c.domElement.remove()}}export{ce as mountRenderer};
