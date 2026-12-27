"use strict";window.EncoreCues=function({T:n,s:m,p:h,stage:A,scene:_,solids:le,actors:ce,camera:W,attack:de,at:Ve,porterSweep:N}){const w=(...e)=>new n.Vector3(...e),{clamp:g,smoothstep:q}=n.MathUtils,{mesh:P}=A,G={transparent:!0,depthWrite:!1,side:n.DoubleSide,blending:n.AdditiveBlending,forceSinglePass:!0},U={value:0},R=new n.Raycaster,V=[],u=w(),je=w(),k=w(),z=w(),D=w(),x=w(),B=new n.InstancedBufferGeometry;B.setAttribute("position",new n.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),B.setIndex([0,1,2,0,2,3]);const L={};for(const e of["leader","tail","ink"]){const o=new n.InstancedBufferAttribute(new Float32Array(576),3);o.setUsage(n.DynamicDrawUsage),B.setAttribute(e,o),L[e]=o}const C=P(B,new n.ShaderMaterial({...G,vertexShader:`attribute vec3 leader,tail,ink;varying vec2 v;varying vec3 tint;
      void main(){
        vec4 a=viewMatrix*vec4(leader,1.),b=viewMatrix*vec4(tail,1.);
        vec2 d=a.xy/max(.03,-a.z)-b.xy/max(.03,-b.z);
        vec2 tangent=d/max(.00001,length(d));
        if(length(d)<.00001)tangent=vec2(1.,0.);
        vec2 across=vec2(-tangent.y,tangent.x);
        vec4 q=mix(a,b,position.x);
        float width=ink.x*(1.+abs(q.z)*.018);
        // Preserve the hot core of a passing shot without washing out
        // the reticle at high zoom. Caps are fractions of screen height.
        float limit=ink.z<0. ? .0078 : (ink.z>.5 ? .058 : .046);
        width=min(width,-q.z*limit/max(.1,projectionMatrix[1][1]));
        q.xy+=width*(across*position.y+tangent*(1.-position.x*2.)*.74);
        gl_Position=projectionMatrix*q;
        v=position.xy;tint=ink;
      }`,fragmentShader:`varying vec2 v;varying vec3 tint;
      void main(){
        float x=v.x,d=abs(v.y),fade=pow(1.-x,1.15)*smoothstep(.0,.047,x);
        float centre=exp(-d*20.);
        float head=exp(-9.*abs(x-.075)-4.1*d);
        float edge=exp(-4.4*d);
        float strength=(.62*edge+centre*.66+.56*head)*fade*tint.y;
        vec3 fire=mix(vec3(1.,.18,.027),vec3(1.,.91,.66),min(1.,centre+head*.82));
        vec3 petal=mix(vec3(1.,.046,.223),vec3(1.,.661,.284),centre);
        gl_FragColor=vec4(mix(fire,petal,max(0.,tint.z)),strength);
      }`}),_);C.visible=!1,C.frustumCulled=!1,C.renderOrder=4;const $=w();let S=0;function F(e,o,t,a,i=0){if(S>=192||a<.014)return;const s=W.matrixWorldInverse.elements,c=i<0?-.91:-.39,l=s[2]*e.x+s[6]*e.y+s[10]*e.z+s[14],p=s[2]*o.x+s[6]*o.y+s[10]*o.z+s[14];l>c&&p>c||(l>c?e=$.lerpVectors(e,o,(c-l)/(p-l)):p>c&&(o=$.lerpVectors(e,o,(c-l)/(p-l))),L.leader.setXYZ(S,e.x,e.y,e.z),L.tail.setXYZ(S,o.x,o.y,o.z),L.ink.setXYZ(S++,t,a,i))}function fe(e,o,t){V.push({owner:e,pt:o.clone(),dir:t.clone(),travel:0,duration:0})}function pe(e){for(let o=V.length-1;o>=0;o--){const t=V[o],a=t.pt,i=Math.min(64-t.travel,e*68);R.set(a,t.dir),R.near=1e-4,R.far=i+.001;const s=R.intersectObjects(le,!1)[0],c=s?.distance??i;u.copy(h.pos),u.y+=h.eye*.65;const l=g(k.subVectors(u,a).dot(t.dir),0,i);z.copy(a).addScaledVector(t.dir,l),u.y=g(z.y,h.pos.y+.245,h.pos.y+(h.prone?.43:h.crouched?.918:1.574));const p=l<=c&&z.distanceToSquared(u)<.302**2;let r=p?l:c,d=p?h:null;for(const f of ce){if(f===t.owner||!f.hp||!f.veil)continue;u.copy(f.root.position),u.y+=f.eye*.71;const v=g(k.subVectors(u,a).dot(t.dir),0,r);z.copy(a).addScaledVector(t.dir,v),z.distanceToSquared(u)<.52**2&&(d=f,r=v)}a.addScaledVector(t.dir,r),t.travel+=r,d?de(t.owner,d,7):s&&(s.point.y<.025?A.splash(s.point,.36):A.strike(s.point,t.dir.clone().negate(),!1,!1)),(d||s||t.travel>63.94)&&V.splice(o,1)}}function he(){for(const e of V){const o=e.pt;x.copy(o).addScaledVector(e.dir,-Math.min(e.travel,5.13)),F(o,x,.093,1.17)}}const Y=new n.BufferGeometry,Z=[],J=[];for(let e=0;e<52;e++)for(let o=0;o<=44;o++){const t=Z.length/3;Z.push(o/44,e,-1,o/44,e,1),o&&J.push(t-2,t-1,t,t,t-1,t+1)}Y.setAttribute("position",new n.Float32BufferAttribute(Z,3)),Y.setIndex(J);const X=new n.InstancedBufferGeometry,K=[],Q=[];for(let e=0;e<=4;e++){const o=e*.5-1;if(K.push(o,-1,0,o,1,0),e){const t=2*e;Q.push(t-2,t,t-1,t,t+1,t-1)}}X.setAttribute("position",new n.Float32BufferAttribute(K,3)),X.setIndex(Q);const H=226,E=new Float32Array(H*4);for(let e=0;e<H;e++)E[e*4]=(e+.61)*.618033989%1,E[e*4+1]=(e+.82)*.41421356%1,E[e*4+2]=(e+.17)*.26794919%1,E[e*4+3]=(e+.35)*.8660254%1;X.instanceCount=H,X.setAttribute("crease67",new n.InstancedBufferAttribute(E,4));function ve(e){const o=new n.ShaderMaterial({uniforms:e,side:n.DoubleSide,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 crease67;
        uniform float signX,age,depot;
        uniform vec4 band67,wind67;
        varying vec2 tag67;varying vec4 face67;
        void main(){
          tag67=position.xy;
          float line=crease67.x,row=crease67.y,spin=crease67.z,scale=crease67.w;
          float origin=band67.x;
          float birth=mix(.024,.813,line);
          float t=(age-birth)*wind67.y;
          float side=band67.y-wind67.x*t;
          float z=mix(-16.25+row*40.,-30.4+row*27.5,depot);
          float h=2.7+2.28*scale;
          float span=h/4.91;
          float x=origin+signX*side;
          bool clipped=depot>.5?abs(x)>18.49:x*x+z*z>955.;
          if(t<=0.||t>=span||side<band67.w||clipped){
            gl_Position=vec4(0.,0.,2.,1.);face67=vec4(0.);return;
          }
          float turn=t*(6.+spin*14.)+6.283*row;
          float rise=max(0.,t*(h-4.91*t));
          float drift=wind67.x*(.56+.23*spin)*(t-(1.-exp(-4.71*t))*.21231);
          x+=signX*drift;
          z+=wind67.z*rise*((spin-.5)*2.1+.32*sin(turn));
          float y=.041+rise*(1.+.072*sin(1.44*turn));
          vec3 a=vec3(cos(turn),sin(turn),0.);
          vec3 b=vec3(-a.y,a.x,0.);
          float phi=4.88*t+2.03*spin;
          b=b*sin(phi)+vec3(0.,0.,cos(phi));
          vec3 n=cross(a,b);
          vec3 at=vec3(x,y,z)+(.071+.096*spin)*(
            tag67.x*a+.416*tag67.y*b+n*(.278*abs(tag67.x)+.082*sin(turn+tag67.x*2.)));
          vec4 eye=modelViewMatrix*vec4(at,1.);
          float fade=smoothstep(.0,.068,t)*(1.-smoothstep(.64,1.,t/span))*
              (1.-smoothstep(.835,1.,age))*smoothstep(1.25,3.6,-eye.z);
          if(depot>.5)fade*=1.-smoothstep(17.9,18.7,abs(x));
          float shine=.43+.67*abs(dot(n,vec3(.34,.918,.2)));
          face67=vec4(shine,scale,row,fade*wind67.w);
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 tag67;varying vec4 face67;
        void main(){
          vec2 uv=abs(tag67);
          if(length(vec2((tag67.x-.51)*2.4,uv.y-1.))<.169)discard;
          vec3 shade=face67.y>.72?vec3(.164,.414,.442):face67.z>.26?vec3(.862,.692,.43):vec3(.658,.253,.164);
          float band=abs(tag67.x-.51);
          float edge=step(.802,uv.y);
          shade=mix(shade,vec3(.91,.587,.187),max(1.-smoothstep(.033,.083,band),edge));
          if(tag67.x<.29&&uv.x<.79&&uv.y<.54)shade*=.83+.17*cos(tag67.y*17.);
          gl_FragColor=vec4(shade*face67.x,face67.w);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});o.forceSinglePass=!0;const t=P(X,o,_);return t.name="Theatre / loose tickets",t.frustumCulled=t.visible=!1,t}const ue=new n.PlaneGeometry(66,64),T=[-1,1].map(e=>{const o={nozzle:{value:w()},t:U,signX:{value:e},band67:{value:new n.Vector4},wind67:{value:new n.Vector4},age:{value:0},damper:{value:0},depot:{value:0}},t=P(Y,new n.ShaderMaterial({...G,uniforms:o,vertexShader:`uniform vec3 nozzle;uniform float t,age,signX,damper,depot;varying vec4 ink;
        void main(){
          float j=position.y;float w=position.z;
          float seed=fract(j*.61803+.31);
          float clock=t*(.73+.77*fract(j*.747))+j*.242;
          float u=position.x;
          float reach=clamp(age*1.42+.31,.0,1.)*mix(1.,.253,damper);
          float x=u*reach;
          float wisp=fract(clock*.59)*1.77-.58;
          float blaze=smoothstep(.56,.99,age)*(1.-smoothstep(1.08,1.53,age));
          float phi=x*(3.2+seed*17.)+6.28*(j*.161-t*.51);
          float h=sin(phi);
          float f=smoothstep(.0,.89,x);
          float turn=smoothstep(.28,1.,x);
          vec3 goal=vec3(signX*(3.+seed*27.),.17+2.21*seed,-12.4+fract(j*.4417)*36.);
          if(depot>.5)goal=vec3(nozzle.x+signX*(3.+seed*10.),.35+.96*seed,nozzle.z+2.+fract(j*.477)*14.);
          vec3 pt=mix(nozzle,goal,f);
          pt.x-=signX*turn*goal.x*signX*.76*(1.-depot);
          pt.y+=sin(3.14159*x)*(.93*seed+.39)+(.16+seed*.72)*h;
          pt.z+=(.16+seed*1.23)*cos(phi);
          float pulse=smoothstep(wisp-.55,wisp,x)*(1.-smoothstep(wisp,wisp+.029,x));
          float envelope=smoothstep(.0,.11,x)*(1.-smoothstep(.89,1.,u));
          float radius=mix(.036,.32,seed*seed)+.068*blaze;
          vec4 view=modelViewMatrix*vec4(pt,1.);
          view.xy+=w*radius*vec2(cos(1.67+.79*h),sin(1.67+.79*h));
          gl_Position=projectionMatrix*view;
          ink=vec4(w,u,envelope*(.096+.83*pulse)*(.55+blaze*1.28),seed);
        }`,fragmentShader:`varying vec4 ink;uniform float age,damper;
        void main(){
          float fibre=exp(-16.*abs(ink.x))+.53*exp(-3.4*abs(ink.x));
          float fade=smoothstep(-.23,.14,age)*(1.-smoothstep(.83,1.,age));
          vec3 hue=mix(vec3(1.,.342,.118),vec3(1.,.913,.637),ink.w*.8+ink.y*.2);
          gl_FragColor=vec4(mix(hue,vec3(.278,.969,.94),damper),fibre*fade*ink.z);
        }`}),_),a=P(ue,new n.ShaderMaterial({...G,uniforms:o,vertexShader:`varying vec2 pt;
        void main(){pt=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float age,t,signX,damper,depot;uniform vec4 band67;varying vec2 pt;
        void main(){
          float side=signX*(pt.x-band67.x);
          if(side<band67.w||depot<.5&&(length(pt)>31.68||pt.y< -18.3)||depot>.5&&(abs(pt.x)>18.8||pt.y>-.24))discard;
          float front=band67.y;
      float behind=mix(side-front,front-side,depot);
      if(behind<0.||behind>band67.z)discard;
      float fade=1.-smoothstep(.9,1.,age);
          float ribbon=abs(fract(side*.218+abs(fract(pt.y*.286)-.5)*.41+1.23*t)-.5);
          float aa=clamp(fwidth(ribbon),.006,.045);
          float lace=1.-smoothstep(.021,.027+aa,ribbon);
          float rim=exp(-abs(behind-.061)*18.);
          float crest=exp(-abs(behind)*.77);
          float wash=.037+.088*age+crest*.23+.61*rim+lace*(.139+.24*age);
          vec3 tint=mix(vec3(1.,.427,.087),vec3(1.,.103,.041),smoothstep(.58,.95,age));
          gl_FragColor=vec4(mix(tint,vec3(.125,1.,.97),damper),wash*fade*(1.-damper*.71));
        }`}),_);a.rotation.x=-Math.PI/2,t.frustumCulled=!1;const i=ve(o);return t.visible=a.visible=!1,{streams:t,flood:a,uniforms:o,sign:e,tickets:i}});function me(e){const o=e?.guest;for(const{streams:t,flood:a,uniforms:i,sign:s,tickets:c}of T){const l=A.limbs.find(b=>b.side===s&&b.kind==="wind"),p=!e&&!m.dance&&m.mode==="combat"&&l.hp&&l.attack>-2.1,r=o?.kind==="Dirge"&&o.mode==="blast"&&o.pipes.find(b=>b.side===s&&b.hp);if(t.visible=a.visible=!!(p||r),c.visible=!1,!t.visible)continue;const d=i;d.depot.value=r?1:0;const f=OperaBook.windTracks[r?"depot":"theatre"],v=r?o.time-.52:-l.attack;d.age.value=v/f.length,d.band67.value.set(r?o.root.position.x:0,OperaBook.windFront(f,v),f.span,f.minimum),d.damper.value=p&&(l.absorbed||A.pulls.find(b=>b.s===s).armed)?1:0;const M=Math.min(1,(window.RidgeControls?.options.motion??100)*.01);d.wind67.value.set(f.speed,f.length,M,.4+.47*M),c.visible=v>0&&!d.damper.value,p&&l.absorbed&&(a.visible=!1),r?r.node.getWorldPosition(d.nozzle.value).y+=1.41:d.nozzle.value.copy(l.obj.position).z+=1.22,a.position.set(0,.047,r?-23:0)}}const ee=`
    vec4 rushBand(vec2 q,float extent,float phase,float pressure){
      float x=abs(q.x),z=-q.y*extent,run=extent-1.;
      float distanceToEdge=length(vec2(x,max(0.,abs(z)-run)));
      float aa=clamp(fwidth(distanceToEdge),.003,.053);
      float body=1.-smoothstep(.974-aa,1.+aa,distanceToEdge);
      float rim=1.-smoothstep(.012,.027+aa,abs(distanceToEdge-.951));
      float load=clamp(phase,0.,1.),risk=max(0.,pressure);
      float onset=.38+.62*smoothstep(0.,.19,load);
      float closing=smoothstep(.54,.97,load);
      float along=run+z;
      float ribs=abs(fract((along+.61*x)*.59-load*2.)-.5);
      float spine=(1.-smoothstep(.41,.63,x))*smoothstep(-.72,.014,along);
      float tip=1.-smoothstep(.034,.077+aa,ribs);
      float track=abs(along+.57*x-(2.*run+.49)*load);
      float front=(1.-smoothstep(.043,.116+aa,track))*(1.-smoothstep(.68,.84,x));
      float ticks=(1.-smoothstep(.008,.025+aa,abs(distanceToEdge-.78)))*
        step(.56,fract(along*1.31))*step(along,2.*run*load);
      float hot=rim*.62+front+.63*tip*spine;
      vec3 red=mix(vec3(.69,.061,.027),vec3(1.,.096,.024),risk);
      vec3 colour=red+vec3(.32,.39,.061)*hot*(.66+.64*closing+.35*risk);
      float ink=body*(.086+.032*closing+.055*risk+.78*rim+.46*tip*spine+.27*ticks+.67*front);
      return vec4(colour,min(1.,ink)*onset*mix(.56,1.,risk)*mix(.36,1.,step(0.,pressure)));
    }`,j=[],ge=new n.PlaneGeometry(1,1);function te(){const e=P(ge,new n.ShaderMaterial({...G,uniforms:{phase:{value:0},kind:{value:0},t:U,pressure:{value:0},aspect:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float phase,kind,t,pressure,aspect;
        ${ee}
        void main(){
          vec2 p=v*2.-1.;
          if(kind<.5){
            float r=length(p);
            float a=atan(p.y,p.x+.00001);
            float edge=1.-smoothstep(.007,.012+min(.054,fwidth(r)),abs(r-.927));
            float shape=.71+.13*cos(7.*a+t*.71);
            float fibre=exp(-99.*abs(r-shape));
            float seed=step(.44,fract(a*10.186+.5))*exp(-58.*abs(.862-r));
            float fill=1.-smoothstep(.905,.947,r);
            float ripple=exp(-24.*abs(r-.904*(1.-phase)));
            float f=.74*edge+(.49*fibre+.39*seed+(.117+.29*ripple)*fill)*(.68+.37*pressure);
            gl_FragColor=vec4(1.,.094+.27*pressure*edge,.278,f*(.38+.57*phase));
          }else{
            gl_FragColor=rushBand(p,aspect,phase,pressure);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        }`}),_);return e.rotation.order="YXZ",e.rotation.x=-Math.PI/2,e.renderOrder=2,e}j.push(te()),j[0].visible=!1;let I=0;function oe(e,o,t,a,i,s,c,l,p=0){const r=j[I]||(j[I]=te());I++,r.visible=!0,r.position.set(e,o,t),r.rotation.y=s,r.scale.set(a,i,1),r.material.blending=c?n.NormalBlending:n.AdditiveBlending,r.renderOrder=p>.5?3.5:2;const d=r.material.uniforms;d.kind.value=c,d.phase.value=g(l,0,1),d.pressure.value=p,d.aspect.value=i/a}function xe(e){const o=e.tactic==="rush";if(o&&!e.lane)return;const t=e.root.position,a=e.dir,i=o?e.width:1.27,s=o?Math.max(0,e.reach-e.ran):g(e.cueStop-t.x*a.x-t.z*a.z,0,e.reach),c=h.pos.x-t.x,l=h.pos.z-t.z,p=g(c*a.x+l*a.z,0,s),r=o?0:h.pos.y-t.y,d=Math.hypot(c-a.x*p,l-a.z*p,r),f=e.stun||e.actionStep===0||e.veil||e.target?.veil,v=o&&h.pos.y>=(e.leader||e.boss?1.74:1.04),M=f?-1:v?0:1-q(d,i-.07,i+.32);if(o){e.lane.material.uniforms.pressure.value=M,e.lane.renderOrder=M>.5?3.5:2;return}const b=e.mode==="pounce"?1:1-e.delay/e.tell;oe(t.x+a.x*s*.5,t.y+.067,t.z+a.z*s*.5,2*i,s+2*i,Math.atan2(a.x,a.z),1,b,M)}const ae=w(),se=w();function be(e){const o=e.shots||12,t=o-e.burst,a=e.elite&&t===Math.floor(o/2),i=!t||a,s=i?1-g(e.delay/(a?.43:e.tell),0,1):1,c=e.shots?e.offset*e.side:N(e),l=e.shots?1.27:Math.abs(N(e,12)),p=(e.burst+e.index)%2,r=e.elite&&t%3===0,d=e.actionStep===0||e.veil||e.target?.veil?.25:1;for(let f=0;f<2;f++){const v=e.press57.slugs[f].localToWorld(D.set(0,0,.405)),M=f?l:-l,b=f===p?c:-c;if((!r&&f!==p||Math.abs(M-b)>.04)&&(x.copy(e.sweepAt).addScaledVector(e.scan,M),F(v,x,.039,d*(.13+.086*s),-1)),f!==p&&!r)continue;x.copy(e.sweepAt).addScaledVector(e.scan,b),k.subVectors(x,v),u.copy(h.pos),u.y+=h.eye*.65;const Me=z.subVectors(u,v).dot(k)/Math.max(.001,k.lengthSq());z.copy(v).addScaledVector(k,Math.max(0,Me)),u.y=g(z.y,h.pos.y+.245,h.pos.y+(h.prone?.43:h.crouched?.918:1.574));const Se=1-q(z.distanceToSquared(u),.302**2,.72**2),ne=d*(.27+.36*Se)*(.58+.42*s);if(F(v,x,.049,ne,-1),i){const re=.08+.76*q(s,0,1);ae.lerpVectors(v,x,re),se.lerpVectors(v,x,Math.max(0,re-.168)),F(ae,se,.073,ne*1.91,-1)}}}function ie(e,o){const t=(e.x-h.pos.x)**2+(e.z-h.pos.z)**2,a=1-q(t,2.86**2,3.68**2);oe(e.x,e.y-.059,e.z,6.15,6.15,0,0,o,a)}function ye(e,o){for(const t of e){if((t.tactic==="rush"||t.kind==="Hound"&&!t.tactic)&&(t.mode==="tell"||t.mode==="pounce")){xe(t);continue}if(!(t.mode!=="tell"||t.stun||t.blind)){if(t.kind==="Porter"&&t.scan&&t.sweepAt)be(t);else if(t.kind==="Fleur"&&t.beds)for(const a of t.beds)ie(a,.4*(1-t.delay/t.tell))}}for(const t of o)if(ie(t.end,.4+.6*Math.max(0,t.age)/1.14),!(t.age<=0))for(let a=0;a<6;a++){const i=g(t.age/1.14-a*.042,0,1),s=Math.max(0,i-.046);D.lerpVectors(t.start,t.end,i),D.y+=15*i*(1-i),x.lerpVectors(t.start,t.end,s),x.y+=15*s*(1-s),F(D,x,.121-a*.012,.83*(1-a/6),1)}}const O={age:{value:0},risk:{value:0},openEye:{value:0},light:{value:0}},y=P(new n.PlaneGeometry(2,2),new n.ShaderMaterial({uniforms:O,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      uniform float age,risk,openEye,light;
      float brush(float d,float w){float aa=max(.001,fwidth(d)*.6);return 1.-smoothstep(w-aa,w+aa,abs(d));}
      float haloLine(float d,float w){return exp(-abs(d)*w);}
      void main(){
        float r=length(v),a=atan(v.x,v.y+.00001),w=abs(a);
        float awake=smoothstep(.01,.68,age),lid=.035+.965*smoothstep(.14,1.,openEye);
        float edge=smoothstep(.93,1.,openEye),glint=.5+.5*sin(age*8.);
        vec3 gold=vec3(1.,.72,.33),pink=vec3(1.,.115,.42),pearl=vec3(1.,.96,.72);
        vec3 silk=mix(gold,pink,.22+.54*edge+.16*risk);
        // Pierced, alternating feather vanes with a moving highlight.
        float spread=.47+1.38*awake,radial=a*12./spread,sector=floor(radial+.5);
        float offset=abs(radial-sector),reach=.915-.29*pow(min(1.,abs(sector)/12.),2.)-.106*mod(sector,2.);
        float t=clamp((r-.183)/(reach-.183),0.,1.);
        float halfWidth=.105+.268*sin(t*3.14159),filigree=abs(offset-halfWidth);
        float blade=smoothstep(.19,.38,r)*(1.-smoothstep(reach-.009,reach,r))*(1.-smoothstep(spread,spread+.06,w));
        float rib=brush(offset,.024)+brush(filigree,.037)*.87;
        float tip=length(vec2(offset*.109,r-reach+.066));
        float facets=(.22+.58*(1.-smoothstep(.015,.2,offset)))*(1.-smoothstep(halfWidth-.04,halfWidth+.02,offset));
        float flare=.14+1.2*haloLine(t-fract(age*.81+.023*abs(sector)),13.);
        float feather=blade*(facets*(.46+flare)+rib*.71+brush(tip-.016,.004)+haloLine(tip,116.)*1.5);
        float lensR=length(v*vec2(.89,1.11));
        float ring=.355+.415*(1.-awake);
        float rings=(brush(lensR-ring,.0045)+.26*haloLine(lensR-ring,43.))*(.5+.32*cos(19.*a));
        float tone=fract(max(0.,age-1.)*1.92);
        float ripple=(brush(r-.32-.634*tone,.0036)+.32*haloLine(r-.32-.634*tone,87.))*edge*(1.-tone);
        float arc=brush(r-.324,.005)*step(.16,v.y)+brush(r-.385,.003)*smoothstep(.11,.34,-v.y);
        float drop=brush(abs(v.x)+abs(v.y+.335)*.35-.029,.004)*awake;
        float beam=haloLine(v.y,96.)*(1.-smoothstep(.23,.87,abs(v.x)))*(.37+.9*haloLine(openEye-.94,14.));
        float glow=haloLine(lensR-.272,8.)*.41+haloLine(r,3.8)*.42;
        float metal=feather+rings+arc+ripple+drop+beam;
        vec3 col=glow*silk+metal*mix(silk,pearl,clamp(metal*.61,0.,1.));
        // Lacquered socket with two shutters, a serrated brass ratchet
        // and an elliptical pupil. It remains dark against bright backdrops.
        vec2 q=v/vec2(.365,.168);
        float d=abs(q.y)-lid*(1.-q.x*q.x),sclera=1.-smoothstep(.01,.085,d);
        float iris=r/.157,shutter=mod(a*4.45634+age*2.,1.);
        float irisLight=brush(iris-.99,.036)+.25*haloLine(iris-.95,5.)+.6*brush(iris-.78,.027);
        float tooth=step(.58,shutter)*smoothstep(.45,.75,iris)*(1.-smoothstep(.93,.98,iris));
        float pupil=length(v*vec2(20.+risk*11.,9.5));
        vec3 inlay=vec3(.105,.012,.05)+silk*(irisLight+tooth*.52+glint*.1);
        inlay+=pearl*(brush(pupil-1.,.088)+.47*haloLine(pupil-1.,3.5));
        inlay*=smoothstep(.63,.88,pupil);
        inlay+=vec3(1.)*haloLine(length(v-vec2(-.038,.055)),52.);
        inlay+=silk*.31*smoothstep(.96,1.5,iris);
        col=mix(col,inlay,sclera)+pearl*brush(d,.054)+silk*.77*haloLine(d,6.);
        float opacity=max(sclera,clamp(max(col.r,col.g)*1.55,0.,1.));
        gl_FragColor=vec4(col/max(opacity,.01),light*opacity*(1.-smoothstep(.935,.99,r)));
      }`}));y.renderOrder=7,y.visible=!1;function we(e,o){if(y.visible=!e&&m.look>0&&m.mode!=="end",!y.visible)return;const t=OperaBook,a=t.total-m.look;O.age.value=a,O.openEye.value=g(a/t.charm.inhale,0,1),O.risk.value=g(m.gaze/t.charm.limit,0,1),O.light.value=q(a,0,.118)*q(m.look,0,.21);const i=g(W.position.distanceTo(o)*.232,m.dance?.74:4.8,m.dance?5.46:8.72);y.position.copy(o),y.position.y+=i*(m.dance?.382:.152),k.subVectors(W.position,y.position);const s=k.length(),c=Math.min(s*.22,m.dance?1.26:3.58);y.position.addScaledVector(k,c/Math.max(.01,s)),y.quaternion.copy(W.quaternion),y.scale.setScalar(i*(1-c/Math.max(.01,s)))}function ke(e,o,t,a){U.value=m.time,S=I=0,we(e,a),me(e),m.mode!=="end"&&(he(),ye(o,t));for(let i=I;i<j.length;i++)j[i].visible=!1;if(C.visible=!!S,B.instanceCount=S,S)for(const i of Object.values(L))i.needsUpdate=!0}function ze(){C.visible=y.visible=!1,V.length=0;for(const e of T)e.tickets.visible=e.flood.visible=e.streams.visible=!1;for(const e of j)e.visible=!1}return{advance:pe,draw:ke,clear:ze,fire:fe,rounds:V,rushBand:ee}};
