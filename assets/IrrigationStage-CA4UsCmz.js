import{a as E,W as I,S as U,r as R,P as b,d as z,t as k,x as G,v as A,M as P,e as C}from"./meshopt_decoder.module-DijIUtKB.js";import{G as D}from"./GLTFLoader-CUEqUlf_.js";import{readModel as F,modelFiles as L}from"./model-assets-Dtm8VtnM.js";function W(n){const t=new U;t.background=new G(.018,.018,.022);const s=new b(1,1);function o(c,h,m,g,w,l){const e=new z(s,new C({color:new G(l*.945,l*.96,l)}));e.position.set(c,h,m),e.scale.set(g,w,1),e.lookAt(0,0,0),t.add(e)}o(-5,1,-2,3,11,5.3),o(4,0,-4,3.5,10,5),o(-.2,2,5,1.7,9,2.35),o(5,.5,1,2.5,8,2.6),o(-2,5,1,8,3,2.4),o(1,-5,2,8,4,.45);const r=new A(n),i=r.fromScene(t);return r.dispose(),s.dispose(),t.children.forEach(c=>c.material.dispose()),i}async function B(n){const t=await F(L.irrigator,{signal:n});n.throwIfAborted();const{scene:s}=await new D().setMeshoptDecoder(E).parseAsync(t,"");return s.traverse(o=>{const r=o.material?.emissiveMap;r&&(r.anisotropy=4)}),s}function V(n){n.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.emissiveMap?.dispose(),t.material.dispose())})}function X(n,t){const s=new I({canvas:n,antialias:!0,alpha:!0}),o=new U,r=W(s);o.environment=r.texture,o.environmentIntensity=.69;const i=new R(15,1,.1,10);i.position.z=2.5;const c=[t,t.clone()];o.add(...c);const h=new b(.49,.062),m=c.map(()=>{const e=new z(h,new k({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
        }`}));return o.add(e),e});function g(e,u){const a=e/u,M=a<.75,v=M?Math.max(.855,.46/a):Math.max(.47,.61/a);return i.aspect=a,i.fov=P.radToDeg(2*Math.atan(v/(2*i.position.z))),i.updateProjectionMatrix(),s.setPixelRatio(Math.min(devicePixelRatio,2,2880/e)),s.setSize(e,u,!1),x=>w(x,v,M)}function w(e,u,a){const M=a?.079:.141,v=a?.196:.007,x=u*(a?.32:.61);c.forEach((y,p)=>{const d=p?-1:1,S=P.smoothstep(e,p?.1:0,p?1:.91),f=1-S;y.position.set(-d*(M+(a?0:.035)*f),d*(v+x*f),0),m[p].position.set(y.position.x,d*v-.175,-.01),m[p].material.uniforms.strength.value=P.smoothstep(S,.85,1),y.rotation.set(.026+d*.4*f,(p?3.64:.915)+d*2.45*f,d*.55*f,"ZXY")}),s.render(o,i)}function l(){m.forEach(e=>e.material.dispose()),h.dispose(),r.dispose(),s.dispose()}return{resize:g,dispose:l}}export{V as disposeIrrigator,B as loadIrrigator,X as makeStage};
