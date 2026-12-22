import{S as H,O as Q,W as J,M as R,V as z,a as O,G as X,B as Z,b as U,c as ee,D as V,d as te,Q as ne,E as oe,T as re,e as ae,f as se,g as ie,R as ce}from"./meshopt_decoder.module-DijIUtKB.js";import{c as le}from"./A20Studio-D1PV5C9L.js";import{readModel as de,modelFiles as ue}from"./model-assets-ClEEcVol.js";const pe=[-127.37,65.56,69],fe=[181.95,51.57,55],W=[-159.22,35.29,46];function me(e,r){e.onBeforeCompile=s=>{s.uniforms.travel=r,s.vertexShader=`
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
      `).replace("#include <begin_vertex>","vec3 transformed = beltPosition;")}}function ve(e){return e===7||e===11?[1462271,.31,.08]:e===342||e===343?[7631732,.64,.08]:e===184?[8881799,.45,.36]:[186,189,250].includes(e)?[1052949,.18,.35]:[235,236].includes(e)?[3487032,.36,.21]:[255,258].includes(e)?[6863615,.32,.1]:[384,385,386].includes(e)?[2566187,.48,.24]:[1645085,.45,.12]}async function ge(e){const[r]=await Promise.all([de(ue.drive,{signal:e}),O.ready]),s=new DataView(r).getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,s)));let M=4+s;function a(o,p,f,P){const n=new Uint8Array(o*p);return O.decodeGltfBuffer(n,o,p,new Uint8Array(r,M,f),P),M+=f,n.buffer}const g=new X,i=[],h={value:0},l=new Map;for(const[o,p,f,P,n]of u){const t=a(p,12,P,"ATTRIBUTES"),y=new Int16Array(t),A=new Int8Array(t),x=new Uint8Array(t),C=new Float32Array(p*3),d=new Int8Array(p*3),m=new Uint8Array(p*3),c=o>=3&&o<=12?W:[338,339].includes(o)?pe:[340,341].includes(o)?fe:null;for(let v=0;v<p;v++)for(let $=0;$<3;$++)C[v*3+$]=y[v*6+$]/64-(c&&$<2?c[$]:0),d[v*3+$]=A[v*12+6+$],m[v*3+$]=x[v*12+9];const w=new Z;w.setAttribute("position",new U(C,3)),w.setAttribute("normal",new U(d,3,!0)),w.setAttribute("color",new U(m,3,!0)),w.setIndex(new U(new Uint32Array(a(f,4,n,"TRIANGLES")),1));const[T,I,k]=ve(o),D=o===342||o===343,L=T+(c===W?"-roller":"");if(!l.has(L)){const v=new ee({color:T,roughness:I,metalness:k,vertexColors:!0,side:V});D&&me(v,h),v.userData={belt:D,roller:c===W,shell:o===184},l.set(L,v)}const S=new te(w,l.get(L));c&&(S.position.set(c[0],c[1],0),i.push([S,c[2]])),g.add(S)}return g.position.set(-15,-115,0),{root:g,materials:l,drive(o){h.value=o-24*Math.round(o/24);for(const[p,f]of i)p.rotation.z=-o/f},dispose(){g.children.forEach(o=>o.geometry.dispose()),l.forEach(o=>o.dispose())}}}const _={angle:[-37.03,43.6,700.55,-.01047,.04258,3625e-7,-.00654],front:[-90,0,628.07,-65e-5,-53e-5],rear:[90,.34,631.3,16e-5,-27e-5],side:[0,.056,629,-.00549,0],top:[-90,64.53,789.53,0,-.005],bottom:[90,-89.765,789.12,0,-.00422]};function G(e,r){const[s,u,M,a,g,i=0,h=0]=_[e],l=new ne().setFromEuler(new oe(-u*Math.PI/180,s*Math.PI/180,h,"YXZ")),o=r*6e3/4088,p={angle:1,front:o*.91,rear:o*.91,side:1.18,top:o,bottom:o*.94}[e];return{rotation:l,span:M/p,x:a*p,y:g*p,depth:i}}function he(e,r,s){const u=(g,i)=>R.lerp(g,i,s),M=e.rotation.angleTo(r.rotation),a=Math.max(0,620-(e.span+r.span)/2)+76*R.smoothstep(M,1.2,2.6);return{rotation:e.rotation.clone().slerp(r.rotation,s),span:u(e.span,r.span)+a*Math.sin(Math.PI*s),x:u(e.x,r.x),y:u(e.y,r.y),depth:u(e.depth,r.depth)}}function N(e,{rotation:r,span:s,x:u,y:M,depth:a},g){e.quaternion.copy(r),e.position.set(0,0,1e3).applyQuaternion(r);const i=1-1e3*a;e.projectionMatrix.set(2/s,0,-2*u*a,2*u*i,0,2*g/s,-2*M*g*a,2*M*g*i,0,0,-.0015,-1.5,0,0,-a,i),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}const xe={angle:[[24.3,52.9,158.3],[1,.05,.02]],top:[[18.7,55.8,154.7],[1.02,.084,0]],side:[[15.8,51.2,159.4],[1,0,.08]]};function we(e,r,s,u){const M=new re,a=new Q,g=new ae({side:V,colorWrite:!1}),i=new z,h=new z,l={finAngle:{value:0},badgeCentre:{value:i},badgeLine:{value:h}},o=Object.keys(_).map((n,t)=>{const[,,y,A,x,C=0]=_[n],{rotation:d}=G(n,1),m=n==="angle"?1:6e3/4088;N(a,{rotation:d,span:y,x:A,y:x,depth:C},m);const c=n==="angle"?1280:1024,w=Math.round(c/m),T=new se(c,w,{format:ce,depthTexture:new ie(c,w)});r.overrideMaterial=g,e.setRenderTarget(T),e.render(r,a);const I=(n==="angle"||n==="top")&&window.innerWidth>960?2400:1200,k=M.load("./a10/"+n+"-view-"+I+".webp",u),D=new z(0,0,1).applyQuaternion(d),L={value:0};l["photo"+t]={value:k},l["depthMap"+t]={value:T.depthTexture},l["shotMatrix"+t]={value:a.projectionMatrix.clone().multiply(a.matrixWorldInverse)},l["eye"+t]={value:D},l["weight"+t]=L;const S=xe[n]?.map(v=>new z(...v));return S&&(l["centre"+t]={value:S[0]},l["line"+t]={value:S[1]}),{target:T,texture:k,axis:D,weight:L,badge:S}});e.setRenderTarget(null),r.overrideMaterial=null,g.dispose();const p=o.map(({badge:n},t)=>`
    uniform sampler2D photo${t}, depthMap${t};
    uniform mat4 shotMatrix${t};
    uniform vec3 eye${t};
    uniform float weight${t};
    ${n?`uniform vec3 centre${t}, line${t};`:""}
  `).join(""),f=o.map(({badge:n},t)=>`
    if (weight${t} > .002) {
      total += projectFinish(photo${t},depthMap${t},shotMatrix${t},eye${t},surface,weight${t},
        ${n?`alignPrint(centre${t},line${t})`:"vec3(0.)"});
    }
  `).join("");for(const n of s.values()){const t=n.onBeforeCompile,y=n.customProgramCacheKey(),{belt:A,roller:x,shell:C}=n.userData;n.customProgramCacheKey=()=>y+"-a10-"+A+"-"+x+"-"+C,n.onBeforeCompile=function(d,m){t.call(this,d,m),Object.assign(d.uniforms,l),d.vertexShader=`
        uniform float finAngle;
        varying vec3 productPoint;
      `+d.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        productPoint = (modelMatrix * vec4(${A?"position":"transformed"},1.)).xyz;
        ${x?`
          vec2 pivot = modelMatrix[3].xy;
          float c = cos(finAngle), s = sin(finAngle);
          productPoint.xy = pivot+mat2(c,-s,s,c)*(productPoint.xy-pivot);
        `:""}
      `),d.fragmentShader=p+`
        varying vec3 productPoint;
        uniform vec3 badgeCentre, badgeLine;
        vec3 alignPrint(vec3 centre, vec3 line) {
          ${C?`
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
          ${x?"confidence *= smoothstep(.04,.24,ink.b-ink.r);":""}
          return vec4(ink.rgb,1.)*(ink.a*weight*confidence);
        }
      `+d.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        // Limit studio reflections in recessed areas absent from the photos.
        reflectedLight.indirectSpecular *= vColor.r*vColor.r;
      `).replace("#include <colorspace_fragment>",`
        #include <colorspace_fragment>
        vec3 surface = inverseTransformDirection(normal,viewMatrix);
        vec4 total = vec4(0.);
        ${f}
        gl_FragColor.rgb = mix(gl_FragColor.rgb,total.rgb/max(.0001,total.a),smoothstep(.01,.35,total.a));
      `)}}const P=new z;return{update(n,t){const y=Math.PI/9,A=-t/W[2];l.finAngle.value=A-y*Math.round(A/y),P.set(0,0,1).applyQuaternion(n);let x=0;for(const{axis:m,texture:c,weight:w}of o)w.value=c.image?Math.exp(6*(m.dot(P)-1)):0,x=Math.max(x,w.value);const C=R.smoothstep(x,.82,.995);i.set(0,0,0),h.set(0,0,0);let d=0;for(const{weight:m,badge:c}of o)m.value!==x&&(m.value*=1-C),c&&(i.addScaledVector(c[0],m.value),h.addScaledVector(c[1],m.value),d+=m.value);d?(i.divideScalar(d),h.divideScalar(d)):h.x=1},dispose(){for(const{target:n,texture:t}of o)n.dispose(),t.dispose()}}}async function Pe(e,r){const s=await ge(r);if(r.aborted)return s.dispose();const u=new H,M=new Q,a=document.createElement("canvas");a.setAttribute("aria-hidden","true");const g=e.closest("dialog"),i=window.matchMedia("(prefers-reduced-motion: reduce)");let h,l,o=0,p=0,f,P,n,t,y,A,x,C,d=0,m=!1,c=!1,w=e.querySelector(".isCurrent").dataset.view;const T=new ResizeObserver($);let I;function k(){cancelAnimationFrame(o),T.disconnect(),s.dispose(),I?.dispose(),l?.dispose(),h?.dispose(),a.remove(),e.classList.remove("hasDrive","isDriving"),e.style.removeProperty("--drive-x"),e.style.removeProperty("--drive-y")}const D=new AbortController;function L(){D.abort(),k()}r.addEventListener("abort",L,{once:!0});function S(){!o&&!D.signal.aborted&&(o=requestAnimationFrame(K))}function v(){const b=e.getBoundingClientRect(),E=g.getBoundingClientRect(),B=E.bottom-b.top+d,j=Math.min(E.height*.67,f*1.16);m=B>0&&B<E.height+b.height,(B<=0||B>=j)&&(c=!1),t=w==="angle"&&!c&&!i.matches?R.smoothstep(B,j*.18,j):1,t>.998&&(t=1),(i.matches||n==null||!m)&&(n=t),S()}function $(){f=a.clientWidth,P=a.clientHeight-parseFloat(getComputedStyle(a).paddingTop),!(!f||!P)&&(h.setSize(f,P,!1),A=G(w,P/f),y||(x=A),v())}function q(b){D.signal.aborted||b===w||(w=b,c=!0,y=x,A=G(w,P/f),C=performance.now(),i.matches||e.classList.add("isDriving"),v())}function K(b){if(o=0,!f||!P)return;const E=Math.max(0,Math.min(48,b-p));if(p=b,n=R.damp(n,t,t===1?21:12,E/1e3),(Math.abs(n-t)<.002||i.matches)&&(n=t),y){const F=i.matches?1:R.smoothstep(b-C,0,920);x=he(y,A,F),F>=1&&(y=null)}const B=n-1;e.style.setProperty("--drive-x",B*f*.86+"px"),d=-B*f*.47,e.style.setProperty("--drive-y",d+"px");const j=!!y||n<1,Y=!j&&e.classList.contains("isDriving");if(e.classList.toggle("isDriving",j),m&&(j||Y)){N(M,x,f/P);const F=B*_.angle[2]*.86/Math.cos(_.angle[0]*Math.PI/180);I.update(x.rotation,F),s.drive(F),h.render(u,M)}(y||n!==t)&&S()}try{h=new J({canvas:a,alpha:!0,antialias:!0}),h.setPixelRatio(R.clamp(window.devicePixelRatio,1.5,2)),l=le(h,new z(.86,.85,.84)),u.environment=l.texture,u.environmentIntensity=.39,u.add(s.root),I=we(h,u,s.materials,S),e.appendChild(a),e.classList.add("hasDrive");const b={signal:D.signal};return g.addEventListener("scroll",v,{...b,passive:!0}),i.addEventListener("change",v,b),a.addEventListener("webglcontextlost",L,b),T.observe(e),$(),q}catch(b){throw L(),b}}export{Pe as mountDrive};
