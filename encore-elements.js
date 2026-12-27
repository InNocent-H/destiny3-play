"use strict";window.EncoreElements=function({T:s,scene:I,stage:ie,camera:L,at:se,art:V,perks:H,s:M,boss:G,sound:O}){const E=(a=0,t=0,e=0)=>new s.Vector3(a,t,e),{clamp:J}=s.MathUtils,K=[],N=[],F=[],w=Math.PI*2,_=new s.PlaneGeometry(2,2),A={transparent:!0,depthWrite:!1,toneMapped:!1},z={...A,blending:s.AdditiveBlending,side:s.DoubleSide,forceSinglePass:!0};let R=17862;const v=()=>(R=Math.imul(R,1664525)+1013904223>>>0,R/4294967296),x=(a,t,e,o=4)=>{const l=new s.Mesh(t,e);return l.renderOrder=o,l.frustumCulled=!1,a.add(l),l},C=`varying vec2 xy;
    void main(){xy=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,W=`
    uniform sampler2D grain;
    float cloud(vec2 p){
      return dot(texture2D(grain,p).rgb,vec3(.56,.29,.15));
    }
    float rim(float n,float f){return exp(-abs(n)*f);}
  `;let y;function Q(){if(y)return y;const a=128,t=new Uint8Array(a*a*4);for(let e=0;e<3;e++){const o=10<<e,l=Array.from({length:o*o},v),r=(f,i)=>l[f%o+i%o*o];for(let f=0;f<a;f++)for(let i=0;i<a;i++){const d=i/a*o,n=f/a*o,c=Math.floor(d),p=Math.floor(n),h=s.MathUtils.smoothstep(d-c,0,1),S=s.MathUtils.smoothstep(n-p,0,1),m=(1-h)*r(c,p)+h*r(c+1,p),g=(1-h)*r(c,p+1)+h*r(c+1,p+1),B=(f*a+i)*4;t[B+e]=255*(m*(1-S)+g*S),t[B+3]=255}}return y=new s.DataTexture(t,a,a),y.wrapS=y.wrapT=s.RepeatWrapping,y.minFilter=y.magFilter=s.LinearFilter,y.needsUpdate=!0,y}function le(a,t){const e=x(a,_,new s.ShaderMaterial({...z,uniforms:t,vertexShader:C,fragmentShader:"varying vec2 xy;uniform float age,glare67;uniform vec3 tint;"+W+`
        void main(){
          float r=length(xy);
          float f=1.-pow(1.-clamp(age*2.3,0.,1.),3.);
          float d=r-f+.04*(cloud(xy*.64-age*.18)-.5);
          float burn=1.-smoothstep(.14,.62,age);
          float l=.6*rim(d,132.)+.48*rim(d,22.)+.21*rim(d+.06,12.);
          float w=burn*l*(.5+cloud(1.2*xy)*.8)*(1.-smoothstep(1.,1.055,r));
          gl_FragColor=vec4(tint,w*(.3+.7*glare67));
        }`}));return e.rotation.x=-Math.PI/2,e}let X;function ce(a,t){if(!X){const e=new s.BufferGeometry,o=[],l=[],r=[];for(let f=0;f<68;f++){const i=w*v(),d=.14+v()*.92,n=.1+v()*.84;for(const[p,h]of[[0,-1],[0,1],[1,1],[1,-1]])l.push(Math.sin(i)*d,n,Math.cos(i)*d),o.push(p,h,f);let c=4*f;r.push(c,c+1,c+2,c,c+2,c+3)}e.setAttribute("position",new s.Float32BufferAttribute(o,3)),e.setAttribute("path",new s.Float32BufferAttribute(l,3)),e.setIndex(r),X=e}x(a,X,new s.ShaderMaterial({...z,uniforms:t,vertexShader:`attribute vec3 path;uniform float age,seed;varying vec2 uvp;varying float life;
        void main(){
          float speed=1.08+1.29*fract(sin(position.z+seed)*3435.82);
          float t=max(0.,age*speed-.086*(1.-position.x));
          vec3 p=path*(t*1.66-.63*t*t);
          p.y-=.82*t*t;
          float a=position.z*2.399+seed;mat2 rot=mat2(cos(a),-sin(a),sin(a),cos(a));
          p.xz=rot*p.xz;
          vec3 to=path*(1.66-1.26*t);to.y-=1.64*t;to.xz=rot*to.xz;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          vec2 d=(mat3(modelViewMatrix)*to).xy;
          eye.xy+=vec2(d.y,-d.x)*position.y*(.014+.0006*abs(eye.z))/max(length(d),.01);
          gl_Position=projectionMatrix*eye;uvp=position.xy;life=1.-smoothstep(.21,.86,t);
        }`,fragmentShader:`uniform vec3 tint;uniform float glare67;varying vec2 uvp;varying float life;
        void main(){
          float n=1.-abs(uvp.y);
          gl_FragColor=vec4(mix(tint,vec3(1.,.91,.72),n*n),n*n*life*uvp.x*(.56+1.44*glare67));
        }`}),6)}function fe(a,t){const e=x(a,_,new s.ShaderMaterial({...z,uniforms:t,vertexShader:C,fragmentShader:"varying vec2 xy;uniform float age,seed,glare67;"+W+`
        void main(){
          float r=length(xy),a=atan(xy.y,xy.x+.00001);
          float branch=cloud(xy*1.06+seed)+.31*cloud(xy*4.7-seed);
          float dist=abs(sin(3.5*a+r*3.4+branch*2.44))*r;
          float fork=abs(sin(10.5*a+r*5.3-branch*6.7))*r;
          float width=.003+.77*fwidth(dist);
          float core=1.-smoothstep(width*.23,width,dist);
          float spark=exp(-dist*36.)*(.59+.41*exp(-fork*78.));
          float drive=1.-exp(-age*13.);
          float alive=smoothstep(0.,.061,age)*(1.-smoothstep(.13,.48,age));
          float falloff=(1.-smoothstep(.32,.97,r))*(1.-smoothstep(drive-.19,drive,r));
          vec3 c=vec3(.18,.16,1.)*spark+vec3(.58,.76,1.)*core;
          gl_FragColor=vec4(c,falloff*alive*(.44+.56*glare67));
        }`}),4);return e.rotation.x=-Math.PI/2,e}function de(a){const t=new s.Group,e=a==="fire";I.add(t);const o={age:{value:0},tint:{value:e?E(1,.277,.036):E(.34,.45,1)},grain:{value:Q()},seed:{value:0},glare67:{value:1}},l=e?le(t,o):fe(t,o);e&&ce(t,o);const r={root:t,u:o,ring:l,start:-5,duration:e?.87:.57};return e?r.ball=x(t,_,new s.ShaderMaterial({...A,uniforms:o,vertexShader:C,fragmentShader:"varying vec2 xy;uniform float age,seed,glare67;"+W+`
          void main(){
            // Curl several expanding sheets of turbulent gas into the cap.
            vec2 p=xy;p.y-=.13*age;
            float shape=length(p*vec2(.98,1.08)),r=length(p);
            vec2 c=vec2(seed*.397,seed*.134-age*.33);
            vec2 curl=vec2(cloud(p*.55+c),cloud(p*.61+c+1.44))-.5;
            vec2 uv=p*.683+c+curl*.25-p*age*.19;
            float n=cloud(uv)*.64+cloud(uv*2.12+.5*curl)*.36;
            float dist=shape+.55*(n-.52)+.12*sin(atan(p.y,p.x+.0001)*7.+n*12.);
            float plume=(1.-smoothstep(.47,.91,dist))*(1.-smoothstep(.81,.99,r));
            float heat=clamp(.68-r*.91-1.61*age+n,0.,1.);
            float core=(1.-smoothstep(.04,.65,r))*(1.-smoothstep(.012,.18,age));
            vec3 shade=mix(vec3(.142,.103,.11),vec3(.24,.18,.143),n);
            vec3 flames=mix(vec3(1.,.052,.002),vec3(1.,.482,.066),smoothstep(.09,.75,heat));
            vec3 col=mix(shade,flames,smoothstep(.018,.17,heat));
            col+=core*core*vec3(1.,.36,.046);
            float pressure=rim(r-.63,7.)*(1.-smoothstep(.1,.45,age));
            float alpha=((.51+.41*heat)*plume+pressure*.21+core*.61)*(1.-smoothstep(.385,.845,age));
            gl_FragColor=vec4(col,clamp(alpha,0.,.886)*(.19+.81*glare67));
          }`}),5):r.flash=pe(t,o),r}function pe(a,t){const e=[],o=[],l=[],r=[];function f(d,n,c,p,h,S,m,g,B){for(let j=0;j<m;j++){const k=e.length/3,Me=j/m,te=p/m*(.85+v()*.28),ae=p/m*.8,oe=d+h/m+(v()-.5)*ae,re=c+S/m+(v()-.5)*ae,ne=g*(1-.8*Me);for(let b=0;b<4;b++)e.push(d,n,c),o.push(oe,n+te,re),l.push(b<2?0:1,b%2===0?-1:1,ne);if(r.push(k,k+1,k+2,k+2,k+1,k+3),d=oe,n+=te,c=re,B&&j%4===1){const b=w*v();f(d,n,c,-(.86+v()),.81*Math.sin(b),.81*Math.cos(b),9,ne*.47,!1)}}}f(0,0,0,12,.18,-.21,36,1.24,!0);const i=new s.BufferGeometry;for(const[d,n]of[["position",e],["along",o],["band",l]])i.setAttribute(d,new s.Float32BufferAttribute(n,3));return i.setIndex(r),x(a,i,new s.ShaderMaterial({...z,uniforms:t,vertexShader:`attribute vec3 along,band;varying float across,f;
        void main(){
          vec4 a=modelViewMatrix*vec4(position,1.),b=modelViewMatrix*vec4(along,1.);
          vec2 d=b.xy-a.xy;
          vec4 p=mix(a,b,band.x);
          p.xy+=vec2(-d.y,d.x)/max(.001,length(d))*band.y*band.z*(.255+.0041*abs(p.z));
          gl_Position=projectionMatrix*p;across=band.y;f=band.z;
        }`,fragmentShader:`varying float across,f;uniform float age,glare67;
        void main(){
          float glow=exp(-abs(across)*4.13);
          float line=exp(-abs(across)*14.);
          float amp=.86*exp(-age*8.)+.57*exp(-abs(age-.148)*39.)+.26*exp(-abs(age-.26)*58.);
          vec3 col=vec3(.348,.207,1.)*glow+vec3(1.,.98,1.)*line*1.42;
          gl_FragColor=vec4(col,(.93+.6*f)*amp*(.24+.76*glare67));
        }`}),7),x(a,_,new s.ShaderMaterial({...z,uniforms:t,vertexShader:C,fragmentShader:`varying vec2 xy;uniform float age,glare67;
        void main(){
          float r=length(xy);
          float x=exp(-abs(xy.y)*107.)*exp(-abs(xy.x)*3.6);
          float intensity=(2.13*exp(-4.7*r)+x)*exp(-age*9.);
          gl_FragColor=vec4(mix(vec3(.29,.145,.93),vec3(1.),exp(-r*5.)),glare67*intensity);
        }`}),6)}let Y,q;function ve(){if(Y)return;const a=new s.IcosahedronGeometry(1,2),t=a.attributes.position;for(let r=0;r<t.count;r++){const f=t.getX(r),i=t.getY(r),d=t.getZ(r),n=1+.042*Math.sin(23*f+8*d)*Math.cos(17*i-7*d)+.021*Math.sin(29*d+11*f);t.setXYZ(r,n*f,n*i,n*d)}a.computeVertexNormals();const e=[];for(let r=0;r<a.attributes.position.count;r++)e.push(+(r%3===0),+(r%3===1),+(r%3===2));a.setAttribute("edge",new s.Float32BufferAttribute(e,3)),Y=a;const o=[],l=(r,f,i)=>o.push(...r,...f,...i);for(let r=0;r<23;r++){const f=r*w/23,i=.68+v()*.25,d=.042+v()*.123,n=.19+v()*.68,c=Math.sin(f)*i,p=Math.cos(f)*i,h=[c*1.18,n,p*1.19],S=[c,0,p],m=g=>[c+d*Math.sin(g*w/5),n*.62,p+d*Math.cos(g*w/5)];for(let g=0;g<5;g++)l(S,m(g),m(g+1)),l(m(g),h,m(g+1))}q=new s.BufferGeometry,q.setAttribute("position",new s.Float32BufferAttribute(o,3)),q.computeVertexNormals()}function ue(){ve();const a=new s.Group;I.add(a);const t={freeze:{value:0},sec:{value:0},fade:{value:0},grain:{value:Q()}},e=x(a,Y,new s.ShaderMaterial({...A,uniforms:t,vertexShader:`attribute vec3 edge;varying vec3 bary,dir,v,local;
        void main(){
          bary=edge;local=position;dir=normalMatrix*normal;vec4 eye=modelViewMatrix*vec4(position,1.);
          v=-eye.xyz;gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`varying vec3 bary,dir,v,local;
        uniform float freeze,fade,sec;uniform sampler2D grain;
        void main(){
          vec3 normal=normalize(dir);
          float fres=1.-abs(dot(normal,normalize(v)));
          vec3 aa=bary/max(fwidth(bary),vec3(.0001));
          float cut=1.-smoothstep(.08,1.27,min(min(aa.x,aa.y),aa.z));
          float spark=pow(abs(dot(normal,normalize(vec3(.42,.79,.36)))),7.)*(.74+.26*sin(sec*8.));
          vec2 uv=local.xy+local.z*vec2(.47,.32);
          vec3 n=texture2D(grain,uv*.71).rgb;
          float crystal=texture2D(grain,uv*1.69+.17*n.xy).z;
          float vein=exp(-abs(n.x+.19*n.y+.14*crystal-.64)*37.);
          float fog=smoothstep(.32,.91,fres+.47*n.y-.27*local.y);
          vec3 c=mix(vec3(.019,.274,.71),vec3(.611,.93,1.),clamp(fog*.64+spark+cut*.4+vein*.35,0.,1.));
          float a=freeze*(.025+cut*(.05+.18*n.y)+fog*(.1+.19*crystal+.29*vein)+fres*fres*.29+spark*.137)*fade;
          gl_FragColor=vec4(c,a);
        }`}),5);x(a,q,new s.ShaderMaterial({...A,uniforms:t,side:s.DoubleSide,forceSinglePass:!0,vertexShader:`uniform float freeze,sec;varying vec3 dir;varying float h;
        void main(){
          dir=normalize(normalMatrix*normal);vec3 q=position;
          q.y*=.23+freeze*.22+.043*sin(6.*sec+q.x*15.);
          h=q.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
        }`,fragmentShader:`uniform float fade;varying vec3 dir;varying float h;
        void main(){
          float shine=abs(dot(dir,normalize(vec3(.7,.34,.63))));
          vec3 tint=mix(vec3(.025,.28,.81),vec3(.29,.83,1.),shine*shine+.32*h);
          gl_FragColor=vec4(tint,smoothstep(.006,.094,h)*(.21+.24*shine)*fade);
        }`}),5);const o=x(a,_,new s.ShaderMaterial({...z,uniforms:t,vertexShader:C,fragmentShader:`varying vec2 xy;uniform float sec,freeze,fade;
        void main(){
          float d=length(xy),a=atan(xy.y,xy.x+.0001);
          float sheen=.52+.35*sin(a*6.-sec*2.)+.13*cos(a*88.+sec);
          float ring=exp(-abs(d-.786)*92.)+.42*exp(-abs(d-.755)*15.);
          float inner=exp(-abs(d-.651-.058*cos(a*6.))*88.);
          gl_FragColor=vec4(.23,.79,1.,(ring*sheen+inner*(.19+.44*freeze))*fade);
        }`}),4);return o.rotation.x=-Math.PI/2,o.scale.setScalar(1.27),o.position.y=.032,e.position.y=.47,e.scale.set(1.02,.575,1.02),{group:a,uniforms:t,ice:e}}const D=new Map,U=[],P=new s.Object3D,$=136;let u=null,T=0,Z=0;function he(a){if(!u){const i=new s.OctahedronGeometry(1,0),d=new s.ShaderMaterial({...A,vertexShader:`varying vec3 n67,axis67;
          void main(){
            vec4 pt=modelViewMatrix*instanceMatrix*vec4(position,1.);
            mat3 m=mat3(instanceMatrix);
            vec3 f=normal/max(vec3(.0000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
            n67=normalize(normalMatrix*m*f);axis67=-pt.xyz;
            gl_Position=projectionMatrix*pt;
          }`,fragmentShader:`varying vec3 n67,axis67;
          void main(){
            vec3 n=normalize(n67);
            float shine=pow(max(0.,dot(n,normalize(vec3(.37,.67,.36)))),7.);
            float rim=1.-abs(dot(n,normalize(axis67)));
            vec3 col=mix(vec3(.032,.29,.71),vec3(.62,1.,1.23),clamp(.43+.37*n.y+.38*rim,0.,1.));
            gl_FragColor=vec4(col+shine*1.7,smoothstep(.31,1.34,axis67.z)*(.54+.23*rim));
          }`});u=new s.InstancedMesh(i,d,$),u.instanceMatrix.setUsage(s.DynamicDrawUsage),u.frustumCulled=!1,u.renderOrder=6,u.name="Encore / falling facets",I.add(u)}const{base:t,width:e,height:o,depth:l}=a,r=Math.min(2.64,.69+e*.51),f=Math.min(37,13+Math.floor(6*r));for(let i=0;i<f;i++){const d=T++%$,n=U[d]??(U[d]={}),c=i*2.39996+v()*.33,p=.45+.45*v();n.speed=.365+v()*1.63*r,n.size=(.029+.044*v())*r,n.start=M.time,n.span=.71+v()*.54,n.x=Math.cos(c),n.z=Math.sin(c),n.ox=t.x+p*e*n.x,n.oz=t.z+p*l*n.z,n.ground=t.y+.46*n.size,n.y=Math.min(4.17,o)*(.056+.73*v()),n.v=v()*1.66-.681;const h=Math.sqrt(n.v*n.v+19.62*n.y);n.hit=(n.v+h)/9.81,n.rebound=.293*h,n.spin=(2*v()-1)*11.6,n.angle=c}V.radiate(t,5422335,Math.min(5,1.38+e),.96,.409,.59),O?.("shear67",!0,t)}function me(){if(!u)return;let a=0;for(const t of U){const e=M.time-t.start;if(e<0||e>=t.span)continue;const o=e-t.hit,l=Math.min(t.hit,e)+.42*Math.max(0,o),r=t.speed*l,f=o<0?t.y+(t.v-4.905*e)*e:Math.max(0,(t.rebound-4.905*o)*o),i=t.size*(1-s.MathUtils.smoothstep(e/t.span,.62,1));P.position.set(t.ox+t.x*r,t.ground+f,t.oz+t.z*r),P.rotation.set(t.spin*l,t.angle+l*4.17,t.angle+l*6.3),P.scale.set(.43*i,1.21*i,.64*i),P.updateMatrix(),u.setMatrixAt(a++,P.matrix)}u.count=a,u.visible=!!a,a&&(u.instanceMatrix.needsUpdate=!0)}function ge(a,t,e){const o=a==="fire",l=o?K:N;let r=l.find(c=>!c.root.visible);r||(l.length<(o?8:3)?(r=de(a),l.push(r)):r=l.reduce((c,p)=>c.start<p.start?c:p));const{root:f,ring:i,u:d}=r;r.start=M.time,f.visible=!0,f.position.copy(t),f.rotation.y=v()*w,d.seed.value=v()*5.31,d.age.value=0;const n=V.floorUnder(t,o?e:3.2);if(i.visible=n!==null,i.visible){const c=Math.max(0,t.y-n);i.scale.setScalar(o?Math.sqrt(Math.max(0,e*e-c*c)):1.742),i.position.y=n-t.y+.032}V.radiate(t,o?16744739:9865983,o?e:4.25,o?2.48:3.79,o?.59:.319,.083),ie.scatter(t,o?9:6),O?.(o?"kiln67":"leader67",!0,t)}function xe(a,t){const e=a.root.position;t||se("glass1",e,.153,1.29),t&&(O?.("rime67",!0,e),V.radiate(e,7920895,3.46,1.86,.475,.674))}function ee(a){if(!a.root.visible)return;const t=M.time-a.start;if(t>=a.duration){a.root.visible=!1;return}a.u.age.value=t;const e=(window.RidgeControls?.options?.flare??100)*.01,o=L.position.distanceTo(a.root.position);a.u.glare67.value=e*(.19+.81*s.MathUtils.smoothstep(o,.98,6.47));const l=a.ball||a.flash;l.quaternion.copy(a.root.quaternion).invert().multiply(L.quaternion),a.ball?(l.scale.setScalar(.82+2.31*(1-Math.exp(-t*9))),l.position.y=t*.98):l.scale.setScalar(1.93)}function ye(a){for(const e of K)ee(e);for(const e of N)ee(e);Z++;let t=0;if(H.mods.chill)for(const e of a){const o=H.mark(e);if(!o||!e.hp||!o.frozen&&o.ice<o.threshold)continue;let l=F[t++];l||(l=ue(),F.push(l));const{group:r,ice:f,uniforms:i}=l,d=e===G&&!M.dance,n=e===G?d?19.46:6.12:e.kind==="Dirge"?4.91:e.kind==="Keeper"?4.74:Math.max(1.1,e.eye*1.21),c=e===G?d?8.56:2.83:e.kind==="Dirge"?2.77:e.kind==="Keeper"?2.4:e.partner?1.24:.79;if(f.visible=!!o.frozen,r.visible=!0,r.position.copy(e.root.position),r.scale.set(c,n,e.kind==="Dirge"?5.91:c),r.rotation.y=e.root.rotation.y,o.frozen){let p=D.get(e);p||(p={base:E()},D.set(e,p)),p.base.copy(r.position),p.frame=Z,p.width=c,p.height=n,p.depth=r.scale.z}i.sec.value=M.time,i.fade.value=o.frozen?J(o.frozen*4,0,1):.78,i.freeze.value=o.frozen?J((3-o.frozen)*6.47,0,1):0}for(;t<F.length;)F[t++].group.visible=!1;for(const[e,o]of D)o.frame!==Z&&(e.hp>0&&he(o),D.delete(e));me()}function be(){D.clear(),U.length=T=0,u&&(u.visible=!1);for(const a of K)a.root.visible=!1;for(const a of N)a.root.visible=!1;for(const a of F)a.group.visible=!1}return{burst:ge,draw:ye,chime:xe,clear:be}};
