"use strict";window.A17Scenery=function({T:s,scene:ie,theatre:ue,ground:ve,chapter:Je,endless:re,grain:xt,clock:I,hemi:Be,sun:$e,lightRig:yt,practicals:gt,boxOffice:bt,stations:Le,organWings:Te}){const W=(...e)=>new s.Vector3(...e),$=Math.PI,Z=2*$,{smoothstep:O,smootherstep:K,damp:T,clamp:be}=s.MathUtils,q={value:new s.Vector4},Ge={value:new s.Vector4},Ve={value:new s.Vector4},de={value:new s.Vector4},ne={value:new s.Vector4(0,-1,8,0)},we={value:new s.Vector4};let X=0,Re=0;const[H,Q,N,Fe]=yt,me={value:xt},qe=[],We=[],et=[null,[],[],[]],wt={props:[],seek:null,use(e){this.props.length=0;const a=[];for(const[l,m]of et[e])this.props.push(...m),l&&a.push(l);this.seek=l=>{for(const m of a)m(l)}}};function Me(e,a,...l){et[e].push([a,l])}let Ie=31170017;function V(){return Ie=Math.imul(1664525,Ie)+1013904223>>>0,Ie/4294967296}function ae(){return be(ie.userData.pass51?.tier??1,0,3)}function se(e){return qe.push(e),e}function Mt(...e){qe.push(...e)}function kt(e){if(e)for(const a of qe)a.visible&&(We.push(a),a.visible=!1);else for(;We.length;)We.pop().visible=!0}const ee={leaf:[13409112,.86,.303],copper:[11887429,.796,.397],gilt:[15387274,.837,.22],tin:[3752794,.69,.394],blue:[1456454,.64,.327],pitch:[2236202,.62,.47],jade:[3765365,.55,.329],ivory:[16048039,.13,.234],steel:[11782097,.78,.26],plum:[7740216,.133,.497],wine:[12202563,.337,.349],ink:[1581365,.19,.523],honey:[16765834,.05,.158,2.64],frost:[11333119,.16,.226,2.13],porcelain:[15588030,.19,.301],pupil:[2306628,.41,.118],aubergine:[3219763,.4,.411]},Ce=new s.MeshStandardMaterial({vertexColors:!0,side:s.DoubleSide,envMapIntensity:.96});Ce.name="Burnished enamel · A17",Ce.onBeforeCompile=e=>{e.uniforms.grain67=me;const a=`varying vec3 body67,finish67;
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
        #include <opaque_fragment>`)};const Ee=W(0,1,0),tt=W(0,0,1);function E(){const e=[],a=[],l=[],m=[],i=[],o=new s.Matrix4,p=new s.Matrix3,M=new s.Quaternion,x=new s.Euler,y=W(),S=W(),U=new s.Color;function A(t,u,C=[0,0,0],w=[0,0,0],k=[1,1,1]){const[c,z,h,D=0]=u;U.setHex(c);const L=e.length/3;w.isQuaternion?M.copy(w):M.setFromEuler(x.set(w[0],w[1],w[2],"YXZ")),o.compose(y.fromArray(C),M,S.fromArray(k)),p.getNormalMatrix(o);const g=t.attributes.position,_=t.attributes.normal;for(let B=0;B<g.count;B++)y.fromBufferAttribute(g,B).applyMatrix4(o),e.push(y.x,y.y,y.z),y.fromBufferAttribute(_,B).applyNormalMatrix(p),a.push(y.x,y.y,y.z),l.push(U.r,U.g,U.b),m.push(z,h,D);if(t.index)for(const B of t.index.array)i.push(B+L);else for(let B=0;B<g.count;B++)i.push(L+B);t.dispose()}function v(t,u,C,w=9,k){A(new s.SphereGeometry(1,w,Math.max(4,w>>1)),t,u,k,typeof C=="number"?[C,C,C]:C)}function n(t,u,C,w,k=w,c=8){const z=W(...C).sub(W(...u)),h=W(...u).addScaledVector(z,.5);A(new s.CylinderGeometry(k,w,z.length(),c),t,h.toArray(),new s.Quaternion().setFromUnitVectors(Ee,z.normalize()))}function f(t,u,C,w=14){A(new s.TubeGeometry(new s.CatmullRomCurve3(u.map(k=>W(...k))),w,C,5),t)}function b(t,u,C,w,k,c=32,z=Z){A(new s.TorusGeometry(C,w,6,c,z),t,u,k)}function d(t,u,C,w,k,c,z=0,h=8){const D=[],L=[];for(let _=-1;_<=1;_+=2)for(let B=0;B<=h;B++){const P=B/h,j=D.length/3,F=z*P*P,Y=k*(.049+.951*Math.sin(Math.pow(P,1.23)*$)),le=c*(1.47*P-.937*P*P);D.push(F,P*w,le+c*.73*Y/k,F+_*Y,P*w,le),B>0&&L.push(..._===1?[j-2,j-1,j,j,j-1,j+1]:[j-2,j,j-1,j,j+1,j-1])}const g=new s.BufferGeometry;g.setAttribute("position",new s.Float32BufferAttribute(D,3)),g.setIndex(L),g.computeVertexNormals(),A(g,t,u,C)}function r(t){const u=new s.BufferGeometry;for(const[C,w]of[["position",e],["normal",a],["color",l],["plate67",m]])u.setAttribute(C,new s.Float32BufferAttribute(w,3));return u.setIndex(i),u.computeBoundingSphere(),u.name=t,u}return{part:A,ball:v,rod:n,bead:f,ring:b,feather:d,bake:r}}function R(e,a,l=0,m=Ce){const i=l?new s.InstancedMesh(a,m,l):new s.Mesh(a,m);return i.name=a.name,i.receiveShadow=!0,e.add(i),i}const zt={builder:E,dye:ee,mount:R,enamel:Ce,film:me,clock:I,level:ae},G=new s.Object3D;function te(e,a,l,m,i,o=0,p=0,M=0,x=1){G.position.set(l,m,i),G.rotation.set(o,p,M,"YXZ"),G.scale.setScalar(x),G.updateMatrix(),e.setMatrixAt(a,G.matrix)}function Ne(e,a,l,m){const i=new s.Mesh(a,l);return e.add(i),i.name=m,i}function St(){const a=new s.InstancedBufferAttribute(new Float32Array(72),3),l=new s.PlaneGeometry(.186,.354).rotateX(-$/2).translate(0,0,.065);l.setAttribute("imprint67",a),a.setUsage(s.DynamicDrawUsage);const m={value:0},i=new s.ShaderMaterial({uniforms:{clock67:I,grain67:me,yard67:m},depthWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        }`}),o=se(R(ie,l,24,i));o.name="Sole transfer · foyer and depot",o.instanceMatrix.setUsage(s.DynamicDrawUsage),o.frustumCulled=!1,o.renderOrder=-2,o.receiveShadow=!1;let p=0,M=-1,x=-1;function y(A){m.value=+(A===2),o.visible=!1,o.count=p=0,M=x=-1}function S(A,v,n,f){Math.abs(A.y)>.018||ae()===0||(G.position.set(A.x,.004,A.z),G.rotation.set(0,v,0),G.scale.setScalar(1),G.updateMatrix(),o.setMatrixAt(p,G.matrix),a.setXYZ(p,I.value,n,f),a.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,p=(p+1)%24,o.count=Math.min(24,o.count+1),o.visible=!0,M=I.value)}function U(){(x>I.value||I.value-M>8.61)&&(o.count=p=0),x=I.value,o.visible=o.count>0&&ae()>0}return ie.userData.tread67=S,{reset:y,update:U}}const Ae=St();function Ct(){const a=new s.InstancedBufferAttribute(new Float32Array(592),4),l=new s.InstancedBufferAttribute(new Float32Array(592),4),m=[],i=[],o=new s.InstancedBufferGeometry;for(let r=0;r<=5;r++){const t=m.length/3;for(const[u,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.push(u,C,r);i.push(t,t+1,t+2,t,t+2,t+3)}o.setIndex(i),o.setAttribute("position",new s.Float32BufferAttribute(m,3)),o.setAttribute("skate67",a.setUsage(s.DynamicDrawUsage)),o.setAttribute("course67",l.setUsage(s.DynamicDrawUsage)),o.instanceCount=0;const p={value:0},M=new s.ShaderMaterial({uniforms:{clock67:I,grain67:me,dust67:p},depthWrite:!1,transparent:!0,side:s.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-.6,polygonOffsetUnits:-1,vertexShader:`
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
        }`});M.forceSinglePass=!0;const x=se(R(ie,o,0,M));x.name="Boot wash · two heels",x.visible=!1,x.receiveShadow=!1,x.renderOrder=-1,x.frustumCulled=!1;const y=[W(),W()],S=[-1,-1];let U=0,A=-1,v=-1,n=0;function f(r){p.value=+(r===2),S[0]=S[1]=-1,o.instanceCount=U=0,A=v=-1,x.visible=!1}function b(r,t,u,C){if(ae()<=0||u<.13||Math.abs(t.y)>.018){S[r]=-1;return}const w=y[r],k=I.value-S[r];S[r]=I.value;const c=t.x-w.x,z=t.z-w.z,h=Math.hypot(c,z);if(k>.129||k<0||h>.96){w.copy(t);return}if(h<.087)return;const D=Math.ceil(h/.126),L=h/D;for(let g=0;g<D;g++){const _=(g+.5)/D;a.setXYZW(U,w.x+c*_,w.z+z*_,I.value-k*(1-_),u*C),l.setXYZW(U,c/h,z/h,L,n++%2048*.427),U=(U+1)%148}o.instanceCount=Math.min(148,o.instanceCount+D),a.needsUpdate=l.needsUpdate=!0,w.copy(t),A=I.value,x.visible=!0}function d(){(I.value<v||o.instanceCount&&I.value-A>2.82+p.value*3.1)&&(o.instanceCount=U=0,S[0]=S[1]=-1),v=I.value,x.visible=ae()>0&&o.instanceCount>0}return ie.userData.skid67=b,{reset:f,update:d}}const Ue=Ct();function At(e,a=!1){e.uniforms.cue67=q,e.uniforms.scan67=Ge,e.uniforms.sweep67=Ve,e.uniforms.house69=de,e.uniforms.ovation69=ne,e.uniforms.windows69=we;const l=ve?.venues[2];!a&&l?.bankShader&&(e.uniforms.relay71=l.relay,e.vertexShader=l.bankShader+e.vertexShader.replace("#include <project_vertex>",`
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
        #include <project_vertex>`));const m=a?"floor17":"prism38",i=a?"venue17":"scene38";let o=re?`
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
    `;!re&&!a&&(o+=`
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
`+e.fragmentShader.replace("#include <opaque_fragment>","vec3 point67="+m+";float room67="+i+`;
`+o+`
#include <opaque_fragment>`)}function De(e,a,l,m){const i=document.createElement("canvas");i.width=e,i.height=a;const o=i.getContext("2d");o.lineCap=o.lineJoin="round",m(o);const p=new s.CanvasTexture(i);return p.colorSpace=s.SRGBColorSpace,p.name=l,p.anisotropy=4,p}function Qe(e,a,l){e.save(),e.strokeStyle=e.fillStyle=l,e.lineWidth=5;const m=(i,o=!1)=>{const p=new Path2D(i);o?e.fill(p):e.stroke(p)};e.beginPath(),e.arc(0,0,149,0,Z),e.stroke();for(let i=0;i<24;i++)e.beginPath(),e.moveTo(0,-155),e.lineTo(0,i%3===0?-173:-160),e.stroke(),e.rotate(Z/24);if(a){m("M -113 7 C -74 11 -38 7 7 43 C 65 78 105 42 65 2 C 21 -38 -5 -104 55 -111 Q 83 -108 101 -70 Q 82 -82 68 -82 C 25 -97 52 -43 85 -8 C 163 93 26 114 -48 68 Q -75 56 -113 7 Z",!0),m("M 45 51 C -9 56 -80 -85 -94 -73 C -102 -18 -38 43 9 56 M 35 51 Q 10 42 -45 -80 Q -66 -59 -13 15 M 32 48 C 6 11 4 -18 3 -48 Q -9 -37 4 -8");for(let i=0;i<3;i++)e.beginPath(),e.moveTo(-86+15*i,91+12*i),e.lineTo(86-15*i,91+12*i),e.stroke()}else{m("M 5 -119 A 119 119 0 1 0 111 48 A 93 93 0 1 1 5 -119 Z",!0);for(const[i,o,p]of[[44,-51,26],[4,22,17],[90,-17,12],[-17,-36,7]])e.save(),e.translate(i,o),e.scale(p,p),m("M 0 -1 L .21 -.22 L .81 0 L .19 .17 L 0 1 L -.16 .2 L -.82 0 L -.19 -.22 Z",!0),e.restore()}e.restore()}function Ut(){return De(1024,1024,"Printed satin · swan and moon",e=>{for(let a=0;a<2;a++){const l="#d7ab63",m="#fff1c2";e.save(),e.translate(512*a,0);const i=e.createLinearGradient(0,0,0,1024);i.addColorStop(0,a?"#133e50":"#772338"),i.addColorStop(.6,a?"#1d5263":"#9e2a36"),i.addColorStop(1,a?"#102431":"#421323"),e.fillStyle=i,e.fillRect(0,0,512,1024);for(const o of[19,32,54])e.lineWidth=o===32?8:3,e.strokeStyle=l,e.beginPath(),e.moveTo(o,963-o),e.lineTo(o,28),e.lineTo(512-o,28),e.lineTo(512-o,963-o),e.lineTo(256,826-o),e.closePath(),e.stroke();for(let o=0;o<42;o++)e.strokeStyle="rgba(241,193,99,.1)",e.lineWidth=2,e.beginPath(),e.moveTo(256,718),e.lineTo(70+o*9,51),e.stroke();e.save(),e.translate(256,352),Qe(e,!a,m),e.restore(),e.fillStyle=m,e.textAlign="center",e.font="bold 109px Georgia,serif",e.fillText("A17",256,690),e.font="bold 30px Georgia,serif",e.fillText(a?"LA LUNE":"LE CYGNE",256,755),e.fillStyle=l;for(let o=0;o<13;o++){const p=o===6?7:3.1;e.beginPath(),e.arc(103+25.5*o,99+23*Math.sin($*o/12),p,0,Z),e.fill()}for(let o=0;o<576;o++)e.fillStyle=o%2?"rgba(20,15,28,.31)":"rgba(178,157,114,.19)",e.fillRect(12+487*V(),1024*V(),1.2+3.52*V(),1+12*V());e.restore()}})}function Dt(e){const a=Ut(),l=E(),m=[],{pitch:i,leaf:o,gilt:p,copper:M,honey:x}=ee;for(const v of[-1,1]){const n=v*18.24,f=-3.47;l.rod(i,[n,6.18,f],[n,10.37,f],.104,.056),l.ball(M,[n,10.41,f],.142),l.ball(x,[n,10.56,f],.089);for(const b of[-1,1]){const d=n+b*1.26;l.rod(o,[n,9.839,f],[d+1.061*b,9.839,f],.049,.034),l.ball(p,[d+1.061*b,9.839,f],.114),l.bead(M,[[n,8.53,f],[n+.327*b,9.23,f],[d,9.818,f]],.042,11);for(const r of[-.581,0,.581])l.rod(p,[d+r,9.84,f],[d+r,9.66,f],.029);m.push([d,8.271,f+.023])}}R(e.world,l.bake("Twin playbill masts"));const y=new s.PlaneGeometry(1.51,2.81,12,18),S=y.attributes.position;for(let v=0;v<S.count;v++){const n=y.attributes.uv.getX(v),f=y.attributes.uv.getY(v),b=.43*Math.max(0,1-Math.abs(n-.5)*2);S.setY(v,S.getY(v)+(b+(V()-.5)*.128)*(1-O(f,0,.263)))}const U=new s.MeshStandardMaterial({map:a,side:s.DoubleSide,roughness:.731,metalness:.074});U.onBeforeCompile=v=>{v.uniforms.clock67=I,v.vertexShader=`uniform float clock67;
`+v.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
          transformed.y+=hem67*hem67*(.107*swell67+.049*cos(warp67));`),v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*(.161+.42*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.74));
        #include <opaque_fragment>`)},y.name="Weathered playbills";const A=R(e.world,y,m.length,U);m.forEach((v,n)=>te(A,n,...v))}function _t(){const e=De(2112,112,"Carousel negative · gallop",a=>{for(let l=0;l<11;l++){a.save(),a.translate(96+192*l,61),a.fillStyle="#32232a",a.fillRect(-96,-61,192,112),a.strokeStyle="#be874e",a.lineWidth=1.7,a.strokeRect(-89,-51,178,93);for(let i=-4;i<=4;i++)for(const o of[-58,45])a.fillStyle="#edb577",a.fillRect(-3.5+18*i,o,7,3.5);const m=l*Z/11;a.translate(0,-6+3.7*Math.cos(m*2)),a.rotate(.058*Math.cos(m)),a.strokeStyle=a.fillStyle="#ffdd95",a.lineWidth=5;for(const i of[-1,1])for(const o of[-1,1]){const p=m+(o===1?0:$)+1.33*i,M=i*24,x=.761*Math.sin(p),y=.76*Math.cos(p);a.beginPath(),a.moveTo(M,0),a.lineTo(M+16*x,17-5*y),a.lineTo(M+26*x-7*y,34-6*y),a.stroke()}a.fill(new Path2D("M -34 -8 Q -19 -15 2 -10 Q 13 -12 24 -30 L 31 -43 L 34 -34 L 41 -37 L 54 -19 Q 55 -11 46 -13 L 34 -17 Q 33 -1 27 6 Q 20 12 4 8 L -15 8 Q -39 16 -34 -8 Z")),a.beginPath(),a.moveTo(-33,-5),a.quadraticCurveTo(-43,-14,-61,-5+8*Math.sin(m)),a.stroke(),a.restore()}});return e.wrapS=s.RepeatWrapping,e.repeat.x=2,e}function Pt(e){const{blue:a,leaf:l,gilt:m,steel:i,plum:o,pitch:p}=ee,M=E(),x=E(),y=.277,S=Math.cos(y),U=Math.sin(y),A=.165,v=(r,t)=>[r,1.181+t*S,.597+t*U];for(const r of[-1,1]){const t=r*A;M.bead(a,[[r*.321,1.412,.366],[r*.307,1.414,.573],[r*.262,1.411,.649],v(t,.231)],.027,7),M.rod(l,v(t,.161),v(t,.261),.042,.034,9),M.rod(m,v(t,.164),v(t,.186),.045,.045,9),M.rod(p,v(t,.157),v(t,.164),.027,.027,8),M.ball(m,[r*.302,1.416,.598],.034,7)}x.rod(i,[0,.029,0],[0,.28,0],.014,.014,8),x.rod(l,[0,.018,0],[0,.065,0],.033,.021,10),x.rod(o,[0,0,0],[0,.021,0],.026,.032,10),x.rod(m,[0,.277,0],[0,.296,0],.026,.022,8);const n=se(R(e.world,M.bake("A17 · cancelling press"),2)),f=se(R(e.world,x.bake("Paired ticket punches"),4)),b=[e.inbox,e.press].map((r,t)=>{r.updateMatrix(),n.setMatrixAt(t,r.matrix);const u={value:new s.Vector2},C=r.getObjectByName("Ribbon17").material,w=C.onBeforeCompile;return C.customProgramCacheKey=()=>"A17 / serial & counterfoil",C.onBeforeCompile=k=>{w(k),k.uniforms.ink69=u,k.fragmentShader=`uniform vec2 ink69;
