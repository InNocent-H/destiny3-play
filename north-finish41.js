window.NorthFinish41=async(r,P,j,X,n=null)=>{const E=RangeModels.imageAsset("AtelierBallast"),y=n?[].concat(n.glb):[NorthHallGLB];n?delete n.glb:delete window.NorthHallGLB;const[h,C]=await Promise.all([Promise.all(y.map(e=>new RangeGL.GLTFLoader().parseAsync(RangeModels.decode(e).buffer,""))),E]);y.length=0;const p=new r.Texture(C);p.wrapS=p.wrapT=r.RepeatWrapping,p.anisotropy=4,p.needsUpdate=!0;function I(){const e=NorthFlux41;delete window.NorthFlux41;const t=new r.Data3DTexture(RangeModels.decode(e.light),...e.shape);t.minFilter=t.magFilter=r.LinearFilter,t.wrapS=t.wrapT=t.wrapR=r.ClampToEdgeWrapping,t.unpackAlignment=1,t.needsUpdate=!0;const a=new r.DataTexture(RangeModels.decode(e.contact),...e.plan,r.RedFormat);return a.generateMipmaps=!0,a.minFilter=r.LinearMipmapLinearFilter,a.anisotropy=4,a.magFilter=r.LinearFilter,a.needsUpdate=!0,{field41:{value:t},contact41:{value:a}}}const b=new Map,w=[],v=new Map;function F(e){if(v.has(e))return v.get(e);const t=v.size,a=e.name;if(t>=256)throw Error("超出单组材质索引数量");v.set(e,t);const u=["Basalt","Precast","FaceConcrete"].includes(a)?1:["Foam","Fibreglass","SoundTrap"].includes(a)?2:["Honeycomb","Expanded"].includes(a)?3:["Laminate","Oak","Ash","Walnut"].includes(a)?4:["Travertine","Serpentine","Bardiglio"].includes(a)?8:["FileBlue","FileWine","FileTan","FileGreen","Paper","Kraft","Card"].includes(a)?9:["Sheet","Webbing","Hide","FireCanvas"].includes(a)?10:a==="Dichroic"?11:a==="Prism"?12:["Fern","FernTip","DarkMyrtle","Citrus","OliveLeaf","Fig","Hazel","SpottedLaurel","Lily","Stamen"].includes(a)?13:["Displays","Sapphire"].includes(a)?5:e.metalness>.52?6:7;return w.push(e.color.r,e.color.g,e.color.b,e.roughness,e.emissive.r*e.emissiveIntensity,e.emissive.g*e.emissiveIntensity,e.emissive.b*e.emissiveIntensity,e.metalness,u,0,0,0),t}for(const e of h)e.scene.updateMatrixWorld(!0);for(const e of h.flatMap(t=>t.scene.children)){if(b.has(e.name))throw Error("重复的模型名称 "+e.name);let t=0,a=0;const u=[];if(e.traverse(i=>{if(!i.isMesh)return;const l=i.geometry;t+=l.attributes.position.count,a+=l.index?.count||l.attributes.position.count,u.push(i)}),!t)continue;const B=new r.BufferAttribute(new Float32Array(3*t),3),_=new r.BufferAttribute(new Float32Array(3*t),3),L=new Uint8Array(t*4),k=new Uint8Array(t),x=new(t>=65536?Uint32Array:Uint16Array)(a),s=new r.Vector3,R=new r.Matrix3;let N=0,c=0;for(const i of u){const l=i.geometry,d=l.attributes.position,G=l.attributes.normal,f=l.attributes._chamber38;if(!f||f.itemSize!==4||f.count!==d.count)throw Error("缺少表面烘焙通道 "+e.name);R.getNormalMatrix(i.matrixWorld);for(let o=0;o<d.count;o++)s.fromBufferAttribute(d,o).applyMatrix4(i.matrixWorld),B.setXYZ(c+o,s.x,s.y,s.z),s.fromBufferAttribute(G,o).applyNormalMatrix(R),_.setXYZ(c+o,s.x,s.y,s.z),L.set([f.getX(o)*255+.5,f.getY(o)*255+.5,f.getZ(o)*255+.5,f.getW(o)*255+.5],(c+o)*4);if(k.fill(F(i.material),c,c+d.count),l.index)for(let o=0;o<l.index.count;o++)x[N++]=c+l.index.getX(o);else for(let o=0;o<d.count;o++)x[N++]=c+o;c+=d.count}const m=new r.BufferGeometry().setAttribute("position",B).setAttribute("normal",_);m.setAttribute("exposure41",new r.BufferAttribute(L,4,!0)),m.setAttribute("paint41",new r.BufferAttribute(k,1)),m.setIndex(new r.BufferAttribute(x,1)),m.computeBoundingSphere(),m.name=e.name,m.userData.paintLut=u.map(i=>F(i.material)),b.set(e.name,m)}for(const e of h)e.scene.clear();const z=new r.DataTexture(new Float32Array(w),3,w.length/12,r.RGBAFormat,r.FloatType);z.needsUpdate=!0;const g=new r.MeshStandardMaterial({envMapIntensity:.78});g.name=n?.name||"Brushed enamel / North",g.customProgramCacheKey=()=>n?.key||"North41 / solid / 1";const A={palette41:{value:z},grit41:{value:p},...n?n.params:I()};function M(e){const t=b.get(e);if(!t)throw Error("无法读取模型部件 "+e);return t}function U(e,t=!0){const a=new r.Mesh(M(e),g);return a.castShadow=t,a.receiveShadow=!0,a.name=e,a}const S=`
    varying vec3 world41;
    varying vec3 local41;
    varying vec4 wear41;
    flat varying vec4 pigment41;
    flat varying vec4 metal41;
    flat varying float family41;
  `,D=n?.irradiance||`
    precision highp sampler3D;
    uniform highp sampler3D field41;
    uniform sampler2D grit41;
    vec4 energy41(vec3 p){
      vec3 q=clamp((p+vec3(32.,0.,73.))/vec3(64.,10.5,100.),0.,1.);
      vec4 k=texture(field41,q);
      return vec4(k.rgb*k.rgb*2.88,k.a);
    }
  `,W=`
        vec3 vr41=normalize(world41-cameraPosition);
        vec3 rv41=reflect(vr41,n41);
        float fall41=pow(1.-abs(dot(n41,vr41)),3.);
        float k41=smoothstep(.03,.22,rv41.y);
        float line41=abs(mod(world41.z+rv41.z*(9.74-world41.y)/max(.041,rv41.y)+1.17,10.)-5.);
        float fuzz2=roughnessFactor*1.41+.019;
        float cap41=1.-smoothstep(1.28-fuzz2,1.28+fuzz2,line41);
        float glint41=k41*cap41*(.124+.501*fall41)*pow(1.-roughnessFactor,2.);
        totalEmissiveRadiance+=vec3(.51,.735,.93)*glint41*(.1+metalnessFactor*.471+clear41*.61);
        totalEmissiveRadiance+=diffuseColor.rgb*ambient41.rgb*ambient41.w*(.685-.31*metalnessFactor);
        // Long soft bounce from the canopy lamps, plus the cloth-lined floor.
        float canopy41=1.-smoothstep(1.02,2.04,abs(world41.z-12.627));
        float bay41=world41.x>16.?world41.x-23.:mod(world41.x+5.,10.)-5.;
        float edgeX=abs(bay41);
        float shade41=canopy41*(1.-smoothstep(3.15,3.534,world41.y))*(1.-smoothstep(2.55,2.814,edgeX));
        vec3 delta41=vec3(sign(bay41)*2.051-bay41,max(.172,3.271-world41.y),0.);
        float value41=clamp(.416+dot(n41,normalize(delta41))*.71,.0,1.);
        float spot41=shade41*(.391+.98*value41)/(.813+.094*dot(delta41,delta41));
        vec3 glow41=vec3(1.,.809,.623)*spot41*occ41;
        totalEmissiveRadiance+=glow41*(diffuseColor.rgb*(.384+coarse41)+vec3(.008,.009,.012));
        float brdf41=pow(clamp(dot(normalize(delta41),rv41),0.,1.),16.);
        totalEmissiveRadiance+=glow41*brdf41*(.042+.091*metalnessFactor);
  `;return g.onBeforeCompile=e=>{Object.assign(e.uniforms,A),e.vertexShader=S+`attribute float paint41; attribute vec4 exposure41; uniform highp sampler2D palette41;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        local41=position; wear41=exposure41;
        int id41=int(paint41+.5);
        pigment41=texelFetch(palette41,ivec2(0,id41),0);
        metal41=texelFetch(palette41,ivec2(1,id41),0);
        family41=texelFetch(palette41,ivec2(2,id41),0).r;
        vec4 object41=vec4(position,1.);
        #ifdef USE_INSTANCING
          object41=instanceMatrix*object41;
        #endif
        world41=(modelMatrix*object41).xyz;`),e.fragmentShader=S+D+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 n41=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec4 ambient41=energy41(world41+n41*.214);
        vec2 tex41=local41.xy+local41.z*vec2(.813,.466);
        vec2 macro41=world41.xy+world41.z*vec2(.723,-.512);
        vec3 a41=texture2D(grit41,tex41*.56).rgb;
        vec3 b41=texture2D(grit41,macro41*.143).rgb;
        vec3 mic41=texture2D(grit41,tex41*3.233).rgb;
        float distress41=smoothstep(.134,.789,b41.g)*.4+.6*a41.r;
        float edge41=wear41.y*(.26+.74*distress41);
        float film41=.99+a41.r*.217-.111+.313*(b41.g-.51);
        float lobe41=0.;
        float tooth41=0.;
        float clear41=0.;
        float coarse41=0.;
        vec3 base41=pigment41.rgb;
        // The patterned hardboard and mesh have different aspect and pitch.
        // Footprint-aware filtering preserves the large shapes in the distance.
        vec2 axis41=(abs(n41.y)>.774?local41.xz:tex41)*vec2(69.,112.);
        float taper41=1.-smoothstep(.345,.925,max(fwidth(axis41.x),fwidth(axis41.y)));
        vec2 mesh41=fract(axis41+vec2(.5*mod(floor(axis41.y),2.),0.))-.5;
        if(family41<1.5){
          coarse41=1.;
          film41*=.755+.438*b41.g+.146*(mic41.g-.5)-.311*a41.b;
          float seam41=abs(fract((macro41.x+.06)*.62)-.5);
          film41*=.864+.136*smoothstep(.0,.007,seam41);
          tooth41-=.248*a41.b;
        }else if(family41<=3.){
          float d41=length(mesh41*vec2(1.4,1.));
          float p41=family41==3.?.326:.231;
          float holes41=1.-smoothstep(p41-.086,p41+.034,d41);
          film41*=1.-mix(.132,.727*holes41,taper41);
          film41*=.899+.199*mic41.g;
          tooth41-=taper41*holes41*.717;
          coarse41=.54;
        }else if(family41==4.){
          vec3 grain41=texture2D(grit41,tex41*vec2(.128,2.36)).rgb;
          float tree41=sin((tex41.y+.034*grain41.y+.016*b41.r)*146.1);
          film41*=.775+.41*grain41.y+.066*tree41;
          lobe41+=tree41*.035;
          tooth41+=.38*grain41.x;
        }else if(family41==5.){
          clear41=1.;
          film41*=.876+.167*b41.g;
        }else if(family41==6.){
          float brush41=texture2D(grit41,tex41*vec2(.164,3.26)).x;
          film41*=.843+.314*brush41;
          lobe41+=brush41*.12-.06;
        }
        ${n?.pigments||""}
        float broken41=clamp(.48*b41.b+.76*a41.b-.11,0.,1.);
        film41+=.064*edge41-.104*wear41.a;
        base41=mix(base41,vec3(.424,.46,.48),edge41*(.061+.251*broken41)*(1.-coarse41));
        float occ41=clamp(.26+.83*wear41.x+.091*wear41.z-.087*wear41.a,.131,1.);
        diffuseColor.rgb=base41*max(.181,film41)*occ41;
        float scratch41=(.083+.133*coarse41)*a41.r+.047*mic41.g+tooth41;
        float fuzz41=lobe41+.128*(mic41.g-.5)+.201*(a41.g-.55)+.142*broken41;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(pigment41.a+fuzz41*.91+.063*wear41.a-.145*edge41,.115,.923);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=clamp(metal41.a+.169*edge41-.042*b41.b,0.,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 tangent41=vec2(dFdx(scratch41),dFdy(scratch41));
        normal=normalize(normal-vec3(tangent41*vec2(.82,.82),0.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance+=metal41.rgb*(.866+.134*wear41.r);
        ${n?.glare||W}
      `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse*=occ41*ambient41.w;
        reflectedLight.indirectSpecular*=occ41*ambient41.w;`),n?.complete?.(e)},{form:U,geo:M,mats:g,data:A,irradiance:D}};
