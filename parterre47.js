window.Parterre47=(()=>{const t=THREE,P=t.MathUtils.smoothstep;async function ie(l){const u=window.Rampe47[l];delete window.Rampe47[l];const[a,i,b]=u.size,h=a*i*b,w=atob(u.data),p=new Uint8Array(w.length);for(let s=0;s<p.length;s++)p[s]=w.charCodeAt(s);const y=new Blob([p]).stream().pipeThrough(new DecompressionStream("deflate")),S=new Uint8Array(await new Response(y).arrayBuffer());if(S.length!==h*8)throw Error("场地光照数据尺寸错误");const r=s=>{const V=new Uint8Array(h*4);for(let d=0;d<4;d++){let n=(s+d)*h,m=d;for(let o=0;o<i*b;o++){let R=0;for(let M=0;M<a;M++,m+=4)V[m]=R+=S[n++]}}const k=new t.Data3DTexture(V,a,i,b);return k.minFilter=k.magFilter=t.LinearFilter,k.unpackAlignment=1,k.needsUpdate=!0,k.name="Parterre A17 "+l+(s?" / direction":" / irradiance"),k};return{size:u.size,irradiance:r(0),moment:r(4),count:u.lights}}const se=`
    uniform highp sampler3D energy47,angular47;
    uniform vec3 spacing47;
    uniform vec4 fixtures47[4];
    uniform vec3 practical47;
    uniform float pit47;
    void lantern47(vec3 point,vec3 n,vec3 v,vec3 tint,float roughness,
      inout vec3 light,inout vec3 sheen,inout float indirect){
      // A non-linear height spacing reserves the densest band for hands and props.
      vec3 location47=vec3(.5+point.x*spacing47.x,
        (sqrt(.054289+.06*max(0.,point.y))-.233)*spacing47.y,.5+point.z*spacing47.z);
      float inside47=1.-smoothstep(.46,.514,max(max(abs(location47.x-.5),abs(location47.z-.5)),location47.y-.52));
      vec4 power47=texture(energy47,location47);
      vec4 wave47=texture(angular47,location47);
      float access47=mix(1.,min(1.,power47.a*1.064),inside47);
      // Dim the house lights as the stage detaches.
      vec3 received47=5.*power47.rgb*power47.rgb*inside47*pit47;
      vec3 moment47=(wave47.xyz*2.-1.);
      float strength47=dot(moment47,moment47);
      vec3 vDir47=mat3(viewMatrix)*moment47*inversesqrt(max(.0025,strength47));
      vec3 partial47=vDir47+v;
      float fres47=1.-max(.0,dot(v,n));
      fres47*=fres47;
      vec3 glint47=mix(tint,vec3(1.),.47*fres47*fres47);
      float pinch47=max(.0,dot(n,partial47*inversesqrt(max(.002,dot(partial47,partial47)))));
      float key47=clamp(.317+.624*dot(n,mat3(viewMatrix)*moment47),.057,1.);
      light=received47*key47;
      float glaze47=pow(pinch47,mix(14.,112.,pow(1.-roughness,2.)));
      sheen=received47*glint47*key47*glaze47*strength47*(.83-.47*roughness);
      indirect=clamp(.27+.63*access47+.1*mix(1.,wave47.a,inside47),.314,1.);
      if(fixtures47[0].w>.001){
        for(int k=0;k<4;k++){
          vec4 lamp47=fixtures47[k];
          vec3 delta=lamp47.xyz-point;
          float fall=dot(delta,delta);
          if(lamp47.w>.001&&fall<36.){
            vec3 d=mat3(viewMatrix)*delta*inversesqrt(max(.00001,fall));
            float mask47=1.-fall*.02777778;
            float cosine47=max(0.,dot(n,d));
            vec3 step47=practical47*(lamp47.w*mask47*mask47/(.539+fall));
            vec3 h=d+v;
            float spec=pow(max(.0,dot(n,h*inversesqrt(max(.0001,dot(h,h))))),mix(24.,225.,1.-roughness));
            light+=step47*(.051+.949*cosine47);
            sheen+=step47*glint47*spec*cosine47*(1.8-1.62*roughness);
          }
        }
      }
    }
  `;function le(l,u,a){Object.assign(l.uniforms,u);const i=a?"floor17":"prism38";l.fragmentShader=se+l.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      vec3 transfer47,specular47;
      float visibility47;
      lantern47(${i},normal,normalize(vViewPosition),material.specularColor,roughnessFactor,transfer47,specular47,visibility47);
      reflectedLight.indirectDiffuse=(reflectedLight.indirectDiffuse+
        transfer47*material.diffuseColor*.31831)*visibility47;
      reflectedLight.indirectSpecular=(reflectedLight.indirectSpecular+specular47)*mix(.733,1.,visibility47);
    `)}function ce(l,u,a){const[i,b,h]=l.size,w=Math.min(i-1.0001,Math.max(0,u.x*2+i*.5-.5)),p=Math.min(b-1.0001,Math.max(0,(Math.sqrt(.054289+.06*Math.max(u.y,0))-.233)/.03-.5)),y=Math.min(h-1.0001,Math.max(0,u.z*2+h*.5-.5)),S=w|0,r=p|0,s=y|0,V=w-S,k=p-r,d=y-s,n=l.irradiance.image.data,m=l.moment.image.data;a.fill(0);for(let o=0;o<8;o++){const R=(((s+(o>>2))*b+r+(o>>1&1))*i+S+(o&1))*4,M=(o&1?V:1-V)*(o&2?k:1-k)*(o&4?d:1-d)/255;for(let z=0;z<4;z++)a[z]+=M*n[R+z],a[z+4]+=M*m[R+z]}for(let o=0;o<3;o++)a[o]=5*a[o]*a[o],a[o+4]=2*a[o+4]-1;return a}async function fe(l){const u=window.Brass47[l];delete window.Brass47[l];const a=new Float32Array(256);for(let i=0;i<256;i++)a[i]=i<48?2**(i-32)/255:0;for(const i of u){const[b,h]=i.dims,w=b*h,p=atob(i.image),y=new Uint8Array(p.length);delete i.image;for(let n=0;n<y.length;n++)y[n]=p.charCodeAt(n);const S=new Blob([y]).stream().pipeThrough(new DecompressionStream("deflate")),r=new Uint8Array(await new Response(S).arrayBuffer());if(r.length!==w*4)throw Error("场地反射数据尺寸错误");for(let n=0;n<h*4;n++){const m=(n+1)*b;for(let o=n*b+1;o<m;o++)r[o]+=r[o-1]}const s=new Uint16Array(w*4),V=l===1?1.11:l===2?1.51:1.276,k=l===1?[.041,.034,.042]:l===2?[.036,.044,.053]:[.046,.039,.052];for(let n=0;n<w;n++){const m=a[r[3*w+n]]*V,o=Math.max(r[n],r[w+n],r[2*w+n])*m,R=m*(1+.453*P(o,1.136,4.83))*Math.min(1,14.5/Math.max(.001,o));for(let M=0;M<3;M++)s[4*n+M]=t.DataUtils.toHalfFloat(r[w*M+n]*R+k[M]);s[4*n+3]=15360}const d=new t.DataTexture(s,b,h,t.RGBAFormat,t.HalfFloatType);d.minFilter=d.magFilter=t.LinearFilter,d.mapping=t.CubeUVReflectionMapping,d.needsUpdate=!0,d.name="A17 "+l+" / "+i.name,i.texture=d,i.origin=new t.Vector3().fromArray(i.position)}return u}function me(){const l=new t.Vector3,u=new t.Vector3,a=new t.Vector3;return(i,b,h,w)=>{let p=null,y=0,S=0;const r=i.userData;for(const s of b){const[V,k,d]=s.range;a.subVectors(h.position,s.origin);const n=a.x*a.x/(V*V)+a.y*a.y/(k*k)+a.z*a.z/(d*d),m=1-P(n,.053,1);y<m?(S=y,y=m,p=s):m>S&&(S=m)}y=.918*Math.max(0,y-S),r.parterre47=w,r.probeMix=y,r.farProbe=p&&y>5e-4?p.texture:null,r.farProbe?(l.subVectors(h.position,p.origin),u.fromArray(p.bounds),r.origin47=l,r.box47=u):r.box47=null}}async function pe(l,u){const a=[],i=me();await Promise.all(Array.from({length:4-l},async(e,c)=>{const f=l+c,[x,g]=await Promise.all([ie(f),fe(f)]);a[f]=x,x.rooms=g})),delete window.Rampe47,delete window.Brass47;let b=0,h=null,w=!1;const p=Array.from({length:4},()=>new t.Vector4(0,0,0,0)),y=new t.Color,S=new t.Vector3,r={energy47:{value:null},angular47:{value:null},spacing47:{value:S},fixtures47:{value:p},practical47:{value:y},pit47:{value:1}},s=new t.Vector3,V=new t.Vector3,k=new t.Vector3,d=new Float32Array(8),n=new t.Color,m=new t.Color,o=new t.Color,R=new t.Color,M=new t.Vector3,z=new t.Vector3,T=new t.Vector3,J=new t.Vector3,K=new t.Vector3,X=new t.Color,Y=new t.Color,Z=new t.Color,ee=new t.Color,ue=new t.Color(16765091),he=new t.Color(12046079),de=[null,12302547,10338026,11843812],ge=[null,9003349,5596555,8868195],we=new t.Color(1,1,1);let O=1,Q=1,$=1;function ye(e){b=e,Northlight53.enter(e),h=a[e],w=!1;const[c,f,x]=h.size;S.set(2/c,1/(.03*f),2/x),r.energy47.value=h.irradiance,r.angular47.value=h.moment,r.pit47.value=1;for(const g of p)g.w=0;y.setHex(e===2?5898222:7602159)}function xe(e,c,f){if(b===1)c.mirrors.forEach((x,g)=>{const q=e.lane===x?4.3:.433,B=p[g];B.set(x.eye.x,x.eye.y,x.eye.z,t.MathUtils.damp(B.w,q,12,f))});else if(b===2){const x=c.cradle;x.updateWorldMatrix(!0,!1);for(let g=0;g<4;g++)s.set(g&1?.936:-.936,1.382,g&2?1.212:-1.212).applyMatrix4(x.matrixWorld),p[g].set(s.x,s.y,s.z,1.052)}}function ve(e,c,f,x,g,q){const B=e.time,A=e.mode==="end"?1-.76*P(e.ending,.61,3.36):1;r.pit47.value=(1-.324*g)*A,c.forEach((F,E)=>{const C=A*(1-P(g,0,.36))*(.461+.018*Math.sin(1.711*B+2*E)+(f===E+1?3.74*x:0)),_=p[E];s.set(0,2.21,.3).applyQuaternion(F.stand.quaternion).add(F.stand.position),_.set(s.x,s.y,s.z,t.MathUtils.damp(_.w,C,17,q))})}function te(e,c){const f=Math.max(e.r,e.g,e.b,.001);return e.multiplyScalar(1/f).lerp(we,c),f}function H(e,c,f){e.r+=c.r*f,e.g+=c.g*f,e.b+=c.b*f}const L=new t.Vector3;function ne(e,c,f,x){if(!w||f>.39){e.copy(c);return}if(f<=0)return;L.crossVectors(e,c);const g=L.length(),q=e.dot(c);if(g<1e-5){if(q>=0)return;L.set(0,1,0),Math.abs(e.y)>.96&&L.set(1,0,0),L.cross(e)}const B=Math.atan2(g,q)*(1-Math.exp(-12.433*f)),A=B/Math.pow(1+(B/(x*f))**4,.25);e.applyAxisAngle(L.normalize(),A).normalize()}function be(e,c,f,x,g,q,B){const A=ce(h,e,d),F=b,E=r.pit47.value;Northlight53.illuminate(e,q,B,E);const C=.29+.71*A[3],_=(.23+.77*A[7])*C,oe=(F===1?.97:F===2?.663:.782)*u.intensity*_;M.subVectors(u.position,u.target.position).setLength(oe),n.copy(u.color).multiplyScalar(oe);const re=.219*A[0]+.65*A[1]+.131*A[2],N=E*(.21+1.044/(1+.28*re));m.setRGB(A[0]*N,A[1]*N,A[2]*N),z.set(A[4],A[5],A[6]).multiplyScalar(re*N);for(let j=0;j<c.length;j++){const v=c[j];if(v.intensity<.03)continue;const U=V.subVectors(v.position,e).length();if(U<.001||U>v.distance)continue;V.multiplyScalar(1/U);let D=v.intensity/(U*U+1.25);if(v.isSpotLight&&(k.subVectors(v.position,v.target.position).normalize(),D*=P(V.dot(k),Math.cos(v.angle),Math.cos(v.angle*(1-v.penumbra)))),D*=(1-(U/v.distance)**4)**2,D<.008)continue;if(q(e,V,Math.max(.001,U-.41),.015)<U-.413&&(D*=.093),v.isSpotLight){const I=2.87*D/(D+5.3);H(n,v.color,I),M.addScaledVector(V,I)}else{const I=3.91*D/(D+3.26);H(m,v.color,I),z.addScaledVector(V,I)}}for(const j of p){if(j.w<.015)continue;T.set(j.x-e.x,j.y-e.y,j.z-e.z);const v=T.lengthSq();if(v>36||v<1e-4)continue;const U=Math.sqrt(v);T.multiplyScalar(1/U);let D=j.w*(1-v/36)**2/(.539+v);U>.415&&q(e,T,U-.41,.006)<U-.412&&(D*=.09),H(m,y,D),z.addScaledVector(T,D)}H(n,m,.23),M.addScaledVector(z,.213),H(m,F===2?he:ue,.31*C);const ae=te(n,.179),W=te(m,.078),ze=F===2?1.102:1;o.setHex(de[F]).lerp(n,.143).lerp(m,.18),R.setHex(ge[F]).lerp(m,.12+.167*Math.min(1,W)),R.lerp(o,.181*C).lerp(n,.057*C).multiplyScalar(1+.213*C),z.x+=.441*C,z.y+=.175*C,z.z-=.237*C,z.lengthSq()<.022&&(z.y+=.184),z.normalize(),M.y+=.245,M.normalize();const G=w?1-Math.exp(-12.1*B):1;ne(J,M,B,3.63),ne(K,z,B,4.29),w=!0,X.lerp(n,G),Y.lerp(m,G),Z.lerp(o,G),ee.lerp(R,G),O+=(.816*C+3.463*ae/(2.76+ae)-O)*G,Q+=(.407*C+3.762*W/(2.278+W)-Q)*G,$+=(ze*(.644+.478*C+.113*_+Math.min(.324,W*.147))-$)*G,f.color.copy(X),f.intensity=O,f.position.copy(J).normalize(),x.color.copy(Y),x.intensity=Q,x.position.copy(K).normalize(),g.color.copy(Z),g.groundColor.copy(ee),g.intensity=$}function Me(e,c){i(e,h.rooms,c,.61+.402*d[3])}return{venue:ye,park:xe,stage:ve,lighting:be,reflect:Me,fields:r,inject:(e,c=!1)=>le(e,r,c),debug(){return{sceneId:b,luminaires:h.count,data:Array.from(d),positions:p.map(e=>e.toArray())}}}}return{build:pe}})();
