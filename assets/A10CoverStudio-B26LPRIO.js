import{b as D,T as C,W as H,A,S as z,G as R,O as E,q as N,f as q,n as G,k as U,o as T,l as W,r as B,s as O,t as X,u as Y,v as j,M as _}from"./meshopt_decoder.module-trQ3pQXI.js";import{G as K}from"./GLTFLoader-CF5Ro-Qp.js";import{readModel as V,modelFiles as k}from"./model-assets-lX6S_Q8O.js";function J(t){const s=new z,r=new q(new G(10,32,16),new U({side:T,vertexShader:`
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
      }`}));s.add(r);const a=new W(t),i=a.fromScene(s,0);return a.dispose(),r.geometry.dispose(),r.material.dispose(),i}const Q={a10:{color:7631991,metalness:.6,roughness:.368},d1:{color:16448255,metalness:.42,roughness:.125,clearcoat:1,clearcoatRoughness:.075},plus:{color:6187384,metalness:.42,roughness:.16,clearcoat:1,clearcoatRoughness:.065},pro:{color:10790052,metalness:.88,roughness:.21,clearcoat:1,clearcoatRoughness:.06}};function Z(){const t=new Uint8Array(262144);let s=773;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<t.length;i+=4)t[i]=r()*256,t[i+1]=r()*256,t[i+2]=r()*256,t[i+3]=r()>.976?255:0;const a=new B(t,256,256);return a.wrapS=a.wrapT=O,a.generateMipmaps=!0,a.minFilter=X,a.magFilter=Y,a.anisotropy=4,a.needsUpdate=!0,a}function $(t,s,r,a){const i=new j(Q[t]);return i.defines["FINISH_"+t.toUpperCase()]=1,i.onBeforeCompile=l=>{l.uniforms.badge={value:s},l.uniforms.brand={value:r},l.uniforms.micro={value:a},l.vertexShader=`varying vec3 part;
varying vec3 face;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
part = position/128.; face = normal;`),l.fragmentShader=`
      varying vec3 part;
      varying vec3 face;
      uniform sampler2D badge;
      uniform sampler2D brand;
      uniform sampler2D micro;
      uniform mat3 normalMatrix;
    `+l.fragmentShader.replace("#include <color_fragment>",`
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
    `)},i}function ee(t,s,r,a){const i=Math.PI/2;let l=0,h=0,o=null;const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function v(){if(o?.onShell)return;const e=t.clientWidth,n=t.clientHeight;(u.canvas.width!==e||u.canvas.height!==n)&&(u.canvas.width=e,u.canvas.height=n),u.globalCompositeOperation="copy",u.drawImage(t,0,0,e,n)}function w(e){const n=t.getBoundingClientRect(),f=(e.clientX-n.left)*u.canvas.width/n.width,b=(e.clientY-n.top)*u.canvas.height/n.height;return u.getImageData(Math.floor(f),Math.floor(b),1,1).data[3]>64}function M(e){t.style.cursor=w(e)?"grab":"default"}function m(e,n){l=_.clamp(l+n,-i,i),h=_.clamp(h+e,-i,i),s.rotation.set(l,h,0),r()}function y(e){!e.isPrimary||e.button!==0||(t.setPointerCapture(e.pointerId),o={id:e.pointerId,x:e.clientX,y:e.clientY,onShell:w(e)},t.style.cursor=o.onShell?"grabbing":"default")}function I(e){if(!o)return M(e);if(o.id!==e.pointerId)return;if(!o.onShell){Math.hypot(e.clientX-o.x,e.clientY-o.y)>6&&(o.moved=!0);return}const n=Math.PI/(.85*Math.min(t.clientWidth,t.clientHeight));m((e.clientX-o.x)*n,(e.clientY-o.y)*n),o.x=e.clientX,o.y=e.clientY}function L(e){if(e.pointerId!==o?.id)return;const{onShell:n,moved:f}=o;o=null,t.style.cursor="default",n?r():e.type==="pointerup"&&!f&&!w(e)&&a()}const p=()=>m(-h,-l);function x(e){const n=Math.PI/18;e==="Home"&&p(),e==="ArrowLeft"&&m(-n,0),e==="ArrowRight"&&m(n,0),e==="ArrowUp"&&m(0,-n),e==="ArrowDown"&&m(0,n)}return{reset:p,key:x,down:y,move:I,release:L,updateMask:v}}async function ne(t,s,r,a){const i=new K().setMeshoptDecoder(D),l=new C,h=[];function o(c){return r.aborted?c.dispose():h.push(c),c}const u=async c=>{const d=o(await l.loadAsync("./a10/cover-"+c+".png"));return d.colorSpace=N,d.anisotropy=4,d};let v=0;r.addEventListener("abort",()=>{cancelAnimationFrame(v),h.forEach(c=>c.dispose())},{once:!0});const w=s==="pro"?k.coverPro:k.cover,M=V(w,{signal:r}).then(c=>i.parseAsync(c,"./a10/")).then(({scene:c})=>{const d=c.children[0];return d.material.dispose(),o(d.geometry),d}),m={a10:"mova",d1:"nexlawn",plus:"arc"}[s],[y,I,L]=await Promise.all([M,u(s),m?u(m):null]);if(r.aborted)return;const p=o(new H({canvas:t,alpha:!0,antialias:!0}));p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.toneMapping=A,p.toneMappingExposure=.5;const x=new z;x.environment=o(J(p)).texture,x.environmentIntensity={a10:.35,d1:.355,plus:.39,pro:.345}[s];const e=new R;y.rotation.set(Math.PI/2,Math.PI/2,0);const n=s==="d1"?null:o(Z());y.material=o($(s,I,L,n)),e.add(y),x.add(e);const f=new E(-1,1,1,-1,1,2200);f.position.z=1e3;function b(){v||(v=requestAnimationFrame(()=>{v=0,p.render(x,f),g.updateMask()}))}function F(){const c=t.clientWidth,d=t.clientHeight;if(!c||!d)return;p.setSize(c,d,!1);const S=220/Math.min(c,d);f.left=-c*S,f.right=c*S,f.top=d*S,f.bottom=-d*S,f.updateProjectionMatrix(),b()}const P=new ResizeObserver(F);P.observe(t),r.addEventListener("abort",()=>{P.disconnect(),p.forceContextLoss()},{once:!0});const g=ee(t,e,b,a);return F(),t.addEventListener("pointerdown",g.down,{signal:r}),t.addEventListener("pointermove",g.move,{signal:r}),t.addEventListener("pointerup",g.release,{signal:r}),t.addEventListener("lostpointercapture",g.release,{signal:r}),t.addEventListener("dblclick",g.reset,{signal:r}),g}export{ne as mountCover};
