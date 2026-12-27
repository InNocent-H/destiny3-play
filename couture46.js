window.Couture46=(()=>{const R=new Set(["PannierL","PannierR","Train","Gore0","Gore1"]);async function A(s){const g=new Image;g.src="data:image/png;base64,"+window.Court46,delete window.Court46,await g.decode();const y=new s.Texture(g);return y.wrapS=y.wrapT=s.RepeatWrapping,y.flipY=!1,y.anisotropy=4,y.needsUpdate=!0,y}function U(s,g,y,P,c,x){const q={value:new s.Vector4(0,0,0,0)},B={value:new s.Vector4(0,0,0,0)},C=`
      float y46=smoothstep(.04,7.84,position.y);
      float body46=4.*y46*(1.-y46);
      float a46=atan(position.x,position.z+.01);
      float phase46=wave46.x*2.19+3.18*y46;
      float shear46=wave46.y*body46*(.052+.057*y46);
      float turn46=air46.z*.032+air46.y*.015;
      float flow46=(.023*sin(phase46+3.*a46)+.011*cos(phase46*.81-11.*a46)
        +shear46+.17*wave46.z*sin(phase46*1.96+6.*y46)
        +wave46.w*(.153+.054*sin(phase46+.84*a46)))*body46;
      vec2 radial46=normalize(position.xz+vec2(.001,.01));
      transformed.xz+=radial46*flow46;
      transformed.xz+=vec2(radial46.y,-radial46.x)*turn46*body46;
      transformed.y+=body46*(.047*sin(phase46+2.72*a46)
        +.126*wave46.y+.237*wave46.w+.061*wave46.z*cos(15.*y46));
    `;function l(t){t.uniforms.wave46=q,t.uniforms.air46=B,t.vertexShader=`uniform vec4 wave46,air46;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+C)}const m=g.clone(),n=new s.MeshDepthMaterial({depthPacking:s.RGBADepthPacking,side:s.DoubleSide});n.customProgramCacheKey=()=>"court46-shadow",n.onBeforeCompile=l,m.name="Concert · shot damask",m.customProgramCacheKey=()=>g.customProgramCacheKey()+"|court46",m.onBeforeCompile=(t,D)=>{g.onBeforeCompile(t,D),l(t),t.uniforms.brocade46={value:x},t.vertexShader=`varying vec2 cut46;
`+t.vertexShader.replace("p17=position;","p17=position; cut46=uv;"),t.fragmentShader=`varying vec2 cut46; uniform sampler2D brocade46;
`+t.fragmentShader.replace("float damp38=spill38*light38;",`
          if(cut46.x>=.0 && family17==10.){
            float swatch=floor(.5*cut46.y+.004);
            float skirt=1.-step(.5,abs(swatch-1.));
            float flounce=1.-step(.5,abs(swatch-2.));
            float hinge=step(2.51,swatch);
            float lining=1.-step(.5,swatch);
            vec2 uv=vec2(cut46.x,cut46.y-2.*swatch);
            float v=uv.y;
            float u=uv.x;
            vec2 repeats=vec2(23.,5.27)*lining+vec2(9.,5.74)*skirt+vec2(4.5,1.81)*flounce;
            repeats+=hinge*vec2(1.0,swatch>3.5?2.22:3.19);
            vec2 yarn=uv*repeats;
            vec2 warp=vec2(yarn.x+.081*sin(yarn.y*1.66),yarn.y+.063*sin(3.11*yarn.x));
            vec2 figured=texture2D(brocade46,warp).rg;
            float height=mix(.153,.367,flounce)+.064*hinge;
            vec2 trim=vec2(yarn.x*(mix(1.16,1.88,flounce)+.84*hinge),1.-(1.-v)/height);
            float fret=texture2D(brocade46,trim).b*smoothstep(.0,.026,trim.y);
            vec2 scale=vec2(yarn.y*2.,(skirt*u+lining*min(u,1.-u))*mix(19.7,41.,lining));
            float braid=texture2D(brocade46,scale).b*(1.-smoothstep(.93,1.,scale.y))*(1.-flounce-hinge);
            float frame=clamp(fret+braid,0.,1.);
            float dark=clamp(1.-smoothstep(.856,.974,1.-v)+.11,0.,1.);
            float gold=clamp((.84-.18*hinge)*frame+(.157+.111*lining+.049*flounce+.066*hinge)*figured.g,0.,.891);
            float fine=(1.-smoothstep(.027,.24,length(fwidth(warp))));
            float sheen=pow(max(.0,rim17),2.234);
            float body=figured.x;
            vec3 dye=tint17.rgb*(.573+.486*body+.086*fine38.b+.132*chamber);
            dye*=.891+.166*patina.r+.126*dark;
            dye+=vec3(.217,.031,.036)*sheen*(.51+.67*body);
            dye*=1.-.318*smoothstep(.823,.889,v);
            vec3 foil=mix(vec3(.232,.077,.023),vec3(.776,.444,.162),.413*chamber+.421*metal17.b+.1*sheen);
            glaze38=mix(dye,foil,gold);
            varnish38=mix(.137,.63,gold);
            smooth38=mix(.056,.718,gold);
            gloss17=(.581+.14*lining-.152*body-.151*gold)-tint17.a;
            relief38+=.0038*(body-.47)+.0098*gold+.001*frame+.001*(fine38.r-.58);
            float wisp=sin(yarn.y*804.+.31*sin(yarn.x*19.6));
            relief38+=fine*.00021*wisp;
          }
          float damp38=spill38*light38;
        `)};for(const t of[P,...c])t.material=m,t.customDepthMaterial=n;let u=-1,w=0,M=0,e=0,o=0,r=0,v=0;function S(t,D,k,i,f){const a=t.time;(u<0||a<u||a-u>.59)&&(w=t.open?1:0,M=e=o=r=v=0),u=a;const h=t.open?1:0,d=Math.max(1,Math.ceil(D*120)),p=D/d;for(let b=0;b<d;b++)M+=((h-w)*156-18.74*M)*p,w+=M*p,e+=(w-e)*(1-Math.exp(-8.71*p)),o+=(i-o)*(1-Math.exp(-7.13*p)),v+=(k-v)*(1-Math.exp(-4.32*p)),r+=(f-r)*(1-Math.exp(-4.74*p));const E=Math.sin(a*.43);y.rotation.y=.017*E+.025*v,q.value.set(a,o,Math.min(.99,Math.abs(e-w)*3+t.recoil*.42),e),B.value.set(r,o,v,0);for(let b=0;b<2;b++){const V=b*2-1,z=c[b];z.rotation.y=V*(.013*Math.sin(a*1.54+b)+.043*o+.202*w+.29*r),z.position.y=.043*Math.sin(a*2+b)+.071*o}}return{update:S,silk:m}}function Y(s,g,y,P,c){const x=y(g),q=P("Bellows",x),B=[-1,1].map(i=>{const f=P("Couronne46",x);return i<0&&(f.rotation.z=Math.PI),f}),C=P("Bouche46",x),l=P("Turbine46",C,0,0,1.846),m=P("Spiracle46",C),n={value:0},u=m.material,w=u.clone();w.customProgramCacheKey=()=>u.customProgramCacheKey()+"|pedal46",w.onBeforeCompile=(i,f)=>{u.onBeforeCompile(i,f),i.uniforms.charge46=n,i.fragmentShader=`uniform float charge46;
`+i.fragmentShader.replace("totalEmissiveRadiance=fill17.rgb+light17;","totalEmissiveRadiance=fill17.rgb*charge46+light17;")},m.material=w,m.castShadow=!1;let M=0,e=0,o=0,r=.93,v=-1;const{smoothstep:S,damp:t,lerp:D}=s.MathUtils;function k(i,f,a){const h=f.time,d=i.attack,p=i.hp<=0,E=v<0||h<v||a>.59;v=h;const b=!p&&!f.dance&&d>0,V=b?S(1.74-d,0,.801):0,z=p?0:S(.19-d,0,.234)*(1-S(-d,.083,.651)),j=.942+.069*Math.sin(h*2.6+.138*c),K=p?.335:j+.186*V-.293*z;E&&(M=0,e=p?1:0,o=0,r=K,l.rotation.z=0,n.value=0),e=t(e,p?1:0,6.79,a),o=t(o,p?.19:.05+.29*V+.18*z,8.47,a),r=t(r,K,p?11.38:z>0?24.71:9.8,a),x.position.copy(i.obj.position),x.rotation.set(o,.054*c*Math.sin(h*.51),e*c*.57),x.visible=i.obj.visible,q.scale.y=r;for(let I=0;I<B.length;I++){const Q=B[I];Q.position.y=(I*2-1)*(r*1.624+.01)}const G=p?0:.583+.71*S(j,.88,1.04)+V*(6.18+9.17*S(.81-d,.04,.753));M=t(M,G,p?3.921:b?6.54:2.47,a),l.rotation.z+=M*a*c,C.rotation.y=-.076*c*V,C.rotation.z=.14*e*c,C.position.z=.147*V-.109*z-.37*e,n.value=t(n.value,b?.307+V*(1.13+.43*Math.sin(h*16)+z):0,b?13:24,a),m.visible=n.value>.024}return{pulse:k,body:q,joint:x,fan:l,caps:B,fire:m}}function Z(s,g,y,P){const c=y.bones,x=c.map(l=>new s.Vector3().setFromMatrixPosition(l.matrixWorld)),q=c.map(l=>c.indexOf(l.parent)),B=c.map(l=>l.name),C=Array.from({length:5},(l,m)=>Array.from({length:3},(n,u)=>B.indexOf("Touche"+m+u)));if(c.length!==16||C.flat().includes(-1))throw Error("舞女手部骨架不完整");return(l,m)=>{const n=new s.SkinnedMesh(g,P);n.name="Doigtier · "+m;const u=B.map(e=>{const o=new s.Bone;return o.name=e,o});for(const[e,o]of u.entries()){o.position.copy(x[e]);const r=q[e];r<0?n.add(o):(u[r].add(o),o.position.sub(x[r]))}n.updateMatrixWorld(!0),n.bind(new s.Skeleton(u),new s.Matrix4),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,l.add(n);const w=C.map(e=>e.map(o=>u[o]));function M(e,o,r,v=0,S=0){const t=r*2.817+m*.658;for(let k=0;k<4;k++){const i=w[k],f=t-.449*k,a=e*(1.236-.118*k)+.061*Math.sin(f),h=k===3?.036:k===2?.56:.812,d=s.MathUtils.clamp(a+(h-a)*v+S*.13,0,.912),p=(k-1.5)*(o*.742+.027-.031*d);i[0].rotation.set(-.887*d+.039*Math.sin(f),.049*(k-1.5),p+.021*Math.cos(f+2.54),"ZXY"),i[1].rotation.set(-.092-1.177*d+.039*Math.sin(f-.379),0,-.063*p),i[2].rotation.set(-.068-.703*d+.034*Math.sin(f-.813),0,0)}const D=w[4];D[0].rotation.set(-.174-.427*e,.16-.641*e,-.144*v-.286*e+.067*Math.cos(t*.427),"ZYX"),D[1].rotation.set(-.043-.325*e,-.182*e,-.16*e),D[2].rotation.set(-.186-.559*e,.127*e,-.23*e)}return{digits:w,glove:n,pose:M}}}function _(s,g,y){const P=new s.Quaternion().setFromEuler(new s.Euler(-1.477,.056*y,.074*y,"ZXY")),c=g.digits.flat(),x=c.map(i=>i.quaternion.clone()),q=g.ring,B=q.geometry.attributes.position,C=new s.Vector3,l=C.clone(),m=P.clone(),{clamp:n,smootherstep:u,lerp:w}=s.MathUtils;let M=0;for(let i=0;i<B.count;i++)C.fromBufferAttribute(B,i).multiply(q.scale).multiply(g.palm.scale).applyQuaternion(P),M=Math.min(M,C.y);const e=new s.Vector3(y*10.6,.013-M,-14.38);let o=0,r=0,v=-100,S=null,t=!1;function D(){o=r=0,v=-100,t=!1,S=null}function k(i,f){const a=i.obj;if(S!==null&&f<S&&D(),S===null){l.copy(a.position),m.copy(a.quaternion);for(let j=0;j<c.length;j++)x[j].copy(c[j].quaternion);const z=Math.hypot(l.x-e.x,l.z-e.z);r=n(.147+.089*Math.sqrt(Math.max(0,l.y-e.y))+.0124*z,.448,.925),v=f}S=f,o=f-v;const h=n(o/r,0,1),d=Math.max(0,o-r),p=u(h,0,.991),E=u(h,.054,1),b=Math.min(1.417,.174*l.distanceTo(e));if(a.position.lerpVectors(l,e,p),a.position.y=w(l.y,e.y,h*h)+b*3.1*h*(1-h),a.quaternion.slerpQuaternions(m,P,E),d<.357&&h>=1){const z=.148*Math.sin(Math.PI*n(d/.194,0,1))+.023*Math.sin(Math.PI*n((d-.194)/.163,0,1));a.position.y+=z,a.rotateZ(-y*z*.6)}const V=.18+.291*E+.114*Math.sin(Math.PI*n(d/.437,0,1));if(g.pose(V,.067,v+r*h+Math.min(.437,d)),o<.163){const z=1-u(o,0,.163);for(let j=0;j<c.length;j++)c[j].quaternion.slerp(x[j],z)}return!t&&h>=1?(t=!0,e):null}return{play:k,reset:D,seat:e,get time(){return o},get span(){return r}}}return{load:A,mount:U,panels:R,chest:Y,rig:Z,breakaway:_}})();
