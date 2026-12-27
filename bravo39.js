"use strict";window.Applause39=function({T:l,scene:W,lib:I,group:Y,mesh:C,grain:D}){const P=Math.PI,x=P*2,{smoothstep:u,smootherstep:H,clamp:ae,lerp:N}=l.MathUtils,p=Y(W),M={value:0},w=new l.Vector3,{landing:d}=OperaBook,_={value:new l.Vector2};p.visible=!1;let A=4423917;const s=()=>(A=Math.imul(1664525,A)+1013904223>>>0)/4294967296,m=new l.Object3D;function b(n,e,t){const i=new l.InstancedMesh(n,e,t);return i.visible=!1,i.frustumCulled=!1,i.instanceMatrix.setUsage(l.DynamicDrawUsage),i.receiveShadow=!0,i.count=0,p.add(i),i}function z(n,e,t,i,r,a,o,c,v=c,y=c){m.position.set(e,t,i),m.rotation.set(r,a,o,"YXZ"),m.scale.set(c,v,y),m.updateMatrix(),n.setMatrixAt(n.count++,m.matrix)}function S(n){n.visible=n.count>0,n.visible&&(n.instanceMatrix.needsUpdate=!0)}const f=b(new l.PlaneGeometry,new l.ShaderMaterial({uniforms:{beat39:M,grain:{value:D}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 uv39;
      varying vec3 tint39;
      void main(){
        vec4 eye39=modelViewMatrix*instanceMatrix[3];
        vec2 wh39=vec2(length(instanceMatrix[0].xy),length(instanceMatrix[1].xy));
        eye39.xy+=position.xy*wh39;
        gl_Position=projectionMatrix*eye39;
        uv39=uv*2.-1.;tint39=instanceColor;
      }`,fragmentShader:`
      uniform sampler2D grain;
      varying vec2 uv39;
      varying vec3 tint39;
      uniform float beat39;
      void main(){
        float epoch=tint39.y;
        vec2 p=uv39;
        float edge=dot(p,p);
        if(edge>1.)discard;
        vec2 st39=p*vec2(.213,.192)+vec2(.083,-.4)*beat39+epoch;
        vec2 eddy=vec2(texture2D(grain,st39*.46+.21).b,
                     texture2D(grain,st39*.69-.19).b)-.5;
        float a=texture2D(grain,st39+.43*eddy).b;
        float b=texture2D(grain,st39*1.843-.25*eddy).b;
        float lump=smoothstep(.39,.677,a*.71+b*.29);
        float density=(1.-smoothstep(.0,.962,edge))*(lump*.82+.117);
        vec3 ink=mix(vec3(.129,.074,.095),vec3(1.2,.74,.537),tint39.z);
        ink+=vec3(.35,.41,.51)*smoothstep(.48,.76,b);
        gl_FragColor=vec4(ink,density*tint39.x);
      }`}),24);f.renderOrder=3;const O=new l.Color,R=Array.from({length:24},(n,e)=>({spin:s()*12.73,k:e%2?1:-1,wait:s()*.19,dx:.87+s()*5.51,dy:-2.1+s()*7.92,size:1.39+s()*1.67,lifetime:1.06+s()*1.15,z:-19.371+1.41*s()}));f.setColorAt(0,O);function X(n){f.count=0;for(const e of R){const t=n-e.wait;if(t<=0||t>=e.lifetime)continue;const i=1-Math.exp(-2.07*t),r=e.size*(.43+1.45*i+.49*t),a=e.k*(.632+e.dx*i),o=7.27+e.dy*i+.71*t*t,c=u(t,0,.173)*(1-u(t,.403,e.lifetime)),v=.34+.66*(1-H(t,.12,.81));f.setColorAt(f.count,O.setRGB(.53*c,e.spin,v)),z(f,a,o,e.z+1.6*i,0,0,0,r,r*.84,1)}S(f),f.visible&&(f.instanceColor.needsUpdate=!0)}const j=I.getObjectByName("Corolle39"),h=b(j.geometry,j.material,131),q=Array.from({length:131},(n,e)=>{const t=x*s(),i=e%2===0?-1:1,r=2.21+s()*11.31;return{a:t,k:i,x:Math.sin(t),y:Math.cos(t),z:s(),size:.636+1.317*s(),phase:s()*x,spin:-6.7+14.51*s(),speed:r,drag:.77+s()*.91,lag:s()*.471,life:2.98+s()*1.831}});function G(n,e,t){h.count=0;const i=t?.544:1;for(let r=0;r<(t?54:q.length);r++){const a=q[r],o=n-a.lag*(t?.21:1);if(o<=0||o>a.life*i)continue;const c=(1-Math.exp(-a.drag*o))/a.drag,v=(c-o)*6.17/a.drag,y=.41*Math.sin(o*4.62+a.phase)*Math.min(1,o*1.9),K=o*a.spin,L=a.y*a.speed*(t?.54:.83),Q=e.x+a.k*(t?.17:.716)+(a.x*a.speed+a.k*2.72)*c*i+y,V=e.y+(t?.26:.693)*a.y+(L+1.857)*c+v,$=e.z+((a.z-.411)*11+(t?1:6.94))*c+y*.64,B=.029+.055*a.size,T=u(B-V,-.19,.22),F=a.size*i*(1-u(o,a.life*i-.466,a.life*i))*u(o,0,.045);if(F<.039)continue;const ee=N(o*5.6+a.a,P*.5,T),te=.69*Math.sin(o*4.124+a.phase)+.45+a.phase;z(h,Q,Math.max(B,V),$,ee,K,te,F)}S(h)}const Z=new l.PlaneGeometry(1,1,280,14),k=C(Z,new l.ShaderMaterial({uniforms:{wake39:_,beat39:M,grain:{value:D}},transparent:!0,depthWrite:!1,side:l.DoubleSide,forceSinglePass:!0,vertexShader:`
      uniform vec2 wake39;
      varying vec3 spray39;
      void main(){
        float phase=wake39.x;
        float a=uv.x*6.283185307;
        float r=wake39.y;
        float q=uv.y;
        float ridge=.89+.161*sin(31.*a)+.142*sin(13.*a+.913)+.14*sin(53.*a+phase*8.);
        float h=sin(q*1.64)*ridge*(.46-.197*phase);
        r+=.288*q*q-.53*(1.-q)+.074*sin(a*37.+q*4.);
        vec3 p=vec3(sin(a)*r,.044+h,cos(a)*r);
        float foam=smoothstep(.132,.267,phase)*(1.-smoothstep(.86,1.,phase));
        spray39=vec3(uv,foam);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float beat39;
      varying vec3 spray39;
      void main(){
        vec2 f=spray39.xy;
        vec2 c=f*vec2(24.,.571)+vec2(.323,-1.57)*beat39;
        float ripple=texture2D(grain,c*.25).b;
        float wet=texture2D(grain,c+.39*ripple).b;
        float holes=smoothstep(f.y*.559-.043,f.y*.561+.258,wet);
        float rim=smoothstep(.35,.74,ripple)*.53;
        vec3 silver=mix(vec3(.161,.197,.263),vec3(1.,.96,.89),wet+rim);
        float strength=smoothstep(.07,.146,f.y)*(1.-smoothstep(.689,1.,f.y));
        gl_FragColor=vec4(silver*vec3(1.14,.831,.69),spray39.z*strength*holes*.847);
      }`}),p);k.frustumCulled=!1,k.renderOrder=3;const g=b(new l.OctahedronGeometry(1,0),new l.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
      varying float light39;
      void main(){
        vec4 world39=modelMatrix*instanceMatrix*vec4(position,1.);
        vec3 eye39=normalize(cameraPosition-world39.xyz);
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        light39=.24+.81*abs(dot(n,eye39))+.69*max(n.y,.0);
        gl_Position=projectionMatrix*viewMatrix*world39;
      }`,fragmentShader:`
      varying float light39;
      void main(){
        gl_FragColor=vec4(vec3(.82,.862,.93)*light39,.767);
      }`}),463);g.renderOrder=4;const E=Array.from({length:463},(n,e)=>{const t=s()*x,i=e<178?.144+s()*.096:.248+.696*s();return{a:t,x:Math.sin(t),z:Math.cos(t),phase:i,dist:.727*s(),v:1.47+4.84*s(),speed:1.8+7.643*s(),size:.009+.018*s()}});function J(n){if(_.value.set(d.fill(n+d.contact),d.radius(n+d.contact)),k.visible=n>.039&&n<d.travel,g.count=0,n>0&&n<1.29)for(const e of E){const t=n-d.travel*e.phase;if(t<0)continue;const i=.109+e.v*t-11.73*t*t;if(i<0)continue;const r=Math.max(.011,Math.min(1,i*3.41,t*27.4)),a=e.size*r,o=Math.max(1.36,d.reach*e.phase-.33+e.dist*.74)+e.speed*t,c=e.v-23.46*t,v=Math.atan2(e.speed,c);z(g,e.x*o,i,e.z*o,v,e.a,0,a,a*Math.min(4.6,.39*Math.hypot(e.speed,c)),a)}S(g)}const U=Array.from({length:2},(n,e)=>{const t=new l.ShaderMaterial({uniforms:{age39:{value:0},tint39:{value:new l.Color}},transparent:!0,depthWrite:!1,blending:l.AdditiveBlending,side:l.DoubleSide,forceSinglePass:!0,vertexShader:`
        varying vec2 f;uniform float age39;
        void main(){
          f=uv;
          float a=uv.x*6.283185307;
          float step39=sin(17.*a-33.*age39)+sin(5.*a+26.*age39);
          float radius=.53+age39*4.91+.37*uv.y;
          float y=.057*step39*(1.-age39)+.156*age39;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(radius*sin(a),y,radius*cos(a),1.);
        }`,fragmentShader:`
        uniform float age39;
        uniform vec3 tint39;varying vec2 f;
        void main(){
          float d=abs(f.y-.5);
          float edge=exp(-d*7.)+.49*exp(-d*39.);
          float alpha=smoothstep(.001,.083,age39)*(1.-smoothstep(.1,.818,age39));
          gl_FragColor=vec4(tint39,edge*alpha*(.87+.13*sin(f.x*175.929)));
        }`}),i=C(new l.PlaneGeometry(1,1,149,1),t,p);return i.renderOrder=4,i.frustumCulled=!1,i});return function(e){if(p.visible=!1,!e.dance||e.mode==="end")return;const t=e.motion,i=M.value=t.beat;let r=null;for(const a of t.bell)e.time-a.impact<2.83&&(r=a);if(!(i>=4.99&&!r)){p.visible=!0,X(i),J(i-d.contact);for(let a=0;a<U.length;a++){const o=U[a],c=r?e.time-r.impact-a*.154:-1;o.visible=c>=0&&c<.83,o.visible&&(o.position.copy(r.pos).setY(3.32+.443*a),o.rotation.z=(1-2*a)*.161,o.material.uniforms.age39.value=c,o.material.uniforms.tint39.value.setHex(r.inTune?16765847:15746615))}r?(w.copy(r.pos).setY(2.612),r.inTune?G(e.time-r.impact,w,!0):h.visible=!1):G(i,w.set(0,7.05,-18.39),!1)}}};