`+k.fragmentShader.replace("#include <map_fragment>",`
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
        `)},{printer:r,ink:u,travel:[-1,-1]}}),d=new s.Matrix4;return f.instanceMatrix.setUsage(s.DynamicDrawUsage),f.boundingSphere=new s.Sphere(W(-.61,1.39,8.57),6.34),f.visible=!1,r=>{f.visible=!0;for(let w=0;w<2;w++){const{index:k,changed:c}=e.cues59[w],z=r.time-c,h=O(z,0,.246)*(1-O(z,.512,1.387)),D=k===1||k===2?.621:k===3?.456:.041;we.value.setComponent(w,D+.549*h)}const t=e.passAge,u=r.time-Math.max(r.placed58[0],r.placed58[1]);we.value.z=.803*O(t,.013,.461)*(1-O(t,1.403,2.25)),we.value.w=r.focus==="press"?.484:.865*O(u,.063,.477)*(1-O(u,1.173,2.116));let C=!1;for(let w=0;w<2;w++){const{printer:k,ink:c,travel:z}=b[w];for(let h=0;h<2;h++){const D=w?r.time-r.placed58[h]:e.passAge,L=!w||!!(r.punched&1<<h),g=D-(h&&(!w||r.placed58[0]===r.placed58[1])?.112:0),_=L?K(g,.884,1.019)*(1-K(g,1.078,1.286)):0;if(c.value.setComponent(h,L&&g>=1.012?1:0),z[h]===_)continue;C=!0,z[h]=_;const B=.093*(1-_);G.position.set((2*h-1)*A,1.181+B*S,.597+B*U),G.scale.setScalar(1),G.rotation.set(y,0,0),G.updateMatrix(),d.multiplyMatrices(k.matrix,G.matrix),f.setMatrixAt(2*w+h,d)}}C&&(f.instanceMatrix.needsUpdate=!0)}}function jt(e){const{pitch:a,blue:l,jade:m,leaf:i,ivory:o,honey:p,copper:M,steel:x,gilt:y}=ee,S=E(),U=E(),A=E(),v=E(),n=new s.Group;n.position.z=-3.8,e.world.add(n),n.name="The swan procession";for(const[c,z,h,D]of[[5.84,5.234,.072,l],[5.837,5.274,.034,i],[5.817,5.7,.057,i],[5.767,5.732,.029,p],[5.412,5.739,.087,m]])S.ring(D,[0,z,0],c,h,[$/2,0,0],98);for(let c=0;c<22;c++){const z=Math.sin(c*Z/22),h=Math.cos(c*Z/22);S.rod(M,[5.42*z,5.237,5.42*h],[5.42*z,5.691,5.42*h],.052,.063),S.rod(l,[5.42*z,5.691,5.42*h],[5.78*z,5.691,5.78*h],.046)}R(n,S.bake("Crown rail"));const f=_t(),b=Ne(n,new s.CylinderGeometry(5.807,5.807,.431,132,1,!0),new s.MeshStandardMaterial({map:f,emissiveMap:f,emissive:16765588,emissiveIntensity:.39,metalness:.273,roughness:.518,side:s.DoubleSide}),"The backwards race");b.position.y=5.464,U.rod(l,[-.5,.034,0],[.5,.034,0],.097,.094);for(const c of[-1,1])U.ball(i,[c*.48,.027,.045],.131,8);U.rod(y,[0,.034,0],[0,.39,0],.082,.059);const d=R(n,U.bake("Swan carriages"),11);A.ball(o,[0,.363,0],[.558,.246,.218],16,[0,0,-.059]),A.ball(i,[-.319,.277,0],[.346,.156,.174],11,[0,0,-.142]);const r=[[.28,.313,0],[.399,.498,0],[.341,.813,0],[.422,1.053,0],[.561,1.079,0],[.653,.968,0]];A.bead(o,r,.079,16),A.bead(i,r.map(([c,z])=>[c-.041,z+.041,.026]),.042,15),A.ball(o,[.656,.961,0],[.117,.106,.093],9,[0,0,-.47]),A.ball(a,[.678,.978,.083],.024,6),A.rod(M,[.718,.919,0],[.845,.786,0],.063,.009);for(let c=0;c<3;c++)A.feather(c===0?i:o,[-.319,.322,.036*c],[0,0,1.27-.237*c],.684-.09*c,.124,.049);for(let c=0;c<6;c++)v.feather(c===0?y:c%2?x:o,[.239-c*.044,.34,.106+c*.017],[0,0,.41+.207*c],.697+.167*Math.sin(c*.671),.094,.074,-.083);v.ball(i,[.189,.348,.238],.106),v.ball(p,[.198,.352,.324],.047,7);const t=R(n,A.bake("Eleven swans"),11),u=R(n,v.bake("Counterweighted pinions"),11);for(let c=0;c<11;c++)te(d,c,5.42*Math.sin(Z*c/11),5.788,5.42*Math.cos(Z*c/11),0,Z*c/11);for(const c of[t,u])c.instanceMatrix.setUsage(s.DynamicDrawUsage),c.boundingSphere=new s.Sphere(W(0,6.41,0),6.39);Dt(e);const C=Pt(e);Me(1,c=>{e.turn.rotation.y=-.096*c,e.ponies(c,0),k(c,0)},e.turn,n);let w=-1;return function(z,h){const D=z.time,L=1-O(D-z.returnedAt,.163,1.84);z.placed58&&C(z);const g=z.guest?.hp>0;q.value.set(e.turn.rotation.y*11,L*.948,0,g?1:0),D<w&&(f.offset.x=0),w=D,k(D,L),H.intensity=T(H.intensity,1127+177*L,6.4,h),Q.intensity=T(Q.intensity,599+(z.east?297:0)+87*L,3.96,h),N.intensity=T(N.intensity,1043+(z.west?373:0)+137*L,3.96,h)};function k(c,z){n.rotation.y=-e.turn.rotation.y*.693,f.offset.x=Math.floor(c*8.47)%11/11;for(let h=0;h<11;h++){const D=Z*h/11,L=.723+.277*z,g=L*Math.cos(c*2.17+D*3),_=L*Math.sin(c*2.17+D*3),B=5.42*Math.sin(D),P=5.42*Math.cos(D);te(t,h,B,5.866+.07*_,P,0,D,.067*g),te(u,h,B,5.866+.077*_,P,.196+.297*g,D,.078*_)}t.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0}}const ot=Je===1?jt(ve.venues[1]):null;function Bt(e){const a=De(1536,1024,"Back of scenery · inventory",n=>{for(let f=0;f<2;f++){n.save(),n.translate(0,512*f);const b=f?"#d7b490":"#e4cfaa",d=f?"#552e32":"#153e46";n.fillStyle=d,n.fillRect(0,0,1536,512),n.strokeStyle=n.fillStyle=b,n.lineWidth=8,n.strokeRect(28,28,1480,456),n.lineWidth=2,n.strokeRect(45,45,1446,422),n.save(),n.translate(273,254),Qe(n,f===0,b),n.restore(),n.fillRect(490,77,4,358),n.textAlign="left",n.font="bold 237px Georgia,serif",n.fillText("A 17",555,331),n.font="bold 42px Georgia,serif",n.fillText(f?"LA LUNE   /   02":"LE CYGNE   /   01",559,407),n.font="bold 47px Georgia,serif",n.fillText("Nº  3117",1162,169),n.font="bold 54px SimSun,serif",n.fillText("巡  游  团",1167,309);for(let r=0;r<27;r++)n.fillRect(1165+9*r,361,2+5*V(),35);n.fillRect(1162,206,243,3);for(let r=0;r<8;r++)n.fillRect(555+63*r,92,51,16);for(let r=0;r<140;r++){const t=V()*1536,u=V()*512,C=.77+V()**3*13.7,w=7+184*V();n.fillStyle=r%3===0?"rgba(129,98,75,.37)":"rgba(17,23,36,.24)",n.fillRect(t,u,C,w)}for(let r=0;r<3021;r++){const t=V()*1536,u=V()*512;n.fillStyle=r%4===0?"#775240":d,n.fillRect(t,u,1.73+13*V(),.42+4.363*V())}n.restore()}}),l=[];for(const[n,f]of[[1.78,0],[-36.89,0],[-.233,$],[37.22,$]])for(const b of[-1,1])l.push([b*8.58,5.923,n,f]);const m=new s.MeshStandardMaterial({map:a,metalness:.456,roughness:.671});m.onBeforeCompile=n=>{n.uniforms.relay71=e.relay;const f=`varying vec2 board71; varying vec3 hoods71;
