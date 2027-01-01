"use strict";window.A17Scenery=function({T:a,scene:fe,theatre:me,ground:he,chapter:Ze,endless:re,grain:vt,clock:I,hemi:Nt,sun:Ot,lightRig:xt,practicals:Qt,boxOffice:Yt,stations:yt,organWings:Xe}){const q=(...e)=>new a.Vector3(...e),K=Math.PI,J=2*K,{smoothstep:O,smootherstep:Z,damp:pe,clamp:be}=a.MathUtils,W={value:new a.Vector4},Pe={value:new a.Vector4},je={value:new a.Vector4},ue={value:new a.Vector4},T={value:new a.Vector4(0,-1,8,0)},we={value:new a.Vector4};let Q=0,Be=0;const[ae,X,Y,Zt]=xt,ve={value:vt},Le=[],Ge=[],He=[null,[],[],[]],gt={props:[],seek:null,use(e){this.props.length=0;const n=[];for(const[l,d]of He[e])this.props.push(...d),l&&n.push(l);this.seek=l=>{for(const d of n)d(l)}}};function Se(e,n,...l){He[e].push([n,l])}let Ve=31170017;function V(){return Ve=Math.imul(1664525,Ve)+1013904223>>>0,Ve/4294967296}function ee(){return be(fe.userData.pass51?.tier??1,0,3)}function te(e){return Le.push(e),e}function Ke(...e){Le.push(...e)}function Je(e){if(e)for(const n of Le)n.visible&&(Ge.push(n),n.visible=!1);else for(;Ge.length;)Ge.pop().visible=!0}const oe={leaf:[13409112,.86,.303],copper:[11887429,.796,.397],gilt:[15387274,.837,.22],tin:[3752794,.69,.394],blue:[1456454,.64,.327],pitch:[2236202,.62,.47],jade:[3765365,.55,.329],ivory:[16048039,.13,.234],steel:[11782097,.78,.26],plum:[7740216,.133,.497],wine:[12202563,.337,.349],ink:[1581365,.19,.523],honey:[16765834,.05,.158,2.64],frost:[11333119,.16,.226,2.13],porcelain:[15588030,.19,.301],pupil:[2306628,.41,.118],aubergine:[3219763,.4,.411]},Ce=new a.MeshStandardMaterial({vertexColors:!0,side:a.DoubleSide,envMapIntensity:.96});Ce.name="Burnished enamel · A17",Ce.onBeforeCompile=e=>{e.uniforms.grain67=ve;const n=`varying vec3 body67,finish67;
`;e.vertexShader=n+`attribute vec3 plate67;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      body67=position;finish67=plate67;`),e.fragmentShader=n+`uniform sampler2D grain67;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 local67=body67.xy+vec2(.273,.819)*body67.z;
        vec4 scar67=texture2D(grain67,local67*.326);
        float fine67=1.-smoothstep(.001,.013,length(fwidth(local67)));
        float brush67=(scar67.a-.5)*fine67;
        float wear67=smoothstep(.632,.83,scar67.b+.076*scar67.g)*finish67.x;
        diffuseColor.rgb*=.887+.218*scar67.b+.111*brush67;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.061,.099,.092),.376*wear67);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=finish67.x*(1.-.41*wear67);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(finish67.y+.122*(scar67.b-.5)+.081*brush67+.168*wear67,.123,.92);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance=diffuseColor.rgb*finish67.z;`).replace("#include <opaque_fragment>",`
        float bevel67=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight+=vec3(.14,.158,.195)*bevel67*bevel67*(1.-roughnessFactor);
        #include <opaque_fragment>`)};const Re=q(0,1,0),$e=q(0,0,1);function E(){const e=[],n=[],l=[],d=[],i=[],o=new a.Matrix4,u=new a.Matrix3,z=new a.Quaternion,h=new a.Euler,v=q(),S=q(),D=new a.Color;function U(s,x,C=[0,0,0],w=[0,0,0],M=[1,1,1]){const[f,k,b,A=0]=x;D.setHex(f);const G=e.length/3;w.isQuaternion?z.copy(w):z.setFromEuler(h.set(w[0],w[1],w[2],"YXZ")),o.compose(v.fromArray(C),z,S.fromArray(M)),u.getNormalMatrix(o);const g=s.attributes.position,_=s.attributes.normal;for(let j=0;j<g.count;j++)v.fromBufferAttribute(g,j).applyMatrix4(o),e.push(v.x,v.y,v.z),v.fromBufferAttribute(_,j).applyNormalMatrix(u),n.push(v.x,v.y,v.z),l.push(D.r,D.g,D.b),d.push(k,b,A);if(s.index)for(const j of s.index.array)i.push(j+G);else for(let j=0;j<g.count;j++)i.push(G+j);s.dispose()}function m(s,x,C,w=9,M){U(new a.SphereGeometry(1,w,Math.max(4,w>>1)),s,x,M,typeof C=="number"?[C,C,C]:C)}function t(s,x,C,w,M=w,f=8){const k=q(...C).sub(q(...x)),b=q(...x).addScaledVector(k,.5);U(new a.CylinderGeometry(M,w,k.length(),f),s,b.toArray(),new a.Quaternion().setFromUnitVectors(Re,k.normalize()))}function c(s,x,C,w=14){U(new a.TubeGeometry(new a.CatmullRomCurve3(x.map(M=>q(...M))),w,C,5),s)}function y(s,x,C,w,M,f=32,k=J){U(new a.TorusGeometry(C,w,6,f,k),s,x,M)}function p(s,x,C,w,M,f,k=0,b=8){const A=[],G=[];for(let _=-1;_<=1;_+=2)for(let j=0;j<=b;j++){const B=j/b,P=A.length/3,R=k*B*B,N=M*(.049+.951*Math.sin(Math.pow(B,1.23)*K)),se=f*(1.47*B-.937*B*B);A.push(R,B*w,se+f*.73*N/M,R+_*N,B*w,se),j>0&&G.push(..._===1?[P-2,P-1,P,P,P-1,P+1]:[P-2,P,P-1,P,P+1,P-1])}const g=new a.BufferGeometry;g.setAttribute("position",new a.Float32BufferAttribute(A,3)),g.setIndex(G),g.computeVertexNormals(),U(g,s,x,C)}function r(s){const x=new a.BufferGeometry;for(const[C,w]of[["position",e],["normal",n],["color",l],["plate67",d]])x.setAttribute(C,new a.Float32BufferAttribute(w,3));return x.setIndex(i),x.computeBoundingSphere(),x.name=s,x}return{part:U,ball:m,rod:t,bead:c,ring:y,feather:p,bake:r}}function F(e,n,l=0,d=Ce){const i=l?new a.InstancedMesh(n,d,l):new a.Mesh(n,d);return i.name=n.name,i.receiveShadow=!0,e.add(i),i}const Te={builder:E,dye:oe,mount:F,enamel:Ce,film:ve,clock:I,level:ee};if(re)return{tools:Te,cue:W,exclude:Ke,reflection:Je,inject:tt};const L=new a.Object3D;function ne(e,n,l,d,i,o=0,u=0,z=0,h=1){L.position.set(l,d,i),L.rotation.set(o,u,z,"YXZ"),L.scale.setScalar(h),L.updateMatrix(),e.setMatrixAt(n,L.matrix)}function et(e,n,l,d){const i=new a.Mesh(n,l);return e.add(i),i.name=d,i}function bt(){const n=new a.InstancedBufferAttribute(new Float32Array(72),3),l=new a.PlaneGeometry(.186,.354).rotateX(-K/2).translate(0,0,.065);l.setAttribute("imprint67",n),n.setUsage(a.DynamicDrawUsage);const d={value:0},i=new a.ShaderMaterial({uniforms:{clock67:I,grain67:ve,yard67:d},depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
        attribute vec3 imprint67;uniform float clock67,yard67;
        varying vec4 track67;varying vec2 world67;
        void main(){
          vec4 q=instanceMatrix*vec4(position,1.);
          float depth=-(modelViewMatrix*instanceMatrix[3]).z;
          float age=clock67-imprint67.x;
          float duration=mix(5.9,8.6,yard67);
          float pressure=imprint67.z*(1.-smoothstep(3.8,9.,depth));
          pressure*=step(0.,age)*(1.-smoothstep(.36,duration,age));
          track67=vec4(position.x*imprint67.y,position.z,age,pressure);
          world67=q.xz;
          gl_Position=pressure<.006?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*q;
        }`,fragmentShader:`
        uniform sampler2D grain67;uniform float yard67;
        varying vec4 track67;varying vec2 world67;
        void main(){
          vec2 p=track67.xy;
          float aa=min(.0043,.64*length(fwidth(p)))+.0003;
          vec3 dirt=texture2D(grain67,world67*1.77).rgb;
          float film=smoothstep(.378,.61,texture2D(grain67,world67*.112).b);
          // The cut follows the two sole pads and offset arch in Boot16.
          float hallux=p.x+.008*smoothstep(.11,.212,p.y);
          float toe=length(vec2(hallux,.867*(p.y-clamp(p.y,.115,.142))))-.069;
          float heel=length(vec2(p.x-.004,p.y-clamp(p.y,-.031,-.016)))-.055;
          float waist=length(vec2((p.x-.016)*1.63,p.y-.04))-.066;
          float edge=min(toe,min(heel,waist))+.006*(dirt.r-.51);
          float rim=1.-smoothstep(.001,.0039+aa,abs(edge));
          float shape=1.-smoothstep(-aa,aa,edge);
          float lug=abs(p.x-.002);
          float chevron=abs(mod(p.y+.37*lug+.017,.034)-.017);
          float rear=abs(mod(p.y+.011,.026)-.013);
          float teeth=mix(rear,chevron,smoothstep(.016,.063,p.y));
          float pads=smoothstep(.0038-aa,.0038+aa,teeth)*smoothstep(.0036-aa,.0036+aa,abs(lug-.044));
          float worn=smoothstep(.166,.74,dirt.b+.179*dirt.g);
          float ink=shape*(.17+.759*max(pads,smoothstep(.179,.207,p.y)))*(.267+.514*worn+.227*film);
          float lit=rim*(1.-smoothstep(.13,2.7,track67.z))*(.197+.476*film);
          vec3 shade=mix(vec3(.015,.015,.019),vec3(.09,.063,.039),yard67);
          vec3 tint=mix(shade,vec3(.363,.432,.527),lit*(1.-yard67));
          gl_FragColor=vec4(tint,track67.w*(.44*ink+.212*lit));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),o=te(F(fe,l,24,i));o.name="Sole transfer · foyer and depot",o.instanceMatrix.setUsage(a.DynamicDrawUsage),o.frustumCulled=!1,o.renderOrder=-2,o.receiveShadow=!1;let u=0,z=-1,h=-1;function v(U){d.value=+(U===2),o.visible=!1,o.count=u=0,z=h=-1}function S(U,m,t,c){Math.abs(U.y)>.018||ee()===0||(L.position.set(U.x,.004,U.z),L.rotation.set(0,m,0),L.scale.setScalar(1),L.updateMatrix(),o.setMatrixAt(u,L.matrix),n.setXYZ(u,I.value,t,c),n.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,u=(u+1)%24,o.count=Math.min(24,o.count+1),o.visible=!0,z=I.value)}function D(){(h>I.value||I.value-z>8.61)&&(o.count=u=0),h=I.value,o.visible=o.count>0&&ee()>0}return fe.userData.tread67=S,{reset:v,update:D}}const Fe=bt();function wt(){const n=new a.InstancedBufferAttribute(new Float32Array(592),4),l=new a.InstancedBufferAttribute(new Float32Array(592),4),d=[],i=[],o=new a.InstancedBufferGeometry;for(let r=0;r<=5;r++){const s=d.length/3;for(const[x,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])d.push(x,C,r);i.push(s,s+1,s+2,s,s+2,s+3)}o.setIndex(i),o.setAttribute("position",new a.Float32BufferAttribute(d,3)),o.setAttribute("skate67",n.setUsage(a.DynamicDrawUsage)),o.setAttribute("course67",l.setUsage(a.DynamicDrawUsage)),o.instanceCount=0;const u={value:0},z=new a.ShaderMaterial({uniforms:{clock67:I,grain67:ve,dust67:u},depthWrite:!1,transparent:!0,side:a.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-.6,polygonOffsetUnits:-1,vertexShader:`
        attribute vec4 skate67,course67;
        uniform float clock67,dust67;
        varying vec4 vPath67;
        varying vec3 vDrop67;
        float grainS67(float p){return fract(sin(p*7.7113)*3746.27);}
        void main(){
          float t=clock67-skate67.z,pressure=abs(skate67.w);
          vec2 p=position.xy;
          float kind=position.z;
          vec2 world=skate67.xy,along=course67.xy;
          vec2 across=vec2(-along.y,along.x);
          vPath67=vec4(p,0.,kind);
          vDrop67=vec3(world,t);
          if(kind<.5){
            float swell=(1.-exp(-t*9.))*(1.-dust67)*.029;
            world+=across*p.x*(.069+swell+pressure*.018)+along*p.y*(course67.z*.5+.008);
            vDrop67.xy=world;
            vec4 v=modelViewMatrix*vec4(world.x,.004,world.y,1.);
            float lifetime=mix(2.8,5.9,dust67);
            vPath67.z=pressure*(1.-smoothstep(.26,lifetime,t))*(1.-smoothstep(4.,11.,-v.z));
            gl_Position=projectionMatrix*v;
          }else{
            float seed=course67.w+kind*15.813;
            float r=grainS67(seed),s=grainS67(seed+.12),f=grainS67(seed+12.45);
            bool fleck=dust67<.5;
            float age=t+.009*r;
            float outwards=(.51+1.51*s)*sign(skate67.w)*(r<.22?-.67:1.);
            float rise=fleck?(.87+1.87*f)*pressure:(.39+.42*f)*pressure;
            float v0=(1.73+6.35*r)*pressure;
            float drag=fleck?3.:6.5;
            float d=(1.-exp(-drag*age))/drag;
            world+=along*v0*d+across*(.044+d)*outwards;
            float h=fleck?age*(rise-5.34*age):d*rise;
            float alpha=fleck?smoothstep(0.,.051,h)*(1.-smoothstep(.21,.5,age)):
                        (1.-smoothstep(.072,.48,age))*.34;
            vec4 eye=modelViewMatrix*vec4(world.x,.007+max(0.,h),world.y,1.);
            vec2 extent=fleck?vec2(.0031+.0032*r,.0052+.0047*s):vec2(.024+.058*age);
            vec2 tangent=(mat3(modelViewMatrix)*vec3(outwards*across.x, rise-10.68*age,outwards*across.y)).xy;
            tangent/=max(.016,length(tangent));
            eye.xy+=tangent*p.y*extent.y+vec2(tangent.y,-tangent.x)*p.x*extent.x;
            vPath67.z=alpha*pressure*smoothstep(.27,.53,-eye.z);
            vDrop67.xy=vec2(r,s);
            gl_Position=projectionMatrix*eye;
          }
          if(t<0.||vPath67.z<.008)gl_Position=vec4(2.,2.,2.,1.);
        }`,fragmentShader:`
        uniform sampler2D grain67;
        uniform float dust67;
        varying vec4 vPath67;
        varying vec3 vDrop67;
        void main(){
          vec2 p=vPath67.xy;
          float age=vDrop67.z,alpha=vPath67.z;
          vec3 ink;
          if(vPath67.w<.5){
            vec3 tex=texture2D(grain67,vDrop67.xy*.79).rgb;
            float lane=abs(p.x+.11*(tex.r-.5));
            float edge=1.-smoothstep(.76,.99,lane);
            float wet=(1.-dust67)*exp(-age*2.63);
            float wall=abs(lane-.693-.115*wet);
            float glint=exp(-wall*20.)*(.41+.62*tex.b);
            float drag=.54+.46*cos(36.*p.x+1.4*tex.g);
            float floorMix=smoothstep(.1,.92,tex.g)*.5+.5;
            float dry=.31+.39*drag;
            ink=mix(vec3(.009,.024,.049),vec3(.074,.052,.032),dust67);
            ink=mix(ink,mix(vec3(.66,.88,1.1),vec3(.436,.266,.15),dust67),
                    min(1.,glint*(.53+wet)));
            alpha*=edge*(.52*floorMix*mix(dry,.92,dust67)+glint*(.51*wet+.27));
            alpha*=1.-smoothstep(.78,1.,abs(p.y))*.41;
          }else{
            float d=dot(p,p);
            float rim=1.-smoothstep(.33,1.,d);
            float sparkle=exp(-dot(p+vec2(.14,.23),p+vec2(.14,.23))*9.);
            ink=mix(vec3(.43,.66,.87)+vec3(2.6,2.8,2.94)*sparkle,
                    vec3(.61,.376,.201),dust67);
            alpha*=rim*(.54+.43*vDrop67.x);
          }
          gl_FragColor=vec4(ink,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});z.forceSinglePass=!0;const h=te(F(fe,o,0,z));h.name="Boot wash · two heels",h.visible=!1,h.receiveShadow=!1,h.renderOrder=-1,h.frustumCulled=!1;const v=[q(),q()],S=[-1,-1];let D=0,U=-1,m=-1,t=0;function c(r){u.value=+(r===2),S[0]=S[1]=-1,o.instanceCount=D=0,U=m=-1,h.visible=!1}function y(r,s,x,C){if(ee()<=0||x<.13||Math.abs(s.y)>.018){S[r]=-1;return}const w=v[r],M=I.value-S[r];S[r]=I.value;const f=s.x-w.x,k=s.z-w.z,b=Math.hypot(f,k);if(M>.129||M<0||b>.96){w.copy(s);return}if(b<.087)return;const A=Math.ceil(b/.126),G=b/A;for(let g=0;g<A;g++){const _=(g+.5)/A;n.setXYZW(D,w.x+f*_,w.z+k*_,I.value-M*(1-_),x*C),l.setXYZW(D,f/b,k/b,G,t++%2048*.427),D=(D+1)%148}o.instanceCount=Math.min(148,o.instanceCount+A),n.needsUpdate=l.needsUpdate=!0,w.copy(s),U=I.value,h.visible=!0}function p(){(I.value<m||o.instanceCount&&I.value-U>2.82+u.value*3.1)&&(o.instanceCount=D=0,S[0]=S[1]=-1),m=I.value,h.visible=ee()>0&&o.instanceCount>0}return fe.userData.skid67=y,{reset:c,update:p}}const qe=wt();function tt(e,n=!1){e.uniforms.cue67=W,e.uniforms.scan67=Pe,e.uniforms.sweep67=je,e.uniforms.house69=ue,e.uniforms.ovation69=T,e.uniforms.windows69=we;const l=he?.venues[2];!n&&l?.bankShader&&(e.uniforms.relay71=l.relay,e.vertexShader=l.bankShader+e.vertexShader.replace("#include <project_vertex>",`
        #ifdef USE_INSTANCING
          if(relay71.x>.0001&&instanceMatrix[3].z< -4.2){
            vec3 rack71=instanceMatrix[3].xyz;
            if(fill17.b>.01&&(abs(rack71.y-9.41)<.03||abs(rack71.y-11.21)<.03)){
              fill17.rgb=bank71(rack71.xz)*fill17.b;
            }else if(family17==15.&&position.y>8.55&&(abs(rack71.x)>21.||rack71.z< -37.4)){
              // The palette is flat-shaded. Keep all corners of a pane
              // on one circuit, or a diagonal appears during a fade.
              bool side71=abs(rack71.x)>21.;
              vec2 pane71=vec2(side71?rack71.x:position.x,rack71.z);
              float glass71=side71?.157:.203*step(3.219,abs(position.x));
              fill17.rgb+=bank71(pane71)*glass71*relay71.x;
            }
          }
        #endif
        #include <project_vertex>`));const d=n?"floor17":"prism38",i=n?"venue17":"scene38";let o=re?`
      float arch67=smoothstep(24.,36.,length(point67.xz)+point67.y*.32);
      float apron67=smoothstep(12.,20.,-point67.z)*smoothstep(1.,11.,point67.y);
      vec3 violet67=mix(vec3(.637,.81,1.157),vec3(.997,.636,.916),cue67.x);
      outgoingLight*=mix(vec3(.819,.921,1.064),violet67*.62,max(arch67,apron67));
      float ring67=length(point67.xy-vec2(0.,13.4));
      outgoingLight+=apron67*exp(-abs(ring67-6.65)*.471)*mix(vec3(.041,.109,.262),vec3(.281,.061,.096),cue67.x);
    `:`
      if(room67>1.5){
        if(abs(point67.x)>17.49&&point67.y<6.89){
          vec2 loc67=point67.z>0.?(point67.x>0.?scan67.xy:scan67.zw):(point67.x>0.?sweep67.xy:sweep67.zw);
          vec2 ink67=(point67.zy-loc67)*vec2(.71,.517);
          float range67=dot(ink67,ink67);
          float depth67=smoothstep(17.49,19.61,abs(point67.x));
          float pass67=depth67*(1.-smoothstep(.32,1.91,range67));
          vec3 n67=mat3(viewMatrix)*normalize(vec3(-sign(point67.x)*2.,6.61-point67.y,-ink67.x));
          float dot67=max(.0,dot(normal,n67));
          float wet67=pow(max(.0,dot(reflect(-n67,normal),normalize(vViewPosition))),14.)*(1.-roughnessFactor);
          outgoingLight+=pass67*vec3(.99,.718,.437)*(.038+.87*dot67*diffuseColor.rgb+.243*wet67);
        }
      }else if(room67>.5){
        // Warm spill from the service counters, limited to the two
        // facades and the front steps. A receipt lights the press below.
        vec2 sill69=vec2(abs(point67.x)-18.24,point67.z+.263);
        if(abs(sill69.x)<5.73&&abs(sill69.y)<6.2&&point67.y<5.46){
          float y69=point67.y;
          float fall69=(1.-smoothstep(3.971,5.73,abs(sill69.x)))*
            (1.-smoothstep(.719,6.19,abs(sill69.y)))*(1.-smoothstep(3.17,5.46,y69));
          float counter69=point67.x<0.?windows69.x:windows69.y;
          float slats69=.837+.163*cos(sill69.x*4.03);
          vec3 bulb69=mix(vec3(1.,.521,.154),vec3(.739,.919,.91),step(point67.x,0.)*.714);
          outgoingLight+=bulb69*(.039+.729*diffuseColor.rgb)*fall69*counter69*slats69;
        }else if(abs(point67.x)<3.1&&point67.y<2.82){
          bool south69=point67.z>7.8;
          vec3 pos69=point67-(south69?vec3(-1.29,1.397,14.21):vec3(0.,1.41,2.913));
          float flash69=(south69?windows69.z:windows69.w)*(1.-smoothstep(.19,4.969,dot(pos69,pos69)));
          outgoingLight+=vec3(1.,.579,.221)*flash69*(.077+.993*diffuseColor.rgb);
        }
        vec2 hub67=point67.xz+vec2(0.,3.8);
        float r67=length(hub67);
        if(r67<11.5&&point67.y<5.2){
          float sector67=atan(hub67.x,hub67.y+.00001)*11.-cue67.x;
          float gobo67=.5+.5*cos(sector67);
          float fan67=smoothstep(4.1,6.5,r67)*(1.-smoothstep(6.3,11.5,r67))*(1.-smoothstep(2.,5.2,point67.y));
          float lamp67=fan67*(.17+.62*gobo67*gobo67+.14*cos(2.*sector67))*(.81+cue67.y);
          outgoingLight+=vec3(1.,.484,.171)*lamp67*(.038+.284*diffuseColor.rgb+.069*(1.-roughnessFactor));
        }
      }else{
        float row67=smoothstep(30.2,37.62,length(point67.xz));
        outgoingLight*=1.-row67*(.11+.178*cue67.x+.32*cue67.w);
        if(row67>.01&&point67.y>1.7&&(house69.y>0.||ovation69.z<3.26)){
          float rise69=0.;
          if(ovation69.z<3.26){
            float gap69=1.-dot(normalize(point67.xz),ovation69.xy);
            float age69=ovation69.z-.613*gap69-.021*point67.y;
            rise69=ovation69.w*smoothstep(.0,.312,age69)*(1.-smoothstep(.537,1.514,age69));
          }
          float box69=row67*(1.-smoothstep(14.6,19.1,point67.y))*(1.-cue67.w);
          vec3 dusk69=mix(vec3(.541,.737,1.14),vec3(.953,.676,.991),house69.z);
          outgoingLight*=mix(vec3(1.),dusk69,house69.y*box69);
          vec3 answer69=mix(vec3(1.,.588,.281),dusk69,house69.y);
          outgoingLight+=answer69*(.023+.369*diffuseColor.rgb)*box69*rise69*(1.-.68*cue67.x);
        }
        float rear67=smoothstep(19.47,27.,-point67.z);
        outgoingLight*=mix(vec3(1.),vec3(.63,.71,.94),rear67*(.66+.29*cue67.x));
      }
    `;!re&&!n&&(o+=`
      if(room67<.5&&family17==2.&&house69.y>.001&&abs(point67.z+19.96)<.619&&
        abs(point67.x)<13.28&&point67.y>4.93&&point67.y<20.73){
        vec2 screen69=point67.xy-vec2(0.,12.786);
        vec2 uv69=screen69*vec2(.198,.198);
        float r69=length(uv69);
        float beam69=1.-smoothstep(.663,1.56,r69);
        float tilt69=house69.z*.328+.031*house69.w;
        float sn69=sin(tilt69),cs69=cos(tilt69);
        vec2 p69=mat2(cs69,-sn69,sn69,cs69)*uv69;
        float cover69=length(p69-vec2(.239,.186));
        float crescent69=max(r69-.694,.594-cover69);
        float face69=1.-smoothstep(-.013,.008,crescent69);
        float border69=1.-smoothstep(.003,.016,abs(r69-.833));
        vec2 star69=abs(p69-vec2(.142,.069));
        float spike69=1.-smoothstep(.031,.063,min(star69.x,star69.y)+.216*max(star69.x,star69.y));
        vec2 orbit69=abs(p69-vec2(.446,.287));
        float glint69=1.-smoothstep(.016,.039,min(orbit69.x,orbit69.y)+.279*max(orbit69.x,orbit69.y));
        float light69=.374*face69+.212*border69+.413*spike69+.314*glint69;
        float soft69=(.751+.21*metal17.b)*(.57+.43*abs(normal.z));
        float dim69=house69.y*(1.-.661*cue67.x)*(1.-cue67.w);
        vec3 sky69=mix(vec3(.451,.717,1.),vec3(.906,.581,1.),house69.z);
        vec3 ink69=mix(sky69,vec3(1.,.834,.533),.414*house69.w);
        outgoingLight+=ink69*(light69+.126*beam69)*soft69*dim69*(.739+.261*house69.w);
      }
    `),e.fragmentShader=`uniform vec4 cue67,scan67,sweep67,house69,ovation69,windows69;
`+e.fragmentShader.replace("#include <opaque_fragment>","vec3 point67="+d+";float room67="+i+`;
`+o+`
#include <opaque_fragment>`)}function Ae(e,n,l,d){const i=document.createElement("canvas");i.width=e,i.height=n;const o=i.getContext("2d");o.lineCap=o.lineJoin="round",d(o);const u=new a.CanvasTexture(i);return u.colorSpace=a.SRGBColorSpace,u.name=l,u.anisotropy=4,u}function We(e,n,l){e.save(),e.strokeStyle=e.fillStyle=l,e.lineWidth=5;const d=(i,o=!1)=>{const u=new Path2D(i);o?e.fill(u):e.stroke(u)};e.beginPath(),e.arc(0,0,149,0,J),e.stroke();for(let i=0;i<24;i++)e.beginPath(),e.moveTo(0,-155),e.lineTo(0,i%3===0?-173:-160),e.stroke(),e.rotate(J/24);if(n){d("M -113 7 C -74 11 -38 7 7 43 C 65 78 105 42 65 2 C 21 -38 -5 -104 55 -111 Q 83 -108 101 -70 Q 82 -82 68 -82 C 25 -97 52 -43 85 -8 C 163 93 26 114 -48 68 Q -75 56 -113 7 Z",!0),d("M 45 51 C -9 56 -80 -85 -94 -73 C -102 -18 -38 43 9 56 M 35 51 Q 10 42 -45 -80 Q -66 -59 -13 15 M 32 48 C 6 11 4 -18 3 -48 Q -9 -37 4 -8");for(let i=0;i<3;i++)e.beginPath(),e.moveTo(-86+15*i,91+12*i),e.lineTo(86-15*i,91+12*i),e.stroke()}else{d("M 5 -119 A 119 119 0 1 0 111 48 A 93 93 0 1 1 5 -119 Z",!0);for(const[i,o,u]of[[44,-51,26],[4,22,17],[90,-17,12],[-17,-36,7]])e.save(),e.translate(i,o),e.scale(u,u),d("M 0 -1 L .21 -.22 L .81 0 L .19 .17 L 0 1 L -.16 .2 L -.82 0 L -.19 -.22 Z",!0),e.restore()}e.restore()}function Mt(){return Ae(1024,1024,"Printed satin · swan and moon",e=>{for(let n=0;n<2;n++){const l="#d7ab63",d="#fff1c2";e.save(),e.translate(512*n,0);const i=e.createLinearGradient(0,0,0,1024);i.addColorStop(0,n?"#133e50":"#772338"),i.addColorStop(.6,n?"#1d5263":"#9e2a36"),i.addColorStop(1,n?"#102431":"#421323"),e.fillStyle=i,e.fillRect(0,0,512,1024);for(const o of[19,32,54])e.lineWidth=o===32?8:3,e.strokeStyle=l,e.beginPath(),e.moveTo(o,963-o),e.lineTo(o,28),e.lineTo(512-o,28),e.lineTo(512-o,963-o),e.lineTo(256,826-o),e.closePath(),e.stroke();for(let o=0;o<42;o++)e.strokeStyle="rgba(241,193,99,.1)",e.lineWidth=2,e.beginPath(),e.moveTo(256,718),e.lineTo(70+o*9,51),e.stroke();e.save(),e.translate(256,352),We(e,!n,d),e.restore(),e.fillStyle=d,e.textAlign="center",e.font="bold 109px Georgia,serif",e.fillText("A17",256,690),e.font="bold 30px Georgia,serif",e.fillText(n?"LA LUNE":"LE CYGNE",256,755),e.fillStyle=l;for(let o=0;o<13;o++){const u=o===6?7:3.1;e.beginPath(),e.arc(103+25.5*o,99+23*Math.sin(K*o/12),u,0,J),e.fill()}for(let o=0;o<576;o++)e.fillStyle=o%2?"rgba(20,15,28,.31)":"rgba(178,157,114,.19)",e.fillRect(12+487*V(),1024*V(),1.2+3.52*V(),1+12*V());e.restore()}})}function kt(e){const n=Mt(),l=E(),d=[],{pitch:i,leaf:o,gilt:u,copper:z,honey:h}=oe;for(const m of[-1,1]){const t=m*18.24,c=-3.47;l.rod(i,[t,6.18,c],[t,10.37,c],.104,.056),l.ball(z,[t,10.41,c],.142),l.ball(h,[t,10.56,c],.089);for(const y of[-1,1]){const p=t+y*1.26;l.rod(o,[t,9.839,c],[p+1.061*y,9.839,c],.049,.034),l.ball(u,[p+1.061*y,9.839,c],.114),l.bead(z,[[t,8.53,c],[t+.327*y,9.23,c],[p,9.818,c]],.042,11);for(const r of[-.581,0,.581])l.rod(u,[p+r,9.84,c],[p+r,9.66,c],.029);d.push([p,8.271,c+.023])}}F(e.world,l.bake("Twin playbill masts"));const v=new a.PlaneGeometry(1.51,2.81,12,18),S=v.attributes.position;for(let m=0;m<S.count;m++){const t=v.attributes.uv.getX(m),c=v.attributes.uv.getY(m),y=.43*Math.max(0,1-Math.abs(t-.5)*2);S.setY(m,S.getY(m)+(y+(V()-.5)*.128)*(1-O(c,0,.263)))}const D=new a.MeshStandardMaterial({map:n,side:a.DoubleSide,roughness:.731,metalness:.074});D.onBeforeCompile=m=>{m.uniforms.clock67=I,m.vertexShader=`uniform float clock67;
`+m.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
          vMapUv.x=.5*(.008+.984*vMapUv.x+step(.0,instanceMatrix[3].x));`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          float wind67=instanceMatrix[3].x*.719;
          float hem67=1.-uv.y;
          float warp67=uv.x*15.7+hem67*3.39+wind67-clock67*2.34;
          float travel67=hem67*4.72-clock67*2.69+wind67;
          float swell67=.57+.41*sin(travel67);
          float pleat67=.053+.119*hem67*swell67;
          objectNormal=normalize(objectNormal+vec3(-pleat67*9.34*cos(warp67),.189*cos(travel67)*hem67,0.));`).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.z+=hem67*(.28*swell67+pleat67*sin(warp67));
          transformed.x+=hem67*(.112+.263*sin(travel67*.67)+.064*cos(warp67*.741));
          transformed.y+=hem67*hem67*(.107*swell67+.049*cos(warp67));`),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*(.161+.42*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.74));
        #include <opaque_fragment>`)},v.name="Weathered playbills";const U=F(e.world,v,d.length,D);d.forEach((m,t)=>ne(U,t,...m))}function zt(){const e=Ae(2112,112,"Carousel negative · gallop",n=>{for(let l=0;l<11;l++){n.save(),n.translate(96+192*l,61),n.fillStyle="#32232a",n.fillRect(-96,-61,192,112),n.strokeStyle="#be874e",n.lineWidth=1.7,n.strokeRect(-89,-51,178,93);for(let i=-4;i<=4;i++)for(const o of[-58,45])n.fillStyle="#edb577",n.fillRect(-3.5+18*i,o,7,3.5);const d=l*J/11;n.translate(0,-6+3.7*Math.cos(d*2)),n.rotate(.058*Math.cos(d)),n.strokeStyle=n.fillStyle="#ffdd95",n.lineWidth=5;for(const i of[-1,1])for(const o of[-1,1]){const u=d+(o===1?0:K)+1.33*i,z=i*24,h=.761*Math.sin(u),v=.76*Math.cos(u);n.beginPath(),n.moveTo(z,0),n.lineTo(z+16*h,17-5*v),n.lineTo(z+26*h-7*v,34-6*v),n.stroke()}n.fill(new Path2D("M -34 -8 Q -19 -15 2 -10 Q 13 -12 24 -30 L 31 -43 L 34 -34 L 41 -37 L 54 -19 Q 55 -11 46 -13 L 34 -17 Q 33 -1 27 6 Q 20 12 4 8 L -15 8 Q -39 16 -34 -8 Z")),n.beginPath(),n.moveTo(-33,-5),n.quadraticCurveTo(-43,-14,-61,-5+8*Math.sin(d)),n.stroke(),n.restore()}});return e.wrapS=a.RepeatWrapping,e.repeat.x=2,e}function St(e){const{blue:n,leaf:l,gilt:d,steel:i,plum:o,pitch:u}=oe,z=E(),h=E(),v=.277,S=Math.cos(v),D=Math.sin(v),U=.165,m=(r,s)=>[r,1.181+s*S,.597+s*D];for(const r of[-1,1]){const s=r*U;z.bead(n,[[r*.321,1.412,.366],[r*.307,1.414,.573],[r*.262,1.411,.649],m(s,.231)],.027,7),z.rod(l,m(s,.161),m(s,.261),.042,.034,9),z.rod(d,m(s,.164),m(s,.186),.045,.045,9),z.rod(u,m(s,.157),m(s,.164),.027,.027,8),z.ball(d,[r*.302,1.416,.598],.034,7)}h.rod(i,[0,.029,0],[0,.28,0],.014,.014,8),h.rod(l,[0,.018,0],[0,.065,0],.033,.021,10),h.rod(o,[0,0,0],[0,.021,0],.026,.032,10),h.rod(d,[0,.277,0],[0,.296,0],.026,.022,8);const t=te(F(e.world,z.bake("A17 · cancelling press"),2)),c=te(F(e.world,h.bake("Paired ticket punches"),4)),y=[e.inbox,e.press].map((r,s)=>{r.updateMatrix(),t.setMatrixAt(s,r.matrix);const x={value:new a.Vector2},C=r.getObjectByName("Ribbon17").material,w=C.onBeforeCompile;return C.customProgramCacheKey=()=>"A17 / serial & counterfoil",C.onBeforeCompile=M=>{w(M),M.uniforms.ink69=x,M.fragmentShader=`uniform vec2 ink69;
`+M.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 q69=(vMapUv-vec2(.5,.855))*vec2(.423,.722);
          float marked69=q69.x<0.?ink69.x:ink69.y;
          q69.x=abs(q69.x)-.165;
          float d69=length(q69);
          float aa69=.43*fwidth(d69);
          if(marked69>.5&&d69<.009)discard;
          float edge69=1.-smoothstep(.0006,.0024+aa69,abs(d69-.017));
          float bite69=1.-smoothstep(.01,.013+aa69,d69);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.194,.018,.033),marked69*max(edge69,bite69));
        `)},{printer:r,ink:x,travel:[-1,-1]}}),p=new a.Matrix4;return c.instanceMatrix.setUsage(a.DynamicDrawUsage),c.boundingSphere=new a.Sphere(q(-.61,1.39,8.57),6.34),c.visible=!1,r=>{c.visible=!0;for(let w=0;w<2;w++){const{index:M,changed:f}=e.cues59[w],k=r.time-f,b=O(k,0,.246)*(1-O(k,.512,1.387)),A=M===1||M===2?.621:M===3?.456:.041;we.value.setComponent(w,A+.549*b)}const s=e.passAge,x=r.time-Math.max(r.placed58[0],r.placed58[1]);we.value.z=.803*O(s,.013,.461)*(1-O(s,1.403,2.25)),we.value.w=r.focus==="press"?.484:.865*O(x,.063,.477)*(1-O(x,1.173,2.116));let C=!1;for(let w=0;w<2;w++){const{printer:M,ink:f,travel:k}=y[w];for(let b=0;b<2;b++){const A=w?r.time-r.placed58[b]:e.passAge,G=!w||!!(r.punched&1<<b),g=A-(b&&(!w||r.placed58[0]===r.placed58[1])?.112:0),_=G?Z(g,.884,1.019)*(1-Z(g,1.078,1.286)):0;if(f.value.setComponent(b,G&&g>=1.012?1:0),k[b]===_)continue;C=!0,k[b]=_;const j=.093*(1-_);L.position.set((2*b-1)*U,1.181+j*S,.597+j*D),L.scale.setScalar(1),L.rotation.set(v,0,0),L.updateMatrix(),p.multiplyMatrices(M.matrix,L.matrix),c.setMatrixAt(2*w+b,p)}}C&&(c.instanceMatrix.needsUpdate=!0)}}function Ct(e){const{pitch:n,blue:l,jade:d,leaf:i,ivory:o,honey:u,copper:z,steel:h,gilt:v}=oe,S=E(),D=E(),U=E(),m=E(),t=new a.Group;t.position.z=-3.8,e.world.add(t),t.name="The swan procession";for(const[f,k,b,A]of[[5.84,5.234,.072,l],[5.837,5.274,.034,i],[5.817,5.7,.057,i],[5.767,5.732,.029,u],[5.412,5.739,.087,d]])S.ring(A,[0,k,0],f,b,[K/2,0,0],98);for(let f=0;f<22;f++){const k=Math.sin(f*J/22),b=Math.cos(f*J/22);S.rod(z,[5.42*k,5.237,5.42*b],[5.42*k,5.691,5.42*b],.052,.063),S.rod(l,[5.42*k,5.691,5.42*b],[5.78*k,5.691,5.78*b],.046)}F(t,S.bake("Crown rail"));const c=zt(),y=et(t,new a.CylinderGeometry(5.807,5.807,.431,132,1,!0),new a.MeshStandardMaterial({map:c,emissiveMap:c,emissive:16765588,emissiveIntensity:.39,metalness:.273,roughness:.518,side:a.DoubleSide}),"The backwards race");y.position.y=5.464,D.rod(l,[-.5,.034,0],[.5,.034,0],.097,.094);for(const f of[-1,1])D.ball(i,[f*.48,.027,.045],.131,8);D.rod(v,[0,.034,0],[0,.39,0],.082,.059);const p=F(t,D.bake("Swan carriages"),11);U.ball(o,[0,.363,0],[.558,.246,.218],16,[0,0,-.059]),U.ball(i,[-.319,.277,0],[.346,.156,.174],11,[0,0,-.142]);const r=[[.28,.313,0],[.399,.498,0],[.341,.813,0],[.422,1.053,0],[.561,1.079,0],[.653,.968,0]];U.bead(o,r,.079,16),U.bead(i,r.map(([f,k])=>[f-.041,k+.041,.026]),.042,15),U.ball(o,[.656,.961,0],[.117,.106,.093],9,[0,0,-.47]),U.ball(n,[.678,.978,.083],.024,6),U.rod(z,[.718,.919,0],[.845,.786,0],.063,.009);for(let f=0;f<3;f++)U.feather(f===0?i:o,[-.319,.322,.036*f],[0,0,1.27-.237*f],.684-.09*f,.124,.049);for(let f=0;f<6;f++)m.feather(f===0?v:f%2?h:o,[.239-f*.044,.34,.106+f*.017],[0,0,.41+.207*f],.697+.167*Math.sin(f*.671),.094,.074,-.083);m.ball(i,[.189,.348,.238],.106),m.ball(u,[.198,.352,.324],.047,7);const s=F(t,U.bake("Eleven swans"),11),x=F(t,m.bake("Counterweighted pinions"),11);for(let f=0;f<11;f++)ne(p,f,5.42*Math.sin(J*f/11),5.788,5.42*Math.cos(J*f/11),0,J*f/11);for(const f of[s,x])f.instanceMatrix.setUsage(a.DynamicDrawUsage),f.boundingSphere=new a.Sphere(q(0,6.41,0),6.39);kt(e);const C=St(e);Se(1,f=>{e.turn.rotation.y=-.096*f,e.ponies(f,0),M(f,0)},e.turn,t);let w=-1;return function(k,b){const A=k.time,G=1-O(A-k.returnedAt,.163,1.84);k.placed58&&C(k);const g=k.guest?.hp>0;W.value.set(e.turn.rotation.y*11,G*.948,0,g?1:0),A<w&&(c.offset.x=0),w=A,M(A,G),ae.intensity=pe(ae.intensity,1127+177*G,6.4,b),X.intensity=pe(X.intensity,599+(k.east?297:0)+87*G,3.96,b),Y.intensity=pe(Y.intensity,1043+(k.west?373:0)+137*G,3.96,b)};function M(f,k){t.rotation.y=-e.turn.rotation.y*.693,c.offset.x=Math.floor(f*8.47)%11/11;for(let b=0;b<11;b++){const A=J*b/11,G=.723+.277*k,g=G*Math.cos(f*2.17+A*3),_=G*Math.sin(f*2.17+A*3),j=5.42*Math.sin(A),B=5.42*Math.cos(A);ne(s,b,j,5.866+.07*_,B,0,A,.067*g),ne(x,b,j,5.866+.077*_,B,.196+.297*g,A,.078*_)}s.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=!0}}const ot=Ze===1?Ct(he.venues[1]):null;function At(e){const n=Ae(1536,1024,"Back of scenery · inventory",t=>{for(let c=0;c<2;c++){t.save(),t.translate(0,512*c);const y=c?"#d7b490":"#e4cfaa",p=c?"#552e32":"#153e46";t.fillStyle=p,t.fillRect(0,0,1536,512),t.strokeStyle=t.fillStyle=y,t.lineWidth=8,t.strokeRect(28,28,1480,456),t.lineWidth=2,t.strokeRect(45,45,1446,422),t.save(),t.translate(273,254),We(t,c===0,y),t.restore(),t.fillRect(490,77,4,358),t.textAlign="left",t.font="bold 237px Georgia,serif",t.fillText("A 17",555,331),t.font="bold 42px Georgia,serif",t.fillText(c?"LA LUNE   /   02":"LE CYGNE   /   01",559,407),t.font="bold 47px Georgia,serif",t.fillText("Nº  3117",1162,169),t.font="bold 54px SimSun,serif",t.fillText("巡  游  团",1167,309);for(let r=0;r<27;r++)t.fillRect(1165+9*r,361,2+5*V(),35);t.fillRect(1162,206,243,3);for(let r=0;r<8;r++)t.fillRect(555+63*r,92,51,16);for(let r=0;r<140;r++){const s=V()*1536,x=V()*512,C=.77+V()**3*13.7,w=7+184*V();t.fillStyle=r%3===0?"rgba(129,98,75,.37)":"rgba(17,23,36,.24)",t.fillRect(s,x,C,w)}for(let r=0;r<3021;r++){const s=V()*1536,x=V()*512;t.fillStyle=r%4===0?"#775240":p,t.fillRect(s,x,1.73+13*V(),.42+4.363*V())}t.restore()}}),l=[];for(const[t,c]of[[1.78,0],[-36.89,0],[-.233,K],[37.22,K]])for(const y of[-1,1])l.push([y*8.58,5.923,t,c]);const d=new a.MeshStandardMaterial({map:n,metalness:.456,roughness:.671});d.onBeforeCompile=t=>{t.uniforms.relay71=e.relay;const c=`varying vec2 board71; varying vec3 hoods71;
`;t.vertexShader=e.bankShader+c+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec2 wall71=instanceMatrix[3].xz;
        // The two travelling flats swap sides behind the gate.
        vMapUv.y=.5*(.011+.978*vMapUv.y+step(wall71.x*sign(wall71.y),0.));
        board71=uv;
        hoods71=vec3(0.);
        if(wall71.y<0.){
          float drop71=wall71.x<0.?relay71.y:relay71.z;
          hoods71=bank71(wall71)*(.16*relay71.x+.817*drop71);
        }`),t.fragmentShader=c+t.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 dist71=vec2((abs(board71.x-.5)-.313)*3.,1.04-board71.y);
        float pool71=1.-smoothstep(.051,1.46,dot(dist71,dist71));
        outgoingLight+=diffuseColor.rgb*(vec3(.229,.193,.134)+hoods71*pool71);
        #include <opaque_fragment>`)};const i=new a.PlaneGeometry(7.71,2.569);i.name="Backlot stamps";const o=F(e.world,i,l.length,d),u=E(),{leaf:z,tin:h,pitch:v,copper:S,honey:D,steel:U}=oe;u.part(new a.BoxGeometry(7.84,2.69,.167),h,[0,0,-.118]);for(const t of[-1,1]){u.rod(S,[-3.84,1.294*t,.017],[3.84,1.294*t,.017],.034);for(const c of[-1,1]){u.rod(z,[3.652*t,1.158*c,-.04],[3.652*t,1.158*c,.067],.056,.072,6);const y=3.891*t;u.rod(v,[y,c*.411,-.122],[y,c*1.521,-.086],.048)}u.bead(v,[[3.44*t,-1.303,-.036],[2.27*t,-1.77,.019],[.831*t,-1.284,.062]],.026,13),u.bead(v,[[3.44*t,-1.293,-.04],[2.77*t,-1.585,.034],[1.677*t,-1.284,.014]],.022,12),u.rod(U,[2.41*t,1.314,-.052],[2.41*t,1.61,.48],.036),u.rod(v,[2.41*t,1.641,.44],[2.41*t,1.411,.42],.124,.261,9),u.ball(D,[2.41*t,1.392,.42],[.181,.097,.181],8)}const m=F(e.world,u.bake("Salvaged marquee cases"),l.length);l.forEach(([t,c,y,p],r)=>{ne(m,r,t,c,y,0,p),ne(o,r,t,c,y,0,p)})}function Ut(e){const n=[],l=[];for(let u=0;u<1872;u++){const z=u%2===0?-1:1,h=u%4<2?1:-1;u%5===0?n.push((V()-.56)*18.6,1.21+V()*6.73,V()*70-35):n.push(z*(18.57+2.34*V()),.39+V()*5.82,h*(.77+V()*34.61)),l.push(.133+.867*V())}const d=new a.BufferGeometry;d.setAttribute("position",new a.Float32BufferAttribute(n,3)),d.setAttribute("grainSize67",new a.Float32BufferAttribute(l,1));const i={value:new a.Vector4},o=te(new a.Points(d,new a.ShaderMaterial({uniforms:{clock67:I,scan67:Pe,sweep67:je,chair67:i},transparent:!0,depthWrite:!1,blending:a.AdditiveBlending,vertexShader:`
        uniform float clock67;uniform vec4 scan67,sweep67,chair67;
        attribute float grainSize67;varying vec4 tint67;
        void main(){
          vec3 p=position;
          float seed=p.y*17.1+grainSize67*12.84;
          float u=clock67*(.52+.13*grainSize67)+seed;
          p.z+=.184*sin(u+.27*p.y)+.122*sin(u*1.93);
          p.x+=.081*cos(u*1.64)+.113*sin(u+.3);
          p.y+=.212*cos(u*.73+.14*p.x);
          float power=0.;
          if(abs(p.x)>17.){
            vec2 end67=p.z>0.?(p.x>0.?scan67.xy:scan67.zw):(p.x>0.?sweep67.xy:sweep67.zw);
            vec3 ray=vec3(1.337,end67.y-6.363,0.);
            vec3 d=vec3(abs(p.x)-18.49,p.y-6.363,p.z-end67.x);
            float v=dot(d,ray)/dot(ray,ray);
            float r=length(d-v*ray);
            power=smoothstep(.0,.21,v)*(1.-smoothstep(.91,1.28,v))*
              (1.-smoothstep(.16,.33+1.22*max(0.,v),r));
          }else{
            vec3 dist=p-chair67.xyz;dist.y*=.476;
            power=(1.-smoothstep(.87,3.44,length(dist)))*(.641+.374*chair67.w);
          }
          vec4 eye=modelViewMatrix*vec4(p,1.);
          float range67=smoothstep(1.4,3.19,-eye.z)*(1.-smoothstep(23.,38.,-eye.z));
          tint67=vec4(1.,.774,.471,power*range67*(.093+.319*grainSize67));
          if(tint67.a<.0001){gl_Position=vec4(0.,0.,2.,1.);gl_PointSize=1.;return;}
          gl_PointSize=clamp((16.+19.*grainSize67)/max(1.,-eye.z),1.,3.6);
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`varying vec4 tint67;
        void main(){
          vec2 d=gl_PointCoord-.5;
          float a=tint67.a*(1.-smoothstep(.007,.238,dot(d,d)));
          gl_FragColor=vec4(tint67.rgb,a);
        }`})));return o.name="Roving inspection · dust",e.world.add(o),Se(2,null,o),(u,z)=>{const h=ee();if(o.visible=h>0,!o.visible)return;d.setDrawRange(0,h>1?1872:943);const v=e.dolly.position;i.value.set(v.x,2.18+(u.hoist||0),v.z,be(u.velocity||0,0,1))}}function Dt(e,n){const{tin:l,copper:d,steel:i,gilt:o,blue:u,leaf:z}=oe,h=E(),v=E(),S=.184;h.rod(l,[-.183,0,0],[.183,0,0],S,S,12);for(const c of[-1,1])h.rod(d,[c*.167,0,0],[c*.216,0,0],.224,.224,12),h.rod(i,[c*.206,0,0],[c*.244,0,0],.139,.083,8),h.rod(o,[c*.221,0,.057],[c*.221,0,.196],.027,.021,6);v.rod(u,[0,.061,0],[0,.21,0],.076,.036),v.rod(z,[0,.042,0],[0,.089,0],.081,.081),v.rod(d,[0,.149,0],[0,.189,0],.061,.054),v.bead(i,[[0,.095,0],[0,.033,0],[.051,-.018,0],[.13,-.011,0],[.133,.044,0]],.026,8),v.rod(o,[-.04,.012,0],[.041,.012,0],.031,.031,6);for(const{d:c,top:y}of e.lift)for(const p of[-1,1]){const r=y.x+p*.273,s=y.z+c*S;n.rod(u,[r,y.y-.022,s],[r,11.594,s],.062,.041,7),n.rod(i,[r-p*.066,y.y,s],[r+p*.061,y.y,s],.044,.048,7)}const D=te(F(e.world,h.bake("Chair lift · windlasses"),4)),U=te(F(e.world,v.bake("Chair lift · spring catches"),4));for(const c of[D,U])c.instanceMatrix.setUsage(a.DynamicDrawUsage),c.boundingSphere=new a.Sphere(q(0,6.33,-33.16),5.97),c.visible=!1;let m=0,t=-1;return()=>{const{lock:c,approach:y}=e.pickup,p=e.dolly.position.z<-15.2;U.visible=p,D.visible=p&&ee()>0;const r=e.lift[0].stop.y;if(!(!p||m===r&&t===c)){m=r,t=c;for(let s=0;s<4;s++){const{top:x,stop:C,k:w,d:M}=e.lift[s],f=(x.distanceTo(C)-.31)/S;ne(D,s,x.x,x.y,x.z+M*S,-M*f),ne(U,s,C.x,C.y,C.z,0,w<0?0:K,(1-c)*y*w*.483)}D.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=!0}}}function _t(e){const n=Ut(e);At(e);const l=E(),d=E(),i=E(),{blue:o,tin:u,pitch:z,copper:h,leaf:v,steel:S,honey:D}=oe;for(const g of[-1,1])for(const _ of[-1,1]){for(const j of[-1,1])l.rod(j===1?u:S,[(18.49+j*.189)*g,6.784,2.21*_],[(18.49+j*.189)*g,6.784,35.339*_],.054);for(let j=0;j<5;j++){const B=(2.87+7.926*j)*_;l.rod(u,[18.26*g,6.849,B],[21.42*g,6.849,B],.103),l.rod(o,[18.71*g,6.849,B],[21.42*g,8.11,B],.067),l.rod(h,[18.32*g,6.849,B-.135],[18.32*g,6.849,B+.135],.163,.163,9)}}const U=Dt(e,l);F(e.world,l.bake("Inspection gallery · twin rails")),d.part(new a.BoxGeometry(.672,.211,1.131),o,[0,-.144,0]);for(const g of[-1,1]){for(const _ of[-1,1])d.rod(S,[g*.092,.117,_*.346],[g*.276,.117,_*.346],.149,.149,12),d.rod(h,[g*.276,.117,_*.346],[g*.34,.117,_*.346],.084,.084,8);d.rod(v,[g*.274,.089,.32],[g*.274,-.367,-.16],.047),d.rod(u,[g*.193,-.17,.17],[g*.239,-.33,0],.097)}d.ball(z,[0,-.421,0],[.29,.223,.27]),i.rod(u,[0,0,-.17],[0,0,.193],.176,.284,14),i.rod(h,[0,0,.199],[0,0,.416],.242,.393,14),i.ring(S,[0,0,.42],.397,.031,void 0,14),i.ball(D,[0,0,.416],[.331,.331,.087],12);for(let g=-1;g<=1;g++)i.rod(z,[.151*g,-.32,.491],[.151*g,.32,.491],.012,.012,5);const m=F(e.world,d.bake("Inspection trolleys"),4),t=F(e.world,i.bake("Chair inspection · lamps"),4),c=new a.ShaderMaterial({uniforms:{clock67:I,grain67:ve},transparent:!0,depthWrite:!1,side:a.BackSide,blending:a.AdditiveBlending,vertexShader:`varying vec2 u67;varying float edge67;
        void main(){
          vec4 e=modelViewMatrix*instanceMatrix*vec4(position,1.);
          vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
          edge67=abs(dot(n,normalize(e.xyz)));
          u67=uv;gl_Position=projectionMatrix*e;
        }`,fragmentShader:`uniform sampler2D grain67;uniform float clock67;varying vec2 u67;varying float edge67;
        void main(){
          float smoke=texture2D(grain67,u67*vec2(.34,.43)+clock67*vec2(.007,.038)).b;
          float fall=smoothstep(.011,.89,u67.y)*(1.-smoothstep(.84,1.,u67.y));
          gl_FragColor=vec4(1.,.683,.355,fall*smoke*edge67*.329);
        }`}),y=te(F(e.world,new a.CylinderGeometry(.26,1.472,1,16,1,!0),4,c));y.name="Chair inspection · shaft";for(const g of[m,t,y])g.frustumCulled=!1,g.instanceMatrix.setUsage(a.DynamicDrawUsage);const p=[[2.64,13.14,23.9,33.19],[-7.81,-16.17,-24.51,-32.74]],r=[0,1,2,3,2,1,0],s=q(),x=q(),C=q(),w=new a.Color(10337791),M=new a.Color(16768422),f=new a.Color(16750955),k=new a.Color(11983359),b=new a.Color(1582908),A=new a.Color(4796997);return Se(2,g=>G({time:g},0,!0),m,t,y),G;function G(g,_,j=!1){const B=g.time;y.visible=ee()>0,j||U();const{approach:P,reach:R,height:N,lock:se}=e.pickup,le=e.dolly.position,de=2.06+N,ie=g.track===4?1-Z(le.z,-27.2,-14.7):0;for(let H=0;H<4;H++){const De=H%2?-1:1,lt=p[H>>1],ct=B*.191+H*1.411+.193,ft=Math.floor(ct),pt=ft%6,ut=lt[r[pt]],Ft=lt[r[pt+1]],dt=ct-ft,qt=Z(dt,.33,.983),mt=ut+(Ft-ut)*qt,Ye=H<2?mt:a.MathUtils.lerp(mt,-31.38,ie),Wt=2.519+1.795*Math.cos(B*.951+H*1.97),It=.607*Math.sin(dt*J)+.347*Math.sin(B*.81+H*2.3);s.set(18.49*De,6.363,Ye),x.set(19.827*De,Wt,Ye+It);const ze=H<2?0:P;ze>0&&x.lerp(C.set(.386*De,de,le.z-.143),ze);const Et=C.subVectors(x,s).length(),_e=H<2?Pe.value:je.value;if(De===1?(_e.x=x.z,_e.y=x.y-16*ze):(_e.z=x.z,_e.w=x.y-16*ze),ne(m,H,s.x,6.784,Ye),L.quaternion.setFromUnitVectors($e,C.normalize()),L.position.copy(s),L.scale.setScalar(1),L.updateMatrix(),t.setMatrixAt(H,L.matrix),!y.visible)continue;L.quaternion.setFromUnitVectors(Re,C.negate());const ht=1-.611*ze;L.position.lerp(x,.5),L.scale.set(ht,Et,ht),L.updateMatrix(),y.setMatrixAt(H,L.matrix)}if(n(g,_),y.visible&&(y.instanceMatrix.needsUpdate=!0),m.instanceMatrix.needsUpdate=t.instanceMatrix.needsUpdate=!0,j)return;const $=1-O(e.dolly.position.z,-7.44,6.32),ke=!!(g.guest&&g.guest.hp>0&&g.guest.kind==="Dirge");W.value.x=pe(W.value.x,ke?1:0,2.6,_),X.intensity=1364+$*479,ae.intensity=1376-263*$,Y.position.z=27.3-47.23*$,Y.position.x=10+4.61*$,Y.target.position.z=25.8-46.1*$,Y.target.position.x=3.12-2.91*$,Y.intensity=1442-246*$+313*W.value.x;const ce=e.relay.value,ge=Z(g.hoist||0,.122,8.54);X.target.position.set(0,1+10.59*P,-21.7-11.46*P),X.angle=1.12-.837*P,X.color.copy(f).lerp(k,.446*ce.y*(1-ce.w)).lerp(k,.742*P),Y.color.copy(w).lerp(M,.559*ce.z*(1-ce.w)).lerp(M,P),fe.fog.color.copy(b).lerp(A,ge),fe.fog.density=.016-.0058*ge,Y.position.x-=7.64*ie,Y.position.z-=6.43*ie,Y.target.position.y=1+(de-1)*P,Y.target.position.z=a.MathUtils.lerp(Y.target.position.z,le.z,P),Y.angle=.89-.594*P,Y.intensity*=1-.271*R+.108*se,X.intensity*=1-.583*R,ae.intensity*=1-.417*R}}const nt=Ze<3?_t(he.venues[2]):null;function Pt(){const e=E(),{leaf:n,plum:l,steel:d,gilt:i,honey:o}=oe;e.feather(n,[0,.11,0],[0,0,0],8.62,.509,.156,0,11),e.feather(l,[0,.51,.081],[0,0,0],7.91,.378,.159,0,10),e.rod(n,[0,.04,.088],[0,.04,.369],.169,.169,8),e.rod(i,[0,.04,.213],[0,.04,.261],.192,.192,8),e.rod(d,[0,.04,.128],[0,3.24,.313],.094,.047,7),e.bead(i,[[0,2.89,.313],[0,4.39,.354],[0,6.71,.31],[0,7.963,.231]],.033,7),e.ball(o,[0,7.972,.23],[.079,.182,.073],7);const u=7,z=Xe[0].parent,h=F(z,e.bake("Organ · folding swan stops"),u*2);h.instanceMatrix.setUsage(a.DynamicDrawUsage),h.boundingSphere=new a.Sphere(q(0,11,-4.4),17.44);const v=new a.Color;let S=0,D=-1,U=-1,m=-1,t=-1,c=-1;function y(p,r,s){const x=p.dance?Z(p.motion.beat,.094,1.21):0,C=p.phrase?.length||1,w=p.dance?0:p.open>0?1:.819*be((p.note||0)/C,0,1);S=s?w:pe(S,w,w?7.28:3.19,r);const M=ue.value.x,f=Math.min(T.value.z,1.392);if(!(!s&&c===Q&&Math.abs(S-D)<3e-4&&m===M&&t===f&&U===x)){c=Q,D=S,m=M,t=f,U=x,h.visible=x<.995;for(let k=0;k<2;k++){const b=Xe[k],A=k?1:-1,G=.71+.24*T.value.x*A,g=M*(1-x);if(b.position.x=A*(7.41+.4*Q+.948*g-.323*x),b.position.z=-2.73-.29*g-.533*x,b.rotation.y=-A*(.138+.172*Q+.274*g-.208*x),!h.visible)continue;const _=-A*b.rotation.y,j=b.position.x+A*(.137*Math.cos(_)+.823*Math.sin(_)),B=b.position.z+.137*Math.sin(_)-.823*Math.cos(_);for(let P=0;P<u;P++){const R=P/(u-1),N=k*u+P,se=f-.427*R,le=T.value.w*G*O(se,0,.199)*(1-O(se,.239,.932)),de=x===0?0:Z(p.motion.beat,.094+.21*R,1.01+.197*R),ie=.189+.625*Q+.353*M+.119*S+.081*le,$=Math.max(-.386,.134+.081*g+(R-.5)*ie*(1-.846*de)),ke=1.049+.146*Math.sin(R*K);ne(h,N,j,6.63,B-.217*P,0,0,-A*$,ke);const ce=O(S,(P+.02)/u,(P+.88)/u),ge=(.551+.283*Q+.108*M+.397*le+.318*ce)*(1-.7*de);v.setRGB(ge,ge*(1-.256*M),ge*(1-.11*M)),h.setColorAt(N,v)}}h.visible&&(h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=!0)}}return y({dance:!1,open:0},0,!0),h.instanceColor.setUsage(a.DynamicDrawUsage),y}const at=re?null:Pt();function jt(){const e=[],n=new a.Matrix4,l=q();if(me.traverse(m=>{if(!(!m.isInstancedMesh||m.name!=="StallsFar"))for(let t=0;t<m.count;t++){m.getMatrixAt(t,n),l.setFromMatrixPosition(n);const c=Math.round(Math.atan2(l.x,l.z)*18/K),y=Math.round((l.y-3.06)/5.16),p=.5+.5*Math.cos(c*3.1+y*4.73+.28);if(V()>.112+p*.493||y>1&&p<.53)continue;const r=new a.Sphere(q(l.x,l.y+1.19,l.z),1.39);e.push({m:n.clone(),seed:V(),accent:V(),height:.894+.172*V(),bounds:r})}}),!e.length)return()=>{};for(let m=e.length-1;m>0;m--){const t=Math.floor((m+1)*V());[e[t],e[m]]=[e[m],e[t]]}const d=E(),i=[5784916,0,0],o=[16767652,1,0],u=[5655381,1,1],z=(m,t)=>new a.LatheGeometry(m.map(([c,y])=>new a.Vector2(c,y)),t);d.part(z([[.155,.411],[.132,.603],[.192,.918],[.243,1.037],[.207,1.082],[.061,1.117]],7),i,[0,0,-.041],void 0,[1,1,.677]),d.part(z([[.068,1.088],[.059,1.155],[.116,1.213],[.134,1.321],[.099,1.414],[.001,1.457]],7),o,[0,0,-.006],[.05,0,0],[.803,1,1]),d.part(z([[.211,1.361],[.209,1.377],[.13,1.385],[.115,1.462],[.001,1.477]],8),u,[0,0,-.03],[.034,0,0]);for(const m of[-1,1]){const t=[m*.21,.786,.143];d.rod(i,[m*.179,1.024,-.027],t,.076,.053,5),d.rod([11899769,m*2,0],t,[m*.144,1.031,.299],.045,.036,5),d.ball([16768953,m*2,1],[m*.138,1.068,.31],[.041,.084,.051],5,[.33,0,m*.17])}const h=new a.ShaderMaterial({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{clock67:I,cue67:W,cold67:{value:+re},house69:ue,ovation69:T},vertexShader:`attribute vec3 plate67;
        uniform float clock67,cold67;uniform vec4 cue67,house69,ovation69;varying vec3 hue67;varying vec2 veil67;
        void main(){
          float seed=instanceColor.x*27.61;
          float person=instanceColor.y;
          float x=instanceMatrix[3].x;
          float zone=sin(x*.199+clock67*.83);
          float rise=0.;
          if(ovation69.z<3.32){
            float across=1.-dot(normalize(instanceMatrix[3].xz),ovation69.xy);
            float age=ovation69.z-.613*across-.021*instanceMatrix[3].y-.22*person;
            rise=ovation69.w*smoothstep(.0,.364,age)*(1.-smoothstep(.691,1.534,age));
          }
          float pulse=clamp(cue67.z+.146*zone-.052+.48*rise,0.,1.);
          float clapping=.5+.5*cos(seed+clock67*(10.61+5.32*person));
          float gain=(.08+.92*pulse)*(.53+.47*person);
          float body=plate67.x;
          vec3 p=position;
          if(body==1.){
            float twist=sin(clock67*.91+seed)*.33;
            p.xz=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*p.xz;
            p.z+=.028*cos(seed+clock67*2.67)+pulse*.032;
            if(plate67.y>.5&&person<.471)p=vec3(0.,1.29,.011);
          }else if(abs(body)>1.5){
            float k=sign(body);
            vec3 elbow=vec3(.21*k,.786,.143);
            float turn=k*gain*clapping*.423;
            vec3 rel=p-elbow;
            rel.xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*rel.xy;
            float drop=(1.-gain)*.922;
            rel.yz=mat2(cos(drop),sin(drop),-sin(drop),cos(drop))*rel.yz;
            p=elbow+rel;
          }
          float lift=smoothstep(.5,1.36,p.y);
          p.y=.421+(p.y-.421)*instanceColor.z;
          float stand=smoothstep(.417,.769,p.y)*rise;
          p.y+=stand*(.393+.101*person);
          p.x+=lift*(.046*sin(1.6*clock67+seed)+.093*rise*ovation69.x);
          p.z+=lift*(.062+.137*pulse+.037*sin(clock67*1.1+seed))-.126*stand;
          vec4 pos=modelViewMatrix*instanceMatrix*vec4(p,1.);
          vec3 eye=normalize(-pos.xyz);
          vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);
          float edge=1.-abs(dot(n,eye));
          float exposure67=.24+.188*person+.13*zone+.25*pulse+.237*rise;
          vec3 projection67=mix(vec3(.93,.756,.611),vec3(.536,.688,.98),smoothstep(.24,.7,person)+cold67*.28);
          vec3 dusk69=mix(vec3(.47,.742,1.09),vec3(.969,.561,.902),house69.z);
          projection67=mix(projection67,dusk69,house69.y*.746);
          projection67+=rise*mix(vec3(.46,.244,.121),vec3(.226,.31,.416),house69.y);
          hue67=projection67*(.026+.362*color+edge*edge*.597);
          float die=1.-smoothstep(.03+.41*person,.49+.5*person,cue67.w);
          float old=.892+.108*sin(3.07*clock67+seed);
          float dim=mix(.98-.39*cue67.x,.619,cold67);
          veil67=vec2(p.y,min(.879,exposure67*old*die*dim));
          gl_Position=projectionMatrix*pos;
        }`,fragmentShader:`varying vec3 hue67;varying vec2 veil67;uniform float clock67;
        void main(){
          float thread=sin(veil67.x*87.-clock67*4.);
          float scan=1.-smoothstep(.022,.061,abs(fract(veil67.x*.79-clock67*.113)-.5));
          float alpha=smoothstep(.027,.088,veil67.y)*veil67.y;
          alpha*=1.+.088*thread*(1.-smoothstep(.009,.04,fwidth(veil67.x)));
          gl_FragColor=vec4(hue67*(1.+.19*scan),alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),v=te(F(me,d.bake("The missing audience · balcony projection"),e.length,h)),S=new a.Color,D=new Int32Array(e.length).fill(-1),U=[.32,.61,.87,1].map(m=>Math.round(e.length*m));return v.instanceMatrix.setUsage(a.DynamicDrawUsage),v.setColorAt(0,S),v.instanceColor.setUsage(a.DynamicDrawUsage),v.frustumCulled=!1,v.renderOrder=-2,function(t){const c=W.value.w<.998?U[ee()]:0;let y=0,p=!1;for(let r=0;r<c;r++){const s=e[r];t&&!t.intersectsSphere(s.bounds)||(D[y]!==r&&(D[y]=r,p=!0,v.setMatrixAt(y,s.m),v.setColorAt(y,S.setRGB(s.seed,s.accent,s.height))),y++)}v.count=y,v.visible=y>0,p&&(v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0)}}const st=jt();function Bt(){const e=E(),n=E(),l=[],{blue:d,pitch:i,steel:o,leaf:u,honey:z}=oe;for(const M of[-1,1])for(const[f,k,b]of[[33,-8.3,15.14],[33.5,18.4,11.29]]){const A=M*Math.sqrt(f*f-k*k);l.push(q(A,b,k)),n.rod(i,[A,b,k],[A*1.127,b+.53,k*1.127],.141),n.rod(o,[A,b,k],[A*1.084,b+2.17,k*1.084],.046)}e.rod(d,[0,0,-.531],[0,0,.019],.364,.491,14),e.rod(i,[0,0,.019],[0,0,.336],.491,.361,14);for(const[M,f]of[[.411,-.382],[.488,.043],[.37,.332]])e.ring(u,[0,0,f],M,.041,void 0,16);e.ball(z,[0,0,.341],[.311,.311,.078],12);for(let M=0;M<4;M++){const f=M*K/2;e.part(new a.BoxGeometry(.643,.038,.431),i,[.419*Math.sin(f),.419*Math.cos(f),.52],[0,0,-f])}F(me,n.bake("Rear projection brackets"));const h=F(me,e.bake("Box lanterns"),l.length),v=new a.ShaderMaterial({uniforms:{clock67:I,cue67:W,grain67:ve,house69:ue},side:a.BackSide,transparent:!0,depthWrite:!1,blending:a.AdditiveBlending,vertexShader:`varying vec2 uv67;varying float side67;
        void main(){
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
          vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
          side67=abs(dot(n,normalize(eye.xyz)));
          uv67=uv;gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`varying vec2 uv67;varying float side67;uniform sampler2D grain67;uniform vec4 cue67,house69;uniform float clock67;
        void main(){
          float u=uv67.y;
          float film=texture2D(grain67,uv67*vec2(.33,.48)+clock67*vec2(.002,.014)).b;
          float softness=smoothstep(.066,.683,u)*smoothstep(.02,.31,1.-u);
          float lamp=(.053+.034*cue67.z+.021*house69.w)*(.68+film)*(1.-.791*cue67.x)*(1.-cue67.w);
          vec3 light69=mix(vec3(.89,.56,.31),vec3(.47,.68,1.),cue67.y);
          gl_FragColor=vec4(mix(light69,vec3(.718,.514,.899),house69.z),lamp*softness*side67*side67);
        }`}),S=te(F(me,new a.ConeGeometry(1,1,21,1,!0),l.length,v));S.name="Dust in the boxes";for(const M of[h,S])M.frustumCulled=!1,M.instanceMatrix.setUsage(a.DynamicDrawUsage);const D=q(),U=q(),m=q(),t=new a.Color(8829946),c=new a.Color(16765080),y=new a.Color(16762514),p=new a.Color(16771541),r=new a.Color(14250374),s=new a.Color(12360701),x=new a.Color,{lerp:C}=a.MathUtils;return Se(3,M=>{D.set(0,13,-22),w(M,0,0,0,0,0,0,0,0)},h,S),function(f,k){const b=f.time,A=W.value.w,{x:G,y:g,z:_,w:j}=ue.value,B=j*(1-.69*W.value.x),P=f.dance?f.motion.centre:null;P?D.copy(P).setY(P.y+3.8):D.set(0,13,-22);const R=k*(1-Z(f.ending||0,.061,1.32)),N=P?Z(f.motion.beat,.051,.794)*(1-A):0;ae.target.position.set(0,15.73-2.73*Q,-22).lerp(D,R),ae.angle=.359+.131*Q+.293*R,ae.color.setHex(16766125).lerp(y,G).lerp(p,R).lerp(c,A),ae.intensity=(ae.intensity+R*(982+531*W.value.z)+241*B)*(1-.54*A),X.position.set(-18,16,-29+14.5*R),X.target.position.set(0,10,-19).lerp(D,R),X.color.setHex(16740961).lerp(r,G).lerp(t,Math.max(R,.864*N)).lerp(s,_*.86),X.intensity=(X.intensity+R*(1389+298*W.value.z)+319*B)*(1-.75*A),X.intensity*=.591+.409*Q,w(b,A,G,g,_,B,N,k,R)};function w(M,f,k,b,A,G,g,_,j){S.visible=ee()>0&&f<.989;for(let B=0;B<l.length;B++){const P=l[B],R=P.x<0?-1:1,N=!!(B&1),se=N?2.14+1.22*Q:5.43+2.76*Q+1.47*k,le=N?D.x+R*2.79:R*(3.12+1.68*A),de=N?Math.max(8.14,D.y+2.14):12.77,ie=N?j:_,$=C(se*R,le,ie)+R*(1.61*G+.47*Math.sin(M*.49+B)),ke=C(N?14.21:12.67,de,ie)+1.966*G+.498*Math.cos(M*.63+B);m.set($,ke,C(N?-22:-26.23,N?D.z:-19.96,ie)),x.setRGB(1-.317*b+.187*A,.919-.217*A,.784+.238*b),h.setColorAt(B,x.multiplyScalar((1+.18*G)*(1-.844*f)));const ce=U.subVectors(m,P).length();L.position.copy(P),L.scale.setScalar(1),L.quaternion.setFromUnitVectors($e,U.normalize()),L.updateMatrix(),h.setMatrixAt(B,L.matrix),S.visible&&(L.position.lerp(m,.5),L.scale.set(3.4,ce,3.4),L.quaternion.setFromUnitVectors(Re,U.negate()),L.updateMatrix(),S.setMatrixAt(B,L.matrix))}S.visible&&(S.instanceMatrix.needsUpdate=!0),h.instanceColor.needsUpdate=h.instanceMatrix.needsUpdate=!0}}const it=re?null:Bt();function Lt(){if(re)return null;const e=[null,he?.venues[1]?.world,he?.venues[2]?.cargo,me].map(p=>p?.getObjectByName("Fauteuil"));if(!e.some(Boolean))return null;const n=Ae(288,512,"A17 · luggage check",p=>{const r=p.createLinearGradient(0,0,178,512);r.addColorStop(0,"#b09663"),r.addColorStop(.17,"#e4cc94"),r.addColorStop(.75,"#d6b97a"),r.addColorStop(1,"#bc945d"),p.fillStyle=r,p.fillRect(0,0,288,512),p.strokeStyle="#773331",p.lineWidth=5,p.strokeRect(16,23,256,463),p.lineWidth=2,p.strokeRect(24,31,240,447),p.save(),p.translate(144,153),p.scale(.53,.53),We(p,!0,"#713e2b"),p.restore(),p.fillStyle="#743135",p.fillRect(22,264,244,123),p.fillStyle="#ffe3a4",p.textAlign="center",p.font="bold 105px Georgia,serif",p.fillText("A17",144,361),p.fillStyle="#532735",p.font="bold 28px Georgia,serif",p.fillText("R É G I E",144,432);for(let s=0;s<23;s++)p.fillRect(35+s*9.4,449,3.7,s%3?11:19);for(let s=0;s<1260;s++)p.fillStyle=s%3?"rgba(255,242,170,.18)":"rgba(71,29,24,.12)",p.fillRect(V()*288,V()*512,1.1+V()*2.3,1.1+V()*4.1)}),{wine:l,gilt:d,copper:i,ink:o}=oe,u=E();u.bead(l,[[.013,-.016,-.151],[.009,.021,-.077],[.005,.028,-.018],[0,0,.011],[0,-.036,.01]],.021,14),u.ring(i,[0,-.027,.02],.022,.006,void 0,14),u.ball(d,[0,-.027,.021],[.011,.011,.006],9),u.ball(o,[0,-.027,.026],[.004,.004,.003],7);const z=u.bake("Luggage ribbon"),h=new a.PlaneGeometry(.144,.26,5,15),v=h.attributes.position,S=h.attributes.uv;for(let p=0;p<v.count;p++){const r=S.getX(p),s=1-S.getY(p),x=1-O(s,0,.193);v.setXYZ(p,v.getX(p)*(1-.274*x),-.259*s-(s>.99&&r<.22?.008*V():0),.004+.012*s*s+.006*Math.sin(s*5.6+r*1.67)*s)}h.computeVertexNormals();const D=new a.MeshStandardMaterial({map:n,metalness:.093,roughness:.791,side:a.DoubleSide});D.name="A17 · punched stock";const U=e.map(p=>{if(!p)return null;const r=F(p,z);r.position.set(-.388,.683,.419);const s=et(r,h,D,"A17 · archive check");return s.rotation.order="YXZ",s.rotation.x=-.143,s.receiveShadow=!0,s});let m=-1,t=0,c=-.143,y=0;return(p,r,s)=>{const x=U[p];if(!x)return;const C=r.time,w=r.velocity||0,M=C<m||m<0||C-m>.27||s>.11,f=p===3&&r.ending||0;M&&(c=-.143,y=0,t=w);const k=be(w-t,-.86,.86),b=f>3.59?Math.exp(-6.3*(f-3.59))*Math.sin(22*(f-3.59)):0,A=-.139-.071*w-.018*Math.sin(C*2.73)-.16*b;y-=k*.69;const G=Math.max(1,Math.min(10,Math.ceil(112*s))),g=s/G;for(let _=0;_<G;_++)y+=(47.3*(A-c)-4.16*y)*g,c+=y*g,c>-.026&&(c=-.026,y=-.24*Math.abs(y));x.rotation.x=c,x.rotation.y=-.126+.091*Math.cos(C*3.13)+.088*w,x.rotation.z=.086+.042*Math.sin(C*2.79)-.127*b,m=C,t=w}}const rt=Lt();let Me=-1,xe=-1,Ie=0,Ee=-10,Ne=-10,Oe=!1,Qe=0,Ue=0;function Gt(e){W.value.set(0,0,0,0),Q=Be=0,ue.value.set(0,0,0,0),we.value.set(0,0,0,0),T.value.set(0,-1,8,0),Me=xe=-1,Fe.reset(e),qe.reset(e),e===1&&ot({room:he.venues[1],time:0,returnedAt:-5},0),e===2&&nt({time:0},0),e===3&&st(),e===3&&!re&&(at({dance:!1,open:0},0,!0),it({time:0,dance:!1},0))}function Vt(e,n){Fe.update(),qe.update(),e.room.id===1&&ot(e,n),e.room.id===2&&nt(e,n),rt?.(e.room.id,e,n)}function ye(e,n,l){const d=e?.x||0,i=e?.z??-1,o=Math.hypot(d,i);T.value.set(o>.24?d/o:0,o>.24?i/o:-1,0,l),Ne=n}function Rt(e,n,l,d){Fe.update(),qe.update();const i=e.motion,o=!!e.dance,u=e.time<xe||xe<0,z=o?i.beat:e.poseTime??e.time;e.time<xe&&Q<1&&(Be+=xe-e.time),Q=o||e.phase>1?1:Math.max(Q,Z(Be+z,.109,2.437));const h=o?i.bellHits+i.collisions:0;u&&(Me=e.signals,W.value.z=0,Ie=e.phase,Ee=-10,Oe=o,Ue=o?i.verse:0,Qe=h,Ne=-10,T.value.set(0,-1,8,0),o&&z<1&&ye(null,0,1)),!o&&e.phase!==Ie?(Ie=e.phase,Ee=z,ye(null,z,.864)):o&&!Oe?ye(null,0,1):o&&i.verse!==Ue?ye(null,z,.927):o&&h>Qe?ye(i.centre,z,1):!o&&e.signals>Me&&ye(yt[e.lastMirror]?.point,z,e.open>0?1:.724),Qe=h,Oe=o,Ue=o?i.verse:0;const v=e.phase===2?o?1:Z(z-Ee,.033,1.956):0,S=o?Z(z,1.47,2.931):0,D=Ue?e.mode==="change"?Z(i.elapsed,.131,1.774):1:0,U=T.value.z=be(z-Ne,0,8),m=T.value.w*O(U,.04,.296)*(1-O(U,.372,1.326));ue.value.set(v,S,D,m),xe=e.time,e.signals>Me&&(W.value.z=1),Me=e.signals;const t=d||e.mode==="cantata"||e.mode==="seal"||e.mode==="call"||e.mode==="lead"||e.mode==="hold"||e.mode==="windup"||e.mode==="conduct"||e.mode==="companyHold";W.value.x=pe(W.value.x,t?1:0,6.2,n),W.value.y=l;const c=e.dance?e.mode==="leap"?.78:e.mode==="stagger"?1:.17+e.motion.drive*.28:.126;W.value.z=pe(W.value.z,c,2.73,n),W.value.w=O(e.ending,.21,2.32),at(e,n,u),it?.(e,l),e.ending>0&&rt?.(3,e,n)}return{tools:Te,cue:W,exclude:Ke,reflection:Je,inject:tt,venue:Gt,park:Vt,stage:Rt,projectedAudience:st,foyer:gt}};
