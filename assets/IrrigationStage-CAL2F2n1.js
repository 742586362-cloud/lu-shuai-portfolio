import{b as C,W as E,S as z,P as I,n as G,f as U,k as R,C as b,m as A,M as h,g as D}from"./meshopt_decoder.module-mqy0HHf3.js";import{G as F}from"./GLTFLoader-BdksO-Ci.js";import{readModel as L,modelFiles as T}from"./model-assets-C1uOUTKz.js";function V(a){const e=new z;e.background=new b(.018,.018,.022);const o=new G(1,1);function t(i,w,f,M,g,l){const m=new U(o,new D({color:new b(l*.945,l*.96,l)}));m.position.set(i,w,f),m.scale.set(M,g,1),m.lookAt(0,0,0),e.add(m)}t(-5,1,-2,3.7,11,6.75),t(4,0,-4,4.2,10,5.6),t(-.2,2,5,1.7,9,2.35),t(5,.5,1,2.8,8,3.1),t(-2,5,1,8,3,2.4),t(1,-5,2,8,4,.45);const r=new A(a),d=r.fromScene(e);return r.dispose(),o.dispose(),e.children.forEach(i=>i.material.dispose()),d}async function O(a){const e=await L(T.irrigator,{signal:a});a.throwIfAborted();const{scene:o}=await new F().setMeshoptDecoder(C).parseAsync(e,"");return o.traverse(t=>{const r=t.material?.emissiveMap;r&&(r.anisotropy=4)}),o}function X(a){a.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.emissiveMap?.dispose(),e.material.dispose())})}function Y(a,e){const o=new E({canvas:a,antialias:!0,alpha:!0}),t=new z,r=V(o);t.environment=r.texture,t.environmentIntensity=.78;const d=new I(15,1,.1,10),i=[e,e.clone()];t.add(...i);const w=new G(.49,.062),f=i.map(()=>{const s=new U(w,new R({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
        }`}));return t.add(s),s}),M=[{x:-.12696,y:-.01111,z:-2.54116,yaw:.89273},{x:.15259,y:-.01949,z:-2.38602,yaw:3.51989}];function g(s,c,p){return d.fov=h.radToDeg(2*Math.atan(.18*c/p)),d.setViewOffset(s,c,.039*p,.031*p,s,c),o.setPixelRatio(Math.min(devicePixelRatio,2,2880/s)),o.setSize(s,c,!1),n=>l(n,.36*c/p)}function l(s,c){i.forEach((p,n)=>{const v=n?-1:1,{x,y:S,z:y,yaw:k}=M[n],P=h.smoothstep(s,n?.1:0,n?.91:.83),u=1-P;p.position.set(x-v*.023*u,S-v*y*c*.57*u,y),p.rotation.set(.054+v*.4*u,k+v*2.45*u,v*.55*u,"ZXY"),f[n].position.set(x,S-.175,y-.01),f[n].material.uniforms.strength.value=h.smoothstep(P,.85,1)}),o.render(t,d)}function m(){f.forEach(s=>s.material.dispose()),w.dispose(),r.dispose(),o.dispose()}return{resize:g,dispose:m}}export{X as disposeIrrigator,O as loadIrrigator,Y as makeStage};
