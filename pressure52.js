window.Pressure52=function({T:i,a:f,stage:j,scene:F}){let U=88184423;const m=()=>((U=Math.imul(1664525,U)+1013904223|0)>>>0)/4294967296,g=32,A=g*g*g,V=new Uint8Array(A);for(let l=0;l<A;l++)V[l]=m()*256;const c=new i.Data3DTexture(V,g,g,g);c.minFilter=c.magFilter=i.LinearFilter,c.format=i.RedFormat,c.wrapS=c.wrapT=c.wrapR=i.RepeatWrapping,c.unpackAlignment=1,c.needsUpdate=!0;const x=76,M=j.practicals.fields,w=new i.ShaderMaterial({uniforms:{energy47:M.energy47,angular47:M.angular47,spacing47:M.spacing47,cloud52:{value:c},t52:{value:0},low52:{value:0}},transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`
      uniform highp sampler3D energy47,angular47;
      uniform vec3 spacing47;
      varying vec3 ws52,origin52,phase52,light52;
      varying float radius52;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        origin52=origin;
        radius52=instanceMatrix[0][0];
        phase52=instanceColor;
        ws52=origin+position*radius52;
        vec3 uvw=vec3(.5+origin.x*spacing47.x,
          (sqrt(.054289+.06*max(0.,origin.y))-.233)*spacing47.y,.5+origin.z*spacing47.z);
        vec3 room=texture(energy47,uvw).rgb;
        vec3 incident=texture(angular47,uvw).rgb*2.-1.;
        vec3 d=normalize(cameraPosition-origin);
        float back=1.-.39*dot(incident,d)+.38*max(0.,-d.y+.14*d.x);
        light52=(vec3(.351,.426,.562)+room*room*4.)*back;
        light52+=vec3(.22,.066,.011)*(1.-phase52.x)*phase52.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(ws52,1.);
      }`,fragmentShader:`
      varying vec3 ws52,origin52,phase52,light52;
      varying float radius52;
      uniform highp sampler3D cloud52;
      uniform float t52,low52;
      void main(){
        vec3 ray=normalize(ws52-cameraPosition);
        vec3 p=(origin52-cameraPosition)/radius52;
        float u=dot(p,ray);
        vec3 mid=ray*u-p;
        float chord=1.-dot(mid,mid);
        if(chord<.012)discard;
        float length52=sqrt(chord);
        float count=low52>.5?3.:6.;
        float dz=length52*2./count;
        vec3 sample52=mid+ray*(.5*dz-length52);
        float depth=0.;
        float lit=0.;
        vec3 off=vec3(phase52.y,t52*-.069,phase52.y*.581);
        for(int i=0;i<6;i++){
          if(float(i)>=count)break;
          vec3 coord=sample52*(.094+.062*phase52.x)+off;
          float n=texture(cloud52,coord).r;
          n=.71*n+.29*texture(cloud52,coord*2.34+vec3(.43,t52*.057,.61)).r;
          float rim=max(0.,1.-dot(sample52,sample52));
          float gas=smoothstep(.19,.71,n)*rim*(.39+.61*rim);
          depth+=gas;
          lit+=gas*(.79+.32*sample52.y+.22*n);
          sample52+=ray*dz;
        }
        float near52=smoothstep(.74,2.2,u*radius52);
        float a52=1.-exp(-depth*dz*phase52.z*near52);
        gl_FragColor=vec4(light52*(lit/max(.001,depth)),a52);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),R=new i.SphereGeometry(1.088,9,7),e=new i.InstancedMesh(R,w,x);e.instanceMatrix.setUsage(i.DynamicDrawUsage),e.frustumCulled=!1,e.count=0,e.renderOrder=3,e.name="Organ · feed air",e.visible=!1,F.add(e);const y=new i.Vector3,h=new i.Vector3,W=h.clone(),z=new i.Matrix4,q=new i.Color,b=Array.from({length:x},()=>({age:0,span:0,point:new i.Vector3,velocity:new i.Vector3}));let k=0,S=0,_="",D=0;function P(l,t,p,n,a,d,v){const s=b[k];k=(k+1)%x,l.updateWorldMatrix(!0,!1);const o=l.matrixWorld;s.point.copy(t).applyMatrix4(o),s.velocity.copy(p).transformDirection(o).multiplyScalar(n*(.92+m()*.16)),s.velocity.x+=m()*.45-.225,s.velocity.z+=m()*.47-.23,s.velocity.add(W),s.span=a*(.851+m()*.292),s.age=0,s.phase=m(),s.size=d,s.power=v}function G(l,t,p){for(const o of b){if(o.age>=o.span)continue;const u=o.velocity,r=l*6.24+o.phase*21;u.multiplyScalar(Math.exp(-t*3.41)),u.y+=t*(1.83+.461*Math.sin(r)),u.x+=t*.981*Math.cos(r),o.point.addScaledVector(u,t),o.age+=t}const n=f.time,a=f.mode;if(a!==_&&(_=a,S=0,D=-1),f.veil||!t||(W.copy(f.facing).multiplyScalar(p*3.72),S>n))return;S=n+.037;const d=a==="prepare",v=a==="tip",s=a==="charge";if(d||v||a==="blast"||a==="skid"){for(const o of f.pipes)if(o.hp){const r=Math.floor((n-(d?.385:v?5.277:a==="skid"?.016:1.174))/.082);if(r>=0&&r<5&&r!==D){const C=o.side<0?r:4-r,I=.119+.127*Math.sin(1.19*C),L=1.497+.807*Math.cos(.511*C);y.set(I,L,-1.287+.389*C),h.set(.149,.991,-.067),P(o.node,y,h,5.39,.957,.69,.679),P(o.node,y,h,2.67,.656,.56,.59)}}D=Math.floor((n-(d?.385:v?5.277:a==="skid"?.016:1.174))/.082)}for(const o of f.horse){const u=d?n-.956-.109*o.k:s?n-.074:v?n-.592:a==="skid"?n-.139:3;if(!(u<0||u>.292))for(let r=-1;r<=1;r+=2)y.set(.146*r,-.329,.615),h.set(r*.312,-.361,.792),P(o.head,y,h,4.78,.574,.326,.618-.76*u)}}function O(l){if(e.count=0,!f.veil)for(const t of b){if(t.age>=t.span)continue;const p=t.age/t.span,n=t.size*(.147+.853*Math.pow(p,.715)),a=t.power*Math.min(1,p*21)*(1-p)*(1-p*.715);if(a<.012)continue;const d=e.count++;z.makeScale(n,n,n),z.setPosition(t.point),e.setMatrixAt(d,z),e.setColorAt(d,q.setRGB(p,t.phase,a))}e.visible=e.count>0,e.visible&&(w.uniforms.t52.value=l,w.uniforms.low52.value=F.userData.pass51?.slow?1:0,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}function B(){e.removeFromParent(),c.dispose(),w.dispose(),R.dispose(),e.dispose()}return{update:G,draw:O,dispose:B}};
