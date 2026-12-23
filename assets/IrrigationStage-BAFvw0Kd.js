import{a as z,W as E,S as G,r as I,P as U,d as b,t as R,x as S,v as k,M as y,e as A}from"./meshopt_decoder.module-DijIUtKB.js";import{G as C}from"./GLTFLoader-CUEqUlf_.js";import{readModel as D,modelFiles as F}from"./model-assets-Dtm8VtnM.js";function L(a){const t=new G;t.background=new S(.018,.018,.022);const s=new U(1,1);function o(c,u,m,w,x,l){const e=new b(s,new A({color:new S(l*.945,l*.96,l)}));e.position.set(c,u,m),e.scale.set(w,x,1),e.lookAt(0,0,0),t.add(e)}o(-5,1,-2,3,11,5.3),o(4,0,-4,3.5,10,5),o(-.2,2,5,1.7,9,2.35),o(5,.5,1,2.5,8,2.6),o(-2,5,1,8,3,2.4),o(1,-5,2,8,4,.45);const n=new k(a),r=n.fromScene(t);return n.dispose(),s.dispose(),t.children.forEach(c=>c.material.dispose()),r}async function _(a){const t=await D(F.irrigator,{signal:a});a.throwIfAborted();const{scene:s}=await new C().setMeshoptDecoder(z).parseAsync(t,"");return s.traverse(o=>{const n=o.material?.emissiveMap;n&&(n.anisotropy=4)}),s}function B(a){a.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.emissiveMap?.dispose(),t.material.dispose())})}function V(a,t){const s=new E({canvas:a,antialias:!0,alpha:!0}),o=new G,n=L(s);o.environment=n.texture,o.environmentIntensity=.69;const r=new I(15,1,.1,10);r.position.z=2.5;const c=[t,t.clone()];o.add(...c);const u=new U(.49,.062),m=c.map(()=>{const e=new b(u,new R({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        varying vec2 vUv;
        uniform float strength;
        void main() {
          vec2 p = vUv * 2. - 1.;
          float contact = 1. - smoothstep(.25, .5, length(p * vec2(1., 1.7)));
          float spread = exp(-5. * dot(p,p));
          gl_FragColor = vec4(.05,.05,.12, strength * (.38*contact + .32*spread));
        }`}));return o.add(e),e});function w(e,M){const i=e/M,g=i<.75,f=g?Math.max(.855,.46/i):Math.max(.47,.61/i);return r.aspect=i,r.fov=y.radToDeg(2*Math.atan(f/(2*r.position.z))),r.updateProjectionMatrix(),s.setPixelRatio(Math.min(devicePixelRatio,2,2880/e)),s.setSize(e,M,!1),v=>x(v,f,g)}function x(e,M,i){const g=i?.079:.141,f=i?.196:.007;c.forEach((v,p)=>{const d=p?-1:1,P=y.smoothstep(e,p?.1:0,p?1:.91),h=1-P;v.position.set(-d*(g+(i?0:.035)*h),d*(f+M*.61*h),0),m[p].position.set(v.position.x,d*f-.175,-.01),m[p].material.uniforms.strength.value=y.smoothstep(P,.85,1),v.rotation.set(.026+d*.4*h,(p?3.64:.915)+d*2.45*h,d*.55*h,"ZXY")}),s.render(o,r)}function l(){m.forEach(e=>e.material.dispose()),u.dispose(),n.dispose(),s.dispose()}return{resize:w,dispose:l}}export{B as disposeIrrigator,_ as loadIrrigator,V as makeStage};
