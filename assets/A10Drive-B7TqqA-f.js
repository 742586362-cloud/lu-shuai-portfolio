import{S as Y,O as V,W as J,g as E,V as R,M as Q,G as X,l as Z,m as W,n as ee,o as q,b as te,Q as ne,E as oe,T as re,p as ae,q as se,r as ie,s as ce}from"./meshopt_decoder.module-Blg33JcE.js";import{c as le}from"./A20Studio-BM7UzrIg.js";const ue=[-127.37,65.56,69],de=[181.95,51.57,55],G=[-159.22,35.29,46];function pe(e,r){e.onBeforeCompile=s=>{s.uniforms.travel=r,s.vertexShader=`
      uniform float travel;
      void moveBelt(inout vec3 point, inout vec3 surface) {
        vec2 front = vec2(-127.37,65.56), rear = vec2(181.95,51.57);
        bool top = point.y-front.y > -.0452*(point.x-front.x);
        vec2 tangent = top ? normalize(vec2(.99591,-.09033)) : vec2(-1.,0.);
        vec2 normal = vec2(-tangent.y,tangent.x);
        bool left = point.x < 27.;
        vec2 hub = left ? front : rear;
        float radius = left ? 69. : 55.;
        vec2 delta = point.xy-hub;
        float s = dot(delta,tangent);
        float side = (top == left) ? -1. : 1.;
        bool arc = s*side > 0.;
        float angle = arc ? atan(s,dot(delta,normal)) : 0.;
        s = (arc ? angle*radius : s) + travel;
        float bend = s*side > 0. ? s/radius : 0.;
        float height = arc ? length(delta) : dot(delta,normal);
        point.xy = hub + height*(normal*cos(bend)+tangent*sin(bend))
                      + tangent*(s-radius*bend);
        float c = cos(bend-angle), sn = sin(bend-angle);
        surface.xy = mat2(c,-sn,sn,c)*surface.xy;
      }
    `+s.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec3 beltPosition = position;
        moveBelt(beltPosition,objectNormal);
      `).replace("#include <begin_vertex>","vec3 transformed = beltPosition;")}}function fe(e){return e===7||e===11?[1462271,.31,.08]:e===342||e===343?[7631732,.64,.08]:e===184?[8881799,.45,.36]:[186,189,250].includes(e)?[1052949,.18,.35]:[235,236].includes(e)?[3487032,.36,.21]:[255,258].includes(e)?[6863615,.32,.1]:[384,385,386].includes(e)?[2566187,.48,.24]:[1645085,.45,.12]}async function me(e){const[r]=await Promise.all([fetch("./a10/drive.bin?v=drive1",{signal:e,cache:"force-cache"}),Q.ready]);if(!r.ok)throw Error("A10 model HTTP "+r.status);const s=await r.arrayBuffer(),d=new DataView(s).getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,d)));let a=4+d;function w(o,c,x,n){const t=new Uint8Array(o*c);return Q.decodeGltfBuffer(t,o,c,new Uint8Array(s,a,x),n),a+=x,t.buffer}const i=new X,m=[],v={value:0},l=new Map;for(const[o,c,x,n,t]of A){const g=w(c,12,n,"ATTRIBUTES"),P=new Int16Array(g),h=new Int8Array(g),$=new Uint8Array(g),u=new Float32Array(c*3),f=new Int8Array(c*3),y=new Uint8Array(c*3),p=o>=3&&o<=12?G:[338,339].includes(o)?ue:[340,341].includes(o)?de:null;for(let b=0;b<c;b++)for(let D=0;D<3;D++)u[b*3+D]=P[b*6+D]/64-(p&&D<2?p[D]:0),f[b*3+D]=h[b*12+6+D],y[b*3+D]=$[b*12+9];const C=new Z;C.setAttribute("position",new W(u,3)),C.setAttribute("normal",new W(f,3,!0)),C.setAttribute("color",new W(y,3,!0)),C.setIndex(new W(new Uint32Array(w(x,4,t,"TRIANGLES")),1));const[j,z,T]=fe(o),B=o===342||o===343,S=j+(p===G?"-roller":"");if(!l.has(S)){const b=new ee({color:j,roughness:z,metalness:T,vertexColors:!0,side:q});B&&pe(b,v),b.userData={belt:B,roller:p===G,shell:o===184},l.set(S,b)}const L=new te(C,l.get(S));p&&(L.position.set(p[0],p[1],0),m.push([L,p[2]])),i.add(L)}return i.position.set(-15,-115,0),{root:i,materials:l,drive(o){v.value=o-24*Math.round(o/24);for(const[c,x]of m)c.rotation.z=-o/x},dispose(){i.children.forEach(o=>o.geometry.dispose()),l.forEach(o=>o.dispose())}}}const U={angle:[-37.03,43.6,700.55,-.01047,.04258,3625e-7,-.00654],front:[-90,0,628.07,-65e-5,-53e-5],rear:[90,.34,631.3,16e-5,-27e-5],side:[0,.056,629,-.00549,0],top:[-90,64.53,789.53,0,-.005],bottom:[90,-89.765,789.12,0,-.00422]};function O(e,r){const[s,d,A,a,w,i=0,m=0]=U[e],v=new ne().setFromEuler(new oe(-d*Math.PI/180,s*Math.PI/180,m,"YXZ")),l=r*6e3/4088,o={angle:1,front:l*.91,rear:l*.91,side:1.18,top:l,bottom:l*.94}[e];return{rotation:v,span:A/o,x:a*o,y:w*o,depth:i}}function ve(e,r,s){const d=(w,i)=>E.lerp(w,i,s),A=e.rotation.angleTo(r.rotation),a=Math.max(0,620-(e.span+r.span)/2)+76*E.smoothstep(A,1.2,2.6);return{rotation:e.rotation.clone().slerp(r.rotation,s),span:d(e.span,r.span)+a*Math.sin(Math.PI*s),x:d(e.x,r.x),y:d(e.y,r.y),depth:d(e.depth,r.depth)}}function N(e,{rotation:r,span:s,x:d,y:A,depth:a},w){e.quaternion.copy(r),e.position.set(0,0,1e3).applyQuaternion(r);const i=1-1e3*a;e.projectionMatrix.set(2/s,0,-2*d*a,2*d*i,0,2*w/s,-2*A*w*a,2*A*w*i,0,0,-.0015,-1.5,0,0,-a,i),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const ge={angle:[[24.3,52.9,158.3],[1,.05,.02]],top:[[18.7,55.8,154.7],[1.02,.084,0]],side:[[15.8,51.2,159.4],[1,0,.08]]};function he(e,r,s,d){const A=new re,a=new V,w=new ae({side:q,colorWrite:!1}),i=new R,m=new R,v={finAngle:{value:0},badgeCentre:{value:i},badgeLine:{value:m}},l=Object.keys(U).map((n,t)=>{const[,,g,P,h,$=0]=U[n],{rotation:u}=O(n,1),f=n==="angle"?1:6e3/4088;N(a,{rotation:u,span:g,x:P,y:h,depth:$},f);const y=n==="angle"?1280:1024,p=Math.round(y/f),C=new se(y,p,{format:ce,depthTexture:new ie(y,p)});r.overrideMaterial=w,e.setRenderTarget(C),e.render(r,a);const j=(n==="angle"||n==="top")&&window.innerWidth>960?2400:1200,z=A.load("./a10/"+n+"-view-"+j+".webp",d),T=new R(0,0,1).applyQuaternion(u),B={value:0};v["photo"+t]={value:z},v["depthMap"+t]={value:C.depthTexture},v["shotMatrix"+t]={value:a.projectionMatrix.clone().multiply(a.matrixWorldInverse)},v["eye"+t]={value:T},v["weight"+t]=B;const S=ge[n]?.map(L=>new R(...L));return S&&(v["centre"+t]={value:S[0]},v["line"+t]={value:S[1]}),{target:C,texture:z,axis:T,weight:B,badge:S}});e.setRenderTarget(null),r.overrideMaterial=null,w.dispose();const o=l.map(({badge:n},t)=>`
    uniform sampler2D photo${t}, depthMap${t};
    uniform mat4 shotMatrix${t};
    uniform vec3 eye${t};
    uniform float weight${t};
    ${n?`uniform vec3 centre${t}, line${t};`:""}
  `).join(""),c=l.map(({badge:n},t)=>`
    if (weight${t} > .002) {
      total += projectFinish(photo${t},depthMap${t},shotMatrix${t},eye${t},surface,weight${t},
        ${n?`alignPrint(centre${t},line${t})`:"vec3(0.)"});
    }
  `).join("");for(const n of s.values()){const t=n.onBeforeCompile,g=n.customProgramCacheKey(),{belt:P,roller:h,shell:$}=n.userData;n.customProgramCacheKey=()=>g+"-a10-"+P+"-"+h+"-"+$,n.onBeforeCompile=function(u,f){t.call(this,u,f),Object.assign(u.uniforms,v),u.vertexShader=`
        uniform float finAngle;
        varying vec3 productPoint;
      `+u.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        productPoint = (modelMatrix * vec4(${P?"position":"transformed"},1.)).xyz;
        ${h?`
          vec2 pivot = modelMatrix[3].xy;
          float c = cos(finAngle), s = sin(finAngle);
          productPoint.xy = pivot+mat2(c,-s,s,c)*(productPoint.xy-pivot);
        `:""}
      `),u.fragmentShader=o+`
        varying vec3 productPoint;
        uniform vec3 badgeCentre, badgeLine;
        vec3 alignPrint(vec3 centre, vec3 line) {
          ${$?`
          vec3 p = productPoint-badgeCentre;
          float along = p.x/badgeLine.x;
          float mask = (1.-smoothstep(60.,80.,abs(along))) * (1.-smoothstep(10.,22.,abs(p.y)))
                     * smoothstep(125.,146.,productPoint.z);
          return mask*(centre-badgeCentre + along*(line-badgeLine));`:"return vec3(0.);"}
        }
        vec4 projectFinish(sampler2D photo, sampler2D depths, mat4 film, vec3 eye, vec3 surface, float weight, vec3 shift) {
          vec4 clip = film*vec4(productPoint,1.);
          vec3 uvz = .5+.5*clip.xyz/clip.w;
          vec4 samplePoint = clip+film*vec4(shift,0.);
          vec4 ink = texture2D(photo,.5+.5*samplePoint.xy/samplePoint.w,-.55);
          float behind = (uvz.z-texture2D(depths,uvz.xy).r)*clip.w;
          float visible = (1.-smoothstep(.001,.004,behind))*smoothstep(.02,.32,dot(eye,surface));
          float confidence = mix(visible,1.,smoothstep(.94,1.,weight));
          ${h?"confidence *= smoothstep(.04,.24,ink.b-ink.r);":""}
          return vec4(ink.rgb,1.)*(ink.a*weight*confidence);
        }
      `+u.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        // Limit studio reflections in recessed areas absent from the photos.
        reflectedLight.indirectSpecular *= vColor.r*vColor.r;
      `).replace("#include <colorspace_fragment>",`
        #include <colorspace_fragment>
        vec3 surface = inverseTransformDirection(normal,viewMatrix);
        vec4 total = vec4(0.);
        ${c}
        gl_FragColor.rgb = mix(gl_FragColor.rgb,total.rgb/max(.0001,total.a),smoothstep(.01,.35,total.a));
      `)}}const x=new R;return{update(n,t){const g=Math.PI/9,P=-t/G[2];v.finAngle.value=P-g*Math.round(P/g),x.set(0,0,1).applyQuaternion(n);let h=0;for(const{axis:f,texture:y,weight:p}of l)p.value=y.image?Math.exp(6*(f.dot(x)-1)):0,h=Math.max(h,p.value);const $=E.smoothstep(h,.82,.995);i.set(0,0,0),m.set(0,0,0);let u=0;for(const{weight:f,badge:y}of l)f.value!==h&&(f.value*=1-$),y&&(i.addScaledVector(y[0],f.value),m.addScaledVector(y[1],f.value),u+=f.value);u?(i.divideScalar(u),m.divideScalar(u)):m.x=1},dispose(){for(const{target:n,texture:t}of l)n.dispose(),t.dispose()}}}async function ye(e,r){const s=await me(r);if(r.aborted)return s.dispose();const d=new Y,A=new V,a=document.createElement("canvas");a.setAttribute("aria-hidden","true");const w=e.closest("dialog"),i=window.matchMedia("(prefers-reduced-motion: reduce)");let m,v,l=0,o=0,c,x,n,t,g,P,h,$,u=0,f=!1,y=!1,p=e.querySelector(".isCurrent").dataset.view;const C=new ResizeObserver(b);let j;function z(){cancelAnimationFrame(l),C.disconnect(),s.dispose(),j?.dispose(),v?.dispose(),m?.dispose(),a.remove(),e.classList.remove("hasDrive","isDriving"),e.style.removeProperty("--drive-x"),e.style.removeProperty("--drive-y")}const T=new AbortController;function B(){T.abort(),z()}r.addEventListener("abort",B,{once:!0});function S(){!l&&!T.signal.aborted&&(l=requestAnimationFrame(H))}function L(){const M=e.getBoundingClientRect(),F=w.getBoundingClientRect(),I=F.bottom-M.top+u,k=Math.min(F.height*.67,c*1.16);f=I>0&&I<F.height+M.height,(I<=0||I>=k)&&(y=!1),t=p==="angle"&&!y&&!i.matches?E.smoothstep(I,k*.18,k):1,t>.998&&(t=1),(i.matches||n==null||!f)&&(n=t),S()}function b(){c=a.clientWidth,x=a.clientHeight-parseFloat(getComputedStyle(a).paddingTop),!(!c||!x)&&(m.setSize(c,x,!1),P=O(p,x/c),g||(h=P),L())}function D(M){T.signal.aborted||M===p||(p=M,y=!0,g=h,P=O(p,x/c),$=performance.now(),i.matches||e.classList.add("isDriving"),L())}function H(M){if(l=0,!c||!x)return;const F=Math.max(0,Math.min(48,M-o));if(o=M,n=E.damp(n,t,t===1?21:12,F/1e3),(Math.abs(n-t)<.002||i.matches)&&(n=t),g){const _=i.matches?1:E.smoothstep(M-$,0,920);h=ve(g,P,_),_>=1&&(g=null)}const I=n-1;e.style.setProperty("--drive-x",I*c*.86+"px"),u=-I*c*.47,e.style.setProperty("--drive-y",u+"px");const k=!!g||n<1,K=!k&&e.classList.contains("isDriving");if(e.classList.toggle("isDriving",k),f&&(k||K)){N(A,h,c/x);const _=I*U.angle[2]*.86/Math.cos(U.angle[0]*Math.PI/180);j.update(h.rotation,_),s.drive(_),m.render(d,A)}(g||n!==t)&&S()}try{m=new J({canvas:a,alpha:!0,antialias:!0}),m.setPixelRatio(E.clamp(window.devicePixelRatio,1.5,2)),v=le(m,new R(.86,.85,.84)),d.environment=v.texture,d.environmentIntensity=.39,d.add(s.root),j=he(m,d,s.materials,S),e.appendChild(a),e.classList.add("hasDrive");const M={signal:T.signal};return w.addEventListener("scroll",L,{...M,passive:!0}),i.addEventListener("change",L,M),a.addEventListener("webglcontextlost",B,M),C.observe(e),b(),D}catch(M){throw B(),M}}export{ye as mountDrive};
