import{a as H,T as C,W as A,A as R,S as D,G as E,O as N,i as G,d as U,s as q,t as T,u as W,v as B,y as O,z as X,F as Y,H as j,j as K,M as _}from"./meshopt_decoder.module-DijIUtKB.js";import{G as V}from"./GLTFLoader-CUEqUlf_.js";import{readModel as J,modelFiles as k}from"./model-assets-Dtm8VtnM.js";function Q(t){const s=new D,r=new U(new q(10,32,16),new T({side:W,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      float card(vec3 d, vec3 axis, vec2 size, float angle, float feather) {
        vec3 n = normalize(axis);
        vec3 u = normalize(cross(vec3(0.,1.,0.),n));
        vec2 uv = vec2(dot(d,u),dot(d,cross(n,u))) / max(.001,dot(d,n));
        float c = cos(angle), s = sin(angle);
        vec2 q = abs(mat2(c,s,-s,c)*uv) / size;
        return 1. - smoothstep(1.-feather,1.+feather,max(q.x,q.y));
      }
      void main() {
        vec3 d = normalize(ray);
        // Broad overhead key and reflected fill keep the crown continuous.
        float light = .09 + .14*smoothstep(-.85,.95,d.y);
        light += .68*pow(abs(d.x),6.);
        light += (1.4 + 12.*smoothstep(-.55,.34,d.x))
          * card(d,vec3(.22,.84,.6),vec2(1.05,.45),-.14,.56);
        light += (1.2 + 1.85*smoothstep(-.85,.72,d.x))
          * card(d,vec3(-.1,-.85,.84),vec2(1.36,.46),.1,.76);
        // One softbox per wing, plus a diffused backlight for the underside.
        light += 9.5 * card(d,vec3(-.81,-.18,.59),vec2(.45,.81),.16,.49);
        light += 6.6 * card(d,vec3(.83,-.16,.65),vec2(.43,.78),-.18,.57);
        light += 4.4 * card(d,vec3(-.2,.54,-1.),vec2(1.1,.36),.17,.6);
        gl_FragColor = vec4(vec3(.946,.963,1.)*light,1.);
      }`}));s.add(r);const a=new B(t),n=a.fromScene(s,0);return a.dispose(),r.geometry.dispose(),r.material.dispose(),n}const Z={a10:{color:7631991,metalness:.6,roughness:.368},d1:{color:16448255,metalness:.42,roughness:.125,clearcoat:1,clearcoatRoughness:.075},plus:{color:6187384,metalness:.42,roughness:.16,clearcoat:1,clearcoatRoughness:.065},pro:{color:10790052,metalness:.88,roughness:.21,clearcoat:1,clearcoatRoughness:.06}};function $(){const t=new Uint8Array(262144);let s=773;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<t.length;n+=4)t[n]=r()*256,t[n+1]=r()*256,t[n+2]=r()*256,t[n+3]=r()>.976?255:0;const a=new O(t,256,256);return a.wrapS=a.wrapT=X,a.generateMipmaps=!0,a.minFilter=Y,a.magFilter=j,a.anisotropy=4,a.needsUpdate=!0,a}function ee(t,s,r,a){const n=new K(Z[t]);return n.defines["FINISH_"+t.toUpperCase()]=1,n.onBeforeCompile=d=>{d.uniforms.badge={value:s},d.uniforms.brand={value:r},d.uniforms.micro={value:a},d.vertexShader=`varying vec3 part;
varying vec3 face;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
part = position/128.; face = normal;`),d.fragmentShader=`
      varying vec3 part;
      varying vec3 face;
      uniform sampler2D badge;
      uniform sampler2D brand;
      uniform sampler2D micro;
      uniform mat3 normalMatrix;
    `+d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      #ifndef FINISH_D1
        vec3 weights = pow(abs(face),vec3(4.));
        weights /= max(.001,weights.x + weights.y + weights.z);
        vec3 p = part / 103.;
        vec4 grain = texture2D(micro,p.yz)*weights.x + texture2D(micro,p.xz)*weights.y + texture2D(micro,p.xy)*weights.z;
        #ifdef FINISH_A10
          diffuseColor.rgb *= 1. + (grain.b-.5)*.52;
        #elif defined(FINISH_PLUS)
          diffuseColor.rgb += .126*grain.a;
        #else
          // Fine silver substrate beneath the uninterrupted clear IML surface.
          diffuseColor.rgb *= 1. + (grain.b-.5)*.145;
        #endif
      #endif
      #ifdef FINISH_PRO
        vec2 uvPrint = vec2(part.x+7.,dot(part.yz-vec2(-17.,167.),vec2(.61,-.792))+.055*part.x) / vec2(87.,14.2) + .5;
      #else
        vec2 uvPrint = vec2(part.x-8.,dot(part.yz-vec2(-12.,158.),vec2(.61,-.792))) / vec2(95.,13.) + .5;
      #endif
      vec4 ink = texture2D(badge,uvPrint);
      if (part.z < 125. || face.z < .12 || max(abs(uvPrint.x-.5),abs(uvPrint.y-.5)) > .5) ink.a = 0.;
      #if defined(FINISH_PLUS) || defined(FINISH_D1)
        // Both KeyShot prints follow the slope of the front lip, in mm.
        float along = dot(part.xy - vec2(-163.,5.4),vec2(.95125,.30842));
        #ifdef FINISH_D1
          vec2 uvLogo = vec2(along,-part.z) / vec2(11.16,84.56) + .5;
        #else
          vec2 uvLogo = vec2(along,-part.z) / vec2(11.16,29.23) + .5;
        #endif
        float mark = texture2D(brand,uvLogo).a;
        if (face.y <= .4 || max(abs(uvLogo.x-.5),abs(uvLogo.y-.5)) >= .5) mark = 0.;
        #ifdef FINISH_PLUS
          if (mark > 0.) ink = vec4(vec3(.92),mark);
        #endif
      #elif defined(FINISH_A10)
        vec2 uvLogo = vec2(part.z,part.x+171.) / vec2(44.,10.3) + .5;
        vec4 label = texture2D(brand,uvLogo);
        if (face.y > .4 && max(abs(uvLogo.x-.5),abs(uvLogo.y-.5)) < .5) ink = label;
      #endif
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      #ifdef FINISH_A10
        normal = normalize(normal + normalize(normalMatrix*vec3(1.,0.,0.))*(grain.r-.5)*.177
          + normalize(normalMatrix*vec3(0.,0.,1.))*(grain.g-.5)*.177);
      #endif
    `).replace("#include <opaque_fragment>",`
      outgoingLight = mix(outgoingLight, ink.rgb * (1.6 + .38*outgoingLight), ink.a);
      #ifdef FINISH_D1
        // White-on-white ink retains the moving highlights of the glossy shell.
        outgoingLight *= 1. + .42 * mark;
      #endif
      #include <opaque_fragment>
    `)},n}function te(t,s,r,a){const n=Math.PI/2;let d=0,v=0,i=null;const l=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function y(){if(i?.onShell)return;const e=t.clientWidth,o=t.clientHeight;(l.canvas.width!==e||l.canvas.height!==o)&&(l.canvas.width=e,l.canvas.height=o),l.globalCompositeOperation="copy",l.drawImage(t,0,0,e,o)}function m(e){const o=t.getBoundingClientRect(),w=(e.clientX-o.left)*l.canvas.width/o.width,p=(e.clientY-o.top)*l.canvas.height/o.height;return l.getImageData(Math.floor(w),Math.floor(p),1,1).data[3]>64}function I(e){t.style.cursor=m(e)?"grab":"default"}function h(e,o){d=_.clamp(d+o,-n,n),v=_.clamp(v+e,-n,n),s.rotation.set(d,v,0),r()}function b(e){!e.isPrimary||e.button!==0||(t.setPointerCapture(e.pointerId),i={id:e.pointerId,x:e.clientX,y:e.clientY,onShell:m(e)},t.style.cursor=i.onShell?"grabbing":"default")}function x(e){if(!i)return I(e);if(i.id!==e.pointerId)return;if(!i.onShell){Math.hypot(e.clientX-i.x,e.clientY-i.y)>6&&(i.moved=!0);return}const o=Math.PI/(.85*Math.min(t.clientWidth,t.clientHeight));h((e.clientX-i.x)*o,(e.clientY-i.y)*o),i.x=e.clientX,i.y=e.clientY}function L(e){if(e.pointerId!==i?.id)return;const{onShell:o,moved:w}=i;i=null,t.style.cursor="default",o?r():e.type==="pointerup"&&!w&&!m(e)&&a()}const S=()=>h(-v,-d);function f(e){const o=Math.PI/18;e==="Home"&&S(),e==="ArrowLeft"&&h(-o,0),e==="ArrowRight"&&h(o,0),e==="ArrowUp"&&h(0,-o),e==="ArrowDown"&&h(0,o)}return{reset:S,key:f,down:b,move:x,release:L,updateMask:y}}async function ie(t,s,r,a,n){const d=new V().setMeshoptDecoder(H),v=new C,i=[];function l(c){return r.aborted?c.dispose():i.push(c),c}const y=async c=>{const u=l(await v.loadAsync("./a10/cover-"+c+".png"));return u.colorSpace=G,u.anisotropy=4,u};let m=0;r.addEventListener("abort",()=>{cancelAnimationFrame(m),i.forEach(c=>c.dispose())},{once:!0});const I=s==="pro"?k.coverPro:k.cover,h=J(I,{signal:r,progress:n}).then(c=>d.parseAsync(c,"./a10/")).then(({scene:c})=>{const u=c.children[0];return u.material.dispose(),l(u.geometry),u}),b={a10:"mova",d1:"nexlawn",plus:"arc"}[s],[x,L,S]=await Promise.all([h,y(s),b?y(b):null]);if(r.aborted)return;const f=l(new A({canvas:t,alpha:!0,antialias:!0}));f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.toneMapping=R,f.toneMappingExposure=.5;const e=new D;e.environment=l(Q(f)).texture,e.environmentIntensity={a10:.35,d1:.355,plus:.39,pro:.345}[s];const o=new E;x.rotation.set(Math.PI/2,Math.PI/2,0);const w=s==="d1"?null:l($());x.material=l(ee(s,L,S,w)),o.add(x),e.add(o);const p=new N(-1,1,1,-1,1,2200);p.position.z=1e3;function F(){m||(m=requestAnimationFrame(()=>{m=0,f.render(e,p),g.updateMask()}))}function z(){const c=t.clientWidth,u=t.clientHeight;if(!c||!u)return;f.setSize(c,u,!1);const M=220/Math.min(c,u);p.left=-c*M,p.right=c*M,p.top=u*M,p.bottom=-u*M,p.updateProjectionMatrix(),F()}const P=new ResizeObserver(z);P.observe(t),r.addEventListener("abort",()=>{P.disconnect(),f.forceContextLoss()},{once:!0});const g=te(t,o,F,a);return z(),t.addEventListener("pointerdown",g.down,{signal:r}),t.addEventListener("pointermove",g.move,{signal:r}),t.addEventListener("pointerup",g.release,{signal:r}),t.addEventListener("lostpointercapture",g.release,{signal:r}),t.addEventListener("dblclick",g.reset,{signal:r}),g}export{ie as mountCover};
