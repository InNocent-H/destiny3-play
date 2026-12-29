"use strict";window.A17Scenery=function({T:t,scene:pe,theatre:he,ground:xe,chapter:Je,endless:ue,grain:xt,clock:I,hemi:Be,sun:$e,lightRig:yt,practicals:gt,boxOffice:bt,stations:Ge,organWings:Te}){const W=(...e)=>new t.Vector3(...e),ae=Math.PI,H=2*ae,{smoothstep:J,smootherstep:oe,damp:se,clamp:ye}=t.MathUtils,q={value:new t.Vector4},Le={value:new t.Vector4},Ve={value:new t.Vector4},me={value:new t.Vector4},le={value:new t.Vector4(0,-1,8,0)},Me={value:new t.Vector4};let $=0,Re=0;const[te,O,N,Fe]=yt,ve={value:xt},qe=[],We=[],et=[null,[],[],[]],wt={props:[],seek:null,use(e){this.props.length=0;const a=[];for(const[l,h]of et[e])this.props.push(...h),l&&a.push(l);this.seek=l=>{for(const h of a)h(l)}}};function ke(e,a,...l){et[e].push([a,l])}let Ie=31170017;function L(){return Ie=Math.imul(1664525,Ie)+1013904223>>>0,Ie/4294967296}function ce(){return ye(pe.userData.pass51?.tier??1,0,3)}function fe(e){return qe.push(e),e}function Mt(...e){qe.push(...e)}function kt(e){if(e)for(const a of qe)a.visible&&(We.push(a),a.visible=!1);else for(;We.length;)We.pop().visible=!0}const ie={leaf:[13409112,.86,.303],copper:[11887429,.796,.397],gilt:[15387274,.837,.22],tin:[3752794,.69,.394],blue:[1456454,.64,.327],pitch:[2236202,.62,.47],jade:[3765365,.55,.329],ivory:[16048039,.13,.234],steel:[11782097,.78,.26],plum:[7740216,.133,.497],wine:[12202563,.337,.349],ink:[1581365,.19,.523],honey:[16765834,.05,.158,2.64],frost:[11333119,.16,.226,2.13],porcelain:[15588030,.19,.301],pupil:[2306628,.41,.118],aubergine:[3219763,.4,.411]},Ce=new t.MeshStandardMaterial({vertexColors:!0,side:t.DoubleSide,envMapIntensity:.96});Ce.name="Burnished enamel · A17",Ce.onBeforeCompile=e=>{e.uniforms.grain67=ve;const a=`varying vec3 body67,finish67;
`;e.vertexShader=a+`attribute vec3 plate67;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      body67=position;finish67=plate67;`),e.fragmentShader=a+`uniform sampler2D grain67;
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
        #include <opaque_fragment>`)};const Ee=W(0,1,0),tt=W(0,0,1);function E(){const e=[],a=[],l=[],h=[],i=[],n=new t.Matrix4,u=new t.Matrix3,k=new t.Quaternion,y=new t.Euler,g=W(),A=W(),U=new t.Color;function D(s,b,_=[0,0,0],z=[0,0,0],S=[1,1,1]){const[f,M,p,x=0]=b;U.setHex(f);const P=e.length/3;z.isQuaternion?k.copy(z):k.setFromEuler(y.set(z[0],z[1],z[2],"YXZ")),n.compose(g.fromArray(_),k,A.fromArray(S)),u.getNormalMatrix(n);const v=s.attributes.position,j=s.attributes.normal;for(let B=0;B<v.count;B++)g.fromBufferAttribute(v,B).applyMatrix4(n),e.push(g.x,g.y,g.z),g.fromBufferAttribute(j,B).applyNormalMatrix(u),a.push(g.x,g.y,g.z),l.push(U.r,U.g,U.b),h.push(M,p,x);if(s.index)for(const B of s.index.array)i.push(B+P);else for(let B=0;B<v.count;B++)i.push(P+B);s.dispose()}function m(s,b,_,z=9,S){D(new t.SphereGeometry(1,z,Math.max(4,z>>1)),s,b,S,typeof _=="number"?[_,_,_]:_)}function o(s,b,_,z,S=z,f=8){const M=W(..._).sub(W(...b)),p=W(...b).addScaledVector(M,.5);D(new t.CylinderGeometry(S,z,M.length(),f),s,p.toArray(),new t.Quaternion().setFromUnitVectors(Ee,M.normalize()))}function c(s,b,_,z=14){D(new t.TubeGeometry(new t.CatmullRomCurve3(b.map(S=>W(...S))),z,_,5),s)}function w(s,b,_,z,S,f=32,M=H){D(new t.TorusGeometry(_,z,6,f,M),s,b,S)}function d(s,b,_,z,S,f,M=0,p=8){const x=[],P=[];for(let j=-1;j<=1;j+=2)for(let B=0;B<=p;B++){const G=B/p,C=x.length/3,R=M*G*G,Q=S*(.049+.951*Math.sin(Math.pow(G,1.23)*ae)),Z=f*(1.47*G-.937*G*G);x.push(R,G*z,Z+f*.73*Q/S,R+j*Q,G*z,Z),B>0&&P.push(...j===1?[C-2,C-1,C,C,C-1,C+1]:[C-2,C,C-1,C,C+1,C-1])}const v=new t.BufferGeometry;v.setAttribute("position",new t.Float32BufferAttribute(x,3)),v.setIndex(P),v.computeVertexNormals(),D(v,s,b,_)}function r(s){const b=new t.BufferGeometry;for(const[_,z]of[["position",e],["normal",a],["color",l],["plate67",h]])b.setAttribute(_,new t.Float32BufferAttribute(z,3));return b.setIndex(i),b.computeBoundingSphere(),b.name=s,b}return{part:D,ball:m,rod:o,bead:c,ring:w,feather:d,bake:r}}function F(e,a,l=0,h=Ce){const i=l?new t.InstancedMesh(a,h,l):new t.Mesh(a,h);return i.name=a.name,i.receiveShadow=!0,e.add(i),i}const zt={builder:E,dye:ie,mount:F,enamel:Ce,film:ve,clock:I,level:ce},V=new t.Object3D;function re(e,a,l,h,i,n=0,u=0,k=0,y=1){V.position.set(l,h,i),V.rotation.set(n,u,k,"YXZ"),V.scale.setScalar(y),V.updateMatrix(),e.setMatrixAt(a,V.matrix)}function Ne(e,a,l,h){const i=new t.Mesh(a,l);return e.add(i),i.name=h,i}function St(){const a=new t.InstancedBufferAttribute(new Float32Array(72),3),l=new t.PlaneGeometry(.186,.354).rotateX(-ae/2).translate(0,0,.065);l.setAttribute("imprint67",a),a.setUsage(t.DynamicDrawUsage);const h={value:0},i=new t.ShaderMaterial({uniforms:{clock67:I,grain67:ve,yard67:h},depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        }`}),n=fe(F(pe,l,24,i));n.name="Sole transfer · foyer and depot",n.instanceMatrix.setUsage(t.DynamicDrawUsage),n.frustumCulled=!1,n.renderOrder=-2,n.receiveShadow=!1;let u=0,k=-1,y=-1;function g(D){h.value=+(D===2),n.visible=!1,n.count=u=0,k=y=-1}function A(D,m,o,c){Math.abs(D.y)>.018||ce()===0||(V.position.set(D.x,.004,D.z),V.rotation.set(0,m,0),V.scale.setScalar(1),V.updateMatrix(),n.setMatrixAt(u,V.matrix),a.setXYZ(u,I.value,o,c),a.needsUpdate=!0,n.instanceMatrix.needsUpdate=!0,u=(u+1)%24,n.count=Math.min(24,n.count+1),n.visible=!0,k=I.value)}function U(){(y>I.value||I.value-k>8.61)&&(n.count=u=0),y=I.value,n.visible=n.count>0&&ce()>0}return pe.userData.tread67=A,{reset:g,update:U}}const Ae=St();function Ct(){const a=new t.InstancedBufferAttribute(new Float32Array(592),4),l=new t.InstancedBufferAttribute(new Float32Array(592),4),h=[],i=[],n=new t.InstancedBufferGeometry;for(let r=0;r<=5;r++){const s=h.length/3;for(const[b,_]of[[-1,-1],[1,-1],[1,1],[-1,1]])h.push(b,_,r);i.push(s,s+1,s+2,s,s+2,s+3)}n.setIndex(i),n.setAttribute("position",new t.Float32BufferAttribute(h,3)),n.setAttribute("skate67",a.setUsage(t.DynamicDrawUsage)),n.setAttribute("course67",l.setUsage(t.DynamicDrawUsage)),n.instanceCount=0;const u={value:0},k=new t.ShaderMaterial({uniforms:{clock67:I,grain67:ve,dust67:u},depthWrite:!1,transparent:!0,side:t.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-.6,polygonOffsetUnits:-1,vertexShader:`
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
        }`});k.forceSinglePass=!0;const y=fe(F(pe,n,0,k));y.name="Boot wash · two heels",y.visible=!1,y.receiveShadow=!1,y.renderOrder=-1,y.frustumCulled=!1;const g=[W(),W()],A=[-1,-1];let U=0,D=-1,m=-1,o=0;function c(r){u.value=+(r===2),A[0]=A[1]=-1,n.instanceCount=U=0,D=m=-1,y.visible=!1}function w(r,s,b,_){if(ce()<=0||b<.13||Math.abs(s.y)>.018){A[r]=-1;return}const z=g[r],S=I.value-A[r];A[r]=I.value;const f=s.x-z.x,M=s.z-z.z,p=Math.hypot(f,M);if(S>.129||S<0||p>.96){z.copy(s);return}if(p<.087)return;const x=Math.ceil(p/.126),P=p/x;for(let v=0;v<x;v++){const j=(v+.5)/x;a.setXYZW(U,z.x+f*j,z.z+M*j,I.value-S*(1-j),b*_),l.setXYZW(U,f/p,M/p,P,o++%2048*.427),U=(U+1)%148}n.instanceCount=Math.min(148,n.instanceCount+x),a.needsUpdate=l.needsUpdate=!0,z.copy(s),D=I.value,y.visible=!0}function d(){(I.value<m||n.instanceCount&&I.value-D>2.82+u.value*3.1)&&(n.instanceCount=U=0,A[0]=A[1]=-1),m=I.value,y.visible=ce()>0&&n.instanceCount>0}return pe.userData.skid67=w,{reset:c,update:d}}const Ue=Ct();function At(e,a=!1){e.uniforms.cue67=q,e.uniforms.scan67=Le,e.uniforms.sweep67=Ve,e.uniforms.house69=me,e.uniforms.ovation69=le,e.uniforms.windows69=Me;const l=xe?.venues[2];!a&&l?.bankShader&&(e.uniforms.relay71=l.relay,e.vertexShader=l.bankShader+e.vertexShader.replace("#include <project_vertex>",`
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
        #include <project_vertex>`));const h=a?"floor17":"prism38",i=a?"venue17":"scene38";let n=ue?`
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
    `;!ue&&!a&&(n+=`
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
`+e.fragmentShader.replace("#include <opaque_fragment>","vec3 point67="+h+";float room67="+i+`;
`+n+`
#include <opaque_fragment>`)}function De(e,a,l,h){const i=document.createElement("canvas");i.width=e,i.height=a;const n=i.getContext("2d");n.lineCap=n.lineJoin="round",h(n);const u=new t.CanvasTexture(i);return u.colorSpace=t.SRGBColorSpace,u.name=l,u.anisotropy=4,u}function Qe(e,a,l){e.save(),e.strokeStyle=e.fillStyle=l,e.lineWidth=5;const h=(i,n=!1)=>{const u=new Path2D(i);n?e.fill(u):e.stroke(u)};e.beginPath(),e.arc(0,0,149,0,H),e.stroke();for(let i=0;i<24;i++)e.beginPath(),e.moveTo(0,-155),e.lineTo(0,i%3===0?-173:-160),e.stroke(),e.rotate(H/24);if(a){h("M -113 7 C -74 11 -38 7 7 43 C 65 78 105 42 65 2 C 21 -38 -5 -104 55 -111 Q 83 -108 101 -70 Q 82 -82 68 -82 C 25 -97 52 -43 85 -8 C 163 93 26 114 -48 68 Q -75 56 -113 7 Z",!0),h("M 45 51 C -9 56 -80 -85 -94 -73 C -102 -18 -38 43 9 56 M 35 51 Q 10 42 -45 -80 Q -66 -59 -13 15 M 32 48 C 6 11 4 -18 3 -48 Q -9 -37 4 -8");for(let i=0;i<3;i++)e.beginPath(),e.moveTo(-86+15*i,91+12*i),e.lineTo(86-15*i,91+12*i),e.stroke()}else{h("M 5 -119 A 119 119 0 1 0 111 48 A 93 93 0 1 1 5 -119 Z",!0);for(const[i,n,u]of[[44,-51,26],[4,22,17],[90,-17,12],[-17,-36,7]])e.save(),e.translate(i,n),e.scale(u,u),h("M 0 -1 L .21 -.22 L .81 0 L .19 .17 L 0 1 L -.16 .2 L -.82 0 L -.19 -.22 Z",!0),e.restore()}e.restore()}function Ut(){return De(1024,1024,"Printed satin · swan and moon",e=>{for(let a=0;a<2;a++){const l="#d7ab63",h="#fff1c2";e.save(),e.translate(512*a,0);const i=e.createLinearGradient(0,0,0,1024);i.addColorStop(0,a?"#133e50":"#772338"),i.addColorStop(.6,a?"#1d5263":"#9e2a36"),i.addColorStop(1,a?"#102431":"#421323"),e.fillStyle=i,e.fillRect(0,0,512,1024);for(const n of[19,32,54])e.lineWidth=n===32?8:3,e.strokeStyle=l,e.beginPath(),e.moveTo(n,963-n),e.lineTo(n,28),e.lineTo(512-n,28),e.lineTo(512-n,963-n),e.lineTo(256,826-n),e.closePath(),e.stroke();for(let n=0;n<42;n++)e.strokeStyle="rgba(241,193,99,.1)",e.lineWidth=2,e.beginPath(),e.moveTo(256,718),e.lineTo(70+n*9,51),e.stroke();e.save(),e.translate(256,352),Qe(e,!a,h),e.restore(),e.fillStyle=h,e.textAlign="center",e.font="bold 109px Georgia,serif",e.fillText("A17",256,690),e.font="bold 30px Georgia,serif",e.fillText(a?"LA LUNE":"LE CYGNE",256,755),e.fillStyle=l;for(let n=0;n<13;n++){const u=n===6?7:3.1;e.beginPath(),e.arc(103+25.5*n,99+23*Math.sin(ae*n/12),u,0,H),e.fill()}for(let n=0;n<576;n++)e.fillStyle=n%2?"rgba(20,15,28,.31)":"rgba(178,157,114,.19)",e.fillRect(12+487*L(),1024*L(),1.2+3.52*L(),1+12*L());e.restore()}})}function Dt(e){const a=Ut(),l=E(),h=[],{pitch:i,leaf:n,gilt:u,copper:k,honey:y}=ie;for(const m of[-1,1]){const o=m*18.24,c=-3.47;l.rod(i,[o,6.18,c],[o,10.37,c],.104,.056),l.ball(k,[o,10.41,c],.142),l.ball(y,[o,10.56,c],.089);for(const w of[-1,1]){const d=o+w*1.26;l.rod(n,[o,9.839,c],[d+1.061*w,9.839,c],.049,.034),l.ball(u,[d+1.061*w,9.839,c],.114),l.bead(k,[[o,8.53,c],[o+.327*w,9.23,c],[d,9.818,c]],.042,11);for(const r of[-.581,0,.581])l.rod(u,[d+r,9.84,c],[d+r,9.66,c],.029);h.push([d,8.271,c+.023])}}F(e.world,l.bake("Twin playbill masts"));const g=new t.PlaneGeometry(1.51,2.81,12,18),A=g.attributes.position;for(let m=0;m<A.count;m++){const o=g.attributes.uv.getX(m),c=g.attributes.uv.getY(m),w=.43*Math.max(0,1-Math.abs(o-.5)*2);A.setY(m,A.getY(m)+(w+(L()-.5)*.128)*(1-J(c,0,.263)))}const U=new t.MeshStandardMaterial({map:a,side:t.DoubleSide,roughness:.731,metalness:.074});U.onBeforeCompile=m=>{m.uniforms.clock67=I,m.vertexShader=`uniform float clock67;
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
        #include <opaque_fragment>`)},g.name="Weathered playbills";const D=F(e.world,g,h.length,U);h.forEach((m,o)=>re(D,o,...m))}function _t(){const e=De(2112,112,"Carousel negative · gallop",a=>{for(let l=0;l<11;l++){a.save(),a.translate(96+192*l,61),a.fillStyle="#32232a",a.fillRect(-96,-61,192,112),a.strokeStyle="#be874e",a.lineWidth=1.7,a.strokeRect(-89,-51,178,93);for(let i=-4;i<=4;i++)for(const n of[-58,45])a.fillStyle="#edb577",a.fillRect(-3.5+18*i,n,7,3.5);const h=l*H/11;a.translate(0,-6+3.7*Math.cos(h*2)),a.rotate(.058*Math.cos(h)),a.strokeStyle=a.fillStyle="#ffdd95",a.lineWidth=5;for(const i of[-1,1])for(const n of[-1,1]){const u=h+(n===1?0:ae)+1.33*i,k=i*24,y=.761*Math.sin(u),g=.76*Math.cos(u);a.beginPath(),a.moveTo(k,0),a.lineTo(k+16*y,17-5*g),a.lineTo(k+26*y-7*g,34-6*g),a.stroke()}a.fill(new Path2D("M -34 -8 Q -19 -15 2 -10 Q 13 -12 24 -30 L 31 -43 L 34 -34 L 41 -37 L 54 -19 Q 55 -11 46 -13 L 34 -17 Q 33 -1 27 6 Q 20 12 4 8 L -15 8 Q -39 16 -34 -8 Z")),a.beginPath(),a.moveTo(-33,-5),a.quadraticCurveTo(-43,-14,-61,-5+8*Math.sin(h)),a.stroke(),a.restore()}});return e.wrapS=t.RepeatWrapping,e.repeat.x=2,e}function Pt(e){const{blue:a,leaf:l,gilt:h,steel:i,plum:n,pitch:u}=ie,k=E(),y=E(),g=.277,A=Math.cos(g),U=Math.sin(g),D=.165,m=(r,s)=>[r,1.181+s*A,.597+s*U];for(const r of[-1,1]){const s=r*D;k.bead(a,[[r*.321,1.412,.366],[r*.307,1.414,.573],[r*.262,1.411,.649],m(s,.231)],.027,7),k.rod(l,m(s,.161),m(s,.261),.042,.034,9),k.rod(h,m(s,.164),m(s,.186),.045,.045,9),k.rod(u,m(s,.157),m(s,.164),.027,.027,8),k.ball(h,[r*.302,1.416,.598],.034,7)}y.rod(i,[0,.029,0],[0,.28,0],.014,.014,8),y.rod(l,[0,.018,0],[0,.065,0],.033,.021,10),y.rod(n,[0,0,0],[0,.021,0],.026,.032,10),y.rod(h,[0,.277,0],[0,.296,0],.026,.022,8);const o=fe(F(e.world,k.bake("A17 · cancelling press"),2)),c=fe(F(e.world,y.bake("Paired ticket punches"),4)),w=[e.inbox,e.press].map((r,s)=>{r.updateMatrix(),o.setMatrixAt(s,r.matrix);const b={value:new t.Vector2},_=r.getObjectByName("Ribbon17").material,z=_.onBeforeCompile;return _.customProgramCacheKey=()=>"A17 / serial & counterfoil",_.onBeforeCompile=S=>{z(S),S.uniforms.ink69=b,S.fragmentShader=`uniform vec2 ink69;
`+S.fragmentShader.replace("#include <map_fragment>",`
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
        `)},{printer:r,ink:b,travel:[-1,-1]}}),d=new t.Matrix4;return c.instanceMatrix.setUsage(t.DynamicDrawUsage),c.boundingSphere=new t.Sphere(W(-.61,1.39,8.57),6.34),c.visible=!1,r=>{c.visible=!0;for(let z=0;z<2;z++){const{index:S,changed:f}=e.cues59[z],M=r.time-f,p=J(M,0,.246)*(1-J(M,.512,1.387)),x=S===1||S===2?.621:S===3?.456:.041;Me.value.setComponent(z,x+.549*p)}const s=e.passAge,b=r.time-Math.max(r.placed58[0],r.placed58[1]);Me.value.z=.803*J(s,.013,.461)*(1-J(s,1.403,2.25)),Me.value.w=r.focus==="press"?.484:.865*J(b,.063,.477)*(1-J(b,1.173,2.116));let _=!1;for(let z=0;z<2;z++){const{printer:S,ink:f,travel:M}=w[z];for(let p=0;p<2;p++){const x=z?r.time-r.placed58[p]:e.passAge,P=!z||!!(r.punched&1<<p),v=x-(p&&(!z||r.placed58[0]===r.placed58[1])?.112:0),j=P?oe(v,.884,1.019)*(1-oe(v,1.078,1.286)):0;if(f.value.setComponent(p,P&&v>=1.012?1:0),M[p]===j)continue;_=!0,M[p]=j;const B=.093*(1-j);V.position.set((2*p-1)*D,1.181+B*A,.597+B*U),V.scale.setScalar(1),V.rotation.set(g,0,0),V.updateMatrix(),d.multiplyMatrices(S.matrix,V.matrix),c.setMatrixAt(2*z+p,d)}}_&&(c.instanceMatrix.needsUpdate=!0)}}function jt(e){const{pitch:a,blue:l,jade:h,leaf:i,ivory:n,honey:u,copper:k,steel:y,gilt:g}=ie,A=E(),U=E(),D=E(),m=E(),o=new t.Group;o.position.z=-3.8,e.world.add(o),o.name="The swan procession";for(const[f,M,p,x]of[[5.84,5.234,.072,l],[5.837,5.274,.034,i],[5.817,5.7,.057,i],[5.767,5.732,.029,u],[5.412,5.739,.087,h]])A.ring(x,[0,M,0],f,p,[ae/2,0,0],98);for(let f=0;f<22;f++){const M=Math.sin(f*H/22),p=Math.cos(f*H/22);A.rod(k,[5.42*M,5.237,5.42*p],[5.42*M,5.691,5.42*p],.052,.063),A.rod(l,[5.42*M,5.691,5.42*p],[5.78*M,5.691,5.78*p],.046)}F(o,A.bake("Crown rail"));const c=_t(),w=Ne(o,new t.CylinderGeometry(5.807,5.807,.431,132,1,!0),new t.MeshStandardMaterial({map:c,emissiveMap:c,emissive:16765588,emissiveIntensity:.39,metalness:.273,roughness:.518,side:t.DoubleSide}),"The backwards race");w.position.y=5.464,U.rod(l,[-.5,.034,0],[.5,.034,0],.097,.094);for(const f of[-1,1])U.ball(i,[f*.48,.027,.045],.131,8);U.rod(g,[0,.034,0],[0,.39,0],.082,.059);const d=F(o,U.bake("Swan carriages"),11);D.ball(n,[0,.363,0],[.558,.246,.218],16,[0,0,-.059]),D.ball(i,[-.319,.277,0],[.346,.156,.174],11,[0,0,-.142]);const r=[[.28,.313,0],[.399,.498,0],[.341,.813,0],[.422,1.053,0],[.561,1.079,0],[.653,.968,0]];D.bead(n,r,.079,16),D.bead(i,r.map(([f,M])=>[f-.041,M+.041,.026]),.042,15),D.ball(n,[.656,.961,0],[.117,.106,.093],9,[0,0,-.47]),D.ball(a,[.678,.978,.083],.024,6),D.rod(k,[.718,.919,0],[.845,.786,0],.063,.009);for(let f=0;f<3;f++)D.feather(f===0?i:n,[-.319,.322,.036*f],[0,0,1.27-.237*f],.684-.09*f,.124,.049);for(let f=0;f<6;f++)m.feather(f===0?g:f%2?y:n,[.239-f*.044,.34,.106+f*.017],[0,0,.41+.207*f],.697+.167*Math.sin(f*.671),.094,.074,-.083);m.ball(i,[.189,.348,.238],.106),m.ball(u,[.198,.352,.324],.047,7);const s=F(o,D.bake("Eleven swans"),11),b=F(o,m.bake("Counterweighted pinions"),11);for(let f=0;f<11;f++)re(d,f,5.42*Math.sin(H*f/11),5.788,5.42*Math.cos(H*f/11),0,H*f/11);for(const f of[s,b])f.instanceMatrix.setUsage(t.DynamicDrawUsage),f.boundingSphere=new t.Sphere(W(0,6.41,0),6.39);Dt(e);const _=Pt(e);ke(1,f=>{e.turn.rotation.y=-.096*f,e.ponies(f,0),S(f,0)},e.turn,o);let z=-1;return function(M,p){const x=M.time,P=1-J(x-M.returnedAt,.163,1.84);M.placed58&&_(M);const v=M.guest?.hp>0;q.value.set(e.turn.rotation.y*11,P*.948,0,v?1:0),x<z&&(c.offset.x=0),z=x,S(x,P),te.intensity=se(te.intensity,1127+177*P,6.4,p),O.intensity=se(O.intensity,599+(M.east?297:0)+87*P,3.96,p),N.intensity=se(N.intensity,1043+(M.west?373:0)+137*P,3.96,p)};function S(f,M){o.rotation.y=-e.turn.rotation.y*.693,c.offset.x=Math.floor(f*8.47)%11/11;for(let p=0;p<11;p++){const x=H*p/11,P=.723+.277*M,v=P*Math.cos(f*2.17+x*3),j=P*Math.sin(f*2.17+x*3),B=5.42*Math.sin(x),G=5.42*Math.cos(x);re(s,p,B,5.866+.07*j,G,0,x,.067*v),re(b,p,B,5.866+.077*j,G,.196+.297*v,x,.078*j)}s.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=!0}}const ot=Je===1?jt(xe.venues[1]):null;function Bt(e){const a=De(1536,1024,"Back of scenery · inventory",o=>{for(let c=0;c<2;c++){o.save(),o.translate(0,512*c);const w=c?"#d7b490":"#e4cfaa",d=c?"#552e32":"#153e46";o.fillStyle=d,o.fillRect(0,0,1536,512),o.strokeStyle=o.fillStyle=w,o.lineWidth=8,o.strokeRect(28,28,1480,456),o.lineWidth=2,o.strokeRect(45,45,1446,422),o.save(),o.translate(273,254),Qe(o,c===0,w),o.restore(),o.fillRect(490,77,4,358),o.textAlign="left",o.font="bold 237px Georgia,serif",o.fillText("A 17",555,331),o.font="bold 42px Georgia,serif",o.fillText(c?"LA LUNE   /   02":"LE CYGNE   /   01",559,407),o.font="bold 47px Georgia,serif",o.fillText("Nº  3117",1162,169),o.font="bold 54px SimSun,serif",o.fillText("巡  游  团",1167,309);for(let r=0;r<27;r++)o.fillRect(1165+9*r,361,2+5*L(),35);o.fillRect(1162,206,243,3);for(let r=0;r<8;r++)o.fillRect(555+63*r,92,51,16);for(let r=0;r<140;r++){const s=L()*1536,b=L()*512,_=.77+L()**3*13.7,z=7+184*L();o.fillStyle=r%3===0?"rgba(129,98,75,.37)":"rgba(17,23,36,.24)",o.fillRect(s,b,_,z)}for(let r=0;r<3021;r++){const s=L()*1536,b=L()*512;o.fillStyle=r%4===0?"#775240":d,o.fillRect(s,b,1.73+13*L(),.42+4.363*L())}o.restore()}}),l=[];for(const[o,c]of[[1.78,0],[-36.89,0],[-.233,ae],[37.22,ae]])for(const w of[-1,1])l.push([w*8.58,5.923,o,c]);const h=new t.MeshStandardMaterial({map:a,metalness:.456,roughness:.671});h.onBeforeCompile=o=>{o.uniforms.relay71=e.relay;const c=`varying vec2 board71; varying vec3 hoods71;
`;o.vertexShader=e.bankShader+c+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec2 wall71=instanceMatrix[3].xz;
        // The two travelling flats swap sides behind the gate.
        vMapUv.y=.5*(.011+.978*vMapUv.y+step(wall71.x*sign(wall71.y),0.));
        board71=uv;
        hoods71=vec3(0.);
        if(wall71.y<0.){
          float drop71=wall71.x<0.?relay71.y:relay71.z;
          hoods71=bank71(wall71)*(.16*relay71.x+.817*drop71);
        }`),o.fragmentShader=c+o.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 dist71=vec2((abs(board71.x-.5)-.313)*3.,1.04-board71.y);
        float pool71=1.-smoothstep(.051,1.46,dot(dist71,dist71));
        outgoingLight+=diffuseColor.rgb*(vec3(.229,.193,.134)+hoods71*pool71);
        #include <opaque_fragment>`)};const i=new t.PlaneGeometry(7.71,2.569);i.name="Backlot stamps";const n=F(e.world,i,l.length,h),u=E(),{leaf:k,tin:y,pitch:g,copper:A,honey:U,steel:D}=ie;u.part(new t.BoxGeometry(7.84,2.69,.167),y,[0,0,-.118]);for(const o of[-1,1]){u.rod(A,[-3.84,1.294*o,.017],[3.84,1.294*o,.017],.034);for(const c of[-1,1]){u.rod(k,[3.652*o,1.158*c,-.04],[3.652*o,1.158*c,.067],.056,.072,6);const w=3.891*o;u.rod(g,[w,c*.411,-.122],[w,c*1.521,-.086],.048)}u.bead(g,[[3.44*o,-1.303,-.036],[2.27*o,-1.77,.019],[.831*o,-1.284,.062]],.026,13),u.bead(g,[[3.44*o,-1.293,-.04],[2.77*o,-1.585,.034],[1.677*o,-1.284,.014]],.022,12),u.rod(D,[2.41*o,1.314,-.052],[2.41*o,1.61,.48],.036),u.rod(g,[2.41*o,1.641,.44],[2.41*o,1.411,.42],.124,.261,9),u.ball(U,[2.41*o,1.392,.42],[.181,.097,.181],8)}const m=F(e.world,u.bake("Salvaged marquee cases"),l.length);l.forEach(([o,c,w,d],r)=>{re(m,r,o,c,w,0,d),re(n,r,o,c,w,0,d)})}function Gt(e){const a=[],l=[];for(let u=0;u<1872;u++){const k=u%2===0?-1:1,y=u%4<2?1:-1;u%5===0?a.push((L()-.56)*18.6,1.21+L()*6.73,L()*70-35):a.push(k*(18.57+2.34*L()),.39+L()*5.82,y*(.77+L()*34.61)),l.push(.133+.867*L())}const h=new t.BufferGeometry;h.setAttribute("position",new t.Float32BufferAttribute(a,3)),h.setAttribute("grainSize67",new t.Float32BufferAttribute(l,1));const i={value:new t.Vector4},n=fe(new t.Points(h,new t.ShaderMaterial({uniforms:{clock67:I,scan67:Le,sweep67:Ve,chair67:i},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:`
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
        }`})));return n.name="Roving inspection · dust",e.world.add(n),ke(2,null,n),(u,k)=>{const y=ce();if(n.visible=y>0,!n.visible)return;h.setDrawRange(0,y>1?1872:943);const g=e.dolly.position;i.value.set(g.x,2.18+(u.hoist||0),g.z,ye(u.velocity||0,0,1))}}function Lt(e,a){const{tin:l,copper:h,steel:i,gilt:n,blue:u,leaf:k}=ie,y=E(),g=E(),A=.184;y.rod(l,[-.183,0,0],[.183,0,0],A,A,12);for(const c of[-1,1])y.rod(h,[c*.167,0,0],[c*.216,0,0],.224,.224,12),y.rod(i,[c*.206,0,0],[c*.244,0,0],.139,.083,8),y.rod(n,[c*.221,0,.057],[c*.221,0,.196],.027,.021,6);g.rod(u,[0,.061,0],[0,.21,0],.076,.036),g.rod(k,[0,.042,0],[0,.089,0],.081,.081),g.rod(h,[0,.149,0],[0,.189,0],.061,.054),g.bead(i,[[0,.095,0],[0,.033,0],[.051,-.018,0],[.13,-.011,0],[.133,.044,0]],.026,8),g.rod(n,[-.04,.012,0],[.041,.012,0],.031,.031,6);for(const{d:c,top:w}of e.lift)for(const d of[-1,1]){const r=w.x+d*.273,s=w.z+c*A;a.rod(u,[r,w.y-.022,s],[r,11.594,s],.062,.041,7),a.rod(i,[r-d*.066,w.y,s],[r+d*.061,w.y,s],.044,.048,7)}const U=fe(F(e.world,y.bake("Chair lift · windlasses"),4)),D=fe(F(e.world,g.bake("Chair lift · spring catches"),4));for(const c of[U,D])c.instanceMatrix.setUsage(t.DynamicDrawUsage),c.boundingSphere=new t.Sphere(W(0,6.33,-33.16),5.97),c.visible=!1;let m=0,o=-1;return()=>{const{lock:c,approach:w}=e.pickup,d=e.dolly.position.z<-15.2;D.visible=d,U.visible=d&&ce()>0;const r=e.lift[0].stop.y;if(!(!d||m===r&&o===c)){m=r,o=c;for(let s=0;s<4;s++){const{top:b,stop:_,k:z,d:S}=e.lift[s],f=(b.distanceTo(_)-.31)/A;re(U,s,b.x,b.y,b.z+S*A,-S*f),re(D,s,_.x,_.y,_.z,0,z<0?0:ae,(1-c)*w*z*.483)}U.instanceMatrix.needsUpdate=D.instanceMatrix.needsUpdate=!0}}}function Vt(e){const a=Gt(e);Bt(e);const l=E(),h=E(),i=E(),{blue:n,tin:u,pitch:k,copper:y,leaf:g,steel:A,honey:U}=ie;for(const v of[-1,1])for(const j of[-1,1]){for(const B of[-1,1])l.rod(B===1?u:A,[(18.49+B*.189)*v,6.784,2.21*j],[(18.49+B*.189)*v,6.784,35.339*j],.054);for(let B=0;B<5;B++){const G=(2.87+7.926*B)*j;l.rod(u,[18.26*v,6.849,G],[21.42*v,6.849,G],.103),l.rod(n,[18.71*v,6.849,G],[21.42*v,8.11,G],.067),l.rod(y,[18.32*v,6.849,G-.135],[18.32*v,6.849,G+.135],.163,.163,9)}}const D=Lt(e,l);F(e.world,l.bake("Inspection gallery · twin rails")),h.part(new t.BoxGeometry(.672,.211,1.131),n,[0,-.144,0]);for(const v of[-1,1]){for(const j of[-1,1])h.rod(A,[v*.092,.117,j*.346],[v*.276,.117,j*.346],.149,.149,12),h.rod(y,[v*.276,.117,j*.346],[v*.34,.117,j*.346],.084,.084,8);h.rod(g,[v*.274,.089,.32],[v*.274,-.367,-.16],.047),h.rod(u,[v*.193,-.17,.17],[v*.239,-.33,0],.097)}h.ball(k,[0,-.421,0],[.29,.223,.27]),i.rod(u,[0,0,-.17],[0,0,.193],.176,.284,14),i.rod(y,[0,0,.199],[0,0,.416],.242,.393,14),i.ring(A,[0,0,.42],.397,.031,void 0,14),i.ball(U,[0,0,.416],[.331,.331,.087],12);for(let v=-1;v<=1;v++)i.rod(k,[.151*v,-.32,.491],[.151*v,.32,.491],.012,.012,5);const m=F(e.world,h.bake("Inspection trolleys"),4),o=F(e.world,i.bake("Chair inspection · lamps"),4),c=new t.ShaderMaterial({uniforms:{clock67:I,grain67:ve},transparent:!0,depthWrite:!1,side:t.BackSide,blending:t.AdditiveBlending,vertexShader:`varying vec2 u67;varying float edge67;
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
        }`}),w=fe(F(e.world,new t.CylinderGeometry(.26,1.472,1,16,1,!0),4,c));w.name="Chair inspection · shaft";for(const v of[m,o,w])v.frustumCulled=!1,v.instanceMatrix.setUsage(t.DynamicDrawUsage);const d=[[2.64,13.14,23.9,33.19],[-7.81,-16.17,-24.51,-32.74]],r=[0,1,2,3,2,1,0],s=W(),b=W(),_=W(),z=new t.Color(10337791),S=new t.Color(16768422),f=new t.Color(16750955),M=new t.Color(11983359),p=new t.Color(1582908),x=new t.Color(4796997);return ke(2,v=>P({time:v},0,!0),m,o,w),P;function P(v,j,B=!1){const G=v.time;w.visible=ce()>0,B||D();const{approach:C,reach:R,height:Q,lock:Z}=e.pickup,X=e.dolly.position,de=2.06+Q,K=v.track===4?1-oe(X.z,-27.2,-14.7):0;for(let ne=0;ne<4;ne++){const Pe=ne%2?-1:1,ct=d[ne>>1],ft=G*.191+ne*1.411+.193,pt=Math.floor(ft),ut=pt%6,dt=ct[r[ut]],Yt=ct[r[ut+1]],ht=ft-pt,Ot=oe(ht,.33,.983),mt=dt+(Yt-dt)*Ot,Ke=ne<2?mt:t.MathUtils.lerp(mt,-31.38,K),Zt=2.519+1.795*Math.cos(G*.951+ne*1.97),Xt=.607*Math.sin(ht*H)+.347*Math.sin(G*.81+ne*2.3);s.set(18.49*Pe,6.363,Ke),b.set(19.827*Pe,Zt,Ke+Xt);const Se=ne<2?0:C;Se>0&&b.lerp(_.set(.386*Pe,de,X.z-.143),Se);const Ht=_.subVectors(b,s).length(),je=ne<2?Le.value:Ve.value;if(Pe===1?(je.x=b.z,je.y=b.y-16*Se):(je.z=b.z,je.w=b.y-16*Se),re(m,ne,s.x,6.784,Ke),V.quaternion.setFromUnitVectors(tt,_.normalize()),V.position.copy(s),V.scale.setScalar(1),V.updateMatrix(),o.setMatrixAt(ne,V.matrix),!w.visible)continue;V.quaternion.setFromUnitVectors(Ee,_.negate());const vt=1-.611*Se;V.position.lerp(b,.5),V.scale.set(vt,Ht,vt),V.updateMatrix(),w.setMatrixAt(ne,V.matrix)}if(a(v,j),w.visible&&(w.instanceMatrix.needsUpdate=!0),m.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0,B)return;const T=1-J(e.dolly.position.z,-7.44,6.32),Y=!!(v.guest&&v.guest.hp>0&&v.guest.kind==="Dirge");q.value.x=se(q.value.x,Y?1:0,2.6,j),O.intensity=1364+T*479,te.intensity=1376-263*T,N.position.z=27.3-47.23*T,N.position.x=10+4.61*T,N.target.position.z=25.8-46.1*T,N.target.position.x=3.12-2.91*T,N.intensity=1442-246*T+313*q.value.x;const ee=e.relay.value,we=oe(v.hoist||0,.122,8.54);O.target.position.set(0,1+10.59*C,-21.7-11.46*C),O.angle=1.12-.837*C,O.color.copy(f).lerp(M,.446*ee.y*(1-ee.w)).lerp(M,.742*C),N.color.copy(z).lerp(S,.559*ee.z*(1-ee.w)).lerp(S,C),pe.fog.color.copy(p).lerp(x,we),pe.fog.density=.016-.0058*we,N.position.x-=7.64*K,N.position.z-=6.43*K,N.target.position.y=1+(de-1)*C,N.target.position.z=t.MathUtils.lerp(N.target.position.z,X.z,C),N.angle=.89-.594*C,N.intensity*=1-.271*R+.108*Z,O.intensity*=1-.583*R,te.intensity*=1-.417*R}}const nt=Je<3?Vt(xe.venues[2]):null;function Rt(){const e=E(),{leaf:a,plum:l,steel:h,gilt:i,honey:n}=ie;e.feather(a,[0,.11,0],[0,0,0],8.62,.509,.156,0,11),e.feather(l,[0,.51,.081],[0,0,0],7.91,.378,.159,0,10),e.rod(a,[0,.04,.088],[0,.04,.369],.169,.169,8),e.rod(i,[0,.04,.213],[0,.04,.261],.192,.192,8),e.rod(h,[0,.04,.128],[0,3.24,.313],.094,.047,7),e.bead(i,[[0,2.89,.313],[0,4.39,.354],[0,6.71,.31],[0,7.963,.231]],.033,7),e.ball(n,[0,7.972,.23],[.079,.182,.073],7);const u=7,k=Te[0].parent,y=F(k,e.bake("Organ · folding swan stops"),u*2);y.instanceMatrix.setUsage(t.DynamicDrawUsage),y.boundingSphere=new t.Sphere(W(0,11,-4.4),17.44);const g=new t.Color;let A=0,U=-1,D=-1,m=-1,o=-1,c=-1;function w(d,r,s){const b=d.dance?oe(d.motion.beat,.094,1.21):0,_=d.phrase?.length||1,z=d.dance?0:d.open>0?1:.819*ye((d.note||0)/_,0,1);A=s?z:se(A,z,z?7.28:3.19,r);const S=me.value.x,f=Math.min(le.value.z,1.392);if(!(!s&&c===$&&Math.abs(A-U)<3e-4&&m===S&&o===f&&D===b)){c=$,U=A,m=S,o=f,D=b,y.visible=b<.995;for(let M=0;M<2;M++){const p=Te[M],x=M?1:-1,P=.71+.24*le.value.x*x,v=S*(1-b);if(p.position.x=x*(7.41+.4*$+.948*v-.323*b),p.position.z=-2.73-.29*v-.533*b,p.rotation.y=-x*(.138+.172*$+.274*v-.208*b),!y.visible)continue;const j=-x*p.rotation.y,B=p.position.x+x*(.137*Math.cos(j)+.823*Math.sin(j)),G=p.position.z+.137*Math.sin(j)-.823*Math.cos(j);for(let C=0;C<u;C++){const R=C/(u-1),Q=M*u+C,Z=f-.427*R,X=le.value.w*P*J(Z,0,.199)*(1-J(Z,.239,.932)),de=b===0?0:oe(d.motion.beat,.094+.21*R,1.01+.197*R),K=.189+.625*$+.353*S+.119*A+.081*X,T=Math.max(-.386,.134+.081*v+(R-.5)*K*(1-.846*de)),Y=1.049+.146*Math.sin(R*ae);re(y,Q,B,6.63,G-.217*C,0,0,-x*T,Y);const ee=J(A,(C+.02)/u,(C+.88)/u),we=(.551+.283*$+.108*S+.397*X+.318*ee)*(1-.7*de);g.setRGB(we,we*(1-.256*S),we*(1-.11*S)),y.setColorAt(Q,g)}}y.visible&&(y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0)}}return w({dance:!1,open:0},0,!0),y.instanceColor.setUsage(t.DynamicDrawUsage),w}const at=ue?null:Rt();function Ft(){const e=[],a=new t.Matrix4,l=W();if(he.traverse(m=>{if(!(!m.isInstancedMesh||m.name!=="StallsFar"))for(let o=0;o<m.count;o++){m.getMatrixAt(o,a),l.setFromMatrixPosition(a);const c=Math.round(Math.atan2(l.x,l.z)*18/ae),w=Math.round((l.y-3.06)/5.16),d=.5+.5*Math.cos(c*3.1+w*4.73+.28);if(L()>.112+d*.493||w>1&&d<.53)continue;const r=new t.Sphere(W(l.x,l.y+1.19,l.z),1.39);e.push({m:a.clone(),seed:L(),accent:L(),height:.894+.172*L(),bounds:r})}}),!e.length)return()=>{};for(let m=e.length-1;m>0;m--){const o=Math.floor((m+1)*L());[e[o],e[m]]=[e[m],e[o]]}const h=E(),i=[5784916,0,0],n=[16767652,1,0],u=[5655381,1,1],k=(m,o)=>new t.LatheGeometry(m.map(([c,w])=>new t.Vector2(c,w)),o);h.part(k([[.155,.411],[.132,.603],[.192,.918],[.243,1.037],[.207,1.082],[.061,1.117]],7),i,[0,0,-.041],void 0,[1,1,.677]),h.part(k([[.068,1.088],[.059,1.155],[.116,1.213],[.134,1.321],[.099,1.414],[.001,1.457]],7),n,[0,0,-.006],[.05,0,0],[.803,1,1]),h.part(k([[.211,1.361],[.209,1.377],[.13,1.385],[.115,1.462],[.001,1.477]],8),u,[0,0,-.03],[.034,0,0]);for(const m of[-1,1]){const o=[m*.21,.786,.143];h.rod(i,[m*.179,1.024,-.027],o,.076,.053,5),h.rod([11899769,m*2,0],o,[m*.144,1.031,.299],.045,.036,5),h.ball([16768953,m*2,1],[m*.138,1.068,.31],[.041,.084,.051],5,[.33,0,m*.17])}const y=new t.ShaderMaterial({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{clock67:I,cue67:q,cold67:{value:+ue},house69:me,ovation69:le},vertexShader:`attribute vec3 plate67;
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
        }`}),g=fe(F(he,h.bake("The missing audience · balcony projection"),e.length,y)),A=new t.Color,U=new Int32Array(e.length).fill(-1),D=[.32,.61,.87,1].map(m=>Math.round(e.length*m));return g.instanceMatrix.setUsage(t.DynamicDrawUsage),g.setColorAt(0,A),g.instanceColor.setUsage(t.DynamicDrawUsage),g.frustumCulled=!1,g.renderOrder=-2,function(o){const c=q.value.w<.998?D[ce()]:0;let w=0,d=!1;for(let r=0;r<c;r++){const s=e[r];o&&!o.intersectsSphere(s.bounds)||(U[w]!==r&&(U[w]=r,d=!0,g.setMatrixAt(w,s.m),g.setColorAt(w,A.setRGB(s.seed,s.accent,s.height))),w++)}g.count=w,g.visible=w>0,d&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}const st=Ft();function qt(){const e=E(),a=E(),l=[],{blue:h,pitch:i,steel:n,leaf:u,honey:k}=ie;for(const S of[-1,1])for(const[f,M,p]of[[33,-8.3,15.14],[33.5,18.4,11.29]]){const x=S*Math.sqrt(f*f-M*M);l.push(W(x,p,M)),a.rod(i,[x,p,M],[x*1.127,p+.53,M*1.127],.141),a.rod(n,[x,p,M],[x*1.084,p+2.17,M*1.084],.046)}e.rod(h,[0,0,-.531],[0,0,.019],.364,.491,14),e.rod(i,[0,0,.019],[0,0,.336],.491,.361,14);for(const[S,f]of[[.411,-.382],[.488,.043],[.37,.332]])e.ring(u,[0,0,f],S,.041,void 0,16);e.ball(k,[0,0,.341],[.311,.311,.078],12);for(let S=0;S<4;S++){const f=S*ae/2;e.part(new t.BoxGeometry(.643,.038,.431),i,[.419*Math.sin(f),.419*Math.cos(f),.52],[0,0,-f])}F(he,a.bake("Rear projection brackets"));const y=F(he,e.bake("Box lanterns"),l.length),g=new t.ShaderMaterial({uniforms:{clock67:I,cue67:q,grain67:ve,house69:me},side:t.BackSide,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:`varying vec2 uv67;varying float side67;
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
        }`}),A=fe(F(he,new t.ConeGeometry(1,1,21,1,!0),l.length,g));A.name="Dust in the boxes";for(const S of[y,A])S.frustumCulled=!1,S.instanceMatrix.setUsage(t.DynamicDrawUsage);const U=W(),D=W(),m=W(),o=new t.Color(8829946),c=new t.Color(16765080),w=new t.Color(16762514),d=new t.Color(16771541),r=new t.Color(14250374),s=new t.Color(12360701),b=new t.Color,{lerp:_}=t.MathUtils;return ke(3,S=>{U.set(0,13,-22),z(S,0,0,0,0,0,0,0,0)},y,A),function(f,M){const p=f.time,x=q.value.w,{x:P,y:v,z:j,w:B}=me.value,G=B*(1-.69*q.value.x),C=f.dance?f.motion.centre:null;C?U.copy(C).setY(C.y+3.8):U.set(0,13,-22);const R=M*(1-oe(f.ending||0,.061,1.32)),Q=C?oe(f.motion.beat,.051,.794)*(1-x):0;te.target.position.set(0,15.73-2.73*$,-22).lerp(U,R),te.angle=.359+.131*$+.293*R,te.color.setHex(16766125).lerp(w,P).lerp(d,R).lerp(c,x),te.intensity=(te.intensity+R*(982+531*q.value.z)+241*G)*(1-.54*x),O.position.set(-18,16,-29+14.5*R),O.target.position.set(0,10,-19).lerp(U,R),O.color.setHex(16740961).lerp(r,P).lerp(o,Math.max(R,.864*Q)).lerp(s,j*.86),O.intensity=(O.intensity+R*(1389+298*q.value.z)+319*G)*(1-.75*x),O.intensity*=.591+.409*$,z(p,x,P,v,j,G,Q,M,R)};function z(S,f,M,p,x,P,v,j,B){A.visible=ce()>0&&f<.989;for(let G=0;G<l.length;G++){const C=l[G],R=C.x<0?-1:1,Q=!!(G&1),Z=Q?2.14+1.22*$:5.43+2.76*$+1.47*M,X=Q?U.x+R*2.79:R*(3.12+1.68*x),de=Q?Math.max(8.14,U.y+2.14):12.77,K=Q?B:j,T=_(Z*R,X,K)+R*(1.61*P+.47*Math.sin(S*.49+G)),Y=_(Q?14.21:12.67,de,K)+1.966*P+.498*Math.cos(S*.63+G);m.set(T,Y,_(Q?-22:-26.23,Q?U.z:-19.96,K)),b.setRGB(1-.317*p+.187*x,.919-.217*x,.784+.238*p),y.setColorAt(G,b.multiplyScalar((1+.18*P)*(1-.844*f)));const ee=D.subVectors(m,C).length();V.position.copy(C),V.scale.setScalar(1),V.quaternion.setFromUnitVectors(tt,D.normalize()),V.updateMatrix(),y.setMatrixAt(G,V.matrix),A.visible&&(V.position.lerp(m,.5),V.scale.set(3.4,ee,3.4),V.quaternion.setFromUnitVectors(Ee,D.negate()),V.updateMatrix(),A.setMatrixAt(G,V.matrix))}A.visible&&(A.instanceMatrix.needsUpdate=!0),y.instanceColor.needsUpdate=y.instanceMatrix.needsUpdate=!0}}const it=ue?null:qt();function Wt(){const{pitch:e,steel:a,blue:l,leaf:h,copper:i,frost:n}=ie,u=new t.Group;he.add(u),u.name="The midnight escapement",u.position.set(0,13.4,-19.31);const k=E(),y=E();for(const[p,x,P,v]of[[6.98,.143,e,0],[7.15,.057,a,.038],[6.774,.044,h,.047],[6.532,.019,n,.031],[5.347,.059,l,.058],[5.208,.034,i,.087],[3.49,.033,a,.077]])k.ring(P,[0,0,v],p,x,void 0,112);for(let p=0;p<12;p++){const x=p*H/12;k.rod(l,[7.17*Math.sin(x),7.17*Math.cos(x),0],[8.57*Math.sin(x),8.57*Math.cos(x),.013],.129,.027),k.ball(h,[6.98*Math.sin(x),6.98*Math.cos(x),.135],[.15,.15,.087],8)}for(const p of[-1,1])for(const x of[3.53,5.43]){const P=Math.sqrt(49.4209-x*x);k.rod(e,[p*x,P,-.081],[p*(x+.56),16.91,-.081],.059,.067),k.ball(a,[p*x,P,.018],.184)}F(u,k.bake("Suspended clock · inner race"));for(let p=0;p<4;p++){const x=p*H/96;y.rod(p===0?h:a,[6.81*Math.sin(x),6.81*Math.cos(x),.143],[(p===0?6.21:6.49)*Math.sin(x),(p===0?6.21:6.49)*Math.cos(x),.143],.042,.016,6)}y.feather(l,[0,3.46,.073],[0,0,-.22],2.69,.54,.134,.77),y.feather(a,[0,3.49,.134],[0,0,-.19],2.43,.157,.169,.664),y.feather(h,[.061,3.43,.127],[0,0,-.29],2.64,.047,.194,.76),y.ball(n,[.045,3.59,.237],[.069,.128,.044],7);const g=F(u,y.bake("Escapement teeth"),24);for(let p=0;p<24;p++)re(g,p,0,0,0,0,0,-H*p/24);const A=Ne(u,new t.PlaneGeometry(20.4,20.4),new t.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{dust67:ve,clock67:I,cue67:q},vertexShader:`varying vec2 p67;
        void main(){p67=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p67;uniform sampler2D dust67;uniform float clock67;uniform vec4 cue67;
        void main(){
          float r=length(p67);
          if(r>10.19)discard;
          float angle=atan(p67.y,p67.x+.00001);
          float a=angle*.15915494;
          float d=abs(r-3.24);
          float travel=clock67*.012;
          float fall=texture2D(dust67,vec2(2.*a+travel-r*.047,.097*r-travel*.76)).b;
          float cloud=texture2D(dust67,vec2(3.*a-travel*.67,.163*r-.296*fall)).b;
          float particles=smoothstep(.36,.789,.59*fall+.41*cloud);
          float corona=exp(-d*.81)*(.34+1.16*particles)+.134*particles;
          float halo=exp(-d*15.)+.317*exp(-abs(r-6.65)*9.);
          float stream=pow(max(0.,cos(2.*angle+.29*r+clock67*.37)),12.);
          float lobe=.41+.54*stream+.38*cue67.z;
          vec3 tint=mix(vec3(.287,.512,1.259),vec3(.97,.148,.372),cue67.x);
          tint=mix(tint,vec3(.489,.906,.87),cue67.y*.631);
          vec3 core=vec3(.009,.007,.026)+vec3(.053,.024,.086)*pow(clamp(r/3.39,0.,1.),4.);
          vec3 light=tint*(corona*lobe+.78*halo)+.54*halo;
          vec3 color=mix(core,light,smoothstep(3.167,3.24,r));
          float alpha=(1.-smoothstep(6.41,10.14,r))*(1.-cue67.w*.58);
          gl_FragColor=vec4(color,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),"The hour that never ends");A.position.z=-.229;const U=new t.Group;U.name="Abyss · black-hole observatory",u.add(U);const D=new t.Mesh(new t.CircleGeometry(2.02,96),new t.MeshBasicMaterial({color:131851,transparent:!0,opacity:.96,side:t.DoubleSide}));D.position.z=-.27,U.add(D);const m=[];for(const[p,x,P]of[[2.42,.045,7179775],[3.05,.032,9393407],[3.78,.022,5626344],[4.67,.016,14908415]]){const v=new t.Mesh(new t.TorusGeometry(p,x,8,128),new t.MeshBasicMaterial({color:P,transparent:!0,opacity:.36,blending:t.AdditiveBlending,depthWrite:!1}));v.position.z=-.24,v.rotation.z=L()*H,U.add(v),m.push(v)}const o=new t.BufferGeometry,c=[],w=[];for(let p=0;p<220;p++){const x=L()*H,P=4.9+Math.pow(L(),.55)*5.1;c.push(Math.cos(x)*P,Math.sin(x)*P,.12+L()*.08);const v=L();w.push(.32+.58*v,.37+.46*(1-v),.82+.18*v)}o.setAttribute("position",new t.Float32BufferAttribute(c,3)),o.setAttribute("color",new t.Float32BufferAttribute(w,3));const d=new t.Points(o,new t.PointsMaterial({size:.045,vertexColors:!0,transparent:!0,opacity:.48,blending:t.AdditiveBlending,depthWrite:!1}));d.position.z=-.21,U.add(d);const r=new t.Color(8833021),s=new t.Color(16738435),b=new t.Color(9227201),_=new t.Color(2302787),z=new t.Color(4793142);let S=-1,f=-1,M=0;return ke(3,p=>{g.rotation.z=M+.052*p},g,A),function(x,P){const{time:v,wave:j,phase:B}=x,G=v<S||S<0,C=q.value,R=B==="combat"&&x.boss,Q=B==="draft";G&&(C.set(0,0,0,0),M=0,f=-1),j!==f&&(C.z=.97,f=j),S=v;const Z=G?.24:Math.min(.1,Math.max(0,P)),X=ye(Math.floor(Math.max(0,j-1)/6),0,7);C.x=se(C.x,R?1:x.elite&&B==="combat"?.35:0,2.39,Z),C.y=se(C.y,Q?1:0,2.38,Z),C.z=se(C.z,0,1.39,Z),C.w=se(C.w,B==="defeat"?1:0,2.67,Z),M+=Z*(.036+.067*C.x+.343*C.z),g.rotation.z=M,U.rotation.z-=Z*(.012+.003*X);const de=1+.018*X+.035*Math.sin(v*.37+X);U.scale.setScalar(de),D.material.opacity=.91+.045*Math.sin(v*.8);for(let Y=0;Y<m.length;Y++){const ee=m[Y];ee.rotation.z+=Z*(.18*(Y%2?1:-1))*(1+.12*X),ee.material.opacity=.24+.055*Math.min(7,X)+.08*Math.sin(v*(.7+Y*.19)+Y)}d.rotation.z+=Z*(.008+.003*X),d.material.opacity=.36+.06*Math.min(7,X);const K=.91+.13*C.z-.17*C.w;Be.color.setHex(13091821),Be.groundColor.setHex(8936313),Be.intensity=.811*K,$e.color.setHex(12244479),$e.intensity=1.456*K,pe.fog.color.copy(_).lerp(z,C.x*.67).lerp(new t.Color(1055558),Math.min(.42,X*.055)),pe.fog.density=.0157+7e-4*X,te.position.set(7,19,-14),te.target.position.set(-4,1,7),te.color.copy(r).lerp(b,C.y),te.angle=1.06,te.intensity=1789*K,O.position.set(-14,16,-12),O.target.position.set(4,3,-3),O.color.setHex(11899131).lerp(s,C.x),O.angle=1.16,O.intensity=1711*K,N.position.set(-3.3,14,17),N.target.position.set(1,1,5),N.angle=.744,N.color.setHex(16763799),N.intensity=546*K,Fe.position.set(0,7.73,-17.3),Fe.intensity=81+33*C.z,Fe.color.copy(r).lerp(s,C.x),bt.frame.value.set(v,.326+.154*C.z+.236*C.y,.947,.41*C.w),Ae.update(),Ue.update();const T=gt.fields;T.pit47.value=.566*K,T.practical47.value.copy(r).lerp(s,.55*C.x);for(let Y=0;Y<Ge.length;Y++){const ee=Ge[Y];ee.governor.rotation.z=(Y===1?-1:1)*(.29*M+Y*.37),T.fixtures47.value[Y].set(ee.point.x,2.21,ee.point.z,.76*K)}}}function It(){if(ue)return null;const e=[null,xe?.venues[1]?.world,xe?.venues[2]?.cargo,he].map(d=>d?.getObjectByName("Fauteuil"));if(!e.some(Boolean))return null;const a=De(288,512,"A17 · luggage check",d=>{const r=d.createLinearGradient(0,0,178,512);r.addColorStop(0,"#b09663"),r.addColorStop(.17,"#e4cc94"),r.addColorStop(.75,"#d6b97a"),r.addColorStop(1,"#bc945d"),d.fillStyle=r,d.fillRect(0,0,288,512),d.strokeStyle="#773331",d.lineWidth=5,d.strokeRect(16,23,256,463),d.lineWidth=2,d.strokeRect(24,31,240,447),d.save(),d.translate(144,153),d.scale(.53,.53),Qe(d,!0,"#713e2b"),d.restore(),d.fillStyle="#743135",d.fillRect(22,264,244,123),d.fillStyle="#ffe3a4",d.textAlign="center",d.font="bold 105px Georgia,serif",d.fillText("A17",144,361),d.fillStyle="#532735",d.font="bold 28px Georgia,serif",d.fillText("R É G I E",144,432);for(let s=0;s<23;s++)d.fillRect(35+s*9.4,449,3.7,s%3?11:19);for(let s=0;s<1260;s++)d.fillStyle=s%3?"rgba(255,242,170,.18)":"rgba(71,29,24,.12)",d.fillRect(L()*288,L()*512,1.1+L()*2.3,1.1+L()*4.1)}),{wine:l,gilt:h,copper:i,ink:n}=ie,u=E();u.bead(l,[[.013,-.016,-.151],[.009,.021,-.077],[.005,.028,-.018],[0,0,.011],[0,-.036,.01]],.021,14),u.ring(i,[0,-.027,.02],.022,.006,void 0,14),u.ball(h,[0,-.027,.021],[.011,.011,.006],9),u.ball(n,[0,-.027,.026],[.004,.004,.003],7);const k=u.bake("Luggage ribbon"),y=new t.PlaneGeometry(.144,.26,5,15),g=y.attributes.position,A=y.attributes.uv;for(let d=0;d<g.count;d++){const r=A.getX(d),s=1-A.getY(d),b=1-J(s,0,.193);g.setXYZ(d,g.getX(d)*(1-.274*b),-.259*s-(s>.99&&r<.22?.008*L():0),.004+.012*s*s+.006*Math.sin(s*5.6+r*1.67)*s)}y.computeVertexNormals();const U=new t.MeshStandardMaterial({map:a,metalness:.093,roughness:.791,side:t.DoubleSide});U.name="A17 · punched stock";const D=e.map(d=>{if(!d)return null;const r=F(d,k);r.position.set(-.388,.683,.419);const s=Ne(r,y,U,"A17 · archive check");return s.rotation.order="YXZ",s.rotation.x=-.143,s.receiveShadow=!0,s});let m=-1,o=0,c=-.143,w=0;return(d,r,s)=>{const b=D[d];if(!b)return;const _=r.time,z=r.velocity||0,S=_<m||m<0||_-m>.27||s>.11,f=d===3&&r.ending||0;S&&(c=-.143,w=0,o=z);const M=ye(z-o,-.86,.86),p=f>3.59?Math.exp(-6.3*(f-3.59))*Math.sin(22*(f-3.59)):0,x=-.139-.071*z-.018*Math.sin(_*2.73)-.16*p;w-=M*.69;const P=Math.max(1,Math.min(10,Math.ceil(112*s))),v=s/P;for(let j=0;j<P;j++)w+=(47.3*(x-c)-4.16*w)*v,c+=w*v,c>-.026&&(c=-.026,w=-.24*Math.abs(w));b.rotation.x=c,b.rotation.y=-.126+.091*Math.cos(_*3.13)+.088*z,b.rotation.z=.086+.042*Math.sin(_*2.79)-.127*p,m=_,o=z}}const rt=It(),lt=ue?Wt():null;let ze=-1,ge=-1,Ye=0,Oe=-10,Ze=-10,Xe=!1,He=0,_e=0;function Et(e){q.value.set(0,0,0,0),$=Re=0,me.value.set(0,0,0,0),Me.value.set(0,0,0,0),le.value.set(0,-1,8,0),ze=ge=-1,Ae.reset(e),Ue.reset(e),e===1&&ot({room:xe.venues[1],time:0,returnedAt:-5},0),e===2&&nt({time:0},0),e===3&&st(),e===3&&!ue&&(at({dance:!1,open:0},0,!0),it({time:0,dance:!1},0)),ue&&lt({time:0,wave:0,phase:"entry"},0)}function Nt(e,a){Ae.update(),Ue.update(),e.room.id===1&&ot(e,a),e.room.id===2&&nt(e,a),rt?.(e.room.id,e,a)}function be(e,a,l){const h=e?.x||0,i=e?.z??-1,n=Math.hypot(h,i);le.value.set(n>.24?h/n:0,n>.24?i/n:-1,0,l),Ze=a}function Qt(e,a,l,h){Ae.update(),Ue.update();const i=e.motion,n=!!e.dance,u=e.time<ge||ge<0,k=n?i.beat:e.poseTime??e.time;e.time<ge&&$<1&&(Re+=ge-e.time),$=n||e.phase>1?1:Math.max($,oe(Re+k,.109,2.437));const y=n?i.bellHits+i.collisions:0;u&&(ze=e.signals,q.value.z=0,Ye=e.phase,Oe=-10,Xe=n,_e=n?i.verse:0,He=y,Ze=-10,le.value.set(0,-1,8,0),n&&k<1&&be(null,0,1)),!n&&e.phase!==Ye?(Ye=e.phase,Oe=k,be(null,k,.864)):n&&!Xe?be(null,0,1):n&&i.verse!==_e?be(null,k,.927):n&&y>He?be(i.centre,k,1):!n&&e.signals>ze&&be(Ge[e.lastMirror]?.point,k,e.open>0?1:.724),He=y,Xe=n,_e=n?i.verse:0;const g=e.phase===2?n?1:oe(k-Oe,.033,1.956):0,A=n?oe(k,1.47,2.931):0,U=_e?e.mode==="change"?oe(i.elapsed,.131,1.774):1:0,D=le.value.z=ye(k-Ze,0,8),m=le.value.w*J(D,.04,.296)*(1-J(D,.372,1.326));me.value.set(g,A,U,m),ge=e.time,e.signals>ze&&(q.value.z=1),ze=e.signals;const o=h||e.mode==="cantata"||e.mode==="seal"||e.mode==="call"||e.mode==="lead"||e.mode==="hold"||e.mode==="windup"||e.mode==="conduct"||e.mode==="companyHold";q.value.x=se(q.value.x,o?1:0,6.2,a),q.value.y=l;const c=e.dance?e.mode==="leap"?.78:e.mode==="stagger"?1:.17+e.motion.drive*.28:.126;q.value.z=se(q.value.z,c,2.73,a),q.value.w=J(e.ending,.21,2.32),at(e,a,u),it?.(e,l),e.ending>0&&rt?.(3,e,a)}return{tools:zt,cue:q,exclude:Mt,reflection:kt,inject:At,venue:Et,park:Nt,stage:Qt,abyss:lt,projectedAudience:st,foyer:wt}};
