import{V as p,S as x,d as m,s as g,t as u,u as h,v as S,x as y}from"./meshopt_decoder.module-DijIUtKB.js";function b(t,o=new p(.78,.79,1)){const r=new x,n=new m(new g(8,32,16),new u({side:h,uniforms:{tint:{value:o}},vertexShader:`
        varying vec3 direction;
        void main(){
          direction = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }`,fragmentShader:`
        uniform vec3 tint;
        varying vec3 direction;
        float panel(vec3 d, vec3 axis, vec2 size, float feather) {
          vec3 n = normalize(axis);
          vec3 right = normalize(cross(n, vec3(0.,1.,0.)));
          vec2 p = vec2(dot(d,right),dot(d,cross(right,n)));
          vec2 uv = abs(p) / (size * max(dot(d,n),.001));
          return 1. - smoothstep(1. - feather,1. + feather,max(uv.x,uv.y));
        }
        void main(){
          vec3 d = normalize(direction);
          float light = .013 + .06 * smoothstep(-.4,.8,d.y);
          light += 9.0 * panel(d,vec3(-.7,.8,-.03),vec2(.48,.23),.64);
          light += 4.6 * panel(d,vec3(.32,.72,-.62),vec2(.52,.42),.73);
          light += 5.2 * panel(d,vec3(-.55,.84,.46),vec2(.8,.42),.7);
          light += 8.0 * panel(d,vec3(.62,.61,-.66),vec2(1.2,.14),.65);
          light += 18. * panel(d,vec3(-.14,.23,1.),vec2(1.5,.13),.48);
          light += 2.4 * panel(d,vec3(-1.,.17,-.22),vec2(.24,.85),.75);
          gl_FragColor = vec4(tint*light,1.);
        }`}));r.add(n);const a=new S(t),f=a.fromScene(r,.018);return a.dispose(),n.geometry.dispose(),n.material.dispose(),f}const _=new Map([[0,[2697522,.45,0]],[1,[1118744,.31,.24]],[2,[16777215,.34,.05]],[3,[2307750,.29,.17]],[4,[16119551,.31,.19,.08]],[5,[6447724,.33,.12]],[6,[3427238,.52,0]],[7,[3427238,.52,0]],[8,[16777215,.46,.08]],[9,[2565937,.58,0]],[10,[2565937,.58,0]],[11,[16777215,.32,.14]],[12,[16777215,.32,.14]],[13,[16777215,.33,.12]],[14,[394761,.095,.32]],[15,[3158076,.22,.35]],[16,[6513776,.35,.12]],[17,[16777215,.37,.09,.11]],[18,[16777215,.2,0]],[19,[15066879,.32,.2]],[22,[2500139,.34,.12,.88]],[39,[16777215,.39,.16]]]);function l(t){t.fragmentShader=t.fragmentShader.replace("#include <aomap_fragment>",`
    #include <aomap_fragment>
    #ifdef USE_COLOR_ALPHA
      reflectedLight.indirectSpecular *= vColor.r * vColor.r;
    #endif
    #ifdef A20_GLOSS
      reflectedLight.indirectSpecular *= A20_GLOSS;
    #endif
  `)}function w(t){l(t),t.vertexShader=`varying vec2 grip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 grip = vec2(position.x - position.z*.42, position.y);`),t.fragmentShader=`varying vec2 grip;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 axis = vec2(grip.x+grip.y, grip.x-grip.y) * .62;
    vec2 strand = sin(3.14159 * axis);
    float sheen = strand.x * strand.y;
    float visible = 1. - smoothstep(.35,1.1,max(fwidth(axis.x),fwidth(axis.y)));
    outgoingLight *= 1. + visible * .28 * sheen;
    #include <opaque_fragment>
  `)}function C({scene:t,parser:o},r){const n=new Set,a=[];t.traverse(e=>{e.isMesh&&n.add(e.material)});const f=Math.min(8,r.capabilities.getMaxAnisotropy());for(const e of n){const i=o.associations.get(e)?.materials;if(i==null)continue;const[s,c,d,v]=_.get(i)??(i===23?[16777215,.35,0]:[1315866,.42,.08]);e.color.setHex(s),(i===3||i===22)&&(e.userData.cmfPart=!0,a.push({mat:e,original:e.color.clone(),alternate:new y(i===3?1644831:1388137)})),e.roughness=c,e.metalness=d,[11,12,14].includes(i)&&(e.defines.A20_GLOSS=i===14?"0.16":"0.28"),e.normalMap&&e.normalScale.multiplyScalar(v),e.map&&(e.map.anisotropy=f),[4,11,12].includes(i)&&(e.vertexColors=!1),e.onBeforeCompile=i===22?w:l,i===18&&(e.emissive.setHex(53247),e.emissiveIntensity=.7)}return e=>{for(const{mat:i,original:s,alternate:c}of a)i.color.lerpColors(s,c,e)}}export{b as c,C as f};
