"use strict";window.Horizon78=function(ne){const{T:a,scene:L,renderer:G,hemi:O,sun:P,lightRig:ie,clock:Re,exclude:Be,cue:xe}=ne,{clamp:Ge,damp:ve,lerp:le,smoothstep:Te}=a.MathUtils,ge=Math.PI,W=ge*2,z=(...e)=>new a.Vector3(...e),w=e=>new a.Color(e),X=window.matchMedia("(prefers-reduced-motion: reduce)"),j=new a.Group;j.name="潮汐观测台",L.add(j);let Z=560761623;function f(){return Z=Math.imul(Z,1664525)+1013904223>>>0,Z/4294967296}const J=G.capabilities.maxCubemapSize<1024||(navigator.deviceMemory||8)<4,F=256,ce=F*F,T=new Uint8Array(ce*4);for(let e=0;e<ce;e++)T[4*e]=f()*256,T[4*e+2]=f()*256,T[4*e+3]=f()*256;for(let e=0;e<F;e++)for(let s=0;s<F;s++)T[4*(s+e*F)+1]=T[4*((s+37&255)+(e+17&255)*F)];const R=new a.DataTexture(T,F,F,a.RGBAFormat);R.name="Orbit · paired noise slices",R.minFilter=R.magFilter=a.LinearFilter,R.wrapS=R.wrapT=a.RepeatWrapping,R.needsUpdate=!0;const fe={value:0},K={value:new a.Vector4},Q={value:z()},$={value:w(10354175)},de={value:w(16753257)},A={value:w(16771527)},E={value:w(7905222)},V={lattice78:{value:R},evolve78:K,axis78:Q,flux78:$,heat78:de,white78:A,ice78:E,orbit78:fe},ee=`
    uniform sampler2D lattice78;
    float n78(vec3 p){
      vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      vec2 v=texture2D(lattice78,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).rg;
      return mix(v.x,v.y,f.z);
    }
    float dust78(vec3 p){
      float sum=0.,a=.54;
      const mat3 roll=mat3(.0,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
      for(int i=0;i<6;i++){
        sum+=a*n78(p);
        p=roll*p*2.076+vec3(3.93,11.47,-2.71);a*=.495;
      }
      return sum;
    }
    float hash78(vec2 p){
      vec3 p3=fract(p.xyx*vec3(.1031,.1099,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
  `,pe=`
    varying vec3 skyRay;
    void main(){
      skyRay=position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
    }
  `;function me(e,s,o){const r=new a.Mesh(new a.BoxGeometry(2,2,2),s);return r.name=o,r.frustumCulled=!1,r.renderOrder=990,e.add(r),r}function be(){const e=new a.Scene,s=G.getRenderTarget(),o=new a.WebGLCubeRenderTarget(J?512:1024,{type:a.UnsignedByteType,generateMipmaps:!0,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,depthBuffer:!1});o.texture.name="Tidal stream · distant gas and clusters";const r=new a.CubeCamera(.1,5,o),p=me(e,new a.ShaderMaterial({uniforms:V,vertexShader:pe,side:a.BackSide,depthWrite:!1,depthTest:!1,fragmentShader:ee+`
        varying vec3 skyRay;
        float stars(vec3 d,float scale,float threshold){
          vec3 p=d*scale,i=floor(p);
          vec2 key=i.xy+vec2(81.43,75.56)*i.z;
          float k=hash78(key);
          vec2 f=texture2D(lattice78,(key+.5)/256.).ba;
          vec3 offset=.2+.6*vec3(f,hash78(key+13.1));
          vec3 v=fract(p)-offset;
          float r2=dot(v,v);
          return step(threshold,k)*(exp(-170.*r2)+.043*exp(-23.*r2));
        }
        void main(){
          vec3 d=normalize(skyRay);
          vec3 p=d*3.1+vec3(14.02,7.71,3.52);
          vec3 shear=vec3(dust78(p),dust78(p+11.4),dust78(p-7.61))-.514;
          vec3 q=p+shear*.85;
          float filament=dust78(q*2.2+8.4);
          float details=dust78(q*7.5-11.73);
          float smoke=dust78(q*3.19+vec3(31.8,-16.4,6.1));
          float crease=abs(filament-.493+.079*(details-.47));
          float arc=d.y+.29*d.x+.21*d.z+.063*sin(4.3*d.z+2.4*d.y);
          float h=arc+.48*shear.x+.16*(filament-.5);
          float band=exp(-h*h*8.);
          float tail=exp(-abs(d.y-.57*d.x+.21*d.z+.41*shear.z)*4.6);
          float lane=band+.84*tail;
          float web=exp(-crease*16.)*(.14+.86*exp(-abs(h)*12.))+.55*exp(-abs(h)*18.);
          float frost=.18+.82*smoothstep(.23,.68,smoke+.12*shear.y);
          float intensity=lane*(.096+web)*(.13+1.9*pow(max(.02,details),2.))*frost;
          float region=smoothstep(-.14,.75,d.x+shear.y+d.z*.19);
          vec3 blue=mix(vec3(.015,.061,.122),vec3(.086,.344,.467),smoothstep(.21,.8,smoke));
          vec3 purple=mix(vec3(.073,.018,.122),vec3(.374,.128,.513),smoothstep(.28,.81,filament));
          vec3 gas=mix(blue,purple,region);
          vec3 color=vec3(.0021,.0034,.009)+vec3(.011,.016,.034)*(.47+smoke)*lane;
          color+=gas*intensity*1.31+vec3(.36,.436,.57)*pow(max(.0,intensity-.24),2.);
          color+=vec3(.096,.053,.119)*pow(smoke,3.5)*smoothstep(-.11,.53,d.z);
          color*=1.-.72*smoothstep(.53,.77,filament+smoke*.113);
          float dust=stars(d,225.,.57)*.32+stars(d,132.,.854)*.63+stars(d,47.,.946)*.92;
          color+=mix(vec3(1.,.812,.616),vec3(.566,.787,1.),details)*dust*(.72+.72*band);
          // Square-root storage preserves the dark end of the 8-bit cubemap.
          gl_FragColor=vec4(sqrt(clamp(color,0.,1.)),1.);
        }
      `}),"Nebula generator");try{r.update(G,e)}finally{G.setRenderTarget(s),p.geometry.dispose(),p.material.dispose()}return o}const ye=be();V.distant78={value:ye.texture};const Ae=me(j,new a.ShaderMaterial({name:"Mirage · bent light and differential rotation",uniforms:V,vertexShader:pe,depthWrite:!1,side:a.BackSide,fragmentShader:ee+`
      varying vec3 skyRay;
      uniform samplerCube distant78;
      uniform vec3 axis78,flux78,heat78,white78,ice78;
      uniform vec4 evolve78;
      uniform float orbit78;
      vec2 spin(vec2 p,float a){
        float c=cos(a),s=sin(a);
        return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
      }
      float threads(vec2 dir,float r,float pace){
        float a=pace/(.12+r*sqrt(r));
        vec2 flow=spin(dir,a);
        vec3 q=vec3(flow*2.5,r*8.7);
        float eddy=n78(q*.52);
        float turbulence=n78(q*vec3(2.,2.,1.7)+eddy*2.1);
        q.z+=(eddy-.5)*.15+(turbulence-.5)*.261;
        float striae=.55*n78(q*vec3(1.,1.,2.9))+.27*n78(q*vec3(2.2,2.2,7.9));
        striae+=.131*n78(q*vec3(6.1,6.1,18.7))+.049*n78(q*vec3(11.,11.,32.));
        return max(.0,striae+.14*eddy+.076*turbulence-.093);
      }
      vec3 heated(float st,float illumination){
        float hot=clamp(1.37*st-.427+.202*illumination,0.,1.);
        vec3 base=mix(heat78*vec3(.4,.18,.086),heat78,smoothstep(.08,.48,hot));
        vec3 light=mix(base,white78,smoothstep(.28,.96,hot));
        return light*(.029+13.2*pow(max(.0,st),4.1))*illumination;
      }
      void main(){
        vec3 d=normalize(skyRay);
        float f=dot(d,axis78);
        vec3 east=normalize(cross(axis78,vec3(0.,1.,0.))),north=cross(east,axis78);
        vec2 u=vec2(dot(d,east),dot(d,north));
        float radius=evolve78.x,angle=evolve78.y,k=evolve78.z,burst=evolve78.w;
        vec2 xy=spin(u,-angle)/radius;
        float r=length(xy);
        vec2 dir=xy/max(.00004,r);
        float bend=smoothstep(.01,.89,f)*(.279+.062*k)/max(.32,r*r);
        vec3 warped=normalize(d+axis78*bend+cross(d,axis78)*(.148*bend));
        vec3 space=textureCube(distant78,warped).rgb;
        space*=space;
        space*=mix(vec3(1.),ice78*2.9,.38*k);
        // Soft forward-scattering at the observation deck's horizon.
        space+=ice78*(.05+.023*burst)*exp(-abs(d.y+.077)*8.);
        vec3 color=space;
        if(f>.015){
          float t=orbit78*.46;
          float y=xy.y,x=xy.x;
          float aa=clamp(fwidth(r),.0012,.035);
          float side=.72+.43*dir.x;
          float ring=r-1.;
          float darkness=smoothstep(-aa,aa,ring);
          color*=darkness;
          float limb=exp(-abs(ring)*23.);
          float hotEdge=exp(-abs(ring)*179.);
          vec3 glow=mix(heat78,white78,.52)*(.13*limb+.43*hotEdge);
          // Light from behind the event horizon appears as two images.
          // The upper arc has the approaching limb and the larger area.
          if(ring>-.04 && ring<1.44){
            float apron=max(.0,ring);
            float uSide=smoothstep(-.067,.067,y);
            float curvature=mix(.65,1.08,uSide);
            float radial=apron/curvature;
            float warp=radial+.086*abs(dir.y)*smoothstep(.02,.496,radial);
            float thread=threads(dir,1.173+warp*2.2,t);
            float fade=exp(-5.9*radial);
            float roll=mix(.5,1.,uSide)*(.71+1.16*side);
            float image=fade*roll*(.27+.73*exp(-7.6*radial));
            vec3 arc=heated(thread,image);
            float subring=exp(-abs(ring-.046-.016*dir.y)*81.);
            glow+=darkness*(arc+heat78*fade*(.21+.12*k)+white78*.48*subring);
          }
          float photon=1.-smoothstep(.001,.0047+aa,abs(ring));
          glow+=white78*(.69+side)*(.55*limb+2.93*photon);
          glow*=.815+.19*burst;
          color+=glow;
          // The foreground sheet rotates in its own plane. The projected
          // front and back edges have different curvature and optical depth.
          float incline=.088+.029*k+.013*sin(orbit78*.047);
          float proj=incline*(.73+.27*f);
          float h=y-.068+.034*(1.-smoothstep(.34,1.6,abs(x)));
          float inner=1.16;
          float chord=sqrt(max(.0,inner*inner-x*x));
          float bandY=h+proj*chord;
          float q=clamp(-h/proj,-10.,10.);
          float outer=length(vec2(x,q));
          float orbit=max(inner,outer);
          float glint=exp(-abs(bandY+.016)*15.);
          float strip=smoothstep(-.078,.031,-bandY);
          if(abs(x)>inner-.022)strip=mix(strip,1.,smoothstep(inner-.022,inner+.13,abs(x)));
          float farSide=mix(1.,.21,smoothstep(.016,.33,h));
          float shape=exp(-max(0.,outer-1.16)*1.02)*strip*farSide;
          float occlude=smoothstep(-.021,.152,ring);
          float sheet=smoothstep(-.093,.017,-bandY)*(1.-smoothstep(.087,.559,-bandY));
          float border=(1.-smoothstep(4.8,7.21,outer))*mix(sheet,1.,occlude);
          if(outer<7.4||glint>.02){
            vec2 azimuth=normalize(vec2(x,q+.003));
            float thread=threads(azimuth,orbit+.088*n78(vec3(x*6.,h*29.,t*.65)),t);
            float grit=n78(vec3(azimuth*17.,orbit*5.1+t*.38));
            float hot=(.49+.38*side+.22*k)*(1.+.38*burst);
            float flow=(.756+.396*grit)*thread;
            vec3 light=heated(flow,shape*hot*2.82)+heat78*(.071+grit*.083)*shape;
            float optical=clamp(shape*(1.219+.567*thread),0.,1.);
            color=mix(color,vec3(.013,.006,.008),optical*border)+light*border;
            color+=heat78*(.038+.34*glint)*exp(-abs(x)*.22)*(.45+.6*grit)*border;
          }
          color+=heat78*(.14+.12*side)*exp(-abs(bandY)*12.)*exp(-.427*abs(x));
          float sideGlow=exp(-abs(abs(x)-1.036)*6.71-abs(y)*4.8);
          color+=white78*(.296+.719*side)*sideGlow;
          // A grazing photon trace and two ion jets appear in higher waves.
          float v=abs(y),w=abs(x+.041*y*sin(t*.19+y));
          float jets=exp(-w*14./max(.42,v-.71))*smoothstep(1.02,1.58,v)*exp(-max(0.,v-1.5)*.9);
          jets*=smoothstep(.35,.88,k)*(.48+.61*n78(vec3(x*3.,y*8.-t*1.1,k)));
          color+=flux78*jets*(.69+burst*.81);
          float outerRing=abs(r-1.29-.14*sin(orbit78*.092));
          color+=flux78*exp(-outerRing*58.)*max(.0,k-.49)*.31;
          color=mix(space,color,smoothstep(.015,.37,f));
        }
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),"弯曲星河 · 光子环");function we(){const e=new a.Group;e.name="潮汐破裂的卫星",e.position.set(-97,69,-158),j.add(e);const s=new a.ShaderMaterial({name:"Basalt · terminator",uniforms:V,side:a.DoubleSide,vertexShader:`
        varying vec3 stone78,surface78;
        varying float face78;
        attribute float rind;
        void main(){
          stone78=position;
          surface78=(modelMatrix*vec4(position,1.)).xyz;
          face78=rind;
          gl_Position=projectionMatrix*viewMatrix*vec4(surface78,1.);
        }
      `,fragmentShader:ee+`
        varying vec3 stone78,surface78;
        varying float face78;
        uniform vec3 white78,heat78,ice78,flux78;
        uniform vec4 evolve78;
        void main(){
          vec3 eye=normalize(cameraPosition-surface78);
          vec3 n=normalize(cross(dFdx(surface78),dFdy(surface78)));
          vec3 local=normalize(stone78);
          float crag=dust78(stone78*14.+8.64);
          float grit=n78(stone78*94.7);
          float frost=dust78(stone78*4.7+3.61);
          float rough=.66*crag+.34*grit;
          float obsidian=face78*(.16+.8*frost)*(.76+.33*rough);
          vec3 geo=normalize(mat3(viewMatrix)*n);
          vec3 crease=vec3(dFdx(rough),dFdy(rough),0.);
          vec3 radial=normalize(mix(n,local,.69*face78));
          vec3 sun=normalize(vec3(.81,.48,-.39));
          float nl=dot(radial,sun)+.38*(rough-.5)-dot(geo,crease)*.49;
          float diff=max(0.,nl);
          float rim=pow(1.-clamp(dot(radial,eye),0.,1.),4.);
          vec3 color=mix(vec3(.009,.012,.018),vec3(.028,.031,.045),obsidian);
          color*=.21+.97*rough;
          color+=white78*diff*mix(.08,.67,obsidian)*(.47+.63*rough);
          color+=ice78*rim*(.111+.76*max(0.,nl+.26))*face78;
          color+=ice78*.153*max(0.,dot(n,normalize(vec3(-.83,.45,-.52))))*obsidian;
          float magma=pow(1.-smoothstep(.51,.947,length(stone78)),1.45)*(1.-face78);
          color+=flux78*(.23+.48*evolve78.z)*magma*(.6+.53*crag);
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),o=[[z(.66,-.67,.35).normalize(),.26],[z(.37,.74,.56).normalize(),.55],[z(.94,.31,-.11).normalize(),.55],[z(-.64,.42,.63).normalize(),.57],[z(.52,-.29,.94).normalize(),.79],[z(.5,-.94,.09).normalize(),.73]],r=new Map;function p(t,c,d=!1){r.has(t)||r.set(t,{pos:[],rind:[],s:z(),count:0});const n=r.get(t);for(const i of c)n.pos.push(i.x,i.y,i.z),n.rind.push(d?0:1),d||(n.s.add(i),n.count++)}const m=new a.Vector3;function l(t,c,d,n){const i=n*5.08,x=.059*Math.sin(t.x*14+t.y*11+i)*Math.cos(t.z*9+i*2)+.052*Math.sin(t.y*29-t.z*18+i*4)*Math.cos(13*t.x+i)+.029*Math.sin(t.z*54+t.x*62+i)*Math.cos(64*t.y-t.x*21);return c.dot(t)+x-d}function h(t,c,d){if(c===o.length){for(let v=2;v<t.length;v++)p(d,[t[0],t[v-1],t[v]]);for(let v=0;v<t.length;v++){const q=t[v],C=t[(v+1)%t.length];if(!q.seam||!(q.seam&C.seam))continue;const B=q.clone().multiplyScalar(.57),N=C.clone().multiplyScalar(.57);p(d,[q,C,B,B,C,N],!0)}return}const[n,i]=o[c],x=1<<c,y=[],S=[];for(let v=0;v<t.length;v++){const q=t[v],C=t[(v+1)%t.length],B=l(q,n,i,c),N=l(C,n,i,c);if((B<0?y:S).push(q),B<0!=N<0){const se=q.clone().lerp(C,B/(B-N));se.seam=x|q.seam&C.seam,y.push(se),S.push(se)}}y.length>2&&h(y,c+1,d),S.length>2&&h(S,c+1,d|x)}const b=new a.IcosahedronGeometry(1,J?19:34),g=b.attributes.position,u=[];for(let t=0;t<72;t++)u.push([z(f()-.5,f()-.5,f()-.5).normalize(),.031+.176*f()**3]);for(let t=0;t<g.count;t+=3){const c=[];for(let d=0;d<3;d++){const n=z().fromBufferAttribute(g,t+d);let i=.012*Math.sin(13*n.z+7*n.y)*Math.cos(17*n.y-8*n.x)+.007*Math.sin(45*n.x+39*n.z)*Math.cos(54*n.y);for(const[x,y]of u){const S=m.subVectors(n,x).lengthSq()/(y*y);S>1.65||(i+=y*(.122*Math.exp(-39*(S-.88)**2)-.18*Math.max(0,1-S)))}c.push(n.multiplyScalar(1+i))}h(c,0,0)}b.dispose();const k=[];for(const[t,{pos:c,rind:d,s:n,count:i}]of r){const x=new a.BufferGeometry;x.setAttribute("position",new a.Float32BufferAttribute(c,3)),x.setAttribute("rind",new a.Float32BufferAttribute(d,1));const y=new a.Mesh(x,s);y.name="Lunar plate "+t,y.scale.setScalar(23.7),e.add(y);const S=t&1?1:0,v=n.normalize().multiplyScalar(t?.41+S*1.35+f()**2*2.98:0);k.push({item:y,offset:v,spin:(f()-.5)*.27,split:S})}const M=new a.Mesh(new a.IcosahedronGeometry(13.6,4),new a.MeshBasicMaterial({color:3157049,fog:!1}));return e.add(M),(t,c)=>{e.rotation.y=-.145+.067*Math.sin(t*.017)+.143*c,e.rotation.z=.09+.087*c;for(const{item:d,offset:n,spin:i,split:x}of k)d.position.copy(n).multiplyScalar(1+c*(1.93+x)+.12*Math.sin(t*.113+i*71)),d.rotation.z=i*(.6+1.18*c+.067*Math.sin(t*.126))}}function Me(){const e=new a.Group;e.name="破碎星带",j.add(e);const s=new a.IcosahedronGeometry(1,1),o=z(),r=new a.Object3D,p=new a.MeshStandardMaterial({color:15982811,metalness:.19,roughness:.86,flatShading:!0,fog:!1,envMapIntensity:.18}),m=J?105:229;for(let l=0;l<4;l++){const h=s.clone(),b=h.attributes.position;for(let u=0;u<b.count;u++){o.fromBufferAttribute(b,u);const k=.91+.12*Math.sin(12*o.z+4*o.x+l)+.13*Math.sin(15*o.y-6*o.z+18*l);o.multiplyScalar(k),o.x+=o.y*.41,o.z*=.76,b.setXYZ(u,o.x,o.y,o.z)}h.computeVertexNormals(),h.computeBoundingSphere();const g=new a.InstancedMesh(h,p,m);g.name="Ejecta "+l;for(let u=0;u<m;u++){const k=l===0||l===1,M=f(),t=M*W,c=k?-152+139*M+20*(f()-.5):Math.sin(t)*(121+f()*94),d=k?67-45*M+(f()-.5)*(9+32*f()):14+52*Math.cos(t+.63)+(f()-.5)*70,n=k?-130+62*(f()-.5):Math.cos(t)*(117+89*f());r.position.set(c,d,n),r.rotation.set(W*f(),W*f(),W*f());const i=(.134+3.26*f()**6)*(.41+.88*l/3);r.scale.set(1.3*i,(.46+f()*.58)*i,i),r.updateMatrix(),g.setMatrixAt(u,r.matrix);const x=.073+f()*.129;g.setColorAt(u,new a.Color(x,x*.91,x*.97))}g.computeBoundingSphere(),e.add(g)}return s.dispose(),(l,h)=>{e.rotation.z=.069*h+.034*Math.sin(.38*h+l*.027),e.rotation.y=.139*Math.sin(l*.018)-.127*h,e.children[1].position.set(4.6*Math.sin(l*.044),3.97*Math.cos(l*.049),0),e.children[2].rotation.y=l*.0034,e.children[3].rotation.y=-l*.0021}}const ze=we(),ke=Me(),Se=HorizonDeck78({...ne,root:j,uniforms:V,random:f}),ue=[[16749906,16768947,6392759,10354175,.212,-.044],[16742459,16772829,5274576,9431034,.236,-.031],[13915901,16374527,5934798,6291199,.251,.114],[7113471,12841983,5004730,8445951,.269,.187],[3329519,14088447,8874695,10943743,.235,.112],[16740749,16768696,7427758,16757418,.259,-.102],[16730154,16759944,5862074,16341380,.274,-.179],[14832335,16379391,4681629,7727871,.285,-.049],[16749385,16773075,8213142,16775375,.296,.041]].map(([e,s,o,r,p,m])=>({warm:w(e),hot:w(s),dark:w(o),jet:w(r),radius:p,tilt:m}));let _=0,D=-1,te=0,U=0,Y=0;const ae=w(13228798),qe=w(16768959),he=w(4935026);function oe(e,s){const o=Math.max(1,e.wave||1),r=e.time<D||D<0,p=(o-1)/47*8;r?_=p:_=ve(_,p,.71,s),o>U&&U>0&&(Y=o%6===1?1:.48),Y=r?0:Y*Math.exp(-s*1.4),U=o;const m=_/8,l=Math.min(7,Math.floor(_)),h=_-l,b=ue[l],g=ue[l+1];de.value.copy(b.warm).lerp(g.warm,h),A.value.copy(b.hot).lerp(g.hot,h),E.value.copy(b.dark).lerp(g.dark,h),$.value.copy(b.jet).lerp(g.jet,h),r?te=0:te+=Math.max(0,e.time-D)*(1+.47*m),D=e.time;const u=fe.value=te*(X.matches?.21:1),k=e.boss&&e.phase==="combat"?.18:0,M=X.matches?k:Y+k,t=.5+.5*Math.sin(u*.381);K.value.set(le(b.radius,g.radius,h)+.0027*t+.004*M,le(b.tilt,g.tilt,h)+.029*Math.sin(u*.083),m,M),Q.value.set(.203+.046*Math.sin(.037*u)-.106*m,.334+.013*Math.sin(.059*u)+.033*m,-1).normalize(),xe.value.set(m,.1+.4*m,M,0),ze(u,m),ke(u,m),Se(u,m,M);const[c,d,n,i]=ie;P.color.copy(qe).lerp(A.value,.48),P.intensity=2.17+.17*t+.23*M,O.color.copy(ae).lerp(E.value,.13),O.groundColor.copy(he),O.intensity=1.29,c.color.copy(A.value),c.intensity=830+150*t,d.color.copy($.value),d.intensity=663+420*M,n.color.copy(A.value),n.intensity=641,i.intensity=146,i.color.copy(E.value)}function je(){L.background=w(461591),L.fog.color.setHex(2107716),L.fog.density=.0031,P.position.set(13,26,-31),P.target.position.set(0,0,0);const[e,s,o,r]=ie;e.position.set(9,24,7),e.target.position.set(-3,1,-3),e.angle=1.04,s.position.set(-19,13,-14),s.target.position.set(0,3,-2),s.angle=1.18,o.position.set(-4,19,22),o.target.position.set(4,1,9),o.angle=.97,r.position.set(0,9,0),r.distance=23,D=-1,U=0,Y=0,oe({wave:1,time:0,phase:"entry"},0)}let I=0,H=0;const Fe={render(e,s,o,r,p){const m=X.matches||!p.hdr||p.mode==="fast";if(!o&&(m||r||document.hidden||s-I<(p.slow?66:40)))return;H||(H=s);const l=(s-H)*.001;oe({wave:1,time:l,phase:"entry"},I?(s-I)*.001:0),G.render(L,e),I=s},close(){H=I=0,D=-1},moving(){return null}},Ce={lighting(e,s,o,r,p,m,l){Northlight53.illuminate(e,m,l,1),o.position.set(-.51,.88,-.38).normalize(),r.position.copy(Q.value).normalize(),o.intensity=2.67,r.intensity=2.83+.23*K.value.w,o.color.copy(ae),r.color.copy(A.value),p.intensity=1.35,p.color.copy(ae),p.groundColor.copy(he)},reflect(e){if(!re){const s=new a.Scene,o=new a.PMREMGenerator(G);s.add(j);try{re=o.fromScene(s,.016,.07,396)}finally{e.add(j),o.dispose()}}e.environment=re.texture}};let re;return{advance:oe,lobby:Fe,reset:je,lighting:Ce}};