`;n.vertexShader=e.bankShader+f+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec2 wall71=instanceMatrix[3].xz;
        // The two travelling flats swap sides behind the gate.
        vMapUv.y=.5*(.011+.978*vMapUv.y+step(wall71.x*sign(wall71.y),0.));
        board71=uv;
        hoods71=vec3(0.);
        if(wall71.y<0.){
          float drop71=wall71.x<0.?relay71.y:relay71.z;
          hoods71=bank71(wall71)*(.16*relay71.x+.817*drop71);
        }`),n.fragmentShader=f+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 dist71=vec2((abs(board71.x-.5)-.313)*3.,1.04-board71.y);
        float pool71=1.-smoothstep(.051,1.46,dot(dist71,dist71));
        outgoingLight+=diffuseColor.rgb*(vec3(.229,.193,.134)+hoods71*pool71);
        #include <opaque_fragment>`)};const i=new s.PlaneGeometry(7.71,2.569);i.name="Backlot stamps";const o=R(e.world,i,l.length,m),p=E(),{leaf:M,tin:x,pitch:y,copper:S,honey:U,steel:A}=ee;p.part(new s.BoxGeometry(7.84,2.69,.167),x,[0,0,-.118]);for(const n of[-1,1]){p.rod(S,[-3.84,1.294*n,.017],[3.84,1.294*n,.017],.034);for(const f of[-1,1]){p.rod(M,[3.652*n,1.158*f,-.04],[3.652*n,1.158*f,.067],.056,.072,6);const b=3.891*n;p.rod(y,[b,f*.411,-.122],[b,f*1.521,-.086],.048)}p.bead(y,[[3.44*n,-1.303,-.036],[2.27*n,-1.77,.019],[.831*n,-1.284,.062]],.026,13),p.bead(y,[[3.44*n,-1.293,-.04],[2.77*n,-1.585,.034],[1.677*n,-1.284,.014]],.022,12),p.rod(A,[2.41*n,1.314,-.052],[2.41*n,1.61,.48],.036),p.rod(y,[2.41*n,1.641,.44],[2.41*n,1.411,.42],.124,.261,9),p.ball(U,[2.41*n,1.392,.42],[.181,.097,.181],8)}const v=R(e.world,p.bake("Salvaged marquee cases"),l.length);l.forEach(([n,f,b,d],r)=>{te(v,r,n,f,b,0,d),te(o,r,n,f,b,0,d)})}function Lt(e){const a=[],l=[];for(let p=0;p<1872;p++){const M=p%2===0?-1:1,x=p%4<2?1:-1;p%5===0?a.push((V()-.56)*18.6,1.21+V()*6.73,V()*70-35):a.push(M*(18.57+2.34*V()),.39+V()*5.82,x*(.77+V()*34.61)),l.push(.133+.867*V())}const m=new s.BufferGeometry;m.setAttribute("position",new s.Float32BufferAttribute(a,3)),m.setAttribute("grainSize67",new s.Float32BufferAttribute(l,1));const i={value:new s.Vector4},o=se(new s.Points(m,new s.ShaderMaterial({uniforms:{clock67:I,scan67:Ge,sweep67:Ve,chair67:i},transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,vertexShader:`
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
        }`})));return o.name="Roving inspection · dust",e.world.add(o),Me(2,null,o),(p,M)=>{const x=ae();if(o.visible=x>0,!o.visible)return;m.setDrawRange(0,x>1?1872:943);const y=e.dolly.position;i.value.set(y.x,2.18+(p.hoist||0),y.z,be(p.velocity||0,0,1))}}function Gt(e,a){const{tin:l,copper:m,steel:i,gilt:o,blue:p,leaf:M}=ee,x=E(),y=E(),S=.184;x.rod(l,[-.183,0,0],[.183,0,0],S,S,12);for(const f of[-1,1])x.rod(m,[f*.167,0,0],[f*.216,0,0],.224,.224,12),x.rod(i,[f*.206,0,0],[f*.244,0,0],.139,.083,8),x.rod(o,[f*.221,0,.057],[f*.221,0,.196],.027,.021,6);y.rod(p,[0,.061,0],[0,.21,0],.076,.036),y.rod(M,[0,.042,0],[0,.089,0],.081,.081),y.rod(m,[0,.149,0],[0,.189,0],.061,.054),y.bead(i,[[0,.095,0],[0,.033,0],[.051,-.018,0],[.13,-.011,0],[.133,.044,0]],.026,8),y.rod(o,[-.04,.012,0],[.041,.012,0],.031,.031,6);for(const{d:f,top:b}of e.lift)for(const d of[-1,1]){const r=b.x+d*.273,t=b.z+f*S;a.rod(p,[r,b.y-.022,t],[r,11.594,t],.062,.041,7),a.rod(i,[r-d*.066,b.y,t],[r+d*.061,b.y,t],.044,.048,7)}const U=se(R(e.world,x.bake("Chair lift · windlasses"),4)),A=se(R(e.world,y.bake("Chair lift · spring catches"),4));for(const f of[U,A])f.instanceMatrix.setUsage(s.DynamicDrawUsage),f.boundingSphere=new s.Sphere(W(0,6.33,-33.16),5.97),f.visible=!1;let v=0,n=-1;return()=>{const{lock:f,approach:b}=e.pickup,d=e.dolly.position.z<-15.2;A.visible=d,U.visible=d&&ae()>0;const r=e.lift[0].stop.y;if(!(!d||v===r&&n===f)){v=r,n=f;for(let t=0;t<4;t++){const{top:u,stop:C,k:w,d:k}=e.lift[t],c=(u.distanceTo(C)-.31)/S;te(U,t,u.x,u.y,u.z+k*S,-k*c),te(A,t,C.x,C.y,C.z,0,w<0?0:$,(1-f)*b*w*.483)}U.instanceMatrix.needsUpdate=A.instanceMatrix.needsUpdate=!0}}}function Vt(e){const a=Lt(e);Bt(e);const l=E(),m=E(),i=E(),{blue:o,tin:p,pitch:M,copper:x,leaf:y,steel:S,honey:U}=ee;for(const g of[-1,1])for(const _ of[-1,1]){for(const B of[-1,1])l.rod(B===1?p:S,[(18.49+B*.189)*g,6.784,2.21*_],[(18.49+B*.189)*g,6.784,35.339*_],.054);for(let B=0;B<5;B++){const P=(2.87+7.926*B)*_;l.rod(p,[18.26*g,6.849,P],[21.42*g,6.849,P],.103),l.rod(o,[18.71*g,6.849,P],[21.42*g,8.11,P],.067),l.rod(x,[18.32*g,6.849,P-.135],[18.32*g,6.849,P+.135],.163,.163,9)}}const A=Gt(e,l);R(e.world,l.bake("Inspection gallery · twin rails")),m.part(new s.BoxGeometry(.672,.211,1.131),o,[0,-.144,0]);for(const g of[-1,1]){for(const _ of[-1,1])m.rod(S,[g*.092,.117,_*.346],[g*.276,.117,_*.346],.149,.149,12),m.rod(x,[g*.276,.117,_*.346],[g*.34,.117,_*.346],.084,.084,8);m.rod(y,[g*.274,.089,.32],[g*.274,-.367,-.16],.047),m.rod(p,[g*.193,-.17,.17],[g*.239,-.33,0],.097)}m.ball(M,[0,-.421,0],[.29,.223,.27]),i.rod(p,[0,0,-.17],[0,0,.193],.176,.284,14),i.rod(x,[0,0,.199],[0,0,.416],.242,.393,14),i.ring(S,[0,0,.42],.397,.031,void 0,14),i.ball(U,[0,0,.416],[.331,.331,.087],12);for(let g=-1;g<=1;g++)i.rod(M,[.151*g,-.32,.491],[.151*g,.32,.491],.012,.012,5);const v=R(e.world,m.bake("Inspection trolleys"),4),n=R(e.world,i.bake("Chair inspection · lamps"),4),f=new s.ShaderMaterial({uniforms:{clock67:I,grain67:me},transparent:!0,depthWrite:!1,side:s.BackSide,blending:s.AdditiveBlending,vertexShader:`varying vec2 u67;varying float edge67;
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
        }`}),b=se(R(e.world,new s.CylinderGeometry(.26,1.472,1,16,1,!0),4,f));b.name="Chair inspection · shaft";for(const g of[v,n,b])g.frustumCulled=!1,g.instanceMatrix.setUsage(s.DynamicDrawUsage);const d=[[2.64,13.14,23.9,33.19],[-7.81,-16.17,-24.51,-32.74]],r=[0,1,2,3,2,1,0],t=W(),u=W(),C=W(),w=new s.Color(10337791),k=new s.Color(16768422),c=new s.Color(16750955),z=new s.Color(11983359),h=new s.Color(1582908),D=new s.Color(4796997);return Me(2,g=>L({time:g},0,!0),v,n,b),L;function L(g,_,B=!1){const P=g.time;b.visible=ae()>0,B||A();const{approach:j,reach:F,height:Y,lock:le}=e.pickup,fe=e.dolly.position,he=2.06+Y,ce=g.track===4?1-K(fe.z,-27.2,-14.7):0;for(let J=0;J<4;J++){const Pe=J%2?-1:1,ct=d[J>>1],ft=P*.191+J*1.411+.193,pt=Math.floor(ft),ut=pt%6,dt=ct[r[ut]],Yt=ct[r[ut+1]],mt=ft-pt,Ot=K(mt,.33,.983),ht=dt+(Yt-dt)*Ot,Ke=J<2?ht:s.MathUtils.lerp(ht,-31.38,ce),Zt=2.519+1.795*Math.cos(P*.951+J*1.97),Xt=.607*Math.sin(mt*Z)+.347*Math.sin(P*.81+J*2.3);t.set(18.49*Pe,6.363,Ke),u.set(19.827*Pe,Zt,Ke+Xt);const Se=J<2?0:j;Se>0&&u.lerp(C.set(.386*Pe,he,fe.z-.143),Se);const Ht=C.subVectors(u,t).length(),je=J<2?Ge.value:Ve.value;if(Pe===1?(je.x=u.z,je.y=u.y-16*Se):(je.z=u.z,je.w=u.y-16*Se),te(v,J,t.x,6.784,Ke),G.quaternion.setFromUnitVectors(tt,C.normalize()),G.position.copy(t),G.scale.setScalar(1),G.updateMatrix(),n.setMatrixAt(J,G.matrix),!b.visible)continue;G.quaternion.setFromUnitVectors(Ee,C.negate());const vt=1-.611*Se;G.position.lerp(u,.5),G.scale.set(vt,Ht,vt),G.updateMatrix(),b.setMatrixAt(J,G.matrix)}if(a(g,_),b.visible&&(b.instanceMatrix.needsUpdate=!0),v.instanceMatrix.needsUpdate=n.instanceMatrix.needsUpdate=!0,B)return;const oe=1-O(e.dolly.position.z,-7.44,6.32),ze=!!(g.guest&&g.guest.hp>0&&g.guest.kind==="Dirge");q.value.x=T(q.value.x,ze?1:0,2.6,_),Q.intensity=1364+oe*479,H.intensity=1376-263*oe,N.position.z=27.3-47.23*oe,N.position.x=10+4.61*oe,N.target.position.z=25.8-46.1*oe,N.target.position.x=3.12-2.91*oe,N.intensity=1442-246*oe+313*q.value.x;const pe=e.relay.value,ge=K(g.hoist||0,.122,8.54);Q.target.position.set(0,1+10.59*j,-21.7-11.46*j),Q.angle=1.12-.837*j,Q.color.copy(c).lerp(z,.446*pe.y*(1-pe.w)).lerp(z,.742*j),N.color.copy(w).lerp(k,.559*pe.z*(1-pe.w)).lerp(k,j),ie.fog.color.copy(h).lerp(D,ge),ie.fog.density=.016-.0058*ge,N.position.x-=7.64*ce,N.position.z-=6.43*ce,N.target.position.y=1+(he-1)*j,N.target.position.z=s.MathUtils.lerp(N.target.position.z,fe.z,j),N.angle=.89-.594*j,N.intensity*=1-.271*F+.108*le,Q.intensity*=1-.583*F,H.intensity*=1-.417*F}}const nt=Je<3?Vt(ve.venues[2]):null;function Rt(){const e=E(),{leaf:a,plum:l,steel:m,gilt:i,honey:o}=ee;e.feather(a,[0,.11,0],[0,0,0],8.62,.509,.156,0,11),e.feather(l,[0,.51,.081],[0,0,0],7.91,.378,.159,0,10),e.rod(a,[0,.04,.088],[0,.04,.369],.169,.169,8),e.rod(i,[0,.04,.213],[0,.04,.261],.192,.192,8),e.rod(m,[0,.04,.128],[0,3.24,.313],.094,.047,7),e.bead(i,[[0,2.89,.313],[0,4.39,.354],[0,6.71,.31],[0,7.963,.231]],.033,7),e.ball(o,[0,7.972,.23],[.079,.182,.073],7);const p=7,M=Te[0].parent,x=R(M,e.bake("Organ · folding swan stops"),p*2);x.instanceMatrix.setUsage(s.DynamicDrawUsage),x.boundingSphere=new s.Sphere(W(0,11,-4.4),17.44);const y=new s.Color;let S=0,U=-1,A=-1,v=-1,n=-1,f=-1;function b(d,r,t){const u=d.dance?K(d.motion.beat,.094,1.21):0,C=d.phrase?.length||1,w=d.dance?0:d.open>0?1:.819*be((d.note||0)/C,0,1);S=t?w:T(S,w,w?7.28:3.19,r);const k=de.value.x,c=Math.min(ne.value.z,1.392);if(!(!t&&f===X&&Math.abs(S-U)<3e-4&&v===k&&n===c&&A===u)){f=X,U=S,v=k,n=c,A=u,x.visible=u<.995;for(let z=0;z<2;z++){const h=Te[z],D=z?1:-1,L=.71+.24*ne.value.x*D,g=k*(1-u);if(h.position.x=D*(7.41+.4*X+.948*g-.323*u),h.position.z=-2.73-.29*g-.533*u,h.rotation.y=-D*(.138+.172*X+.274*g-.208*u),!x.visible)continue;const _=-D*h.rotation.y,B=h.position.x+D*(.137*Math.cos(_)+.823*Math.sin(_)),P=h.position.z+.137*Math.sin(_)-.823*Math.cos(_);for(let j=0;j<p;j++){const F=j/(p-1),Y=z*p+j,le=c-.427*F,fe=ne.value.w*L*O(le,0,.199)*(1-O(le,.239,.932)),he=u===0?0:K(d.motion.beat,.094+.21*F,1.01+.197*F),ce=.189+.625*X+.353*k+.119*S+.081*fe,oe=Math.max(-.386,.134+.081*g+(F-.5)*ce*(1-.846*he)),ze=1.049+.146*Math.sin(F*$);te(x,Y,B,6.63,P-.217*j,0,0,-D*oe,ze);const pe=O(S,(j+.02)/p,(j+.88)/p),ge=(.551+.283*X+.108*k+.397*fe+.318*pe)*(1-.7*he);y.setRGB(ge,ge*(1-.256*k),ge*(1-.11*k)),x.setColorAt(Y,y)}}x.visible&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return b({dance:!1,open:0},0,!0),x.instanceColor.setUsage(s.DynamicDrawUsage),b}const at=re?null:Rt();function Ft(){const e=[],a=new s.Matrix4,l=W();if(ue.traverse(v=>{if(!(!v.isInstancedMesh||v.name!=="StallsFar"))for(let n=0;n<v.count;n++){v.getMatrixAt(n,a),l.setFromMatrixPosition(a);const f=Math.round(Math.atan2(l.x,l.z)*18/$),b=Math.round((l.y-3.06)/5.16),d=.5+.5*Math.cos(f*3.1+b*4.73+.28);if(V()>.112+d*.493||b>1&&d<.53)continue;const r=new s.Sphere(W(l.x,l.y+1.19,l.z),1.39);e.push({m:a.clone(),seed:V(),accent:V(),height:.894+.172*V(),bounds:r})}}),!e.length)return()=>{};for(let v=e.length-1;v>0;v--){const n=Math.floor((v+1)*V());[e[n],e[v]]=[e[v],e[n]]}const m=E(),i=[5784916,0,0],o=[16767652,1,0],p=[5655381,1,1],M=(v,n)=>new s.LatheGeometry(v.map(([f,b])=>new s.Vector2(f,b)),n);m.part(M([[.155,.411],[.132,.603],[.192,.918],[.243,1.037],[.207,1.082],[.061,1.117]],7),i,[0,0,-.041],void 0,[1,1,.677]),m.part(M([[.068,1.088],[.059,1.155],[.116,1.213],[.134,1.321],[.099,1.414],[.001,1.457]],7),o,[0,0,-.006],[.05,0,0],[.803,1,1]),m.part(M([[.211,1.361],[.209,1.377],[.13,1.385],[.115,1.462],[.001,1.477]],8),p,[0,0,-.03],[.034,0,0]);for(const v of[-1,1]){const n=[v*.21,.786,.143];m.rod(i,[v*.179,1.024,-.027],n,.076,.053,5),m.rod([11899769,v*2,0],n,[v*.144,1.031,.299],.045,.036,5),m.ball([16768953,v*2,1],[v*.138,1.068,.31],[.041,.084,.051],5,[.33,0,v*.17])}const x=new s.ShaderMaterial({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{clock67:I,cue67:q,cold67:{value:+re},house69:de,ovation69:ne},vertexShader:`attribute vec3 plate67;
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
        }`}),y=se(R(ue,m.bake("The missing audience · balcony projection"),e.length,x)),S=new s.Color,U=new Int32Array(e.length).fill(-1),A=[.32,.61,.87,1].map(v=>Math.round(e.length*v));return y.instanceMatrix.setUsage(s.DynamicDrawUsage),y.setColorAt(0,S),y.instanceColor.setUsage(s.DynamicDrawUsage),y.frustumCulled=!1,y.renderOrder=-2,function(n){const f=q.value.w<.998?A[ae()]:0;let b=0,d=!1;for(let r=0;r<f;r++){const t=e[r];n&&!n.intersectsSphere(t.bounds)||(U[b]!==r&&(U[b]=r,d=!0,y.setMatrixAt(b,t.m),y.setColorAt(b,S.setRGB(t.seed,t.accent,t.height))),b++)}y.count=b,y.visible=b>0,d&&(y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0)}}const st=Ft();function qt(){const e=E(),a=E(),l=[],{blue:m,pitch:i,steel:o,leaf:p,honey:M}=ee;for(const k of[-1,1])for(const[c,z,h]of[[33,-8.3,15.14],[33.5,18.4,11.29]]){const D=k*Math.sqrt(c*c-z*z);l.push(W(D,h,z)),a.rod(i,[D,h,z],[D*1.127,h+.53,z*1.127],.141),a.rod(o,[D,h,z],[D*1.084,h+2.17,z*1.084],.046)}e.rod(m,[0,0,-.531],[0,0,.019],.364,.491,14),e.rod(i,[0,0,.019],[0,0,.336],.491,.361,14);for(const[k,c]of[[.411,-.382],[.488,.043],[.37,.332]])e.ring(p,[0,0,c],k,.041,void 0,16);e.ball(M,[0,0,.341],[.311,.311,.078],12);for(let k=0;k<4;k++){const c=k*$/2;e.part(new s.BoxGeometry(.643,.038,.431),i,[.419*Math.sin(c),.419*Math.cos(c),.52],[0,0,-c])}R(ue,a.bake("Rear projection brackets"));const x=R(ue,e.bake("Box lanterns"),l.length),y=new s.ShaderMaterial({uniforms:{clock67:I,cue67:q,grain67:me,house69:de},side:s.BackSide,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,vertexShader:`varying vec2 uv67;varying float side67;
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
        }`}),S=se(R(ue,new s.ConeGeometry(1,1,21,1,!0),l.length,y));S.name="Dust in the boxes";for(const k of[x,S])k.frustumCulled=!1,k.instanceMatrix.setUsage(s.DynamicDrawUsage);const U=W(),A=W(),v=W(),n=new s.Color(8829946),f=new s.Color(16765080),b=new s.Color(16762514),d=new s.Color(16771541),r=new s.Color(14250374),t=new s.Color(12360701),u=new s.Color,{lerp:C}=s.MathUtils;return Me(3,k=>{U.set(0,13,-22),w(k,0,0,0,0,0,0,0,0)},x,S),function(c,z){const h=c.time,D=q.value.w,{x:L,y:g,z:_,w:B}=de.value,P=B*(1-.69*q.value.x),j=c.dance?c.motion.centre:null;j?U.copy(j).setY(j.y+3.8):U.set(0,13,-22);const F=z*(1-K(c.ending||0,.061,1.32)),Y=j?K(c.motion.beat,.051,.794)*(1-D):0;H.target.position.set(0,15.73-2.73*X,-22).lerp(U,F),H.angle=.359+.131*X+.293*F,H.color.setHex(16766125).lerp(b,L).lerp(d,F).lerp(f,D),H.intensity=(H.intensity+F*(982+531*q.value.z)+241*P)*(1-.54*D),Q.position.set(-18,16,-29+14.5*F),Q.target.position.set(0,10,-19).lerp(U,F),Q.color.setHex(16740961).lerp(r,L).lerp(n,Math.max(F,.864*Y)).lerp(t,_*.86),Q.intensity=(Q.intensity+F*(1389+298*q.value.z)+319*P)*(1-.75*D),Q.intensity*=.591+.409*X,w(h,D,L,g,_,P,Y,z,F)};function w(k,c,z,h,D,L,g,_,B){S.visible=ae()>0&&c<.989;for(let P=0;P<l.length;P++){const j=l[P],F=j.x<0?-1:1,Y=!!(P&1),le=Y?2.14+1.22*X:5.43+2.76*X+1.47*z,fe=Y?U.x+F*2.79:F*(3.12+1.68*D),he=Y?Math.max(8.14,U.y+2.14):12.77,ce=Y?B:_,oe=C(le*F,fe,ce)+F*(1.61*L+.47*Math.sin(k*.49+P)),ze=C(Y?14.21:12.67,he,ce)+1.966*L+.498*Math.cos(k*.63+P);v.set(oe,ze,C(Y?-22:-26.23,Y?U.z:-19.96,ce)),u.setRGB(1-.317*h+.187*D,.919-.217*D,.784+.238*h),x.setColorAt(P,u.multiplyScalar((1+.18*L)*(1-.844*c)));const pe=A.subVectors(v,j).length();G.position.copy(j),G.scale.setScalar(1),G.quaternion.setFromUnitVectors(tt,A.normalize()),G.updateMatrix(),x.setMatrixAt(P,G.matrix),S.visible&&(G.position.lerp(v,.5),G.scale.set(3.4,pe,3.4),G.quaternion.setFromUnitVectors(Ee,A.negate()),G.updateMatrix(),S.setMatrixAt(P,G.matrix))}S.visible&&(S.instanceMatrix.needsUpdate=!0),x.instanceColor.needsUpdate=x.instanceMatrix.needsUpdate=!0}}const it=re?null:qt();function Wt(){const{pitch:e,steel:a,blue:l,leaf:m,copper:i,frost:o}=ee,p=new s.Group;ue.add(p),p.name="The midnight escapement",p.position.set(0,13.4,-19.31);const M=E(),x=E();for(const[t,u,C,w]of[[6.98,.143,e,0],[7.15,.057,a,.038],[6.774,.044,m,.047],[6.532,.019,o,.031],[5.347,.059,l,.058],[5.208,.034,i,.087],[3.49,.033,a,.077]])M.ring(C,[0,0,w],t,u,void 0,112);for(let t=0;t<12;t++){const u=t*Z/12;M.rod(l,[7.17*Math.sin(u),7.17*Math.cos(u),0],[8.57*Math.sin(u),8.57*Math.cos(u),.013],.129,.027),M.ball(m,[6.98*Math.sin(u),6.98*Math.cos(u),.135],[.15,.15,.087],8)}for(const t of[-1,1])for(const u of[3.53,5.43]){const C=Math.sqrt(49.4209-u*u);M.rod(e,[t*u,C,-.081],[t*(u+.56),16.91,-.081],.059,.067),M.ball(a,[t*u,C,.018],.184)}R(p,M.bake("Suspended clock · inner race"));for(let t=0;t<4;t++){const u=t*Z/96;x.rod(t===0?m:a,[6.81*Math.sin(u),6.81*Math.cos(u),.143],[(t===0?6.21:6.49)*Math.sin(u),(t===0?6.21:6.49)*Math.cos(u),.143],.042,.016,6)}x.feather(l,[0,3.46,.073],[0,0,-.22],2.69,.54,.134,.77),x.feather(a,[0,3.49,.134],[0,0,-.19],2.43,.157,.169,.664),x.feather(m,[.061,3.43,.127],[0,0,-.29],2.64,.047,.194,.76),x.ball(o,[.045,3.59,.237],[.069,.128,.044],7);const y=R(p,x.bake("Escapement teeth"),24);for(let t=0;t<24;t++)te(y,t,0,0,0,0,0,-Z*t/24);const S=Ne(p,new s.PlaneGeometry(20.4,20.4),new s.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{dust67:me,clock67:I,cue67:q},vertexShader:`varying vec2 p67;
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
        }`}),"The hour that never ends");S.position.z=-.229;const U=new s.Color(8833021),A=new s.Color(16738435),v=new s.Color(9227201),n=new s.Color(2302787),f=new s.Color(4793142);let b=-1,d=-1,r=0;return Me(3,t=>{y.rotation.z=r+.052*t},y,S),function(u,C){const{time:w,wave:k,phase:c}=u,z=w<b||b<0,h=q.value,D=c==="combat"&&u.boss,L=c==="draft";z&&(h.set(0,0,0,0),r=0,d=-1),k!==d&&(h.z=.97,d=k),b=w;const g=z?.24:Math.min(.1,Math.max(0,C));h.x=T(h.x,D?1:u.elite&&c==="combat"?.35:0,2.39,g),h.y=T(h.y,L?1:0,2.38,g),h.z=T(h.z,0,1.39,g),h.w=T(h.w,c==="defeat"?1:0,2.67,g),r+=g*(.036+.067*h.x+.343*h.z),y.rotation.z=r;const _=.91+.13*h.z-.17*h.w;Be.color.setHex(13091821),Be.groundColor.setHex(8936313),Be.intensity=.811*_,$e.color.setHex(12244479),$e.intensity=1.456*_,ie.fog.color.copy(n).lerp(f,h.x*.67),ie.fog.density=.0157,H.position.set(7,19,-14),H.target.position.set(-4,1,7),H.color.copy(U).lerp(v,h.y),H.angle=1.06,H.intensity=1789*_,Q.position.set(-14,16,-12),Q.target.position.set(4,3,-3),Q.color.setHex(11899131).lerp(A,h.x),Q.angle=1.16,Q.intensity=1711*_,N.position.set(-3.3,14,17),N.target.position.set(1,1,5),N.angle=.744,N.color.setHex(16763799),N.intensity=546*_,Fe.position.set(0,7.73,-17.3),Fe.intensity=81+33*h.z,Fe.color.copy(U).lerp(A,h.x),bt.frame.value.set(w,.326+.154*h.z+.236*h.y,.947,.41*h.w),Ae.update(),Ue.update();const B=gt.fields;B.pit47.value=.566*_,B.practical47.value.copy(U).lerp(A,.55*h.x);for(let P=0;P<Le.length;P++){const j=Le[P];j.governor.rotation.z=(P===1?-1:1)*(.29*r+P*.37),B.fixtures47.value[P].set(j.point.x,2.21,j.point.z,.76*_)}}}function It(){if(re)return null;const e=[null,ve?.venues[1]?.world,ve?.venues[2]?.cargo,ue].map(d=>d?.getObjectByName("Fauteuil"));if(!e.some(Boolean))return null;const a=De(288,512,"A17 · luggage check",d=>{const r=d.createLinearGradient(0,0,178,512);r.addColorStop(0,"#b09663"),r.addColorStop(.17,"#e4cc94"),r.addColorStop(.75,"#d6b97a"),r.addColorStop(1,"#bc945d"),d.fillStyle=r,d.fillRect(0,0,288,512),d.strokeStyle="#773331",d.lineWidth=5,d.strokeRect(16,23,256,463),d.lineWidth=2,d.strokeRect(24,31,240,447),d.save(),d.translate(144,153),d.scale(.53,.53),Qe(d,!0,"#713e2b"),d.restore(),d.fillStyle="#743135",d.fillRect(22,264,244,123),d.fillStyle="#ffe3a4",d.textAlign="center",d.font="bold 105px Georgia,serif",d.fillText("A17",144,361),d.fillStyle="#532735",d.font="bold 28px Georgia,serif",d.fillText("R É G I E",144,432);for(let t=0;t<23;t++)d.fillRect(35+t*9.4,449,3.7,t%3?11:19);for(let t=0;t<1260;t++)d.fillStyle=t%3?"rgba(255,242,170,.18)":"rgba(71,29,24,.12)",d.fillRect(V()*288,V()*512,1.1+V()*2.3,1.1+V()*4.1)}),{wine:l,gilt:m,copper:i,ink:o}=ee,p=E();p.bead(l,[[.013,-.016,-.151],[.009,.021,-.077],[.005,.028,-.018],[0,0,.011],[0,-.036,.01]],.021,14),p.ring(i,[0,-.027,.02],.022,.006,void 0,14),p.ball(m,[0,-.027,.021],[.011,.011,.006],9),p.ball(o,[0,-.027,.026],[.004,.004,.003],7);const M=p.bake("Luggage ribbon"),x=new s.PlaneGeometry(.144,.26,5,15),y=x.attributes.position,S=x.attributes.uv;for(let d=0;d<y.count;d++){const r=S.getX(d),t=1-S.getY(d),u=1-O(t,0,.193);y.setXYZ(d,y.getX(d)*(1-.274*u),-.259*t-(t>.99&&r<.22?.008*V():0),.004+.012*t*t+.006*Math.sin(t*5.6+r*1.67)*t)}x.computeVertexNormals();const U=new s.MeshStandardMaterial({map:a,metalness:.093,roughness:.791,side:s.DoubleSide});U.name="A17 · punched stock";const A=e.map(d=>{if(!d)return null;const r=R(d,M);r.position.set(-.388,.683,.419);const t=Ne(r,x,U,"A17 · archive check");return t.rotation.order="YXZ",t.rotation.x=-.143,t.receiveShadow=!0,t});let v=-1,n=0,f=-.143,b=0;return(d,r,t)=>{const u=A[d];if(!u)return;const C=r.time,w=r.velocity||0,k=C<v||v<0||C-v>.27||t>.11,c=d===3&&r.ending||0;k&&(f=-.143,b=0,n=w);const z=be(w-n,-.86,.86),h=c>3.59?Math.exp(-6.3*(c-3.59))*Math.sin(22*(c-3.59)):0,D=-.139-.071*w-.018*Math.sin(C*2.73)-.16*h;b-=z*.69;const L=Math.max(1,Math.min(10,Math.ceil(112*t))),g=t/L;for(let _=0;_<L;_++)b+=(47.3*(D-f)-4.16*b)*g,f+=b*g,f>-.026&&(f=-.026,b=-.24*Math.abs(b));u.rotation.x=f,u.rotation.y=-.126+.091*Math.cos(C*3.13)+.088*w,u.rotation.z=.086+.042*Math.sin(C*2.79)-.127*h,v=C,n=w}}const rt=It(),lt=re?Wt():null;let ke=-1,xe=-1,Ye=0,Oe=-10,Ze=-10,Xe=!1,He=0,_e=0;function Et(e){q.value.set(0,0,0,0),X=Re=0,de.value.set(0,0,0,0),we.value.set(0,0,0,0),ne.value.set(0,-1,8,0),ke=xe=-1,Ae.reset(e),Ue.reset(e),e===1&&ot({room:ve.venues[1],time:0,returnedAt:-5},0),e===2&&nt({time:0},0),e===3&&st(),e===3&&!re&&(at({dance:!1,open:0},0,!0),it({time:0,dance:!1},0)),re&&lt({time:0,wave:0,phase:"entry"},0)}function Nt(e,a){Ae.update(),Ue.update(),e.room.id===1&&ot(e,a),e.room.id===2&&nt(e,a),rt?.(e.room.id,e,a)}function ye(e,a,l){const m=e?.x||0,i=e?.z??-1,o=Math.hypot(m,i);ne.value.set(o>.24?m/o:0,o>.24?i/o:-1,0,l),Ze=a}function Qt(e,a,l,m){Ae.update(),Ue.update();const i=e.motion,o=!!e.dance,p=e.time<xe||xe<0,M=o?i.beat:e.poseTime??e.time;e.time<xe&&X<1&&(Re+=xe-e.time),X=o||e.phase>1?1:Math.max(X,K(Re+M,.109,2.437));const x=o?i.bellHits+i.collisions:0;p&&(ke=e.signals,q.value.z=0,Ye=e.phase,Oe=-10,Xe=o,_e=o?i.verse:0,He=x,Ze=-10,ne.value.set(0,-1,8,0),o&&M<1&&ye(null,0,1)),!o&&e.phase!==Ye?(Ye=e.phase,Oe=M,ye(null,M,.864)):o&&!Xe?ye(null,0,1):o&&i.verse!==_e?ye(null,M,.927):o&&x>He?ye(i.centre,M,1):!o&&e.signals>ke&&ye(Le[e.lastMirror]?.point,M,e.open>0?1:.724),He=x,Xe=o,_e=o?i.verse:0;const y=e.phase===2?o?1:K(M-Oe,.033,1.956):0,S=o?K(M,1.47,2.931):0,U=_e?e.mode==="change"?K(i.elapsed,.131,1.774):1:0,A=ne.value.z=be(M-Ze,0,8),v=ne.value.w*O(A,.04,.296)*(1-O(A,.372,1.326));de.value.set(y,S,U,v),xe=e.time,e.signals>ke&&(q.value.z=1),ke=e.signals;const n=m||e.mode==="cantata"||e.mode==="seal"||e.mode==="call"||e.mode==="lead"||e.mode==="hold"||e.mode==="windup"||e.mode==="conduct"||e.mode==="companyHold";q.value.x=T(q.value.x,n?1:0,6.2,a),q.value.y=l;const f=e.dance?e.mode==="leap"?.78:e.mode==="stagger"?1:.17+e.motion.drive*.28:.126;q.value.z=T(q.value.z,f,2.73,a),q.value.w=O(e.ending,.21,2.32),at(e,a,p),it?.(e,l),e.ending>0&&rt?.(3,e,a)}return{tools:zt,cue:q,exclude:Mt,reflection:kt,inject:At,venue:Et,park:Nt,stage:Qt,abyss:lt,projectedAudience:st,foyer:wt}};
