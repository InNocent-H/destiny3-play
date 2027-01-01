window.RidgeShadowRig=(()=>{"use strict";const j=`
    #include <common>
    #include <skinning_pars_vertex>
    #include <fog_pars_vertex>
    attribute vec4 cut68;
    uniform mat4 subject;
    varying vec3 surface,viewNormal,viewRay;
    varying vec4 finish;
    varying vec2 lay;
    void main(){
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec4 at=modelMatrix*vec4(transformed,1.);
      // Transport the stream with the actor, across the joints and all
      // the separate armour plates, even during an airborne turn.
      surface=(at.xyz-subject[3].xyz)*mat3(subject);
      vec4 mvPosition=viewMatrix*at;
      viewRay=-mvPosition.xyz;
      viewNormal=normalMatrix*objectNormal;
      float luma=dot(color.rgb,vec3(.227,.652,.121));
      float bevel=step(1.49,cut68.z);
      finish=vec4(sqrt(clamp(luma,0.,1.)),cut68.y,bevel,cut68.w);
      // Keep the weave and the negative lens channel distinct from
      // the exposed edge flag carried by the same packed component.
      float cloth=max(cut68.z-2.*bevel,smoothstep(.624,.917,cut68.x));
      lay=vec2(clamp(cloth,0.,1.),clamp(-cut68.z,0.,1.));
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,C=`
    #include <common>
    #include <fog_pars_fragment>
    varying vec3 surface,viewNormal,viewRay;
    varying vec4 finish;
    varying vec2 lay;
    uniform vec4 veil;
    uniform float seconds,weapon;
    uniform sampler2D textile;
    uniform vec4 pulse;
    void main(){
      vec3 eye=normalize(viewRay);
      vec3 n=normalize(viewNormal);
      if(!gl_FrontFacing)n=-n;
      float look=abs(dot(n,eye));
      float rim=1.-clamp(look,0.,1.);
      float level=clamp(veil.z,0.,1.5);
      float t=seconds*clamp(veil.w,0.,1.);
      float here=clamp(veil.x,0.,1.);
      float end=clamp(veil.y,0.,1.);
      float upper=clamp(surface.y*.56,0.,1.);
      float cloth=lay.x;
      float metal=finish.y*(1.-.74*cloth);
      float edge=finish.z;
      vec3 ray=reflect(-eye,n);
      float key=clamp(dot(n,vec3(-.52,.723,.455))*.49+.51,.0,1.);
      float sky=smoothstep(.08,.937,ray.y);
      float polish=exp2(-14.*abs(ray.y-.512*ray.x-.44));
      // The velvet carries a long, slow fold. Only its narrow crest
      // catches light. A second, oblique strand runs into the weapon.
      vec2 uv=vec2(surface.x+.64*surface.z,surface.y-.25*surface.z);
      vec3 grain=texture2D(textile,uv*vec2(.76,.62)-vec2(.011,.052)*t).rgb-.5;
      float weave=.619*grain.x+.194*grain.z;
      float stream=uv.x*3.52+1.18*uv.y+.137*t+.173*weave
        +.34*sin(5.7*uv.y+2.63*uv.x-1.27*t);
      float line=abs(fract(stream)-.5);
      float fine=1.-smoothstep(.073,.424,fwidth(stream));
      float fold=exp2(-6.3*line);
      float thread=(1.-smoothstep(.012,.04,line))*fine;
      float smoke=clamp(.45+.26*sin(uv.y*6.27-1.53*t+2.1*weave)+weave,.01,1.);
      float glint=smoothstep(.163,.836,.51*n.x+.478*n.y+.48);
      vec3 ink=mix(vec3(.006,.008,.014),vec3(.017,.017,.035),upper);
      vec3 alloy=mix(vec3(.107,.107,.179),vec3(.191,.242,.331),metal);
      float tone=finish.x*finish.x+.31*finish.x;
      float shade=.091*key+.494*key*key+.427*sky*metal;
      float relief=.15+.954*tone+.156*edge+.056*metal;
      vec3 light=ink*(.752+.439*key)+alloy*relief*shade;
      // Polished metal receives a narrow strip, fabric a soft nap. A
      // dark faceplate separates the original pair of emissive eyes.
      light+=vec3(.214,.252,.355)*polish*metal*(.37+.49*finish.x);
      light+=vec3(.033,.038,.068)*cloth*(.31*key+.36*weave+.84*rim);
      light+=vec3(.025,.014,.058)*smoke*(.59+.62*fold);
      light*=1.-lay.y*.44;
      light+=vec3(.085,.092,.153)*edge*(.29+.427*key);
      vec3 violet=vec3(.421,.252,.894);
      vec3 blue=vec3(.094,.559,1.024);
      vec3 sheen=mix(violet,blue,clamp(.54*glint+.194*smoke+.373*weapon,0.,1.));
      float silhouette=rim*rim*(.072+.745*rim*rim)+.024*polish*metal;
      float fringe=(.019*fold+.121*thread)*(.283+.62*smoke)*(1.-.599*weapon);
      light+=sheen*(fringe+silhouette*(.667+.411*level+.217*weapon));
      // Hard points on a gun and the original eye channels retain an
      // individual highlight. Their intensity follows the live rig.
      float charge=clamp(pulse.x+.46*pulse.z,.0,1.);
      float emitter=min(1.35,finish.w)*(.7+.29*charge+.21*level);
      light+=mix(blue,vec3(.35,.88,1.23),.49*glint)*emitter;
      light+=weapon*(vec3(.006,.012,.024)+blue*(.018*key+.049*edge+.041*charge));
      // Arrival travels upward. Over the last two seconds a returning
      // seam winds the light down, retaining a readable dark silhouette.
      float height=.44*surface.y+.071*surface.x+.031*weave;
      float entry=exp2(-27.*abs(height-1.35*here+.22))*(1.-smoothstep(.897,1.,here));
      float closing=exp2(-29.*abs(height+1.31*end-1.11))*smoothstep(.0,.087,end);
      light=mix(light*.62,light,smoothstep(.0,.71,here))*(1.-.41*end);
      light+=(sheen*.76+vec3(.107,.093,.18))*(entry+closing)*level;
      gl_FragColor=vec4(light,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`;return function(n,f,_){f.name="Shadow / armed mirage";const c=f.userData,{gun:r,pose:S,relay:m,clearPace:N}=c,h=r.parent,v=c.veilClock={seen:-1,left:20,start:0,phase:new n.Vector4},P={get value(){return v.seen<0?0:Math.max(0,v.seen-v.start)}},g=new Map,y=new Map;function O(e,t){const i=t||(e?"receiver":"veil");if(g.has(i))return g.get(i);const a=new n.ShaderMaterial({name:e?"Mirage / split steel":"Mirage / shot silk",uniforms:{...n.UniformsUtils.clone(n.UniformsLib.fog),seconds:P,veil:{value:v.phase},subject:{value:f.matrixWorld},weapon:{value:+e},pulse:m.power,textile:{value:RangeModels.maps.loom26_rough}},vertexColors:!0,side:n.DoubleSide,fog:!0,vertexShader:j,fragmentShader:C});return a.defaultAttributeValues={...a.defaultAttributeValues,color:e?[.094,.113,.16]:[.037,.029,.061],cut68:[.74,e?.64:.18,0,0]},t&&(a.onBeforeCompile=(l,u)=>{t.onBeforeCompile(l,u),l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=swing68(objectNormal);`)},a.customProgramCacheKey=()=>"mirage / silk"),g.set(i,RidgeCutwork.own(m,a)),a}let s;function x(e,t,i=!1){if(!e.isMesh||e.isInstancedMesh||e.userData.target)return;e.castShadow=e.receiveShadow=!1;const a=e.material,l=e.geometry.attributes;if(!a||!l.normal||a.transparent&&!a.depthWrite)return;if(i&&y.set(e,a),t&&e.name==="Photon edge"&&a.uniforms?.tint){s||(s=a.clone(),s.uniforms={...a.uniforms,tint:{value:new n.Color(9611007)}},RidgeCutwork.own(m,s)),e.material=s;return}const u=l.crease68&&l.seam68&&e.customDepthMaterial?.userData.clothKind!=null?e.customDepthMaterial:null;e.material=O(t,u)}const w=_?.original||_?.guns||RidgeArsenal63.create(RANGE_CONFIG.weapon,{},"training").original,d=RidgeWorkshop63.mount(n,r,!1,{guns:w}),A=e=>x(e,!0,!0);function M(){for(const[e,t]of y)e.material=t;y.clear()}let b=null,p="",o=1;function R(e="rifle",t=""){if(e&&typeof e=="object"&&(t=t||e.branch,e=e.id),Object.hasOwn(w,e)||(e="rifle"),(!t||RidgeRelics.all[t]?.gun!==e)&&(t=""),e===b&&p===t)return r.userData.instrument;M(),d.select(e,t);const i=RidgeRelics.preview(w[e],t);return r.userData.instrument=i,r.userData.switchFire(!!i.semiOnly,!0),r.traverse(A),b=e,p=t,o=1,s&&s.uniforms.tint.value.setHex(p==="orbit"?7203583:p==="tempest"?11638783:9611007),i}const F=r.userData.strikeBlade,q=r.userData.discharge;r.userData.strikeBlade=(e,t,i=0)=>{o=i,F(e,t,i)},r.userData.discharge=()=>{o=0,q()};for(const e of h.children)e!==r&&e.traverse(t=>x(t,!1));let D=h.children.length;return c.equip=R,c.clearPace=e=>{N(e),o=1,r.userData.switchFire(!!r.userData.instrument?.semiOnly,!0)},c.pose=(e,t=0,i=0,a=0,l=1/60)=>{const u=S(e,t,i,a,l),k=Math.min(.25,Math.max(0,l));for(o=Math.min(1,o+k),d.power(i,t,0,k,o,t),b==="laser"&&d.light(e.squeezing?2:1,k);D<h.children.length;){const z=h.children[D++];z.name==="OvertureRemote"&&z.traverse(B=>x(B,!0))}return u},RidgeCutwork.own(m,{dispose(){M(),d.dispose(),g.clear()}}),R(),f}})();
;
window.RidgeCastLoom=function(S,se,ue=12,Q=0,Y=!0){const ve=new S.InstancedBufferGeometry,qe=24,we=4,le=[],z=[];for(let E=0;E<=qe;E++)for(let N=0;N<=we;N++){const te=le.length/3;if(le.push(E/qe,N*2/we-1,0),N&&E){const re=te-we-2;z.push(re,re+1,te,re,te,te-1)}}ve.setIndex(z),ve.setAttribute("position",new S.Float32BufferAttribute(le,3));const T=["castRoot","castIn","castOut","castTip","castNormal","castFinish"].map(E=>{const N=new S.InstancedBufferAttribute(new Float32Array(4*ue),4);return ve.setAttribute(E,N.setUsage(S.DynamicDrawUsage)),N}),Le={warp:0,mirage:1,blackout:2,unseen:3,dash:4,concussion:5,sticky:6},ee={castTime:{value:0},castKey:{value:new S.Vector3(-.45,.82,.35)},castWhite:{value:new S.Color(1,.93,.88)},castView:{value:new S.Vector4(1,1,+Y,Q)}};Q===1&&(ee.castField={value:null},ee.castScale={value:new S.Vector3});const j=new S.ShaderMaterial({defines:Q===1?{LOOM_LENS:1}:{},uniforms:ee,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:S.DoubleSide,vertexShader:`
      attribute vec4 castRoot,castIn,castOut,castTip,castNormal,castFinish;
      uniform float castTime;
      uniform vec4 castView;
      varying vec4 flow,edge;varying float profileLoom;
      varying vec3 velvet,filament,normalLoom,tangentLoom,viewLoom;
      vec3 unitLoom(vec3 p){return p*inversesqrt(max(1.e-12,dot(p,p)));}
      void main(){
        float t=position.x,v=position.y,r=1.-t;
        vec3 a=mix(castRoot.xyz,castIn.xyz,t);
        vec3 b=mix(castIn.xyz,castOut.xyz,t);
        vec3 c=mix(castOut.xyz,castTip.xyz,t);
        vec3 p=mix(mix(a,b,t),mix(b,c,t),t);
        vec3 tangent=unitLoom(r*(b-a)+t*(c-b));
        vec3 crosswise=cross(tangent,castNormal.xyz);
        if(dot(crosswise,crosswise)<.00004){
          crosswise=cross(tangent,abs(tangent.y)<.86?vec3(0.,1.,0.):vec3(1.,0.,0.));
        }
        vec3 side=unitLoom(crosswise),up=cross(tangent,side);
        float turn=castIn.w+castOut.w*t*t*(3.-2.*t);
        float arc=castNormal.w+castTime*castFinish.y;
        float fold=sin(9.41*t-arc)*.14+sin(17.39*t-arc*1.7)*.066;
        if(castFinish.w< -1.5)fold*=.094;
        turn+=fold*castView.x;
        vec3 across=side*cos(turn)+up*sin(turn);
        vec3 plane=up*cos(turn)-side*sin(turn);
        float strap=4.*t*r;
        float width=castRoot.w*sqrt(max(.0001,strap))*(.69+.58*t);
        float crown=.29+.1*cos(8.12*t-arc);
        if(castFinish.w< -1.5){
          width=castRoot.w*min(1.,min(7.6*t,5.7*r))*(.83+.17*t);
          crown=.16;
        }
        p+=width*(across*v+plane*(crown*(1.-v*v)+.88*fold*castView.x));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        normalLoom=normalMatrix*(plane+2.*v*crown*across);
        tangentLoom=mat3(modelViewMatrix)*tangent;
        viewLoom=-eye.xyz;
        float kind=castFinish.x;
        velvet=vec3(.079,.024,.238);filament=vec3(.073,.62,1.64);
        if(kind>.5&&kind<1.5){velvet=vec3(.142,.021,.29);filament=vec3(.16,1.04,1.42);}
        if(kind>1.5&&kind<2.5){velvet=vec3(.028,.021,.114);filament=vec3(.47,.28,1.68);}
        if(kind>2.5&&kind<3.5){velvet=vec3(.021,.021,.087);filament=vec3(.163,.44,1.26);}
        if(kind>3.5){velvet=vec3(.018,.106,.285);filament=vec3(.054,.773,1.68);}
        if(kind>4.5){velvet=vec3(.014,.158,.189);filament=vec3(.065,1.22,1.45);}
        if(kind>5.5){velvet=vec3(.309,.078,.012);filament=vec3(1.95,.63,.127);}
        gl_Position=projectionMatrix*eye;
        flow=vec4(t,v,arc,castTip.w);
        edge=vec4(gl_Position.xy/max(.01,gl_Position.w),castFinish.z,step(3.5,kind));
        profileLoom=castFinish.w;
      }`,fragmentShader:`
      uniform vec3 castKey,castWhite;
      uniform vec4 castView;
      #ifdef LOOM_LENS
        uniform sampler2D castField;
        uniform vec3 castScale;
      #endif
      varying vec4 flow,edge;varying float profileLoom;
      varying vec3 velvet,filament,normalLoom,tangentLoom,viewLoom;
      void main(){
        float t=flow.x,v=flow.y,u=flow.z;
        float signal=1.-castView.z*(1.-smoothstep(.035,.23,length(edge.xy)))*
          (1.-smoothstep(1.3,5.1,viewLoom.z))*.91;
        float clearance=mix(smoothstep(.36,1.28,viewLoom.z),smoothstep(.056,.112,viewLoom.z),castView.w);
        float taper=smoothstep(.0,.117,t)*(1.-smoothstep(.868,1.,t));
        float pass=signal*flow.w*clearance*taper;
        if(pass<.007)discard;
        vec3 N=normalize(normalLoom),V=normalize(viewLoom),T=normalize(tangentLoom);
        if(dot(N,V)<0.)N=-N;
        vec3 L=mat3(viewMatrix)*castKey;
        vec3 H=normalize(V+L+vec3(.0001,0.,0.));
        float aa=clamp(fwidth(v),.006,.44);
        float warp=sin(17.*t-1.4*u+v*3.1);
        float grain=sin(41.*t-3.7*u+2.4*warp+v*.66);
        float ripple=.069*warp+.037*grain;
        float fold=v-ripple;
        float thread=1.-smoothstep(.015,.061+.5*aa,abs(fold-.76));
        float returnEdge=1.-smoothstep(.025,.128+aa,abs(fold+.68));
        float seam=exp2(-9.*abs(fold-.29-.17*sin(8.*t-u)));
        float silk=pow(clamp(1.-pow(abs(dot(T,H)),2.),0.,1.),11.);
        float fres=pow(1.-clamp(dot(N,V),0.,1.),2.4);
        float spec=pow(max(0.,dot(N,H)),21.);
        float sweep=fract(u*.137-t+.1);
        float knot=exp2(-188.*(sweep-.5)*(sweep-.5));
        // Dark backing remains visible against pale concrete. The two
        // separated edges and directional silk response read in shadow.
        vec3 rim=mix(vec3(.77,.3,1.58),filament,.14+.86*edge.w);
        vec3 base=mix(vec3(.002,.004,.018),velvet,.073+.33*silk+.13*warp+.21*fres);
        base+=castWhite*(.062*silk+.12*spec)*(.72+.22*grain);
        float flame=(.33+.67*edge.z)*(.79+.21*castView.y);
        float glint=(.39+.61*knot+.18*grain)*flame;
        vec3 c=base+filament*(thread*glint+.31*seam*flame+.107*fres)
          +rim*returnEdge*(.54+.2*warp)*flame+vec3(.68,.86,1.)*knot*thread*.63*flame;
        float contour=1.-smoothstep(.73,1.+.29*aa,abs(v));
        float opacity=contour*(.78-.435*edge.w)+.46*thread+.36*returnEdge+.12*knot;
        if(profileLoom>3.5){
          // The outside of the rift is a dark rolled lip. A displaced
          // sliver of the resolved room runs down its inside edge.
          float film=v-.088*sin(t*12.-u)-.032*grain;
          float arc=exp2(-17.*abs(film-.61));
          float ice=exp2(-11.*abs(film+.48));
          float veil=1.-smoothstep(.18,.94,abs(film+.13));
          float streak=exp2(-15.*abs(film-.19-.22*sin(7.*t-u)));
          vec3 inside=vec3(.009,.014,.074)+vec3(.044,.132,.46)*streak;
          #ifdef LOOM_LENS
            if(castScale.x>0.){
              vec2 uv=gl_FragCoord.xy*castScale.xy;
              vec2 tilt=vec2(-T.y,T.x)*(.51+.53*film)+N.xy*.66;
              vec2 bend=tilt*castScale.xy*(4.6+19.*veil+2.8*warp)*(.19+.81*castView.x);
              vec3 roomA=texture2D(castField,clamp(uv+bend,vec2(.001),vec2(.999))).rgb;
              vec3 roomB=texture2D(castField,clamp(uv+bend*.63,vec2(.001),vec2(.999))).rgb;
              vec3 room=vec3(roomB.r,.43*roomB.g+.57*roomA.g,roomA.b);
              if(castScale.z>.5)room=mix(room/12.92,pow((room+.055)/1.055,vec3(2.4)),step(.04045,room));
              inside+=room*vec3(.56,.71,1.12)*(.37+.63*veil);
            }
          #endif
          c=inside+vec3(.38,.117,.79)*(arc+.24*fres+.15*streak)*flame;
          c+=vec3(.043,.69,1.39)*ice*(.66+.34*knot)*flame;
          opacity=contour*(.19+.41*veil+.38*arc+.35*ice+.12*streak)*(.62+.38*castView.y);
        }else if(profileLoom>2.5){
          // Two ion paths discharge around a split copper conductor.
          // Their short shared front travels from the digit to its socket.
          float fork=.21*sin(15.4*t-1.19*u)+.113*grain+.044*warp;
          float bridge=abs(v-fork);
          float split=abs(v-fork+.49*sin(6.283185*t)*sin(3.141593*t));
          float arc=1.-smoothstep(.042,.123+.61*aa,bridge);
          float shunt=1.-smoothstep(.026,.087+.4*aa,split);
          float live=.32+.68*knot;
          c=velvet*.21+filament*(.27*exp2(-7.*bridge)+.65*arc*flame);
          c+=vec3(.32,.91,1.26)*live*(arc+.69*shunt)*flame;
          opacity=contour*(.19+.7*arc+.44*shunt*live);
        }else if(profileLoom>1.5){
          // A compressed lens between two shear fronts. There is no
          // full-screen pass. The long weak tail clears before its rim.
          float lip=v+.091*sin(7.37*t-u)+.023*grain;
          float leading=exp2(-13.*abs(lip-.53));
          float trailing=exp2(-21.*abs(lip+.73));
          float shock=exp2(-4.*abs(lip-.26));
          c=velvet*.23+filament*(.61*leading+.42*trailing+.087*shock)*flame;
          c+=vec3(.51,.83,1.)*(.27*leading+.27*spec+.21*fres*shock);
          opacity=contour*(.049+.58*leading+.29*trailing+.24*shock);
          #ifdef LOOM_LENS
            if(castScale.x>0.){
              vec2 uv=gl_FragCoord.xy*castScale.xy;
              vec2 tilt=vec2(-T.y,T.x)*(.31+lip)+N.xy*.62;
              vec2 bend=castScale.xy*tilt*(2.8+9.*shock+2.7*warp)*(.35+.65*castView.x);
              vec3 room=texture2D(castField,clamp(uv+bend,vec2(.001),vec2(.999))).rgb;
              if(castScale.z>.5)room=mix(room/12.92,pow((room+.055)/1.055,vec3(2.4)),step(.04045,room));
              c+=room*vec3(.79,.923,1.)*(.99-.62*leading);
              opacity+=contour*(.198+.24*shock);
            }
          #endif
          opacity*=.43+.57*castView.y;
        }else if(profileLoom>.5){
          // The blue fringe rolls off the leading fold, with the hot
          // interior catching up and cooling down before the very tip.
          float trail=sin(10.2*t-u)+.42*sin(21.6*t-1.91*u);
          float body=abs(v+.158*trail+.058*grain);
          float fire=1.-smoothstep(.01,.75-.29*t+aa,body);
          float filamentCore=exp2(-13.*body*body)*(1.-.64*t);
          float serration=.61+.23*grain+.16*warp;
          float shell=exp2(-14.*abs(body-.4-.11*warp));
          c=mix(vec3(.036,.007,.31),vec3(.018,.246,1.54),fire);
          c+=vec3(.248,.889,1.62)*(filamentCore+shell*.37)*flame;
          c+=vec3(.19,.017,.31)*shell*(1.-fire)*(.53+.47*grain);
          opacity=contour*(fire*(.67+.47*serration)+.26*shell+.16);
        }else if(profileLoom< -1.5){
          // Hard ceramic shoulders frame the copper indicator. Its
          // leading edge is driven by the fuse, independent of frames.
          float key=abs(v);
          float bevel=smoothstep(.44,.93,key);
          float strip=1.-smoothstep(.25,.37+aa*.53,key);
          float terminal=exp2(-21.*abs(t-.824));
          float fill=1.-smoothstep(edge.z-.036,edge.z+.071,t);
          float rider=exp2(-33.*abs(t-edge.z));
          float light=.29+.71*castView.y;
          c=mix(vec3(.013,.019,.023),vec3(.29,.092,.032),bevel);
          c+=castWhite*(.29*spec+.081*fres)*bevel;
          c+=filament*light*(.35*bevel+strip*(.148+.71*fill)+terminal*.42);
          c+=light*vec3(.72,.947,1.)*(rider*.78+terminal*.36);
          opacity=contour*(.84+.12*fill);
        }else if(profileLoom<-.5){
          // The eye is a recess in the turning cloth, with two offset
          // spectral edges and a dark interior rather than a point light.
          float x=t*2.-1.;
          vec2 uv=vec2(x,v*sqrt(max(.001,1.-x*x)));
          float d=length(uv);
          float spiral=atan(uv.y,uv.x)+2.31*d-.51*u;
          float r=d+.046*sin(spiral*3.+u)+.018*warp;
          float corona=exp2(-21.*abs(r-.693));
          float lens=exp2(-19.*abs(r-.799));
          c=vec3(.001,.002,.016)+vec3(.016,.009,.091)*d;
          c+=vec3(.102,.59,1.41)*corona*(.7+.49*sin(spiral*2.))*flame;
          c+=vec3(.59,.143,.87)*lens*.73;
          opacity=.95*(1.-smoothstep(.772,.937+aa,r));
        }
        #ifdef LOOM_LENS
          // The first-person layer can read the resolved room, never
          // its own render target. Two slightly different ray bends
          // separate the violet and cyan lips along the woven edge.
          if(castScale.x>0.&&edge.w<.5&&profileLoom<.5&&profileLoom> -1.5){
            vec2 uv=gl_FragCoord.xy*castScale.xy;
            vec2 tilt=N.xy*(.36+.63*fres)+vec2(-T.y,T.x)*(.24*fold+.19*warp);
            float eye=1.-step(-.5,profileLoom);
            vec2 bend=castScale.xy*tilt*(4.3+6.7*eye+3.3*knot)*(.52+.48*castView.x);
            vec3 glassA=texture2D(castField,clamp(uv+bend,vec2(.001),vec2(.999))).rgb;
            vec3 glassB=texture2D(castField,clamp(uv+bend*.51,vec2(.001),vec2(.999))).rgb;
            vec3 room=vec3(glassB.r,.5*(glassB.g+glassA.g),glassA.b);
            if(castScale.z>.5)room=mix(room/12.92,pow((room+.055)/1.055,vec3(2.4)),step(.04045,room));
            float band=mix(.45+.41*fres,.12+.81*smoothstep(.21,.76,abs(v)),eye);
            c+=vec3(.129,.105,.308)*band*min(vec3(.82),room);
          }
        #endif
        gl_FragColor=vec4(c,min(.934,pass*opacity));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new S.Mesh(ve,j);n.name="Cast / folded field",n.visible=n.frustumCulled=!1,n.layers.set(Q),n.renderOrder=3,ve.instanceCount=0,se.add(n),Q===1&&(n.onBeforeRender=(E,N)=>{const{sightScene28:te,sightSize28:re}=N.userData;ee.castField.value=te||null,te&&re?ee.castScale.value.set(re.x,re.y,+!!te.isFramebufferTexture):ee.castScale.value.setScalar(0)},n.onAfterRender=()=>{ee.castField.value=null});let m=null,A=null,fe=0;function Ue(E){n.visible=!1,fe=ve.instanceCount=0,ee.castTime.value=E}function Ne(E,N,te,re,me,C,Fe,B,ye,be,ze=0,ae=6,Ae=1,Ce=0){if(fe>=ue||C<6e-5||ye<.007)return;const de=fe++;T[0].setXYZW(de,E.x,E.y,E.z,C),T[1].setXYZW(de,N.x,N.y,N.z,Fe),T[2].setXYZW(de,te.x,te.y,te.z,B),T[3].setXYZW(de,re.x,re.y,re.z,ye),T[4].setXYZW(de,me.x,me.y,me.z,ze),T[5].setXYZW(de,Le[be]??0,ae,Ae,Ce)}function Be(){if(!fe)return;if(!A||!A.isScene||m&&!m.parent){for(A=se;A.parent&&!A.isScene;)A=A.parent;m=null;for(const N of A.children)N.isDirectionalLight&&N.layers.test(n.layers)&&(!m||N.castShadow)&&(m=N)}m&&(ee.castKey.value.subVectors(m.position,m.target.position).normalize(),ee.castWhite.value.copy(m.color).multiplyScalar(Math.min(1.38,.29+.21*m.intensity)));const E=window.RidgeControls?.options;ee.castView.value.x=(E?.motion??100)*.01,ee.castView.value.y=(E?.flare??100)*.01,n.visible=!0,ve.instanceCount=fe;for(const N of T)N.clearUpdateRanges?.(),N.addUpdateRange?.(0,4*fe),N.needsUpdate=!0}return{mesh:n,begin:Ue,curve:Ne,seal:Be,get available(){return ue-fe}}},window.RidgeCastContact=(()=>{const S=new WeakMap;function se(ue,Q){const Y=ue.Vector3,{sin:ve,cos:qe,PI:we}=Math,le=ue.MathUtils.smoothstep,z=new Y,T=new Y,Le=new Y,ee=new Y,j=new Y,n=new Y,m=new Y,A=new Y,fe=new ue.Quaternion,Ue=new Y(0,0,1),Ne=Q.mesh.parent,Be=S.get(Ne)||{tracked:new Set,cue:{age:1,kind:-1,shot:null,load:0}};S.set(Ne,Be);const{tracked:E,cue:N}=Be;function te(P,X,_,a){let y=.016900000000000002,q=!1;_.set(0,1,0);for(const c of E){const i=c.userData;if(!c.visible||!c.parent||!i.lockSpin||i.code!==X)continue;const s=c.position.distanceToSquared(P);s<y&&(y=s,_.copy(Ue).applyQuaternion(c.quaternion).normalize(),a?.copy(c.quaternion),q=!0)}return q}let re=1;function me(P,X,_,a){z.copy(X).normalize(),ee.copy(P),re=_,a?fe.copy(a):fe.setFromUnitVectors(Ue,z),T.set(1,0,0).applyQuaternion(fe),Le.set(0,1,0).applyQuaternion(fe)}function C(P,X,_,a){P.copy(ee).addScaledVector(T,re*_*qe(X)).addScaledVector(Le,re*_*ve(X)).addScaledVector(z,a*re)}function Fe(P,X,_,a){if(_>.254||_<=0)return;me(P,X,1);const y=le(.254-_,0,.106),q=1-le(_,.003,.082),c=(.195+.487*y+.066*a)*(1-.51*q),i=.07+.25*q+.042*a;for(let s=0;s<7;s++){const U=.57+s*2*we/7,ne=U-.51*(1-q),p=y*(.68+.26*a+.17*q);C(j,ne-.16,c*.34,.013),C(n,ne-.06,c*.72,.016+i*.29),C(m,ne+.17,c*1.09,i*.38),C(A,ne+.52,c*.87,i),Q.curve(j,n,m,A,z,.048+.034*q,.49,-1.92,p,s<4?"concussion":"sticky",U,5.92,.88+q*.66)}}const B=new Y,ye=new Y,be=new Y,ze=new Y;function ae(P,X,_,a){return P.copy(ze).addScaledVector(ye,X*a).addScaledVector(be,_*a)}function Ae(P,X,_,a,y){const q=N.eye;if(!q||y<.01)return;const c=q.matrixWorld;B.setFromMatrixPosition(c).sub(ee);const i=B.length();if(i<.49)return;B.multiplyScalar(1/i);const s=z.dot(B);if(s<-.047)return;ye.setFromMatrixColumn(c,0),be.setFromMatrixColumn(c,1);const U=Math.sqrt(Math.max(0,1-s*s)),ne=Math.max(.71,Math.abs(q.projectionMatrix.elements[5])),p=i/ne,x=Math.min(2.67,Math.max(Math.min(.79,p/2.83),p/5.14)),he=1-_,Z=le(he,P?.51:.694,1),ge=y*le(i,.49,2.31)*(1-le(i,32,52));if(ge<.01)return;const W=re*x*(.293+.037*a+.068*Z)*(.59+.41*y);if(ze.copy(ee).addScaledVector(z,.049+U*W*(P?.76:.87)),P){const M=.496+.43*Z+.113*a;for(let oe=-1;oe<=1;oe+=2)ae(j,-oe*(.99+.23*Z),-.04*oe,W),ae(n,-oe*.49,M*oe,W),ae(m,oe*.41,M*oe,W),ae(A,oe*(.93+.23*Z),.037*oe,W),Q.curve(j,n,m,A,B,W*(.131+.061*Z),-.53*oe,oe*1.04,ge,"blackout",oe*2.21,7.81,1.07+.29*Z);const D=W*(.274+.216*Z);ae(j,-1,0,D),ae(n,-.34,0,D),ae(m,.34,0,D),ae(A,1,0,D),Q.curve(j,n,m,A,B,D*.89,.032,.037,ge,"blackout",.78,11.31,1.13,-1)}else{const M=(1-.71*Z)*(.89+.21*Math.exp(-X*11)*ve(47*X));for(let D=-1;D<=1;D+=2)ae(j,D*.13,-.91,W),ae(n,D*(1.32+.14*a),-.66,W),ae(m,D*(1.13+.16*M),.43+.18*a,W),ae(A,D*(.19+.36*M),.64+.48*Z,W),Q.curve(j,n,m,A,B,W*(.112+.034*a+.036*Z),D*.32,-D*.52,ge,"sticky",D,0,he,-2)}}function Ce(P,X,_,a,y,q,c=1,i=null,s=!1){if(y<=0||a<0)return;me(P,X,c,i);const U=_==="blackout",ne=U?2:3,p=le(a,0,.068),x=1-le(y,0,.31),he=1+Math.exp(-a*16)*.49*ve(a*43),Z=p*he*(1-.5*x),ge=p*(.81+.19*q)*le(y,0,.052);if(Ae(U,a,y,q,p),!s)for(let W=0;W<ne;W++){const M=W*we*2/ne+we*.5;if(U){const D=M+2.69*(1-y)+x;C(j,D,.053,.032),C(n,D+.38,.235*Z,.067),C(m,D+1.63,.218*Z,.034),C(A,D+2.69,.087,.014),Q.curve(j,n,m,A,z,.052*c,-.31,1.21,ge,_,M,9.1,1+x)}else{const D=le((1-y)*3,W,W+1),oe=M-.274*x,ke=.065+Z*(.155+.037*q+.039*(1-D));for(let ie=-1;ie<=1;ie+=2)C(j,oe+ie*.48,.052,.019),C(n,oe+ie*.38,ke*.79,.059),C(m,oe+ie*.17,ke,.016),C(A,oe,ke*.93,.006),Q.curve(j,n,m,A,z,(.022+.008*q)*c,-ie*.5,ie*.78,ge,_,M,4.1,D,-2)}}}function de(P,X,_,a,y,q=0,c=null){if(a>=1||a<=0)return;me(P,X,y,c);const i=_==="blackout",s=_==="concussion",U=_==="mirage",ne=1-(1-Math.min(1,a*1.5))**3,p=le(a,.29,1),x=(.067+.933*ne)*(i?1-.96*p:1),he=le(a,0,.087)*(1-le(a,.34,1)),Z=s?7:U?4:3;for(let ge=0;ge<Z;ge++){const W=q+ge*we*2/Z;if(i){const M=W-2.74*ne-.86*p;C(j,M,.18*x,.16*x),C(n,M+.51,1.26*x,.22*x),C(m,M+1.67,1.44*x,.45*x),C(A,M+2.8,.49*x,.91*x),Q.curve(j,n,m,A,z,.213*x*y,.12,-2.17,he,_,W,-11,1.18),C(j,M+1.01,x*.92,.28*x),C(n,M+2.17,x*1.18,.49*x),C(m,M+2.73,x*.75,.93*x),C(A,M+3.41,x*.12,1.13*x),Q.curve(j,n,m,A,z,.112*y*x,-.21,1.42,he*.86,_,W,12.7,.97,1)}else if(U){const M=ge%2?-1:1,D=W+M*.39*a;C(j,D,x*.14,.34+.39*a),C(n,D-M*.29,.67*x,.43-.29*ne),C(m,D+M*.25,x,.42+.21*ne),C(A,D+M*.07,1.15*x,.56+.23*ve(7*a+W)),Q.curve(j,n,m,A,z,.083*y*x,.26*M,-2.31*M,he*.86,_,W,8,1.21)}else if(s){const M=.57+ge*we*2/7+.68*ne,D=.038+.19*(1-p)*ve(ne*2.71);C(j,M-.51,x*(.14+.64*ne),.015),C(n,M-.26,x*.97,.018),C(m,M+.13,x*1.18,D*.51),C(A,M+.46,x*(.64+.38*ne),D),Q.curve(j,n,m,A,z,(.034+.043*(1-p))*y,.79,-1.33-1.41*a,he,_,M,9.13,1.17)}else{const M=W+we*.5;C(j,M,.19*x,.07*x),C(n,M-.17,.66*x,1.36*x),C(m,M+.11,.89*x,.17*x+.42*a),C(A,M+.247,1.24*x,.12*x+.098*a),Q.curve(j,n,m,A,z,.094*y,.2,2.39,he,_,W,9.73,1.54-p)}}}return{latch:Ce,release:de,prime:Fe,tracked:E,surface:te,cue:N}}return se.peek=ue=>S.get(ue)?.cue,se.interrupt=(ue,Q)=>{const Y=se.peek(ue);Y&&(Y.age=0,Y.kind=-2,Y.shot=null,Y.load=Q)},se})(),window.RidgePalm=function(S,se,ue){const{loom:Q,rotor:Y,holder:ve}=ue.userData,qe=ue.userData.band?.userData.saddle,we=Y&&ve?.parent?.children.find(e=>e!==ve&&e.name==="Contact"),le=we?new S.Matrix4:null,z=S.Vector3,{sin:T,cos:Le,PI:ee}=Math,j=ee*2,n=S.MathUtils.smoothstep,m=RidgeCastLoom(S,se,Y?16:14,1),A={value:new S.Color(8973055)},fe={value:new S.Vector4(0,1,0,0)},Ue=new S.BufferAttribute(new Float32Array(2048*3),3).setUsage(S.DynamicDrawUsage),Ne=new S.BufferAttribute(new Float32Array(2048*3),3).setUsage(S.DynamicDrawUsage),Be=new S.BufferGeometry;Be.setAttribute("position",Ue),Be.setAttribute("energy",Ne);const E={value:new S.Color},N={value:1},te={value:new S.Vector4},re=new S.ShaderMaterial({uniforms:{tint:E,flare:N},transparent:!0,blending:S.AdditiveBlending,depthWrite:!1,side:S.DoubleSide,forceSinglePass:!0,vertexShader:`
      attribute vec3 energy;
      varying vec3 charge;varying vec2 sight;
      void main(){
        charge=energy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        sight=gl_Position.xy/max(.03,gl_Position.w);
      }`,fragmentShader:`
      uniform vec3 tint;
      uniform float flare;
      varying vec3 charge;varying vec2 sight;
      void main(){
        float r=length(charge.xy);
        float soft=max(0.,1.-r);
        float core=1.-smoothstep(.0,.25,r);
        vec3 colour=mix(tint,vec3(.91,1.,1.),.46*core*smoothstep(.4,1.4,charge.z));
        float clearSight=.071+.929*smoothstep(.036,.212,length(sight));
        gl_FragColor=vec4(colour,flare*clearSight*charge.z*(.78*soft*soft+.22*core));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),me=new S.Mesh(Be,re);me.name="Cast / hand projection",me.layers.set(1),me.visible=!1,me.frustumCulled=!1,me.renderOrder=4,se.add(me);const C=ue.getObjectByName("FPArms")?.material;if(C){const e=C.onBeforeCompile;C.onBeforeCompile=function(o,...t){e.call(this,o,...t),o.uniforms.palmCentre=te,o.uniforms.palmTint=E,o.uniforms.palmRail=fe,o.uniforms.palmRim=A,o.fragmentShader=`uniform vec4 palmCentre,palmRail;uniform vec3 palmTint,palmRim;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          if(palmCentre.w>0.){
            vec3 deltaPalm=palmCentre.xyz+vViewPosition;
            float attenuation=1.-smoothstep(.012,.159,length(deltaPalm));
            float incidence=max(0.,dot(normal,normalize(deltaPalm+vec3(0.,0.,.0001))));
            float lobe=dot(deltaPalm,palmRail.xyz)*116.-palmRail.w;
            float silk=pow(.5+.5*cos(lobe+sin(lobe*.61)),4.);
            vec3 luster=mix(palmTint,palmRim,.19+.71*silk);
            float rim=1.-abs(dot(normal,normalize(vViewPosition)));
            outgoingLight+=luster*(.095+.78*incidence+.47*rim*silk)*attenuation*attenuation*palmCentre.w;
          }
          #include <opaque_fragment>`)}}let Fe=0;const B=new S.Matrix4,ye=new z,be=new z,ze=new z,ae=new z,Ae=new z,Ce=new z,de=Q.tips.map(()=>new z),P=Q.base.map(()=>new z),X=new z,_=new z,a=new z,y=new z,q=new z,c=new z,i=new z,s=new z,U=new z(0,0,1),ne=new S.Quaternion,p=new z,x=new z,he=new z,Z=new z,ge=new z,W=[new z,new z],M=new z;let D=-1,oe=-1;function ke(e,o){B.identity();for(let t=e;t&&t!==se;t=t.parent)t.matrixAutoUpdate&&t.updateMatrix(),B.premultiply(t.matrix);return o.setFromMatrixPosition(B)}function ie(e,o,t,f){Ue.setXYZ(Fe,e.x,e.y,e.z),Ne.setXYZ(Fe++,o,t,f)}function De(e,o,t,f=o){ye.set(e.x-o,e.y-f,e.z),be.set(e.x+o,e.y-f,e.z),ze.set(e.x-o,e.y+f,e.z),ae.set(e.x+o,e.y+f,e.z),ie(ye,-1,-1,t),ie(be,1,-1,t),ie(ze,-1,1,t),ie(ze,-1,1,t),ie(ae,1,1,t),ie(be,1,-1,t)}function tt(e,o,t,f,r=f){Ae.set(o.y-e.y,e.x-o.x,0).setLength(t),ye.copy(e).add(Ae),be.copy(e).sub(Ae),ze.copy(o).add(Ae),ae.copy(o).sub(Ae),ie(ye,-1,0,f),ie(be,1,0,f),ie(ze,-1,0,r),ie(ze,-1,0,r),ie(ae,1,0,r),ie(be,1,0,f)}function He(){for(let e=0;e<5;e++)ke(Q.tips[e],de[e]),ke(Q.base[e],P[e]);X.subVectors(P[3],P[0]).normalize(),_.subVectors(de[1],P[1]).normalize(),p.lerpVectors(P[1],P[2],.5).lerp(de[1],.22),fe.value.set(X.x,X.y,X.z,fe.value.w),p.z+=.043}const Xe=[];for(const e of[0,1,4]){let o=Q.base[e];for(let t=0;t<3&&o?.isBone&&o.children[0];t++){const f=o.children[0];Xe.push({finger:e,j:t,node:o,direction:f.position.clone().normalize(),before:new S.Quaternion,after:new S.Quaternion,changed:!1}),o=f}}const Ge=new z,Ie=new z,je=new z,ct=new S.Matrix4,rt=new S.Quaternion;let Je=0,ot=-1,$e=!1;function lt(){for(const e of Xe)e.changed&&(e.node.quaternion.equals(e.after)&&e.node.quaternion.copy(e.before),e.changed=!1);$e=!1}function ft(e,o,t,f,r){const b=e-ot;ot=e;const h=t&&f?1:0;Je=b>.15||b<0?h:S.MathUtils.damp(Je,h,25,b);const u=(r<0?n(o,.49,.928):1-n(r,.012,.142))*(t?Je:1);if(!(u<.009||!Xe.length)){(t||r>=0)&&He(),je.subVectors(de[0],P[0]).normalize();for(const F of Xe){const{finger:$,j:w,node:v,direction:L}=F;let pe;if($===4){if(t)continue;Ie.subVectors(P[0],P[4]).normalize().addScaledVector(je,.72),pe=(w?.069:.116)*(.76+.24*Le(e*6.31))}else $===0?(Ie.copy(je).addScaledVector(X,t?-.118:-.048),pe=w?.038:.057):(Ie.copy(je).addScaledVector(X,t?.246:.024),pe=(t?.347:.231)*(w===2?.61:1));if(ke(v,Ae),Ie.transformDirection(ct.copy(B).invert()),Ge.crossVectors(L,Ie),Ge.lengthSq()<1e-6)continue;const l=Math.min(pe,L.angleTo(Ie))*u;F.before.copy(v.quaternion),v.quaternion.multiply(rt.setFromAxisAngle(Ge.normalize(),l)),F.after.copy(v.quaternion),F.changed=$e=!0}!t&&r<0&&(ke(Q.tips[0],de[0]),ke(Q.tips[4],de[4]))}}function dt(e,o,t,f){He();const r=f?"mirage":"warp",b=f?-1:1,h=n(t,.097,.413),d=n(t,.322,f?.618:.871),u=f?n(t,.56,.943):n(t,.822,1.027),F=f?0:n(t,1.006,1.128),$=.004*T(8*e)+.013*d-.012*u;p.y+=$,p.z+=.012*h-.043*u;const w=(f?.036:.029)*h*(1-(f?.48:.84)*u)+.018*F,v=f?.018*h+.041*u:0,L=b*(1.7*t+1.91*d+1.56*u);for(let l=0;l<5;l++){const O=l===1||l===0||l===4?-1:1,k=l===4?4:3-l,R=n(t,.041*k,.21+.041*k)*(1-.77*u),I=L+.85*l;Z.copy(de[l]),Z.z+=.005,q.set(O*v+Le(I)*w*.49,T(I)*w*.51,.002*(2-l)).add(p),i.lerpVectors(Z,P[l],.36).addScaledVector(X,O*.007),i.z+=.027+.012*R,a.set(O*v-T(I)*w,Le(I)*w,.023+.009*T(I)).add(p),m.curve(Z,i,a,q,U,.0046+.0042*h,.55*O,b*(1.72+.29*l),o*R*.82,r,l*1.76,7.9+.44*l,d),De(Z,.0067,.51*R);const g=(.53+k*.142+2.21*t)%1,K=1-g;Ce.copy(Z).multiplyScalar(K*K*K).addScaledVector(i,3*K*K*g).addScaledVector(a,3*K*g*g).addScaledVector(q,g*g*g),De(Ce,.0038,R*.88)}if(f){const l=n(t,.177,.642),O=.041+.043*l+.028*u,k=.003+.027*u,R=h*(1-.31*u),I=t<.734||e<D||e-D>.58;I&&(D=e);for(let g=-1;g<=1;g+=2){const K=(.039+.014*l+.006*g)*R,V=T(9*t+1.37*g);c.set(g*k,.003,.007).add(p),i.set(g*(k+.011),K*.81,.028).add(p),a.set(g*O*.83,K*.14+.006*V,.016).add(p),s.set(g*O,K,-.009).add(p),I&&W[g<0?0:1].copy(s),m.curve(c,i,a,s,U,.0179*R,-.18*g,1.46*g,o,"mirage",g,5.1,1.06),c.y-=.006,c.z+=.006,i.set(g*(k+.017),-.018*R,.019).add(p),a.set(g*O*.697,-.021*R,.012).add(p),s.x-=g*.013,s.y-=.021,m.curve(c,i,a,s,U,.0102*R,.39*g,-1.04*g,o*.91,"mirage",g*1.391,7.38,1.07),c.copy(i).lerp(a,.47),i.set(g*O*.86,-.016,.012).add(p),a.set(g*O*.82,K*.87,.026).add(p),s.set(g*(O+.018),K+.022+.012*V,-.001).add(p),m.curve(c,i,a,s,U,.011*R,-.197*g,.802*g,o*.87,"mirage",g*1.63,8.93,1.08,1),Ce.set(g*(.031+.017*u),.005,.009).add(p),De(Ce,.017*R,.63,.0023)}}else{M.copy(p),oe=e,c.set(-w*.83,0,.006).add(p),i.set(-w*.29,0,.009).add(p),a.set(w*.29,0,.009).add(p),s.set(w*.83,0,.006).add(p),m.curve(c,i,a,s,U,w*.84,.117,.015,o*h,"warp",0,5.91,1.26,-1);for(let l=-1;l<=1;l+=2){const O=L+(l<0?ee:0),k=Le(O),R=T(O),I=w*1.17,g=w*1.21;c.set(-k*I*.79,-R*I*.79,.003).add(p),i.set(-k*I*.95-R*g*1.72,-R*I*.95+k*g*1.72,.021*l).add(p),a.set(k*I*1.31-R*g*1.43,R*I*1.31+k*g*1.43,-.015*l).add(p),s.set(k*I*.69,R*I*.69,-.009).add(p),m.curve(c,i,a,s,U,w*.48,-.4*l+T(L)*.43,2.14,o*h,"warp",2.17*l,8.54,1.25);const K=.53+.47*d,V=T(L*1.73+l);c.set(l*w*.55,-.6*w,.016).add(p),i.set(l*w*1.52,.12*w,.017).add(p),a.set(l*w*(1.09+.47*V),1.6*w,.002).add(p),s.set(l*w*(.09+.41*V),w*(2.56+.37*l),-.019).add(p),m.curve(c,i,a,s,U,w*.35,-.11*l,.881*l,o*h*K,"warp",l*2.14,10.316,1.19,1)}De(p,.022+.027*d,.19+.49*u,.0014),De(p,.006,.087+.94*u)}const pe=h*(1-.37*u);De(p,.044*pe,f?.23:.099),N.value=o*(.79-.31*u),te.value.set(p.x,p.y,p.z,o*(.37+.31*d+.36*u))}function at(e,o){const t=1-o;return e.copy(c).multiplyScalar(t*t*t).addScaledVector(i,3*t*t*o).addScaledVector(a,3*t*o*o).addScaledVector(s,o*o*o)}function nt(e,o,t,f){const r=1-t,b=r*t*2;return e.copy(o).addScaledVector(c,-r*r*f).addScaledVector(i,(r*r-b)*f).addScaledVector(a,(b-t*t)*f).addScaledVector(s,t*t*f)}function pt(e,o,t){if(o<.673||o>=1.207||t?.fanAt!==e||D<0||e-D>.59)return;const f=n(o,.673,1.068),r=n(o,.812,1.207),b=n(o,.673,.823)*(1-n(o,.952,1.207));for(let h=0;h<2;h++){const d=h?1:-1;c.copy(W[h]),i.copy(c),i.x+=d*.064,i.y+=.126,i.z-=.119,Pe(a,d*.72,.618,.723),s.copy(t.fan[h]).applyMatrix4(se.matrixWorldInverse),!(s.z>-.29)&&(at(ye,r),at(ae,f),nt(be,ye,r,f-r),nt(ze,ae,f,r-f),m.curve(ye,be,ze,ae,U,(.021+.022*r)*Math.sqrt(b),d*.41,-d*(2.67+r),.83*b,"mirage",d,8.84,1.27))}}function ut(e,o){if(oe<0||e<oe||e-oe>.33||o.load<.1)return;const t=n(o.age,0,.215),f=(1-t)*n(o.load,.1,.58);He(),E.value.setHex(8210943),A.value.setHex(5414655);for(let r=-1;r<=1;r+=2){const b=r<0?0:3;c.lerpVectors(M,P[b],t),c.x+=r*.027*(1-t),i.copy(c),i.x+=r*.056*(1-t),i.y+=.041,a.copy(p),a.x-=r*.013,a.y+=.037,s.copy(P[b]),s.z+=.011,m.curve(c,i,a,s,U,.017*(1-t),r*.9,-r*2.42,f,"warp",r,17,.84)}te.value.set(p.x,p.y,p.z,.36*f)}function vt(e,o){const t=1.5-o,f=n(t,0,.092)*(1-n(t,.161,.481)),r=(1-n(o,.031,.157))*n(o,0,.052),b=f+.49*r;if(b<.011)return;He(),E.value.setHex(8544767),A.value.setHex(4775423);const h=r>0?o/.157:n(t,0,.417);for(let d=0;d<4;d++){const u=d<2?-1:1;c.copy(de[d]).lerp(P[d],h*.8),c.z+=.009,i.copy(P[d]).addScaledVector(X,.016*u),i.z+=.033,a.copy(p).addScaledVector(_,-.061),a.x+=u*(.029+.013*T(6*e+d)),s.copy(p).addScaledVector(_,-.081),s.z+=.037,m.curve(c,i,a,s,U,.009+.008*h,.62*u,-2.312*u,b*.77,"unseen",d,8.11,.7)}te.value.set(p.x,p.y,p.z,.37*b)}function Pe(e,o,t,f){const r=se.projectionMatrix.elements;return e.set(f*(o+r[8])/r[0],f*(t+r[9])/r[5],-f)}const Ze=new z;function mt(e,o,t,f){if(e<.754||e>1.34)return;if(o.cast==="warp"&&o.destination&&t.pos)Ze.subVectors(o.destination,t.pos);else if(f?.gate?.age<.48)Ze.copy(f.gate.travel);else return;const r=Ze.length();if(r<.35)return;y.copy(Ze).normalize().applyQuaternion(ne.copy(se.quaternion).invert());const b=n(e,.754,1),h=n(e,1,1.313),d=h*(2-h),u=n(e,.754,.974)*(1-n(e,1.079,1.337)),F=(window.RidgeControls?.options?.motion??100)*.01,$=(.59+.41*n(r,.7,10))*(.49+.51*F),w=y.x*(.14+.08*d),v=y.y*.234,L=.16+.31*b+.911*d,pe=.15+.258*b+.818*d,l=.074+.67*d,O=.039+.091*y.y+.048*y.x;for(let k=-1;k<=1;k+=2){const R=O*k;Pe(c,w+k*l+O,v+L,.82),Pe(i,w+k*(pe+.076)+O,v+L*(.89+R),.712),Pe(a,w+k*(pe+.117)-O,v-L*(.62-R),.607),Pe(s,w+k*(l+.047)-O,v-1.17*L,.541);const I=(.024+.047*b+.021*d)*$;m.curve(c,i,a,s,U,I,k*.28,-k*(1.03+d),u*$,"warp",1.72*k,8.16,1.08,4);const g=n(e,.936,1.062);c.lerpVectors(M,c,g),i.y+=.043*(1-g),a.x+=k*I*.57,s.x+=k*.143*d,s.y+=.096*(1-g),m.curve(c,i,a,s,U,I*(.19+.12*b),k*.68,-k*(2.74+1.07*d),.94*u*$,"warp",2.04*k,11.2,1.36)}}const st=new z,Te=new z,et=new z;let Ee=-1,Oe=-1,Qe=0;function ht(e,o){if(!Y||!e.dashDir)return;const t=o-Oe;if(e.dash>0){if(Oe<0||t<0||t>.17||o>Ee+.019)Te.copy(e.dashDir),Qe=1;else if(t>0&&e.pos){et.subVectors(e.pos,st).setY(0);const v=et.length()/t;Qe=S.MathUtils.damp(Qe,Math.min(1,v/(e.dashSpeed||27)),37,t),v>1&&Te.lerp(et.normalize(),1-Math.exp(-39*t)).normalize()}e.pos&&st.copy(e.pos),Oe=o,Ee=o+e.dash}else if(Oe<0||t<0||o>Ee+.165||o<Ee-.007){Oe=-1;return}const f=.37+o-Ee,r=n(f,0,.041),b=Math.max(n(f,.276,.419),e.dashBrake||0),h=1-n(f,.062,.19),d=r*(1-n(f,.357,.532))*(.24+.76*Qe);if(d<.012)return;y.copy(Te).applyQuaternion(ne.copy(se.quaternion).invert()).normalize();const u=window.RidgeControls?.options,F=(u?.motion??100)*.01,$=(h-.47*b)*(.37+.63*F),w=Math.min(.986,Math.max(0,f*2.43));for(let v=-1;v<=1;v+=2){const L=v*y.x,pe=.55+.45*(1-Math.max(0,L)),l=.109*L+.095*$,O=.088*y.z+.076*y.y-.12*b;for(let k=0;k<2;k++){const R=(k?.33:-.49)+O+.063*v-.076*w,I=k?-.36:.29,g=k?.179:0,K=y.z*(.26+.55*w)+.57*L;Pe(c,v*(.58+g+.14*K),R+I,.93),Pe(i,v*(.71+g-.11*K+.39*l),R+.31*I-.13*y.y,.71),Pe(a,v*(.89+g-.21*K+l),R-.81*I-.15*$,.483),Pe(s,v*(1.19+g-.09*K),R-1.96*I-.22*$,.387),m.curve(c,i,a,s,U,(k?.028:.059)*(.71+.29*Qe),.42*v+.44*K,-.81*v,d*pe*(k?.68:1),b>.73?"concussion":"dash",v*3.41+k,y.z*13.1-3.2*L,1+h*.56,2)}}if(He(),E.value.setHex(3509759),A.value.setHex(9300479),qe?.parent?.visible){ke(qe,p);const v=(.049+.075*Qe)*(1-.64*b),L=r*(.91+.17*h)*(1-.46*b);for(let l=-1;l<=1;l+=2)c.set(.039*l,.013,-.025).applyMatrix4(B),i.set(.043*l,.014,.022).applyMatrix4(B),a.set(.052*l,.021,.071).applyMatrix4(B).addScaledVector(y,-.14*v),s.set(.075*l,.039,.118).applyMatrix4(B).addScaledVector(y,-.57*v),s.z=Math.min(-.122,s.z),m.curve(c,i,a,s,U,.0071+.0036*h,.47*l,-.51*l,d*L,"dash",l*2.18,-19.7,.94+h,2),c.set(.008*l,.014,-.016).applyMatrix4(B),i.set(.008*l,.017,.014).applyMatrix4(B),a.set(.023*l,.025,.047).applyMatrix4(B),s.set(.046*l,.038,.079).applyMatrix4(B).addScaledVector(y,-.08*v),m.curve(c,i,a,s,U,.0037,.39*l,-.54*l,d*L*.74,"dash",l*1.37,-15.2,.83,2);const pe=ue.userData.valve;if(pe>.019){ke(qe.parent.parent,q);for(let l=-1;l<=1;l+=2)c.set(.235,-.006,.466+.043*l).applyMatrix4(B),i.set(.262,.012,.466+.051*l).applyMatrix4(B),a.set(.283,.012,.466+.065*l).applyMatrix4(B),s.set(.317,-.015,.466+.083*l).applyMatrix4(B),a.x+=.03,a.z+=.026*v,s.x+=.068,s.y-=.029,s.addScaledVector(y,-.21*v),s.z=Math.min(-.113,s.z),m.curve(c,i,a,s,U,.0068+.0029*h,.31*l,-.49*l,d*L*pe,"dash",l*1.76,-17.4,1.06,2)}}te.value.set(p.x,p.y,p.z,(.33+.21*h)*d)}function H(e,o,t,f){return e.set(x.x+t*Le(o),x.y+t*T(o),x.z+f).applyMatrix4(B)}function gt(e,o,t,f){for(let r=0;r<2;r++){const b=r?4:0,h=r?1:-1,d=n(o,.39+r*.18,.76+r*.16);if(d<.01)continue;const u=.5+.5*Le(6.31*e-2.46*r),F=d*(.43+.39*u+.16*(1-d));c.copy(de[b]).lerp(P[b],.084+.147*(1-d)),c.z+=.004,i.copy(P[b]).addScaledVector(X,.016*h),i.z+=.037,H(a,h*.97,t*1.68,.073+.031*u),H(s,h*.56,t*.85,.009),m.curve(c,i,a,s,U,f*(.19+.06*u),h*.21,-h*.69,F,"sticky",h,10.4,1.24,3),De(c,.0055,.59*F),De(s,.0066,.79*F)}}function xt(e,o,t,f,r){const b=e.shot,h=b?.userData.assembly;if(e.age>.162||!h||!b.visible||!b.parent||b.userData.lockSpin)return;q.copy(h.position).applyQuaternion(b.quaternion).add(b.position).applyMatrix4(se.matrixWorldInverse);const d=q.distanceTo(p);if(d<.015||q.z>-.071)return;const u=o==="blackout",F=n(e.age,.008,.142),$=(1-F)*(1-n(d,.67,2.63));q.lerp(p,1-Math.min(.46/d,1)*(1-F*.57));for(let w=-1;w<=1;w+=2){const v=w*(u?1.51:1.047)+F*(t?-1:1);H(c,v,f*(1-.56*F),-.041*F),H(i,v+w*.62,f*(1.49+.51*F),.087*(1-F)),a.lerpVectors(i,q,.53).addScaledVector(y,.021),a.x+=w*r*(u?1.17:.47),s.copy(q),s.x+=w*.004,m.curve(c,i,a,s,U,r*(u?.39:.236)*(1-.48*F),w*.41,w*(u?2.43:-.96),$,u&&t?"mirage":o,w,16.4,1.31,u?0:3),u&&(a.y+=r*.76,s.y+=r*.65,m.curve(c,i,a,s,U,r*.173,w*.32,w*.87,$*.71,o,w,13.8,1.18,1))}}function wt(e,o,t,f,r,b){const h=o==="concussion",d=o==="blackout",u=h?Y:ve,F=!h&&b?.kind===(d?2:0)&&b.age<.218;if(!u||!F&&t<.18)return;for(let V=F?u.parent:u;V&&V!==se;V=V.parent)if(!V.visible)return;!h&&!d&&!F&&He(),h||ft(e,t,d,f,F?b.age:-1),ke(u,p);const $=u.userData.surface||u.geometry;$.boundingBox||$.computeBoundingBox();const w=$.boundingBox;w.getCenter(x),w.getSize(he);const v=Math.max(he.x,he.y)*(d?.325:.532),L=F?n(b.age,0,.114):0;x.z=d?0:w.max.z+.003;let pe=-.038;if(F&&we){const V=he.copy(we.position).applyMatrix4(le.copy(u.matrix).invert()).z-x.z;x.z+=V*L,pe=V*(1-L)+.011}p.copy(x).applyMatrix4(B),y.set(0,0,1).transformDirection(B),fe.value.set(y.x,y.y,y.z,e*9.7);const l=h?1-n(r,.008,.138):F?1-L:0,O=F?1-n(b.age,.041,.204):n(t,.24,.966);N.value=O*(.65+.057*T(7.6*e)+l*.289);const k=h?7:d?f?2:1:3,R=v*B.getMaxScaleOnAxis(),I=h&&u.userData.coils,g=h&&u.userData.compressor,K=g?g.outlet.position.z+g.outlet.parent.position.z-u.position.z-x.z:0;if(F)xt(b,o,f,v,R);else if(!d&&!h)gt(e,t,v,R);else if(h&&(g||b?.kind===1)&&r<.142){const V=u.parent.geometry?.boundingBox;if(V){const _e=g?K:V.min.z-u.position.z-x.z,G=n(r,0,.058),Se=O*(1-n(r,.061,.142));for(let Me=-1;Me<=1;Me+=2){const We=(Me<0?ee:0)-u.rotation.z;H(c,We-Me*.36,.079,_e+.045),H(i,We+Me*.083,.098+.112*G,_e-.056),H(a,We+Me*.47,.119+.174*G,_e-.201*G),H(s,We+Me*1.01,.094+.185*G,_e-.435*G),m.curve(c,i,a,s,y,R*.53*G,Me*.29,-Me*1.26,.91*Se,o,Me*2.14,11.7,1.37,2)}}}for(let V=0;V<k;V++){const _e=j/k,G=V*_e,Se=G+(h?.339:d?(f?1:-1)*(1.77*e+L*2.7):.15*T(3.19*e)-.43*L),Me=_e*(h?.513:d?.72:.41),We=h?6:d?32/k:11,it=I?.5+.5*Le(G-I.w):.5+.5*T(e*(d?7.8:6.17)-G),Ke=F?1-L:h?n(I?.x??t*7,V+.09,V+.86):n(t,.28+.13*V,.74+.1*V),Re=(.41+.53*it+.23*l)*(d?1:.17+.83*Ke+.47*l);for(let xe=0;xe<=We;xe++){const J=xe/We;H(Ce,Se+Me*J,v*(d?1-.14*J-.56*L:1-.35*L),(d?-.037:.014)*L),xe&&tt(ge,Ce,.00121+68e-5*J,(.24+.59*J)*(d?1:.29+.71*Re)),ge.copy(Ce)}if(De(Ce,.0039,Re),h){const xe=Math.max(.037,he.z)*(.82+l*.46);if(H(c,Se,v*.92,-xe),H(i,Se+.21,v*(1.04+.1*l),-.66*xe),H(a,Se+.42,v*1.19,-.15*xe),H(s,Se+.38,v,.008*Re),m.curve(c,i,a,s,y,R*.121,.76,-1.96,O*(.14+.52*Ke+.33*Re),o,G,-10.7,Re+.24),g&&r<.19&&V!==1&&V!==3&&V!==6){const J=.57+G-u.rotation.z,ce=n(r,.001,.053),Ve=1-n(r,.039,.126),Ye=V<3?.14:.09;H(c,J,.088,K+.019),H(i,J-.118,.107+.046*ce,K-.039),H(a,J+.055,.119+.101*ce,K-.163*ce),H(s,J+Ye,.119+.163*ce,K-(.23+.091*ce)*ce),m.curve(c,i,a,s,y,.0146*ce,.44,-.93,O*Ve*.75,o,G,-17.63,1.28,2)}else if(!g&&r<.19){const J=n(r,.004*V,.056+.004*V),ce=1-n(r,.073,.181);H(c,Se+.13,v*.91,.001),H(i,Se+.42,v*(1+.75*J),.053*J),H(a,Se+.31,v*(1+1.06*J),.071*J),H(s,Se-.22,v*(1+1.33*J),.044*J),m.curve(c,i,a,s,y,R*.243*J,.41,-1.71,O*ce,o,G,-15.1,1.28,2)}}else if(d){const xe=f?1:2;for(let J=0;J<xe;J++){const ce=Se+ee*J,Ve=f?1:-1,Ye=v*(1-.82*L);H(c,ce,Ye*1.134,-.029*L),H(i,ce+Ve*.69,Ye*1.26,.011-.061*L),H(a,ce+Ve*1.98,Ye*.83,.024-.087*L),H(s,ce+Ve*2.07,Ye*(f?.46:.19),.007-.087*L),m.curve(c,i,a,s,y,R*(f?.182:.235),-.72,2.28,O*.92,f?"mirage":o,G+J*ee,6.12,1.19)}}else{const xe=Se+Me*.5,J=.063*Ke+.009*it+.014*L,ce=v*(.74+.38*Ke+.37*l);for(let Ve=-1;Ve<=1;Ve+=2)H(c,xe+Ve*.52,ce*.81,pe),H(i,xe+Ve*.47,ce*1.19,F?pe*.5+.027:.014),H(a,xe+Ve*.24,ce*1.24,J),H(s,xe,ce*.89,J),m.curve(c,i,a,s,y,R*.157,.42*Ve,-.88*Ve,O*(.56+.39*Re),o,G,4.4,Re);H(Z,xe,ce*.74,J*.44),tt(Z,s,.0017,.37*Re,Re),De(s,.0044,Re)}}if(g&&r>=.008&&r<.179){ke(u.parent,q);const V=n(r,.008,.058),_e=1-n(r,.064,.179);for(let G=-1;G<=1;G+=2)c.set(G*.087,.097,.219).applyMatrix4(B),i.set(G*(.092+.024*V),.092,.233+.011*V).applyMatrix4(B),a.set(G*(.093+.077*V),.087-.024*V,.237+.039*V).applyMatrix4(B),s.set(G*(.109+.103*V),.084-.048*V,.238+.055*V).applyMatrix4(B),m.curve(c,i,a,s,U,.0094*V,.189*G,-1.16*G,O*_e*.89,"dash",G,-19.4,1.08,2)}te.value.set(p.x,p.y,p.z,(d?.49:.58)*N.value)}function yt(e,o,t,f,r,b,h){if(Fe=0,me.visible=!1,te.value.w=0,m.begin(t),$e&&lt(),!h||!ue.visible||o.stun||o.dead){Oe=-1;return}fe.value.w=t*8.62;const d=e.cast==="mirage"&&e.loading>0,u=RidgeCastContact.peek(se.parent);u&&u.eye!==se&&(u.eye=se);const F=!e.select&&u&&u.age<.218,$=e.select||(F?u.kind===0?"sticky":u.kind===2?"blackout":"":"");if(o.cloak>0)vt(t,o.cloak);else if(d||e.cast==="warp"||o.warpRecovery>0){const v=d?1-e.loading:RidgeWarpClock(e,o),L=n(v,.073,.217)*(1-n(v,d?.716:1.02,d?.889:1.27));L>=.009&&(E.value.setHex(d?10777855:9925119),A.value.setHex(d?5369855:5815295),dt(t,L,v,d)),d?pt(t,v,u):mt(v,e,o,u)}else if($==="blackout"||$==="sticky"||r>.54&&Y){const v=r>.54&&Y;E.value.setHex(v?5767152:$==="sticky"?16758614:13470207),A.value.setHex(v?5737215:$==="sticky"?16738114:7510783),wt(t,v?"concussion":$,v?r:f,!1,b,F?u:null)}else F&&u.kind===-2?ut(t,u):(o.dash>0||Oe>=0)&&ht(o,t);const w=.42+.58*(window.RidgeControls?.options?.flare??100)*.01;if(te.value.w*=w,m.seal(),!!Fe){N.value*=w,me.visible=!0,Be.setDrawRange(0,Fe);for(const v of[Ue,Ne])v.clearUpdateRanges?.(),v.addUpdateRange?.(0,Fe*3),v.needsUpdate=!0}}return{show:yt,mesh:me}};
;
(function(F){"use strict";const j=["auto","high","fast","native"],K=[{cap:118e4,base:.82,limit:1,msWorld:!1,msRig:!1,contacts:6,air:0,shadow:!1,slow:!0},{cap:182e4,base:.96,limit:1.16,msWorld:!1,msRig:!0,contacts:9,air:5,shadow:!0,slow:!0},{cap:272e4,base:1.12,limit:1.46,msWorld:!1,msRig:!0,contacts:12,air:4,shadow:!0,slow:!1},{cap:3686400,base:1.24,limit:1.74,msWorld:!0,msRig:!0,contacts:16,air:3,shadow:!0,slow:!1}],tt=[{cap:2073600,base:1,limit:1.26},{cap:237e4,base:1.065,limit:1.32},{cap:29e5,base:1.154,limit:1.51},K[3]],et={cap:2457600,base:1,limit:1.26,msWorld:!1,msRig:!1,contacts:0,air:0,shadow:!1,slow:!0};function V(s,t,e,n,b){const u=Math.min(n.limit,Math.max(n.base,e*n.base/Math.max(1,n.base)),Math.sqrt(n.cap/(s*t)),b/Math.max(s,t));return{ratio:u,width:Math.floor(s*u),height:Math.floor(t*u)}}function at(s){let t=s,e=0,n=0,b=0,u=0,g=0,r=0,i=-1,M=1/0,_=0,k=0,x=0,w=-1,E=0;function S(v=.84){_=v,k=0,e=0,n=0,b=0,u=0,g=0,r=0,i=-1,M=1/0}function P(v,W){if(!Number.isFinite(v)||v<=0||v>.25)return S(),t;if(k+=v,x=Math.max(0,x-v),(_-=v)>0||(M+=v,W>0&&W<=220&&(i=i<0?W:i+.21*(Math.min(i*2.4+4,W)-i),M=0),g+=Math.min(v,.092),e+=v,r++,u+=+(v>.024),e<.57||r<6))return t;const I=g*1e3/r,B=u/r,U=M<.83,Q=U?i>18.5||i>14.7&&I>22&&B>.21:I>22.4&&B>.215,p=U?i>32:I>37,C=U?i<10.1&&I<18.95:I<17.72&&B<.054;return n=Q?n+e*(p?2:1):Math.max(0,n-e*1.72),b=C?b+e:Math.max(0,b-e*3),t>0&&n>1.72?(k<5||t===w?E=Math.min(150,Math.max(22,E*2)):E=12,w=t,x=E,t--,S(.69)):t<3&&b>7.3&&(x<=0||w>t+1)&&(t++,S(1.1)),e=0,u=0,g=0,r=0,t}return{step:P,reset:S,get gpu(){return M<.83?i:-1}}}function st(s){const t=s.getExtension("EXT_disjoint_timer_query_webgl2");if(!t||!s.createQuery)return{begin(){},end(){},discard(){},take:()=>-1};let e=null,n=null,b=0,u=0;function g(){if(!e||!s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE))return-1;const k=s.getParameter(t.GPU_DISJOINT_EXT)?-1:s.getQueryParameter(e,s.QUERY_RESULT)*1e-6;return s.deleteQuery(e),e=null,k}function r(){e||n||--b>0||s.isContextLost()||(n=s.createQuery(),n&&s.beginQuery(t.TIME_ELAPSED_EXT,n))}function i(){n&&(s.endQuery(t.TIME_ELAPSED_EXT),e=n,n=null,b=[4,5,3,7,4,6,5][u++%7])}function M(){i(),e&&s.deleteQuery(e),e=null,b=8}return{begin:r,end:i,take:g,discard:M}}function nt(s,t){const e=s.getContext(),n=!!(s.capabilities.isWebGL2&&s.extensions.has("EXT_color_buffer_float")),b=Math.min(s.capabilities.maxTextureSize,e.getParameter(e.MAX_RENDERBUFFER_SIZE)),u=st(e),g="ridge07.quality";let r="auto",i,M={},_,k=!1,x=!1,w,E,S,P=-1,v=0;try{const p=localStorage.getItem(g);j.includes(p)&&(r=p)}catch{}n||(r="native",t.disabled=!0),t.value=r;function W(p){_=p,P=-1,v=0;const C=p<0?et:K[p],L=V(w,E,S,tt[p]||et,b),q=V(w,E,S,C,b);(!(s.domElement.width===L.width&&s.domElement.height===L.height)||M.cssWidth!==w||M.cssHeight!==E)&&s.setDrawingBufferSize(w,E,L.ratio),M={...C,...L,roomWidth:q.width,roomHeight:q.height,cssWidth:w,cssHeight:E,tier:_,mode:r,hdr:_>=0},u.discard()}function I(){const p=Math.max(1,innerWidth),C=Math.max(1,innerHeight),L=Math.max(.5,devicePixelRatio||1);p===w&&C===E&&L===S||(w=p,E=C,S=L,i?(i.reset(),W(_)):B())}function B(){const p=r==="native"?-1:r==="fast"?0:r==="high"||w*E*S*S<=236e4?3:2;i=at(p),i.reset(),W(p)}function U(p,C,L=!1){if(x&&(B(),x=!1),r!=="auto")return M;if(C!==k&&(k=C,i.reset(),u.discard()),C){const q=u.take(),G=P>=0?P:i.step(p,q);if(G!==_){const O=G<_,N=O&&(p>=.038||i.gpu>=28||q>=31),o=O?.136:.67;v+=Math.max(0,p),!L||N||!(v<o)?W(G):P=G}u.begin()}return M}function Q(){k&&(u.discard(),k=!1)}return t.addEventListener("change",()=>{if(!(!n||!j.includes(t.value))){r=t.value;try{localStorage.setItem(g,r)}catch{}t.blur(),x=!0}}),I(),{resize:I,begin:U,end:u.end,stop:Q,get params(){return M},debug:()=>({...M,gpuMs:i.gpu<0?null:Math.round(i.gpu*10)/10})}}function it(s,t,e,n,b,u,g){if(!F.requestIdleCallback||!t.compileAsync||!t.extensions.has("KHR_parallel_shader_compile"))return null;const r=new s.WebGLRenderTarget(1,1,{depthBuffer:!1,stencilBuffer:!1}),i=new s.Group,M=new WeakMap;let _=-1,k=[],x=[],w=0,E=0,S=!1,P=!1;function v(o){const f=(o?1:0)+(o&&g.params.shadow?2:0);if(!S&&u&&o&&!P){const l=u.preflight(e);k.push([l.canvas,l.ortho,null]);for(const c of l.linear)k.push([c,l.ortho,r]);P=!0}b.traverse(l=>{if(!l.material||!l.geometry)return;const c=l.material,h=f+(l.isSkinnedMesh?4:0)+(l.isInstancedMesh?8:0),R=M.get(c)||0;R&1<<h||(M.set(c,R|1<<h),x.push(l))})}function W(){if(!S||t.getContext().isContextLost?.())return;const o=!!(u&&g.params.hdr);if(v(o),!x.length)return;const f=t.getRenderTarget(),l=t.shadowMap.enabled,c=e.environment,h=n.layers.mask,R=e.background;try{t.setRenderTarget(o?r:null),t.shadowMap.enabled=!!(o&&g.params.shadow),n.layers.set(1),e.background=null,e.environment=e.userData.nearEnv||c,i.children=x.map(y=>Object.create(y,{children:{value:[]},visible:{value:!0}})),B(t.compileAsync(i,n,e))}catch(y){console.warn("Loadout preparation",y)}finally{x.length=k.length=0,i.children=[],n.layers.mask=h,t.shadowMap.enabled=l,e.environment=c,e.background=R,t.setRenderTarget(f),o&&r.dispose()}}function I(){if(!S){S=!0,w&&F.cancelIdleCallback?.(w);for(const o of x)M.delete(o.material);w=0,x.length=k.length=0,r.dispose()}}function B(o){o?.then&&(E++,o.catch(I).finally(()=>{E--}))}function U(o){if(w=0,S||document.hidden||o.timeRemaining()<2.7||t.getContext().isContextLost?.()||document.querySelector("dialog[open]"))return;const f=!!(u&&g.params.hdr),l=t.getRenderTarget(),c=t.shadowMap.enabled,h=e.background,R=e.environment,y=n.layers.mask;try{const m=(b.userData.loadoutRevision||0)*4+(f?1:0)+(g.params.shadow?2:0);if(_!==m&&(_=m,v(f)),k.length&&f){const[T,a,d]=k.shift();t.setRenderTarget(d),B(t.compileAsync(T,a))}else if(x.length){const T=x.splice(0,7);t.setRenderTarget(f?r:null),t.shadowMap.enabled=f&&g.params.shadow,n.layers.set(1),e.background=null,e.environment=e.userData.nearEnv||R,i.children=T,B(t.compileAsync(i,n,e))}}catch{I()}finally{i.children=[],n.layers.mask=y,e.background=h,e.environment=R,t.shadowMap.enabled=c,t.setRenderTarget(l)}}const Q=[];let p=0,C=!1;function L(o){const f=new s.Scene,l=new s.Group,c=new Set,h=[s.BackSide,s.FrontSide,s.DoubleSide];if(e.traverseVisible(m=>{m.isLight&&f.children.push(m)}),e.traverse(m=>{const T=m.material,a=m.customDepthMaterial;if(!m.isMesh||!m.castShadow||!T||Array.isArray(T)||T.displacementMap||m.isBatchedMesh||!a&&!m.isInstancedMesh&&!m.visible)return;const d=T.shadowSide??h[T.side];if(!a&&(T.map||T.alphaTest))return;const D=[d,!!m.isInstancedMesh,!!m.instanceColor,!!m.isSkinnedMesh,a?.id||0].join("/");if(c.has(D))return;c.add(D);const A=new s.MeshDepthMaterial({depthPacking:s.RGBADepthPacking,side:d,map:T.map||null});a&&(A.alphaTest=T.alphaTest,A.alphaMap=T.alphaMap||null,A.onBeforeCompile=a.onBeforeCompile,A.customProgramCacheKey=a.customProgramCacheKey),Q.push(A),l.children.push(Object.create(m,{material:{value:A},children:{value:[]}}))}),!l.children.length)return;const R=t.getRenderTarget(),y=n.layers.mask;try{t.setRenderTarget(r);for(const m of[0,1])n.layers.set(m),o.push(t.compileAsync(l,n,f))}finally{n.layers.mask=y,t.setRenderTarget(R)}}function q(){if(!(!Q.length||++p<(C?540:3))){for(const o of Q)o.dispose();Q.length=0}}function G(){if(!t.initTexture)return;const o=new Set,f=new Set;function l(c){c?.isTexture&&c.image&&c.version&&!c.isRenderTargetTexture&&o.add(c)}l(e.userData.farProbe),b.traverse(c=>{const h=c.material;if(!h||!c.visible||f.has(h))return;f.add(h);const R=t.properties?.get(h)?.uniforms||h.uniforms;if(R)for(const y in R)l(R[y]?.value);for(const y of["map","normalMap","roughnessMap","metalnessMap","alphaMap","emissiveMap","aoMap"])l(h[y])});for(const c of o)t.initTexture(c)}function O(o){const f=new s.Scene,l=new s.PerspectiveCamera;f.matrixWorldAutoUpdate=!1,f.fog=e.fog,l.layers.enableAll();for(const h of o)for(const R of h)R.userData?.warmShot&&f.children.push(Object.create(R,{frustumCulled:{value:!1},modelViewMatrix:{value:new s.Matrix4},normalMatrix:{value:new s.Matrix3},onBeforeRender:{value:()=>{}},onAfterRender:{value:()=>{}}}));if(!f.children.length)return;const c=t.getRenderTarget();try{t.setRenderTarget(r),t.render(f,l)}finally{t.setRenderTarget(c)}}async function N(o,f,l,c){const h=[],R=new Set,y=[[],[]];e.traverse(a=>{if(!a.material||!a.geometry)return;const d=a.userData?.preflight||a.material.isShaderMaterial&&(!a.frustumCulled||a.material.transparent),D=a.layers.isEnabled(1);if(!d&&!(D&&a.visible))return;const A=Object.create(a,{children:{value:[]},visible:{value:!0}});d&&a.layers.isEnabled(0)&&y[0].push(A),D&&y[1].push(A)});function m(a,d,D,A,Y=0,X=null,J=[d],Z=!0){if(!a.compileAsync||!a.extensions.has("KHR_parallel_shader_compile"))return;const $=a.getRenderTarget(),ot=d.environment,rt=a.shadowMap.enabled,lt=D.layers.mask,z=new s.Group;try{a.setRenderTarget(X),a.shadowMap.enabled=Z,D.layers.set(Y),d.environment=A;for(const ct of J)ct.traverseVisible(H=>{!H.material||!H.geometry||!H.layers.test(D.layers)||H.material.visible===!1||z.children.push(Object.create(H,{children:{value:[]}}))});z.children.length&&(R.add(a),h.push(a.compileAsync(z,D,d)))}finally{z.children.length=0,D.layers.mask=lt,d.environment=ot,a.shadowMap.enabled=rt,a.setRenderTarget($)}}try{const a=g.params,d=!!(a.hdr&&u),D=f?.moving(a);f?.cast&&(y[0].push(...f.cast()),C=!0);const A=c?.();if(Array.isArray(A)?y[0].push(...A.filter(Boolean)):A&&y[0].push(A),d&&a.shadow&&L(h),m(t,e,n,e.environment,0,d?r:null,[e,...y[0]]),D?m(t,e,n,e.environment,0,null,D):d&&m(t,e,n,e.environment),o.compile(m),m(t,e,n,e.userData.nearEnv||e.environment,1,d?r:null,y[1],!!(d&&a.shadow)),d){const Y=t.getRenderTarget();try{const{ortho:X,canvas:J,linear:Z}=u.preflight(e);t.setRenderTarget(null),h.push(t.compileAsync(J,X)),t.setRenderTarget(r);for(const $ of Z)h.push(t.compileAsync($,X));P=!0}finally{t.setRenderTarget(Y)}}G()}catch(a){console.warn("Scene preparation",a)}let T=0;l?.(3,0,h.length),await Promise.allSettled(h.map(a=>a.then(()=>l?.(3,++T,h.length))));for(const a of R)if(!a.getContext().isContextLost())for(const d of a.info?.programs||[])try{d.isReady?.()&&(d.getUniforms?.(),d.getAttributes?.())}catch{break}if(!t.getContext().isContextLost()){try{O(y)}catch(a){console.warn("Shot preparation",a)}u?.prime?.(e,g.params)}}return{close:I,prepare:N,presented:q,kit:W,menu(){if(S||w||E>=2||document.hidden)return;const o=!!(u&&g.params.hdr);((b.userData.loadoutRevision||0)*4+(o?1:0)+(g.params.shadow?2:0)!==_||x.length||k.length&&o)&&(w=F.requestIdleCallback(U))}}}F.RidgeFrame51={pace:at,pixels:V,levels:K,presentation:tt,timer:st,bind:nt,preflight:it}})(typeof window>"u"?module.exports:window);
;
window.NexusFinish=(o,r,i,b,Q,re=!0)=>{if(!r.capabilities.isWebGL2||!r.extensions.has("EXT_color_buffer_float"))return null;const P=r.getContext(),ie=e=>Array.from(P.getInternalformatParameter(P.RENDERBUFFER,e,P.SAMPLES)||[]),Se=ie(P.RGBA16F),ke=ie(P.DEPTH_COMPONENT24),$=Math.max(0,...Se.filter(e=>e<=4&&ke.includes(e)));function z(e){const l=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:e,stencilBuffer:!1,depthTexture:e?new o.DepthTexture(1,1,o.UnsignedIntType):null,samples:0});return l.texture.generateMipmaps=!1,l}const f=z(!0),y=z(!0),T=z(!1),Z=z(!1),D=z(!1),G=[z(!1),z(!1)],N=window.A17Air?z(!1):null,O=new o.Matrix4,se=new o.Matrix4,le=new o.Matrix4,Re=[[0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.0556],[.125,.2778],[-.125,-.2778],[.375,.0556],[0,.3889]];let I=0,w=-1/0;const C=new o.OrthographicCamera(-1,1,1,-1,0,1),Ce=new o.PlaneGeometry(2,2),t=e=>({value:e}),a={glowPoint67:t(Array.from({length:3},()=>new o.Vector4)),glowColour67:t(Array.from({length:3},()=>new o.Vector4)),glowCount67:t(0),roomStep:t(new o.Vector2),rasterDelta:t(new o.Vector2),contactTaps:t(12),rawVolume38:t(N?.texture||null),hazeMap38:t(null),glass39:t(null),spot39:t(new o.Vector4),look39:t(new o.Vector4),room38:t(0),time38:t(0),airMap:t(D.texture),sunDepth:t(null),worldToSun:t(Q.shadow.matrix),airPixel:t(new o.Vector2),volume:t(0),currentRoom:t(f.texture),history:t(null),reproject:t(le),retention:t(0),frame:t(f.texture),zMap:t(f.depthTexture),hands:t(y.texture),nearZ:t(y.depthTexture),light:t(T.texture),veil:t(Z.texture),texel:t(new o.Vector2),planes:t(new o.Vector2(i.near,i.far)),shear68:t(new o.Vector4),crown27:t(new o.Vector3),drift27:t(new o.Vector3),plume27:t(new o.Vector2),priorPose:t(new o.Matrix4),exposure:t(0),aim:t(0),exit67:t(0),cloak:t(0),lament:t(0),stageTime:t(0),aperture67:t(new o.Vector3),feature67:t(new o.Vector2),shadows67:t(new o.Vector3),highs67:t(new o.Vector3),transformEye:t(i.matrixWorld),aspect:t(1),scale:t(1),indoor:t(0),focus:t(0),strain:t(0)};function M(e){const l=new o.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform vec2 texel;"+e}),u=new o.Mesh(Ce,l);return u.frustumCulled=!1,u}const ne=M(`
    uniform sampler2D currentRoom,zMap,history;
    uniform mat4 reproject;
    uniform vec2 planes;
    uniform float retention;
    uniform vec3 aperture67;
    uniform vec2 roomStep,rasterDelta;
    // Work in a reversible luminance-compressed YCoCg space. Independent
    // clamps on R, G and B can turn a moving amber sign pink or green.
    vec3 bounded(vec3 rgb){
      vec3 c=max(rgb,vec3(0.));
      float y=dot(c,vec3(.25,.5,.25));
      return vec3(y,(c.r-c.b)*.5,c.g-y)/(1.+y);
    }
    vec3 expandRange(vec3 c){
      return max(vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z),vec3(0.))/max(.002,1.-c.x);
    }
    vec3 clipHistory(vec3 x,vec3 lo,vec3 hi){
      vec3 ext=max((hi-lo)*.5,vec3(.0025));
      vec3 centre=(hi+lo)*.5;
      vec3 d=x-centre;
      vec3 unit=abs(d)/ext;
      return centre+d/max(1.,max(max(unit.x,unit.y),unit.z));
    }
    void main(){
      bool reconstruct=roomStep.x>1.001*texel.x;
      vec2 where=v;
      float authority=1.;
      if(reconstruct){
        // Give a high confidence to samples close to this output pixel.
        // At a history rejection, fall back to a current bilinear sample
        // to avoid a block edge on newly uncovered geometry.
        vec2 raster=v-rasterDelta;
        vec2 centre=(floor(raster/roomStep)+.5)*roomStep;
        vec2 delta=(raster-centre)/roomStep;
        authority=exp2(-2.6*dot(delta,delta));
        where=mix(raster,centre,authority*.64);
      }
      float z=texture2D(zMap,where).r;
      float depth=planes.x*planes.y/(planes.y-(planes.y-planes.x)*z);
      vec3 base=texture2D(currentRoom,where).rgb;
      // Resolved history is in the unshifted raster. A static wall must
      // have zero velocity throughout the entire sub-pixel sequence.
      vec4 clip=reproject*vec4(2.*v-1.,2.*z-1.,1.);
      vec2 at=.5+.5*clip.xy/max(1e-6,clip.w);
      if(retention<=0.||clip.w<=0.||min(min(at.x,at.y),min(1.-at.x,1.-at.y))<=0.){
        gl_FragColor=vec4(base,depth);return;
      }
      vec4 old=texture2D(history,at);
      float dz=abs(old.a-depth*clip.w);
      float valid=1.-smoothstep(.004,.045,dz/max(.27,depth));
      vec3 c=bounded(base);
      vec3 a=bounded(texture2D(currentRoom,where+vec2(roomStep.x,0.)).rgb);
      vec3 b=bounded(texture2D(currentRoom,where-vec2(roomStep.x,0.)).rgb);
      vec3 d=bounded(texture2D(currentRoom,where+vec2(0.,roomStep.y)).rgb);
      vec3 e=bounded(texture2D(currentRoom,where-vec2(0.,roomStep.y)).rgb);
      vec3 avg=(a+b+d+e+c*2.)/6.;
      vec3 dev=sqrt(abs((a*a+b*b+d*d+e*e+c*c*2.)/6.-avg*avg));
      vec3 hi=max(c,max(max(a,b),max(d,e)));
      vec3 lo=min(c,min(min(a,b),min(d,e)));
      vec3 spread=1.64*dev+.002;
      vec3 retained=bounded(old.rgb);
      float speed=length((v-at)/texel);
      vec3 historyC=clipHistory(retained,max(min(c,avg-spread),lo)-.002,min(max(c,avg+spread),hi)+.002);
      float reactive=smoothstep(.057,.31,length(retained-c)-dev.x*.56);
      float credit=retention*valid*(1.-.81*reactive)/(1.+min(6.,speed*.026));
      if(reconstruct){
        c=mix(bounded(texture2D(currentRoom,v-rasterDelta).rgb),c,min(1.,credit*1.6));
        credit=credit/(credit+(1.-credit)*authority);
      }
      // A bright moving note or a weak point can cross a nearly
      // stationary depth plane. Reject its old colour earlier in the
      // area covered by the optic. Leave static details on the full
      // temporal sequence, including the finest wires and lettering.
      vec2 q67=(v-.5)*aperture67.xy;
      float through67=aperture67.z*(1.-smoothstep(.16,1.82,dot(q67,q67)));
      float shift67=length(retained-c)-.43*dev.x;
      float transient67=smoothstep(.039,.182,shift67);
      credit*=1.-through67*transient67*.71;
      vec3 center=mix(c,historyC,credit);
      // A restrained luminance-only restore keeps lettering readable.
      float detail=clamp(center.x-avg.x,-.115,.115)*(reconstruct?2.:1.);
      center.x=clamp(center.x+detail*.166,lo.x,hi.x);
      gl_FragColor=vec4(expandRange(center),depth);
    }
  `),ce=M(`
    uniform sampler2D frame,hands;
    uniform float exit67;
    vec3 bright(vec2 xy){
      vec4 metal28=texture2D(hands,xy)*(1.-exit67);
      vec3 room28=texture2D(frame,xy).rgb;
      float clear28=1.-smoothstep(.07,.93,metal28.a);
      // Do not let an overhead strip or muzzle bloom through an opaque
      // receiver. Retain a much smaller lobe from the actual polished edge.
      float hot28=dot(metal28.rgb,vec3(.213,.715,.072));
      vec3 c=room28*clear28+metal28.rgb*(.24+.39*smoothstep(1.8,4.,hot28));
      float peak=max(c.r,max(c.g,c.b));
      return min(c,vec3(4.))*smoothstep(.63,1.74,peak);
    }
    void main(){
      vec2 d=texel*1.16;
      vec3 c=bright(v)*2.+bright(v+d)+bright(v-d)+bright(v+vec2(d.x,-d.y))+bright(v+vec2(-d.x,d.y));
      gl_FragColor=vec4(c/6.,1.);
    }`),ue=M(`
    uniform sampler2D light;
    void main(){
      vec3 sum=vec3(0.);
      for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
        vec2 k=vec2(float(i),float(j));
        sum+=texture2D(light,v+k*texel*7.).rgb*exp(-dot(k,k)*.29);
      }
      gl_FragColor=vec4(sum*.104,1.);
    }`),ve=M(`
    #include <packing>
    uniform sampler2D zMap,sunDepth;
    uniform vec2 planes;
    uniform mat4 transformEye,worldToSun;
    uniform float scale,aspect;
    void main(){
      float z=texture2D(zMap,v).r;
      float d=planes.x*planes.y/(planes.y-(planes.y-planes.x)*z);
      vec3 eye=transformEye[3].xyz;
      vec3 ray=mat3(transformEye)*vec3((v*2.-1.)*vec2(aspect,1.)*scale,-1.)*d;
      float dist=min(length(ray),36.);
      vec3 dir=normalize(ray);
      // Intersect the view segment with the actual envelope of the atrium.
      vec3 inv=1./(dir+vec3(.0000001));
      vec3 a=(vec3(-21.91,.09,-14.35)-eye)*inv;
      vec3 b=(vec3(21.91,13.05,14.35)-eye)*inv;
      vec3 lo=min(a,b),hi=max(a,b);
      float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
      float leave=min(dist,min(hi.x,min(hi.y,hi.z)));
      float len=max(0.,leave-enter);
      gl_FragColor=vec4(0.,0.,0.,d);
      if(len<.14)return;
      vec3 stepW=dir*(len/20.);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec3 w=eye+dir*enter+stepW*noise;
      vec3 sh=(worldToSun*vec4(w,1.)).xyz;
      vec3 stepS=mat3(worldToSun)*stepW;
      float lit=0.;
      for(int i=0;i<20;i++){
        vec2 roof=w.xz-vec2(.561,.488)*(13.-w.y);
        vec2 edge=1.-smoothstep(vec2(12.2,7.93),vec2(14.08,9.1),abs(roof));
        float bar=smoothstep(.095,.401,abs(sin(roof.x*1.963495)));
        float slot=smoothstep(-.45,.68,sin(.87*roof.x+.15*roof.y));
        float depth=unpackRGBAToDepth(textureLod(sunDepth,sh.xy,0.));
        float visible=1.-smoothstep(.00012,.00185,sh.z-depth);
        float density=.56+.44*smoothstep(1.1,6.6,w.y);
        lit+=visible*density*edge.x*edge.y*bar*(.093+.907*slot);
        sh+=stepS;w+=stepW;
      }
      float cosSun=dot(dir,normalize(vec3(-.561,1.,-.488)));
      float phase=.73+.64*pow(max(cosSun,0.),4.);
      gl_FragColor.rgb=vec3(1.,.855,.662)*min(.137,lit*len*.000753*phase);
    }`),ee=window.NorthDeck41?M(`
    #include <packing>
    uniform sampler2D zMap,sunDepth;
    uniform vec2 planes;
    uniform mat4 transformEye,worldToSun;
    uniform float scale,aspect;
    void main(){
      float z=texture2D(zMap,v).r;
      float d=planes.x*planes.y/(planes.y-(planes.y-planes.x)*z);
      vec3 eye=transformEye[3].xyz;
      vec3 ray=mat3(transformEye)*vec3((v*2.-1.)*vec2(aspect,1.)*scale,-1.)*d;
      float dist=min(length(ray),52.);
      vec3 dir=normalize(ray);
      gl_FragColor=vec4(0.,0.,0.,d);
      if(dist<.26)return;
      vec3 stride=dir*(dist/28.);
      float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec3 w=eye+stride*offset;
      vec3 sh=(worldToSun*vec4(w,1.)).xyz;
      vec3 stepS=mat3(worldToSun)*stride;
      float visible=0.;
      for(int j=0;j<28;j++){
        float depth=unpackRGBAToDepth(textureLod(sunDepth,sh.xy,0.));
        float lit=1.-smoothstep(.00006,.00099,sh.z-depth);
        float height=smoothstep(.09,4.13,w.y)*(1.-smoothstep(9.2,11.38,w.y));
        float density=.237+.763*height;
        float falloff=1./(1.+float(j)*dist*.001917);
        visible+=lit*density*falloff;
        sh+=stepS;w+=stride;
      }
      float angle=dot(dir,normalize(vec3(-.5306,1.,.34694)));
      float phase=.556+1.474*pow(max(0.,angle),3.);
      gl_FragColor.rgb=vec3(.884,.926,1.)*min(.122,visible*dist*.000731*phase);
    }`):null,H=window.A17Air?M(A17Air.air):null,fe=window.A17Air?M(A17Air.diffuse):null,pe=M(`
    uniform sampler2D frame,zMap,hands,nearZ,light,veil,airMap;
uniform vec4 shear68;
    uniform float volume;
    uniform vec2 airPixel;
    vec3 filterAir(float d){
      vec2 xy=v/airPixel-.5,origin=floor(xy)+.5,blend=fract(xy);
      vec3 sum=vec3(0.);float total=.01;
      for(int j=0;j<4;j++){
        vec2 corner=vec2(float(j%2),float(j/2));
        vec4 q=textureLod(airMap,(origin+corner)*airPixel,0.);
        vec2 a=mix(1.-blend,blend,corner);
        float w=a.x*a.y/(1.+abs(q.a-d)*3.8/max(.55,.24*d));
        sum+=q.rgb*w;total+=w;
      }
      return sum/total;
    }
    uniform vec2 planes;
    uniform mat4 transformEye,priorPose;
    uniform float exposure;
    uniform float aspect,scale;
    float linearZ(float z){return planes.x*planes.y/(planes.y-(planes.y-planes.x)*z);}
    uniform vec4 glowPoint67[3],glowColour67[3];
    uniform int glowCount67;
    // Reuse the resolved depth and the two independent normal fields.
    // The afterlight is evaluated after temporal reconstruction so a
    // fast falloff leaves no history in the glass or moving scenery.
    float block67(vec3 q){
      if(q.z>-.044)return 1.;
      vec2 at=.5-.5*q.xy/(vec2(aspect,1.)*scale*q.z);
      if(any(lessThan(at,vec2(.002)))||any(greaterThan(at,vec2(.998))))return 1.;
      // This path is below a per-pixel distance test in the light loop.
      // The depth texture has only its base level. Specify it explicitly
      // so adjacent fragments can exit without undefined derivatives.
      float gap=-q.z-linearZ(textureLod(zMap,at,0.).r);
      return 1.-.82*smoothstep(.095,.37,gap);
    }
    vec3 return67(vec3 src,vec3 p,vec3 n,float metal){
      vec3 spill=vec3(0.);
      vec3 eye=-p*inversesqrt(max(.00001,dot(p,p)));
      for(int i=0;i<3;i++){
        if(i>=glowCount67)break;
        vec4 emitter=glowPoint67[i];
        vec3 r=emitter.xyz-p;
        float rr=dot(r,r),unit=rr*emitter.w;
        if(unit>=1.)continue;
        vec3 dir=r*inversesqrt(max(.001,rr));
        float diffuse=max(0.,dot(n,dir));
        float field=(1.-unit)*(1.-unit)/(1.+.463*rr);
        float shadow=block67(p+r*.364)*block67(p+r*.757);
        vec3 halfRay=dir+eye;
        float polished=max(0.,dot(n,halfRay)*inversesqrt(max(.001,dot(halfRay,halfRay))));
        float edge=pow(min(1.,polished),mix(13.,34.,metal));
        vec4 glow=glowColour67[i];
        spill+=glow.rgb*(glow.a*field*shadow)*(
          (.061+.69*diffuse)*(.094+min(src,vec3(.61)))+
          edge*(.085+.213*metal)*smoothstep(0.,.24,diffuse));
      }
      return src+min(spill,vec3(.91,.82,.94))*mix(1.,.69,metal);
    }
    // Reproject only solid viewmodel fragments. Reject samples across silhouettes.
    vec4 shutter(vec4 c,vec3 eye){
      if(c.a<.97||exposure<=0.||eye.z < -1.8)return c;
      vec4 old=priorPose*vec4(eye,1.);
      if(old.w<.015)return c;
      vec2 px=(old.xy/old.w*.5+.5-v)*exposure/texel;
      float travel=length(px);
      if(travel<1.15)return c;
      // Preserve fine stamped edges. Reject discontinuities on entry, a
      // camera cut, or a resumed tab instead of streaking the whole gun.
      float limit35=clamp(.0041/texel.y,2.6,6.);
      if(travel*texel.y>.127)return c;
      vec2 stepUV=px*texel*min(1.,limit35/travel)*.25;
      vec3 acc=c.rgb*2.;float sum=2.;
      for(int j=-2;j<=2;j++){
        if(j==0)continue;
        vec2 at=v+stepUV*float(j);
        vec4 sampleColor=textureLod(hands,at,0.);
        float weight=smoothstep(.8,1.,sampleColor.a)*(1.-smoothstep(.009,.032,abs(linearZ(textureLod(nearZ,at,0.).x)+eye.z)));
        acc+=sampleColor.rgb*weight;sum+=weight;
      }
      return vec4(mix(c.rgb,acc/sum,smoothstep(1.15,3.,travel)*.74),c.a);
    }
    uniform float indoor,focus,strain,aim,exit67,cloak,lament,stageTime;
    uniform vec3 aperture67;
    uniform vec3 crown27,drift27;
    uniform vec2 plume27;
    // Circle of confusion in output pixels. The full frame is kept
    // sharp in player control and the narrowest performance tier.
    uniform vec2 feature67;
    uniform vec3 shadows67,highs67;
    float defocus67(float z){
      float relative=1.-feature67.x/max(.02,z);
      return clamp(relative,-1.17,1.);
    }
    vec3 portrait67(vec3 centre,float z){
      float spread=defocus67(z);
      float radius=min(5.68,.00443/texel.y)*feature67.y*smoothstep(.134,.91,abs(spread));
      if(radius<.46)return centre;
      // Gather in a near-circular 12-blade stop. Keep silhouettes and
      // the moving hand in focus when a light passes behind them.
      vec2 axis=vec2(1.,0.);
      vec3 pool=centre;
      float weight=1.;
      for(int i=0;i<12;i++){
        axis=mat2(-.737369,.67549,-.67549,-.737369)*axis;
        float r=sqrt((float(i)+.71)/12.);
        vec2 q=v+axis*texel*(radius*r);
        float here=linearZ(textureLod(zMap,q,0.).x);
        float blur=defocus67(here);
        // Suppress a different depth layer as well as another
        // object's sharp image. Near and far bokeh do not mix.
        float contribution=(1.-smoothstep(.17,.52,abs(blur-spread)))*
          smoothstep(.056,.228,abs(blur));
        vec3 other=textureLod(frame,q,0.).rgb;
        float bright=dot(other,vec3(.213,.715,.072));
        contribution*=1.+.43*smoothstep(.62,2.77,bright);
        pool+=other*contribution;weight+=contribution;
      }
      return mix(centre,pool/weight,.94*smoothstep(.46,1.77,radius));
    }
    // Use only the scene-linear room pass for the colour separation.
    // Weapons, optics, emissive warning colours and on-screen UI keep
    // their authored palette in every venue.
    vec3 houseLights67(vec3 c,float depth){
      float l=dot(c,vec3(.213,.715,.072));
      float chroma=max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b);
      float mask=(1.-.79*smoothstep(.28,.94,chroma/max(l,.05)))*
        (1.-smoothstep(.96,2.6,l))*(.42+.58*smoothstep(1.5,13.,depth));
      vec3 lift=shadows67*(1.-smoothstep(.037,.24,l));
      vec3 gain=highs67*smoothstep(.06,.56,l);
      vec3 tone=c*(vec3(1.)+gain+lift)+lift*min(.019,max(0.,l)*.71);
      float change=dot(tone-c,vec3(.213,.715,.072));
      return max(vec3(0.),mix(c,tone-change*.87,mask));
    }

    // Refraction is evaluated on background fragments only. Protect the
    // centre, so a hot weapon cannot change the position of the target.
    vec3 refractAir27(vec3 src,float depth){
      vec2 ratio=vec2(aspect,1.);
      vec2 axis=(drift27.xy-crown27.xy)*ratio;
      vec2 pixel=(v-crown27.xy)*ratio;
      float t=clamp(dot(pixel,axis)/max(.00001,dot(axis,axis)),0.,1.);
      vec2 rel=pixel-axis*t;
      float r2=dot(rel,rel);
      float z=mix(crown27.z,drift27.z,t);
      if(r2>.009||depth<z)return src;
      float safe=smoothstep(.017,.046,length((v-.5)*ratio));
      float fade=1.-smoothstep(.00005,.00171+.0062*t,r2);
      float time=plume27.y;
      float y=t*9.-time*2.6;
      float x=rel.x*153.+sin(t*14.-time*2.);
      vec2 motion=vec2(sin(1.94*y+x*.7+sin(y+x)),cos(.74*x-y+cos(y*2.)));
      motion+=.4*vec2(sin(3.*x+4.1*y),sin(5.1*y-1.3*x));
      vec2 amount=texel*min(1.38,.00116/texel.y)*plume27.x*fade*safe;
      vec2 sampleAt=clamp(v+motion*amount,.001,.999);
      float delta=abs(linearZ(texture2D(zMap,sampleAt).x)-depth);
      return mix(src,texture2D(frame,sampleAt).rgb,1.-smoothstep(.18,1.65,delta));
    }
    vec3 world(vec2 st,float d){return vec3((st*2.-1.)*vec2(aspect,1.)*scale,-1.)*d;}
    uniform int contactTaps;
    uniform vec2 roomStep,rasterDelta;
    vec3 at51(sampler2D depth,vec2 uv){
      return world(uv,linearZ(textureLod(depth,uv,0.).r));
    }
    vec3 normal51(sampler2D depth,vec3 p,vec2 pixel){
      // A derivative quad can straddle the far wall and a 16 mm sight rim.
      // Pick the more continuous side on each axis instead of allowing the
      // far surface to turn the normal, an especially visible error in ADS.
      vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
      vec3 l=p-at51(depth,v-x),r=at51(depth,v+x)-p;
      vec3 b=p-at51(depth,v-y),t=at51(depth,v+y)-p;
      vec3 n=cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t);
      float mag=dot(n,n);
      return mag>1.e-22?n*inversesqrt(mag):vec3(0.,0.,1.);
    }
    float ambient(sampler2D depths,vec3 p,vec3 n,vec2 axis,float size,vec2 pixel){
      if(-p.z>size*129.)return 1.;
      float sum=0.;
      mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
      float radius=clamp(size/(-2.*scale*p.z*pixel.y),3.,52.);
      for(int i=0;i<16;i++){
        if(i>=contactTaps)break;
        float f=(float(i)+.52)/float(contactTaps);
        axis=spin*axis;
        // Use the depth sample's actual pixel centre. Nearest depth and
        // continuous xy would invent ridges on shallow planar surfaces.
        vec2 uv=v+round(axis*(1.4+f*f*radius))*pixel;
        vec3 delta=at51(depths,uv)-p;
        float r=length(delta);
        float w=max(0.,1.-r*.63/size);
        sum+=max(0.,dot(n,delta)/max(r,.0002)-.105)*w;
      }
      float fade=1.-smoothstep(size*70.,size*129.,-p.z);
      return 1.-clamp(sum*3.08/float(contactTaps),0.,.57)*fade;
    }
    // A small directional edge filter for near, opaque hardware. Match
    // alpha before blending so the sight window and the reticle stay clear.
    float edgeLuma51(vec4 c){
      float l=dot(c.rgb,vec3(.25,.5,.25));
      return l/(1.+l);
    }
    vec4 edge51(vec4 c){
      if(c.a<.992||abs(v.x-.5)+abs(v.y-.5)<.024)return c;
      vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
      vec4 l=texture2D(hands,v-x),r=texture2D(hands,v+x);
      vec4 b=texture2D(hands,v-y),t=texture2D(hands,v+y);
      if(min(min(l.a,r.a),min(t.a,b.a))<.995)return c;
      vec2 g=vec2(edgeLuma51(r)-edgeLuma51(l),edgeLuma51(t)-edgeLuma51(b));
      float mag=dot(g,g);
      if(mag<.0016)return c;
      vec2 stepUV=vec2(g.y,-g.x)*texel*(.765*inversesqrt(mag));
      vec4 low=texture2D(hands,v-stepUV),high=texture2D(hands,v+stepUV);
      float along=abs(edgeLuma51(low)+edgeLuma51(high)-2.*edgeLuma51(c));
      float weight=smoothstep(.043,.174,sqrt(mag))*(1.-smoothstep(.158,.435,along));
      return vec4(mix(c.rgb,.5*(low.rgb+high.rgb),.56*weight),c.a);
    }
    // Integrate sunlit dust up to the visible surface, clipped to the atrium and roof.
    float scatter(vec3 p,float jitter){
      vec3 eye=transformEye[3].xyz;
      vec3 ray=mat3(transformEye)*p;
      float lengthRay=min(length(ray),32.);
      if(volume<-.5||abs(eye.x)>21.||lengthRay<.6)return 0.;
      vec3 stride=normalize(ray)*lengthRay/12.;
      vec3 w=eye+jitter*stride;
      float total=0.;
      for(int i=0;i<12;i++){
        vec2 hit=w.xz-vec2(.561,.488)*(13.-w.y);
        vec2 edge=1.-smoothstep(vec2(11.,7.),vec2(14.,9.),abs(hit));
        float beam=smoothstep(.09,.48,abs(sin(hit.x*1.963495)));
        float bay=smoothstep(-.42,.66,sin(.87*hit.x+.15*hit.y));
        total+=beam*bay*edge.x*edge.y*smoothstep(2.9,6.,w.y)*step(w.y,13.);
        w+=stride;
      }
      return total*lengthRay*.00092;
    }
    void main(){
      vec4 fg=texture2D(hands,v);
      vec3 src=texture2D(frame,v).rgb;
      vec3 p=world(v,linearZ(texture2D(zMap,v).x));
  // Distort the image behind a live gravity well. Never pull the
  // hands, a foreground wall or the HUD into the camera-space ring.
  if(shear68.w>.012&&fg.a<.995&&-p.z>shear68.z-.25){
    vec2 offset=v-shear68.xy;
    vec2 metric=vec2(aspect,1.);
    float r=length(offset*metric)*(2.*scale*shear68.z/shear68.w);
    if(r>1.22&&r<5.25){
      float weight=smoothstep(1.22,1.74,r)*(1.-smoothstep(2.1,5.25,r));
      vec2 tangent=vec2(-offset.y,offset.x*aspect)/vec2(aspect,1.);
      vec2 uv=v-(offset*.32+tangent*.084)*weight/(r*r);
      float front=smoothstep(-.28,.13,linearZ(texture2D(zMap,uv).x)-shear68.z);
      src=mix(src,texture2D(frame,uv).rgb,front*(1.-.55*aim));
    }
  }
      if(plume27.x>.005&&fg.a<.995)src=refractAir27(src,-p.z);
      if(feature67.y>.001)src=portrait67(src,-p.z);
      // Focus only during voluntary inspection. Ordinary aiming remains sharp.
      if(focus>.002&&fg.a<.999){
        float rad=clamp(-p.z*.47,.55,4.)*focus;
        vec2 stepUV=vec2(1.,0.);
        vec3 b=src;
        for(int j=0;j<12;j++){
          stepUV=mat2(-.73737,.67549,-.67549,-.73737)*stepUV;
          b+=textureLod(frame,v+texel*stepUV*rad*sqrt((float(j)+.6)/12.),0.).rgb;
        }
        src=mix(src,b/13.,focus*.89);
      }
      vec3 h=world(v,linearZ(texture2D(nearZ,v).x));
      vec3 n=vec3(0.,0.,1.),hn=n;
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      float a=6.283185*noise;
      vec2 axis=vec2(cos(a),sin(a));
      vec3 color=vec3(0.);
      if(fg.a<.999||exit67>0.){
        if(p.z> -46.44)n=normal51(zMap,p,roomStep);
        float ao=ambient(zMap,p,n,axis,.36,roomStep);
        vec3 shafts=volume>.5?filterAir(-p.z):vec3(1.,.835,.596)*scatter(p,noise);
        if(glowCount67>0&&p.z> -46.44)src=return67(src,p,n,0.);
        color=src*ao+shafts*(1.-.235*aim);
        float mist=1.-exp(-.0075*max(0.,-p.z-4.));
        color=mix(color,vec3(.178,.227,.285),mist*(.196-.035*aim));
        if(shadows67.z>0.)color=houseLights67(color,-p.z);
      }
      if(fg.a>.001){
        if(h.z> -2.71)hn=normal51(nearZ,h,texel);
        fg=shutter(edge51(fg),h);
        // Focus at the sight plane. Only defocus solid material nearer than the lens.
        if(fg.a>.997 && aim>.03 && h.z>-.31){
          float rad=(1.-smoothstep(.135,.31,-h.z))*aim*min(3.4,.003/texel.y);
          vec2 offset=vec2(rad,0.);
          vec3 sum=fg.rgb;float count=1.;
          for(int i=0;i<10;i++){
            offset=mat2(-.73737,.67549,-.67549,-.73737)*offset;
            vec4 tap=textureLod(hands,v+offset*texel*sqrt((float(i)+.5)*.1),0.);
            sum+=tap.rgb;count+=tap.a;
          }
          fg.rgb=sum/count;
        }
        float ao=ambient(nearZ,h,hn,axis,.021,texel);
        if(glowCount67>0&&fg.a>.995&&h.z> -2.71){
          vec2 eye67=(v-.5)*aperture67.xy;
          if(aperture67.z<.16||dot(eye67,eye67)>1.33)fg.rgb=return67(fg.rgb,h,hn,1.);
        }
        fg*=1.-exit67;
        color=color*(1.-fg.a)+fg.rgb*(.98*ao+.036);
        if(cloak>.0001){
          float t=1.5-cloak;
          float amount=smoothstep(.0,.205,t)*(1.-smoothstep(1.31,1.5,t));
          float edge=1.-abs(dot(hn,normalize(h)));
          float ripple=sin(33.*h.y+20.*h.z-t*9.)+.35*sin(h.x*54.+t*11.);
          vec2 offset=(hn.xy*4.5+vec2(ripple,-ripple*.37))*texel;
          vec3 refraction=texture2D(frame,clamp(v+offset,.002,.998)).rgb;
          float sweep=exp(-abs(-h.z-t*3.6)*45.)+exp(-abs(-h.z-4.5*cloak)*45.);
          vec3 rim=vec3(.186,.623,.88)*(.37*edge*edge+.7*sweep);
          float wave=sin((h.z+.3*h.x)*103.-12.*t)*sin(h.y*66.+t*6.);
          vec3 glass=refraction*vec3(.76,.93,1.)+rim+fg.rgb*.19;
          glass+=vec3(.025,.081,.16)*smoothstep(.14,.96,wave)*(.37+edge);
          color=mix(color,glass,.89*amount*fg.a);
        }
      }
      if(cloak>.0001){
        float age=1.5-cloak;
        vec2 fromCenter=v-.5;
        float radius=length(fromCenter*vec2(aspect,1.));
        float gate=smoothstep(0.,.082,age)*smoothstep(0.,.15,cloak);
        float outer=smoothstep(.25,.82,radius);
        float crest=exp(-abs(radius-.12-age*3.66)*18.);
        float exitBand=exp(-abs(radius-cloak*5.8)*21.);
        vec2 uv=clamp(v-fromCenter*gate*(.036*crest+.011*exitBand+.0015*outer),.003,.997);
        vec2 shift=texel*fromCenter*(4.+3.*crest);
        vec3 split=vec3(texture2D(frame,uv-shift).r,texture2D(frame,uv).g,texture2D(frame,uv+shift).b);
        color=mix(color,split,gate*(1.-fg.a)*(.34*crest+.27*outer+.31*exitBand));
        color*=mix(vec3(1.),vec3(.76,.94,1.034),gate*outer);
        color+=vec3(.015,.068,.108)*gate*(.258*outer+crest+.68*exitBand);
      }
      // The two images of a stage prism shear only at the edge of the
      // picture. The sight, reticle and ray under it never leave register.
      if(lament>.001 && fg.a<.995){
        vec2 xy=v-.5;
        float d=length(xy*vec2(aspect,1.));
        float w=lament*smoothstep(.19,.83,d)*(1.-fg.a);
        float beat=sin(4.6*stageTime+d*11.);
        vec2 lift=vec2(-xy.y/aspect,xy.x*aspect)*(.008+.009*beat);
        vec2 slide=(lift+xy*.023)*w;
        vec3 ghostA=texture2D(frame,clamp(v+slide,.002,.998)).rgb;
        vec3 ghostB=texture2D(frame,clamp(v-slide,.002,.998)).rgb;
        color=mix(color,vec3(ghostA.r,.63*ghostB.g,ghostB.b),.59*w);
        color+=vec3(.075,.012,.039)*w*(.5+.5*beat);
      }
      vec3 glare=texture2D(veil,v).rgb;
      vec2 r=texel*10.;
      glare+=.48*(texture2D(veil,v+r).rgb+texture2D(veil,v-r).rgb+texture2D(veil,v+vec2(r.x,-r.y)).rgb+texture2D(veil,v+vec2(-r.x,r.y)).rgb);
      // Suppress only light scattered into the optic by neighbouring
      // bright surfaces. Its central signal and the actual emissive
      // surface retain their colour and brightness.
      vec2 q67=(v-.5)*aperture67.xy;
      float clarity=aperture67.z*(1.-smoothstep(.142,1.54,dot(q67,q67)));
      color+=(glare*.057+texture2D(light,v).rgb*.032)*(1.-fg.a*.77)*(1.-.84*clarity);
      color*=1.-strain*.17;
      color.r+=strain*.027; color.gb*=1.-strain*.18;
      float luma=dot(color,vec3(.213,.715,.072));
      color=mix(color,vec3(luma),.028);
      color*=mix(vec3(.968,1.,1.038),vec3(1.035,1.012,.988),smoothstep(.04,.75,luma));
      color*=mix(vec3(1.023,1.,.976),vec3(1.,.995,.981),indoor);
      color+=vec3(.0016,.0024,.0034)*(1.-smoothstep(.01,.18,luma));
      color*=1.-.61*dot(v-.5,v-.5);
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(noise-.5)*.0028;
    }`),s=new o.Vector2,me=new o.Color,he=new o.Matrix4,F=new o.Vector3,K=new o.Vector3,j=new o.Vector3;let A=-1/0;function je(e,l,u,d){const R=o.MathUtils.smoothstep(e.userData.barrelLoad||0,.33,.94)*(1-d)**2,c=R>.005&&b.visible&&!e.userData.cloak,v=a.plume27.value;if(!c){v.x=0;return}F.copy(b.userData.muzzle).applyMatrix4(b.matrixWorld),(l>96||l<=0||!v.x||K.distanceToSquared(F)>.36)&&K.copy(F),K.lerp(F,1-Math.exp(-l*.016));function m(W,Y,L){j.copy(Y),j.y+=L,j.applyMatrix4(i.matrixWorldInverse);const _=-j.z;return _<.16?!1:(j.applyMatrix4(i.projectionMatrix),W.value.set(.5+.5*j.x,.5+.5*j.y,_),!0)}const p=m(a.crown27,F,.019)&&m(a.drift27,K,.166);v.set(p?R:0,u*.001)}let h=!1,S=0;const Ae=[f,y,D,N,T,Z,...G].filter(Boolean);function de(e,l){e.samples!==l&&(e.dispose(),e.samples=l,w=-1/0)}const ge=[[0,0,0,0,0,0],[-.037,.039,.087,.076,.017,-.072],[-.028,.053,.036,.069,.007,-.055],[.016,-.046,.085,.088,.013,-.047],[.014,-.036,.139,-.055,.032,.084]],X=[null,null,null],q=[0,0,0],k=new o.Vector3;function qe(e,l){const u=e.userData.reflections67,d=(window.RidgeControls?.options?.flare??100)*.01;if(a.glowCount67.value=0,!u||d<=0)return;q.fill(0);const R=l?1:3;for(const c of u){if(c.gain<.006||(k.copy(c.p).applyMatrix4(i.matrixWorldInverse),k.z>c.radius||k.z<-47))continue;const v=c.gain/(3+k.lengthSq()*.029);for(let m=0;m<R;m++)if(!(v<=q[m])){for(let p=R-1;p>m;p--)q[p]=q[p-1],X[p]=X[p-1];X[m]=c,q[m]=v;break}}for(let c=0;c<R&&q[c];c++){const v=X[c];k.copy(v.p).applyMatrix4(i.matrixWorldInverse),a.glowPoint67.value[c].set(k.x,k.y,k.z,1/(v.radius*v.radius)),a.glowColour67.value[c].set(v.ink.r,v.ink.g,v.ink.b,v.gain*d),a.glowCount67.value++}}let te=-1;function Ve(e){de(f,e.msWorld?$:0),de(y,e.msRig?$:0),r.getDrawingBufferSize(s);const l=e.roomWidth||s.x,u=e.roomHeight||s.y;(!h||f.width!==l||f.height!==u||y.width!==s.x||y.height!==s.y||S!==e.air)&&(h=!0,w=-1/0,A=-1/0,S=e.air,f.setSize(l,u),y.setSize(s.x,s.y),D.setSize(S?Math.ceil(s.x/S):1,S?Math.ceil(s.y/S):1),a.airPixel.value.set(1/D.width,1/D.height),N?.setSize(D.width,D.height),T.setSize(Math.ceil(s.x/4),Math.ceil(s.y/4)),Z.setSize(Math.ceil(s.x/8),Math.ceil(s.y/8))),a.texel.value.set(1/s.x,1/s.y),a.roomStep.value.set(1/l,1/u)}const V=(e,l,u,d,R=!1)=>{const c=e.userData.pass51||RidgeFrame51.levels[3];Ve(c),a.contactTaps.value=c.contacts,qe(e,c.slow),a.rasterDelta.value.set(0,0),e.userData.shear68?a.shear68.value.copy(e.userData.shear68):a.shear68.value.w=0;const v=a.scale.value=Math.tan(i.fov*Math.PI/360),m=a.aperture67.value,p=b.userData.instrument;if(!p||p.blade||d<.08||!b.visible&&p.optic!=="scope")m.set(0,0,0);else{const x=o.MathUtils.smootherstep(d,.214,.913);if(p.optic==="scope"){const n=Math.min(s.x*.454,s.y*.471);m.set(s.x/n,s.y/n,x)}else{const n=RidgeSightline.spec(p.id,p.branch);m.set(2*i.aspect*v*n.eye/n.W,2*v*n.eye/n.V,x)}}a.lament.value=e.userData.waltz||0,a.stageTime.value=e.userData.stageSeconds||0,a.cloak.value=e.userData.cloak||0,a.aspect.value=i.aspect,a.aim.value=d,a.exit67.value=RidgeOptics.transfer(e.userData.eyeTravel||0),a.indoor.value=l,a.focus.value=e.userData.focus||0,a.strain.value=e.userData.strain||0;const W=e.userData.haze38,Y=W?W.endless?4:W.id:0,L=i.userData.stageLens,_=Y*10+(L?.cut||0);_!==te&&(w=-1/0,A=-1/0,te=_);const xe=ge[Y]||ge[0];a.shadows67.value.fromArray(xe),a.highs67.value.fromArray(xe,3);const Le=L&&!c.slow?L.stop:0;a.feature67.value.set(L?.distance||0,Le);const ae=s.x*s.y<=42e5,ye=u-w,be=ae&&ye>0&&ye<86;if(ae){for(const n of G)(n.width!==s.x||n.height!==s.y)&&n.setSize(s.x,s.y);O.copy(i.projectionMatrix);const x=Re[I%8];if(be){const n=f.width,E=f.height,U=n<s.x?.984:.82,B=a.rasterDelta.value.set(U*x[0]/n,U*x[1]/E);i.projectionMatrix.elements[8]+=2*B.x,i.projectionMatrix.elements[9]+=2*B.y,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}}if(r.setRenderTarget(f),r.render(e,i),ae){i.projectionMatrix.copy(O),i.projectionMatrixInverse.copy(O).invert(),le.copy(se).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),se.multiplyMatrices(O,i.matrixWorldInverse);const x=G[I%2],n=G[(I+1)%2];a.history.value=x.texture,a.retention.value=be?c.msWorld?.81:.853:0,r.setRenderTarget(n),r.render(ne,C),a.frame.value=n.texture,w=u,I++}else a.frame.value=f.texture,w=-1/0;const g=H&&e.userData.haze38,we=S>0&&!!Q.shadow.map&&(g||ee||re&&Math.abs(i.position.x)<22.4);if(a.volume.value=we?1:re?0:-1,we){if(a.sunDepth.value=Q.shadow.map.texture,g){if(a.energy47!==g.fields.energy47&&Object.assign(a,g.fields),a.hazeMap38.value=g.grain,a.glass39.value=g.gobo,a.room38.value=g.id,a.time38.value=g.clock.value,g.id===3&&g.reading){const x=g.reading,n=x.position,E=x.target.position,U=E.x-n.x,B=E.y-n.y,Me=E.z-n.z,oe=1/Math.max(.001,Math.hypot(U,B,Me));a.spot39.value.set(n.x,n.y,n.z,Math.min(1.24,x.intensity*.00139)),a.look39.value.set(U*oe,B*oe,Me*oe,Math.cos(x.angle))}r.setRenderTarget(N),r.render(H,C)}r.setRenderTarget(D),r.render(g?fe:ee||ve,C)}const Pe=e.background,ze=e.environment,Ie=r.getClearAlpha(),De=r.shadowMap.enabled;r.getClearColor(me),r.shadowMap.enabled=De&&c.shadow&&b.visible,r.setRenderTarget(y),r.setClearColor(0,0),e.background=null,e.environment=e.userData.nearEnv||ze,i.layers.set(1),e.userData.sightScene28=a.frame.value,e.userData.sightSize28=a.texel.value,RidgeStudio.roomBlend(e,!0),r.render(e,i);const J=u-A;je(e,J,u,d),a.exposure.value=b.visible&&J>0&&J<53?Math.min(.49,4.1/J)*(1-d)**2:0,a.priorPose.value.copy(b.matrix).invert().premultiply(he),he.multiplyMatrices(i.projectionMatrix,b.matrix),A=b.visible?u:-1/0,e.userData.sightScene28=null,RidgeStudio.roomBlend(e,!1),i.layers.set(0),e.background=Pe,e.environment=ze,r.setClearColor(me,Ie),r.setRenderTarget(T),r.render(ce,C),r.setRenderTarget(Z),r.render(ue,C),r.setRenderTarget(null),R||r.render(pe,C),r.shadowMap.enabled=De};return V.prime=(e,l)=>{if(l.slow||!l.hdr||h)return;const u=e.userData.pass51,d=r.getRenderTarget();try{e.userData.pass51=l,V(e,0,0,0,!0)}finally{e.userData.pass51=u,r.setRenderTarget(d),w=A=-1/0,te=-1,I=0}},V.release=()=>{if(h){for(const e of Ae)e.setSize(1,1);h=!1,w=-1/0,A=-1/0}},V.preflight=e=>{const l=e.userData.haze38&&H?[H,fe]:[ee||ve];return{ortho:C,canvas:pe,linear:[ne,ce,ue,...l]}},V.report=()=>({msAvailable:$,roomGrid:h?[f.width,f.height]:null,handGrid:h?[y.width,y.height]:null,worldSamples:h?f.samples:0,rigSamples:h?y.samples:0,history:h&&Number.isFinite(w),airScale:h?S:0,volume:h&&a.volume.value===1}),V};
;
window.RidgeConcourse65=(()=>{const W=[-1,1],Y=Math.PI,ot=2.32,Ct=5.44,jt=2.065,k=5.1,T=6.59,Et=.124,yt=ot*2.5,_=[];for(const f of W)for(const m of W)for(let o=-2;o<=2;o++)_.push({x:ot*o,y:(k+T)/2,z:f*Ct+m*jt,w:ot-Et,h:T-k});function Gt({b:f,wall:m,board:o,cement:V,steel:r,metal:G,dark:H,teal:L,safety:F,ink:w,gold:O,led:it,soft:I,cool:d,warm:g,walnut:b}){for(const C of W){const a=C*Ct,p=C>0?g:d,M=C>0?"S 02":"N 01";m(0,7.67,a,18,.26,4.36,L);for(const v of W){const z=a+v*jt,l=(S,u,n,B,Q,ft,nt=0)=>f(S,u,z-v*nt,n,B,Q,ft);m(0,4+(k-4)*.5,z,18,k-4,.23,V),m(0,(T+7.54)*.5,z,18,7.54-T,.23,L);for(const S of W){const u=S*(yt+9)*.5;m(u,(T+k)*.5,z,9-yt,T-k,.23,L),l(u,5.84,3.06,1.48,.043,b,.132),l(u,5.84,2.83,1.26,.027,w,.162);for(let n=0;n<9;n++)l(u+S*(.616+.084*n),5.84,.026,1.22,.03,n===0?O:r,.189);l(u-S*.46,5.753,1.52,.011,.023,O,.19),o(M,u-S*.46,6.032,z-v*.21,1.47,.45,null,"#dac8a9",v===1?Y:0),o(C>0?"SOUTH  /  LINK":"NORTH  /  LINK",u-S*.46,5.573,z-v*.21,1.39,.149,null,"#d7ebed",v===1?Y:0),l(u,5.84,2.95,1.29,.044,w,-.13);for(let n=-4;n<=4;n++)l(u,5.84+n*.128,2.61,.034,.062,n===4?p:G,-.166)}for(let S=0;S<=5;S++){const u=-yt+S*ot;m(u,(k+T)*.5,z,Et,T-k,.223,H),l(u,5.84,.053,1.46,.26,r),l(u,5.84,.014,1.344,.27,O);for(const n of[4.64,7.033])l(u,n,.046,.806,.26,r)}for(const S of[k,T])l(0,S,18,.077,.299,H),l(0,S-.006,18,.021,.32,O);l(0,4.119,18,.222,.28,w),l(0,4.223,18,.023,.29,G),l(0,4.932,18,.045,.29,r),l(0,6.91,18,.082,.33,G),l(0,7.386,18,.254,.47,w),l(0,7.242,17.96,.024,.074,p,.176),l(0,7.392,17.96,.14,.223,r,-.153);for(let S=-3;S<=3;S++){const u=S*ot;l(u,4.596,2.114,.49,.047,L,.132),l(u,4.595,2.083,.445,.025,r,.162);for(let n=-1;n<=1;n++)l(u,4.592+.086*n,1.81,.028,.027,w,.184);for(let n=0;n<3;n++)l(u,7.026+n*.061,2.086,.025,.031,G,.129);l(u,4.011,2.16,.012,.017,O,.43),l(u,7.426,2.274,.168,.461,r,.53),l(u,7.327,2.14,.038,.176,H,.53),l(u,7.304,1.957,.014,.074,I,.53),l(u,7.472,2.279,.124,.266,b,1.002),l(u,7.396,1.974,.058,.066,w,1.075)}}for(let v=-3;v<=3;v++){f(ot*v,7.487,a,ot-.04,.093,1.55,G);for(const z of W)f(ot*v+z*.91,7.422,a,.08,.06,1.488,w)}for(const v of W){f(8.67*v,7.22,a,.59,.54,4.14,w),f(8.67*v,6.943,a,.406,.025,3.694,G),f(8.67*v,6.924,a,.051,.013,3.53,it),o(v===1?"E  /  EAST":"W  /  WEST",8.367*v,7.183,a,1.91,.258,null,v===1?"#ffcc9d":"#befaff",-v*Y/2);for(const z of W)m(8.717*v,5.625,a+1.753*z,.51,3.25,.619,w),f(8.718*v,5.44,a+1.433*z,.476,2.88,.036,G),f(8.718*v,5.55,a+1.41*z,.048,2.534,.018,v===1?g:d)}}}function Lt({b:f,wall:m,board:o,cement:V,steel:r,metal:G,dark:H,teal:L,ink:F,gold:w,warm:O,cool:it,soft:I,walnut:d}){for(const g of W){const b=(a,p,M,v,z,l,S)=>f(g*a,p,M,v,z,l,S),C=g===1?O:it;m(g*15.5,7.67,0,13,.26,29,V);for(const[a,p]of[[0,6.54],[-8.535,1.81],[8.535,1.81],[-13.485,2.03],[13.485,2.03]]){m(9.09*g,5.77,a,.22,3.54,p,L),b(9.211,4.13,a,.062,.26,p,F),b(9.223,7.245,a,.052,.124,p,w),b(8.934,5.75,a,.104,3.28,p-.068,F);for(let M=0;M<p-.1;M+=.31)b(8.858,5.85,a-p*.5+.099+M,.063,3.08,.039,G);b(8.82,6.69,a,.052,.022,p-.037,C)}for(const a of W){for(const p of[5.44*a,10.95*a]){const M=Math.abs(p)>9?3.04:4.36;m(9.09*g,7.217,p,.225,.652,M,L),b(9.236,7.209,p,.099,.562,M,F),b(9.257,6.906,p,.14,.036,M,C),o(Math.abs(p)>9?"01   /   大厅":a>0?"S 02   /   南连桥":"N 01   /   北连桥",g*9.296,7.205,p,2.324,.266,null,"#e6e5cf",g*Y/2)}for(const p of[11.97,20.82]){b(p,7.485,a*6.87,.983,.088,13.62,L);for(const M of W)b(p+.316*M,7.418,a*6.87,.04,.049,13.57,G);for(let M=0;M<4;M++)b(p,7.417,a*(1.887+3.21*M),.116,.061,2.839,I)}for(let p=0;p<4;p++){const M=a*(1.37+3.33*p);b(15.93,7.475,M,6.46,.119,3.264,r);for(const v of W)b(15.93,7.394,M+v*1.49,6.46,.055,.037,F);b(15.94,7.37,M,3.486,.094,.413,H),b(15.94,7.316,M,3.298,.013,.102,C)}b(9.3,5.781,8.52*a,.164,3.295,1.46,d),b(9.397,5.86,8.52*a,.046,2.37,1.163,H),b(9.428,6.951,8.52*a,.04,.026,.921,C);for(let p=0;p<10;p++)b(9.431,4.884+p*.059,8.52*a,.039,.024,.934,G);o(g===1?"E":"W",g*9.44,6.197,8.52*a,.84,.904,null,g>0?"#ffd4ae":"#caefe8",g*Y/2)}b(8.825,5.705,0,.1,2.43,4.337,L),o(g===1?"E   /   02":"W   /   02",8.748*g,5.993,0,3.42,.913,null,"#cfccc1",-g*Y/2),b(8.741,5.178,0,.034,.031,3.858,C)}}function Ut({T:f,s:m,y:o,W:V,B:r,board:G,add:H,paint:L,room:F,soft:w,cool:O,warm:it,led:I,ink:d,gold:g,walnut:b,teal:C,cement:a,dark:p,metal:M,prints:v,wing:z,gallery:l}){const S=m===1?it:O,u=-m*Y/2;V(42.11,o+1.78,0,.31,3.56,2.44,b);for(const n of W){r(42.11+.168*n,o+1.875,0,.041,2.997,2.23,d),r(42.11+.199*n,o+1.733,0,.032,2.59,1.966,g);const B=H(new f.PlaneGeometry(1.901,2.525),v[+(m>0)],m*(42.11+n*.221),o+1.733,0);B.rotation.y=m*n*Y/2,r(42.11+.244*n,o+3.24,0,.22,.097,2.062,p),r(42.11+.308*n,o+3.179,0,.049,.025,1.958,I);const Q=n*11.34;V(42.11,o+1.78,Q,.36,3.56,2.26,C),V(44.249,o+1.78,n*5.953,3.51,3.56,.228,a);const ft=m*n>0,nt=n<0?"N":"S",tt=m<0?"#a3dddd":"#f1bd8c",rt=L("Transit / "+z+" / "+nt+" / "+o,1536,512,(e,h,y)=>{const U=e.createLinearGradient(0,0,h,y);U.addColorStop(0,m<0?"#162f3b":"#332728"),U.addColorStop(1,m<0?"#193e46":"#493234"),e.fillStyle=U,e.fillRect(0,0,h,y),e.lineWidth=1.4;for(let P=-10;P<46;P++){e.beginPath(),e.strokeStyle=P%5?"#c5e0e333":"#fcead857";for(let J=0;J<=h;J+=4){const Mt=J*.007+.063*P,At=138+P*12+Math.sin(Mt)*49+Math.sin(Mt*1.823+.63)*16;e.lineTo(J,At+67*Math.cos(Mt*.68)-.083*J)}e.stroke()}const vt=e.createLinearGradient(0,0,h,0);for(const P of[0,.19,.81,1])vt.addColorStop(P,"#10151a96");vt.addColorStop(.5,"#10151a14"),e.fillStyle=vt,e.fillRect(0,0,h,y),e.fillStyle=tt,e.fillRect(58,66,h-116,3),e.font="600 26px Arial",e.fillText("R I D G E L I N E    /    0 7",61,125),e.textAlign="right",e.fillText((m>0?"EAST":"WEST")+"     /     "+(o?"ADMIN     02":"LOBBY     01"),h-61,125);const zt=o?"楼内梯":"中廊",St=n>0?F[3]:F[1];for(const P of[-1,1]){const J=ft===P<0;e.fillStyle="#fff2d7",e.textAlign=P<0?"left":"right",e.font='600 62px "Microsoft YaHei",sans-serif',e.fillText(J?St:zt,P<0?197:h-197,302),e.font="bold 26px Arial",e.fillStyle=tt,e.fillText(J?n>0?"SOUTH    /    02":"NORTH    /    01":"CENTRAL    /    00",P<0?199:h-199,362),e.save(),e.translate(P<0?98:h-98,274),e.scale(P,1),e.strokeStyle=tt,e.lineWidth=9,e.beginPath(),e.moveTo(-41,0),e.lineTo(40,0),e.moveTo(5,-34),e.lineTo(40,0),e.lineTo(5,34),e.stroke(),e.restore()}e.font="600 24px Arial",e.fillStyle="#f6e4c198",e.textAlign="center",e.fillText(z+"    /    "+(o?"2F":"1F")+"    /    "+nt,h/2,456)}),ct=new f.MeshBasicMaterial({map:rt,toneMapped:!1}),q=n*5.895;r(39.158,o+1.766,q,.095,2.178,6.504,b),r(39.226,o+1.766,q,.051,2.098,6.387,g);const mt=H(new f.PlaneGeometry(6.332,2.051),ct,m*39.258,o+1.766,q);mt.rotation.y=m*Y*.5,r(39.242,o+2.911,q,.213,.09,6.386,d),r(39.315,o+2.853,q,.038,.02,6.121,I);for(const e of W)for(let h=0;h<5;h++)r(39.161,o+1.58,q+e*(3.373+h*.116),.118,2.842,.052,h===0?g:b);for(const e of W){r(42.11+e*.205,o+1.751,Q,.055,3.342,2.187,d);for(let h=-5;h<=5;h++)r(42.11+e*.253,o+1.746,Q+h*.182,.053,3.087,.061,h===0?g:b);r(42.11+e*.284,o+1.671,Q,.051,1.223,1.757,C),r(42.11+e*.32,o+1.16,Q,.026,.021,1.459,S),G(z+(n<0?"  01":"  02"),m*(42.11+e*.326),o+1.771,Q,1.466,.514,null,m>0?"#edc099":"#a7d9df",m*e*Y/2),r(44.24,o+1.828,n*5.953+e*.141,3.276,3.268,.072,b);for(let h=0;h<11;h++)r(42.836+.274*h,o+1.799,n*5.953+e*.196,.061,3.262,.054,h===3?g:d);r(44.224,o+1.763,n*5.953+e*.26,2.29,.512,.11,d),G(o?"02   /   后厅":"01   /   回廊",m*44.224,o+1.783,n*5.953+e*.321,2.06,.247,null,"#edd9b5",e===1?0:Y)}r(42.463,o+1.773,n*5.953,.121,3.535,.422,d),r(42.39,o+1.865,n*5.953,.032,3.104,.042,S),r(42.47,o+1.82,n*14.333,6.68,2.496,.23,p),l.vista(m*42.47,o+1.85,n*14.2,6.39,2.195,n),r(42.47,o+.695,n*14.122,6.499,.083,.207,M);for(let e=0;e<6;e++)r(42.47,o+2.924-e*.089,n*14.074,6.37,.023,.117,M).rotation.x=n*.22;for(const e of[1,2,3,4]){const y=n*(1.83+3.12*(e-1));r(45.938,o+1.771,y,.088,3.407,3.093,C),r(45.938-.073,o+1.792,y,.071,3.048,2.972,b),r(45.938-.133,o+1.84,y,.066,2.827,2.698,d),r(45.938-.183,o+1.856,y,.045,2.661,2.556,e%2?a:M),r(45.938-.22,o+1.943,y+n*1.191,.045,2.469,.035,S);for(let U=0;U<3;U++)r(45.938-.22,o+.629+U*.07,y,.032,.024,2.11,C)}r(45.715,o+.149,n*7.16,.219,.298,13.96,d),r(45.743,o+3.317,n*7.28,.214,.176,13.59,p),r(45.609,o+3.224,n*7.28,.079,.031,13.51,I),r(39.942,o+.012,n*7.146,.041,.01,14.281,g),r(40.072,o+.008,n*7.146,.173,.01,14.281,d),r(44.828,o+.009,n*7.146,.044,.011,14.281,g);for(let e=0;e<5;e++){const h=n*(1.431+e*2.86);r(42.496,o+3.524,h,6.754,.065,2.817,C);for(const y of[40.491,44.148])r(y,o+3.463,h,.419,.084,2.721,d),r(y,o+3.411,h,.233,.033,2.612,M),r(y,o+3.391,h,.108,.017,2.523,y<42?w:S);for(let y=-3;y<=3;y++)r(42.348+y*.253,o+3.43,h,.084,.121,2.791,b)}}}function Nt({T:f,scene:m,solids:o,hitMeshes:V,cameraStops:r,sound:G,sendBreak:H}){if(_.length!==RidgeRound.panes)throw Error("连桥窗格数与房间规则不一致");const L=f.Vector3,F=[],w=[],O=new f.Raycaster,it=new f.BoxGeometry(_[0].w,_[0].h,.042),I=document.createElement("canvas");I.width=1024,I.height=704;const d=I.getContext("2d"),g=d.createLinearGradient(0,0,0,704);for(const[t,c]of[[0,"#b4ebff87"],[.1,"#759fb652"],[.36,"#5593ac2d"],[.72,"#34627c37"],[.96,"#1a485995"],[1,"#c4faffc1"]])g.addColorStop(t,c);d.fillStyle=g,d.fillRect(0,0,1024,704);for(let t=0;t<5;t++){d.fillStyle="rgba(216,247,252,"+(.74-.107*t)+")";for(let c=6;c<1024;c+=11)for(const i of[9+t*9,695-t*9])d.beginPath(),d.arc(c,i,3.84-t*.628,0,2*Y),d.fill()}d.fillStyle="#d5f3f795";for(let t=0;t<16;t++)d.fillRect(12+t*64,488,34,4);d.fillRect(0,501,1024,1.6),d.fillRect(0,77,1024,1.1);for(let t=0;t<5;t++)d.save(),d.transform(1,0,-.45,1,0,0),d.fillRect(273+t*14,564,7,21),d.restore();d.font="bold 17px Arial",d.fillText("07   /   SG",39,609),d.font="12px Arial",d.fillText("TEMPERED    12",39,626),d.strokeStyle="#b5f0f6c2",d.lineWidth=3,d.strokeRect(3,3,1018,698);const b=new f.CanvasTexture(I);b.colorSpace=f.SRGBColorSpace,b.anisotropy=4;const C=new f.MeshBasicMaterial({transparent:!0,depthWrite:!1,map:b,toneMapped:!1});C.onBeforeCompile=t=>{t.vertexShader=`varying vec3 paneP;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paneP=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 paneP;
`+t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 r=normalize(paneP-cameraPosition);
        float rim=pow(1.-abs(r.z),3.);
        // Mirrored coves and mullions in world space follow the observer.
        vec2 p=paneP.xy+r.xy*1.59/max(.06,abs(r.z));
        float ceiling=exp(-4.7*abs(p.y-7.28));
        float strip=1.-smoothstep(.023,.123,abs(fract(p.x/2.32+.5)-.5));
        float flare=(.44*ceiling+.124*strip)*smoothstep(5.6,6.7,p.y);
        diffuseColor.rgb+=vec3(.37,.49,.59)*rim+flare*vec3(1.4,1.29,1.08);
        diffuseColor.a=min(.87,diffuseColor.a+rim*.37+flare*.76);
      `)};const a=(t,c)=>{const i=t.indexOf(c);i>=0&&t.splice(i,1)};function p(t,c){t.visible!==c&&(t.visible=c,c?(o.push(t),V.push(t),r.push(t.userData.bounds)):(a(o,t),a(V,t),a(r,t.userData.bounds)))}for(const[t,c]of _.entries()){const i=new f.Mesh(it,C);i.name="Link / safety glass "+t,i.position.set(c.x,c.y,c.z),i.visible=!1,i.updateMatrixWorld(!0),i.userData.pane=t,i.userData.bounds=new f.Box3().setFromObject(i),m.add(i),F.push(i),p(i,!0)}const M=[],v=[];let z=21783;const l=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;for(let t=0;t<4;t++){const c=t%2===0,i=t<2?-1:1,s=c?_[0].w:_[0].h,x=(c?_[0].h:_[0].w)*.5;let R=-s*.5;for(;R<s*.5-.001;){const A=Math.min(s*.5-R,.018+l()**2*.124),j=R;R+=A;const D=Math.min(1,Math.abs(j/s)*2)**7;if(l()>.28+.69*D+(t===0?.27:0))continue;const $=(c?.038:.013)+(.041+.105*D)*l()**2,et=[j,0,0],E=[R,0,0],dt=[j+A*(.28+l()*.72),$,.02*(l()-.5)],ht=[j+A*.18,$*(.56+.38*l()),-.013],X=.29+.662*l();for(const[N,Z,K]of[et,E,dt,et,dt,ht]){const st=(x-Z)*i;M.push(c?N:st,c?st:N,K);const at=X*(Z===0?.37:1.39);v.push(.581*at,.882*at,at)}}}const S=new f.BufferGeometry;S.setAttribute("position",new f.Float32BufferAttribute(M,3)),S.setAttribute("color",new f.Float32BufferAttribute(v,3));const u=new f.InstancedMesh(S,new f.MeshBasicMaterial({side:f.DoubleSide,transparent:!0,opacity:.78,vertexColors:!0,depthWrite:!1}),_.length);u.count=0,u.frustumCulled=!1,u.visible=!1,u.name="Link / residual glazing",m.add(u);const n=new f.Matrix4;let B=0;function Q(){u.count=0;for(const[t,c]of F.entries())B&1<<t&&(n.makeRotationY(t%2?Y:0).setPosition(c.position),u.setMatrixAt(u.count++,n));u.instanceMatrix.needsUpdate=!0,u.visible=!!u.count}const ft=896,nt=ft*7,tt=new f.BufferGeometry,rt=new f.BufferAttribute(new Float32Array(nt*9),3).setUsage(f.DynamicDrawUsage),ct=new f.BufferAttribute(new Float32Array(nt*9),3).setUsage(f.DynamicDrawUsage),q=new Float32Array(nt*3);for(let t=0;t<q.length;t+=3)q[t]=1;tt.setAttribute("position",rt),tt.setAttribute("color",ct),tt.setAttribute("fracture",new f.BufferAttribute(q,1));const mt=new f.MeshBasicMaterial({vertexColors:!0,side:f.DoubleSide,transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1});mt.forceSinglePass=!0,mt.onBeforeCompile=t=>{t.vertexShader=`attribute float fracture; varying float chip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
chip=fracture;`),t.fragmentShader=`varying float chip;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float width65=max(.001,fwidth(chip));
        float sparkling=1.-smoothstep(.16*width65,1.31*width65,chip);
        float bright=smoothstep(.65,1.14,diffuseColor.b);
        diffuseColor.rgb+=vec3(.58,.87,.99)*sparkling;
        diffuseColor.a+=.51*sparkling+.23*bright;
      `)};const e=new f.Mesh(tt,mt);e.name="Link / fracture",e.visible=e.frustumCulled=!1,e.renderOrder=4,m.add(e);const h=new f.Euler,y=new f.Quaternion,U=new L;function vt(t,c,i){const{x:s,y:x,z:R,w:A,h:j}=_[t],D=f.MathUtils.clamp(c.x,s-A*.486,s+A*.486),$=f.MathUtils.clamp(c.y,x-j*.48,x+j*.48);let et=(t+17)*1493;const E=()=>(et=Math.imul(et,1664525)+1013904223>>>0)/4294967296,dt=[[s-A/2,x-j/2],[s+A/2,x-j/2],[s+A/2,x+j/2],[s-A/2,x+j/2]],ht=[];for(let X=0;X<10;X++)for(let N=0;N<7;N++)ht.push([s+A*((X+.093+.814*E())/10-.5),x+j*((N+.093+.814*E())/7-.5)]);for(let X=0;X<32;X++){const N=2.39996*X+.38*E(),Z=.018+.423*E()**1.37,K=D+Z*Math.cos(N),st=$+Z*Math.sin(N);Math.abs(K-s)<A/2&&Math.abs(st-x)<j/2&&ht.push([K,st])}for(const X of ht){const[N,Z]=X;let K=dt;for(const xt of ht){if(X===xt)continue;const lt=xt[0]-N,ut=xt[1]-Z;if(lt*lt+ut*ut>.354)continue;const Dt=.5*(lt*lt+ut*ut)+N*lt+Z*ut;let pt=K.at(-1),gt=pt[0]*lt+pt[1]*ut-Dt;const Rt=[];for(const bt of K){const wt=bt[0]*lt+bt[1]*ut-Dt;if(gt<=0!=wt<=0){const Pt=gt/(gt-wt);Rt.push([pt[0]+Pt*(bt[0]-pt[0]),pt[1]+Pt*(bt[1]-pt[1])])}wt<=0&&Rt.push(bt),pt=bt,gt=wt}if(K=Rt,K.length<3)break}if(K.length<3)continue;const st=Math.hypot(N-D,Z-$),at=1/(1.04+st*2.12);w.push({age:-Math.min(.025,st*.014)-E()*.006,x:N,y:Z,z:R,life:.487+E()*.431,vx:(N-D)*2.63*at+E()*.88-.44,vy:(Z-$)*at*2.49+E()*1.46-.47,vz:i*at*(.734+E()*5.31)-.41*i,ax:E()*28-14,ay:E()*34-17,az:E()*21-10,points:K.map(xt=>new L(xt[0]-N,xt[1]-Z,0)),tint:E()*.41})}w.length>ft&&w.splice(0,w.length-ft),G("impactGlass",!0,c,t,{remote:!0,glance:.71,meters:0})}function zt(t){if(!w.length){e.visible=!1;return}let c=0,i=0;for(const s of w){s.age+=t;const x=Math.max(0,s.age),R=s.y+s.vy*x-5.56*x*x;if(x>s.life||R<3.982)continue;w[c++]=s,h.set(s.ax*x,s.ay*x,s.az*x),y.setFromEuler(h);const A=(1-.69*Math.min(1,x*6.9))*Math.min(1,(s.life-x)*6.2),j=Math.pow(Math.cos(s.ay*x+s.tint*12),18),D=.065+s.tint*.51+.18*Math.exp(-59*x)+j*.956,$=s.x+s.vx*x,et=s.z+s.vz*x,E=s.points;if(i+E.length*3>rt.count)break;U.copy(E.at(-1)).applyQuaternion(y).multiplyScalar(A);for(const dt of E)rt.setXYZ(i,$,R,et),ct.setXYZ(i++,D*.431,D*.726,D*.864),rt.setXYZ(i,U.x+$,U.y+R,U.z+et),ct.setXYZ(i++,D*.621,D*.904,D*1.13),U.copy(dt).applyQuaternion(y).multiplyScalar(A),rt.setXYZ(i,U.x+$,U.y+R,U.z+et),ct.setXYZ(i++,D*.621,D*.904,D*1.13)}w.length=c,e.visible=!!i,tt.setDrawRange(0,i),rt.needsUpdate=ct.needsUpdate=!0}function St(t,c,i){const s=F[t];return s?.visible?(p(s,!1),B|=1<<t,Q(),c&&vt(t,c,i),!0):!1}function P(t,c){const i=t?.object?.userData?.pane;if(i==null)return!1;const s=Math.sign(c.z)||1;if(St(i,t.point,s)){const x=_[i];H(i,[Math.round((t.point.x-x.x)*100),Math.round((t.point.y-x.y)*100),s])}return!0}function J(t,c){const i=[];for(const s of F){if(!s.visible)continue;const x=s.userData.bounds.clampPoint(t,new L),R=x.clone().sub(t),A=R.length();A>c||(R.normalize(),O.set(t,R),O.near=.003,O.far=A-.004,!(A>.012&&O.intersectObjects(o,!1).some(j=>j.object!==s))&&i.push([{object:s,point:x},R]))}for(const s of i)P(...s)}function Mt(t,c,i){if(i){w.length=0,e.visible=!1;for(const[s,x]of F.entries())t&1<<s||p(x,!0);B&=t,Q()}for(const[s,x]of F.entries())if(t&1<<s){const R=c?.type==="pane"&&c.id===s,[A,j,D]=R&&c.at||[0,0,1];St(s,R?new L(x.position.x+A*.01,x.position.y+j*.01,x.position.z):null,D)}}function At(t){for(const[c,i]of _.entries())B&1<<c||t(i.x,i.z,i.w,.145)}return{hit:P,blast:J,sync:Mt,tick:zt,plot:At,get broken(){return B}}}return{bridges:Gt,foyer:Lt,rear:Ut,glazing:Nt}})();
;
window.NexusOffices=(()=>{const f1=[[["网络运维","备份机房","设备检修","物资仓库"],["员工餐厅","医疗站","样品库","实验室"]],[["前台接待","董事会议室","档案室","主管办公室"],["调度室","数据中心","联席办公区","简报室"]]],I1=[[9.52,8.43],[18.06,8.3],[15.35,5.62]];function g1(O,B,H=[]){const S=O===1?-1:1;let j=0,t=0;for(const c of H)!Number.isFinite(c?.x)||c.hp<=0||c.dead||c.ally||(c.x<0?t++:j++);const P=j===t?S:j<t?1:-1,g=P*(46-1.12),I=P*([2.91,-13.53,13.53][B]??2.91),d=Math.sign(I)*(Math.abs(I)>8?12.29:.86);return{x:g,y:4,z:I,yaw:Math.atan2(g-39*P,I-d)}}function R1({x:O,y:B,z:H}){const S=Math.abs(O),j=Math.abs(H),t=B>=2.8?1:0;if(S<9)return j>9?"检修梯":t?H<0?"北连桥":"南连桥":"1F 能源大厅";const P=O>0?"东":"西",g=t+1+"F ";return S>=39?g+P+(t?"楼后厅":"楼回廊"):S<22?g+P+(t?"楼前厅":"楼"):j<2?P+(S>26.4&&S<35?"楼内梯":"楼中廊"):g+P+" · "+f1[t][+(O>0)][(H>0?2:0)+(S>30?1:0)]}function v1({gallery:O,T:B,scene:H,b:S,wall:j,rod:t,board:P,shade:g,rail:I,add:d,paint:c,link:h,cement:p,teal:T,safety:u,metal:b,dark:M,glass:X,floor:V,soft:J,cool:z1,warm:p1,alloy:s1}){const c1=H.userData.habitat42,{palm:B1,vista:C1,gold:Z,led:Q,walnut:_,ink:G}=O,q=s1("#a48759",.72,.32),l1=s1("#5d6d73",.65,.29),$=_,b1=c("oak",512,256,(f,N,i)=>{f.fillStyle="#f2d9b8",f.fillRect(0,0,N,i);for(let o=0;o<540;o++)f.fillStyle="rgba(64,28,15,"+(.02+o%8*.012)+")",f.fillRect(o,Math.sin(o*7)*160,1,250)});$.map=b1,$.bumpMap=b1,$.bumpScale=.005;const y1=Intercom42(B,c,d,f1),x1=[0,1].map(f=>{const N=c("Reservoir edition "+f,768,1024,(i,o,n)=>{const e=f?["#c76b41","#be7d57","#806354","#533b36","#302930","#161d27"]:["#206b74","#7c9790","#567877","#335064","#222f43","#151f2b"],l=i.createLinearGradient(0,0,0,n);l.addColorStop(0,"#ecdcb9"),l.addColorStop(.63,"#f8ecd6"),l.addColorStop(1,"#c0aa83"),i.fillStyle=l,i.fillRect(0,0,o,n),i.fillStyle=e[0],i.beginPath(),i.arc(f?525:254,363,179,0,Math.PI*2),i.fill();for(let s=0;s<5;s++){i.beginPath(),i.moveTo(0,n);for(let m=0;m<=o;m+=2){const y=m*.009+s*7.6+f*3;i.lineTo(m,422+s*91+79*Math.sin(y)+42*Math.cos(y*1.9)+14*Math.sin(y*5.8)+4*Math.cos(y*17)+3*Math.cos(y*41))}i.lineTo(o,n),i.closePath(),i.fillStyle=e[s+1],i.fill(),i.strokeStyle="#dfbd80",i.lineWidth=2,i.stroke()}i.strokeStyle="#ffdaa7",i.strokeRect(31,31,o-62,n-62),i.fillStyle="#192934",i.font="bold 24px Consolas",i.fillText("R I D G E L I N E",66,91),i.fillText("0"+(f+1),659,91),i.fillStyle="#f3deb5",i.font="30px Consolas",i.fillText(f?"WEST  /  DUSK":"EAST  /  TIDE",68,944);for(let s=0;s<43e3;s++)i.fillStyle=s%2?"#ad743923":"#fff7df22",i.fillRect(s*53.623%o,(Math.sin(295*s)+2)*318+9,1.5,2)});return new B.MeshStandardMaterial({map:N,roughness:.7,emissiveMap:N,emissive:"#635348"})}),r1=s1("#49423f",.53,.39),D1=["#72ece4","#ff5136"].map(f=>new B.MeshBasicMaterial({color:new B.Color(f).multiplyScalar(1.68)})),S1=c("etched stone",1024,512,(f,N,i)=>{const o=f.createLinearGradient(0,0,N,i);o.addColorStop(0,"#242631"),o.addColorStop(.62,"#393c3f"),o.addColorStop(1,"#161c20"),f.fillStyle=o,f.fillRect(0,0,N,i);for(let n=0;n<35;n++){f.strokeStyle=n%4?"#d9d1b44a":"#ddb56aaf",f.lineWidth=n%4?1:2.4,f.beginPath();for(let e=0;e<=N;e+=4){const l=e*.007+.027*n;f.lineTo(e,302+(n-17)*13+87*Math.sin(l)+47*Math.cos(l*2.7)-.16*e)}f.stroke()}}),i1=s1("#d2cbb9",.18,.48);i1.map=S1,i1.bumpMap=S1,i1.bumpScale=.004;for(const f of[-1,1]){const N=f>0?"E":"W",i=(n,e,l,s,m,y,W)=>j(f*n,e,l,s,m,y,W),o=(n,e,l,s,m,y,W)=>S(f*n,e,l,s,m,y,W);i(46+.22,4,0,.44,8,29,p),i(68/2,7.82,0,24,.36,29,p),i(81/2,3.78,0,11,.44,29,V),i(24.75,3.78,0,3.5,.44,29,V);for(const n of[-1,1])i(30.75,3.78,8.1*n,8.5,.44,12.8,V);for(let n=0;n<25;n++){const e=(n+1)*.16,l=27.16+n*.32;i(l,e/2,0,.32,e,3.32,p).userData.step=!0,o(l-.14,e+.008,0,.034,.013,3.32,G),o(l-.162,e-.023,0,.006,.02,3.31,_);for(let s of[-1,1])o(l,e+.009,s*1.45,.32,.016,.036,Z),n%3===0&&o(l-.162,e-.043,s*1.39,.009,.021,.139,J)}for(const n of[-1,1]){const e=D1[+(f>0)];for(let l=0;l<5;l++){const s=27.8+l*1.6,m=.5*(s-27),y=7.56-m;o(s,7.57-y*.5,n*1.685,1.578,y,.03,l===2?r1:G),o(s,7.57-y*.5,n*1.665,1.499,y-.06,.017,l===2?G:_),o(s+.785,7.57-y*.5,n*1.636,.058,y,.081,M),o(s+.785,7.57-y*.5,n*1.587,.016,y-.28,.022,l===2||l===1?e:Q);for(let W=-3;W<=3;W++)o(s+.191*W,7.57-y*.5,n*1.635,.023,y-.08,.044,G);l===2&&(o(s,m+2.77,n*1.607,1.42,3.08,.05,q),o(s,m+2.77,n*1.579,1.391,3.044,.04,i1),P(N+"2",f*s,m+2.86,n*1.548,1.04,.71,null,"#fff5d8",n>0?Math.PI:0),P("A D M I N",f*s,m+2.36,n*1.546,1.01,.13,null,"#eac783",n>0?Math.PI:0),o(s,m+2.18,n*1.544,1.13,.026,.026,e))}for(let l of[26.12,36.02])for(let s=-4;s<=4;s++){const m=l<27?1.76:5.81;o(l+.15*s,m,n*1.656,.132,3.42,.063,r1),(s===-3||s===3)&&o(l+.15*s+.073,m,n*1.603,.018,3.22,.028,e)}for(let l=0;l<12;l++){const s=27+.68*l,m=.34*l+.07;o(s,m+.48,n*1.678,.681,.86,.033,T),o(s,m+.94,n*1.654,.681,.028,.03,Z),l%3===1&&o(s,m+.53,n*1.654,.23,.033,.038,J)}for(const l of[28.05,33.89]){const s=(l-27)*.5+1.92;o(l,s,1.573*n,2.02,.42,.028,G),P((l<30?"01   /   ":"02   /   ")+N+"  "+(l<30?"大厅":"行政"),f*l,s,n*1.549,1.56,.267,null,"#dcc6a3",n>0?Math.PI:0)}for(let l=0;l<4;l++)o(30.91,7.546,n*(.36+l*.164),8.12,.072,.062,r1);if(o(31,7.51,n*1.43,8.26,.112,.24,G),o(31,7.44,n*1.339,8.17,.034,.024,Q),n===1)for(const l of[28.22,30.94,33.66])o(l,7.55,0,.21,.17,3.32,M),o(l,7.46,0,.111,.03,2.86,J);h([27*f,1.04,n*1.53],[35*f,5.04,n*1.53],.045,u),h([27*f,.986,n*1.531],[35*f,4.986,n*1.531],.012,Q);for(let l=0;l<5;l++)t(f*(27.4+l*1.6),.75+l*.8,n*1.53,.032,1,b)}I(f*26.43,4,0,3.34,!1);for(const n of[0,1]){let y=function(a,w,e1,K,m1,v=p){const z=(x,U,F,E,A,k,D=!0)=>{const L=U-x;if(L<.01)return;const a1=(U+x)/2;(D?i:o)(a?a1:w,e+F,a?w:a1,a?L:A,E,a?A:L,k)};let R=e1;for(const[x,U,F]of[...m1,[K,0]]){const E=x-U*.5,A=x+U*.5;if(z(R,E,s/2,s,.21,v),z(R,E,.1,.2,.26,M,!1),z(R,E,2.91,.042,.23,b,!1),U){z(E,A,3.065,.99,.21,v);for(const k of[E,A])z(k-.044,k+.044,1.3,2.6,.29,_,!1);for(const k of[E,A])z(k-.011,k+.011,1.3,2.6,.312,Z,!1);z(E,A,2.74,.02,.248,Z,!1),z(E,A,3.19,.024,.248,Z,!1),z(E,A,2.97,.43,.229,G,!1),z(E,A,2.56,.075,.29,M,!1);for(const k of[-1,1]){const D=x+k*(U*.5+.12);z(D-.014,D+.014,1.295,2.59,.244,q,!1),z(D-.023,D+.023,.14,.246,.262,l1,!1)}if(z(E+.1,A-.1,2.512,.022,.25,l,!1),F)for(const k of[-1,1])P(Array.isArray(F)?F[+(k>0)]:F,f*(a?x:w+k*.117),e+2.97,a?w+k*.117:x,U-.2,.204,null,"#efdbb8",a?k<0?Math.PI:0:k*f*Math.PI/2)}R=A}};var j1=y;const e=n*4,l=Q,s=3.56,m=f1[n][+(f>0)],W=11.52,t1=3.48,d1=4.05,u1=n?"楼后厅":"楼回廊",h1=n?"楼前厅":"能源大厅",M1=[m[1],m[0]],P1=[m[3],m[2]];y(!1,39,-14.5,14.5,[[-W,t1,[u1,m[1]]],[0,3.32,[u1,n?"楼内梯":"中廊"]],[W,t1,[u1,m[3]]]],T),RidgeConcourse65.rear({T:B,s:f,y:e,W:i,B:o,board:P,add:d,paint:c,room:m,soft:J,cool:z1,warm:p1,led:Q,ink:G,gold:Z,walnut:_,teal:T,cement:p,dark:M,metal:b,prints:x1,wing:N,gallery:O}),y(!1,22,-14.5,14.5,[[-W,t1,[m[0],h1]],[0,3.32,[N+" / 0"+(n+1),h1]],[W,t1,[m[2],h1]]],T),y(!1,30,-14.5,-1.81,[[-W,t1,M1],[-d1,3.28,M1]]),y(!1,30,1.81,14.5,[[d1,3.28,P1],[W,t1,P1]]);for(const a of[-1,1]){const w=a<0?0:2,e1=v=>a>0?[m[v],n?"楼内梯":"中廊"]:[n?"楼内梯":"中廊",m[v]];y(!0,a*1.81,22,39,[[24.12,3.18,e1(w)],[37.12,3.18,e1(w+1)]]);const K=a*8.42;y(!0,K,26.12,33.88,[],f*a>0!=!!n?$:T);for(let v=0;v<2;v++){const z=v?32:28.2;for(let R=-6;R<=6;R++)o(z+.18*R,e+1.52,K-a*.121,.052,2.64,.03,R%3?_:q);o(z,e+2.76,K-a*.179,2.28,.092,.17,G),o(z,e+2.71,K-a*.225,2.14,.015,.052,Q),o(z,e+1.72,K-a*.15,2.01,.334,.019,q)}o(30.1,e+1.66,K+a*.126,1.485,2.022,.045,Z),o(30.1,e+1.66,K+a*.157,1.45,1.986,.032,G);const m1=d(new B.PlaneGeometry(1.39,1.911),x1[+(f>0)],30.1*f,e+1.66,K+a*.176);m1.rotation.y=a>0?0:Math.PI;for(const v of[0,1]){const z=w+v,R=v?34.5:26.02,x=a*5.08,U=a*11.74,F=m[z],E=/档案|数据|机房|物资|样品/.test(F),A=/医疗|餐厅|接待/.test(F),k=E?T:A?$:u;for(const r of[x,U]){o(R,e+3.46,r,4.82,.14,.66,M);for(const C of[-1,1])o(R,e+3.49,r+C*.416,4.88,.063,.022,q),o(R,e+3.514,r+C*1.47,4.94,.086,.061,G),o(R+C*2.445,e+3.514,r,.06,.086,2.98,G);for(const C of[-1,1])o(R,e+3.38,r+C*.19,4.47,.045,.08,J)}c1.room(F,f*R,e,x,U);const D=v?38.82:22.18,L=v?-1:1;for(let r=-22;r<=22;r++)o(D+L*.062,e+1.81,x+r*.105,.03,2.65,.024,M);for(const r of[-1,1]){const C=x+r*2.14,Y=v?38.24:22.77;t(f*Y,e+3.535,C,.161,.05,M),t(f*Y,e+3.49,C,.129,.05,q),t(f*Y,e+3.46,C,.105,.009,J),o(D+L*.076,e+1.81,x+r*2.35,.082,2.62,.04,q),o(D+L*.124,e+1.81,x+r*2.35,.014,2.42,.015,p1),o(R+r*2.72,e+3.55,x,.124,.087,5.88,M),o(R+r*2.72,e+3.5,x,.032,.025,5.86,l1),o(R+r*2.44,e+3.53,x,.053,.068,5.85,l1),o(D+L*.091,e+1.84+r*.86,x,.13,.035,3.81,l1)}o(D+L*.138,e+.69,x,.33,.061,4.56,l1),o(D+L*.04,e+.31,x,.14,.58,4.68,M);for(let r=0;r<4;r++)o(D+L*.127,e+.324,x-1.75+r*1.167,.032,.51,1.13,T),o(D+L*.147,e+.505,x-1.75+r*1.167,.017,.02,.22,b);o(D,e+1.85,x,.11,2.59,4.92,$),o(D+(v?-.09:.09),e+1.85,x,.1,1.65,3.75,M),y1(F,f*(D+L*.155),e+1.85,x,L*f*Math.PI*.5,3.62,1.55),o(R,e+1.93,a*14.3,7.1,2.2,.2,M),C1(f*R,e+1.93,a*14.18,6.94,2.04,a),o(R,e+.77,a*14.12,7.3,.08,.22,b);const a1=(r,C,Y,o1)=>{const n1=i(r,e+.5265,C,Y-.21,1.053,o1-.14,k);n1.visible=!1,n1.userData.fittings=!0,c1.island(F,f*r,e,C,a,!1,{add:d,shade:g,board:P,monitor:y1,solid:n1}),g(f*r,e,C,Y*1.6,o1*2)};if(E){const r=v?32.92:27.08,C=a*6.99,Y=i(r,e+1.08,C,.88,2.16,2.42,M);Y.visible=!1,Y.userData.fittings=!0,c1.rack(F,f*r,e,C,v?-1:1,Y),g(f*r,e,C,2.42,3.95)}else a1(v?32.02:27.98,a*7.03,A?3.58:3.14,A?.87:1.38);for(const r of[d1,W])for(const C of[-1,1]){const Y=v?38.92:29.91,o1=v?30.09:22.08;o((o1+Y)*.5,e+.013,a*(r+1.28*C),Y-o1,.004,.026,q);for(const n1 of[.18,.34])for(const E1 of[o1+n1,Y-n1])o(E1,e+.016,a*(r+1.28*C),.062,.003,.119,l)}for(let r=0;r<7;r++)o(R,e+2.98-r*.103,a*14.056,6.82,.026,.13,b).rotation.x=a*.22;const k1=N+(n+1)+"0"+(z+1);P(k1+"   "+F,f*(v?32:28.2),e+1.72,K-a*.166,1.97,.28,"#292426","#efdbb8",a>0?Math.PI:0)}}for(const a of[24.4,36.98])o(a,e+3.44,0,1.91,.15,.29,M),o(a,e+3.35,0,1.76,.032,.17,J);for(let a of[-1,1]){for(let w of[23.33,29.08,31.11,37.75])o(w,e+.007,a*8.14,w<24||w>37?1.71:1.28,.009,12.5,G),o(w+(w<24||w>30&&w<36?1:-1)*(w<24||w>37?.84:.63),e+.0105,a*8.14,.034,.0021,12.5,Z);for(let w of[24,28,32,37]){o(w,e+3.51,a*9.33,2.81,.08,.241,G);for(let e1 of[-.81,.81])t(f*(w+e1),e+3.461,a*9.33,.065,.018,Q)}}O.landing(f,e),P(n?"02    /    ADMIN":"01    /    LOBBY",f*(46-.152),e+2.731,0,1.22,.217,null,"#ebcb8a",-f*Math.PI/2)}}}function T1(O,B,H){const S=document.createElement("canvas"),j=document.getElementById("hud");S.id="radar",S.width=S.height=420,j.append(S);const t=S.getContext("2d"),P=[0,4].map(g=>{const I=document.createElement("canvas");I.width=1840,I.height=580;const d=I.getContext("2d");if(d.translate(920,290),d.scale(20,20),d.fillStyle="#465662",d.fillRect(-46,-14.5,92,29),g){d.fillStyle="#141d28",d.fillRect(-9,-14.5,18,29),d.fillStyle="#536674";for(const c of[-1,1])d.fillRect(-9,c*5.44-2.18,18,4.36)}d.fillStyle="#90a2a4";for(const c of[-1,1]){for(const h of[-1,1])for(let p=0;p<16;p++)d.fillRect(h*(1+p*.5),10.95*c-1.5,.21,3);for(let h=0;h<16;h++)d.fillRect(c*(27+h*.5),-1.67,.21,3.34)}for(const c of[...O,...B]){const h=c.userData?.bounds||c;c.userData?.pane!=null||c.userData?.step||h.max.y<g+.24||h.min.y>g+1.64||(d.fillStyle=h.max.y<g+1.65?"#82939e":"#b7c8ce",d.fillRect(h.min.x,h.min.z,Math.max(h.max.x-h.min.x,.15),Math.max(h.max.z-h.min.z,.15)))}return I});return(g,I)=>{const d=+(g.pos.y>2.8);t.clearRect(0,0,420,420),t.save(),t.translate(210,210),t.fillStyle="#091420",t.beginPath(),t.arc(0,0,207,0,Math.PI*2),t.fill(),t.clip(),t.rotate(g.yaw),t.drawImage(P[d],-(46+g.pos.x)*20,-290-g.pos.z*20),d&&H?.plot((h,p,T,u)=>{t.fillStyle="#72e7ed",t.fillRect(20*(h-g.pos.x-T*.5),20*(p-g.pos.z-u*.5),20*T,20*u)});for(const h of I){if(!h.ally||!h.packet||!h.hp||g.veil||h.veil)continue;const[p,T,u]=h.packet.pos;+(T>2.8)===d&&(t.fillStyle="#6ce6ff",t.beginPath(),t.arc((p-g.pos.x)*20,(u-g.pos.z)*20,10,0,Math.PI*2),t.fill())}t.fillStyle="#f5faff",t.font="700 28px Arial",t.textAlign="center",t.fillText("N",0,-171),t.rotate(-g.yaw),t.lineWidth=2,t.strokeStyle="#e3f3ffa1";for(const h of[100,204])t.beginPath(),t.arc(0,0,h,0,2*Math.PI),t.stroke();const c=t.createRadialGradient(0,0,1,0,0,190);c.addColorStop(0,"#c1fcff95"),c.addColorStop(1,"#aeefff00"),t.beginPath(),t.moveTo(0,0),t.arc(0,0,190,-2.22,-.92),t.fillStyle=c,t.fill(),t.fillStyle="#d7fff6",t.strokeStyle="#0f3738",t.lineWidth=3,t.beginPath(),t.moveTo(0,-25),t.lineTo(16,17),t.lineTo(0,10),t.lineTo(-16,17),t.closePath(),t.fill(),t.stroke(),t.restore()}}function w1(O,B,H){const S=document.createElement("canvas"),j=1824;S.width=j,S.height=684,S.id="officeMap",S.style.cssText="position:absolute;width:min(91vw,155vh);height:auto;left:50%;top:47%;transform:translate(-50%,-50%);border:1px solid #72bfc994;box-shadow:0 18px 60px #0009;pointer-events:none",S.hidden=!0,document.getElementById("hud").append(S);const t=S.getContext("2d"),P=c=>j*.5+c*19,g=c=>346+c*19;function I(c,h,p,T,u){t.fillStyle=u,t.fillRect(P(c-p/2),g(h-T/2),p*19,T*19)}function d(c,h,p,T=21,u="#ebfaff"){t.fillStyle=u,t.font="600 "+T+'px "Microsoft YaHei",Arial',t.textAlign="center",t.textBaseline="middle",t.fillText(c,P(h),g(p))}return(c,h)=>{if(S.hidden=!h,!h)return;const p=+(c.pos.y>=2.8),T=p*4;if(t.fillStyle="#09131fee",t.fillRect(0,0,j,684),I(0,0,92,29,"#273b4b"),p){I(0,0,18,29,"#0b1722");for(const u of[-1,1])I(0,u*5.44,18,4.36,"#385364")}for(const u of[-1,1]){I(u*68/2,0,24,29,u>0?"#50382e":"#124255"),I(u*31,0,8,3.32,"#64788a");for(const b of[-1,1])I(u*5,b*10.95,8,3,"#64788a")}for(const u of[...O,...B]){const b=u.userData?.bounds||u;if(u.userData?.pane!=null||u.userData?.step||b.max.y<T+.24||b.min.y>T+1.64)continue;const M=b.max.x-b.min.x,X=b.max.z-b.min.z;I(b.min.x+M/2,b.min.z+X/2,Math.max(.13,M),Math.max(.13,X),b.max.y<T+1.65?"#668195":"#b7cedb")}for(const u of[-1,1]){if(d(u>0?"E   /   东楼":"W   /   西楼",u*27,-16.32,27,u>0?"#ffb277":"#68f2fc"),d("楼梯",31*u,0,19),d(p?"后厅":"回廊",43.9*u,0,17),d("前厅",17*u,-13.31,17),p)for(let b=0;b<3;b++){const M=g1(u<0?1:2,b);d("◆",M.x,M.z,14,"#ffe198")}for(const b of[-1,1]){d("楼梯",u*5,b*10.95,18);for(const M of[0,1]){const X=u*(M?34.5:26),V=b*6.35;I(X,V,6.4,1.43,"#071420d9"),d(f1[p][+(u>0)][(b>0?2:0)+M],X,V,18)}}}d("双塔行政区   /   0"+(1+p)+" F",0,-16.35,27),d(p?"北连桥":"能源大厅",0,p?-5.44:0),p&&d("南连桥",0,5.44),p&&H?.plot((u,b,M,X)=>I(u,b,M,X,"#72e7ed")),d("↑ 北     ·     亮色为墙体"+(p?"     ·     水蓝为玻璃     ·     ◆ 复活点":"")+"     ·     松开 TAB 返回",0,16.24,19,"#a7bbc6"),t.save(),t.translate(P(c.pos.x),g(c.pos.z)),t.rotate(-c.yaw),t.fillStyle="#a1fff1",t.strokeStyle="#062f3c",t.lineWidth=3,t.beginPath(),t.moveTo(0,-20),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath(),t.stroke(),t.fill(),t.restore()}}return{edge:46,limit:45.64,piers:I1,names:f1,zone:R1,construct:v1,guide:w1,radar:T1,spawn:g1}})();
;
window.Gallery=({T:g,b:s,add:R,paint:c,link:_,shade:V,alloy:u,board:G,dark:T,metal:b,soft:fe,wall:q,atrium:I})=>{const y=Math.PI,m=[-1,1];let L=3131;const p=()=>(L=Math.imul(L,16807)>>>0)/4294967296,d=u("#d4a261",.76,.27),v=u("#63372b",.07,.37),M=u("#262429",.34,.35),x=u("#d4c6ad",.15,.32),Y=u("#30251e",.01,.9),C=new g.MeshBasicMaterial({color:new g.Color(2.4,1.86,1.21)}),O=c("smoked walnut",512,512,(e,f,l)=>{e.fillStyle="#f1d6c6",e.fillRect(0,0,f,l);for(let t=0;t<1450;t++){const o=p()*f;e.lineWidth=p()*3,e.strokeStyle="rgba(36,14,3,"+p()*.16+")",e.beginPath();for(let a=0;a<=l;a+=8)e.lineTo(o+5*Math.sin(a*.007+o*.009)+1.8*Math.sin(o*.025+a*.029)+p(),a);e.stroke()}});v.map=v.bumpMap=O,v.bumpScale=.003;const h=c("limestone / vein",1024,1024,(e,f,l)=>{e.fillStyle="#e1deda",e.fillRect(0,0,f,l);for(let t=4;t<=512;t*=2){const o=document.createElement("canvas");o.width=o.height=t;const a=o.getContext("2d");for(let n=0;n<t;n++)for(let i=0;i<t;i++)a.fillStyle="rgba(90,68,51,"+p()**3*.064+")",a.fillRect(n,i,1,1);e.drawImage(o,0,0,f,l)}for(let t=0;t<62;t++){let o=p()*1600-700,a=p()*l;for(let n=0;n<135;n++){const i=o+p()*11,r=a+p()*6-1.3+3*Math.sin(n*.25);e.strokeStyle="rgba(106,85,61,"+p()*.17+")",e.lineWidth=p()*2,e.beginPath(),e.moveTo(o,a),e.lineTo(i,r),e.stroke(),o=i,a=r}}for(let t=0;t<35e3;t++)e.fillStyle=p()<.5?"#33251816":"#fcfaf320",e.fillRect(p()*f,p()*l,2,1);e.lineWidth=2,e.strokeStyle="#4a4037",e.strokeRect(0,0,f,l),e.strokeStyle="#ffffff66",e.strokeRect(2,2,f-4,l-4)});h.wrapS=h.wrapT=g.RepeatWrapping,x.bumpMap=x.map=h,x.bumpScale=.005;function H(e,f,l,t=1){I.pot(e,f,l,t),V(e,f,l,t*1.52,t*1.52)}function K(e){const f=10.01*e,l=2.17*e;q(f,4.81,l,.32,1.62,2.18,x),I.planter(f,l),V(f,4,l,2.4,4.15)}const U=c("distance / cloud inversion",2048,512,(e,f,l)=>{const t=e.createLinearGradient(0,0,0,l);["#7895ae","#c2d6da","#fcf5df","#c0ccd1"].forEach((o,a)=>t.addColorStop(a/3,o)),e.fillStyle=t,e.fillRect(0,0,f,l);for(let o=0;o<180;o++){const a=p()*f,n=p()*320;e.fillStyle="#fffaf013",e.beginPath(),e.ellipse(a,n,p()*198,p()*12,0,0,y*2),e.fill()}for(let o=0;o<6;o++){e.fillStyle=["#b4c4cc","#a4b9c7","#8ba4af","#76919e","#647b8b","#485964"][o],e.beginPath(),e.moveTo(0,l);let a=0;for(let n=0;n<=f;n+=2)a=a*.93+p()*7-3.5,e.lineTo(n,282+o*47+Math.sin(n*.008+o*13)*47+Math.sin(n*.026+o)*22+Math.sin(n*.002+o)*51+a);e.lineTo(f,l),e.fill()}for(let o=0;o<23;o++){const a=p()*f,n=9+p()*43,i=l-p()**2*184;e.fillStyle="#536571",e.fillRect(a,i,n,220),e.fillStyle="#a1abb0",e.fillRect(a+2,i,n*.29,220);for(let r=i+4;r<l;r+=5)e.fillStyle="#cedfd745",e.fillRect(a+1,r,n-1,2)}}),N=c("Towers / east ridge",2048,512,(e,f,l)=>{let t=0;for(;t<f;){const o=17+p()*65,a=130+p()*191,n=o*(.2+p()*.23);e.fillStyle="#445968",e.fillRect(t+n,a-5,o*.45,9),p()<.5&&e.fillRect(t+n+5,a-21,1,23),e.fillStyle=p()>.5?"#8c9fa6":"#6d848f",e.fillRect(t,a,o,l),e.fillStyle="#495e71",e.fillRect(t+n,a,o-n,l);for(let i=a+5;i<l;i+=5)e.fillStyle="#e6e8dd71",e.fillRect(t,i,n,1.6),e.fillStyle="#aac4d03a",e.fillRect(t+n,i,o-n,1.5),p()<.33&&(e.fillStyle="#ffe7b2aa",e.fillRect(t+n+2,i,3,2));for(let i=n+1;i<o;i+=7)e.fillStyle="#1f3f5042",e.fillRect(t+i,a,1.2,l);t+=o+p()*87}});N.wrapS=U.wrapS=g.MirroredRepeatWrapping;const j=new g.MeshBasicMaterial({map:U});j.customProgramCacheKey=()=>"distance10",j.onBeforeCompile=e=>{e.uniforms.city={value:N},e.vertexShader=`varying vec3 pane;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 pane=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`uniform sampler2D city; varying vec3 pane;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec3 ray=normalize(pane-cameraPosition);
      float heading=atan(ray.x,abs(ray.z))*.41+sign(ray.z)*.42;
      float y=ray.y;
      vec2 farUV=vec2(heading+pane.x*.0012,.234+y*.69+.003*pane.y);
      vec2 nearUV=vec2(heading*1.46+pane.x*.008,.245+y*1.52+.019*pane.y);
      vec3 farView=texture2D(map,farUV).rgb;
      vec4 nearView=texture2D(city,nearUV);
      vec3 haze=mix(vec3(.57,.72,.84),vec3(1.,.82,.58),smoothstep(.22,.96,-ray.x));
      vec3 viewColor=mix(farView,mix(nearView.rgb,haze,.175),nearView.a*.91);
      float sunDisk=pow(max(dot(ray,normalize(vec3(-.83,.22,-.51))),0.),34.);
      float glancing=pow(1.-abs(ray.z),3.);
      float frameShade=smoothstep(0.,.082,min(vMapUv.y,1.-vMapUv.y));
      vec2 reflectUV=pane.xy+ray.xy*3.;
      float strip=smoothstep(.91,.99,cos(reflectUV.y*1.65))*smoothstep(.25,.85,cos(reflectUV.x*.91));
      diffuseColor.rgb=(viewColor*vec3(1.19,1.36,1.51)+sunDisk*vec3(.87,.69,.45))*(.79+.21*frameShade);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.21,.26),glancing*.66)+strip*vec3(.18,.16,.11);
    `)};function w(e,f,l,t,o,a){const n=new g.PlaneGeometry(t,o),i=R(n,j,e,f,l);i.rotation.y=a>0?y:0;for(let r=-2;r<=2;r++)s(e+r*t*.195,f,l-a*.042,.044,o,.06,T);for(let r of m)s(e+r*t*.473,f,l-a*.09,t*.055,o,.18,v),s(e+r*t*.439,f,l-a*.13,.049,o,.16,d)}const X=c("cleft basalt",1536,384,(e,f,l)=>{e.fillStyle="#565150",e.fillRect(0,0,f,l);const t=Array.from({length:8},(n,i)=>Array.from({length:19},(r,S)=>[93*S-54+p()*52,72*i-59+p()*45]));function o(n,i,r){const S=52+Math.floor(p()*38);e.fillStyle="rgb("+S+","+(S+1)+","+(S+3)+")",e.strokeStyle="#9a9390",e.beginPath(),e.moveTo(...n),e.lineTo(...i),e.lineTo(...r),e.closePath(),e.fill(),e.stroke()}for(let n=1;n<8;n++)for(let i=1;i<19;i++){const r=t[n-1],S=t[n];o(r[i-1],r[i],S[i]),o(S[i-1],r[i-1],S[i])}e.globalAlpha=.22,e.drawImage(h.image,0,0,f,l);const a=e.createLinearGradient(0,0,0,l);a.addColorStop(0,"#110f0fe6"),a.addColorStop(.51,"#14131317"),a.addColorStop(1,"#251e1d99"),e.globalAlpha=1,e.fillStyle=a,e.fillRect(0,0,f,l)}),A=u("#ffffff",.21,.46);A.map=A.bumpMap=X,A.bumpScale=.006;function z(e){const f=-e*y*.5;s(e*14.26,8.47,0,.12,2.39,9.89,A);for(let l of m)s(14.18*e,8.47+l*1.15,0,.088,.041,9.93,d),s(14.16*e,8.44,l*4.88,.09,2.34,.045,d);for(let l=0;l<5;l++){const t=new g.Shape,o=l*.335-.7,a=.73-Math.abs(l-2)*.144;t.moveTo(o,-.36),t.lineTo(o+.24,-.36),t.lineTo(o+.64,a-.36),t.lineTo(o+.4,a-.36),t.closePath();const n=R(new g.ExtrudeGeometry(t,{depth:.078,bevelSegments:2,bevelThickness:.013,bevelSize:.014}),d,14.173*e,8.6,.27*e);n.rotation.y=f}G(e===1?"E A S T    /    0 2":"W E S T    /    0 1",e*14.115,8.4,-e*2.91,2.08,.35,null,"#efcf96",f),G("R I D G E L I N E",e*14.11,8.01,0,2.55,.233,null,"#fff0cf",f),G("A D M I N    C E N T R E",e*14.11,8.4,e*2.9,2.77,.29,null,"#efcf96",f)}const W=[0,1].map(e=>{const f=c("summit "+e,1536,640,(l,t,o)=>{const a=l.createLinearGradient(0,0,t,o);a.addColorStop(0,"#030911"),a.addColorStop(.66,e?"#502222":"#153646"),a.addColorStop(1,"#080d18"),l.fillStyle=a,l.fillRect(0,0,t,o);const n=e?"#ffad6d":"#93deec";for(let i=0;i<1900;i++)l.fillStyle="#d4f5ff64",l.fillRect(p()*t,p()*o,p()*2,p()*2);for(let i=0;i<6;i++)l.beginPath(),l.arc(994,250,115+i*37,0,y*2),l.strokeStyle=n,l.globalAlpha=.56-i*.09,l.lineWidth=i?1:3,l.stroke();for(let i=0;i<111;i++){l.beginPath();for(let r=0;r<=t;r+=4){const S=i*.04,k=r*.006,ae=110+235*Math.exp(-((r-987)**2)/62e3)+36*Math.sin(k*3+S)+11*Math.sin(k*8-S)+6*Math.cos(k*17+S);l.lineTo(r,515+i*2-ae*(.57+.43*Math.sin(k*.22+S))+5*Math.sin(21*k-3*S))}l.globalAlpha=.89-i*.0062,l.strokeStyle=n,l.lineWidth=i%6?1:2.5,l.stroke()}l.globalAlpha=1,l.fillStyle="#eef1e9",l.font="600 56px Arial",l.fillText("R I D G E L I N E",72,143),l.font="25px Consolas",l.fillStyle=n,l.fillText(e?"07    /    ARCHIVE    +    SYSTEMS":"07    /    ELEVATION    +    SURVEY",76,202),l.fillRect(74,252,42,3),l.fillText("N   28°  05′     E   86°  55′",75,309);for(let i=0;i<100;i++)l.fillRect(76+i*14,575,1,i%5?6:13);for(let i=0;i<o;i+=4)l.fillStyle="#00081332",l.fillRect(0,i,t,1)});return new g.MeshBasicMaterial({map:f,toneMapped:!1})}),F=c("Transit",512,256,(e,f,l)=>{e.fillStyle="#e3dfd1",e.fillRect(0,0,f,l),e.fillStyle="#1c2426",e.font="bold 55px Consolas",e.fillText("RL  //  07",24,63),e.font="22px Consolas",e.fillText("TRANSIT    102-3786",24,99);for(let t=25;t<485;t+=4)e.fillRect(t,133,1+p()*3,69),t+=Math.floor(p()*4);e.fillText("RLG 32A  5438   /  04",24,234),e.fillStyle="#b65a21",e.fillRect(407,0,105,115)}),D=u("#fafafa",.01,.67);D.map=F;function J(e,f,l,t,o,a){for(let n of m){const i=e+n*(t*.5+.013);s(i,f+o*.51,l,.04,o*.84,a*.91,M);for(let r of m){s(i+n*.021,f+o*.51,l+a*.31*r,.041,o*.83,a*.16,b),s(i+n*.036,f+o*.51,l+a*.31*r,.023,o*.63,a*.105,T);for(let S of m)s(i+n*.053,f+o*(.51+S*.26),l+a*.31*r,.008,.036,.027,d)}s(i+n*.022,f+o*.51,l,.023,o*.8,a*.398,v),s(i+n*.038,f+o*.59,l,.027,o*.36,a*.39,T),s(i+n*.059,f+o*.62,l,.03,.034,a*.29,b);for(let r of m)s(i+n*.048,f+o*.59,l+r*a*.14,.038,.081,.027,b);R(new g.PlaneGeometry(a*.32,a*.16),D,i+n*.043,f+o*.267,l).rotation.y=n*y*.5;for(let r=0;r<5;r++)s(e+t*(r-2)*.15,f+o+.012,l,t*.086,.024,a*.76,T)}}const Q=c("Contour relief",1024,512,(e,f,l)=>{const t=e.createLinearGradient(0,0,f,l);t.addColorStop(0,"#242527"),t.addColorStop(.52,"#3f4343"),t.addColorStop(1,"#12171a"),e.fillStyle=t,e.fillRect(0,0,f,l),e.globalAlpha=.11,e.drawImage(h.image,0,0,f,l),e.globalAlpha=1;for(let a=0;a<70;a++){const n=16+a*10;e.beginPath();for(let i=0;i<=300;i++){const r=y*2*i/300,S=n*(.98+.09*Math.sin(r*7+a*.04)+.055*Math.cos(13*r)+.025*Math.sin(r*23-a*.07))+.018*n*Math.sin(39*r);e.lineTo(782+S*Math.cos(r)*1.38,158+S*Math.sin(r))}e.strokeStyle=a%6?"#a897755e":"#dbc08b",e.lineWidth=a%6?1:2.3,e.stroke()}const o=e.createLinearGradient(0,0,720,0);o.addColorStop(0,"#0e1318"),o.addColorStop(.45,"#0e1318b0"),o.addColorStop(1,"#0e131800"),e.fillStyle=o,e.fillRect(0,0,f,l),e.fillStyle="#e8dcb9",e.font="bold 38px Arial",e.fillText("R I D G E L I N E",66,227),e.fillRect(68,264,55,3),e.font="21px Consolas",e.fillText("07   /   CENTRAL ATRIUM",68,313);for(let a of[-1,1])e.fillRect(782+a*18-7,157,14,2),e.fillRect(781,158+a*18-7,2,14)}),E=u("#eee0cd",.38,.31);E.map=E.bumpMap=Q,E.bumpScale=.005;const Z=c("Access",256,512,(e,f,l)=>{e.fillStyle="#090e13",e.fillRect(0,0,f,l),e.fillStyle="#caf2e6",e.font="bold 31px Consolas",e.fillText("ACCESS",25,58),e.fillStyle="#60edbf",e.fillRect(26,81,199,6);for(let t=0;t<12;t++)e.fillStyle="#283337",e.fillRect(25+t%3*72,121+Math.floor(t/3)*59,58,46),e.fillStyle="#d6dbd8",e.fillText("123456789*0#"[t],44+t%3*72,154+Math.floor(t/3)*59);e.strokeStyle="#82e2c7",e.lineWidth=6;for(let t=0;t<3;t++)e.beginPath(),e.arc(109,428,18+t*15,-1,1),e.stroke()}),$=new g.MeshBasicMaterial({map:Z}),B=c("Atrium eclipse",768,1024,(e,f,l)=>{const t=e.createLinearGradient(0,0,0,l);t.addColorStop(0,"#1b2836"),t.addColorStop(.55,"#537789"),t.addColorStop(1,"#09121a"),e.fillStyle=t,e.fillRect(0,0,f,l);for(let o=0;o<16;o++)e.beginPath(),e.arc(380,437,167+o*15,0,y*2),e.lineWidth=o===0?4:1,e.strokeStyle="#e1c797aa",e.stroke();e.fillStyle="#e0bb82",e.beginPath(),e.arc(380,437,148,0,y*2),e.fill();for(let o=0;o<8;o++){e.fillStyle=["#76939e","#688892","#4e6a7b","#425666","#354c57","#253842","#142935","#0e1d27"][o],e.beginPath(),e.moveTo(0,l);for(let a=0;a<=f;a++){const n=y*a/f;e.lineTo(a,420+o*66+112*Math.cos(n*2+1.73*o)+19*Math.sin(n*8+o*3)+9*Math.sin(n*28)+p()*4)}e.lineTo(f,l),e.closePath(),e.fill()}e.globalAlpha=.12,e.drawImage(h.image,0,0,f,l),e.globalAlpha=1,e.fillStyle="#f9e7c7",e.font="bold 38px Arial",e.fillText("S  U  M  M  I  T",65,916),e.font="22px Consolas",e.fillText("NEXUS   /   RESIDENCY   07",67,959)}),P=u("#ffffff",.14,.45);P.map=B,P.emissiveMap=B,P.emissive.set("#987a58");function ee(e,f){const l=-e*y/2;s(45.94*e,f+1.78,0,.1,3.54,1.64,M);const t=R(new g.PlaneGeometry(1.42,1.89),P,45.87*e,f+1.43,0);t.rotation.y=l;for(let o of m)s(e*45.856,f+1.43,o*.718,.026,1.92,.019,d),s(e*45.856,f+1.43+.95*o,0,.026,.019,1.45,d),s(e*45.817,f+1.82,o*.771,.023,3.28,.012,C);for(let o of m)for(const a of[24.12,37.12]){const n=a+(a<30?1.82:-1.82);s(e*n,f+1.27,o*1.675,.244,.462,.065,M);const i=R(new g.PlaneGeometry(.17,.34),$,e*n,f+1.27,o*1.634);i.rotation.y=o===1?y:0,s(e*n,f+1.085,o*1.63,.16,.01,.012,C);for(const r of m)s(e*(a+r*1.644),f+1.34,o*1.665,.029,2.66,.053,d),s(e*(a+r*1.623),f+.13,o*1.632,.07,.26,.09,b)}}function le(e){const f=10.01*e,l=2.17*e;for(let t of m){s(f+t*.165,4.887,l-e*.17,.018,.803,1.448,M);const o=R(new g.PlaneGeometry(1.4,.759),E,f+t*.176,4.887,l-e*.17);o.rotation.y=t*y/2;for(let a of m)s(f+t*.175,4.887+a*.393,l-e*.17,.024,.018,1.452,d),s(f+t*.175,4.887,l-e*.17+a*.72,.024,.79,.016,d)}if(e===1)for(let t of m)for(let o=-3;o<3;o++){const a=o*6.48+3.24;s(a,6.47,t*14,5.82,.045,.25,d),s(a,6.38,t*13.855,5.79,.021,.042,C);for(let n=0;n<13;n++)s(a+(n-6)*.44,6.09,t*14.29,.356,.33,.087,v)}}function te(e,f){const l=13.64*f;s(e,6.55,l,5.68,.24,.58,M),s(e,6.62,l-.298*f,5.69,.033,.024,d),s(e,6.419,l-.261*f,5.54,.017,.042,C),s(e,6.674,l,5.51,.038,.49,Y),I.garden(e,l,f);for(let t of m)s(e+t*2.78,6.51,l,.036,.33,.62,d),_([e+t*2.78,6.34,l-.28*f],[e+t*2.78,5.88,l+.39*f],.036,d)}function oe(){for(const e of m){K(e),z(e),le(e),s(14.26*e,5.6,0,.057,3.17,2.66,v);for(let l=-5;l<=5;l++)s(14.217*e,5.64,.218*l,.021,3.08,.026,M);s(14.15*e,5.65,0,.093,1.13,2.42,M);const f=R(new g.PlaneGeometry(2.38,1.014),W[+(e>0)],14.09*e,5.65,0);f.rotation.y=-e*y/2;for(let l of[4.15,7.12])s(e*14.17,l,0,.085,.035,2.66,d);for(const l of m)for(const[t,o]of NexusOffices.piers){const a=l*o;s(t*e,6.03,a,.7,11.95,.704,v);for(let n of m)s(t*e+n*.337,6.1,a,.057,11.97,.724,d),s(t*e,6.1,a+n*.371,.042,11.97,.042,d)}for(let l=-3;l<3;l++){const t=l*6.48+3.24;w(t,8.07,14.157*e,5.75,2.87,e),te(t,e)}for(let l of m){s(e*15.98,4.003,l*5.44,13.86,.004,2.99,M);for(let t of m)s(e*15.98,4.008,l*5.44+t*1.5,13.86,.008,.037,d);s(0,4.004,e*5.44+l*1.66,17.99,.004,.691,M),s(0,4.011,e*5.44+l*1.31,17.99,.008,.045,d)}}}return{gold:d,walnut:v,ink:M,ivory:x,led:C,mineral:h,palm:H,media:W,vista:w,court:oe,casework:J,landing:ee}};
;
window.HubShadows42=(t,n,e,m,x)=>{const z=e.capabilities.maxTextureSize,s=Math.min(1536,z),h=new t.DepthTexture(s,s,t.UnsignedIntType);h.minFilter=h.magFilter=t.NearestFilter;const L=new t.WebGLRenderTarget(s,s,{depthTexture:h,minFilter:t.NearestFilter,magFilter:t.NearestFilter,stencilBuffer:!1}),l=19.5,w=2*l/s,i=new t.OrthographicCamera(-l,l,l,-l,.15,48),b=new t.Vector3(-.428,1,-.311).normalize();i.layers.set(4),i.position.copy(b),i.lookAt(0,0,0),i.updateMatrixWorld(!0);const F=new t.Vector3().setFromMatrixColumn(i.matrixWorld,0),V=new t.Vector3().setFromMatrixColumn(i.matrixWorld,1),u=new t.Vector3,p=new t.Vector3,v=new t.MeshDepthMaterial({depthPacking:t.BasicDepthPacking,side:t.DoubleSide});v.colorWrite=!1;const M=new t.Matrix4,g={actor42:{value:h},toActor42:{value:M},contact42:{value:0},delta42:{value:1/s}},y=new Set;function W(a){y.add(a),a.traverse(r=>{(r.isLOD||r.isSkinnedMesh||r.isMesh&&r.castShadow&&!r.material.transparent)&&r.layers.enable(4)})}function D(a){y.delete(a)}function R(){g.contact42.value=0;let a=!1;for(const d of y)if(d.parent&&d.visible&&d.position.distanceToSquared(x.position)<1370){a=!0;break}if(!a)return;x.getWorldDirection(p),p.y=0,p.lengthSq()>.003&&p.normalize(),u.copy(x.position).addScaledVector(p,11.15),u.y=2.7;for(const d of[F,V]){const k=d.dot(u);u.addScaledVector(d,Math.round(k/w)*w-k)}i.position.copy(u).addScaledVector(b,23.53),i.updateMatrixWorld(!0),M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);const r=e.getRenderTarget(),c=e.shadowMap.enabled,o=n.overrideMaterial,f=e.autoClear,P=n.background;try{n.background=null,n.overrideMaterial=v,e.autoClear=!0,e.shadowMap.enabled=!1,e.setRenderTarget(L),e.render(n,i),g.contact42.value=1}finally{e.setRenderTarget(r),e.shadowMap.enabled=c,n.overrideMaterial=o,n.background=P,e.autoClear=f}}const B=`
    uniform sampler2D actor42;
    uniform mat4 toActor42;
    uniform float contact42,delta42;
    float movingShade42(vec3 p,vec3 n){
      if(contact42<.5||n.y<.23)return 1.;
      vec3 coord=(toActor42*vec4(p,1.)).xyz*.5+.5;
      vec2 border=min(coord.xy,1.-coord.xy);
      float w=smoothstep(.0,.077,min(border.x,border.y));
      if(w<.001)return 1.;
      // The lower limit offsets the receiving surface. The upper one
      // disables a cast from the other deck and softens airborne shadows.
      vec2 dx=vec2(1.41,0.)*delta42,dy=dx.yx;
      vec4 z=vec4(textureLod(actor42,coord.xy-dx,0.).r,
        textureLod(actor42,coord.xy+dx,0.).r,textureLod(actor42,coord.xy-dy,0.).r,
        textureLod(actor42,coord.xy+dy,0.).r);
      vec4 gap=47.85*(coord.z-z);
      vec4 block=smoothstep(.003,.069,gap)*(1.-smoothstep(1.87,3.042,gap));
      float middle=47.85*(coord.z-textureLod(actor42,coord.xy,0.).r);
      float alpha=smoothstep(.002,.045,middle)*(1.-smoothstep(1.89,3.,middle));
      float weight=.269*alpha+.181*dot(block,vec4(1.));
      return 1.-w*weight*.493*smoothstep(.23,.626,n.y);
    }
  `;function C(a,r="facadeP",c="facadeN"){Object.assign(a.uniforms,g),a.fragmentShader=B+a.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=movingShade42("+r+","+c+`);
#include <opaque_fragment>`)}function A(){for(const o of n.children){if(o.isLight){o.layers.enable(3);continue}if(!o.isMesh||o.isInstancedMesh||!o.visible)continue;o.geometry.boundingBox||o.geometry.computeBoundingBox();const f=o.geometry.boundingBox;f.max.y*o.scale.y+o.position.y<4.026||f.max.y-f.min.y<.221&&!o.material.isMeshBasicMaterial||o.layers.enable(3)}const a=e.getRenderTarget(),r=new t.WebGLRenderTarget(2,2),c=new t.PerspectiveCamera(8,1,.01,.02);c.position.set(0,31,0),c.lookAt(0,34,0),m.shadow.autoUpdate=!1,m.shadow.needsUpdate=!0;try{e.setRenderTarget(r),e.render(n,c),m.shadow.map||(m.shadow.autoUpdate=!0)}finally{e.setRenderTarget(a),r.dispose()}}const S={add:W,release:D,cast:R,receive:C,bake:A,contact:g.contact42};return n.userData.hubShadows=S,S};
;
window.Habitat42=async({T:b,scene:L,renderer:Y,sun:_,camera:$})=>{const x=RidgeVenueFiles("pvp");await Promise.all(x.map(RangeModels.resource));const F=await WingFinish42(b,Y,L,_),B=Atrium43({T:b,scene:L,kit:F}),A=[],C=Math.PI;function d(e,a,r,n,i=0,f=1,l=1,u=1,h=0,t=0){A.push([e+"42",a,r,n,i,f,l,u,h,t])}function k(e,a,r,n,i,f){const l=A.length;T(e,a,r,n,i),B.surface(f,A.slice(l))}function T(e,a,r,n,i){if(e!=="档案室"){const l=e==="物资仓库",u=e==="样品库";d(u?"Vault":l?"Cage":"Rack",a,r,n,C*.5);for(const h of[-1,1]){const t=h*C*.5;if(u)for(let c=0;c<2;c++)for(let p=-1;p<=1;p++)d("Carrot",a+h*.233,r+.202+c*.97,n+.766*p,t,1,.999,1);else if(l)for(let c=0;c<4;c++)for(const p of[-1,1]){const D=(c+.5*(p+1)+i+h+4)%3===1?"Marine":"Cargo";d(D,a+h*(.227+.009*Math.cos(c+p*8)),r+.137+c*.502,n+.58*p,t+.023*Math.sin(p+c*3.1+h))}else for(let c=0;c<4;c++)d((e==="数据中心"?c!==1:c===2)?"Routing":"Storage",a+h*.38,r+.147,n+(c-1.5)*.59,t)}return}d("Compactus",a,r,n,C*.5);const f=["Register","Deeds","Folio","Plans","Folio","Deeds","Deeds","Register","Folio","Register","Plans"];for(const l of[-1,1])for(let u=0;u<5;u++)for(let h=-1;h<=1;h++){const t=(u*4+h+1+(i+1)*3+(l+1)*2)%f.length,c=f[t];d(c,a+l*(c==="Plans"?.326:.399),r+.162+u*.393,n-.769*h,l*C*.5)}}const z={前台接待:"Host",主管办公室:"Principal",董事会议室:"Council",医疗站:"Triager",员工餐厅:"Bistro",实验室:"WetBench",设备检修:"Quarry",网络运维:"Dispatch",调度室:"Dispatch",联席办公区:"Dispatch",简报室:"Dispatch"};function tt(e,a,r,n,i,f,l){const u=i<0?C:0,h=(o,s,y,g,M=0,S=1,R=0)=>d(o,a+s*i,r+y,n+g*i,u+M,S,S,S,0,R),t=(o,s,y,g=0,M=1,S=0,R=0)=>h(o,s,1.053+S,y,g,M,R),c=/前台|董事|主管|档案|餐厅/.test(e),p=/医疗|实验|样品/.test(e),D=f?c?"Credenza":p?"ClinicCab":"Utility":z[e];h(D,0,0,0),B.surface(l.solid,[A.at(-1)]);const w=(o,s,y,g=0,M=1,S=e)=>{t(o,s,y,g,M);const R=(P,Z,it,J,lt,O,ht,ut)=>{const K=g+lt,ft=s+M*(Z*Math.cos(g)+J*Math.sin(g)+O*Math.sin(K)),pt=y+M*(J*Math.cos(g)-Z*Math.sin(g)+O*Math.cos(K));l.monitor(P,a+ft*i,r+1.053+it*M,n+pt*i,u+K,ht*M,ut*M)};if(o==="Vitogram")R(5,-.035,.218,0,0,.1956,.351,.233);else if(R(S,0,.366,0,0,.0356,.782,.433),o==="Bank")for(const P of[-1,1])R(P<0?13:0,.775*P,.364,.132,-.343*P,.0356,.649,.375)};if(f){e==="档案室"?(t("Study",.939,-.081,-.46,.91),t("Scribe",.217,.083,-.134),t("Deeds",-.673,.218,.068),t("Folio",-.573,.237,.031,.715,.313)):e==="主管办公室"||e==="董事会议室"?(t("Asphodel",-.873,-.031,.371,.866),t("Scribe",-.043,.108,-.041),t("Study",.924,-.038,-1.214)):e==="物资仓库"?(t("Cargo",.518,.035,-.161),t("Marine",-.53,.089,.036),t("Cargo",-.463,.087,-.024,.87,.4)):e==="样品库"?(t("Carrot",-.703,-.031,-.138,.628),t("Carrot",.733,-.038,.119,.641)):e==="医疗站"?(t("Emergency",.174,.11,.084),t("Drapes",.723,-.11,.18),t("Cylinder",-.673,-.14,-.117)):e==="实验室"?(t("Specimen",-.662,-.17,.13),t("Loupe",.132,.147,.312,.928),t("Carrot",.713,-.061,-.034,.681)):e==="员工餐厅"||e==="前台接待"?(t("Cellar",-.793,-.112,.082,.87),t("Moka",.103,-.073,.027,.782),t("Roast",.794,-.093,-.21,.792)):/简报|办公区|检修/.test(e)?(t("Scribe",-.682,.11,.173,.843),t("Study",-.978,-.163,1.267,.716),w("Display",.483,-.088,-.037,.853,e==="设备检修"?2:14)):(w("Display",-.606,-.079,.113,.8),t("Marine",.639,.016,.085,.816));return}const m=(o,s,y=0,g=!1)=>{h(g?"Guest":"Leather",o,.014,s,(s>0?C:0)+y,1,21.6),l.shade(a+i*o,r+.017,n+i*s,1.03,1.07)};switch(e){case"前台接待":t("Chime",.641,.169,.04,.81),t("Asphodel",-1.282,-.054,.137,.831),t("Scribe",-.612,.006,-.172,.846),m(.16,-.659,.222),l.board("R I D G E L I N E     /     0 7",a,r+.514,n+i*.426,1.627,.173,null,"#f1ddbb",u);break;case"主管办公室":m(-.274,-.876,-.081),m(.499,.858,-.072,!0),m(-.591,.855,.136,!0),t("Study",-1.202,-.244,1.024,.921),t("Scribe",-.363,-.223,C-.05,1.142,.011),t("Asphodel",1.231,.084,2.09,.651),t("Chime",.181,.246,0,.57);break;case"董事会议室":for(const o of[-1,1])for(const s of[-1,0,1])m(s*.839,o*.853+.049*Math.sin(s*7+r+o*3.41),.154*Math.sin(s*3+o)),t("Delegate",s*.834,.249*o,o<0?C:0,.926),(o===s||!s)&&t("Scribe",s*.831,.489*o,.075+(o>0?0:C),.784);break;case"员工餐厅":t("Moka",-.996,-.09,.034,.91),t("Roast",-.362,-.057,.137,.801),t("Vienna",1.01,.001,-.027,.961),t("Chime",.133,.205,0,.791);break;case"医疗站":t("Drapes",-1.399,.049,.134),t("Cylinder",-.845,-.127,.151),w("Vitogram",-.261,.036,-.053,1.051),t("Emergency",.376,.183,-.137,.913),t("Drapes",.981,.137,.084),t("Cylinder",1.425,-.066,.013,.88);break;case"实验室":t("Loupe",-.998,.103,.627,1.19),t("Specimen",-.495,.32,-.056),w("Display",.261,-.126,-.113,.853,7),t("Loupe",1.16,-.12,C+.311),t("Specimen",-.231,-.423,.142,.87),t("Scribe",.98,.306,.165,.76),m(-.75,.821,-.064,!0);break;case"设备检修":t("Servitor",-.791,-.05,.594),t("Cargo",.582,-.254,.184,.913),t("Scribe",.561,.334,.096,.924),t("Marine",1.245,.23,C*.5,.592);break;case"简报室":t("Maquette",0,0);break;case"联席办公区":case"网络运维":for(const o of[-1,1])m(o*.777,.864,.078*o,!0),w("Display",o*.684,-.041,-.129*o,1.039,o===1?e==="网络运维"?13:9:e);t("Scribe",.032,-.314,-.32,.726);break;case"调度室":m(.082,.853,-.024,!0),w("Bank",0,-.151),t("Scribe",-.856,.343,.258);break}}function et(e,a,r,n,i){const f=/主管|董事|前台|档案/.test(e)?"Tapestry":/员工餐厅|检修|仓库/.test(e)?"Loom":"Weave";d(f,a,r,n),d(f,a,r,i,C);const l={前台接待:"Corona",董事会议室:"LibraryLight",主管办公室:"Corona",员工餐厅:"Lustre",档案室:"LibraryLight",联席办公区:"LibraryLight"}[e];l&&d(l,a,r+3.431,n);const u=/实验|医疗|样品/.test(e)?"Pharmacy":/调度|简报|网络/.test(e)?"Compass":/仓库|机房|检修|数据/.test(e)?"Breaker":/餐厅|董事|前台/.test(e)?"Arcade":"Waterline";d(u,Math.sign(a)*(Math.abs(a)>30?32.924:27.578),r+1.748,Math.sign(n)*1.919,n<0?C:0)}const V=new Float32Array(4),W=new Float32Array(4),q=new Float32Array(2),N=new b.Color,v=new b.Color(1,1,1),ot=new b.Color(14872575),st=new b.Color(8884640);let E=1,G=1;function I(e,a,r,n,i){const{width:f,height:l,depth:u,data:h}=e.image,t=i.length;a=Math.max(0,Math.min(f-1.00001,a-.5)),r=Math.max(0,Math.min(l-1.00001,r-.5)),n=Math.max(0,Math.min(u-1.00001,n-.5));const c=a|0,p=r|0,D=n|0,w=a-c,m=r-p,o=n-D;i.fill(0);for(let s=0;s<8;s++){const y=((D+(s>>2))*l+p+(s>>1&1))*f+c+(s&1),g=(s&1?w:1-w)*(s&2?m:1-m)*(s&4?o:1-o)/255;for(let M=0;M<t;M++)i[M]+=g*h[y*t+M]}}function at(e,a,r,n,i){const f=Math.abs(e.x),l=b.MathUtils.smoothstep(f,21.08,22.361),u=(e.x+22.5)*4,h=e.y*4,t=(e.z+15)*4,c=F.data;I(c.chamber43.value,u,h,t,V),I(c.skylight43.value,u,h,t,q),I(c.office42.value,Math.max(.5,(f-21)*4)+(e.x<0?0:72),h,t,W);const p=(1-l)*3.5,D=l*3.336,w=p*V[0]**2+D*W[0]**2,m=p*V[1]**2+D*W[1]**2,o=p*V[2]**2+D*W[2]**2,s=.272*w+.573*m+.155*o,y=(1-l)*(q[0]+.631*q[1]),g=1/Math.max(.31,w,m,o);N.setRGB(w*g,m*g,o*g),v.lerp(N,1-Math.exp(-13.7*i)),E=b.MathUtils.damp(E,.681+.362*Math.min(1.5,s)+.226*y,14.2,i),G=b.MathUtils.damp(G,.698+.433*Math.min(1.28,s)+.213*y,15,i),a.intensity*=E,a.color.lerp(v,.342),r.color.lerp(v,.283),r.intensity*=G,n.intensity*=.381+E*.654,n.color.copy(ot).lerp(v,.467),n.groundColor.copy(st).lerp(v,.156)}let Q=null,H,j,X;function rt(){H=HubVisibility42(b,L),U.mechanics=Hydraulic43(b,$,L),Q=RidgeClusters41(b,L,F,WingLenses,A,{mirror:()=>!1,occluded:H.hidden,cast:e=>!/Register|Deeds|Folio|Plans|Routing|Cargo|Marine|Storage|Carrot/.test(e)}),X=RidgeClusters41(b,L,F,AtriumLenses,B.props,{mirror:()=>!1,occluded:H.hidden,retained:e=>/Drum43|Kingpost43|ArcBeam43|Catwalk43|Flight43|Liana43|Laurel43/.test(e)}),j=Reservoir43(b,L,F,AtriumLenses),delete window.WingLenses,delete window.AtriumLenses}function nt(e){H.choose(e),Q.choose(e),X.choose(e),j.choose(e)}function ct(e){j.animate(e),U.mechanics.frame(e)}const U={atrium:B,rack:k,mount:rt,choose:nt,room:et,island:tt,placements:A,animate:ct,lighting:at,mechanics:null};return L.userData.habitat42=U,U};
;
window.buildArena=({T:l,M:X,scene:u,sun:L,wall:n,b:s,link:C,board:N,rod:G,add:_,paint:O,collider:H,ao:ee,rnd:j,steel:x,dark:g,cement:w,floor:z,metal:c,lamp:y,pi:B})=>{const P=(e,o=.28,i=.39)=>new l.MeshStandardMaterial({color:e,roughness:i,metalness:o,envMapIntensity:.72}),E=e=>new l.MeshBasicMaterial({color:e,toneMapped:!1}),I=E("#bcdfe1"),Y=E("#ffd59a"),W=E("#fff6dd"),te=P("#73939e"),D=P("#413938",.47,.32),M=P("#c09d64",.36,.28),R="#af9059",Z="#e1f6fd",se="#192939",pe="#1c293b",U="#294355",re="#7f4135",he=new l.MeshStandardMaterial({color:"#748989",metalness:.29,roughness:.085,transparent:!0,opacity:.19,depthWrite:!1,side:l.DoubleSide}),ge=W;x=P("#706962",.53,.3),g=P("#28252a",.49,.29),c=P("#a29583",.36,.26),y=W;const le=u.userData.habitat42.atrium,fe=Gallery({T:l,b:s,add:_,paint:O,link:C,shade:q,alloy:P,board:N,dark:g,metal:c,soft:W,wall:n,atrium:le}),{mineral:De,gold:ae,walnut:J,ink:$,ivory:Re,led:ce}=fe;w=P("#e5d6bd",.07,.42),z=P("#c6bcad",.13,.29);for(const e of[z,w])e.map=e.bumpMap=De,e.bumpScale=.004;const ue=O("reflected light",1024,512,(e,o,i)=>{const a=e.createLinearGradient(0,0,o*.3,i);a.addColorStop(0,"#7ca3ac"),a.addColorStop(.36,"#2d576d"),a.addColorStop(.61,"#123146"),a.addColorStop(1,"#52778a"),e.fillStyle=a,e.fillRect(0,0,o,i);for(let t=0;t<18;t++)e.fillStyle=t%4===1?"#ddfeff42":"#05132129",e.fillRect(61*t,0,3+23*j(),i);for(let t=0;t<3;t++)e.fillStyle="#cef6ff5c",e.fillRect(0,38+t*8,o,2);for(let t=0;t<32;t++)e.fillStyle=j()>.35?"#87eaff8e":"#0a192d45",e.fillRect(j()*o,280+j()*165,j()*46,2+j()*3)}),oe=P("#e7faff",.45,.19);oe.map=ue,oe.emissive.set("#405969"),oe.emissiveMap=ue;const je=O("control / transmitted light",1536,512,(e,o,i)=>{const a=e.createLinearGradient(0,0,o*.19,i);["#455c67","#22333c","#324555","#15222e"].forEach((t,r)=>a.addColorStop(r/3,t)),e.fillStyle=a,e.fillRect(0,0,o,i);for(let t=0;t<8;t++){const r=t*219;e.fillStyle="#131b20",e.fillRect(r,0,14,i),e.fillStyle="#b4d2cf35",e.fillRect(r+14,0,5,i)}for(let t=0;t<3;t++){const r=70+t*507;e.shadowBlur=23,e.shadowColor="#fef4dd",e.fillStyle="#ebdec7",e.fillRect(r,61,331,8),e.shadowBlur=0,e.fillStyle="#091322",e.fillRect(r+46,307,314,170);for(let d=0;d<26;d++)e.fillStyle=d%5?"#6298a7":"#efb56a",e.fillRect(r+65+d*6,438,3,-35-27*Math.cos(d*.31+t)-20*Math.sin(d*.74)),d<12&&e.fillRect(r+254,326+d*10,40+34*Math.sin(d*41),3)}for(let t=0;t<31;t++)e.fillStyle="#132128b5",e.fillRect(0,16*t,o,5),e.fillStyle="#ccd7d73c",e.fillRect(0,16*t+5,o,2)}),me=new l.MeshBasicMaterial({map:je});me.onBeforeCompile=e=>{e.vertexShader=`varying vec3 windowPosition;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 windowPosition=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 windowPosition;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec3 ray=normalize(windowPosition-cameraPosition);
      vec2 uv=vMapUv*.87+.065+vec2(.109*ray.z*sign(windowPosition.x),.104*ray.y);
      vec3 glassColor=texture2D(map,uv).rgb;
      float slat=smoothstep(.12,.42,fract(vMapUv.y*31.));
      float mirror=smoothstep(.35,.93,abs(ray.z));
      float fres=pow(1.-abs(ray.x),2.);
      vec2 p=windowPosition.zy+ray.zy*4.2;
      float strip=smoothstep(.87,.98,cos(2.45*p.y-.42*p.x))*smoothstep(.33,.62,cos(p.x));
      vec3 tint=vec3(.12,.171,.196)*(.41+mirror)+strip*vec3(.64,.58,.44);
      diffuseColor.rgb=glassColor*(.56+.32*slat)+tint*(.18+.82*fres);
    `)};const ve=O("diffusion",128,128,e=>{const o=e.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#ffffffc0"),o.addColorStop(.22,"#ffffff54"),o.addColorStop(.6,"#ffffff13"),o.addColorStop(1,"#ffffff00"),e.fillStyle=o,e.fillRect(0,0,128,128)}),Be=[8713983,16757591,14876671].map(e=>new l.MeshBasicMaterial({map:ve,color:e,transparent:!0,blending:l.AdditiveBlending,side:l.DoubleSide,opacity:.32,depthWrite:!1,toneMapped:!1}));function We(e,o,i,a,t,r=2,d=0){const p=_(new l.PlaneGeometry(a,t),Be[r],e,o,i);p.rotation.y=d}const K=e=>e>0?Y:I,ke=Waterline43(l,O,_,u.userData.interior42.params.flow43),b=[-1,1],Fe=new l.MeshBasicMaterial({color:"#ff993c",toneMapped:!1});u.fog=new l.FogExp2("#bdc9d2",.0071),L.position.set(-21,41,-18),L.target.position.set(2,0,2),L.color.set("#fffbf2"),L.intensity=3.48,L.color.set("#ffedd0"),u.children.find(e=>e.isHemisphereLight).intensity=.68,Object.assign(L.shadow.camera,{left:-44,right:44,top:35,bottom:-35,near:.5,far:85}),L.shadow.camera.updateProjectionMatrix();function q(e,o,i,a,t){_(new l.PlaneGeometry(a,t),ee,e,o+.018,i).rotation.x=-B/2}const xe=[],ye=[];function Ae(e,o,i,a,t=!0,r=M){const d=new l.Box3().setFromCenterAndSize(new l.Vector3(e,o+.49,i),new l.Vector3(t?a:.074,.98,t?.074:a));(u.userData.rails??=[]).push(d);const p=t?1:0,f=1-p,m=Math.ceil(a/1.55);for(let h=0;h<=m;h++){const V=a*(h/m-.5);xe.push([e+p*V,o,i+f*V,t?0:Math.PI/2])}s(e,o+.51,i,p*a+.03,.82,f*a+.03,he),s(e,o+.944,i,p*a+.055,.019,f*a+.055,g);for(let h of[.21,1])C([e-p*a*.5,o+h,i-f*a*.5],[e+p*a*.5,o+h,i+f*a*.5],h===1?.044:.024,r);s(e,o+.065,i,p*a+.05,.13,f*a+.05,g)}const be=[];function Ne(e,o,i,a,t){const r=RidgeStudio.part("Exchange20",!0);r.position.set(e,o,i),r.levels[1].distance=14,u.add(r);const d=RidgeStudio.part("Impeller20");u.add(d),d.position.set(e,o,i),d.traverse(v=>{v.isMesh&&(v.castShadow=!1)});const p=Math.sign(e);be.push([d,p]);const f=H(e,o+t*.5,i,a*1.85,t+.08,a*1.85);f.userData.furniture=r,f.userData.skin=1,f.userData.exchange=!0,q(e,o,i,4.1*a,4.1*a);const m=p>0?"#ffd9a2":"#86e0d4",h=O("Thermal exchange "+p,768,384,(v,F,T)=>{const Q=v.createLinearGradient(0,0,F,T);Q.addColorStop(0,"#1b333a"),Q.addColorStop(1,"#0d161a"),v.fillStyle=Q,v.fillRect(0,0,F,T);function k(S,A,de,Ve,_e="#cbd8d7"){v.font="600 "+Ve+'px Consolas, "Microsoft YaHei"',v.fillStyle=_e,v.fillText(S,A,de)}k("HX  /  "+(p>0?"02     EAST":"01     WEST"),31,56,34,m),k("热交换系统",538,56,33),v.fillStyle="#67817f",v.fillRect(31,76,702,3);for(let S=0;S<10;S++)for(let A=0;A<5;A++)v.fillStyle="#3e575a",v.fillRect(318+S*43,137+A*39,4,4);for(let S=0;S<2;S++){v.beginPath(),v.lineWidth=4,v.strokeStyle=S?m:"#66969e";for(let A=0;A<417;A++){const de=213+S*42+30*Math.sin(A*.019+p*1.6)+13*Math.cos(A*.046-S)+4*Math.cos(A*.44);v.lineTo(316+A,de)}v.stroke()}k("FLOW RATE",31,138,24),k("L/s",209,224,29),k(p>0?"47.2":"45.8",26,224,71,m),k("泵组正常",31,301,29,m),k("Δ P     +0.26 bar",319,350,25),v.fillStyle=m,v.fillRect(31,331,245,8)}),V=new l.CylinderGeometry(1.697,1.697,.199,16,1,!0,-.12,.24),ie=new l.MeshStandardMaterial({map:h,roughness:.22,metalness:.34,emissiveMap:h,emissive:16777215,emissiveIntensity:.58});for(let v=0;v<4;v++){const F=new l.Mesh(V,ie);F.position.set(e,o+1.553,i),F.rotation.y=v*B/2,u.add(F)}}function Ge(e,o,i=12){n(e,i/2,o,.64,i,.68,w),ye.push([e,0,o]);for(let a of b)s(e+.34*a,i*.5,o,.07,i,.79,x),s(e,5.16,o+a*.35,.65,.31,.034,M),C([e,9.4,o],[e+a*1.58,11.54,o],.098,x);q(e,0,o,3,2.7)}const we=NexusOffices.edge*2+1;n(0,-.22,0,we,.44,30,z);for(const e of b){const o=16*e,i=e===1?re:U,a=-e*B*.5;n(22.26*e,10.25,0,.52,5.3,29,w),n(0,6.4,14.75*e,we,12.8,.5,w),n(o,3.78,0,14,.44,29,z),s(e*8.97,3.74,0,.17,.46,29,x);for(let t=-3;t<=3;t++)s(o,3.42,4*t,14,.32,.25,x),s(o,3.24,4*t,14,.06,.44,g),s(e*21.89,10.19,4*t,.18,5.1,.23,x),s(o,3.18,4*t+.38,3,.048,.109,y);for(const[t,r]of NexusOffices.piers)for(const d of b)Ge(e*t,d*r);for(let t of b){const r=t*8.36;n(15.25*e,5.88,r,.38,3.76,5.68,w),n(16.88*e,5.86,t*5.72,3.24,3.72,.36,D),n(17.64*e,7.85,r,5.16,.22,6.17,c),le.booth(e,t),ke(e,t),s(e*15.035,5.86,r,.068,3.64,5.62,$),s(e*14.986,6.34,r,.06,1.76,5.32,g);const d=_(new l.PlaneGeometry(5.16,1.59),me,14.95*e,6.34,r);d.rotation.y=a;for(const f of b)s(e*14.895,6.34,r+f*2.608,.127,1.72,.069,ae),s(e*14.92,6.34,r+f*1.32,.081,1.658,.052,g),s(e*14.942,6.34+f*.833,r,.15,.061,5.266,c),s(e*14.937,5.88,r+f*2.725,.098,3.51,.053,J),s(e*14.912,5.84,r+f*2.758,.069,3.36,.021,ce);s(e*14.89,7.264,r,.212,.18,5.39,J),s(e*14.793,7.177,r,.043,.027,5.18,ce),s(e*14.93,5.41,r,.22,.129,5.39,c),s(e*14.84,5.343,r,.027,.029,5.26,K(e));for(let f=0;f<4;f++){const m=r+1.967-f*1.313;s(e*14.984,4.731,m,.071,1.152,1.293,f===1?J:D),s(e*14.943,4.724,m,.041,.923,1.16,$);for(let h=0;h<6;h++)s(14.917*e,4.38+h*.044,m,.026,.016,1.032,c);for(let h of b)s(14.921*e,5.07,m+.499*h,.022,.035,.035,ae)}s(e*14.91,5.003,r,.053,.354,2.46,$),N((e>0?"E":"W")+(t>0?"2":"1")+"   /   CONTROL",14.876*e,4.999,r,2.181,.24,null,"#ecd8b4",a),N("CONTROL  /  "+(e===1?"E":"W"),e*16.88,6.48,t*5.52,2.91,.49,se,Z,t===1?B:0),n(e*15.5,1.66,t*5.2,5.71,3.32,.4,D);const p=10.95*t;for(let f=0;f<25;f++){const m=(f+1)*.16,h=e*(1.16+f*.32),V=n(h,m/2,p,.32,m,3.04,w);V.userData.step=!0}for(let f=0;f<3;f++)s(e*(10.4+.29*f),4.013,p,.077,.018,3.03,M);for(let f=0;f<4;f++)s(e*22.91,8.21+f*.41,t*8,.095,.154,10.7,g)}n(0,3.81,e*5.44,18,.38,4.36,z),n(14.67*e,5.6,0,.68,3.2,2.8,w),s(e*14.31,5.04,0,.06,.33,2.8,i),s(e*14.67,7.23,0,.84,.112,2.93,x),q(e*14.67,4,0,3.4,5);for(let t of b){s(16*e,4.008,t*4.54,13.9,.012,.055,R),s(e*10.4,4.008,t*6.81,.065,.012,5.07,R);for(let r=0;r<7;r++)s(e*(10.84+r*.47),4.01,t*4.12,.28,.018,.056,Z)}Ne(4.25*e,0,.12,1.66,2.79);for(let t of b)q(12.7*e,0,t*5.1,7.42,4)}const Me={b:s,wall:n,board:N,cement:w,steel:x,metal:c,dark:g,teal:D,safety:M,ink:$,gold:ae,led:ce,soft:W,cool:I,warm:Y,walnut:J};RidgeConcourse65.bridges(Me),RidgeConcourse65.foyer(Me);for(const e of b){for(let o=-3;o<=3;o++){const i=o*6.48;if(s(i,6.4,14.34*e,.46,12.8,.35,x),s(i,4.32,14.03*e,.58,.35,.41,M),C([i,9.12,14.25*e],[i,12.06,e*10.46],.12,g),o===3)continue;const a=i+3.24;s(a,8.04,e*14.38,6.12,3.46,.16,D),s(a,8.07,14.25*e,5.74,2.94,.09,g),s(a,6.4,13.92*e,5.69,.12,.65,x),s(a,6.3,13.7*e,2.36,.05,.08,y);for(let t=0;t<3;t++)C([i,2.16+t*.38,e*14.08],[i+6.48,2.16+t*.38,14.08*e],.14,t===1?te:x)}if(e===1)for(let o of[-19,-9.8,9.8,19]){s(o,11.67,0,.22,.27,29,x),s(o,12.94,0,.25,.26,29,x);for(let i=0;i<15;i++)s(o,12.31,i*2-14,.16,1.21,.113,M).rotation.x=.6}if(s(0,10.9,11.85*e,46,.4,.62,x),s(0,11.17,11.85*e,46,.19,.16,g),n(e*18.8,12.96,0,9.3,.23,29,c),n(0,12.96,e*11.8,28.3,.23,5.66,c),e===1)for(let o=-8;o<=8;o++)s(o*1.6,13.03,0,.076,.116,17.93,x);if(e===1)for(let o=-2;o<=2;o++)s(0,13,o*3.6,28.31,.095,.078,g);s(e*6.87,13.19,0,13.67,.032,17.82,he);for(let o=0;o<3;o++){const i=10.25+.19*o;C([e*10.56,i,-14.4],[e*10.56,i,14.4],.064,o===0?K(e):x);for(let a=-4;a<=4;a++)s(e*10.56,i,a*3.12,.336,.35,.053,g)}for(let o of[-1,1]){const i=8.8*o;for(let a=0;a<3;a++)C([e*2.11,9.15+.11*a,i],[e*10.85,9.16+.11*a,i],.025,g);s(6.4*e,9.21,i,4.91,.215,.35,g),s(6.4*e,9.08,i,4.84,.043,.28,y)}}for(const e of b){const o=e===1?1:0;for(let i=-3;i<3;i++){const a=i*6.48+3.24;We(a,6.21,13.51*e,4.4,1.08),q(a,0,13.9*e,10.95,4.2);for(const t of b)s(a+t*2.92,5.59,14.09*e,.094,1.34,.37,x),s(a+t*2.92,5.63,13.89*e,.056,.46,.068,W);if(i===-1||i===0){N(e===1?"02   SOUTH":"01   NORTH",a,4.12,e*14.06,4.9,.91,null,"#536977",e===1?B:0);for(let t=0;t<21;t++)s(a-2.1+t*.21,3.52,e*14.05,.053,.13,.027,t%5===0?g:c)}}for(let i of b)for(let a=0;a<9;a++)s(e*9.56,4.013,i*(3.32+a*.45),.32,.018,.067,a%3?c:K(e)),s(e*14.54,9.97,i*(1.71+a*.79),.66,.19,.27,c);for(let i=0;i<14;i++)s(e*21.4,4.014,-12+i*1.83,.17,.013,.8,c),s(e*21.4,4.023,-12+i*1.83,.036,.013,.78,K(e));for(let i=-5;i<=5;i++)s(e*20.91,10.83,2.24*i,2.93,.22,1.96,c),s(e*20.91,10.69,2.24*i,2.83,.047,1.87,M),s(e*20.91,10.62,2.24*i,.14,.052,1.81,ge)}fe.court(),RidgeStudio.place(u,"Courtyard",b.map(e=>[10.01*e,4,2.17*e]));for(const e of b){const o=K(e),i=-e*B/2;for(const a of b)if(s(e*14.12,9.15,5.21*a,.24,2.48,.34,c),s(e*13.95,9.15,5.21*a,.09,2.38,.085,o),!(e<0)){for(let t=-20;t<=20;t+=6.5)s(t,6.12,a*14.28,.12,11.47,.17,c),s(t,6.12,a*14.16,.036,10.7,.076,K(Math.sign(t)));for(let t=-3;t<=3;t++)s(t*6.48,8.55,a*14.01,.14,5.74,.14,g),s(t*6.48,8.83,a*13.915,.058,3.4,.078,W);for(let t of[3.16,5.01])s(0,t,14.18*a,45.96,.29,.26,g),s(0,t,14.026*a,45.96,.065,.061,W)}s(14.08*e,9.73,0,.21,.24,10.66,g),s(13.95*e,9.71,0,.079,.079,10.34,o);for(let a=0;a<19;a++){const t=(a-9)*1.46;s(22.82*e,10.64,t,.229,2.04,1.37,M),s(22.65*e,10.54,t,.064,1.83,.04,o)}s(0,4.016,e*5.44,1.97,.015,3.67,D),N(e===1?"S   /   2F":"N   /   2F",0,4.033,e*5.44,2.9,.67,null,Z).rotation.set(-B/2,0,e*B/2);for(let a of[-11,11])for(let t=0;t<10;t++)s(a,4.017,e*(.13+t*.32),.126,.015,.025,c)}for(const e of b)for(let o of b)for(let i of[2.55,6.71,11.7]){const a=18.38*e;s(a,8.42,i*o,2.66,.18,.36,g),s(a,8.31,i*o,2.53,.063,.27,ge);for(let t of b)C([a+t,8.45,i*o],[a+t,12.8,i*o],.021,g)}const Pe=new l.BufferGeometry,Se=[];for(let e=0;e<620;e++)Se.push(j()*28-14,j()*8.6+1.8,j()*21-10.5);Pe.setAttribute("position",new l.Float32BufferAttribute(Se,3));const Le=new l.Points(Pe,new l.PointsMaterial({color:14940927,size:.043,map:ve,transparent:!0,opacity:.36,depthWrite:!1,blending:l.AdditiveBlending}));u.add(Le),u.userData.animate=e=>{u.userData.habitat42.animate(e);for(const[o,i]of be)o.rotation.y=i*e*(i>0?1.43:1.35);Le.position.set(.42*Math.sin(e*.34),.36*Math.sin(e*.52),.33*Math.cos(e*.3))},NexusOffices.construct({gallery:fe,T:l,scene:u,b:s,wall:n,rod:G,board:N,shade:q,rail:Ae,add:_,paint:O,link:C,cement:w,teal:D,safety:M,metal:c,dark:g,glass:oe,floor:z,soft:W,cool:I,warm:Y,alloy:P});function Oe(){const e={Baffle:[2.1,2.15,.48],Credenza:[1.72,1.216,.75],VentPlant:[1.42,1.89,.83]},o={Baffle:[],Credenza:[],VentPlant:[]};function i(t,r,d,p,f,m){const h=Math.abs(r),V=Math.abs(p);t==="Baffle"&&h>=2&&h<21&&(h<6||Math.abs(h-9.76)<.04||Math.abs(h-14.03)<.04||V>10&&d>2)&&(m="Cascade");const[ie,v,F]=e[t],T=f?F:ie,Q=f?ie:F,k=H(r,d+v/2,p,T,v,Q),S=f?B*.5:0;m?le.field(m,r,d,p,S+((f?r:p)>0?B:0),1,k):o[t].push([r,d,p,S,k]),k.userData.skin=m==="Cascade"?4:m||t==="VentPlant"?1:2,k.userData.cover=t,q(r,d,p,T+.89,Q+.91)}function a(t,r,d,p,f=1,m){for(const h of[-1,1])i(t,r*h,d,p*h,f,m)}a("VentPlant",17.51,0,7.58,0,"Membrane"),a("Baffle",13.83,0,-7.84),a("VentPlant",19.76,0,-3.68,1,"Switchboard"),a("Baffle",13.91,0,-.34),a("Baffle",9.76,0,-5.01),a("VentPlant",3.21,0,-7.28,0,"Standpipe"),a("Baffle",1.48,0,4.77),a("Baffle",4.46,0,-3.03);for(const[t,r]of Object.entries(o))RidgeStudio.interior(u,t,r)}Oe(),RidgeStudio.place(u,"Stanchion",xe),RidgeStudio.place(u,"Brace",ye),bindAtriumReflection(l,u,z);const ne=O("contact bake",2048,2048,(e,o,i)=>{e.fillStyle="#fff",e.fillRect(0,0,o,i);for(const a of[0,1]){e.save(),e.translate(1024,512+a*1024);for(const t of u.children){const r=t.userData.bounds;if(!r||r.min.y>4*a+.085||r.max.y<4*a+.15||t.userData.step)continue;const d=r.min.x*o/96,p=-r.max.z*32,f=(r.max.x-r.min.x)*o/96,m=(r.max.z-r.min.z)*32;if(!(f>1100||m>900))for(const[h,V]of[[23,.42],[7,.55],[2,.55]])e.shadowOffsetX=0,e.shadowOffsetY=0,e.shadowColor="rgba(4,10,16,"+V+")",e.shadowBlur=h,e.fillStyle="#52565a",e.fillRect(d,p,f,m)}e.restore()}});ne.colorSpace=l.NoColorSpace,u.userData.officeContact=ne;for(const e of[w,z,x,D,M,g,c,Re,J,$,ae]){const o=e.onBeforeCompile.bind(e),i=e===z;e.customProgramCacheKey=()=>i?"atrium-floor-v3":e===w||e===D?"atrium-receiver-v3":"atrium-faces-v3",e.onBeforeCompile=a=>{o(a),a.uniforms.contactAtlas={value:ne};const t=u.userData.interior42;Object.assign(a.uniforms,t.params),a.uniforms.grainMap={value:X.maps.dirty_concrete_diff},a.vertexShader=`varying vec3 facadeP; varying vec3 facadeN;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        facadeP=(modelMatrix*vec4(position,1.)).xyz;
        facadeN=normalize(mat3(modelMatrix)*normal);
      `),a.fragmentShader=t.sample+`uniform sampler2D grainMap,contactAtlas; varying vec3 facadeP; varying vec3 facadeN;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec3 axis=abs(facadeN);
        vec2 st=axis.y>.65?facadeP.xz:(axis.z>.65?facadeP.xy:facadeP.zy);
        float grain=texture2D(grainMap,st*.32).g;
        float micro=texture2D(grainMap,st*1.35).g;
        float age=clamp((grain-.2)*.34+(micro-.19)*.18,-.105,.11);
        float foot=1.-smoothstep(0.,.72,mod(facadeP.y+.004,4.));
        diffuseColor.rgb*=1.+age-foot*.24*(1.-axis.y);
        roughnessFactor=clamp(roughnessFactor+age*.8,.19,.94);
      `).replace("#include <opaque_fragment>",`
        vec2 rect=abs(facadeP.xz);
        float inside=smoothstep(20.,23.,rect.x);
        vec2 gap=abs(rect-vec2(26.,5.1));
        gap=min(gap,abs(rect-vec2(34.5,11.74)));
        gap=min(gap,min(abs(rect-vec2(34.5,5.1)),abs(rect-vec2(26.,11.74))));
        float indirect=exp(-dot(gap,gap)*.19);
        float side=1.-smoothstep(0.,3.9,abs(rect.y-14.));
        float storey=step(3.975,facadeP.y);
        float ht=max(0.,facadeP.y-storey*4.);
        float floorMask=(1.-smoothstep(.01,.26,ht))*step(.7,facadeN.y);
        float contact=texture2D(contactAtlas,vec2(.5+facadeP.x/96.,.75-.5*storey+facadeP.z/64.)).r;
        vec2 nearest=vec2(rect.x>30.?34.5:26.,rect.y>8.?11.74:5.08);
        vec2 stripD=max(abs(rect-nearest)-vec2(1.75,0.),vec2(0.));
        float wash=exp(-dot(stripD,stripD)*.42);
        float coneWidth=.38+.215*(3.45-ht);
        vec2 wallGap=vec2(min(abs(rect.x-22.77),abs(rect.x-38.24)),min(abs(rect.y-2.95),abs(rect.y-7.23)));
        float spot=exp(-dot(wallGap,wallGap)/max(.15,coneWidth*coneWidth));
        float horizon=exp(-.45*abs(rect.y-14.));
        float sunbeam=exp(-.29*abs(14.-rect.y-ht*.71));
        float slats=smoothstep(.25,.92,sin((rect.y+ht*.85+rect.x*.13)*14.62));
        float trimOcclusion=1.-.37*(1.-smoothstep(0.,.42,ht))*(1.-axis.y);
        vec3 warmLight=vec3(1.09,.78,.48);
        vec3 skyLight=vec3(.689,.847,1.13);
        vec3 ceiling=warmLight*(.023+.19*indirect+.44*wash);
        vec3 windowLight=skyLight*(horizon*.56+sunbeam*(.19+.19*slats));
        vec3 bounce=warmLight*spot*(.85+.47*ht);
        vec3 lit=outgoingLight*(.27+.22*indirect)+diffuseColor.rgb*(ceiling+windowLight+bounce);
        lit+=.017*spot*warmLight+.007*wash*skyLight;
        
        vec2 ceilingDist=abs(rect-vec2(12.,5.44));
        float landing=exp(-.31*dot(ceilingDist,ceilingDist));
        vec2 doorDelta=rect-vec2(14.,2.67);
        float down=exp(-dot(doorDelta,doorDelta)*(.36+.3*ht));
        float bay=exp(-.46*abs(rect.x-14.2)-.26*abs(facadeP.y-8.4));
        float beam=exp(-.42*pow(abs(rect.y-5.46),2.));
        
        vec3 hallLight=warmLight*(.033+.61*landing+.47*down+.22*beam+.41*bay)
                      +skyLight*(.54*side+.31*exp(-.38*abs(rect.y-10.2)));
        float rake=.5+.5*sin(.91*facadeP.x-.48*facadeP.y+.8*facadeP.z);
        float cove=exp(-1.5*abs(facadeP.y-6.32)-.93*abs(rect.y-14.));
        float wallFlare=exp(-.25*abs(rect.x-14.5)-.44*abs(rect.y-2.66)-1.21*abs(facadeP.y-5.6));
        vec3 lampSample43=facadeP+facadeN*.196;
        vec4 diffuse43=probe43(lampSample43);
        vec2 aperture43=beam43(lampSample43);
        float shelter43=mix(.284,1.,smoothstep(.11,.962,diffuse43.w));
        vec3 atlas43=diffuse43.rgb*(.81+.19*max(0.,facadeN.y));
        vec3 atrium=outgoingLight*(.291+side*.163+.167*landing)+
          diffuseColor.rgb*(hallLight*.717+atlas43*.731);
        atrium*=shelter43;
        atrium+=warmLight*cove*(diffuseColor.rgb+.048);
        atrium+=wallFlare*(facadeP.x*facadeP.z>0.?vec3(.26,.046,.023):vec3(.022,.12,.19))*(diffuseColor.rgb+.031);
        // Raking light through the roof ribs and the gallery mullions.
        vec2 roof=facadeP.xz-vec2(.561,.488)*(13.-facadeP.y);
        vec2 pane=1.-smoothstep(vec2(11.,7.),vec2(14.,9.),abs(roof));
        float grille=smoothstep(.10,.23,abs(sin(roof.x*1.963495)));
        float slit=smoothstep(-.42,.66,sin(.87*roof.x+.15*roof.y));
        float sunlightMask=pane.x*pane.y*grille*(.13+.87*slit)*max(0.,dot(facadeN,normalize(vec3(-.561,1.,-.488))));
        atrium*=.726+.135*rake;
        // Light from the clerestory windows, projected through each bay.
        vec2 glassP=vec2(facadeP.x+.51*(14.1+facadeP.z),facadeP.y+.365*(14.1+facadeP.z));
        float aperture=smoothstep(6.69,7.04,glassP.y)*(1.-smoothstep(9.23,9.55,glassP.y));
        float widthAA=.07+min(.105,length(fwidth(glassP)));
        float lattice=smoothstep(.04,.04+widthAA,abs(sin(glassP.x*1.93925)));
        float curtainLight=aperture*(.13+.87*lattice)*(1.-smoothstep(12.,18.,abs(glassP.x)));
        float normalKey=max(0.,dot(facadeN,normalize(vec3(.51,.365,-1.))));
        atrium+=(.076+.924*aperture43.g)*curtainLight*normalKey*vec3(1.,.892,.735)*(1.52*diffuseColor.rgb+.046);
        atrium+=(.079+.921*aperture43.r)*vec3(1.,.826,.588)*sunlightMask*(diffuseColor.rgb*1.43+.061);
        float reflectionStrip=exp(-3.8*abs(rect.y-13.63)-2.6*abs(facadeP.y-6.37));
        atrium+=vec3(.34,.21,.076)*reflectionStrip;
        float nearGlass=exp(-.57*abs(rect.y-14.)-.34*abs(facadeP.y-7.));
        atrium+=vec3(.075,.11,.14)*nearGlass;
        float staircase=step(26.6,rect.x)*step(rect.x,35.2)*step(rect.y,2.);
        float panelGap=abs(fract((rect.x-.36)/1.6)-.5)*1.6;
        float vertical=step(.6,axis.z);
        vec3 stairWash=vec3(.76,.85,.96)*(.18+exp(-.31*abs(rect.x-34.)));
        lit=mix(lit,lit*.48+stairWash*diffuseColor.rgb*.54,staircase);
        float along=facadeP.y-clamp(.5*(rect.x-27.),0.,4.);
        vec3 zoneHue=facadeP.x>0.?vec3(1.,.076,.032):vec3(.026,.54,.51);
        float lineMask=exp(-abs(abs(rect.x-31.)-.8)*4.3);
        float stairAccent=lineMask*exp(-1.7*abs(rect.y-1.66))+.71*exp(-.73*abs(rect.x-31.)-.78*abs(along-1.7));
        lit+=zoneHue*staircase*stairAccent*(.085+diffuseColor.rgb*1.49);
        lit+=vec3(1.,.72,.43)*staircase*exp(-5.*abs(along-1.)-3.*abs(rect.y-1.61))*(.15+diffuseColor.rgb);
        float exitAccent=exp(-1.82*min(abs(rect.x-26.12),abs(rect.x-36.02))-.86*abs(rect.y-1.66));
        lit+=zoneHue*exitAccent*(.091+1.6*diffuseColor.rgb);
        lit*=1.-vertical*staircase*.44*(1.-smoothstep(.001,.009,panelGap));
        vec3 rdir=reflect(normalize(facadeP-cameraPosition),normalize(facadeN));
        float shine=pow(max(dot(rdir,normalize(vec3(.41,.81,.54))),0.),82.);
        lit+=shine*vec3(.1,.087,.073)*vertical;
        vec2 stairDelta=vec2(min(abs(rect.x-24.3),abs(rect.x-37.)),rect.y);
        float landingLight=exp(-dot(stairDelta,stairDelta)*.38);
        lit+=diffuseColor.rgb*warmLight*(landingLight*.73+.19*exp(-rect.y*.65));
        float redZone=exp(-.28*abs(facadeP.x-30.)-.55*abs(facadeP.z+7.9));
        lit+=vec3(1.18,.054,.023)*redZone*(diffuseColor.rgb+.048);
        vec2 graze=vec2(abs(rect.x-30.),abs(rect.y-5.));
        float wallPool=exp(-dot(graze,graze)/max(.18,coneWidth*coneWidth*2.4));
        lit+=warmLight*wallPool*(diffuseColor.rgb+.014);
        float ledge=smoothstep(.21,1.2,ht)*exp(-1.5*abs(ht-2.6)-2.2*abs(rect.x-38.8));
        lit+=vec3(.27,.22,.14)*ledge*diffuseColor.rgb;
        float sconce=exp(-abs(rect.y-1.68)*3.3-abs(rect.x-34.)*.78);
        lit+=sconce*vec3(.29,.21,.135)*(.056+diffuseColor.rgb);
        float floorShine=pow(max(0.,1.-abs(dot(normalize(cameraPosition-facadeP),facadeN))),3.);
        // Low angled daylight across the window bays and office furniture.
        float curtain=smoothstep(8.4,12.,rect.y)*(1.-smoothstep(2.65,3.5,ht));
        float through=rect.x+.54*(14.2-rect.y)+.31*ht;
        float blinds=smoothstep(.085,.27,abs(sin(through*2.32)));
        float ribbon=smoothstep(.21,.49,abs(sin((rect.y+ht*2.3)*5.85)));
        lit+=curtain*(.18+.82*blinds)*(.43+.57*ribbon)*vec3(.94,.88,.73)*(diffuseColor.rgb+.023);
        if(inside>.0){
          // Use local visibility for the upper deck and the darker sides of
          // the cabinets. Retain the direct slats and the warm spot accents.
          vec4 cell42=probe42(facadeP+facadeN*.189);
          vec3 bounced42=diffuseColor.rgb*(cell42.rgb*.766+.073);
          float occluded42=smoothstep(.091,.954,cell42.w);
          float sections42=smoothstep(1.85,2.67,rect.y);
          lit=mix(lit,lit*.76+bounced42,sections42*.56+.139);
          lit*=.397+.631*occluded42;
        }
        // The glazed tube has an opaque roof. Reserve high-contrast light for
        // the exposed side of the glass band; soft coves light the centre.
        float passage=storey*(1.-smoothstep(8.86,9.26,rect.x))*
           (1.-smoothstep(2.12,2.23,abs(rect.y-5.44)))*(1.-smoothstep(7.51,7.73,facadeP.y));
        vec3 edge65=facadeP.z>0.?vec3(1.21,.84,.53):vec3(.52,.861,1.094);
        float jamb65=abs(rect.y-5.44);
        float rail65=exp(-1.3*abs(jamb65-1.64)-1.46*abs(3.25-ht));
        float portal65=exp(-.53*abs(rect.x-8.42)-1.14*abs(2.83-ht));
        vec3 bounce65=skyLight*(.114+.27*exp(-abs(ht-1.71)))+warmLight*(.22+.218*exp(-jamb65));
        vec3 cabin65=outgoingLight*.278+diffuseColor.rgb*(bounce65+.484*atlas43)+
          edge65*(.128+diffuseColor.rgb)*(rail65+portal65*.77);
        atrium=mix(atrium,cabin65,passage);
        float gallery65=exp(-abs(rect.x-44.148)*.667)+exp(-abs(rect.x-40.491)*.667);
        lit+=smoothstep(38.76,39.32,rect.x)*(.088+diffuseColor.rgb)*
          (mix(warmLight,skyLight,step(facadeP.x,0.))*(.121+.281*gallery65)+
           warmLight*.63*exp(-abs(rect.x-45.7)*2.26-abs(ht-3.28)*1.67));
        outgoingLight=mix(atrium,lit*trimOcclusion,inside);
        if(floorMask>.1){
          vec3 eye=normalize(facadeP-cameraPosition);
          vec2 reflection=facadeP.xz+eye.xz*3.45/max(.045,-eye.y)+age*.26;
          vec2 lightDist=abs(abs(reflection)-nearest);
          vec2 boxD=max(lightDist-vec2(1.85,.1),vec2(0.));
          float spec=exp(-dot(boxD,boxD)*2.1);
          // Strip-lamp highlights on the matte terrazzo under each span.
          vec2 strip43=abs(abs(reflection)-vec2(0.,5.44));
          float repeat43=abs(fract(strip43.x/2.4+.5)-.5)*2.4;
          vec2 dp43=max(vec2(0.),vec2(repeat43-.061,strip43.y-1.077));
          float glaze43=exp(-dot(dp43,dp43)*13.7)*(1.-smoothstep(7.51,8.34,strip43.x));
          outgoingLight+=vec3(.619,.861,.986)*glaze43*(.086+.27*floorShine)*
             (1.-storey)*shelter43*(1.-smoothstep(9.,9.32,rect.x));
          vec2 lamps=abs(abs(reflection)-vec2(12.,5.44));
          spec+=exp(-dot(lamps,lamps)*.73);
          float skyway65=abs(abs(reflection.y)-5.44);
          float softbox65=exp(-23.*pow(abs(skyway65-1.54),2.));
          float rear65=min(abs(abs(reflection.x)-40.491),abs(abs(reflection.x)-44.148));
          outgoingLight+=warmLight*(.044+floorShine*.51)*(spec+.57*passage*softbox65+
            .54*exp(-19.*rear65*rear65)*smoothstep(38.96,39.36,rect.x));
        }

        // Softbox highlights break into smaller islands on polished wall panels.
        vec3 lustre=reflect(normalize(facadeP-cameraPosition),normalize(facadeN));
        vec2 skyUV=facadeP.xz+lustre.xz*max(.02,3.49-ht)/max(.075,lustre.y)+age*.53;
        vec2 dPanel=abs(abs(skyUV)-nearest);
        vec2 dLight=max(vec2(0.),dPanel-vec2(1.68,.14));
        float polished=exp(-dot(dLight,dLight)*3.1)*smoothstep(.02,.24,lustre.y);
        outgoingLight+=polished*warmLight*(.043+.16*floorShine)*(1.-roughnessFactor*.74);
        float bayLight=exp(-2.18*abs(rect.x-14.8)-1.62*abs(rect.y-8.36)-2.84*abs(facadeP.y-5.35));
        outgoingLight+=bayLight*vec3(1.,.66,.27)*.17;
        // Warm spill from the two circumferential work lights.
        vec2 exchanger=vec2(abs(facadeP.x)-4.25,facadeP.z-.12);
        float radialHeat=abs(length(exchanger)-1.64);
        float plenum=exp(-radialHeat*2.7-abs(facadeP.y-.774)*1.2);
        outgoingLight+=vec3(.61,.309,.116)*plenum*(.27+.34*floorShine);
        outgoingLight*=mix(1.,contact,floorMask*.91);
        #include <opaque_fragment>
      `),(e===w||e===z||e===D)&&u.userData.hubShadows?.receive(a)}}const Ce=new l.PointLight(16771275,42,12,1.85),ze=new l.PointLight(16764054,44,12,1.85);Ce.position.set(-15.8,7,0),ze.position.set(15.8,7,0),u.add(Ce,ze)};function bindAtriumReflection(l,X,u){const L=new l.WebGLRenderTarget(512,288,{depthBuffer:!0,generateMipmaps:!0,minFilter:l.LinearMipmapLinearFilter}),n=new l.PerspectiveCamera,s=new l.Plane(new l.Vector3(0,1,0),-4.006);n.layers.set(3);const C=new l.Vector3,N=new l.Vector3,G=new l.Vector4,_=new l.Vector4,O=new l.Matrix4,H={value:0},ee=new l.Vector3,j=new l.Quaternion,x=new l.Vector2;let g=!1,w=-1e6,z=0;u.onBeforeCompile=c=>{c.uniforms.deckMap={value:L.texture},c.uniforms.deckProjection={value:O},c.uniforms.weight=H,c.vertexShader=`varying vec3 deckWorld;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),c.fragmentShader=`uniform sampler2D deckMap;uniform mat4 deckProjection;uniform float weight;varying vec3 deckWorld;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
      if(abs(deckWorld.y-4.0)<.015&&weight>.001){
        vec4 p=deckProjection*vec4(deckWorld,1.);
        vec2 uv=p.xy/p.w*.5+.5;
        vec2 outside=min(uv,1.-uv);
        float fade=smoothstep(.0,.086,min(outside.x,outside.y))*step(0.,p.w);
        float slope=abs(normalize(cameraPosition-deckWorld).y);
        float blur=clamp(roughnessFactor*6.41+.55,1.4,3.9);
        vec2 dy=vec2(.0006,.0087)*(blur*.51);
        vec3 mirror=textureLod(deckMap,uv,blur).rgb*.51;
        mirror+=.245*(textureLod(deckMap,uv+dy,blur+.17).rgb+textureLod(deckMap,uv-dy,blur+.17).rgb);
        outgoingLight=mix(outgoingLight,mirror,weight*fade*(.052+.193*pow(1.-slope,3.)));
      }
      #include <opaque_fragment>
    `)},X.userData.reflect=(c,y,B)=>{if(y.position.y<4.108){H.value=0;return}const P=performance.now(),E=ee.distanceToSquared(y.position),I=1-Math.abs(j.dot(y.quaternion)),Y=P-w,W=Math.max(0,Math.min(1,(34.6-Math.abs(y.position.x))*.084));if(H.value=g?W*Math.max(0,1-I*6-Math.sqrt(E)*.18):0,!W||g&&(Y<(B?485:145)||I<339e-6&&E<.024&&Math.abs(z-y.fov)<1.6))return;c.getDrawingBufferSize(x);const te=Math.min(628,Math.ceil(x.x*.323)),D=Math.min(395,Math.ceil(x.y*.323));(L.width!==te||L.height!==D)&&L.setSize(te,D),n.position.copy(y.position),n.position.y=8-y.position.y,y.getWorldDirection(C),C.y*=-1,N.set(0,1,0).applyQuaternion(y.quaternion),N.y*=-1,n.up.copy(N),n.lookAt(C.add(n.position)),n.updateMatrixWorld(),n.aspect=y.aspect,n.fov=Math.min(119,y.fov*1.125),n.near=.106,n.far=107,n.updateProjectionMatrix();const M=s.clone().applyMatrix4(n.matrixWorldInverse);G.set(M.normal.x,M.normal.y,M.normal.z,M.constant);const R=n.projectionMatrix.elements;_.set((Math.sign(G.x)+R[8])/R[0],(Math.sign(G.y)+R[9])/R[5],-1,(1+R[10])/R[14]),G.multiplyScalar(2/G.dot(_)),R[2]=G.x,R[6]=G.y,R[10]=G.z+1,R[14]=G.w,O.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const Z=c.shadowMap.autoUpdate,se=c.getRenderTarget(),pe=u.visible;c.shadowMap.autoUpdate=!1;const U=X.userData.hubShadows?.contact,re=U?.value;try{U&&(U.value=0),u.visible=!1,c.setRenderTarget(L),c.render(X,n),ee.copy(y.position),j.copy(y.quaternion),z=y.fov,H.value=W,w=P,g=!0}finally{U&&(U.value=re),c.setRenderTarget(se),u.visible=pe,c.shadowMap.autoUpdate=Z}}}
;
window.makeRange=function(s,y,O,h,E=!0){let z=217;const M=()=>(z=Math.imul(1664525,z)+1013904223>>>0)/4294967296,R=Math.PI,w=s.Vector3,N=new s.MeshBasicMaterial({color:"#fff8dc",toneMapped:!1}),u=RangeModels,oe="#e1ddc9",ne="#da9a36",W="#ede9db",D="#272925",V=u.physical("rusty_metal","#6b7373",.5),_=u.physical("rusty_metal","#383f43",.38),I=u.physical("dirty_concrete","#d7d1c4"),j=u.physical("concrete_floor","#cfbfab",0,.62),J=u.physical("corrugated_iron","#8c8d79",.32),K=(e,a,i,r,n=3)=>{const t=e.geometry.attributes.uv;for(let o=0;o<t.count;o++)t.setXY(o,t.getX(o)*(o<8?r:a)/n,t.getY(o)*(o>=8&&o<16?r:i)/n)},b=new s.Group,A=new Map;function F(e){return typeof e!="string"?e:(A.has(e)||A.set(e,new s.MeshStandardMaterial({color:e,roughness:.81})),A.get(e))}function g(e,a,i,r,n){const t=new s.Mesh(e,F(a));return t.position.set(i,r,n),b.add(t),t}const L=new s.BoxGeometry;function Q(e,a,i,r,n,t,o){const l=g(L,o,e,a,i);return l.scale.set(r,n,t),l}function P(e,a,i,r,n,t,o=r){return g(new s.CylinderGeometry(o,r,n,10),t,e,a,i)}function U(e,a,i,r,n,t,o){const l=O([r,n,t],[e,a,i],_);return l.material=F(o),K(l,r,n,t,o===j?4:3),l}function C(e,a,i,r){const n=document.createElement("canvas");n.width=a,n.height=i,r(n.getContext("2d"),a,i);const t=new s.CanvasTexture(n);return t.name=e,t.colorSpace=s.SRGBColorSpace,t.anisotropy=8,t}const G=new Map;function Z(e,a,i,r,n,t,o=D,l=W,c=0){const d=e+o+l+n/t;if(!G.has(d)){const ae=C(d,Math.min(1536,Math.round(256*n/t)),256,(p,B,k)=>{o&&(p.fillStyle=o,p.fillRect(0,0,B,k)),p.fillStyle=l,p.font="900 180px Arial, Microsoft YaHei",p.textAlign="center",p.textBaseline="middle",p.fillText(e,B/2,k*.542,B*.9),p.globalCompositeOperation="destination-out",p.globalAlpha=.26;for(let q=0;q<2400;q++)p.fillRect(M()*B,M()*k,M()*5,M()*4)});G.set(d,new s.MeshBasicMaterial({map:ae,transparent:!o,depthWrite:!!o,toneMapped:!1,side:s.DoubleSide}))}const m=g(new s.PlaneGeometry(n,t),G.get(d),a,i,r);return m.rotation.y=c,m}const $=C("shadow",128,128,e=>{const a=e.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,"#071321c0"),a.addColorStop(.55,"#10213568"),a.addColorStop(1,"#13253700"),e.fillStyle=a,e.fillRect(0,0,128,128)}),x=new s.MeshBasicMaterial({map:$,transparent:!0,depthWrite:!1});function H(e,a,i,r){g(new s.PlaneGeometry(i,r),x,e,.008,a).rotation.x=-R/2}if(!E)return x;y.fog=new s.FogExp2("#d4c4ad",.00725),h.position.set(-42,29,-25),h.target.position.set(0,0,-6),Object.assign(h.shadow.camera,{left:-35,right:35,top:32,bottom:-33,near:.5,far:116}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=.014,h.shadow.bias=-11e-5;const T=u.maps.sky,S=new s.Mesh(new s.SphereGeometry(290,64,40),new s.MeshBasicMaterial({map:T,side:s.BackSide,fog:!1,toneMapped:!1}));S.scale.x=-1,S.rotation.y=-1.5,S.position.y=8,y.add(S);function X(e,a,i,r,n,t){const o=U(e,a,i,r,n,t,D);return o.visible=!1,o}function ee(e,a,i,r=0,n=1,t=0,o=!0){const l=u.prop(y,e,a,t,i,r,n),c=new s.Box3().setFromObject(l),d=c.getSize(new w),m=c.getCenter(new w);return o&&X(m.x,m.y,m.z,d.x*.97,d.y,d.z*.97),t||H(m.x,m.z,d.x*1.9+.55,d.z*1.9+.55),l}function te(e,a,i,r=V){const n=new w(...e),t=new w(...a),o=t.clone().sub(n),l=n.lerp(t,.5),c=P(...l.toArray(),i,o.length(),r);return c.quaternion.setFromUnitVectors(new w(0,1,0),o.normalize()),c}buildArena({T:s,M:u,scene:y,sun:h,wall:U,b:Q,link:te,board:Z,rod:P,add:g,paint:C,prop:ee,collider:X,ao:x,rnd:M,steel:V,dark:_,cement:I,floor:j,metal:J,lamp:N,pi:R});for(const e of y.children){if(!e.userData.bounds||!e.visible||!e.isMesh||e.material.transparent)continue;const a=new s.Mesh(e.geometry,e.material);a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),a.userData.physicalUV=!0,e.userData.structural42=!e.userData.step,e.visible=!1,b.add(a)}b.updateMatrixWorld();const v=new Map,f=new w,Y=new s.Matrix3;for(const e of b.children){v.has(e.material)||v.set(e.material,{pos:[],nor:[],uv:[]});const{pos:a,nor:i,uv:r}=v.get(e.material),n=e.geometry,t=n.attributes;Y.getNormalMatrix(e.matrixWorld);for(let o=0;o<(n.index?.count||t.position.count);o++){const l=n.index?n.index.getX(o):o;f.fromBufferAttribute(t.position,l).applyMatrix4(e.matrixWorld),a.push(f.x,f.y,f.z),f.fromBufferAttribute(t.normal,l).applyNormalMatrix(Y),i.push(f.x,f.y,f.z);const c=e.material.normalMap&&!e.userData.physicalUV;r.push(t.uv.getX(l)*(c?Math.max(.2,e.scale.x/3):1),t.uv.getY(l)*(c?Math.max(.32,e.scale.y/3):1))}}for(const[e,a]of v){const i=new s.BufferGeometry;for(const[n,t,o]of[["position",a.pos,3],["normal",a.nor,3],["uv",a.uv,2]])i.setAttribute(n,new s.Float32BufferAttribute(t,o));const r=new s.Mesh(i,e);r.castShadow=r.receiveShadow=!e.isMeshBasicMaterial&&!e.transparent,y.add(r)}return x};
;
window.NorthAnnex41=async function({T:o,scene:l,block:C,sun:r,renderer:f,camera:D,ao:z,duo:N}){const U=RidgeVenueFiles("training");await Promise.all(U.map(RangeModels.resource));const d=await NorthFinish41(o,f,l,r),u=NorthLayout41;delete window.NorthLayout41;const m=l.children.find(e=>e.isHemisphereLight);m.color.set("#b1d6f7"),m.groundColor.set("#8b776f"),m.intensity=1.042,m.layers.enable(2),r.layers.enable(2),r.position.set(-26,49,-6),r.target.position.set(0,0,-23),r.color.set("#ffead2"),r.intensity=5.096,r.shadow.mapSize.setScalar(N?2048:4096),Object.assign(r.shadow.camera,{left:-63,right:63,top:67,bottom:-62,near:.71,far:112}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-96e-6,r.shadow.normalBias=.017,l.background=new o.Color().setRGB(1.78,2.638,3.528),l.fog=new o.FogExp2("#647681",.00798);const x=new o.DirectionalLight("#c6e2ff",1.168);x.position.set(4,12,8),x.layers.enable(2),l.add(x);const y=new o.DirectionalLight("#ffe1c8",.43);y.position.set(-7,6,-8),y.layers.enable(2),l.add(y);const g=[],S=f.capabilities.isWebGL2&&f.extensions.has("EXT_color_buffer_float"),v=RidgeClusters41(o,l,d,NorthHallLenses,u.items,{stableShadows:!!S,cast:(e,t)=>!t[0][9]&&e!=="Extract41",mirror:(e,t)=>!t[0][9]&&!/Cheek|WritingShelf|Digitiser|Console|Bench/.test(e)});delete window.NorthHallLenses;for(const[e,t,i,s,a,n,p,h]of u.hulls){const c=C([s,a,n],[e,t,i],p===1?"#3a454d":p===2?"#834825":"#7a7e80");c.userData.cover=h,c.userData.skin=p,c.visible=!1,c.name=h}for(const[e,t,i,s]of u.blades){const a=d.form("Impeller41",!1);a.position.set(e,t,i),a.rotation.set(0,s,0,"YXZ"),l.add(a),g.push(a)}const E=new o.MeshStandardMaterial({metalness:.21,roughness:.146,color:"#43838c",transparent:!0,opacity:.316,depthWrite:!1,side:o.DoubleSide,envMapIntensity:.922}),L=new o.Mesh(new o.PlaneGeometry(63.72,3.261),E);L.position.set(0,5.683,26.994),L.rotation.y=Math.PI,l.add(L),NorthDeck41(o,f,l,d,v);const b=NorthPrint41(o,l,u),M=NorthSound41(o,u,D);if(f.capabilities.isWebGL2&&f.extensions.has("EXT_color_buffer_float")){const e=new o.PMREMGenerator(f),t=new o.WebGLCubeRenderTarget(128,{type:o.HalfFloatType}),i=new o.CubeCamera(.11,98,t);i.position.set(0,1.632,14.22),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;const s=l.environment;try{i.update(f,l);const a=e.fromCubemap(t.texture);l.environment=a.texture,l.userData.nearEnv=a.texture,s!==a.texture&&s.dispose()}finally{e.dispose(),t.dispose()}}const G=b.printed;let k=null;function H(e){if(e.dummy)return;const t=new o.LOD;t.addLevel(d.form("Focus41",!1),0),t.addLevel(d.form("FocusMid41",!1),13.4,.081),t.name="Hydraulic folding target",e.plate.add(t,G.clone());const i=d.form("Traveller41",!1);e.root.add(i),e.traveller41=i,e.holes41=[],e.moving&&(k=e),e.break41=new o.Group,e.break41.visible=!1,l.add(e.break41),e.break41.name="Servicing / "+(1+e.index),e.root.userData.flinch=(s,a)=>{!a||e.veil||e.stun||(e.tiltV41=(e.tiltV41||0)-(s?.66:.387),e.rollV41=(e.rollV41||0)-Math.max(-.26,Math.min(.26,a.x-e.root.position.x))*.972)}}function V(e,t,i,s){const a=e[t]||0,n=(e[i]||0)+17*a;if(Math.abs(a)+Math.abs(n)<17e-6){e[t]=e[i]=0;return}const p=Math.sin(s*34),h=Math.cos(s*34),c=Math.exp(-17*s);e[t]=(h*a+p*n/34)*c,e[i]=(h*n-p*a*34)*c-17*e[t]}function P(e){if(!e.break41||e.break41.visible)return;const t=e.break41;t.position.copy(e.root.position),t.visible=!0,t.add(e.plate,e.traveller41),e.plate.visible=e.traveller41.visible=!0,e.entry41=e.plate.rotation.x,e.up41=!1,e.plate.rotation.z=0,M.hit(e)}function w(e){const t=e.plate.rotation.x;e.plate.position.set(0,.145*(1-Math.cos(t)),-.145*Math.sin(t))}function F(e){e.break41&&(e.break41.visible&&(e.root.add(e.plate,e.traveller41),e.break41.visible=!1,e.traveller41.visible=e.plate.visible=!0),b.clear(e),e.rollV41=e.tiltV41=e.tilt41=e.roll41=0,e.plate.rotation.set(0,0,0),w(e))}function R(e,t){if(!e.dummy){if(e.break41.visible){const i=2.4-Math.max(0,e.respawn-t),s=1.496,a=.213;if(i<a)e.plate.rotation.x=o.MathUtils.lerp(e.entry41,-s,Math.pow(i/a,1.681));else if(i<2.076){const n=i-a;e.plate.rotation.x=-s+.291*Math.exp(-n*13.1)*Math.abs(Math.sin(32.78*n))}else e.up41||(e.up41=!0,b.clear(e),M.hit(e,!0)),e.plate.rotation.x=-s*(1-o.MathUtils.smoothstep(i,2.076,2.372))+.016*Math.sin(o.MathUtils.smoothstep(i,2.372,2.4)*Math.PI);w(e);return}if(e.veil||e.stun||e.hp<=0){e.rollV41=e.tiltV41=e.tilt41=e.roll41=0,e.plate.rotation.z=0,w(e);return}V(e,"tilt41","tiltV41",t),V(e,"roll41","rollV41",t),(e.tilt41||Math.abs(e.plate.rotation.x)<.021)&&(e.plate.rotation.x=e.tilt41),e.plate.rotation.z=e.roll41,w(e)}}const _=new o.Color("#cae2fc"),I=new o.Color("#fff0df");function W(e,t,i,s){const a=e.z+.347*(10.45-e.y),n=Math.abs(a-10*Math.floor((a+1.13)/10)-3.87),p=(1-o.MathUtils.smoothstep(n,.963,1.741))*(1-o.MathUtils.smoothstep(Math.abs(e.x-.53*(10.45-e.y)),29,32)),h=o.MathUtils.smoothstep(e.z,10.4,12)*(1-o.MathUtils.smoothstep(e.z,14.9,16.4));t.position.set(-2.6,4.9,1.7),t.color.copy(_).lerp(I,Math.max(p,h)),t.intensity=1.686+2.467*p+.762*h,i.color.setHex(10211567),i.position.set(2.1,2.116,-3.42),i.intensity=1.53+.44*h,s.color.setHex(13228776),s.intensity=1.253+.272*h}return l.userData.annex41=!0,l.userData.animate=e=>{for(let t=0;t<g.length;t++)g[t].rotation.z=e*(1.47+.47*(t%3))+t*.56;v.choose(D),b.display(e),k&&M.frame(e,k,document.getElementById("moving").checked)},{ao:z,print:b,plans:u,prepare:H,lower:P,settle:F,update:R,lighting:W,mechanics:M,prepareView:v.choose}};
;
(function(I){function M(t,s){return Math.abs(t[1]-s[1])<.84&&(t[0]-s[0])**2+(t[2]-s[2])**2<=1.15**2}function N(t){t.rest=0,t.recoveryHP=0}const k=Object.freeze({delay:4,rate:33});function A(t,s,o=200){if(t.hp<=0||t.dead||t.hp>=o)return 0;const{delay:i,rate:l}=k,c=Math.min(i,t.rest||0);t.rest=Math.min(i,c+s);const u=Math.max(0,s-(i-c)),r=(t.recoveryHP||0)+l*u,a=Math.min(o-t.hp,Math.floor(r+1e-8));return t.hp+=a,t.recoveryHP=t.hp>=o?0:r-a,a}function H(t,s,o){const i=l=>Math.floor((o-l)*10/o+1e-8);return i(s)-i(t)}const L=t=>t==="mist"?1.21:t==="ice"?3.8:0;function P({training:t=!1,now:s=()=>performance.now()/1e3}={}){let o=1,i=0,l=0,c=0,u=[0,0,0],r=[],a={};const y=new Set,b=new Map;function w(e){r.push({id:++i,pos:e.slice(),special:!0,until:s()+30}),t&&r.length>60&&r.shift()}function g(e){if(r.length&&r[0].until<=e){for(;r.length&&r[0].until<=e;)r.shift();return i++,!0}return!1}function p(e=null,f=s()){g(f);const h=r.map(({id:n,pos:d,special:j,until:x})=>({id:n,pos:d.slice(),special:j,remaining:x-f}));return{type:"round",slot:0,epoch:o,revision:i,broken:l,winner:c,scores:[...u],drops:h,kills:{...a},event:e}}function R(){return o++,i=c=l=0,u=[0,0,0],r=[],a={},y.clear(),b.clear(),p({type:"restart"})}function S(e,f){if(c||e.epoch!==o||!f(e.slot)||!Number.isSafeInteger(e.life))return;if(g(s()),e.type==="pane"){if(t||!Number.isInteger(e.id)||e.id<0||e.id>=20||l&1<<e.id)return;l|=1<<e.id,i++;const n=Array.isArray(e.at)&&e.at.length===3&&e.at.every(Number.isInteger)&&Math.abs(e.at[0])<=110&&Math.abs(e.at[1])<=75&&Math.abs(e.at[2])===1?e.at.slice():null;return p({type:"pane",id:e.id,slot:e.slot,at:n})}const h=e.slot+":"+e.life;if(!y.has(h)){if(e.type==="cache")return e.branch!=="comet"||e.gun!=="launcher"||!Array.isArray(e.pos)||e.pos.length!==3||!e.pos.every(Number.isFinite)||!Number.isSafeInteger(e.receipt)||e.receipt<=(b.get(e.slot)||0)?void 0:(b.set(e.slot,e.receipt),w(e.pos),p({type:"cache",slot:e.slot}));if(e.type==="defeat"){const n=f(e.killer);return!n||n===f(e.slot)?void 0:(y.add(h),a[e.killer]=(a[e.killer]||0)+1,w(e.pos),u[n]++,!t&&u[n]===30&&(c=n),p({type:"kill",killer:e.killer,victim:e.slot,side:n}))}if(e.type==="take"&&e.hp>0&&e.hp<=200){const n=r.findIndex(d=>d.id===e.id&&M(d.pos,e.pos));return n<0||(t?e.slot!==0:e.slot<1||e.slot>6)||e.ammoRoom!==!0?void 0:(r.splice(n,1),i++,p({type:"ammo",id:e.id,slot:e.slot,life:e.life}))}}}return{submit:S,restart:R,snapshot:p,sweep(){const e=s();return g(e)?p(null,e):null},get ended(){return!!c},get epoch(){return o}}}const v={limit:30,panes:20,protection:2,caseLife:30,chill:L,near:M,wounded:N,recovery:k,breathe:A,milestones:H,create:P};typeof module<"u"&&module.exports?module.exports=v:I.RidgeRound=v})(globalThis);
;
window.RidgeModes=(()=>{const n=h=>document.getElementById(h),M=[null,["进入乐园","护送 A17 走完三幕，获得 1 次武器觉醒。"],["开始护送","接手护送 A17。跳关练习无觉醒奖励。"],["挑战安珂","挑战安珂的两个阶段。跳关练习无觉醒奖励。"]];function b(h){document.querySelector(".subtitle").textContent=M[h][1],n("play").innerHTML=M[h][0]+" <span>››</span>"}const x=['<g transform="translate(31 27)"><circle r="21"/><circle r="17.7"/><circle r="4"/><path d="M-14 24 0 0 14 24M0-21v42m-21-21h42m-36-15 30 30m0-30-30 30"/><circle r="23" stroke-width="3.8" stroke-dasharray="3.2 14.86"/></g><path d="M2 49h57M0 37v-7q9 0 13-10 5 10 13 10v14M13 22V8l6 2-6 2"/>','<path d="M1 48 21 33h9L53 48M8 43h35M14 39h22M3 48V17L24 6l21 11v29M0 16 24 3l25 13M9 41V19h30v23"/><path d="M25 9v20m-3-7 3 3 3-3m-15-3v9m22-9v9M18 29h14v5H18zm-5-9h22M41 6h11v40h-5"/><path d="M3 20h6l-6 7h6l-6 7h6l-6 7m42-21h-6l6 7h-6l6 7h-6l6 7"/>','<g transform="translate(28 28)"><circle r="23"/><circle r="19.7" stroke-dasharray="1.4 3.4"/><path d="M0-27 4-9l12-10L11-4l11 3-13 4-2 6-7 7-7-7-2-6-13-4 11-3-5-15L-4-9ZM-11-3Q0-12 11-3M0-11v17m-8-7 5 2m6 0 5-2m-10 9h4M-14 20l8-8m12 0 8 8"/><path d="m-16-18-3 11m35-11 3 11M-24 7l5 1m38 0 5-1M0 17v11"/></g>'];function L(h,y,t){const f=n("parkRoute");let l=h;for(const[u,i]of Array.from(f.children).entries()){const c=u+1;i.title=M[c][1];const d=document.createElement("span");d.className="punch67",d.setAttribute("aria-hidden","true"),d.innerHTML='<svg viewBox="0 0 54 53" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round">'+x[u]+"</svg>",i.appendChild(d),i.addEventListener("click",o=>{if(!(o.defaultPrevented||o.button>0||o.metaKey||o.altKey||o.ctrlKey||o.shiftKey||c<h)&&t(c,l)&&(o.preventDefault(),c!==l)){l=c,y.set("chapter",String(c));try{history.replaceState(history.state,"",i.href)}catch{}n("storyMode").href=n("pveMode").href=i.href,b(c),f.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&i.animate([{filter:"brightness(1.63)"},{filter:"brightness(1)"}],{duration:373,easing:"ease-out"})}})}}function q(h){const y=new URL(location.href),t=y.searchParams,f=0,l=t.get("mode")==="training"||!t.has("mode")&&t.get("map")==="range",u=t.get("mode")==="pve"||!t.has("mode")&&!l&&!f&&t.get("map")!=="arena",i=u&&t.get("activity")==="endless",c=!u&&!l,d=!1,o=c&&!d&&!f,g=l||u?0:f||(o?1:0);if(o){t.set("mode","pvp");try{history.replaceState(null,"",y)}catch{}}function p(r){const a=new URL(y),s=a.searchParams;return s.set("mode",r),s.set("hero",h.id),r!=="pve"&&(s.delete("chapter"),s.delete("activity")),r==="training"?s.set("map","range"):s.delete("map"),a.href}n("pvpMode").href=p("pvp"),n("trainMode").href=p("training"),n("pveMode").href=p("pve");const e=u?n("pveMode"):l?n("trainMode"):d?null:n("pvpMode");if(e&&(e.setAttribute("aria-current","page"),e.onclick=r=>r.preventDefault()),u){document.body.classList.add("encore");const r=new URL(p("pve")),a=new URL(r);r.searchParams.delete("activity"),i&&r.searchParams.delete("chapter"),a.searchParams.delete("chapter"),a.searchParams.set("activity","endless"),n("activities").hidden=!1,n("storyMode").href=r.href,n("abyssMode").href=a.href;const s=n(i?"abyssMode":"storyMode");s.setAttribute("aria-current","page"),s.onclick=v=>v.preventDefault(),n("sides").hidden=!0,n("moving").closest("label").hidden=!0,n("unlimited").closest("label").hidden=!0,n("unlimited").checked=!1,document.title="命运3 · 机械失乐园 · 最后一位观众",document.querySelector("h1").textContent="机械失乐园",document.querySelector(".range-label span").nextSibling.textContent="　·　ESC 菜单";const m=n("parkRoute"),S=m.hasAttribute("data-full");S||t.set("chapter","3");const k=t.get("chapter")==="3"?3:t.get("chapter")==="2"?2:1;document.querySelector(".eyebrow").textContent="返场协议　 /　 单人行动",m.hidden=i||!S;for(const[v,C]of Array.from(m.children).entries()){const w=new URL(p("pve"));w.searchParams.set("chapter",v+1),C.href=w.href,k===v+1&&C.setAttribute("aria-current","page")}b(k),n("reset").textContent="重启本章",i&&(document.body.classList.add("abyss"),n("abyssProgress").hidden=!1,document.title="命运3 · 无尽深渊",document.querySelector("h1").textContent="无尽深渊",document.querySelector(".eyebrow").textContent="无尽挑战　 /　 单人行动",document.querySelector(".subtitle").textContent="共 48 波　·　每 3 波三选一　·　每 6 波必出高级词条",n("play").innerHTML="进入深渊 <span>››</span>",n("reset").textContent="重新挑战")}return l&&(document.body.classList.add("training"),n("sides").hidden=!0,document.querySelector(".range-label span").nextSibling.textContent="　·　ESC 菜单",document.querySelector(".session small").textContent="击倒数",document.querySelector(".eyebrow").textContent="室内训练　 /　 SECTOR 07",document.querySelector("h1").textContent="北岭试射馆",document.title="命运3 · 北岭试射馆"),o&&(n("roomTip").textContent="网页试玩　·　添加机器人开始团队竞技"),{slot:g,arena:c,local:o,pve:u,endless:i,training:l,preview:d,params:t}}function A(h,y){const t=new Map,f=RidgeRound.create({now:y}),l="ridge.practice.64",u={online:!0,onmessage:null,status:"单人练习",postMessage:g},i=e=>[...t.values()].filter(r=>r.team===e).length;function c(e){e&&u.onmessage?.({data:e})}function d(){const e=[...t.values()].sort((r,a)=>r.slot-a.slot);for(const r of[1,2]){const a=new Set;for(const s of e.filter(m=>m.team===r))(!Number.isInteger(s.lane)||a.has(s.lane))&&(s.lane=[0,1,2].find(m=>!a.has(m))),a.add(s.lane)}try{sessionStorage.setItem(l,JSON.stringify(e))}catch{}c({type:"roster",slot:0,members:e.map(r=>({...r}))})}function o(e,r,a,s=!1,m=!1){return t.size>=6||![1,2].includes(r)||i(r)>=3?!1:(t.set(e,{slot:e,team:r,hero:a,bot:s,noSkills:s&&m===!0}),!0)}function g(e){const r=t.get(1);if(e.type==="team")[1,2].includes(e.team)&&r.team!==e.team&&i(e.team)<3&&(r.team=e.team,delete r.lane,d());else if(e.type==="bot")if(e.add){const a=[7,8,9,10,11].find(s=>!t.has(s));a&&o(a,e.team,e.hero==="shadow"?"影":"弧光",!0,e.noSkills)&&d()}else{const a=[...t.values()].reverse().find(s=>s.team===e.team&&s.bot);a&&(t.delete(a.slot),c({type:"leave",slot:a.slot}),d())}else if(e.type==="reset")c(f.restart());else if(e.type==="take"||e.type==="defeat"||e.type==="cache"||e.type==="pane"){const a=t.get(e.botId)?.bot?e.botId:1;c(f.submit({...e,slot:a,team:t.get(a).team},s=>t.get(s)?.team||0))}}let p=[];try{const e=JSON.parse(sessionStorage.getItem(l));Array.isArray(e)&&(p=e)}catch{}o(1,p.find(e=>e?.slot===1)?.team===2?2:1,h==="shadow"?"影":"弧光");for(const e of p)e?.bot&&e.slot>=7&&e.slot<=11&&o(e.slot,e.team,e.hero,!0,e.noSkills);return queueMicrotask(d),u}return{configure:q,practice:A,stops:L,announce:b}})();
;
"use strict";window.FieldKits=(o,G,Y,q)=>{const g=new o.Object3D,B=new o.Matrix4,O=new o.Matrix4().makeRotationX(-Math.PI/2),m=new Map,x=[],h=[],S=new o.Vector3,w=new o.Group;Y.case63(w,.06),w.updateMatrixWorld(!0);const K=w.getObjectByProperty("isSprite",!0).material.map,I=RidgeStudio.part("Trauma");I.updateMatrixWorld(!0);const Z=new o.RingGeometry(.289,.305,40),L=new o.MeshBasicMaterial({color:new o.Color(.11,2,.92)}),E=new o.PlaneGeometry(.818,.818),A=new o.ShaderMaterial({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{level:{value:1}},vertexShader:`
      varying vec2 at68;
      void main(){
        at68=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 at68;
      uniform float level;
      void main(){
        float r=length(at68),aa=max(.003,fwidth(r));
        float seam=abs(r-.293);
        float cut=smoothstep(.011,.024,min(abs(at68.x),abs(at68.y)));
        float ray=1.-smoothstep(.005,.012+aa,seam);
        float rim=1.-smoothstep(.002,.006+aa,abs(r-.321));
        float inner=1.-smoothstep(.114,.263,r);
        float halo=exp(-24.*seam)*smoothstep(.24,.285,r);
        float flash=level*(.805*ray*cut+.18*rim+.42*halo);
        vec3 ink=mix(vec3(.013,.008,.026),vec3(.563,.102,1.04),min(1.,flash*2.45));
        ink+=vec3(.47,.17,.59)*ray*cut*level;
        gl_FragColor=vec4(ink,min(1.,.48*inner+.09*(1.-smoothstep(.219,.362,r))+flash));
        #include <colorspace_fragment>
      }`}),k=new o.ShaderMaterial({transparent:!0,depthWrite:!1,blending:o.AdditiveBlending,toneMapped:!1,uniforms:{icon:{value:K},clock:{value:0},empty:{value:0},zoom:{value:0},ready:{value:1}},vertexShader:`
      uniform float clock,empty,zoom,ready;
      attribute vec4 drop;
      attribute vec2 packet;
      varying vec2 v;
      varying vec4 mark;
      void main(){
        v=uv;
        vec4 eye=modelViewMatrix*vec4(drop.xyz,1.);
        float d=max(.001,-eye.z);
        float phase=drop.x*.93+drop.z*.41+clock*2.86;
        float fresh=1.-smoothstep(.12,1.11,drop.w);
        float flicker=sin(phase)*.5+.5;
        float stacked=min(1.,(packet.x-1.)*.5);
        float drift=flicker*.044;
        float light=mix(.148,.93+.27*empty,ready);
        if(packet.y>0.){
          // Pickup threads move to the lower right of the view. They
          // never touch the centre dot and remain behind solid objects.
          float u=clamp(drop.w,0.,1.);
          float part=u*u*(3.-2.*u);
          float side=packet.x;
          vec3 target=vec3(.22+.018*side,-.348,-.628);
          eye.xyz=mix(eye.xyz,target,part);
          eye.x+=sin(u*3.14159)*(.204*side+.1);
          eye.y+=sin(u*3.14159)*(.74+.11*side);
          eye.xy+=position.xy*vec2(.125,.226)*(1.-u*.46);
          light=sin(u*3.14159)*(1.-zoom*.62);
          mark=vec4(-1.,side,0.,light);
        }else{
          float high=1.+.22*stacked+.24*empty+.27*fresh;
          float scale=clamp(.79+d*.014,.82,1.44)*(1.-zoom*.12);
          if(packet.y<0.){
            // A stage drop starts on the actual victim. Give the casing a
            // short head start, then raise a single pennant per nearby pile.
            // Reserve a clear cone around the sight for the next target.
            float leader=step(-1.5,packet.y);
            float rise=smoothstep(.134,.421,drop.w);
            float unit=d/max(.1,projectionMatrix[1][1]);
            scale=min(scale,unit*mix(.235,.143,zoom))*mix(.38,.9,leader);
            float upper=eye.y+scale*high+drift;
            float gap=length(vec2(eye.x,clamp(0.,eye.y,upper)))/unit;
            float clearSight=smoothstep(.042,.197,gap);
            float size=mix(.46,1.,clearSight)*(.47+.53*rise);
            scale*=size;
            drift*=size*leader;
            light*=rise*mix(.39,.88,leader)*mix(.13,1.,clearSight);
          }
          eye.y+=.427*high*scale+drift;
          eye.xy+=position.xy*vec2(.517,1.102*high)*scale;
          light*=.83+flicker*.14+fresh*.27;
          mark=vec4(fresh,fract(clock*.81+phase*.093),stacked,light);
        }
        vec4 q=projectionMatrix*eye;
        float centre=length(q.xy/max(.001,q.w));
        mark.w*=mix(1.,.067+.532*smoothstep(.074,.38,centre),zoom);
        gl_Position=q;
      }`,fragmentShader:`
      uniform sampler2D icon;
      varying vec2 v;
      varying vec4 mark;
      void main(){
        vec2 p=v*2.-1.;
        vec3 violet=vec3(.44,.084,1.);
        vec3 white=vec3(.98,.69,1.);
        vec3 c;
        if(mark.x<0.){
          float r=dot(p,p);
          float spark=exp(-r*6.);
          float dash=exp(-p.x*p.x*92.-p.y*p.y*2.5);
          c=(violet*spark+white*dash)*1.42;
        }else{
          vec4 badge=texture2D(icon,v);
          float r=abs(p.x);
          float b=mark.y;
          float flow=exp(-32.*abs(v.y-b))*sin(b*3.14159);
          float beam=exp(-r*73.)*(.51+.48*flow+.32*mark.x);
          float bar=abs(p.x)-.29+v.y*.22;
          float side=exp(-96.*abs(bar))*(1.-smoothstep(.09,.62,v.y))*smoothstep(.023,.11,v.y);
          float extra=exp(-89.*abs(p.y-.65+.52*r))*(1.-smoothstep(.21,.36,r));
          c=badge.rgb*badge.a*.97;
          c+=violet*(beam+side*(.47+mark.z*.79))*(1.-smoothstep(.59,.98,v.y));
          c+=white*(exp(-r*12.)*flow+extra*mark.z);
        }
        gl_FragColor=vec4(c*mark.w,1.);
      }`});function X(a,t){const i=[];function u(n,l,s){const e=new o.InstancedMesh(n,l,64);e.name=s?"Supply / case":"Supply / ground",e.frustumCulled=!1,e.count=0,e.visible=!1,e.instanceMatrix.setUsage(o.DynamicDrawUsage),e.receiveShadow=!!s,G.add(e),i.push({mesh:e,anchor:s})}return a.traverse(n=>{n.isMesh&&u(n.geometry,n.material,n.matrixWorld.clone())}),u(t===A?E:Z,t),i}function C(a){if(x[a])return x[a];const t=new o.InstancedBufferGeometry,i=new o.PlaneGeometry(1,1);t.setIndex(i.index),t.setAttribute("position",i.attributes.position),t.setAttribute("uv",i.attributes.uv);function u(r,c){const f=new o.InstancedBufferAttribute(new Float32Array(c*100),c);return f.setUsage(o.DynamicDrawUsage),t.setAttribute(r,f),f}const n=u("drop",4),l=u("packet",2),s=new o.Mesh(t,k);s.name="Supply / pickup light",s.frustumCulled=!1,s.visible=!1,t.instanceCount=0,s.renderOrder=6,G.add(s);const e=X(w,A);return x[a]={g:t,sprite:s,drop:n,packet:l,cases:e}}const W=X(I,L);for(const{mesh:a}of C(0).cases)a.userData.preflight=!0;const P=new WeakMap,D=[];function _(a){for(const{mesh:t}of a)t.visible=t.count!==0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}function F(a,t,i,u,n){for(const{mesh:l,anchor:s}of a)s?l.setMatrixAt(l.count++,B.multiplyMatrices(t,s)):l.setMatrixAt(l.count++,B.copy(O).setPosition(i,u+.027,n))}function H(a,t){if(a?.isVector3)S.copy(a);else{const i=m.get(a);if(!i)return;S.fromArray(i.pos)}h.length===12&&h.shift(),h.push({from:S.clone(),at:t})}function R(){for(const a of x){a.g.instanceCount=0,a.sprite.visible=!1;for(const{mesh:t}of a.cases)t.count=0,t.visible=!1}for(const{mesh:a}of W)a.count=0,a.visible=!1}function j(a,t,i=0){if(R(),m.size)for(const e of m.keys())a.some(r=>r.id===e)||m.delete(e);if(!a.length&&!h.length)return;let u=0;D.length=0;const n=q.slots[2],l=n.reserve<q.limit(),s=n.reserve===0;k.uniforms.empty.value=s?1:0,k.uniforms.ready.value=l?1:0,k.uniforms.clock.value=t,k.uniforms.zoom.value=i,A.uniforms.level.value=(l?.86:.241)*(1-i*.45);for(const e of a){const{pos:r,id:c,special:f}=e;let p,v,y,b,d;if(e.o){if(!f||!e.o.visible||!e.cassette)continue;P.has(e)||P.set(e,t),d=t-P.get(e),p=e.o.position.x,v=e.o.position.y-.06,y=e.o.position.z,e.cassette.updateWorldMatrix(!0,!1),b=e.cassette.matrixWorld}else{m.has(c)||m.set(c,{at:t,pos:r}),d=Math.max(0,t-m.get(c).at);const U=.152*Math.exp(-8.3*d)*Math.abs(Math.sin(16*d));g.position.fromArray(r),g.position.y+=.021+U,g.rotation.set(.18*Math.exp(-d*8)*Math.sin(d*16),c*2.39996,.09*Math.exp(-d*8)*Math.cos(d*16)),g.updateMatrix(),b=g.matrix,p=r[0],v=r[1],y=r[2]}if(!f){F(W,b,p,v,y);continue}const M=C(Math.floor(u++/64));F(M.cases,b,p,v,y);const V=M.g.instanceCount++;M.drop.setXYZW(V,p,b.elements[13],y,d);let z=0;if(e.o){z=-1;for(const U of D)if(e.o.position.distanceToSquared(U)<3.08**2){z=-2;break}z===-1&&D.push(e.o.position)}M.packet.setXY(V,e.stack||1,z)}for(let e=h.length-1;e>=0;e--){const r=h[e],c=t-r.at;if(c>.354||c<0){h.splice(e,1);continue}const f=C(0);for(let p=0;p<3;p++){const v=(c-p*.038)/.272;if(v<0||v>1)continue;const y=f.g.instanceCount++;f.drop.setXYZW(y,r.from.x,r.from.y+.11,r.from.z,v),f.packet.setXY(y,p-1,1)}}for(const e of x)e.g.instanceCount&&(_(e.cases),e.sprite.visible=!0,e.drop.needsUpdate=e.packet.needsUpdate=!0);_(W)}return j.take=H,j.reset=()=>{h.length=0,m.clear(),R()},j};
;
window.RidgeFeedback=(b,De,W,Se,B,ze=[],ge=null,V=null)=>{const F=document.createElement("canvas"),e=F.getContext("2d");F.id="feedback",F.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",De.insertBefore(F,document.getElementById("flash"));let D=0,j=0,G=!1,Q=!1,K=!1,ve=!1,oe=0,L=0,U=0,ne=0,ke="",ae=0,ce=!1;const A=[],q=[],J=[],O=new Map,pe=[],R=new Map,_=new b.Vector3,N=b.MathUtils.clamp;let X=null,z=!1,ue=-1,fe="",$=0,ee=0,me=-1;const se=V?.charge.slice()||[],ye=V?.cooldowns.slice()||[],he=window.matchMedia?.("(prefers-reduced-motion: reduce)"),Te=Array.from({length:18},(t,a)=>({side:a%2?1:-1,y:(a*7%19+.5)/9.5-1,speed:1.43+.16*(a%5),phase:a*.61803%1}));function Ue(t){if(ee+=t,!V)return 0;const a=V.state(),o=W,n=!o.dead&&!o.stun,r=a.cast;r&&r===fe&&$>.27&&a.loading>0&&a.loading<=.27&&n&&(r==="warp"||r==="mirage")&&B(r==="warp"?"warpPrime":"veilPrime"),fe=r,$=a.loading;let f="";for(let l=0;l<se.length;l++)n&&se[l]<V.charge[l]&&ye[l]>0&&(f=V.hero.skills[l].type),se[l]=V.charge[l],ye[l]=V.cooldowns[l];return f&&B(f+"Ready"),!n||o.blind||he?.matches?0:o.dash>0||o.dashBrake>.074?1:RidgeWarpRemaining(o)>.404?2:fe==="mirage"&&$>0&&$<.38?3:o.cloak>1.19?4:0}function qe(t,a,o){const n=t.boost>0,r=V.hero.passive,f=n?t.boost:t.lock,l=N(n?f/r.duration:1-f/r.recharge,0,1),u=N(Math.min(a/1440,o/810),.68,1.63),c=n?V.hero.id==="shadow"?"#ece0ff":"#b5ffff":"#ffe1a3",s=n?V.hero.id==="shadow"?"#b591ff":"#53e6ff":"#ffad43";for(const g of[-1,1]){e.save(),e.translate(g*.276*a,-.011*o),e.scale(u,u),e.save(),e.scale(g,1),e.globalAlpha=.83,e.lineJoin="round",e.strokeStyle="#071c32dc",e.lineWidth=4,e.beginPath(),e.moveTo(-9,-67),e.lineTo(0,-57),e.lineTo(0,57),e.lineTo(-9,67),e.stroke(),e.strokeStyle=c,e.lineWidth=1.3,e.stroke(),e.fillStyle="#07152498",e.fillRect(1,-57,12,114);const p=57-114*l;e.fillStyle=s,e.fillRect(2,p,2.4,57-p);for(let m=0;m<=12;m++){const w=l>=m/12-.003;e.globalAlpha=w?.96:.34,e.fillStyle=w?c:"#dbeeff",e.fillRect(6,56-9.5*m,m%4===0?11:5,m%4===0?2.25:1.4)}e.globalAlpha=.975,e.fillStyle="#f8ffff",e.shadowColor=s,e.shadowBlur=4,e.beginPath(),e.moveTo(-2,p),e.lineTo(-9,p-4),e.lineTo(-9,p+4),e.fill(),e.fillStyle=c,e.fillRect(4,p-1.35,15,2.7),e.restore(),e.font="bold 14px Consolas, monospace",e.textAlign="center",e.shadowBlur=3,e.shadowColor="#00111d",e.fillStyle=c,e.lineWidth=3,e.strokeStyle="#001528b5";const y=g<0?n?"+20%":"CD":(Math.ceil(f*10-1e-7)/10).toFixed(1)+"s";e.strokeText(y,g*7,84),e.fillText(y,g*7,84),e.restore()}}function Be(t,a,o){const n=W,r=t===1,f=t===2,l=N(r?1-n.dash/(n.dashDuration||.37):f?(1-RidgeWarpRemaining(n))/.596:t===3?1-$/.38:(1.5-n.cloak)/.31,0,1),u=(window.RidgeControls?.options?.motion??100)*.01,c=Math.sin(l*Math.PI)**.71*u;if(!(c>.01))return;const s=r?n.dashDir.x*Math.cos(n.yaw)-n.dashDir.z*Math.sin(n.yaw):0,g=r?-n.dashDir.x*Math.sin(n.yaw)-n.dashDir.z*Math.cos(n.yaw):1;e.save(),e.globalCompositeOperation="lighter";for(const p of Te){const y=(p.phase+l*p.speed)%1,m=t===3?1-y:y,w=r?.34:.26,S=w*(.14+.86*c),v=a*.5*p.side*(1.14-w+m*w),h=o*.5*p.y,i=S*a*.5*(p.side*.46*g-s*.63),d=h*S*g*.64,x=c*Math.sin(Math.PI*y);e.strokeStyle=r?"#91d1ff":f?"#ac90ff":"#c894ff",e.globalAlpha=.13*x,e.lineWidth=2.43,e.beginPath(),e.moveTo(v,h),e.lineTo(v+i,h+d),e.stroke(),e.strokeStyle=r?"#cbffff":"#f4d9ff",e.lineWidth=.84,e.globalAlpha=.32*x,e.beginPath(),e.moveTo(v+.53*i,h+.53*d),e.lineTo(v+i,h+d),e.stroke()}e.restore()}const Qe={fire:"#ffad66",ignite:"#ff9851",storm:"#77ecff",tempest:"#87e1ff",ice:"#a1c5ff",comet:"#a1c5ff",hive:"#ff8170",zenith:"#ffe094",venom:"#a5f18d",chain:"#81e6ff",orbit:"#c0a7ff"},ie=[];let Le=0,He=0;function Pe(t,a,o,n,r,f,l){const u=window.RidgeControls?.options.figures||0;if(!ge||!o||!(a>0)&&!l||u===3||u===2&&!n&&!l)return;const c=r?"fx"+t:t;let s=R.get(c);if(s&&((u===1||s.frame<.64)&&s.age>.021||l&&(s.frame<.64||!a))&&(R.delete(c),R.set("previous"+ ++Le,s),s=null),(!s||s.age>.41)&&(s={count:0,sum:0,at:new b.Vector3,secondary:r}),s.sum+=a,a>0&&(!s.count||s.age>.015)&&s.count++,s.critical=!!n||s.age<.092&&s.critical,l&&(s.frame=0,s.breach=typeof l=="string"?l:"部件破坏"),f&&(s.ink=Qe[f]),s.age===void 0?s.at.copy(o):s.at.lerp(o,s.age<.031?.16:.714),s.age=0,R.delete(c),R.set(c,s),R.size>24){let g,p=1/0;for(const[y,m]of R){const w=we(m);if(w<p&&(g=y,p=w),!w)break}R.delete(g)}}const C={left:78,right:78,high:48,mix:0,etch:0};function Ye(t,a,o){const n=ge?.userData.clearAim,r=C.mix=n?.weight||0;C.etch=(n?.etch||0)/o;const f=Math.max(78,Math.min(.29*a,.5*t)/o-36),l=u=>Math.min(f,78+r*Math.max(0,(u||0)/o+23-78));C.left=l(n?.left),C.right=l(n?.right),C.high=Math.min(223,48+r*Math.max(0,(n?.high||0)/o+21-48))}function we(t){return t.frame<.64?3:t.critical?2:t.secondary?0:1}const Fe=(t,a)=>we(t)-we(a);function Oe(t,a,o){if(W.blind||W.dead||window.RidgeControls?.options.figures===3)return;const n=Array.from(R.values()),r=he?.matches,f=t/o,l=a/o;n.length>1&&n.sort(Fe),ie.length=0;for(let u=n.length-1;u>=0&&ie.length<10;u--){const c=n[u];if(_.copy(c.at).project(ge),_.z<0||_.z>1||Math.max(Math.abs(_.x),Math.abs(_.y))>1.06)continue;const s=c.age,g=Math.min(1,s/.18),p=c.frame<.64,y=_.x*f*.5;c.side||(c.side=y<-34||Math.abs(y)<53&&A.length?-1:1),Math.abs(y)>f*.32?c.side=y<0?1:-1:Math.abs(y)>89&&Math.abs(y)<f*.27&&(c.side=y<0?-1:1);const m=c.side;let w=y+m*(33+49*Math.max(0,1-Math.abs(y)*.014));const S=-_.y*l*.5-32-(r?0:s*28),v=f*.5-(c.count>1||p?119:78),h=m<0?C.left:C.right,i=Math.abs(S)<C.high+(p?64:41);i&&m*w<h&&(w=m*h),w=N(w,-Math.max(22,v),Math.max(22,v));let d=i&&m*w<h?Math.min(S,-C.high-17):S;A.length&&w>0&&w<C.right+161&&d<28&&d>-32-A.length*26&&(d=-32-A.length*26);const x=Math.max(42-l*.5,Math.min(S,-C.high)-112);Math.abs(d)<C.high&&m*w<h&&(d=-C.high-17);for(let k=0;k<ie.length&&d>=x;k++){let M=d;for(const Y of ie){const re=Y[2]||p?46:27;Math.abs(w-Y[0])<(Y[2]||p?116:104)&&Math.abs(d-Y[1])<re&&(M=Math.min(M,Y[1]-re))}if(M===d)break;d=M}if(d<x)continue;ie.push([w,d,p]);const P=(p?1:c.secondary?.79:c.critical?1.095:1)*(r?1:1+.106*Math.sin(g*Math.PI));e.save(),e.translate(Math.floor(w),Math.floor(d)),e.scale(P,P),e.globalAlpha=(c.secondary?.91:1)*(1-b.MathUtils.smoothstep(s,.42,.758)),e.textBaseline="middle",e.textAlign=m>0?"left":"right",e.font='italic 800 21px "Segoe UI",sans-serif',e.shadowColor="#000b",e.shadowBlur=3,e.shadowOffsetY=1.3,e.fillStyle=c.critical||p?"#ffdb77":c.ink||(c.secondary?"#acf5ff":"#f5f8f5"),e.strokeStyle="#161315d9",e.lineWidth=2.43;const I=c.sum>0?String(Math.max(1,Math.round(c.sum))):"";if(I&&(e.strokeText(I,0,0),e.fillText(I,0,0)),I&&(c.critical||p)&&(e.save(),e.translate(-m*7,0),e.rotate(Math.PI/4),e.fillRect(-2.3,-2.3,4.6,4.6),e.restore()),c.count>1){const k=m*(6+e.measureText(I).width);e.font='bold 12px "Segoe UI","Microsoft YaHei",sans-serif',e.fillStyle="#e3e7e6",e.lineWidth=1.56;const M=c.count+" 击";e.strokeText(M,k,1.3),e.fillText(M,k,1.3)}if(p){const k=I?-20:0,M=c.breach==="施法打断";e.font='bold 14px "Microsoft YaHei",sans-serif',e.fillStyle=M?"#91f7ff":"#ffdd91",e.lineWidth=2.34,e.strokeText(c.breach,0,k),e.fillText(c.breach,0,k),e.save(),e.translate(-m*9,k),e.transform(m,0,0,1,0,0),e.beginPath(),e.moveTo(-6,-5),e.lineTo(0,-5),e.lineTo(-3,0),e.lineTo(-6,4),e.closePath(),e.moveTo(5,5),e.lineTo(-1,5),e.lineTo(2,0),e.lineTo(5,-4),e.closePath(),e.lineWidth=1.5,e.stroke(),e.fill(),e.restore()}e.restore()}}function Ve(t){const a=document.createElement("canvas");a.width=320,a.height=320;const o=a.getContext("2d",{willReadFrequently:!0});o.translate(160,160),o.scale(4,4);const n=t?["#f6a63b","#ffecb6","#714025","#291e19"]:["#cb482d","#ffdfb9","#652e21","#261f1c"];function r(s,g,p,y,m){const w=o.createLinearGradient(g,p,y,m);for(let S=0;S<s.length;S++)w.addColorStop(S/(s.length-1),s[S]);return w}function f(s,g,p,y=1){o.beginPath();for(const m of s)o.lineTo(...m);o.closePath(),g&&(o.fillStyle=g,o.fill()),p&&(o.lineWidth=y,o.strokeStyle=p,o.stroke())}const l=r([n[2],n[1],n[0],n[2],n[1]],-20,-24,17,28),u=r(["#405063","#192330","#090f17","#19232e"],-2,-26,4,26),c=[[-24,-13],[-17,-21],[-11,-21],[0,-27],[11,-21],[17,-21],[24,-13],[24,4],[17,17],[0,27],[-17,17],[-24,4]];o.save(),o.shadowColor="#040810e0",o.shadowBlur=16,o.shadowOffsetY=9,f(c,u,"#141c21",4),o.restore(),f(c,u,l,1.87),o.save(),o.scale(.905,.905),f(c,null,"#8c9ca066",.97),o.restore();for(let s=0;s<2;s++){o.save(),o.scale(s?-1:1,1),f([[0,25],[16,15],[22,3],[17,9],[12,14]],l),f([[1,-23],[12,-18],[16,-18],[21,-12],[13,-15]],l);for(let g=0;g<3;g++)f([[21,-6+g*3],[24,-9+g*3],[24,-7+g*3],[21,-4+g*3]],n[g===0?1:0]);for(let g=0;g<7;g++)o.save(),o.rotate((g-3)*.108),o.fillStyle=g%2?"#ad9061":n[1],o.fillRect(17.9,-.35,g%2?.85:1.7,.7),o.restore();o.beginPath(),o.arc(0,0,16.2,-1.09,1.06),o.strokeStyle=n[1],o.lineWidth=.52,o.stroke(),f([[0,-16],[14,8],[8,8],[0,-6]],l),f([[0,-16],[14,8],[9,6]],n[1]),f([[0,-3],[7,9],[3,8],[0,4]],n[0]),f([[0,17],[9,12],[2,14]],n[1]),o.restore()}return t&&(o.save(),o.translate(0,10.3),o.rotate(Math.PI/4),o.fillStyle=n[1],o.fillRect(-1.93,-1.93,3.86,3.86),o.restore()),a}function Me(t,a,o){const n=document.createElement("canvas");n.width=t,n.height=a;const r=n.getContext("2d",{willReadFrequently:!0});return r.translate(t*.5,a*.5),o(r),n}function be(t,a,o,n,r){return Me(t,a,f=>{const l=f.createRadialGradient(0,0,o,0,0,n);for(const[u,c]of r)l.addColorStop(u,c);f.fillStyle=l,f.fillRect(-t*.5,-a*.5,t,a)})}function Ie(t,a){return Me(t,2,o=>{const n=o.createLinearGradient(-t*.5,0,t*.5,0);for(const[r,f]of a)n.addColorStop(r,f);o.fillStyle=n,o.fillRect(-t*.5,-1,t,2)})}const Ee=be(512,512,.38*256,1.28*256,[[0,"#41020200"],[.51,"#6010051a"],[.85,"#79040083"],[1,"#280000d0"]]),je=be(256,256,13.56,128,[[0,"#ff270d74"],[1,"#e21d0500"]]),Ge=be(128,128,2,64,[[0,"#ffc0767c"],[1,"#ff794700"]]),Ke=Ie(512,[[0,"#03060a00"],[.17,"#071018c9"],[.46,"#0a1119eb"],[.75,"#0a0e14d4"],[1,"#08080800"]]),Je=["#fa6241","#ffcb6c"].map(t=>Ie(496,[[0,"#fb8c4a00"],[.31,t],[1,"#ff885400"]])),_e=Me(576,200,t=>{t.scale(2,2),t.translate(0,218);const a=t.createLinearGradient(-121,0,121,0);a.addColorStop(0,"#dd170000"),a.addColorStop(.5,"#ff3b12"),a.addColorStop(1,"#dd170000"),t.fillStyle=a,t.shadowColor="#f22",t.shadowBlur=19;const o=-Math.PI/2;t.beginPath(),t.arc(0,0,234,o-.489,o+.489),t.arc(0,22,246,o+.455,o-.455,!0),t.closePath(),t.fill()}),Ne=[Ve(!1),Ve(!0)];function Xe(){X=null,D=j=oe=L=U=ne=ae=0,q.length=A.length=0,z=!1,ue=me=-1,fe="",$=ee=0;for(let t=0;t<se.length;t++)se[t]=V.charge[t],ye[t]=V.cooldowns[t];R.clear(),O.clear(),J.forEach(t=>t.rig.visible=t.weapon.visible=!1),J.length=0}function Ze(){return{id:++He,rank:0}}function $e(t){t?.rank&&B(t.name,!1,t.origin,0,t.contact)}function et(t,a,o,n=!1,r=0,f=!1,l=!1,u="",c=!1,s=null,g=null){r&&Pe(t,r,o,a,l,u,c);const p=performance.now();if(O.size>32)for(const[S,v]of O)p-v.when>770&&O.delete(S);const y=l?0:s?.id,m=y&&O.get(t),w=!!a||!!(m&&m.group===y&&m.critical);if(O.set(t,{critical:w,when:p,group:y}),l){if(f||D>0&&!z||ee-ue<.131)return;ue=ee,B("elementHit",!1,o)}else{const S=n?a?"plateHead":"plateHit":a?"critical":"hit";if(s){const v=(c?4:0)+(a?2:0)+1;v>s.rank&&(s.rank=v,s.name=S,s.contact=g,s.origin=o?.clone?.()||o)}else f||B(S,!1,o)}Q&&D>.22||G&&!a&&D>.106&&!z||(z=l,G=a,Q=!1,D=z?.124:.165)}function tt(t,a=28){U=.65,ne=0;const o=b.MathUtils.clamp(Math.sqrt(a/28),.56,1.41);if(t){const n=t.clone().sub(W.pos),r=Math.atan2(n.x,-n.z),f=Math.sin(r+W.yaw);ne=b.MathUtils.clamp(f*1.46,-1,1)*o;const l=q.find(u=>Math.cos(u.bearing-r)>.91);l?(l.time=.96,l.bearing=r,l.strength=Math.min(1.52,Math.max(o,l.strength+.085))):(q.length===4&&q.shift(),q.push({bearing:r,time:.96,strength:o}))}return B("wound",!1,t,0,{amount:a}),ne}function ot(t,a,o=!1){const n=O.get(t),r=!!(n?.critical&&performance.now()-n.when<770);if((ee>=me||r)&&(ve=o,K=r,r&&(me=ee+.092),ke=a?.name||(t<0?a?.dummy?"训练假人":"训练靶":t>6?"BOT  "+(t-6):"P"+t)),Q=!0,z=!1,G=K,O.delete(t),j=1.54,D=.32,L=a?.abyssChain?.()??(oe>=-1e-7?L+1:1),oe=V?.arena?10:3.55,!o&&!R.has(t)&&(A.unshift({age:0,head:r,chain:L,y:0}),A.length>3&&A.pop()),!V?.arena){Ce(L,r);return}if(X){X.count=L,X.direct||=r;return}const f=X={count:L,direct:r};queueMicrotask(()=>{X===f&&(X=null,Ce(f.count,f.direct))})}function Ce(t,a){B(t>1?a?"precisionChain":"chain":a?"precision":"eliminate",!1,null,0,{streak:t})}function nt(t){if(!t||!t.dummy&&!t.remote||t.cloaked||t.root.userData.masked)return;const a=t.dummy||t.root,o=t.dummy?"dummy":t.hero==="shadow"?"shadow":"arc";let n=pe.find(d=>!d.visible&&d.userData.fallLook===o);if(!n){if(pe.filter(d=>d.userData.fallLook===o).length>=5)return;n=RangeModels.operator({mask:o==="shadow",aurora:o==="arc"}),n.userData.fallLook=o,Se.add(n),Se.userData.hubShadows?.add(n),pe.push(n)}n.visible=!0,n.position.copy(t.root.position),n.rotation.copy(a.rotation);const r=a.userData.snapshot();n.userData.inherit(r);const f=n.userData.gun,l=a.userData.gun,u=l.visible,c=l.getWorldPosition(new b.Vector3),s=l.getWorldQuaternion(new b.Quaternion),g={grounded:!0,dead:!0,stun:0,stride:0,run:0};n.userData.pose(g,0,0,0,0);const p=J.length%2===0?1:-1,y=.62*l.getWorldScale(new b.Vector3).x,m=new b.Vector3(0,.04,-.032).multiplyScalar(y);c.add(H.copy(m).applyQuaternion(s));const w=new b.Vector3(p*.56,.24,-.18).applyQuaternion(n.quaternion).addScaledVector(r.velocity,.78),S=new b.Vector3(-1.28,p*1.1,p*3.62).applyQuaternion(s),v=3.4+w.length()*1.42,h=ze.map(d=>d.userData.bounds).filter(d=>d&&d.distanceToPoint(c)<v),i=at.map(([d,x,P,I,k])=>({local:new b.Vector3(d,x,P).multiplyScalar(y).sub(m),r:I*y,metal:k}));J.push({rig:n,t:0,pose:g,held:u,weapon:f,at:c,facing:s,centre:m,velocity:w,omega:S,bounds:h,points:i,carry:0,last:-1,sleep:0,vy:0})}const at=[[0,.109,-.84,.038,1],[0,.109,-.65,.042,1],[0,.109,-.495,.064,1],[0,.109,-.34,.068,1],[0,.079,-.15,.071,1],[0,.076,.04,.082,1],[0,.088,.279,.057,0],[0,.087,.471,.051,0],[0,.119,.647,.039,0],[0,-.044,.647,.043,0],[0,.283,.024,.052,1],[0,-.124,.18,.049,0],[0,-.261,-.09,.047,0],[0,-.261,.012,.042,0]],H=new b.Vector3,te=new b.Vector3,E=new b.Vector3,T=new b.Vector3,le=new b.Vector3,xe=new b.Vector3,Z=new b.Vector3,Re=new b.Quaternion,de=new b.Quaternion,st=new b.Vector3(13,14,92),Ae=new b.Vector3;function We(t,a){return le.crossVectors(H,a).applyQuaternion(de).multiply(st).applyQuaternion(t.facing),1/(1+xe.crossVectors(le,H).dot(a))}function it(t,a){const o=.008333333333333333,n=t.velocity,r=t.omega;t.carry+=Math.min(.125,a);let f=0,l=0;for(;t.carry>=o&&t.sleep<12;){t.carry-=o,n.y-=9.81*o,t.at.addScaledVector(n,o);const u=r.length();u>1e-4&&(Re.setFromAxisAngle(le.copy(r).divideScalar(u),u*o),t.facing.premultiply(Re).normalize()),de.copy(t.facing).invert();let c=!1;for(const s of t.points){te.copy(H.copy(s.local).applyQuaternion(t.facing)).add(t.at);let g=s.r-te.y;T.set(0,1,0);for(const v of t.bounds){v.clampPoint(te,E),E.subVectors(te,E);const h=E.lengthSq();if(!(h>=s.r*s.r))if(h>1e-10){const i=Math.sqrt(h);s.r-i>g&&(g=s.r-i,T.copy(E).divideScalar(i))}else{let i=1/0;for(const d of["x","y","z"]){const x=te[d]-v.min[d],P=v.max[d]-te[d];Math.min(x,P)<i&&(i=Math.min(x,P),E.setScalar(0),E[d]=x<P?-1:1)}s.r+i>g&&(g=s.r+i,T.copy(E))}}if(g<=0)continue;c=c||T.y>.57,t.at.addScaledVector(T,Math.min(.018,g*.72)),H.addScaledVector(T,-s.r),xe.crossVectors(r,H).add(n);const p=-xe.dot(T);if(p<=0)continue;const y=We(t,T),m=p*(p>.87?s.metal?1.251:1.132:1)*y;n.addScaledVector(T,m),r.addScaledVector(le,m),Z.crossVectors(r,H).add(n),Z.addScaledVector(T,-Z.dot(T));const w=Z.length();if(w>1e-4){Z.divideScalar(w);const v=Math.min(m*.52,w*We(t,Z));n.addScaledVector(Z,-v),r.addScaledVector(le,-v)}const S=p*Math.sqrt(y);S>f&&(f=S,l=s.metal,Ae.copy(t.at).add(H))}r.clampLength(0,18).multiplyScalar(c?.924:.9992),t.sleep=c&&r.lengthSq()<.065&&n.lengthSq()<.004?t.sleep+1:0}f>.82&&t.t-t.last>.091&&t.t>.036&&(t.last=t.t,B("rifleDrop",!0,Ae,0,{velocity:f,steel:l})),t.weapon.visible=!0,t.weapon.position.copy(t.at).sub(H.copy(t.centre).applyQuaternion(t.facing)),t.weapon.parent.worldToLocal(t.weapon.position),t.weapon.parent.getWorldQuaternion(de).invert(),t.weapon.quaternion.copy(t.facing).premultiply(de)}function lt(t){for(let h=J.length-1;h>=0;h--){const i=J[h];if(i.t+=t,i.t>1.68){i.rig.visible=i.weapon.visible=!1,J.splice(h,1);continue}if(i.t<1.38){const d=(P,I)=>{let k=0;for(const M of i.bounds)M.max.y<=I&&M.max.y>k&&P.x>=M.min.x&&P.x<=M.max.x&&P.z>=M.min.z&&P.z<=M.max.z&&(k=M.max.y);return k},x=i.rig.position;if(i.vy-=t*10.8,x.y=Math.max(d(x,x.y+.085),x.y+i.vy*t),i.rig.userData.pose(i.pose,0,0,0,t),!i.held){i.weapon.visible=!1;continue}}i.held?it(i,t):i.weapon.visible=!1}for(let h=q.length-1;h>=0;h--)(q[h].time-=t)<=0&&q.splice(h,1);for(let h=A.length-1;h>=0;h--){const i=A[h];i.age+=t,i.y=b.MathUtils.damp(i.y,h*26,23,t),i.age>1.36&&A.splice(h,1)}j-=t,oe-=t,D-=t,U=Math.max(0,U-t),ae-=t;const a=Ue(t),o=W.hp,n=V?.maxLife()||200,r=W.dead&&V?.returning?.(),f=N((.43-o/n)/.375,0,1)*(r?b.MathUtils.smoothstep(W.dead,.54,2.11):1);o||(oe=-1),f>.51&&o>0&&ae<=0&&(B("pulse",!1,null,0,{risk:f}),ae=1.072-.316*f);for(const[h,i]of R)i.frame!==void 0&&(i.frame+=t),(i.age+=t)>.758&&R.delete(h);const l=innerWidth,u=innerHeight,c=N(u/900,.68,1.73),s=N(Math.min(devicePixelRatio,Math.sqrt(32e5/(l*u))),1,2),g=Math.round(l*s),p=Math.round(u*s);(F.width!==g||F.height!==p)&&(F.width=g,F.height=p,ce=!1);const y=o>0&&!W.dead&&!W.blind&&V?.hero.passive?.duration&&V.state(),m=y&&(y.boost>0||y.lock>0&&V.hero.passive.recharge>0),w=!m&&!a&&!R.size&&!f&&!U&&!q.length&&D<=0&&j<=0;if(w&&ce)return;if(e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,l+1,u+1),w){ce=!0;return}ce=!1,e.save(),e.translate(l/2,u/2),a&&Be(a,l,u),m&&qe(y,l,u);const S=(window.RidgeControls?.options.flare??100)*.01;(f||U)&&(e.save(),e.scale(l/2,u/2),e.globalAlpha=Math.min(.93,U*1.07*S+f*(.49+S*(.08+.19*Math.max(0,ae)**4))),e.drawImage(Ee,-1,-1,2,2),e.restore()),e.scale(c,c);for(const h of q){e.save(),e.rotate(h.bearing+W.yaw+W.yawKick);const i=(1-b.MathUtils.smoothstep(.96-h.time,0,.16))*h.strength;e.translate(0,11*i),i>0&&S>0&&(e.globalAlpha=i*.51*S,e.drawImage(je,-236,-611,472,472)),e.globalAlpha=Math.min(1,h.time*2.52);const d=144*(1+.077*(h.strength-1)),x=-Math.PI/2;e.drawImage(_e,-d,-268,2*d,100),e.globalAlpha*=.74+.14*i,e.strokeStyle="#ffb38a",e.lineWidth=1.52,e.beginPath(),e.arc(0,0,233,x-.081-.063*i,x+.081+.063*i),e.stroke(),e.restore()}(R.size||D>0||A.length)&&Ye(l,u,c),R.size&&Oe(l,u,c);const v=window.RidgeControls?.options.marker||0;if(D>0&&(v===0||v===1&&(G||Q))){const h=Q?.32:z?.124:.165,i=1-D/h,d=he?.matches?0:Math.exp(-16*i),x=(Q?5.6:4.65)+C.mix*Math.max(.7,C.etch-3.25)+d*1.15,P=x+(Q?7:z?3.6:G?5.8:5.15)+d*.55,I=Q?"#ff6654":G?"#ffcf72":z?"#acf0ff":"#f7fcff";e.save(),e.globalAlpha=(z?.74:1)*(1-b.MathUtils.smoothstep(i,.44,1)),e.rotate(Math.PI/4),e.beginPath();for(let M=0;M<4;M++)e.moveTo(x,0),e.lineTo(P,0),e.rotate(Math.PI/2);e.lineCap="round";const k=Math.max(1.04/c,Q?1.63:G?1.47:z?1.05:1.29);e.lineWidth=k+1.18,e.strokeStyle="#100d18a6",e.stroke(),e.lineWidth=k,e.strokeStyle=I,e.stroke(),e.restore()}for(let h=0;h<A.length;h++){const i=A[h],d=i.age,x=Math.min(d/.134,1),P=1-(1-x)**3,I=.91+.09*P+.085*Math.sin(x*Math.PI);e.save();const k=C.right+9+17*(1-P),M=.5*l/c-(i.chain>1?137:76);e.translate(Math.min(k,M),5-8*P-i.y-(k>M?C.high+21:0)),e.scale(I,I),e.globalAlpha=Math.max(0,Math.min(1,d*36,(1.18-d)*3.4)),e.shadowColor="#070712",e.shadowBlur=5,e.shadowOffsetY=1,e.fillStyle=i.head?"#ffd68e":"#fff3d8",e.font='italic 900 21px "Segoe UI",sans-serif',e.fillText("+1",0,0),e.font='bold 14px "Microsoft YaHei",sans-serif',e.fillText(i.head?"爆头":"击杀",34,-1),i.chain>1&&(e.fillStyle="#fef2c0",e.fillText(i.chain+" 连杀",73,-1)),e.restore()}if(j>0){const h=1.54-j,i=1-Math.exp(-h*25),d=K?"#ffcb6c":"#fa6241",x=L>=2?1:0;e.save(),e.globalAlpha=Math.max(0,Math.min(1,h*24,j*3.4)),e.translate(0,Math.min(289,.319*u/c)+14*(1-i)),e.drawImage(Ke,-152,-22,304,44);const P=Je[+K];i>0&&(e.drawImage(P,0,0,496*i,2,-124,21.5,248*i,1.34),e.drawImage(P,0,0,496*i,2,-124,-22,248*i,.64)),e.textAlign="left",e.textBaseline="middle",e.fillStyle=d,e.font='700 11px "Microsoft YaHei",sans-serif',e.fillText(ve?K?"弱点击破":"目标击破":K?"爆头击杀":"已击杀",-45,-9),e.fillStyle="#faf8f2",e.font='bold 16px "Segoe UI","Microsoft YaHei",sans-serif',e.fillText(ke,-45,7,x?95:140),x&&(e.fillStyle=d,e.font='italic 800 20px "Segoe UI",sans-serif',e.fillText("×"+L,62,0,52)),e.translate(-82,0);const I=i+.211*Math.sin(Math.min(1,h/.185)*Math.PI);if(e.scale(I,I),e.drawImage(Ne[+K],-44,-44,88,88),h<.36){e.globalAlpha*=1-h/.36;const k=1-Math.exp(-h*8);e.globalCompositeOperation="lighter",e.drawImage(Ge,-32,-32,64,64);for(let M=0;M<15;M++){const Y=2.4*M,re=18+(9+M%6*7)*k;e.save(),e.translate(Math.cos(Y)*re*1.16,Math.sin(Y)*re*.83+49*h*h),e.rotate(Y),e.fillStyle=M%2?"#fff3bd":d,e.fillRect(0,0,1.6+M%5*(1-k),1.15),e.restore()}}e.restore()}e.restore()}return{reset:Xe,update:lt,damage:tt,confirm:ot,hit:et,fall:nt,openSpread:Ze,finishSpread:$e,breach(t,a,o){Pe(t,0,a,!1,!1,"",o)},get roll(){return he?.matches?0:ne*.022*Math.exp((U-.65)*12)*Math.sin((.65-U)*33)},get impact(){return U}}};
;
window.RidgeResidue=(a,q,O)=>{const f=a.Vector3,D=a.Quaternion,y=38,z=176,S=new f(0,0,1),R=new D,d=new f,E=new a.Matrix4,H=[13285030,9606808,11303251,12836068,7899479,8680310,8226698,7759964],J=[.696,.314,.571,.244,.312,.293,.356,.536],K=[.77,.43,.63,.39,.47,.51,.37,.42],L=[.395,.255,.353,.229,.286,.296,.23,.254],F=H.map(n=>new a.Color(n)),x=new a.InstancedBufferAttribute(new Float32Array(y*4),4);x.setUsage(a.DynamicDrawUsage);const _=new a.BoxGeometry(2,2,2);_.setAttribute("veil",x);const N=new a.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{lattice:{value:O}},vertexShader:`
      attribute vec4 veil;
      varying vec4 state;
      varying vec3 eye,cap,sand,worldUp;
      void main(){
        cap=position;state=veil;
        vec3 d=cameraPosition-instanceMatrix[3].xyz;
        mat3 basis=mat3(instanceMatrix);
        vec3 size2=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
        eye=(d*basis)/max(vec3(1.e-8),size2);
        worldUp=(vec3(0.,1.,0.)*basis)*inversesqrt(max(vec3(1.e-8),size2));
        sand=instanceColor;
        vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);
        state.z*=smoothstep(.19,.72,-view.z);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      uniform sampler2D lattice;
      varying vec4 state;
      varying vec3 eye,cap,sand,worldUp;
      float patch35(vec3 p){
        vec3 base=floor(p),r=fract(p);r*=r*(3.-2.*r);
        vec2 uv=base.xy+r.xy+base.z*vec2(37.,17.);
        vec2 layers=texture2D(lattice,(uv+.5)/128.).rg;
        return mix(layers.r,layers.g,r.z);
      }
      void main(){
        // Front face intersections retain the contact with a solid surface.
        // Integrate the sphere within the oriented, non-uniformly scaled box.
        vec3 dir=normalize(cap-eye);
        float along=dot(cap,dir);
        float range2=1.+along*along-dot(cap,cap);
        if(range2<=0.||state.z<.004)discard;
        float chord=sqrt(range2);
        float age=state.y,seed=state.x;
        vec3 mid=cap-along*dir;
        vec3 dp=dir*chord*(2./6.);
        vec3 advect=vec3(seed*.38,seed,seed*1.97-1.7*age)-worldUp*age*.7;
        vec3 p=mid-dp*2.5;
        float cover=0.,sky=0.,fires=0.;
        for(int i=0;i<6;++i){
          vec3 q=p*(2.87+.61*age)+advect;
          float a=patch35(q);
          float b=patch35(q*2.76+vec3(.84*a,-age,age));
          float d=.651*a+.349*b;
          float z=p.z+.18+.36*age;
          float lobe=1.-dot(p,p);
          // A dense centre separating into a torus along the impact normal.
          float radial=length(p.xy);
          float ring=1.+.38*exp(-29.*pow(abs(radial-.274-.22*age),2.));
          float particulate=smoothstep(.239,.705,d+.11*lobe-.12*age);
          float layer=max(0.,lobe)*smoothstep(-.44,.03,z)*particulate*ring;
          float weight=layer*(1.-.123*cover);
          cover+=weight;
          sky+=weight*(.72+.53*dot(worldUp,p)+.26*(b-.5));
          fires+=weight*max(0.,1.-3.2*dot(p,p));
          p+=dp;
        }
        float optical=cover*chord*state.z*.419;
        if(optical<.004)discard;
        float trans=exp(-optical);
        vec3 shade=sand*max(.25,sky/max(.005,cover));
        vec3 flicker=state.w<0.?vec3(.31,1.119,2.26):vec3(2.17,.816,.296);
        shade+=flicker*abs(state.w)*min(1.,fires*1.41)*exp(-age*17.);
        gl_FragColor=vec4(shade,1.-trans);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new a.InstancedMesh(_,N,y);i.name="Spall / dust in suspension",i.frustumCulled=!1,i.count=0,i.instanceMatrix.setUsage(a.DynamicDrawUsage),i.setColorAt(0,F[0]),i.instanceColor.setUsage(a.DynamicDrawUsage),i.renderOrder=2,q.add(i);const I=Array.from({length:y},()=>({p:new f,v:new f,r:new D,t:2,ttl:1})),W=Array.from({length:z},()=>({p:new f,v:new f,t:2,ttl:1})),B=new f,w=new f;let $=0,T=0,b=0,P=1771;const p=()=>(P=Math.imul(P,1664525)+1013904223>>>0)/4294967296,u=new a.InstancedBufferGeometry;u.setAttribute("position",new a.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),u.setIndex([0,1,2,1,3,2]);const U=n=>{const t=new a.InstancedBufferAttribute(new Float32Array(z*4),4).setUsage(a.DynamicDrawUsage);return u.setAttribute(n,t),t},X=U("origin35"),Y=U("path35"),k=U("ink35"),ee=new a.ShaderMaterial({transparent:!0,depthWrite:!1,blending:a.AdditiveBlending,toneMapped:!1,side:a.DoubleSide,forceSinglePass:!0,vertexShader:`
      attribute vec4 origin35,path35,ink35;
      varying vec2 edge;
      varying vec4 shade;
      void main(){
        vec3 head=(modelViewMatrix*vec4(origin35.xyz,1.)).xyz;
        vec3 trail=mat3(modelViewMatrix)*path35.xyz;
        float depth=max(.05,-head.z);
        vec3 side=cross(trail,head);
        float span2=dot(side,side);
        side=span2>1.e-10?side*inversesqrt(span2):vec3(1.,0.,0.);
        float width=path35.w+.00141*depth;
        vec3 p=head-(1.-position.y)*trail+side*position.x*width;
        vec3 straight=normalize(trail+vec3(1.e-7,0.,0.));
        p+=straight*(position.y-.5)*.73*width;
        edge=position.xy;
        shade=vec4(ink35.rgb,ink35.a*smoothstep(.084,.55,depth));
        shade.rgb*=mix(.25,1.,origin35.w);
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 edge;
      varying vec4 shade;
      void main(){
        float r2=edge.x*edge.x;
        float body=smoothstep(0.,.647,edge.y)*(1.-smoothstep(.79,1.,edge.y));
        float hot=exp(-35.*r2);
        float haze=exp(-3.75*r2);
        vec3 color=shade.rgb*mix(vec3(.861,.531,.359),vec3(1.),edge.y);
        float amp=body*(hot+.222*haze);
        gl_FragColor=vec4(color*amp,shade.a*min(1.,3.1*body));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),m=new a.Mesh(u,ee);m.name="Spall / glints",m.frustumCulled=!1,m.visible=!1,m.renderOrder=3,q.add(m);function te(n,t,M=!1,e=!1,l=0,s=null,o=0){const v=M?e?6:7:l,g=v===3,h=v===1,A=h?8+Math.floor(5*o):g?6:M?e?9:3:v===5?3:v===0&&o>.43?2:0;b=1,d.copy(t).normalize(),d.lengthSq()<.999&&d.copy(S);const c=I[$++%y];c.t=0,c.k=v,c.seed=27*p(),c.ttl=K[v]*(.878+.246*p()),c.p.copy(n).addScaledVector(d,.012),c.r.setFromUnitVectors(S,d).multiply(R.setFromAxisAngle(S,p()*Math.PI*2)),c.v.copy(d).multiplyScalar(.236+p()*.357),s&&c.v.addScaledVector(s,.682*o),c.v.x+=p()*.239-.083,c.v.y+=.15,c.heat=g?-.62:h||e?1:v===5?.54:.096;for(let Z=0;Z<A;Z++){const r=W[T++%z];r.t=0,r.p.copy(n).addScaledVector(d,.008);const C=p(),Q=p()*6.283185,V=.09+p()*.683,j=Math.sqrt(1-V*V);r.v.set(Math.sin(Q)*j,Math.cos(Q)*j,V).applyQuaternion(c.r),s&&r.v.addScaledVector(s,.421+o*2.13);const G=r.v.dot(d);G<0&&r.v.addScaledVector(d,-1.83*G),r.v.normalize().multiplyScalar((h?3.2:1.9)+(h?9.98:e?5.716:g?4.37:2.51)*C),r.ttl=(.077+.147*C)*(e||h?1:g?.786:.64),r.drag=4.874+3.791*(1-C),r.energy=e?1:h?.91:g?.73:.55,r.width=.0032+.005*p(),r.rest=!1,r.glass=g}}function ae(n){if(b<=0)return;b-=n;let t=0;const M=Math.exp(-3.61*n);for(const e of I){if(e.t>=e.ttl||(e.t+=n,e.t>=e.ttl))continue;const l=e.t/e.ttl,s=M;e.p.addScaledVector(e.v,(1-s)/3.61),e.v.multiplyScalar(s),e.v.y+=.86*n;const o=.056+L[e.k]*(.169+1.11*Math.sqrt(l));B.set(o,o*(.774+.394*l),o*(.526+.215*l)),i.setMatrixAt(t,E.compose(e.p,e.r,B)),i.setColorAt(t,F[e.k]),x.setXYZW(t++,e.seed,l,J[e.k]*(1-l)**1.92,e.heat)}i.count=t,i.visible=t>0,t&&(i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=x.needsUpdate=!0),t=0;for(const e of W){if(e.t>=e.ttl||(e.t+=n,e.t>=e.ttl))continue;const l=Math.exp(-n*e.drag);if(e.p.addScaledVector(e.v,(1-l)/e.drag),e.v.multiplyScalar(l),e.v.y-=9.81*n,e.p.y<.025&&e.v.y<0){if(e.rest){e.t=e.ttl;continue}e.p.y=.025,e.v.y*=-.382,e.energy*=.561,e.rest=!0}const s=1-e.t/e.ttl,o=s*s*e.energy,{x:v,y:g,z:h}=e.p;if(X.setXYZW(t,v,g,h,e.energy),w.copy(e.v).multiplyScalar(Math.min(e.t,.014+.007*s)),Y.setXYZW(t,w.x,w.y,w.z,e.width),e.glass){const A=.61+.39*Math.cos(183*e.t);k.setXYZW(t++,1.02*o,2.99*o,5.31*o,Math.min(1,2.87*s)*A)}else k.setXYZW(t++,6.13*o,(.35+2.17*s)*o,(.067+1.159*s*s)*o,Math.min(1,2.87*s))}u.instanceCount=t,m.visible=t>0,!t&&!i.count&&(b=0),t&&(X.needsUpdate=Y.needsUpdate=k.needsUpdate=!0)}return{puff:te,tick:ae}};
;
window.RidgeDischarge=(f,C,P,ee)=>{const x=f.Vector3,V=new f.Raycaster,Y=new x(0,-1,0),R=new x,I=RidgeCastLoom(f,C,42),M=RidgeCastContact(f,I);let Q=0;const w=84,A=new f.PlaneGeometry(2,2),b=new f.RingGeometry(.29,1.02,w,2),W=Array.from({length:w},(t,s)=>{const o=Math.PI*2*s/w;return new x(Math.cos(o),Math.sin(o),0)}),F=b.index.count,N=3,q=w+1,G=Array.from(b.attributes.position.array),X=Array.from(b.index.array);for(let t=0;t<N;t++)for(let s=0;s<=w;s++){const o=G.length/3,e=W[s%w];G.push(e.x,e.y,1+t/(N-1)),s&&t&&X.push(o-q-1,o-q,o,o-q-1,o,o-1)}b.setIndex(X),b.setAttribute("position",new f.Float32BufferAttribute(G,3));const B=[],g=new x,te=new x(0,1,0),z=new x,E=new f.Quaternion().setFromAxisAngle(new x(1,0,0),-Math.PI*.5);function ae(t,s){g.copy(t).addScaledVector(s,-.052);for(const o of P){const e=o.userData.bounds;if(!(!e||o.userData.target)&&g.x>=e.min.x&&g.x<=e.max.x&&g.y>=e.min.y&&g.y<=e.max.y&&g.z>=e.min.z&&g.z<=e.max.z)return!0}return!1}function oe(t,s,o){const e=t.position,r=t.geometry.attributes.reach37,a=o?r.count:q*3;B.length=0;for(const l of P){const i=l.userData.bounds;!i||l.userData.target||i.max.y<e.y+.076||i.min.y>e.y+.446||i.min.x>e.x+s||i.max.x<e.x-s||i.min.z>e.z+s||i.max.z<e.z-s||B.push(i)}for(let l=0;l<w;l++){g.copy(W[l]).applyQuaternion(t.quaternion);const i=1/(Math.abs(g.x)<1e-6?1e-6:g.x),h=1/(Math.abs(g.z)<1e-6?1e-6:g.z);let p=s+.39,c=0;for(const u of B){const d=(u.min.x-e.x)*i,v=(u.max.x-e.x)*i,m=(u.min.z-e.z)*h,n=(u.max.z-e.z)*h,y=Math.max(.046,Math.min(d,v),Math.min(m,n));y<Math.min(p,Math.max(d,v),Math.max(m,n))&&(p=y,c=Math.max(0,u.max.y-e.y-y*g.y))}for(let u=l;u<a;u+=q)r.setXY(u,p,c)}for(let l=w;l<a;l+=q)r.setXY(l,r.getX(0),r.getY(0));r.clearUpdateRanges?.(),r.addUpdateRange?.(0,a*2),r.needsUpdate=!0}const O={transparent:!0,depthWrite:!1,blending:f.AdditiveBlending,toneMapped:!1},j=`
    uniform sampler2D jitter;
    float field37(vec3 p){
      vec3 s=floor(p),r=fract(p);r=r*r*(3.-2.*r);
      vec2 uv=(s.xy+r.xy+s.z*vec2(37.,17.)+.5)/128.;
      vec2 q=texture2D(jitter,uv).rg;
      return mix(q.x,q.y,r.z);
    }
    float soot37(vec3 p){
      return .59*field37(p)+.29*field37(p.yzx*2.07+vec3(5.,1.,-8.))+.12*field37(p.zxy*4.03);
    }
  `,ie=`
    varying vec3 localRay,localEye;
    varying vec2 at;
    varying vec4 envelope;
    uniform float floorY;
    void main(){
      at=position.xy;
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      float radius=max(length(modelMatrix[0].xyz),.001);
      vec3 delta=vec3(position.xy*radius,0.);
      vec3 b=c.xyz+delta;
      // Keep the lengths until after interpolation. Otherwise the
      // two triangles disagree on the ray as a cloud leaves the view.
      localRay=b*mat3(viewMatrix);
      localEye=(cameraPosition-modelMatrix[3].xyz)/radius;
      gl_Position=projectionMatrix*vec4(b,1.);
      float height=modelMatrix[3].y-floorY;
      envelope=vec4(gl_Position.xy/max(.01,gl_Position.w),height+(delta*mat3(viewMatrix)).y,-height/radius);
    }
  `,se=j+`
    varying vec3 localRay,localEye;
    varying vec2 at;
    varying vec4 envelope;
    uniform float age,kind,seed,life;
    uniform vec4 impact37;
    uniform vec3 ink;
    void main(){
      float u=age/life;
      float nearEye=smoothstep(.29,1.43,length(localEye));
      if(kind<2.5){
        // The ground was sampled once at ignition. Fade the proxy into
        // the surface and stop integrating the volume below that plane.
        nearEye*=smoothstep(-.022,.266,envelope.z);
        float bore=smoothstep(.026,.227,length(envelope.xy));
        nearEye*=mix(kind>.5&&kind<1.5?.43:.72,1.,bore);
      }
      if(nearEye<.012||dot(at,at)>1.)discard;
      // Integrate the pulse inside a low oblate volume. Compressing
      // the ray as well as the eye keeps it round at grazing angles.
      bool pulse37=kind>.5&&kind<1.5;
      float squash=mix(.48,.203,smoothstep(.014,.57,u));
      vec3 eye=localEye,d=localRay;
      if(pulse37){eye.y=(eye.y-.047)/squash;d.y/=squash;}
      d=normalize(d);
      float h=dot(eye,d);
      float off=h*h+1.-dot(eye,eye);
      if(off<=0.)discard;
      float z=sqrt(off),a=max(0.,-h-z),b=-h+z;
      if(a>=b)discard;
      vec3 outRGB=vec3(0.);
      float alpha=0.;
      float fade=1.-smoothstep(.52,1.,u);
      // Alpha and radiance are integrated front to back. Sub-pixel jitter
      // decorrelates neighbouring slices while the cloud expands.
      float salt=texture2D(jitter,gl_FragCoord.xy/128.).x;
      float dx=(b-a)*.125;
      float wave=age*1.21;
      float fire=1.-smoothstep(.097,.47,u);
      float window37=1.-smoothstep(.85,1.,length(at));
      vec3 drift=vec3(seed,-age*2.3,3.-age*.68);
      bool backed=dot(impact37.xyz,impact37.xyz)>.5;
      for(int j=0;j<8;j++){
        vec3 p=eye+d*(a+(float(j)+.28+.46*salt)*dx);
        float rad=length(p);
        if(rad>1.)continue;
        if(pulse37)p.y=p.y*squash+.047;
        float faceDepth=dot(impact37.xyz,p)+impact37.w;
        if(backed&&faceDepth<-.008)continue;
        float octave=soot37(p*(2.72+u*2.71)+drift);
        float warp=rad+.52*(octave-.47);
        float mass=0.;vec3 rgb=vec3(0.);
        if(kind<.5){
          // Fold radial lobes back on themselves. Hot folds are optically
          // thinner than the cooler material rolling over their upper edge.
          vec3 q=p;
          q.y=.832*q.y-.041-u*.112;
          q.x+=.129*sin(q.y*5.32+seed-u*4.5);
          q.z+=.104*sin(q.x*6.75+seed*5.+u*3.4);
          vec3 e=q/max(.037,length(q));
          float anisotropy=dot(e,normalize(vec3(.86,.568,-.54)));
          if(backed)anisotropy=.32*anisotropy+1.37*dot(e,impact37.xyz);
          float shard=max(max(dot(e,vec3(.64,.68,.364)),dot(e,vec3(-.77,.62,-.131))),
                         max(dot(e,vec3(-.31,.71,.63)),dot(e,vec3(.18,.29,-.939))));
          float extension=pow(max(0.,shard),10.)*(.193+.17*fire);
          float grit=field37(q*19.+drift*1.7);
          float roll=field37(e*2.48+drift+sin(u*4.));
          float rough=octave-.516+.173*(grit-.5);
          float shape=length(q)+1.183*rough+.39*(roll-.45)-extension-.11*anisotropy;
          float cloud=(1.-smoothstep(.367,.742,shape))*(1.-smoothstep(.791,.978,rad));
          float heat=.76-.82*shape-1.25*rough+.32*(grit-.53)+.36*extension-.103*q.y;
          float ignition=smoothstep(.366,.762,heat+.29*fire-.224)*fire;
          vec3 amber=mix(vec3(.43,.041,.008),vec3(2.12,.451,.036),smoothstep(.39,.81,heat));
          amber=mix(amber,vec3(2.61,1.597,.596),smoothstep(.781,1.33,heat));
          float soot=clamp(.372+.394*q.y+rough*1.29+.19*grit+.13*roll,0.,1.);
          vec3 smoke=mix(vec3(.019,.013,.012),vec3(.236,.209,.188),soot*soot)*(1.+.4*u);
          smoke+=vec3(.152,.039,.006)*fire*max(.0,1.-shape);
          rgb=mix(smoke,amber,ignition);
          mass=cloud*(1.82+fire*(5.-3.6*ignition))*fade;
        }else if(kind<1.5){
          // Pinch the collar onto the detonation point before it rolls
          // back out. The core goes clear as the outward lip takes over.
          float span=length(p.xz)+.251*(octave-.5);
          float nose=.49+.29*smoothstep(.0,.76,u)+.31-.62*smoothstep(.022,.087,u)+.31*smoothstep(.087,.182,u);
          vec2 sheet=vec2((span-nose)*4.32,((p.y-.047)/squash-.22)*1.73);
          float lip=length(sheet)+.48*(octave-.49);
          float lobe=exp2(-4.19*abs(lip-.69));
          float filament=exp2(-31.*abs(lip-.57+.059*sin(16.*p.y+wave*4.)));
          float core=exp(-9.1*rad*rad)*(.29+.85*smoothstep(.018,.078,u))*(1.-smoothstep(.091,.198,u));
          rgb=mix(vec3(.046,.129,.176),ink*vec3(.74,1.14,1.27),.27+.72*octave);
          rgb+=vec3(.47,.77,.84)*filament+vec3(.62,1.03,1.24)*core;
          mass=(lobe*1.14+filament*.54+core*1.54)*fade*(1.-smoothstep(.36,.83,u));
        }else if(kind>4.5){
          // Cold granular suspension under a brief faceted pressure front.
          vec3 q=abs(p);
          float shell=max(max(q.x,q.z),dot(q,vec3(.58,.5,.58)));
          float hull=shell+.13*(octave-.5);
          float frost=exp(-48.*abs(hull-.649));
          float dust=(1.-smoothstep(.34,.86,rad))*(.17+.94*octave);
          float glint=smoothstep(.73,.96,field37(p*24.+drift));
          rgb=ink*(.84+.43*frost)+vec3(.52,.83,1.05)*glint;
          mass=(frost*1.17+dust*(.64+1.36*fire)+glint*dust*.73)*fade;
        }else{
          // The disc first swallows light. A pair of offset spectral lips
          // slide through the shadow before the negative volume collapses.
          float curl=sin(p.y*7.8+6.*u);
          float cut=rad+.172*(octave-.5)-.16*curl*p.x;
          float lip=cut-.719+.136*smoothstep(.28,.81,u);
          float inner=1.-smoothstep(.14,.658,cut);
          float violet=exp2(-26.*abs(lip+.029*curl));
          float blue=exp2(-27.*abs(lip-.066-.094*p.y));
          float slit=exp2(-24.*abs(p.y-.34*p.x*curl+.14*(octave-.5)));
          rgb=vec3(.007,.003,.024)+ink*(1.37*violet+.26*slit);
          rgb+=vec3(.046,.57,1.33)*(blue+.52*slit*inner);
          mass=(4.39*inner+violet*1.82+blue*1.57)*fade*(1.-.43*u);
        }
        if(kind<2.5)mass*=smoothstep(envelope.w-.027,envelope.w+.068,p.y);
        if(backed)mass*=smoothstep(-.008,.062,faceDepth);
        float k=clamp(1.-exp(-mass*dx),0.,1.);
        outRGB+=(1.-alpha)*rgb*k;
        alpha+=(1.-alpha)*k;
        if(alpha>.976)break;
      }
      alpha*=window37;
      if(alpha<.004)discard;
      gl_FragColor=vec4(outRGB/max(.003,alpha/window37),min(kind<.5?.78:kind>4.5?.49:.69,alpha)*nearEye);
      #include <colorspace_fragment>
    }
  `,ne=`
    attribute vec2 reach37;
    uniform float age,life,seed;
    uniform vec3 route37;
    varying vec2 ring37;varying float clearance37;
    varying vec4 crest37;
    void main(){
      float span=length(modelMatrix[0].xyz);
      ring37=position.xy;
      if(position.z<.5){
        clearance37=reach37.x-length(position.xy)*span;
        crest37=vec4(-1.,0.,0.,0.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        return;
      }
      // The seven folded vanes catch the leading front. On open floor
      // the lip rolls back. On cover its foot stops and the pressure
      // climbs the face up to the measured edge before falling away.
      float t=age/life,h=position.z-1.;
      float angle=atan(position.y,position.x);
      float blade=.5+.5*cos((angle-.57)*7.-2.73*smoothstep(.0,.61,t));
      float lead=.972*span;
      float gap=lead-reach37.x;
      float hit=smoothstep(-.21,.174,gap)*step(.042,reach37.y);
      float active37=smoothstep(.075,.215,t)*(1.-smoothstep(.397,.738,t));
      float roll=smoothstep(.117,.51,t);
      float drift=sin(3.*angle+seed-2.17*t);
      float height=(.24+(.467+.091*drift)*blade)*(.79+.21*route37.y);
      float bank=mix(height,min(max(.0,reach37.y-.035),.51+height),hit);
      float lip=active37*bank;
      float back=(.069+.317*roll)*h*h*(1.-.84*hit)+.046*h;
      float foot=min(lead,reach37.x-.041);
      clearance37=foot;
      vec3 pt=vec3(position.xy*max(.016,foot-lip*back),lip*h);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt/span,1.);
      float centre=length(gl_Position.xy/max(.01,gl_Position.w));
      float clear=smoothstep(.39,1.53,gl_Position.w)*(.093+.907*smoothstep(.046,.198,centre));
      float contact=smoothstep(.13,.54,foot)*(1.-smoothstep(.185,1.42,gap));
      crest37=vec4(h,blade,hit,active37*clear*contact*route37.x);
    }
  `,re=j+`
    uniform float age,kind,life,seed,radius;uniform vec3 ink;
    uniform vec3 route37;
    varying vec2 ring37;varying float clearance37;
    varying vec4 crest37;
    void main(){
      float t=age/life,r=length(ring37);
      if(crest37.x>=0.){
        float h=crest37.x,blade=crest37.y,hit=crest37.z;
        // Suppress triangles spanning the corner between blocked
        // and open spokes. The hot lip runs along the physical face.
        float drag=fwidth(clearance37)/max(.00001,length(fwidth(ring37)));
        float slot=smoothstep(.287,.793,blade)+.27*hit;
        float ends=smoothstep(.0,.14,h)*(1.-smoothstep(.876,1.,h));
        float gain=crest37.w*slot*ends*(1.-smoothstep(5.6,12.7,drag));
        float width=min(.09,.54*fwidth(h));
        float eddy=field37(vec3(ring37*14.+seed,3.4*h-age*5.3))-.5;
        float edge=h-.71-.124*eddy-.071*blade+.073*t;
        float leading=1.-smoothstep(.019,.066+width,abs(edge));
        float wake=exp2(-17.*abs(edge+.217+.079*eddy));
        float body=exp2(-5.7*abs(edge+.109));
        float heat=.94+.19*eddy+.23*hit;
        vec3 c=mix(ink,vec3(.71,.949,1.07),.47*leading+.21*hit);
        gl_FragColor=vec4(c,gain*heat*(.436*leading+.266*wake+.115*body));
        #include <colorspace_fragment>
        return;
      }
      float radial=atan(ring37.y,ring37.x);
      float dust=field37(vec3(ring37*8.1,seed+age*2.21));
      float rim=r+.071*(dust-.5);
      float width=max(.003,fwidth(r));
      if(abs(route37.z)>.5){
        // Opposed, broken crescents point down the displacement. One
        // pulls in behind the caster while the other combs the landing.
        vec2 n=ring37/max(.001,r);
        float fore=dot(n,route37.xy)*route37.z;
        float flank=dot(n,vec2(-route37.y,route37.x));
        float field=r-.742-.147*fore-.057*sin(4.7*flank+5.*t);
        float turn=exp2(-35.*abs(field));
        float lip=exp2(-51.*abs(field+.126-.079*t));
        float side=smoothstep(.16,.86,abs(flank));
        float light=(.21+.79*side)*(.38+.61*dust);
        vec3 c=mix(vec3(.183,.031,.57),vec3(.021,.62,1.18),.5+.5*flank);
        float alpha=light*(turn+.62*lip)*smoothstep(-.03,.139,clearance37);
        gl_FragColor=vec4(c,alpha*(1.-smoothstep(.38,.97,t)));
        #include <colorspace_fragment>
        return;
      }
      if(kind>.5&&kind<1.5){
        // A fast circular pressure boundary followed by a separate,
        // seven-sector return. Both stop at the scenery's actual range.
        float sector=cos((radial-.57)*7.-2.73*smoothstep(.0,.61,t));
        float bound=r-.972-.009*(dust-.51);
        float lip=1.-smoothstep(.003,.011+width,abs(bound));
        float wake=exp2(-16.*abs(bound+.041));
        float delay=.129+.19*(1.-t);
        float reply=bound+delay+.027*sector;
        float ridge=exp2(-62.*abs(reply));
        float split=exp2(-47.*abs(reply+.076-.061*t));
        float slot=smoothstep(-.64,.39,sector);
        float gate=smoothstep(-.039,.149,clearance37)*(1.-smoothstep(.985,1.017,r));
        float wash=(.16+.47*slot)*(.56+.44*dust);
        float light=.74*lip+.23*wake+wash*(.79*ridge+.46*split);
        vec3 c=mix(ink,vec3(.68,.97,1.13),.36*lip+.21*ridge);
        gl_FragColor=vec4(c,light*gate*(1.-smoothstep(.119,.919,t)));
        #include <colorspace_fragment>
        return;
      }
      float edge=1.-smoothstep(.001,.013+width,abs(rim-.958));
      float tail=exp(-abs(rim-.923)*11.)*(.43+.38*dust);
      float etching=sin(47.*radial+age*27.+dust*6.);
      float front=exp(-abs(rim-.868+.041*etching)*64.);
      float notch=smoothstep(-.39,.42,cos(radial*6.-2.4*age+seed));
      float band=(kind>2.5?.75:1.)*(.89*edge+.2*front+tail*notch);
      if(kind<.5){
        band*=smoothstep(-.029,.148,clearance37);
      }else if(kind>1.5&&kind<2.5){
        float gate=smoothstep(.39,.91,abs(cos(radial*3.+3.8*t)));
        band+=.83*exp(-57.*abs(r-.49-.14*t))*gate;
        band*=.53+.62*gate;
      }else if(kind>2.5&&kind<3.5&&radius>=20.){
        float lobe=.5+.5*cos(4.*radial-.92*t);
        float petal=r-.828-.059*lobe-.071*t;
        float lead=exp2(-84.*abs(petal));
        float echo=exp2(-73.*abs(petal+.126-.058*t));
        band=.78*edge+.72*lead+.4*echo+.32*tail*lobe;
        vec3 iridescence=mix(ink,vec3(.048,.56,1.17),lobe*.48+.43*echo);
        gl_FragColor=vec4(iridescence,band*(1.-t));
        #include <colorspace_fragment>
        return;
      }else if(kind>2.5){
        float focus=1.-smoothstep(.004,.015+width,abs(r-.615-.044*t));
        float cut=1.-smoothstep(.049,.31,abs(sin(17.*radial)));
        band+=focus*(.58+.42*notch)+.4*cut*smoothstep(.66,.81,r)*(1.-smoothstep(.89,.93,r));
      }
      gl_FragColor=vec4(ink*(.71+.54*notch+.38*edge),band*(1.-t)*(1.-smoothstep(.983,1.02,r)));
      #include <colorspace_fragment>
    }
  `,k=new f.InstancedBufferGeometry;k.setIndex(A.index),k.setAttribute("position",A.attributes.position);const H=[],K=[];let L=37009;const S=()=>((L=Math.imul(L,1664525)+1013904223>>>0)>>>8)/16777216,J=84;for(let t=0;t<J;t++){const s=t*2.399963229728653,o=S()*1.49-.52,e=Math.sqrt(1-o*o);H.push(e*Math.sin(s),o,e*Math.cos(s)),K.push(S(),S(),S(),S())}k.setAttribute("flow",new f.InstancedBufferAttribute(new Float32Array(H),3)),k.setAttribute("variations",new f.InstancedBufferAttribute(new Float32Array(K),4)),k.instanceCount=J;const le=`
    uniform float age,life,seed,kind,radius,ground;
    uniform vec4 impact37;
    attribute vec4 variations;attribute vec3 flow;
    varying vec2 crossSection;varying float force;
    vec3 fly(vec3 speed,float t){
      float lane=kind>2.5&&kind<4.5?1.:0.;
      float resistance=mix(2.74,1.56,variations.z);
      float arc=(1.-exp(-resistance*t))/resistance;
      vec3 p=speed*arc;
      p.y-=t*t*mix(kind<.5?7.9:2.3,-.14,lane);
      if(kind>1.5&&kind<2.5)p*=1.-smoothstep(.16,.6,t);
      if(lane>.5){
        p.xz*=1.+sin(t*5.5+variations.w*5.)*.21;
        p.y+=t*(.18+variations.y*.91);
      }
      if(p.y<ground)p.y=ground+(ground-p.y)*.315;
      return p;
    }
    void main(){
      float span=mix(.24,.85,variations.z)*life;
      float t=age-variations.w*.041*min(1.,life);
      float u=clamp(t/span,0.,1.);
      float swirl=seed+flow.y*.6;
      mat2 Q=mat2(cos(swirl),sin(swirl),-sin(swirl),cos(swirl));
      vec3 v=flow;v.xz=Q*v.xz;
      float streak=step(.18,variations.x);
      float lift=kind>2.5&&kind<4.5?1.:0.;
      if(lift>.5)v.y=abs(v.y)+.24;
      if(kind>4.5)v.y=abs(v.y)*.91+.23;
      if(kind>.5&&kind<1.5)v.y=abs(v.y)*.28+.037;
      if(kind<.5)v-=impact37.xyz*(1.64*min(0.,dot(v,impact37.xyz))-.069);
      float factor=kind>4.5?18.5:kind>3.5?6.21:kind<.5?26.4:kind<1.5?21.8:kind<2.5?11.2:5.3;
      v*=(.145+.85*variations.x)*factor;
      vec3 tail=fly(v,max(0.,t-(.007+.039*variations.y)*(.25+.75*streak)));
      vec3 tip=fly(v,max(0.,t));
      vec4 a=modelViewMatrix*vec4(tail,1.),b=modelViewMatrix*vec4(tip,1.);
      vec2 dir=b.xy/max(.03,-b.z)-a.xy/max(.03,-a.z);
      vec2 perp=vec2(-dir.y,dir.x)/max(.00001,length(dir));
      float width=(.0041+.0097*variations.z+.003*lift)*(.54+.46*(1.-u));
      vec4 p=mix(a,b,.5+.5*position.x);
      p.xy+=perp*position.y*max(width,-p.z*.00138);
      crossSection=position.xy;
      force=step(0.,t)*(1.-smoothstep(.09,1.,u))*(.39+.61*variations.w);
      if(kind>.5&&kind<1.5)force*=.48;
      if(kind>2.5)force*=.75;
      force*=smoothstep(.31,1.,-p.z);
      gl_Position=projectionMatrix*p;
    }`,ce=`
    varying vec2 crossSection;varying float force;
    uniform vec3 ink;
    void main(){
      float core=1.-smoothstep(.051,1.,abs(crossSection.y));
      float flame=1.-smoothstep(.51,1.,abs(crossSection.x));
      float burn=smoothstep(-.59,.95,crossSection.x);
      gl_FragColor=vec4(mix(ink,vec3(1.35,1.24,1.09),.63*burn)*1.25,core*flame*force*(.41+burn));
      #include <colorspace_fragment>
    }`,D=new f.InstancedBufferGeometry;D.setIndex(A.index),D.setAttribute("position",A.attributes.position),D.setAttribute("variations",k.attributes.variations),D.instanceCount=16;const fe=`
    uniform float age,life,seed,kind,radius,ground;
    uniform vec4 impact37;
    attribute vec4 variations;
    varying vec2 pos37;varying vec3 strand37;
    varying float opacity37,floorGap;
    void main(){
      float a=seed+variations.x*6.283185;
      float t=max(0.,age-.17*variations.y*life);
      float f=clamp(t/life,0.,1.);
      vec2 dir=vec2(cos(a),sin(a));
      float offset=(.337+.441*variations.z)*radius*(1.-exp(-6.86*t));
      float size=(.61+.55*variations.y)*(.13+.73*(1.-exp(-3.67*t)));
      if(kind>1.5){offset*=.41;size*=.547;}
      vec3 o=vec3(dir.x*offset,max(ground+.026,-.23)+.557*t+.176*variations.w,dir.y*offset);
      if(kind>.5&&kind<1.5){o.y-=.331*t;size*=.76;}
      if(kind<.5)o-=impact37.xyz*(1.26*min(0.,dot(o,impact37.xyz))-.036);
      vec4 mid=modelViewMatrix*vec4(o,1.);
      vec2 shift=vec2(position.x*(1.12+.51*variations.y),position.y*.576)*size;
      mid.xy+=shift;
      floorGap=o.y+(vec3(shift,0.)*mat3(viewMatrix)).y-ground;
      gl_Position=projectionMatrix*mid;
      pos37=position.xy;
      strand37=vec3(17.*variations.z,42.*variations.y,variations.w*28.);
      opacity37=(.57+.43*variations.y)*smoothstep(.01,.154,f)*(1.-smoothstep(.25,.944,f));
    }`,de=j+`
    uniform float age,life,seed,kind;
    varying vec2 pos37;varying vec3 strand37;
    varying float opacity37,floorGap;
    void main(){
      vec2 p=pos37;
      float v=age/life;
      float q=soot37(vec3(p*vec2(3.1,1.64),age*.844)+strand37-vec3(.51,1.97,.29)*v);
      float d=length(p)+.61*(q-.48);
      vec3 dry=mix(vec3(.116,.092,.077),vec3(.51,.437,.377),.42+p.y*.39+q*.19);
      vec3 steam=mix(vec3(.23,.41,.47),vec3(.7,.89,.908),q);
      float a=(1.-smoothstep(.063,.922,d))*(1.-smoothstep(.74,1.,length(p)));
      if(kind<1.5)a*=smoothstep(-.018,.134,floorGap);
      gl_FragColor=vec4(kind<.5?dry:steam,opacity37*a*(kind<.5?.517:.311));
      #include <colorspace_fragment>
    }`,pe=`
    varying vec3 eye37,n37,p37;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      eye37=-p.xyz;n37=normalMatrix*normal;p37=position;
      gl_Position=projectionMatrix*p;
    }`,ue=j+`
    varying vec3 eye37,n37,p37;
    uniform float age,life,kind,seed,radius;
    uniform vec3 ink;
    void main(){
      float rim=1.-min(1.,abs(dot(normalize(n37),normalize(eye37))));
      float v=age/life;
      float noise=soot37(5.7*p37+vec3(seed,v*-2.,0.));
      float u=p37.y*28.+noise+3.*v;
      float wave=(1.-smoothstep(.07,.49,fwidth(u)))*smoothstep(.64,.93,cos(6.283185*u));
      float edge=pow(rim,2.6)*(.42+.52*noise)+.44*pow(rim,15.);
      if(kind>.5&&kind<1.5)edge*=.13+.784*smoothstep(.412,.729,noise+.05*sin(u*2.));
      float veil=kind>2.5?.026*wave:0.;
      if(kind>1.5&&kind<2.5)edge*=.52+.48*smoothstep(-.5,.38,sin(9.*p37.y+v*5.));
      if(kind>2.5&&kind<3.5){
        float spoke=cos((radius<20.?6.:4.)*atan(p37.x,p37.z)+v*7.+p37.y*3.);
        edge*=.37+.63*smoothstep(-.61,.54,spoke);
        if(radius>=20.)veil*=smoothstep(.21,.71,rim);
      }
      gl_FragColor=vec4(ink*(.71+.31*wave),(.68*edge+veil)*(1.-v)*smoothstep(.16,.91,length(eye37)));
      #include <colorspace_fragment>
    }`,ve=new f.SphereGeometry(1,40,22);function me(){const t={jitter:{value:ee},ink:{value:new f.Color},age:{value:0},life:{value:1},route37:{value:new x},impact37:{value:new f.Vector4(0,0,0,0)},seed:{value:0},kind:{value:0},ground:{value:-20},floorY:{value:-20},radius:{value:1}};function s(h,p,c,u=O){const d=new f.Mesh(h,new f.ShaderMaterial({...u,forceSinglePass:!0,uniforms:t,vertexShader:p,fragmentShader:c}));return d.visible=!1,d.frustumCulled=h!==k,C.add(d),d}const o=s(A,ie,se,{transparent:!0,depthWrite:!1,toneMapped:!1}),e=new f.BufferGeometry;e.setIndex(b.index),e.setAttribute("position",b.attributes.position),e.setAttribute("reach37",new f.BufferAttribute(new Float32Array(b.attributes.position.count*2),2).setUsage(f.DynamicDrawUsage)),e.setDrawRange(0,F);const r=s(e,ne,re,{...O,side:f.DoubleSide}),a=s(ve,pe,ue,{...O,side:f.DoubleSide}),l=s(k,le,ce),i=s(D,fe,de,{transparent:!0,depthWrite:!1});return i.name="Pressure / sediment",i.frustumCulled=!1,o.name="Pressure / condensation",o.renderOrder=2,l.name="Pressure / jets",l.renderOrder=3,r.quaternion.copy(E),{u:t,cloud:o,ring:r,bubble:a,embers:l,vapor:i,active:!1,center:new x,axis:new x,attitude:new f.Quaternion,mounted:!1,backed:!1,life:0}}const Z=Array.from({length:7},me);function he(t,s,o,e,r){let a=null,l=1/0;for(const n of Z){if(!n.active){a=n;break}const y=n.u.kind.value===4;if(e===4&&!y)continue;const _=n.life/n.u.life.value-(y?2:0);_<l&&(l=_,a=n)}if(!a)return;const{u:i,cloud:h,bubble:p,ring:c,embers:u,vapor:d}=a;a.active=!0,a.center.copy(t),i.age.value=0,a.life=i.life.value=r,i.ink.value.set(s),i.kind.value=e,i.radius.value=o,i.seed.value=7.61+S()*35;const v=i.route37.value,m=M.cue.gate;if(v.setScalar(0),e===3&&m?.age===0&&m.travel.lengthSq()>.12){const n=t.distanceToSquared(m.to)<.001;(n||t.distanceToSquared(m.from)<.001)&&(v.set(m.travel.x,-m.travel.z,0).normalize(),v.z=n?1:-1)}if(a.mounted=(e===0||e===2)&&M.surface(t,e,a.axis,a.attitude),a.mounted||a.axis.set(0,1,0),a.backed=a.mounted&&ae(t,a.axis),i.impact37.value.set(0,0,0,0),h.position.copy(t),p.position.copy(t),u.position.copy(t),c.visible=!1,c.quaternion.copy(E),i.ground.value=-33,a.planeDistance2=1/0,c.geometry.setDrawRange(0,F),e!==4){R.copy(t),R.y+=.11,V.set(R,Y),V.far=e<1.5?o+.11:4.4;const n=V.intersectObjects(P,!1).find(y=>(y.surfaceNormal?.y??y.face?.normal.y)>.59);if(n&&(c.visible=e!==5,c.position.copy(n.point).addScaledVector(Y,-.028),i.ground.value=n.point.y-t.y+.019,a.mounted&&a.axis.y>.73&&Math.abs(i.ground.value)<.087&&(a.backed=!0),e===0||e===1||v.z)){if(n.surfaceNormal?z.copy(n.surfaceNormal):z.copy(n.face.normal).transformDirection(n.object.matrixWorld),z.y>.59&&(c.quaternion.setFromUnitVectors(te,z).multiply(E),e===1&&Math.abs(i.ground.value)<.17&&a.axis.copy(z),e<1.5)){const U=(t.y-n.point.y)*z.y;a.planeDistance2=U*U,c.position.copy(t).addScaledVector(z,.028-U)}const y=C.userData.pass51,_=window.RidgeControls?.options,T=e===1&&Math.abs(i.ground.value)<.56&&(!y?.slow||y.shadow)&&(_?.flare??100)>1;T&&(c.geometry.setDrawRange(0,b.index.count),v.x=(_?.flare??100)*.01,v.y=(_?.motion??100)*.01),oe(c,e<1.5?Math.sqrt(Math.max(0,o*o-a.planeDistance2)):o,T)}}if(a.backed){const n=a.axis;i.impact37.value.set(n.x,n.y,n.z,0)}e===2&&a.mounted&&(c.visible=a.backed,c.quaternion.copy(a.attitude),c.position.copy(t).addScaledVector(a.axis,.012)),i.floorY.value=t.y+i.ground.value,h.visible=e<2.5||e===5,p.visible=e>1&&e<4&&!v.z&&!a.mounted,u.visible=e!==2&&!v.z&&!(e===3&&o>=20),d.visible=e<1.5||e===5,d.position.copy(t),$(a,0)}function $(t,s){const{u:o,cloud:e,ring:r,bubble:a,embers:l,vapor:i,center:h}=t;if(t.life-=s,t.life<=0){t.active=e.visible=a.visible=r.visible=l.visible=i.visible=!1;return}const p=o.age.value+=s,c=p/o.life.value,u=o.radius.value,d=o.kind.value,v=1-Math.pow(1-Math.min(1,c*(d===0?3.4:1.33)),2.22);if(a.scale.setScalar(.091+v*u),d<1.5){const m=.095+v*(u-.095),n=m*m-t.planeDistance2;r.visible=n>.004,r.visible&&r.scale.setScalar(Math.sqrt(n)/(d===1?.972:.958))}else r.scale.setScalar(.1+v*u*.993);if(o.route37.value.z<0&&r.scale.setScalar(.089+u*(1-v*.96)),d===2&&t.mounted&&r.scale.multiplyScalar(1-.89*f.MathUtils.smoothstep(c,.387,.949)),e.scale.setScalar(d===5?.16+2.31*(1-Math.exp(-8.1*p)):d===0?.23+2.39*(1-Math.exp(-7.5*p))+.61*p:d===1?.17+2.47*(1-Math.exp(-7.5*p)):.19+.86*Math.sin(Math.PI*c)),e.position.y=h.y+(d===0?.026+.92*p:.09*p),t.backed){const m=d===0?.024+.64*p:0,n=e.scale.x*(d===0?.31:.173);e.position.copy(h).addScaledVector(t.axis,n),e.position.y+=m,o.impact37.value.w=(n+t.axis.y*m)/e.scale.x}d===0&&c>.52&&(r.visible=!1),c>.9&&(e.visible=i.visible=!1),d===1&&c>.83&&(e.visible=!1)}function ge(t){Q+=t,I.begin(Q);for(const s of Z)if(s.active){if($(s,t),!s.active)continue;const{u:o,center:e,axis:r}=s,a=o.kind.value,l=o.age.value/o.life.value,i=o.radius.value,h=s.mounted?s.attitude:null;if(a===0)M.release(e,r,"sticky",l*2.18,Math.min(i*.43,2.32),0,h);else if(a===1){const p=s.ring.geometry.drawRange.count>F,c=l*1.46+(p?1.84*Math.max(0,l-.166):0);M.release(e,r,"concussion",c,Math.min(4.37,i*.691),o.seed.value),p&&l>=.74&&s.ring.geometry.setDrawRange(0,F)}else a===2?M.release(e,r,"blackout",l,i,0,h):a===3&&i>=20&&M.release(e,r,"mirage",l,3.07,o.seed.value)}I.seal()}return{trigger:he,step:ge}};
;
window.RidgeCrown45=(r,N,H,m,z=!1)=>{const J=new r.BoxGeometry(2,2,2),D=new r.Vector3(.183,.164,.187),y=new r.Vector3,j=new r.Vector3(0,0,-1),v=new r.Vector3,V=new r.Vector3,C=new r.Quaternion,R=new r.Vector3,{smoothstep:k}=r.MathUtils,d=e=>({value:e});let G=9023389;const g=()=>((G=Math.imul(G,1664525)+1013904223)>>>0)/4294967296,T=`
    varying vec3 xyz;
    #if VIEW_GUN == 1
      varying vec3 glassPosition;
    #endif
    void main(){
      xyz=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #if VIEW_GUN == 1
        glassPosition=gl_Position.xyw;
      #endif
    }`,$=`
    varying vec3 xyz;
    #if VIEW_GUN == 1
      varying vec3 glassPosition;
    #endif
    uniform sampler2D field;
    uniform vec3 eye,bounds,flashEnergy,ion,ember;
    uniform vec4 nozzle;
    uniform float age,seed,sight,load,polarity,ports,stopPlane,relief;
    float texture3(vec3 p){
      vec3 n=floor(p),a=fract(p);a=a*a*(3.-2.*a);
      vec2 st=n.xy+a.xy+n.z*vec2(37.,17.);
      vec2 q=texture2D(field,(st+.5)/128.).rg;
      return mix(q.x,q.y,a.z);
    }
    vec2 axial(vec2 p){
      return vec2(.999647*p.x+.026567*p.y,-.026567*p.x+.999647*p.y);
    }
    void main(){
      bool rifle=nozzle.w<.5;
      bool wide=nozzle.w>1.5&&nozzle.w<2.5;
      bool brake=nozzle.w>2.5&&nozzle.w<3.5;
      bool tubeRound=nozzle.w>3.5&&nozzle.w<4.5;
      bool relay=nozzle.w>4.5&&nozzle.w<5.5;
      bool marksman=nozzle.w>5.5;
      // The muzzle is below the optical axis and moves during recoil.
      // Protect the projected reticle, independently of the port rotation.
      float windowFade=1.;
      #if VIEW_GUN == 1
        vec2 glass=glassPosition.xy/max(.001,abs(glassPosition.z));
        float radiusNDC=length(glass*vec2(1.61,1.));
        float gap=brake?.137:.034;
        windowFade=1.-smoothstep(.32,.91,sight)*(1.-smoothstep(gap,gap+(brake?.137:.084),radiusNDC));
        if(windowFade<.012)discard;
      #endif
      vec3 d=normalize(xyz-eye);
      vec3 bias=mix(vec3(-1.),vec3(1.),step(vec3(0.),d));
      vec3 span=(1.+bias*xyz)/max(abs(d),vec3(.00001));
      float lengthRay=min(length(xyz-eye),min(span.x,min(span.y,span.z)));
      vec3 delta=d*lengthRay/float(STEPS);
      float grain=fract(dot(gl_FragCoord.xy,vec2(.754877,.56984))+seed);
      vec3 sampleAt=xyz-delta*(.29+.42*grain);
      vec3 sum=vec3(0.);
      float vapour=0.;
      float drift=age*age;
      float reach=(.089+.108*smoothstep(.0,.22,age)+.039*load)*nozzle.x*(1.-.61*relief);
      float radius=(.099+.066*smoothstep(.0,.29,age)+.012*load)*nozzle.y*(1.-.17*relief);
      float flareTravel=1.-smoothstep(.037,.397,age);
      float roll=smoothstep(.061,.39,age)*(1.-smoothstep(.42,.94,age));
      float advance=smoothstep(.0,.53,age);
      // Adjacent ports pulse out of phase. Only the edge of the
      // outer gas is in the visible spectrum at any given moment.
      float theta45=(floor(fract(seed)*8.)+.53)*.785398;
      if(ports>0.)theta45=ports*.785398;
      vec2 mainPair=vec2(cos(theta45),sin(theta45));
      vec2 unequal=vec2(sin(seed*18.15),sin(seed*31.48));
      float jet=1.-smoothstep(.32,.98,age);
      // Keep the narrow blue line in the hot centre. The much wider
      // orange film is the cooler outside of the lobes.
      for(int i=0;i<STEPS;i++){
        vec3 p=(sampleAt-vec3(.0,.0,.456))*bounds;
        sampleAt-=delta;
        float z=-p.z;
        if(z<-.063||z>stopPlane)continue;
        float r=length(p.xy);
        if(r>radius+.024)continue;
        float along=clamp(z/.245,0.,1.);
        vec3 flow=p*vec3(44.,49.,26.);
        flow+=vec3(seed,seed*.39,seed*2.2+age*3.21);
        flow.xy-=age*p.xy*23.;
        float a=texture3(flow);
        float b=texture3(flow*2.76+.73*a);
        float n=.62*a+.38*b;
        vec2 curl=vec2(a-.5,b-.5);
        // Flow axes pass through the eight windows in the original
        // fluted collar. Fold into one octant before evaluating its jet.
        vec2 direction=p.xy/max(.002,r);
        float pair=dot(direction,mainPair);
        float lobes,radialDist,shear;
        // Fold the volume onto a different port layout for each muzzle.
        // Evaluate it here rather than adding layers of flash sprites.
        if(rifle){
          // One fluted pair fires through the lip, the neighbouring
          // pair catches its hot wake as the bolt starts to travel.
          vec2 q=abs(axial(p.xy+curl*(.002+r*(.061+.32*age))));
          vec2 radial=vec2(max(q.x,q.y),min(q.x,q.y));
          radialDist=dot(radial,vec2(.92388,.38268));
          shear=dot(radial,vec2(-.38268,.92388));
          float p3=abs(pair)*pair*pair,p6=p3*p3;
          float slotBias=ports>0.?.064+1.13*p6*p6*abs(pair)+.196*p3:
            .093+.91*p6*abs(pair)+.131*sign(p.x)*unequal.x+.103*sign(p.y)*unequal.y;
          lobes=clamp(slotBias,.053,1.29)*(.49+.47*flareTravel+.15*pair);
          lobes=lobes*(1.-.33*advance)+.23+.57*roll*(1.-pair*pair);
        }else if(nozzle.w<1.5){
          // A narrow four-way vent, biased to the lower corners.
          vec2 q=abs(axial(p.xy+curl*(.003+r*(.14+.36*age))));
          radialDist=max(q.x,q.y);
          shear=min(q.x,q.y);
          lobes=.18+.91*abs(direction.x)+.21*max(0.,-direction.y);
        }else if(wide){
          // Six bevels open into a short, wide cone.
          vec2 q=abs(p.xy+curl*.009);
          vec2 turn=vec2(dot(q,vec2(.5,.8660254)),dot(q,vec2(-.8660254,.5)));
          radialDist=max(q.x,turn.x);
          shear=q.x>=turn.x?q.y:turn.y;
          lobes=.78+.23*pair-.19*direction.y;
        }else if(brake){
          // The long action vents through its lateral brake.
          radialDist=abs(p.x);
          shear=p.y+.004*curl.y-.044*radialDist;
          lobes=.98+.19*unequal.x*sign(p.x);
        }else if(tubeRound){
          radialDist=r;
          shear=0.;
          lobes=.42+.22*pair;
        }else if(relay){
          // Three indexed vents, each with a thin split at its tip.
          vec2 sector=vec2(dot(mainPair,p.xy),dot(vec2(-mainPair.y,mainPair.x),p.xy));
          sector.y=abs(sector.y);
          float side=-.5*sector.x+.8660254*sector.y;
          radialDist=max(sector.x,side);
          shear=abs(sector.x>side?sector.y:.8660254*sector.x+.5*sector.y)-.13*max(0.,r-.038)+.003*curl.y;
          lobes=.82+.39*pair*(1.-advance)+.18*roll;
        }else{
          // A shallow upward rake clears the two vents past the shoulder
          // of the long shroud. Keep the top edge out of the glass.
          radialDist=abs(p.x);
          shear=p.y-.213*radialDist+.004*curl.y;
          lobes=1.13+.12*sign(p.x)*unequal.y;
        }
        float lag=max(.0,r-.023);
        float tube=(.0059+.044*lag+.005*age)*(.71+.29*nozzle.z);
        float width=.012+.1*lag+.006*age;
        float opening=z+.026-lag*(.7+.9*age)-.019*curl.x-.033*age;
        if(rifle){
          opening=z+.017-lag*(.56+.83*age)-.011*curl.x-.039*age;
          width*=1.17;tube*=1.14;
        }else if(wide){
          opening=z+.022-lag*(.37+.57*age)-.054*age-.022*curl.x;
          tube*=1.57; width*=1.34;
        }else if(brake){
          opening=z-.073*age+.016-.18*r-.011*curl.x;
          width*=.86+.45*max(0.,r*7.);
        }else if(tubeRound){
          opening=z-.078*age-.49*lag-.019*curl.y;
          width*=1.38;
        }else if(marksman){
          opening=z+.009-.51*lag-.031*age-.009*curl.y;
          tube*=1.05; width*=1.16;
        }else if(relay){
          opening=z+.015-lag*(.97+.61*age)-.027*age-.009*curl.x;
          tube*=.77; width*=.83;
        }
        // Flatten the forward part of the sheet against nearby cover.
        opening+=relief*lag*.61;
        vec2 ellipse=vec2(shear/tube,opening/width);
        // Two separate baffles on the long brake. The compact instead
        // dumps below the bore, leaving its sight line open during bursts.
        if(brake)ellipse.y=(abs(ellipse.y)-.93)*1.47;
        float slot=exp(-dot(ellipse,ellipse)*.94)*lobes;
        if(nozzle.w==1.)slot*=1.-.73*smoothstep(.0,.04,p.y);
        float spanR=radius*(.68+.29*lobes+.18*n);
        slot*=smoothstep(.014,.026,radialDist)*(1.-smoothstep(.44*spanR,spanR,r));
        // The axial jet starts on the lip. Narrow it in the first
        // centimetres and roll the outside back into turbulent eddies.
        vec2 spine=p.xy-vec2(.0,drift*(.021+.026*load));
        spine+=curl*(.009+.054*along+.045*age)*(marksman?.61:relay?.72:1.);
        float scale=(.008+.006*smoothstep(.004,.031,z)+.012*along+.016*age)*nozzle.z;
        // The long centre jet pinches between pressure cells. Their
        // spacing, not just their brightness, differs from the compact.
        if(rifle||marksman||relay){
          float period=marksman?.083:relay?.041:.067;
          float cell=abs(fract((z-.012-.033*advance)/period)-.5);
          scale*=1.16-.81*cell;
        }
        float axialRay=dot(spine,spine)/(scale*scale);
        float jetMask=smoothstep(-.005,.01,z)*(1.-smoothstep(.46*reach,reach,z));
        float centre=exp(-axialRay)*jetMask;
        float inner=exp(-axialRay*2.37)*jetMask;
        // On the wide bore, roll the leading rim back around the
        // escaping gas. Keep the throat dark on the low-pressure tube.
        float rim=0.;
        if(wide||tubeRound){
          vec2 edge=vec2((r-(wide?.039:.027)-.041*advance-.017*curl.x)/.018,
                         (z-.018-.083*advance-.027*curl.y)/.032);
          // A scalloped shock front from the shot cup, a hollow drifting
          // ring for the slower round. Reuse this volume and its samples.
          if(wide)edge.x+=.48*lobes-.29+.37*curl.y;
          else edge*=vec2(1.44,1.19);
          rim=exp(-dot(edge,edge))*(.24+.77*roll);
          centre*=wide?.76:.29;
          inner*=wide?.81:.33;
        }
        float fire=centre*.8+slot*1.187+rim*(wide?.84:.45);
        float variance=max(0.,-.34+n*2.59);
        float core=max(0.,fire*variance+.49*n-.44);
        float surface=max(0.,(sqrt(max(0.,fire))-.058)*(.02+2.12*n)+.56*n-.486);
        float cloud=exp(-.285*axialRay)*jetMask+.39*sqrt(max(0.,slot))+.79*rim;
        // An irregular cooler collar separates from the luminous centre.
        cloud+=roll*max(0.,cloud-.87*centre)*(.47+load*.63);
        float fade=1.-smoothstep(.81,1.,max(abs(p.x)/bounds.x,abs(p.y)/bounds.y));
        fade*=1.-smoothstep(stopPlane-.023,stopPlane,z);
        // Roll the upper exhaust away below the line of sight when zoomed.
        fade*=1.-.87*sight*smoothstep(.007,.079,p.y);
        sum+=vec3(core,surface,inner+.29*slot)*fade;
        vapour+=max(0.,cloud*(.34+n)+.46*n-.543)*fade;
      }
      float dx=length(delta*bounds)*windowFade;
      float outputScale=(1.-sight*.54)*(1.-.21*load);
      float white=sum.x*dx*24.*flashEnergy.x*outputScale;
      float amber=sum.y*dx*19.*flashEnergy.y*outputScale;
      float blue=sum.z*dx*5.*flashEnergy.z;
      float smoke=vapour*dx*(.27+.83*age)*jet;
      float density=white*.081+amber*.038+smoke*.47;
      if(density<.0004)discard;
      float heat=smoothstep(.08,.9,white);
      vec3 energy=mix(vec3(2.33,.76,.068),vec3(4.79,3.62,1.56),heat)*white;
      energy+=ember*1.57*amber;
      energy+=vec3(.177,.743,1.57)*blue*(marksman?1.64:wide?.56:1.);
      if(marksman){
        vec3 hot=mix(vec3(.47,1.17,1.91),vec3(2.7,3.54,3.92),heat);
        energy=mix(energy,hot*white+vec3(.41,1.09,1.57)*amber,.83*flareTravel);
      }
      if(polarity>0.){
        // The tip ionises first. Pigment survives in the swept exhaust and
        // the white-hot core occupies a smaller angle when the cheek is down.
        vec3 filament=mix(ion*2.45,ion*3.03+vec3(1.47,1.23,.91),heat)*white;
        vec3 corona=ion*(1.77*amber+1.32*blue);
        energy=mix(energy,filament+corona,polarity)*(1.-.31*sight);
      }
      energy+=mix(vec3(.21,.21,.22),ember*.49,flareTravel*.79)*smoke;
      // Keep the hottest core coloured under sustained fire.
      energy/=1.+.12*max(energy.r,max(energy.g,energy.b));
      gl_FragColor=vec4(energy,1.-exp(-density));
      #if TURN_TABLE == 1
      // The catalogue is read into a transparent 8-bit plate. Give
      // the incandescent core coverage when compositing it there.
      gl_FragColor.a=max(gl_FragColor.a,smoothstep(.07,1.65,max(energy.r,max(energy.g,energy.b))));
      #endif
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;function B(e){const a={field:d(H),eye:d(new r.Vector3),bounds:d(D),age:d(0),flashEnergy:d(new r.Vector3),seed:d(0),load:d(0),sight:d(0),ion:d(new r.Color),ember:d(new r.Color),nozzle:d(new r.Vector4(1,1,1,0)),ports:d(0),polarity:d(0),stopPlane:d(.303),relief:d(0)},o=new r.Mesh(J,new r.ShaderMaterial({defines:{STEPS:e?17:10,TURN_TABLE:z?1:0,VIEW_GUN:e&&!z?1:0},uniforms:a,transparent:!0,depthWrite:!1,side:r.BackSide,premultipliedAlpha:!0,vertexShader:T,fragmentShader:$}));return o.frustumCulled=!e,e&&!z&&(o.userData.warmShot=!0),o.name=e?"NX-07 / eight-port combustion":"NX-07 / field emission",o.visible=!1,o.scale.copy(D),o.onBeforeRender=(t,n,i)=>{z&&i.isOrthographicCamera?a.eye.value.set(0,0,1).transformDirection(i.matrixWorld).multiplyScalar(1e3).add(i.position):a.eye.value.setFromMatrixPosition(i.matrixWorld),e&&!z&&i.userData.sight>a.sight.value&&(a.sight.value=i.userData.sight),o.worldToLocal(a.eye.value)},e?o.layers.set(1):N.add(o),{core:o,u:a,first:e,age:1,seen:-1,amount:0,level:0,close:0,ceiling:1}}const p=B(!0),x=p.core,b=new r.PointLight(16760702,0,1.63,2);b.layers.set(1);const _=Array.from({length:z?0:6},()=>B(!1));let ee=0,h=null;function X(e,a,o){e.seen=-1,e.age=0,e.amount=.858+.254*g()+.118*o,e.u.sight.value=a,e.u.seed.value=139*g(),e.u.load.value=o,e.close=0,e.ceiling=1,e.clearance=2,e.u.stopPlane.value=.303,e.u.relief.value=0}function M(e,a,o,t,n,i,l,u,s,c){return{reach:e,radius:a,width:o,shape:t,power:n,life:i,ember:new r.Color(l),lamp:new r.Color(u),open:s,bleed:c}}const P={rifle:M(1.04,1.01,.96,0,.98,1,16750893,16762239,.008,.21),smg:M(.73,.68,.81,1,.697,.78,16756033,16762761,.004,.12),scout:M(1.19,1.01,.915,6,.923,1.04,16757864,12641791,.016,.27),hive:M(1.07,.89,.82,5,.969,.83,16724003,16742753,.01,.34),shotgun:M(.857,1.15,1.64,2,.94,1.13,16737050,16750156,.013,.39),sniper:M(1.17,1.14,.96,3,1.16,1.13,16748328,16760451,.011,.19),launcher:M(.86,.92,1.9,4,.726,1.31,16740660,16756339,.022,.37)};function Q(e,a){const o=P[a?.branch==="hive"?"hive":a?.id]||P.rifle;return e.collar=o,e.u.nozzle.value.set(o.reach,o.radius,o.width,o.shape),e.u.ember.value.copy(o.ember),e.amount*=o.power,e.exposure=o.life,e.u.ports.value=e.u.polarity.value=0,o}function ae(e=0,a=null,o=null,t=0,n=null){const i=p;X(i,e,t);const l=Q(i,n),u=(window.RidgeControls?.options.muzzle??100)*.01;if(i.amount*=u,x.position.z=(x.userData.crown??-.84*.62)-D.z*.456,x.getWorldQuaternion(C),x.getWorldPosition(V),R.copy(V).addScaledVector(v.copy(j).applyQuaternion(C),-D.z*.456),a&&o){v.subVectors(V,a.position);const s=v.length();if(s>.001){v.multiplyScalar(1/s);const c=o(a.position,v,s+1.23,.053);if(i.close=1-k(c,s,s+1.13),i.clearance=Math.max(.014,c-R.distanceTo(a.position)+.018),i.u.stopPlane.value=Math.min(.303,i.clearance),i.u.relief.value=1-k(i.clearance,.018,.225),i.amount*=1-.34*i.u.relief.value,c<s+.17){const f=Math.max(0,c-.17);V.copy(a.position).addScaledVector(v,f),i.ceiling=.119+.881*k(c,.14,s+.37)}}}(h||m.intensity<2.71)&&(h=i,m.position.copy(V),m.color.copy(l.lamp)),i.firstGrain=E,ie(R,C,t,e,l,i);for(let s=i.firstGrain;s<E;s++)S[s%A].amount*=u}function te(e){const a=p,o=a.u,t=e.gun.branch;if(!t||a.age>0||e.gun.beam||e.gun.blade)return;const n=e.solar||e.hot||e.charged||e.split,i=t==="hive",l=e.sequence||0,u=i?[16715818,15532578,16721715][l]:e.solar?16771994:e.hot?16730132:e.charged?5221119:e.split?16774056:e.gun.tint;o.ion.value.setHex(u),o.polarity.value=i?.983:n?.946:.846,o.ports.value=i?1.5+l:t==="fracture"?2.5:t==="pack"?4.5:t==="prism"?1.5:0,a.amount*=i?l===1?.69:.846:n?1.083:t==="bloom"?.721:.915,h===a&&m.color.copy(o.ion.value).lerp(U,.139);for(let s=a.firstGrain;s<E;s++){const c=S[s%A];c.hue.copy(o.ion.value),i&&(c.width*=.82,c.life*=l===2?.843:.693,l&&Y(c,c.angle+l*Math.PI*.25,R,C))}}function oe(e,a,o=null){const t=_[ee++%_.length],n=t.core;X(t,0,.19),Q(t,o),n.position.copy(e),a&&a.distanceToSquared(e)>1e-4?(v.subVectors(a,e).normalize(),n.quaternion.setFromUnitVectors(j,v)):(v.copy(j),n.quaternion.identity()),n.position.addScaledVector(v,.456*D.z),(!h||h.age>.027)&&m.intensity<1.8&&(h=t,m.position.copy(e),m.color.copy(t.collar.lamp))}const A=21,q=new r.InstancedBufferGeometry;q.setAttribute("position",new r.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),q.setIndex([0,1,2,2,1,3]),q.instanceCount=0;function I(e){const a=new r.InstancedBufferAttribute(new Float32Array(A*4),4);return a.setUsage(r.DynamicDrawUsage),q.setAttribute(e,a),a}const K=I("tail"),L=I("head"),O=I("hue"),w=new r.Mesh(q,new r.ShaderMaterial({transparent:!0,depthWrite:!1,side:r.DoubleSide,forceSinglePass:!0,premultipliedAlpha:!0,vertexShader:`
      attribute vec4 head,tail,hue;
      varying vec3 v,fireTint;
      void main(){
        vec3 a=(viewMatrix*vec4(tail.xyz,1.)).xyz;
        vec3 b=(viewMatrix*vec4(head.xyz,1.)).xyz;
        vec3 tangent=cross(a,b);
        vec3 side=tangent*inversesqrt(max(1.e-12,dot(tangent,tangent)));
        vec3 p=mix(a,b,position.y);
        v=vec3(position.xy,head.w);fireTint=hue.rgb;
        p+=side*position.x*tail.w*(.71+.29*position.y);
        gl_Position=projectionMatrix*vec4(p,1.);
         vec2 lens=gl_Position.xy/max(.001,gl_Position.w);
         v.z*=1.-hue.w*(1.-smoothstep(.041,.13,length(lens*vec2(1.61,1.))));
      }`,fragmentShader:`
      varying vec3 v,fireTint;
      void main(){
        float f=(.18+.82*v.y)*exp(-3.99*v.x*v.x);
        f*=smoothstep(.0,.29,v.y)*(1.-smoothstep(.85,1.,v.y));
        float lum=f*v.z;
        gl_FragColor=vec4(fireTint*lum,min(.41,.37*lum));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));w.name="NX-07 / incandescent grains",w.frustumCulled=!1,w.visible=!1,w.layers.set(1),N.add(w),z||(w.userData.warmShot=!0);const S=Array.from({length:A},()=>({old:1,life:0,place:new r.Vector3,course:new r.Vector3,hue:new r.Color}));let E=0;function Y(e,a,o,t){const n=Math.cos(a),i=Math.sin(a);e.place.set(n*.019,i*.019,.028).applyQuaternion(t).add(o),e.course.set(n*e.speed,i*e.speed+.28,-e.advance).applyQuaternion(t)}function ie(e,a,o,t,n,i){const l=n.shape,u=i.u.relief.value,s=Math.min(9,Math.floor((1.14+2.77*o+4.82*g())*n.power)+(l===2?2:0));for(let c=0;c<s;c++){const f=S[E++%A],W=l===3?Math.PI*(c%2):l===6?c%2?Math.PI-.21:.21:l===1?Math.floor(g()*4)*Math.PI*.5:l===2?c*Math.PI/3:l===5?Math.PI*(.375+c*2/3):(Math.floor(g()*8)+.535)*Math.PI/4;f.angle=W+(g()-.5)*(l===5?.121:.27),f.speed=(2.72+g()*6.88)*n.radius*(1-.51*u),l===3&&(f.speed*=1.31),(l===6||l===1)&&(f.speed*=.61),f.old=0,f.life=(.036+g()*.068)*(1-.41*u);const ce=-Math.expm1(-17.9*f.life)/17.9,ue=l===3?.33:l===4?.47:l===6?1.39:1;f.advance=Math.min((1.7+6.3*g())*n.reach*ue,(i.clearance+.028)/ce),Y(f,f.angle,e,a),f.hue.copy(n.ember).lerp(U,.15),f.sight=k(t,.27,.93),f.amount=(.27+g()*.86)*(.67+.38*o)*(1-.51*t)*(1-.52*u),f.width=.00107+.00112*g()}}function ne(e,a){let o=0;for(const t of S){if(t.old>=t.life)continue;if(!a){t.old=t.life;continue}const n=t.old+.0011,i=Math.max(0,n-Math.min(.009,e*.74)),l=Math.max(0,1-n/t.life),u=t.amount*l*l;if(u<.019)continue;const s=-Math.expm1(-17.9*i)/17.9,c=-Math.expm1(-17.9*n)/17.9;y.copy(t.place).addScaledVector(t.course,s),K.setXYZW(o,y.x,y.y-3.4*i*i,y.z,t.width),y.copy(t.place).addScaledVector(t.course,c),L.setXYZW(o,y.x,y.y-3.4*n*n,y.z,u),O.setXYZW(o,4.08*t.hue.r,4.08*t.hue.g,4.08*t.hue.b,t.sight),o++}w.visible=o>0,q.instanceCount=o,o>0&&(K.needsUpdate=L.needsUpdate=O.needsUpdate=!0)}function Z(e,a){if(e.age>=.122){e.level=0,e.core.visible=!1;return}const o=e.u,t=Math.max(e.age,Math.min(.0041,a*.48)),n=Math.max(e.seen,t-a,0);if(t<=n+1e-7)return;const i=e.amount/Math.max(1e-5,a,t-n);e.seen=t;const l=e.exposure||1;if(n>=.077*l){e.level=0,e.core.visible=!1;return}const u=o.flashEnergy.value,s=e.collar||P.rifle,c=F(57/l,Math.max(0,n-s.open),Math.max(0,t-s.open)),f=F(57/l,n,t)*(1-s.bleed)+c*s.bleed;u.set(F(88/l,n,t),f,F(161/l,n,t)).multiplyScalar(i);const W=n+Math.min(.0105,.46*(t-n));o.age.value=Math.min(1,W/(.077*l)),e.level=.68*u.x+.32*u.y,e.core.visible=u.y>.009,h===e&&(m.intensity=e.ceiling*(1.39*u.y+1.08*u.x))}function F(e,a,o){return(Math.exp(-e*a)-Math.exp(-e*o))/e}function le(e){m.intensity*=Math.exp(-e*24);for(const a of _)a.age<.13&&(a.age+=e);for(const a of S)a.old<a.life&&(a.old+=e)}function re(e,a,o){if(p.age=e,o){Z(p,a);const t=p.level,n=p.collar||P.rifle,i=p.u,l=i.relief.value,u=i.sight.value;if(b.intensity=t*(1.21+.382*p.close)*(1-.23*l)*(1-u*(n===P.sniper?.51:.176)),t>.001){const s=k(e,.001,n.open+.032),c=n===P.hive?Math.cos(.785398*i.ports.value):.54;b.position.set(x.position.x+(.029+.011*s)*c,x.position.y+.019*(1-.71*u)+.013*s,(x.userData.crown??-.84*.62)-.056+.061*s+.023*l),b.color.copy(n.lamp).lerp(n.ember,.57*s).lerp(U,p.close*.32),b.color.lerp(i.ion.value,i.polarity.value*.87)}}else p.level=b.intensity=0,x.visible=!1;for(const t of _)(t.age<.123||t.core.visible)&&Z(t,a);return h&&h.age>.095&&(h=null),ne(a,o),Math.min(1,p.level*1.46)}const U=new r.Color(16766375);function se(){for(const e of[p,..._])e.core.visible=!1,e.age=1,e.level=0,e.seen=-1,e.amount=0;for(const e of S)e.old=1;h=null,b.intensity=m.intensity=0,w.visible=!1}return{flash:x,barrel:b,fire:ae,infuse:te,muzzleAt:oe,expose:re,tick:le,reset:se,release(){h=null}}};
;
window.RidgeFlightInk=(l,Q)=>{"use strict";const f=()=>new l.Vector3,A=new l.InstancedBufferGeometry,Y=[],Z=[];for(let e=0;e<=24;e++){if(Y.push(e/24,-1,0,e/24,1,0),!e)continue;const t=e*2;Z.push(t-2,t,t-1,t,t+1,t-1)}A.setAttribute("position",new l.Float32BufferAttribute(Y,3)),A.setIndex(Z);const F=e=>{const t=new l.InstancedBufferAttribute(new Float32Array(1536),4).setUsage(l.DynamicDrawUsage);return A.setAttribute(e,t),t},j=F("mid67"),G=F("end67"),L=F("flight67"),O={value:1},H=new l.ShaderMaterial({transparent:!0,blending:l.AdditiveBlending,depthWrite:!1,side:l.DoubleSide,uniforms:{ink67:O},vertexShader:`
    attribute vec4 mid67,end67,flight67;
    varying vec4 path67;
    varying vec4 look67;
    void main(){
      vec3 A=mid67.xyz,B=end67.xyz;
      float u=position.x,side=position.y,kind=flight67.x,form=flight67.y;
      float age=mix(mid67.w,end67.w,u);
      vec3 d=normalize(B-A),p=mix(A,B,u);
      vec3 right=abs(d.y)<.935?normalize(cross(d,vec3(0.,1.,0.))):normalize(cross(d,vec3(1.,0.,0.)));
      vec3 upper=cross(right,d);
      float dist=flight67.z+length(B-A)*u;
      float offset=0.;
      if(form>.5){
        // Pressure sleeves move through the wake. The last ground wave is
        // parallel to the actual contact plane, including sloped walls.
        float theta=u*6.2831853;
        age=end67.w;
        vec3 radius=cos(theta)*right+sin(theta)*upper;
        float k=1.-(1.-age)*(1.-age);
        float r=form>1.5?.057+.318*k:.047+.076*k;
        float w=form>1.5?.024+.012*k:.013;
        if(form>1.5&&kind<2.5){
          if(kind<.5)r*=.871+.129*cos(3.*theta+1.57);
          else if(kind>1.5)r*=.915+.085*cos(2.*theta-4.*age);
          else w*=1.74;
        }else if(kind>1.5&&form>1.5)r*=.915+.085*cos(6.*theta);
        p=A+radius*(r+w*side);
        dist=theta;
      }else{
        // Parallel edges of the purple disc's wake; on an anchor they
        // corkscrew together. Maintain a minimum width in the distance.
        vec3 toEye=cameraPosition-p;
        float depth=length(toEye);
        vec3 sideVec=cross(d,toEye);
        sideVec=dot(sideVec,sideVec)<.000001?right:normalize(sideVec);
        float w=kind<.5?.022:kind<1.5?.041:.048;
        if(kind<.5){
          float helix=dist*11.7-age*2.4;
          p+=(cos(helix)*right+sin(helix)*upper)*(.032+.024*age);
        }
        p+=sideVec*side*max(w*(1.-.39*age),depth*.00127);
        if(kind>1.5&&kind<2.5)p+=upper*(.018*sin(5.76*dist)*age);
          if(kind>2.5){
            // Rolling exhaust contracts at the shell and opens into
            // a thin trail behind it. The core stays on the true path.
            float turn=dist*7.1-age*5.4;
            float swirl=kind<3.5?.51:kind<4.5?.36:kind<5.5?.83:.25;
            p+=sideVec*side*(.012+age*age*.11);
            p+=(upper*cos(turn)+right*sin(turn))*swirl*age*.096;
          }
        offset=abs(dot(d,toEye/max(depth,.001)));
      }
      vec4 eye=viewMatrix*vec4(p,1.);
      // The short segment emitted at the player's wrist never obscures
      // the near sight, even looking straight down the path.
      float nearFade=smoothstep(.46,1.21,-eye.z);
      path67=vec4(side,dist,age,nearFade);
      look67=vec4(kind,form,flight67.w,offset);
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
    uniform float ink67;
    varying vec4 path67;
    varying vec4 look67;
    void main(){
      float x=abs(path67.x),s=path67.y,age=clamp(path67.z,0.,1.);
      float kind=look67.x,form=look67.y;
      float power=(1.-age)*(1.-age)*path67.w*look67.z*ink67;
      vec3 hue=kind<.5?vec3(1.,.276,.037):kind<1.5?vec3(.032,.688,.972):vec3(.513,.122,1.);
      if(kind>2.5){
          hue=kind<3.5?vec3(1.,.359,.081):kind<4.5?vec3(1.,.136,.018):
              kind<5.5?vec3(.169,.674,1.):vec3(1.,.485,.063);
        }
        vec3 c=vec3(0.);
      if(form>.5){
        float spiral=form>1.5?1.-smoothstep(.68,.94,cos(s*6.-age*3.1)):1.;
        float edge=exp2(-29.*x*x);
        c=(hue*(edge*1.65+.42*exp2(-4.*x*x))+vec3(.62)*edge)*spiral;
        if(form>1.5){
          if(kind<.5)c*=.57+1.46*smoothstep(.03,.79,cos(3.*s+1.57));
          else if(kind<1.5){
            float twin=exp2(-89.*(x-.46)*(x-.46));
            c=(vec3(.58,.97,1.21)*twin*1.83+hue*.48*exp2(-5.*x*x))*(.8+.2*cos(s*4.));
          }else if(kind<2.5)c*=.47+1.52*smoothstep(-.38,.7,cos(s*2.-4.*age));
          else c*=1.58;
        }
      }else{
        float bead=pow(max(0.,cos(s*12.7+age*5.)),8.);
        float core=exp2(-32.*x*x);
        if(kind>2.5){
          float curl=sin(s*12.1-age*7.2);
          float sparks=pow(max(0.,cos(s*21.3+age*1.94)),8.);
          float smoke=exp2(-4.4*x*x)*(.23+.16*curl);
          c=hue*(smoke+core*(1.1+sparks*.87))+vec3(.73,.76,.8)*core*.73;
          if(kind>4.5&&kind<5.5){
            float flank=abs(x-.493-.163*curl);
            c+=hue*exp2(-121.*flank*flank)*(.94+.79*bead);
          }
          power*=1.-.59*smoothstep(.982,.999,look67.w);
        }else if(kind<.5){
          c=hue*(1.56*core+exp2(-4.*x*x)*(.44+.61*bead))+vec3(1.,.726,.46)*core*.68;
        }else if(kind<1.5){
          c=hue*(.49*exp2(-6.1*x*x)+1.69*core)+vec3(.82,.97,1.)*core*.44;
        }else{
          float blade=abs(x-.562+.271*age);
          c=hue*(2.11*exp2(-93.*blade*blade)+.48*exp2(-12.*blade*blade))*(.69+.31*bead);
          c+=vec3(.152,.42,.817)*core*.36;
        }
        power*=1.-.61*smoothstep(.966,1.,look67.w);
      }
      gl_FragColor=vec4(c,power);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});H.forceSinglePass=!0;const S=new l.Mesh(A,H);S.frustumCulled=S.visible=!1,S.name="Flight / silvering",S.renderOrder=4,Q.add(S);const X=Array.from({length:384},()=>({a:f(),b:f(),span:0})),m=f(),p=f(),U=f(),k=RidgeCastLoom(l,Q,48),B=RidgeCastContact(l,k),x=B.tracked,h=f(),u=f(),b=f(),V=f(),w=f(),v=f(),M=f(),C=new l.Vector3(0,1,0),W=new l.Vector3(1,0,0),{cue:g}=B,E=Array.from({length:6},()=>({point:f(),out:f(),slide:f(),age:-1}));let I=0,J=0;function N(e,t,a,i,d,c){const s=E[J++%E.length];s.point.copy(m),s.out.copy(t).normalize(),a===1&&s.point.addScaledVector(s.out,-.081),s.slide.subVectors(m,e.from).multiplyScalar(1/i),s.slide.addScaledVector(s.out,-s.slide.dot(s.out)),s.skate=s.slide.length(),s.skate<.04&&s.slide.crossVectors(s.out,Math.abs(s.out.y)>.93?W:C),s.slide.normalize(),s.age=r,s.dark=a===2,s.power=c*(.29+.71*l.MathUtils.smoothstep(i/Math.max(.009,d),.8,16)),s.span=s.dark?.216:.182,s.confirmed=!s.dark,s.dark&&(e.rebound=s),I=Math.max(I,r+s.span)}function $(e){if(e.age<0||!e.confirmed)return;const t=(r-e.age)/e.span;if(t>=1||t<0)return;const a=1-(1-t)**3,i=e.power*(1-l.MathUtils.smoothstep(t,.23,1)),d=(.071+.407*a)*(.5+.5*e.power),c=d*(.93+.57*e.skate),s=d*(1-.76*e.skate),n=e.dark?"blackout":"concussion";u.crossVectors(e.out,e.slide);for(let o=-1;o<=1;o+=2)v.copy(e.point).addScaledVector(e.slide,-.44*c).addScaledVector(e.out,s*.041),V.copy(v).addScaledVector(u,d*o*1.24).addScaledVector(e.out,s*(e.dark?.39:.19)),w.copy(e.point).addScaledVector(u,d*o*.92).addScaledVector(e.slide,c*1.19).addScaledVector(e.out,s*(e.dark?1.31:.26)),M.copy(e.point).addScaledVector(e.slide,c*1.07).addScaledVector(e.out,s*(e.dark?1.56:.43)),k.curve(v,V,w,M,e.out,d*(e.dark?.19:.184),o*.47,o*(e.dark?-2.63:-1.41),.94*i,n,o*2.41,14,1.51,e.dark?0:2)}function T(e,t){const a=h.subVectors(e.from,e.back).length();if(a<.081)return;h.multiplyScalar(1/a),u.crossVectors(h,Math.abs(h.y)>.92?W:C).normalize(),b.crossVectors(h,u);const i=Math.min(1.73,a),d=.064*Math.min(1,a/.52);for(let c=-1;c<=1;c+=2){const s=5.81*r+c,n=Math.cos(s)*.038;v.copy(e.from).addScaledVector(u,c*.061),V.copy(e.from).addScaledVector(h,-i*.29).addScaledVector(u,c*.104).addScaledVector(b,c*.075),w.copy(e.from).addScaledVector(h,-i*.62).addScaledVector(u,c*.051).addScaledVector(b,n-c*.141),M.copy(e.from).addScaledVector(h,-i).addScaledVector(u,c*.13).addScaledVector(b,n+c*.031),k.curve(v,V,w,M,b,d,.26*c,c*2.64,t*.82,"blackout",c,-12.4,1.19)}}function ee(e,t){if(t<.01)return;const a=h.subVectors(e.from,e.back).length();if(a<.11)return;h.multiplyScalar(1/a),u.crossVectors(h,Math.abs(h.y)>.92?W:C).normalize(),b.crossVectors(h,u);const i=Math.min(.57,.72*a);for(let d=0;d<3;d++){const c=2.094395*d+r*4.84,s=Math.cos(c),n=Math.sin(c);p.copy(u).multiplyScalar(s).addScaledVector(b,n),v.copy(e.from).addScaledVector(p,.054),V.copy(e.from).addScaledVector(p,.121).addScaledVector(h,-i*.29),w.copy(e.from).addScaledVector(p,.104).addScaledVector(h,-i*.75),M.copy(e.from).addScaledVector(p,.163).addScaledVector(h,-i),k.curve(v,V,w,M,p,.021,.73,-1.24,t*.79,"sticky",c,0,.54,-2)}}function te(e,t,a){const i=l.MathUtils.smoothstep(a,.013,.119);if(!i)return;const d=t.assembly.children[0],c=.628+t.assembly.rotation.z+d.rotation.z,s=.068*d.scale.x,n=1-l.MathUtils.smoothstep(t.left,0,.31);for(let o=0;o<5;o++){const z=c+o*1.256637;u.set(Math.cos(z),Math.sin(z),0).applyQuaternion(e.quaternion),b.crossVectors(p,u);const y=l.MathUtils.smoothstep(5*(1-t.left),o,o+1),D=s+i*(.103+.046*t.tap-.069*n);v.copy(e.position).addScaledVector(u,s).addScaledVector(p,.006),V.copy(v).addScaledVector(u,.046).addScaledVector(p,.041+.029*t.tap),w.copy(e.position).addScaledVector(u,D).addScaledVector(b,.07).addScaledVector(p,.009),M.copy(e.position).addScaledVector(u,D).addScaledVector(b,.046).addScaledVector(p,-.034),k.curve(v,V,w,M,p,.019+.011*t.tap,.33,-.91,i*(.57+.37*y+.22*t.tap),"sticky",o,6.1,y,-2)}}function ae(){k.begin(r);let e=0;if(x.size>5)for(const t of x){const a=t.userData;t.visible&&t.parent&&a.lockSpin&&a.watch&&a.left>0&&(e+=a.code===2?3:2)}for(const t of x){const a=t.userData,i=q.get(t);if(!i||!t.visible||!t.parent||a.code>2.5||!a.assembly||a.left<=0||a.code!==1&&!a.lockSpin&&!a.tumbling&&r-i.stamp>.18){x.delete(t);continue}if(a.tumbling){i.contact=r;continue}if(a.code===1){if(a.watch&&a.left<=.254&&k.available>=e+7){const d=i.ground&&i.ground.distanceToSquared(t.position)<.015;B.prime(t.position,d?i.floor:C,a.left,a.tap)}}else if(a.lockSpin&&a.watch){const d=a.code===2;e=Math.max(0,e-(d?3:2)),i.contact<0&&(i.contact=r-Math.min(.13,Math.max(0,(a.age??0)-(a.code===2?a.contact??0:0)))),p.set(0,0,1).applyQuaternion(t.quaternion),B.latch(t.position,p,d?"blackout":"sticky",r-i.contact,a.left,a.tap,1,t.quaternion,a.clamped||k.available<e+(d?5:8)),a.clamped&&k.available>=e+5&&te(t,a,r-i.contact)}else if(a.code===2&&!i.freeze&&k.available>=e+2)T(i,(a.flight?.69:1)*(1-l.MathUtils.smoothstep(r-i.stamp,.06,.166)));else if(a.code===0&&!i.freeze&&k.available>=e+3){const d=l.MathUtils.smoothstep(a.age??0,.083,.176);ee(i,d*(a.flight?.7:1)*(1-l.MathUtils.smoothstep(r-i.stamp,.06,.166)))}}if(r<I)for(const t of E)$(t);k.seal()}let q=new WeakMap,K=0,r=0,R=0;function P(e,t,a,i,d,c,s=0){const n=X[K++%384];n.a.copy(e),n.b.copy(t),n.end=r,n.start=r-Math.min(.043,a),n.span=d>1.5?.228:i>2.5?i===5?.181:.135:i<.5?.144:i<1.5?.197:.153,n.kind=i,n.form=d,n.strength=c,n.distance=s,R=Math.max(R,r+n.span)}function oe(e,t=null,a=null,i=!1,d=!1){const c=e.userData,s=c.flight,n=c.code;if(n===void 0||!t&&!c.assembly)return;t?m.copy(t):m.copy(c.assembly.position).applyQuaternion(e.quaternion).add(e.position);let o=q.get(e);o||(o={from:f(),stamp:-1,contact:-1},q.set(e,o));const z=r-o.stamp,y=o.from.distanceTo(m),D=s?.75:1,_=n===0||n===2;if(i&&!s&&!t&&e.visible&&c.assembly&&c.age===0&&(_||n===1)&&(g.age=0,g.kind=n,g.shot=e),n===1&&c.assembly&&(e.visible&&x.add(e),i&&o.ground&&(o.ground.y=-1/0),a?.y>.59&&((o.floor??=f()).copy(a).normalize(),(o.ground??=f()).copy(m))),_&&c.assembly&&(e.visible&&x.add(e),(i||!c.lockSpin)&&(o.contact=-1),o.freeze=d,o.back||(o.back=m.clone()),a&&a.lengthSq()>.05&&(o.contact=r)),i||o.stamp<0||z<0||z>.126||y>3.36||d||!e.visible){o.back&&o.back.copy(m),o.rebound=null,o.stamp=r,o.from.copy(m),o.distance=0,o.next=.29;return}if(o.rebound&&(o.rebound.age===o.stamp&&!c.lockSpin&&y>.001&&(o.rebound.confirmed=!0),o.rebound=null),(n===1||n===2)&&a&&a.lengthSq()>.05&&y>.004&&N(o,a,n,y,z,D),y>(n>2.5?.123:.025)||a&&y>.001){if(P(o.from,m,z,n,0,D,o.distance),_&&o.back&&o.back.lerp(o.from,1-Math.exp(-z*11.8)),n===1||n===4)for(p.subVectors(m,o.from).multiplyScalar(1/y);o.next<=o.distance+y;)U.copy(o.from).addScaledVector(p,o.next-o.distance),p.add(U),P(U,p,0,n,1,D*.79),p.sub(U),o.next+=n===4?1.16:.694;o.distance+=y,o.from.copy(m),o.stamp=r}a&&a.lengthSq()>.05&&(o.back&&o.back.copy(m),U.copy(m).addScaledVector(a,n===1?-.071:.011),p.copy(U).add(a),P(U,p,0,n,2,D),o.next=o.distance+.29)}function ie(e){r+=e,g.gate&&g.gate.age<.58&&(g.gate.age+=e),g.age<.26&&(g.age+=e,g.age>=.26&&(g.kind=-1,g.shot=null))}function se(){if((x.size||k.mesh.visible||r<I)&&ae(),r>=R){S.visible=!1,A.instanceCount=0;return}let e=0;for(const t of X)!t.span||r-t.end>=t.span||(j.setXYZW(e,t.a.x,t.a.y,t.a.z,Math.min(1,(r-t.start)/t.span)),G.setXYZW(e,t.b.x,t.b.y,t.b.z,(r-t.end)/t.span),L.setXYZW(e++,t.kind,t.form,t.distance,t.strength));if(O.value=.22+.78*(window.RidgeControls?.options.flare??100)*.01,A.instanceCount=e,S.visible=!!e,e)for(const t of[j,G,L])t.clearUpdateRanges?.(),t.addUpdateRange?.(0,e*4),t.needsUpdate=!0}function ce(){for(const e of X)e.span=0;for(const e of E)e.age=-1;I=J=0,g.age=1,g.kind=-1,g.shot=null,g.gate&&(g.gate.age=1),K=r=R=A.instanceCount=0,S.visible=!1,x.clear(),k.begin(0),q=new WeakMap}return{follow:oe,tick:ie,present:se,reset:ce}};
;
window.NexusPulse=n=>{const w=new n.Raycaster,g=new n.Vector3,F=new n.Vector3,G=[],oe=new n.Matrix3,R=new n.Vector3,I=new n.Vector3;function ne(e,c){return e.surfaceNormal?I.copy(e.surfaceNormal):e.face?I.copy(e.face.normal).applyNormalMatrix(oe.getNormalMatrix(e.object.matrixWorld)):I.copy(c).negate(),I.dot(c)>0&&I.negate(),I}function ze(e,c,m){const x=c.clone().normalize().multiplyScalar(m.speed);return x.y+=1.68,{pos:e,vel:x,skill:m,life:0,stuck:!1,attach:null,offset:null}}function C(e,c,m){const{pos:x,vel:i}=e;for(;c>1e-9;){const u=Math.min(.011111111111111112,c);c-=u,g.copy(i),g.y-=u*3.1,i.y-=u*6.2;const y=g.length()*u;if(y<1e-9)continue;g.normalize(),w.set(x,g),w.far=y+.07,G.length=0;const b=w.intersectObjects(m,!1,G)[0];if(!b){x.addScaledVector(g,y);continue}return e.normal=ne(b,g).clone(),x.copy(b.point).addScaledVector(e.normal,.038),e.stuck=!0,e.life=0,b}return null}const K=new n.Quaternion,le=new n.Quaternion,W=new n.Vector3(0,0,1);function Ve(e,c){const{target:m,encore:x}=c.object.userData;m&&(e.attach=m,e.offset=e.pos.clone().sub(m.root.position),e.attachEye=m.eye||1.65,e.mount=c.joint||(x?c.object:null),e.panel=x?c.object:null,e.mount&&(e.local=e.mount.worldToLocal(c.point.clone()),e.orientation=e.mount.getWorldQuaternion(new n.Quaternion).invert().multiply(e.mesh.quaternion),e.mesh.userData.clamped=!0))}function ce(e,c,m,x){const i=e.attach;if(i){if(!(i.hp<=0||!x(i)||e.panel&&!i.meshes.includes(e.panel)))return e.mount&&!i.root.userData.masked?(e.mount.getWorldQuaternion(K),e.mesh.quaternion.copy(K).multiply(e.orientation),e.normal.copy(W).applyQuaternion(e.mesh.quaternion),e.mount.localToWorld(e.pos.copy(e.local)).addScaledVector(e.normal,.038),e.offset.copy(e.pos).sub(i.root.position),e.attachEye=i.eye||1.65):(e.pos.copy(i.root.position).add(e.offset),i.remote&&(e.pos.y+=(i.eye||1.65)-e.attachEye)),!1;e.mount=e.attach=e.panel=null,e.falling=!0,e.dropSpeed=0,e.mesh.userData.clamped=e.mesh.userData.lockSpin=!1,e.mesh.userData.tumbling=!0}if(!e.falling)return!1;const u=e.dropSpeed*c+4.9*c*c;e.dropSpeed+=9.8*c,w.set(e.pos,g.set(0,-1,0)),w.far=u+.038,G.length=0;const y=w.intersectObjects(m,!1,G)[0];return y?(e.normal.copy(ne(y,g)),e.pos.copy(y.point).addScaledVector(e.normal,.038),e.falling=!1,e.mesh.userData.tumbling=!1,e.mesh.userData.lockSpin=!0,e.mesh.quaternion.setFromUnitVectors(W,e.normal),!0):(e.pos.y-=u,le.setFromAxisAngle(g.set(1,0,0),c*6.28),e.mesh.quaternion.premultiply(le),!1)}const ye=(e,c,m)=>({pos:e.clone(),vel:c.clone().normalize().multiplyScalar(m.speed),skill:m,life:0,contacts:0,rest:!1}),X=.082,Y=.0015,se=new n.Vector3,ue=new n.Vector3,P=new n.Vector3,v=new n.Vector3,J=new n.Vector3,T=new n.Vector3,q=new n.Vector3,Z=new n.Vector3,_=new n.Vector3,ee=new n.Vector3;let N,L;function ge(e,c,m){const x=e.geometry;x.boundingBox||x.computeBoundingBox();const i=e.matrixWorld.elements,u=x.boundingBox;u.getCenter(R).applyMatrix4(e.matrixWorld),R.subVectors(c,R),u.getSize(v).multiplyScalar(.5);const y=N+X;if(Math.abs(R.x)>y+Math.abs(i[0])*v.x+Math.abs(i[4])*v.y+Math.abs(i[8])*v.z||Math.abs(R.y)>y+Math.abs(i[1])*v.x+Math.abs(i[5])*v.y+Math.abs(i[9])*v.z||Math.abs(R.z)>y+Math.abs(i[2])*v.x+Math.abs(i[6])*v.y+Math.abs(i[10])*v.z)return;J.setFromMatrixColumn(e.matrixWorld,0),T.setFromMatrixColumn(e.matrixWorld,1),q.setFromMatrixColumn(e.matrixWorld,2);const b=J.length(),M=T.length(),D=q.length();if(Math.min(b,M,D)<1e-7)return;v.x*=b,v.y*=M,v.z*=D,J.multiplyScalar(1/b),T.multiplyScalar(1/M),q.multiplyScalar(1/D),se.set(R.dot(J),R.dot(T),R.dot(q)),ue.set(m.dot(J),m.dot(T),m.dot(q));let S=0;for(let te=0;te<6;te++){P.copy(se).addScaledVector(ue,S);const B=P.x,me=P.y,xe=P.z;P.set(B-Math.max(-v.x,Math.min(B,v.x)),me-Math.max(-v.y,Math.min(me,v.y)),xe-Math.max(-v.z,Math.min(xe,v.z)));const ie=P.length();if(ie<1e-8)return;P.multiplyScalar(1/ie);const Q=-P.dot(ue);if(Q<=1e-6)return;if(ie<=X+5e-5){N=S,L=e,F.copy(J).multiplyScalar(P.x).addScaledVector(T,P.y).addScaledVector(q,P.z),Z.copy(c).addScaledVector(m,S).addScaledVector(F,X+Y-ie);return}if(S+=(ie-X)/Q,S>N)return}}function re(e,c,m,x){N=m,L=null,w.set(e,c),w.far=m+X,G.length=0;for(const i of x){const u=i.userData.bounds;u&&!i.userData.target&&u.distanceToPoint(e)>N+X||(i.geometry?.type==="BoxGeometry"&&i.raycast===n.Mesh.prototype.raycast?ge(i,e,c):i.layers.test(w.layers)&&i.raycast(w,G))}for(const i of G){ne(i,c);const u=-I.dot(c);if(u<=1e-5)continue;const y=Math.max(0,i.distance-X/Math.max(.43,u));if(y>N)continue;N=y,L=i.object,F.copy(I),Z.copy(e).addScaledVector(c,y);const b=_.subVectors(Z,i.point).dot(F);Z.addScaledVector(F,X+Y-b)}return L}function he(e,c,m,x){const{pos:i,vel:u,skill:y}=e,b=Math.min(y.fuse,e.life+c);if(e.rest&&e.support){const{object:M,local:D,owner:S}=e.support;(!M.parent||S&&(!S.hp||M.userData.encore&&!S.meshes.includes(M))||M.localToWorld(R.copy(D)).distanceToSquared(i)>.015)&&(e.support=null,e.rest=!1)}for(;!e.rest&&b-e.life>1e-9;){const M=Math.min(.011111111111111112,b-e.life);g.copy(u),g.y-=4.9*M,g.multiplyScalar(M);const D=g.length(),S=D>1e-9&&re(i,g.multiplyScalar(1/D),D,m);if(!S){i.addScaledVector(g,D),u.y-=9.8*M,e.life+=M;continue}const te=M*Math.max(.04,N/D);if(e.life+=te,u.y-=9.8*te,e.contacts++,i.copy(Z),e.mesh){const B=e.mesh.userData;B.contactAt=e.life,B.impact=Math.min(1,Math.abs(u.dot(F))/14),(B.stopNormal??=new n.Vector3).copy(F)}if(x&&x(i,F,e.life),u.reflect(F).multiplyScalar(F.y>.65?.21:.17),F.y>.65&&u.length()<1.7){u.setScalar(0),e.rest=!0;const B=S.userData.target;(B||S.userData.mobileFinish)&&(e.support={object:S,owner:B,local:S.worldToLocal(i.clone())})}}if(e.life=b,e.mesh){const M=e.mesh.userData;e.rest?ee.copy(M.stopNormal):ee.copy(u).normalize(),e.mesh.rotation.set(-Math.asin(n.MathUtils.clamp(ee.y,-1,1)),Math.atan2(ee.x,ee.z),0,"YXZ")}return b>=y.fuse}function E(e,c,m,x,i){if(e.distanceTo(c)>x.radius)return!1;g.copy(c).sub(e),g.y+=m;const u=g.length();return u<.001?!0:(w.set(e,g.multiplyScalar(1/u)),w.far=u,!w.intersectObjects(i,!1).some(y=>y.distance>.08))}return{create:ye,advance:he,affects:E,anchor:ze,latch:C,bind:Ve,follow:ce}},window.NexusCombatArt=(n,w,g,F,G)=>{const oe={transparent:!0,depthWrite:!1,blending:n.AdditiveBlending,toneMapped:!1};function R(a){const t=document.createElement("canvas");t.width=t.height=256;const o=t.getContext("2d");o.translate(128,128),a(o);const r=new n.CanvasTexture(t);return r.colorSpace=n.SRGBColorSpace,r}const I=R(a=>{const t=a.createRadialGradient(0,0,0,0,0,128);for(const[o,r]of[[0,1],[.09,.84],[.23,.42],[.48,.14],[.72,.04],[1,0]])t.addColorStop(o,"rgba(255,255,255,"+r+")");a.fillStyle=t,a.fillRect(-128,-128,256,256)});let ne;function ze(a){if(!ne){const o=R(r=>{const f=(p,l,d)=>{r.save(),r.scale(p,l),r.globalAlpha=d;const s=r.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"#fff8ce"),s.addColorStop(.173,"#ffc553"),s.addColorStop(.618,"rgba(255,98,18,.27)"),s.addColorStop(1,"rgba(226,47,19,0)"),r.fillStyle=s,r.fillRect(-1,-1,2,2),r.restore()};r.globalCompositeOperation="lighter",f(121,95,.49),f(122,17,.86),f(57,41,.96),f(50,5,.983);for(let p=0;p<7;p++)r.save(),r.rotate(p*2.399+.728),r.translate(23,0),f(53+22*Math.sin(p*14.12),2.77,.48),r.restore()});ne=new n.SpriteMaterial({...oe,map:o,color:new n.Color(2.15,1.63,.931)})}const t=new n.Sprite(ne);return t.visible=!1,t.position.z=.431,t.renderOrder=2,a.add(t),t}const C=128,K=new Uint8Array(C*C*4);let le=1639;for(let a=0;a<C*C;a++)le=Math.imul(le,1664525)+1013904223,K[a*4]=le>>>24,K[a*4+3]=255;for(let a=0;a<C;a++)for(let t=0;t<C;t++)K[(t+a*C)*4+1]=K[((t+37)%C+C*((a+17)%C))*4];const W=new n.DataTexture(K,C,C,n.RGBAFormat);W.minFilter=W.magFilter=n.LinearFilter,W.wrapS=W.wrapT=n.RepeatWrapping,W.needsUpdate=!0;const Ve=(a,t,o)=>{const r=new n.Sprite(new n.SpriteMaterial({...oe,map:a,color:t}));return r.scale.setScalar(o),r},ce=Array.from({length:12},()=>({p:new n.Vector3,ink:new n.Color,age:1,life:0,gain:0,power:0,radius:1}));w.userData.reflections67=ce;function ye(a,t,o,r,f,p=.19){let l=ce[0];for(const d of ce){if(d.gain>0&&d.age<.064&&d.p.distanceToSquared(a)<.41){if(d.power>r)return;l=d;break}d.gain<l.gain&&(l=d)}l.age=0,l.life=f,l.radius=o,l.power=l.gain=r,l.ink.set(t),l.p.copy(a),l.p.y+=p}function X(a){for(const t of ce)if(t.gain>0){if(t.age+=a,t.age>=t.life){t.gain=0;continue}const o=t.age/t.life;t.gain=t.power*(1-o)**2*(.69+.31*Math.exp(-8*o))}}const Y=new n.PointLight(6284031,0,5,2);w.add(Y);const se=RidgeCrown45(n,w,W,Y),{flash:ue,barrel:P,fire:v,muzzleAt:J,expose:T,infuse:q}=se,Z=new Set,_=[],ee=new n.PlaneGeometry(2,2);function N(a,t){t?.remaining>0&&_.length<48&&_.push(a,t)}const L=new n.InstancedBufferGeometry;L.setIndex(ee.index),L.setAttribute("position",ee.attributes.position);const ge=a=>{const t=new n.InstancedBufferAttribute(new Float32Array(96),4).setUsage(n.DynamicDrawUsage);return L.setAttribute(a,t),t},re=ge("fuseLoc"),he=ge("fuseRead");function E(a,t){a.clearUpdateRanges?.(),a.addUpdateRange?.(0,a.itemSize*t),a.needsUpdate=!0}const e=new n.Mesh(L,new n.ShaderMaterial({...oe,vertexShader:`
      attribute vec4 fuseLoc,fuseRead;
      varying vec2 coord;
      varying vec4 mark;
      varying float strength;
      void main(){
        vec4 c=modelViewMatrix*vec4(fuseLoc.xyz,1.);
        float d=max(.001,-c.z);
        bool scar=fuseRead.z>2.5;
        float size=fuseLoc.w*(1.+(scar?.004:.016)*min(36.,d));
        c.xy+=position.xy*min(size,d*(scar?.425:.086));
        strength=smoothstep(.47,1.16,d)*(1.-smoothstep(31.,55.,d));
        mark=fuseRead;coord=position.xy;
        gl_Position=projectionMatrix*c;
      }`,fragmentShader:`
      varying vec2 coord;
      varying vec4 mark;
      varying float strength;
      void main(){
        float r=length(coord),aa=clamp(fwidth(r),.014,.143);
        if(r<.36||r>1.)discard;
        float angle=fract(atan(coord.x,coord.y)*.15915494+1.);
        float phase=mark.x,tap=mark.y,kind=mark.z;
        float teeth=kind<.5?3.:kind<1.5?6.:8.;
        float notch=abs(fract(angle*teeth)-.5);
        float sector=1.-smoothstep(.421,.494,notch);
        float alive=1.-smoothstep(phase,phase+.021,angle);
        float ring=1.-smoothstep(.012,.024+aa,abs(r-.681));
        float hair=1.-smoothstep(.004,.012+aa,abs(r-.796));
        float outer=exp(-30.*abs(r-.83-.114*(1.-tap)));
        float head=1.-smoothstep(.004,.034,abs(angle-phase));
        float wave=exp(-24.*abs(r-.45-.28*phase));
        float level=sector*(ring*(.19+.71*alive)+.24*hair)+.54*tap*outer+.81*head*ring;
        if(kind<.5){
          // Three full second marks, closing inward. A bright locking
          // tooth travels with the same fuse as the moving carrier.
          float warn=1.-smoothstep(.021,.41,phase);
          float delta=min(abs(angle-phase),1.-abs(angle-phase));
          float tooth=1.-smoothstep(.008,.021+aa*.45,delta);
          float latch=1.-smoothstep(.008,.019+aa,abs(r-.585));
          level+=.19*alive*latch*sector+.72*tooth*smoothstep(.48,.67,r)
            +(.21+.42*warn)*tap*(ring+outer)+.42*warn*sector*hair;
        }
        if(kind>.5&&kind<1.5)level+=.46*wave;
        if(kind>1.5)level*=.71+.39*smoothstep(.03,.53,abs(sin(angle*12.566)));
        vec3 hue=kind<.5?vec3(1.21,.348,.047):kind<1.5?vec3(.02,.82,1.1):vec3(.64,.27,1.13);
        if(kind<.5)hue+=vec3(.46,.31,.13)*tap;
        if(kind>2.5){
          // Ruptured copper plates on the flanks, never over the eyes.
          // Inward cuts indicate stacked charges. The seams extinguish
          // as the final second runs down.
          float y=abs(coord.y+.052),x=abs(coord.x)-.39*y-.12*tap;
          float live=1.-smoothstep(.13,.28,y);
          float gap=abs(x-.686);
          if(mark.w>1.5)gap=min(gap,abs(x-.582));
          if(mark.w>2.5)gap=min(gap,abs(x-.478));
          float rim=1.-smoothstep(.006,.016+aa*.64,gap);
          float heat=exp(-26.*gap);
          float notch=1.-smoothstep(.012,.027+aa*.64,abs(y-.094));
          level=live*(rim+.33*heat)*(.714+.46*tap)*(1.-.52*notch)*smoothstep(0.,.091,phase);
          hue=vec3(1.48,.435,.047)+vec3(.26,.487,.302)*tap;
          head=0.;
        }
        gl_FragColor=vec4(hue+vec3(.31,.29,.19)*head,level*strength*(kind>2.5?1.:(.68+.17*mark.w)));
        #include <colorspace_fragment>
      }`}));e.name="Deployment / live fuse",e.renderOrder=6,e.frustumCulled=e.visible=!1,w.add(e);const c=new n.Vector3;function m(){if(!Z.size&&!e.visible&&!_.length)return;let a=0;for(const t of Z){const o=t.userData;if(!t.parent||!t.visible||!o.watch||o.left<=0){Z.delete(t);continue}if(o.eclipse68||a===re.count||o.age<.109&&!o.lockSpin)continue;t.getWorldPosition(c);const r=o.visual==="Echo"?.198:o.visual==="ShadowOrb"?.248:.223;re.setXYZW(a,c.x,c.y,c.z,r),he.setXYZW(a++,o.left,o.tap,o.code,+o.lockSpin)}for(let t=0;t<_.length&&a<re.count;t+=2){const o=_[t],r=_[t+1];if(!o.hp||o.veil||!o.root?.visible||!o.root.parent)continue;const f=Math.max(.55,o.eye||1.4),p=o.air?1.24:o.kind==="Hound"?.834:o.human?.793:1.04,l=n.MathUtils.clamp(Math.max(p*(o.scale||1),1.61*(o.radius||0))+.63*Math.min(1,o.fall||0),.774,3.28);c.copy(o.root.position),c.y+=f*(o.air?1:.688),o.encore?.eye&&c.copy(o.encore.eye.position);const d=Math.max(0,r.duration-r.remaining);re.setXYZW(a,c.x,c.y,c.z,l),he.setXYZW(a++,r.remaining/r.duration,Math.exp(-6.8*d),3,r.stacks)}_.length=0,L.instanceCount=a,e.visible=a>0,a&&(E(re,a),E(he,a))}function x(a,t,o,r,f=!1){const p=t==="concussion",l=t==="blackout",d=p?"Echo":l?"ShadowOrb":"Anchor",s=a.userData;s.visual!==d&&(s.assembly&&a.remove(s.assembly),s.assembly=RidgeSpectrum.project(t),s.visual=d,s.halo??=Ve(I,16777215,.72),a.add(s.assembly,s.halo),s.halo.material.color.setHex(p?3334143:l?12419327:16750912));const h=s.flight?.serial;(s.beat===void 0||h!==s.serial||o+.114<(s.age??0)||!o)&&(s.serial=h,s.beat=0,s.lockSpin=!1,s.ping=-1,s.turn=0,s.contactAt=-1,s.impact=0,s.seatedAt=-1,s.contacts=0,s.age=o);const V=n.MathUtils.clamp(o-s.age,0,.15);s.age=o;const k=r||2,j=p||l||f,z=k-o,H=j?Math.min(1,o/k):0,pe=l?z<.14?2:z<.34?1:0:z<.135?4:z<.346?3:z<.719?2:z<1.24?1:0;j&&pe>s.beat&&z>.035&&a.parent&&(s.ping=o,s.beat=pe,G?.(p?"fusePulse":l?"fuseDisc":"fuseAnchor",!0,a.position,0,{rate:.855+.117*pe,beat:pe,left:z}));const U=Math.exp(-31*Math.max(0,o-(s.ping??-1))),Ce=l&&f?.5:k;s.watch=j,s.left=n.MathUtils.clamp(z/Math.max(.001,Ce),0,1),s.tap=U,s.code=l?2:p?1:0,j&&Z.add(a);const $=.5+.5*Math.sin(9*o+(j?6:1.3)*o*o);let O=0;if(p){const A=s.flight;A&&(A.contacts>s.contacts&&(s.contacts=A.contacts,s.contactAt=o,s.impact=1/(1+.49*(A.contacts-1))),A.q1.w===1&&A.from.distanceToSquared(A.to)>1e-5&&(c.subVectors(A.to,A.from).normalize(),a.rotation.set(-Math.asin(n.MathUtils.clamp(c.y,-1,1)),Math.atan2(c.x,c.z),0,"YXZ")),!f&&s.contacts&&o-s.contactAt>.074&&A.from.distanceToSquared(A.to)<1e-5&&(f=!0,A.q1.w===1&&a.rotation.set(-Math.PI/2,0,0))),f&&!s.lockSpin&&(s.seatedAt=o);const Se=Math.max(0,o-s.contactAt),$e=f?Math.exp(-Math.max(0,o-s.seatedAt)*31):1,Ke=.59+.41*Math.exp(-2.4*Se),Ge=s.impact*Math.exp(-Se*18);O=Ge*Math.cos(47*Se),s.turn+=V*$e*Ke*(12.3+2.18*Math.sin(o*3.6)),s.assembly.rotation.set(.077*Ge*Math.sin(44*Se),-.041*O,s.turn),s.assembly.scale.set(1+.063*O,1+.063*O,1-.153*O)}else(!f||!s.lockSpin)&&s.assembly.rotation.set(0,0,o*2.4);s.lockSpin=f&&!s.tumbling;const de=l?n.MathUtils.clamp(1-z/.5,0,1):H;s.assembly.userData.animate?.(o,de,l?de>0:f&&!s.tumbling,O,U,s.clamped),s.halo.material.opacity=.174+.167*$+.136*H*H+.326*U+.14*Math.max(0,O),s.halo.scale.setScalar(l?.71+.12*$+.32*de:.327+.177*$+.146*H*H+.22*U+.13*O),l&&(s.halo.material.opacity=.21+.11*$+.2*de)}const i=new n.Raycaster,u=new n.Vector3(0,-1,0),y=new n.Vector3,b=32;function M(a,t,o,r,f=n.FrontSide){const p=new n.InstancedBufferGeometry;p.setIndex(t.index),p.setAttribute("position",t.attributes.position);const l=k=>{const j=new n.InstancedBufferAttribute(new Float32Array(b*4),4).setUsage(n.DynamicDrawUsage);return p.setAttribute(k,j),j},d=l("pivot"),s=l("ink"),h=new n.Mesh(p,new n.ShaderMaterial({...oe,side:f,forceSinglePass:!0,vertexShader:`
        attribute vec4 pivot,ink;
        varying vec3 local,eye;
        varying vec4 tone;
        void main(){
          vec4 centre=modelViewMatrix*vec4(pivot.xyz,1.);
          local=position;tone=ink;
          eye=cameraPosition-pivot.xyz;
          ${o}
        }`,fragmentShader:`
        varying vec3 local,eye;
        varying vec4 tone;
        void main(){
          ${r}
          gl_FragColor=vec4(tone.rgb,a*tone.a);
          #include <colorspace_fragment>
        }`}));h.name="Field / "+a,h.frustumCulled=h.visible=!1,h.renderOrder=4,w.add(h);let V=0;return{put(k,j,z,H){d.setXYZW(V,k.x,k.y,k.z,j),s.setXYZW(V++,z.r,z.g,z.b,H)},commit(){p.instanceCount=V,h.visible=V>0,V&&(E(d,V),E(s,V)),V=0}}}const D=M("surface return",new n.RingGeometry(.747,1,80),`vec3 p=pivot.xyz+vec3(position.x,0.,-position.y)*pivot.w;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);`,`float d=length(local.xy),aa=max(.003,fwidth(d));
     float a=exp(-abs(d-.968)*min(145.,1.4/aa))+.36*exp(-abs(d-.9)*23.)+.19*exp(-abs(d-.812)*95.);
     a*=1.-smoothstep(.974,1.,d);`,n.DoubleSide),S=M("refracted edge",new n.SphereGeometry(1,36,16),`vec3 p=pivot.xyz+position*pivot.w;
     tone.a*=smoothstep(.036,.47,length(eye)-pivot.w);
     eye-=position*pivot.w;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);`,`float rim=1.-min(1.,abs(dot(normalize(local),normalize(eye))));
     float a=.29*pow(rim,4.)+.61*pow(rim,29.);`),te=M("ignition",new n.PlaneGeometry(1,1),`centre.xy+=position.xy*min(pivot.w,max(.023,-centre.z*.54));
     tone.a*=smoothstep(.21,1.47,-centre.z);
     gl_Position=projectionMatrix*centre;`,`vec2 p=local.xy*2.;
     float d=dot(p,p);
     float a=.37*exp(-6.*d)+.64*exp(-43.*d)+.18*exp(-4.*p.x*p.x-156.*p.y*p.y);`),B=Array.from({length:b},()=>({point:new n.Vector3,foot:new n.Vector3,color:new n.Color,life:0})),me=Array.from({length:b},()=>({point:new n.Vector3,color:new n.Color,life:0}));let xe=0,ie=0,Q=0;function Ie(a,t){return y.copy(a),y.y+=.12,i.set(y,u),i.far=t+.12,i.intersectObjects(g,!1).find(r=>(r.surfaceNormal?.y??r.face?.normal.y)>.55)?.point.y??(a.y>=-.04&&a.y<=t?0:null)}function De(a,t,o,r=.56,f=!1){const p=B[xe++%b];p.point.copy(a),p.color.set(t),p.radius=o,p.life=p.span=r,p.groundOnly=f,y.copy(a),y.y+=.12,i.set(y,u),i.far=4;const l=i.intersectObjects(g,!1).find(d=>(d.surfaceNormal?.y??d.face?.normal.y)>.55);p.ground=!!l,l&&p.foot.copy(l.point).addScaledVector(u,-.027),Q=Math.max(Q,r)}function Xe(a){if(!(Q<=0)){Q-=a;for(const t of B)if(t.life>0&&(t.life-=a)>0){const o=t.life/t.span,r=1-(1-o)/.84;t.ground&&D.put(t.foot,.085+(1-o**1.7)*t.radius,t.color,o),!t.groundOnly&&r>0&&S.put(t.point,.085+(1-r**1.7)*t.radius,t.color,.78*r)}for(const t of me)if(t.life>0&&(t.life-=a)>0){const o=t.life/t.span;te.put(t.point,.76+(1-o)*t.radius,t.color,t.alpha*o*o)}D.commit(),S.commit(),te.commit()}}const Ae=RidgeDischarge(n,w,g,W);function _e(a,t,o,r=""){const f=r==="sticky",p=r==="concussion",l=r==="comet",d=r==="zenith",s=f?0:p?1:l?5:4;d||(Ae.trigger(a,t,o,s,f?1.107:p?.646:l?.671:.461),s===4&&De(a,t,o)),o>1.7&&ye(a,t,Math.min(6.5,o*1.19),l?1.96:f?1.69:1.18,l?.468:.321,.29);const h=(window.RidgeControls?.options.flare??100)*.01,V=(f?22:p?17:l?16:12)*(.19+.81*h);V>Y.intensity&&(se.release(),Y.color.set(t),Y.intensity=V,Y.position.copy(a),Y.position.y+=.46);const k=me[ie++%b];k.point.copy(a),k.point.y+=d?-.08:.18,k.color.set(t),k.life=k.span=d?.143:f?.113:p?.139:l?.178:.237,k.alpha=(d?.263:f?.47:p?.64:l?.6:.53)*h,k.radius=Math.min(2.17,o*1.24),Q=Math.max(Q,k.span)}function Ne(a,t,o,r,f=!1){!f&&o>=20&&G?.("veilRise",!0,a),Ae.trigger(a,t,o,f?2:3,r)}const Re=RidgeResidue(n,w,W),we=Array.from({length:384},()=>({start:new n.Vector3,dir:new n.Vector3,color:new n.Color,time:1,life:0}));let Le=0,be=0,ve=0;const Me=RidgeFlightInk(n,w),fe=new n.InstancedBufferGeometry;fe.setAttribute("position",new n.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),fe.setIndex([0,1,2,2,1,3]),fe.instanceCount=0;function ke(a){const t=new n.InstancedBufferAttribute(new Float32Array(4*we.length),4).setUsage(n.DynamicDrawUsage);return fe.setAttribute(a,t),t}const Pe=ke("startPath"),Fe=ke("finishPath"),We=ke("tintBeam"),Be=ke("strand"),ae=new n.Mesh(fe,new n.ShaderMaterial({...oe,side:n.DoubleSide,forceSinglePass:!0,vertexShader:`
      attribute vec4 startPath,finishPath,tintBeam,strand;
      varying vec2 edge;
      varying vec4 span,ink;
      void main(){
        vec3 a=(modelViewMatrix*vec4(startPath.xyz,1.)).xyz;
        vec3 b=(modelViewMatrix*vec4(finishPath.xyz,1.)).xyz;
        vec3 side=cross(a,b);
        float area=dot(side,side);
        side=area>1.e-13?side*inversesqrt(area):vec3(1.,0.,0.);
        vec3 v=mix(a,b,position.y);
        float width=mix(startPath.w,finishPath.w,position.y);
        float d=max(.01,-v.z);
        float radius=min(.114,width+min(.00086*d,.065)*strand.w);
        v+=side*position.x*radius;
        edge=position.xy;span=strand;ink=tintBeam;
        ink.w*=smoothstep(.15,.49,d);
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,fragmentShader:`
      varying vec2 edge;
      varying vec4 span,ink;
      void main(){
        float y=edge.y,k=span.x,age=span.y;
        float x=abs(edge.x),r2=x*x;
        float fall=smoothstep(0.,.78,y)*(1.-smoothstep(.87,1.,y));
        float core=exp(-43.*r2),halo=exp(-4.74*r2);
        vec3 color=ink.rgb;
        float hot=0.;
        if(k>.5&&k<1.5){
          // A continuous ribbon has no dark seams at its section boundaries.
          // Young segments end in a hot speck. Older ones turn red and cool.
          float life=1.-age;
          fall=.86+.14*y;
          color=mix(vec3(1.,.018,.006),color,life);
          color+=vec3(.04,.21,.031)*life*life;
          core=exp(-26.*r2);halo*=1.32;
          hot=.16*pow(life,4.);
        }else if(k<2.5&&k>1.5){
          // High-voltage discharges, spectral edges and swept blades.
          fall=.72+.28*sin(y*3.141593);
          hot=.47*(1.-age);
          halo+=.41*exp(-28.*pow(abs(x-.46),2.));
        }else if(k<3.5&&k>2.5){
          // Vents leave an asymmetric, scalloped wake.
          float ripple=sin(y*11.-7.*age);
          fall=.81+.19*y;halo=exp(-r2*(3.6+ripple));
          hot=.34*(1.-age);color*=.86+.14*ripple;
        }else if(k<4.5&&k>3.5){
          // Split the streak into two planes of a travelling crystal.
          fall=.64+.36*y;
          core=.64*exp(-r2*71.)+.63*exp(-43.*pow(abs(x-.36),2.));
          hot=.31*(1.-age);
        }else if(k>6.5){
          // Ruby packet: two close guide threads turn white at the tip.
          float head=smoothstep(.64,.95,y);
          float rail=.38*(1.-y)+.061;
          core=.58*exp(-83.*r2)+.72*exp(-84.*pow(abs(x-rail),2.));
          fall=smoothstep(.0,.55,y)*(1.-smoothstep(.941,1.,y));
          hot=head*(1.-age)*.83;
          halo*=1.28-.57*age;
        }else if(k>5.5){
          float head=exp(-158.*pow(abs(y-.843),2.));
          core=exp(-67.*r2);
          halo*=.83+.75*head;
          hot=(.24+.91*head)*(1.-age);
          fall=smoothstep(.0,.68,y)*(1.-smoothstep(.89,1.,y));
        }else if(k>4.5){
          fall=smoothstep(.0,.27,y)*(1.-smoothstep(.77,1.,y));
          float band=cos(y*span.z*14.-age*13.);
          halo*=.84+.33*band;
          hot=.28*smoothstep(.52,1.,band);
        }
        gl_FragColor=vec4((color+hot)*core+color*halo*.246,fall*ink.w);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));ae.userData.warmShot=!0,ae.name="Transient streaks",ae.visible=!1,ae.frustumCulled=!1,ae.renderOrder=5,w.add(ae);const je={swarm:[1,.014,.029,1.1,.917],spark:[1,.003,.011,.41,.71],link:[2,.022,.023,.89,.874],fork:[2,.006,.015,.51,.677],blade:[2,.024,.026,1,1.15],edge:[2,.006,.009,.51,.72],cinder:[3,.029,.091,1,.81],fault:[3,.021,.067,.88,.847],fire:[3,.008,.032,.67,.69],comet:[4,.047,.099,1.38,.961],shard:[4,.016,.031,.76,.92],ice:[4,.014,.024,.69,.72],pulse:[5,.016,.031,.91,.84],leaf:[5,.013,.033,.62,.88],split:[5,.019,.036,1.38,1.17]},Ee=[0,.008,.008,.43,1],Qe=[0,.023,.023,.43,1],Ue={rifle:[0,.0039,.0091,.47,1,.052,10.2,.34,16765585],smg:[0,.0027,.0059,.41,.88,.037,5.2,.44,16763785],scout:[6,.0043,.0107,.53,.98,.061,12,.42,16770742],hive:[7,.0063,.0152,.61,.89,.059,8.4,.31,16716851],heavy:[6,.0074,.0164,.73,1.08,.078,16,.52,16768931],scatter:[0,.0027,.0057,.41,.8,.029,3.78,.5,16760961]};function He(a,t,o,r=null,f=!1,p=!1){const l=o.branch==="hive"?"hive":o.pellets?"scatter":o.id==="sniper"||o.branch==="fracture"?"heavy":o.id,d=Ue[l]||Ue.rifle,s=r?.solar?16775342:r?.split?16770705:r?.hot?16740388:l==="hive"?[16720965,15470647,16726098][r?.sequence||0]:o.tint||d[8],h=f?.63:r?.sequence===1?.74:1;Oe(a,t,s,d[5],null,h*(p?.86:1),f?.81:1,d)}function Oe(a,t,o,r=.052,f="",p=1,l=1,d=null){const s=a.distanceTo(t);if(!Number.isFinite(s)||s<.006||!(r>0))return;const h=we[Le++%we.length];h.start.copy(a),h.dir.subVectors(t,a).multiplyScalar(1/s),h.length=s,h.time=ve,h.life=r,h.color.set(o),h.skill=!d&&(r>.08||!!je[f]),h.wake=d||je[f]||(h.skill?Qe:Ee),h.width=l,h.intensity=p,h.fresh=!0,be=Math.max(be,ve+r)}function Ye(){if(Me.present(),!be)return;let a=0;for(const t of we){if(!t.life)continue;const o=ve-t.time;if(o>=t.life&&(!t.fresh||t.skill||o>.091)){t.life=0;continue}const{start:r,dir:f,color:p,length:l,skill:d,width:s}=t,[h,V,k,j,z,H=11,pe=.34]=t.wake,U=t.fresh&&!d?Math.min(.68,o*.61/t.life):o/t.life,Ce=t.fresh?Math.min(1,t.life/Math.max(.001,o)):1;t.fresh=!1;const $=d?l:l*Math.min(1,pe+U*1.19),O=d?0:Math.max(0,$-Math.min(H,l*.46)*(1-U*.57)),de=d?(h?1:.74)*(1-U)**1.51:1.78*(1-U*U)*Math.sqrt(Ce),A=s*(h===1||h===3?1-U*.57:1);Pe.setXYZW(a,r.x+O*f.x,r.y+O*f.y,r.z+O*f.z,V*A),Fe.setXYZW(a,r.x+$*f.x,r.y+$*f.y,r.z+$*f.z,k*A),We.setXYZW(a,p.r,p.g,p.b,Math.min(1.27,de*z*t.intensity)),Be.setXYZW(a,h,U,l,j),a++}a||(be=0),ae.visible=a>0,fe.instanceCount=a,ae.visible&&(E(Pe,a),E(Fe,a),E(We,a),E(Be,a))}function Ze(a){ve+=a,X(a),Me.tick(a),Xe(a),m(),Re.tick(a),Ae.step(a),se.tick(a)}return{createBenchFlash:(a,t)=>RidgeCrown45(n,a,W,t,!0),aperture57:ze,orb:x,flash:ue,barrel:P,fire:v,infuse:q,expose:T,armorFracture:N,spill:Y,radiate:ye,floorUnder:Ie,wave:De,burst:_e,deploy:Ne,puff:Re.puff,muzzleAt:J,trace:Oe,shotTrace:He,tick:Ze,present:Ye,followOrb:Me.follow,reset(){Z.clear(),_.length=0,Me.reset(),Ze(2),Ye(),se.reset()}}};
;
"use strict";window.RidgeThrowGuide=({T:o,scene:ue,camera:R,gun:C,player:T,flight:V,skills:pe,pve:de=!1,colliders:me})=>{const f=new o.Group;f.name="Arc / rangefinder",f.visible=!1,ue.add(f);const W={value:new o.Color},E={value:0},B={value:new o.Vector3},I={value:new o.Vector3},ee=new o.Vector3,w=128,k=new o.BufferGeometry,D=new Float32Array(w*12),O=new Float32Array(w*16),Q=new Float32Array(w*16),te=[],Z=[D,O,Q].map((e,a)=>new o.BufferAttribute(e,a?4:3).setUsage(o.DynamicDrawUsage));["position","a","b"].forEach((e,a)=>k.setAttribute(e,Z[a]));const H=new o.BufferAttribute(new Float32Array(w*4),1).setUsage(o.DynamicDrawUsage);k.setAttribute("flightAge",H),Z.push(H);for(let e=0;e<w*4;e+=4)te.push(e,e+1,e+2,e+2,e+1,e+3);k.setIndex(te);const ae={transparent:!0,depthTest:!0,depthWrite:!1,side:o.DoubleSide,forceSinglePass:!0},J=new o.Mesh(k,new o.ShaderMaterial({...ae,uniforms:{tint:W,clock:E,flightTime:B,follow:I},vertexShader:`
      attribute vec4 a,b;
      uniform vec3 follow;
      attribute float flightAge;
      varying float age;
      varying vec2 trace;
      varying float vis;
      void main(){
        vec4 A=viewMatrix*vec4(a.xyz+follow*a.w,1.),B=viewMatrix*vec4(b.xyz+follow*b.w,1.);
        vis=1.-step(-.085,min(A.z,B.z));
        if(A.z>-.085&&B.z<-.085)A=mix(A,B,(-.085-A.z)/(B.z-A.z));
        else if(B.z>-.085&&A.z<-.085)B=mix(A,B,(-.085-A.z)/(B.z-A.z));
        vec2 d=B.xy/max(.085,-B.z)-A.xy/max(.085,-A.z);
        float len=max(.00001,length(d));
        vec4 p=mix(A,B,position.x);
        vis*=smoothstep(.0001,.0016,len);
        p.xy+=vec2(-d.y,d.x)/len*position.y*max(.085,-p.z)*.0058;
        gl_Position=projectionMatrix*p;
        trace=position.yz;age=flightAge;
      }
    `,fragmentShader:`
      uniform vec3 tint,flightTime;
      uniform float clock;
      varying float age;
      varying vec2 trace;
      varying float vis;
      void main(){
        float phase=trace.y*.74-clock*1.17;
        float run=abs(fract(phase)-.5);
        float strip=mix(1.-smoothstep(.259,.37,run),.41,smoothstep(.25,.74,fwidth(phase)));
        float edge=abs(trace.x);
        float ray=mix(edge,abs(edge-.418),flightTime.z);
        float line=1.-smoothstep(.082,.19+min(.416,fwidth(trace.x)),ray);
        // A moving packet crosses each bend at its simulated flight time.
        float packet=exp2(-940.*pow(abs(flightTime.y-age),2.));
        float light=exp(-3.3*ray);
        vec3 c=mix(tint*(.54+.83*strip+.39*line),vec3(1.86,1.78,1.55),packet*.84);
        float power=(.28+.72*strip)*(.73*line+.39*light);
        gl_FragColor=vec4(c,vis*min(.98,power+.67*packet*(1.-edge*edge)));
        #include <colorspace_fragment>
      }
    `}));J.frustumCulled=!1,J.renderOrder=3,f.add(J);const oe=new o.PlaneGeometry(2,2),m=64,se=new o.RingGeometry(.914,1.009,m,1),h=new o.BufferAttribute(new Float32Array((m+1)*2),1).setUsage(o.DynamicDrawUsage);se.setAttribute("access",h),oe.setAttribute("access",new o.Float32BufferAttribute([1,1,1,1],1));function S(e){const a=new o.Mesh(e===2?se:oe,new o.ShaderMaterial({...ae,uniforms:{tint:W,clock:E,flightTime:B,kind:{value:e}},vertexShader:`varying vec2 xy;attribute float access;varying float openArc;
      void main(){xy=position.xy;openArc=access;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec2 xy;
        varying float openArc;
        uniform vec3 tint,flightTime;
        uniform float kind,clock;
        void main(){
          float r=length(xy),a=atan(xy.y,xy.x);
          float aa=clamp(fwidth(r),.001,.2);
          float k=0.,wave=exp2(-245.*pow(abs(flightTime.y-flightTime.x),2.));
          if(kind>1.5){
            // Faint range marks only on flat ground. The light itself
            // can be cut off by cover, hence no filled disk.
            float cut=1.-smoothstep(.001,.004+aa,abs(.961-r));
            float gap=smoothstep(-.8,.22,cos(36.*a));
            k=openArc*((.33+.31*wave)*cut*gap+.23*step(.941,r)*step(r,.982)*smoothstep(.962,.999,cos(12.*a)));
          }else{
            float dotMark=1.-smoothstep(.071,.124+aa,r);
            if(kind>.5){
              float gate=smoothstep(-.24,.18,cos(a*3.+clock*.92));
              float hit=1.-smoothstep(.034,.067+aa,abs(r-.628));
              k=.68*gate*hit+.66*dotMark;
            }else if(flightTime.z<.5){
              // Three jaws identify the adhesive contact, even edge-on.
              float jaws=cos(a*3.+1.571);
              float pad=1.-smoothstep(.023,.074+aa,abs(r-.327));
              float seat=smoothstep(-.64,-.11,jaws)*(1.-smoothstep(.036,.068+aa,abs(r-.69)));
              float notch=smoothstep(.91,.986,jaws)*smoothstep(.389,.553,r)*(1.-smoothstep(.819,.91,r));
              k=.65*pad+.87*seat+.92*notch+.56*dotMark;
            }else{
              float echo=fract(clock*1.47);
              float target=1.-smoothstep(.039,.073+aa,abs(r-.604));
              float pulse=1.-smoothstep(.018,.051+aa,abs(r-.339-echo*.55));
              k=.91*target*smoothstep(-.39,-.19,cos(a*4.))+.81*pulse*sin(3.141593*echo)+dotMark;
            }
            k+=.12*exp(-2.1*r)+.33*wave*exp(-17.*abs(r-.731));
          }
          gl_FragColor=vec4(tint*1.28,min(.99,k));
          #include <colorspace_fragment>
        }`}));return a.renderOrder=4,a.visible=!1,f.add(a),a}const K=[S(1),S(1)],U=S(0),F=S(2),he=new o.Vector3(0,0,1),j=new o.Vector3,y=new o.Vector3,ye=new o.Quaternion,ne=new o.Vector3,ie=new o.Vector3,u=new o.Vector3,z=new o.Vector3,P=new o.Vector3,re=new o.Vector3,ce=new o.Vector3,X=[];let L=0,p=0,_=0,b=0,A="",N=0,q=!1,v=0,G=0,Y=1;function $(e,a,s,n){e.visible=!0,e.position.copy(a),s?(e.position.addScaledVector(s,.008),e.quaternion.setFromUnitVectors(he,s)):e.quaternion.copy(R.quaternion),e.scale.setScalar(n)}function le(e,a,s=!1){const n=s||b?0:1-o.MathUtils.smoothstep(a,.006,.103);P.copy(e).addScaledVector(ie,n);const i=P.distanceTo(j);if(!(i<.001||p>=w)){for(let t=0;t<4;t++){const c=12*p+3*t,l=16*p+4*t;j.toArray(O,l),P.toArray(Q,l),O[l+3]=Y,Q[l+3]=n,D[c]=t>>1,D[c+1]=t&1?1:-1,D[c+2]=_+(t>1?i:0),H.setX(4*p+t,t>1?a:v)}_+=i,p++,j.copy(P),v=a,Y=n}}function ge(e,a,s){b<2&&$(K[b],e,a,Math.min(.42,.021*u.distanceTo(e)+.051)),ne.copy(a),b++,le(e,s)}function ve(e,a,s){X.length=0;const n=a.pos,i=(a.vel.length()+10*s)*s+.135;for(const t of e){const c=t.userData.bounds;(!c||t.userData.target||!(c.max.x<n.x-i||c.min.x>n.x+i||c.max.y<n.y-i||c.min.y>n.y+i||c.max.z<n.z-i||c.min.z>n.z+i))&&X.push(t)}return X}const M=new o.Vector3,xe=Array.from({length:m},(e,a)=>{const s=2*Math.PI*a/m;return new o.Vector3(Math.cos(s),Math.sin(s),0)});function we(e,a){const s=F.position,n=X;n.length=0;for(const i of e){const t=i.userData.bounds;!t||i.userData.target||t.max.y<s.y+.086||t.min.y>s.y+.44||t.min.x>s.x+a||t.max.x<s.x-a||t.min.z>s.z+a||t.max.z<s.z-a||n.push(t)}for(let i=0;i<m;i++){M.copy(xe[i]).applyQuaternion(F.quaternion);const t=1/(Math.abs(M.x)<1e-6?1e-6:M.x),c=1/(Math.abs(M.z)<1e-6?1e-6:M.z);let l=1;for(const x of n){const r=(x.min.x-s.x)*t,g=(x.max.x-s.x)*t,d=(x.min.z-s.z)*c,fe=(x.max.z-s.z)*c;if(Math.max(.042,Math.min(r,g),Math.min(d,fe))<Math.min(a,Math.max(r,g),Math.max(d,fe))){l=.072;break}}h.setX(i,l),h.setX(i+m+1,l)}h.setX(m,h.getX(0)),h.setX(m*2+1,h.getX(0)),h.needsUpdate=!0}function be(e,a){if(e!=="sticky"&&e!=="concussion"){f.visible=!1,A="";return}const s=e==="sticky",n=pe.find(r=>r.type===e);if(!n){f.visible=!1,A="";return}if(E.value=a,f.visible=!0,(e!==A||a<G)&&(G=a),B.value.set(v,(a-G)%(v+.38),+!s),u.copy(T.pos),u.y+=T.eye,R.getWorldDirection(z),s?C.userData.releasePoint?.(y,ye)||y.set(-.149,-.15,-.345).applyMatrix4(R.matrixWorld):C.userData.pulsePoint?.(y)||y.set(0,.0694,-.373).applyMatrix4(C.matrixWorld),I.value.subVectors(y,ee),e===A&&a<L&&a>L-.06&&re.distanceToSquared(u)<.0025&&ce.distanceToSquared(z)<16e-6)return;re.copy(u),ce.copy(z),L=a+.05,A=e,W.value.set(s?16751702:4910072),I.value.set(0,0,0),ee.copy(y),Y=1,ie.copy(y).sub(u),j.copy(y),p=b=_=v=0,q=!1,K.forEach(r=>r.visible=!1),U.visible=F.visible=!1;const i=me(),t=s?V.anchor(u.clone(),z,n):V.create(u,z,n),c=s?5:n.fuse;let l=0,x=null;for(;c-l>1e-6&&!t.stuck&&!t.rest;){const r=Math.min(l<.1?.022222222222222223:.06666666666666667,c-l),g=ve(i,t,r);l+=r,s?x=V.latch(t,r,g):V.advance(t,r,g,ge),le(t.pos,l,t.stuck||t.rest)}if(N=u.distanceTo(t.pos),!s||t.stuck){const r=s?t.normal:t.rest?ne:null,g=Math.min(.68,.031*N+.085);if($(U,t.pos,r,g),q=!!(r&&r.y>.95&&!x?.object.userData.target),q){const d=de?n.pveRadius??n.radius:n.radius;$(F,t.pos,r,d/.961),we(i,d)}for(const d of K)d.visible&&d.position.distanceTo(t.pos)<g*.87&&(d.visible=!1)}B.value.set(v,(a-G)%(v+.38),+!s),k.setDrawRange(0,p*6);for(const r of Z)r.clearUpdateRanges?.(),r.addUpdateRange?.(0,p*4*r.itemSize),r.needsUpdate=!0}return{show:be,inspect:()=>f.visible?{mode:A,steps:p,contacts:b,metres:_,distance:N,ground:q,at:U.visible?U.position.toArray():null}:null}};
;
"use strict";window.RidgeWake=(v,H)=>{const A=new v.Group;A.name="Displaced air",A.visible=!1,H.add(A);const k=RidgeCastLoom(v,A,56),x=()=>new v.Vector3,S=x(),z=x(),p=x(),m=x(),d=x(),V=x(),G=x().set(0,1,0),q=v.MathUtils.smoothstep,J=216,E=8,P=new v.InstancedBufferGeometry,K=[],Q=[];for(let t=0;t<=E;t++)if(K.push(t/E,-1,0,t/E,1,0),t<E){const e=t*2;Q.push(e,e+1,e+2,e+2,e+1,e+3)}P.setAttribute("position",new v.Float32BufferAttribute(K,3)),P.setIndex(Q);const U=["point","travel","bend","tone"].map(t=>{const e=new v.InstancedBufferAttribute(new Float32Array(J*4),4);return P.setAttribute(t,e.setUsage(v.DynamicDrawUsage)),e}),f={value:0},Y={value:1},ie=new v.ShaderMaterial({transparent:!0,depthWrite:!1,side:v.DoubleSide,forceSinglePass:!0,blending:v.AdditiveBlending,uniforms:{time:f,motion:Y},vertexShader:`
      attribute vec4 point,travel,bend,tone;
      uniform float time,motion;
      varying vec4 ink;varying vec2 side;
      vec3 along(float t){
        return point.xyz+travel.xyz*t+bend.xyz*(4.*t*(1.-t));
      }
      void main(){
        float x=position.x;
        float life=(time-point.w)/max(.005,travel.w);
        if(life<=0.||life>=1.){
          gl_Position=vec4(3.,3.,3.,1.);
          ink=vec4(0.);side=vec2(0.);return;
        }
        float u=life*(1.24-.24*life);
        float f=u*(.52+.48*x);
        vec4 p=viewMatrix*vec4(along(f),1.);
        vec4 q=viewMatrix*vec4(along(f+.005),1.);
        vec2 d=q.xy*p.z-p.xy*q.z;
        float safe=max(length(d),.00001);
        float width=bend.w*(.08+.92*sin(3.14159265*x))*(1.-.43*life);
        p.xy+=vec2(-d.y,d.x)/safe*width*position.y;
        gl_Position=projectionMatrix*p;
        float nearEye=smoothstep(.28,.91,-p.z);
        ink=vec4(tone.rgb,tone.a*nearEye*(.33+.67*motion)*smoothstep(0.,.077,life)*(1.-smoothstep(.31,1.,life)));
        side=vec2(x,position.y);
      }
    `,fragmentShader:`
      varying vec4 ink;varying vec2 side;
      void main(){
        float r=abs(side.y);
        float edge=1.-smoothstep(.05,.18+min(fwidth(side.y),.47),r);
        float alpha=(edge*.69+exp(-3.1*r)*.39)*smoothstep(.0,.64,side.x);
        gl_FragColor=vec4(ink.rgb*(1.+.46*edge),ink.a*alpha);
        #include <colorspace_fragment>
      }`}),L=new v.Mesh(P,ie);L.frustumCulled=!1,L.renderOrder=5,A.add(L),P.instanceCount=0;const W=new Map,N=[],_=new v.Vector3,M=new v.Vector3,w=new v.Vector3;let B=0,R=0,F=!1,I=0;const X=[.34,1.23,1.83],$=[1.14,1.6,2.16],oe=[.09,.36,.98],se=[.62,.24,1.39],re=[1.23,.83,2.1];function Z(t,e,o,g,a,i,s,r,y,u,n,b,C,c=0){const l=B;B=(B+1)%J,U[0].setXYZW(l,t,e,o,f.value+c),U[1].setXYZW(l,g,a,i,u),U[2].setXYZW(l,s,r,y,n),U[3].setXYZW(l,b[0],b[1],b[2],C),F=!0,P.instanceCount=Math.max(l+1,P.instanceCount),R=Math.max(R,f.value+c+u)}function O(t,e,o,g=1){const a=e?11:9;for(let i=0;i<a;i++){const s=i*2.399963+f.value%6.28,r=Math.cos(s),y=Math.sin(s),u=i*13%a/a,n=(e?.37:.52)+.81*u,b=n*r,C=n*y,c=o?-1:1,l=e?.19+1.43*u:.06+.26*u,j=e?.14+.59*Math.sin(31*i):.08+.16*u,D=e?i%5===1?X:i%2?re:se:i%3?X:$;Z(t.x+(o?b:.08*r),t.y+l+(o?j:0),t.z+(o?C:.08*y),b*c,j*c,C*c,.31*y,.117+.146*u,-.31*r,.25+.18*u,i%5===1?.018:.038,D,.48*g,.006*(i%8))}}function ce(t,e,o,g,a=1.6,i=!1){let s=W.get(t);if(!g){W.delete(t);return}if(!o&&!s)return;if(!s){s={at:e.clone(),body:e.clone(),wind:x(),stamp:f.value,tick:0,eye:a,local:i,speed:0},W.set(t,s),O(e,!1,!1,i?.58:1);return}if(!o){O(e,!1,!0,i?.38:.85),W.delete(t);return}s.body.copy(e),s.eye=a,M.copy(e).sub(s.at);const r=M.length();if(r>4){s.at.copy(e),s.wind.setScalar(0),s.stamp=f.value,s.speed=0;return}if(r<.305)return;const y=Math.max(.1,Math.hypot(M.x,M.z));d.copy(M).multiplyScalar(1/r),s.speed=v.MathUtils.clamp(r/Math.max(.37,(f.value-s.stamp)*20),0,1),s.wind.dot(d)<.36?s.wind.copy(d):s.wind.lerp(d,.63).normalize(),s.stamp=f.value,w.set(-M.z/y,0,M.x/y);const u=Math.min(6,Math.max(1,Math.floor(r/.379)));for(let n=1;n<=u;n++){_.copy(s.at).addScaledVector(M,n/u);const b=s.tick++,C=b%2?1:-1;for(let c=-1;c<=1;c+=2){const l=c*.262,j=c*(1.47+.17*Math.sin(b*.49)),D=.015*Math.sin(b*.849),T=_.x+l*w.x,ee=_.z+l*w.z,te=_.y+a*.752-.04,ae=-M.x*j*c/y+w.x*c*.22,ne=-M.z*j*c/y+w.z*c*.22;Z(T,te,ee,ae,-.22+D,ne,w.x*D,.08,-w.z*D,.189,.047,c===C?$:X,i?.61:.94),c===C&&Z(T,te-.046,ee,ae*1.13,-.38,ne*1.13,.144*c*w.x,.18,.144*c*w.z,.308,.094,oe,i?.21:.36)}if(b%2===0){const c=.48*Math.cos(b*1.16),l=c<0?-1:1;Z(_.x,_.y+.264,_.z,-M.x/y+.83*l*w.x,.214,-M.z/y+.83*l*w.z,w.x*c,.115,w.z*c,.35,.031,X,.52)}}s.at.copy(e)}function h(t,e,o,g,a){t.copy(e).addScaledVector(V,o).addScaledVector(d,a),t.y+=g}function le(t){const e=t.speed*(1-q(f.value-t.stamp,.024,.128));if(e<.023||(d.copy(t.wind),V.set(-d.z,0,d.x).normalize(),V.lengthSq()<.5))return;const o=t.eye*.759,g=t.local?.67:1;for(let a=-1;a<=1;a+=2){const i=Math.sin(f.value*32.87+1.15*a)*Y.value,s=.34+e*(.94+.144*i);h(S,t.body,a*.161,o,-.135),h(z,t.body,a*.135,o-.032,-.273),h(p,t.body,a*(.244+.043*i),o-.063,-.68*s),h(m,t.body,a*.34,o-.21+.076*i,-1.271*s),k.curve(S,z,p,m,G,.096*e,a*.91,-1.76*a,g*e,"dash",a*1.26,15.1,1.36,1),z.y+=.112,p.y+=.038,m.y+=.17,p.addScaledVector(V,a*.12),m.addScaledVector(V,a*.17),k.curve(S,z,p,m,G,.085*e,-a*.33,1.54*a,g*e*.63,"dash",2.18*a,11.81,.91)}}function de(t,e){const o=e/.54,g=q(o,0,.095),a=1-q(o,.225,.977),i=g*a*(.52+.48*Y.value);if(i<.008)return;const s=t.position,r=t.userData;d.copy(r.route),V.set(-d.z,0,d.x).normalize();const y=Math.min(3.76,r.distance*.56);for(let n=-1;n<=1;n+=2)h(S,s,n*.24,.19+.72*o,.02+.56*o),h(z,s,n*(.64-.21*o),.62+.47*o,y*.13),h(p,s,-n*.415,1.72-.54*o,y*(.43+o*.17)),h(m,s,n*.37,1.42-.59*o,y*(.59+o*.51)),k.curve(S,z,p,m,V,.168*a,n*.34,-n*3.87,i,"warp",n*2.3,8.21);if(r.local){d.copy(r.route).setY(0).normalize(),d.lengthSq()<.5&&d.copy(r.facing),V.set(-d.z,0,d.x);const n=q(e,.012,.21),b=q(e,.071,.392),C=.14*Math.min(1,r.distance/11),c=1-b;for(let l=-1;l<=1;l+=2){const j=l*(.93+.49*n),D=.11*l*(1-n);h(S,r.landing,l*.21,.037,.16),h(z,r.landing,j*1.36,.078+.19*c,.95+.38*n),h(p,r.landing,j*1.13,.14+.36*c,2.18+D+C),h(m,r.landing,l*(.93+.41*n-.91*b),.084+c*(1.39+D),1.56+.51*n+C),k.curve(S,z,p,m,d,.143*a,l*.57,l*(2.17+1.34*n),.81*i,"warp",l*2.14,10.3,1.11),p.addScaledVector(V,-l*.129),z.y+=.068,p.y+=.13*c,m.addScaledVector(d,.118),m.y+=.18*c,k.curve(S,z,p,m,d,.089*a,l*.94,-l*1.78,i*(.49+.28*c),"warp",l*1.27,13.7,1.21,1)}return}d.copy(r.facing),V.set(-d.z,0,d.x);const u=q(o,0,.72);for(let n=-1;n<=1;n+=2)h(S,r.landing,n*.26,.046,.052),h(z,r.landing,n*(.93+.46*u),.31,1.3),h(p,r.landing,n*(.69+.29*u),1.62+.17*u,1.116),h(m,r.landing,n*(.36+u),2.23+.31*u,.81),k.curve(S,z,p,m,d,.144*a,-.9*n,2.88*n,i*.86,"warp",n*1.13,10.91),p.addScaledVector(V,-n*.127),z.y+=.136,m.y-=.117,k.curve(S,z,p,m,d,.073*a,n*.68,-n*1.77,i*.79,"warp",n*1.89,13.82,1.27,1)}function fe(){const t=RidgeSpectrum.echo();t.material.dispose(),t.name="Phase / last position",t.castShadow=!1;const e=x();return Object.assign(t.userData,{route:x(),landing:x(),facing:x(),exit:e}),t.material=new v.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{time:f,motion:Y,start:{value:0},exitPath:{value:e}},vertexShader:`
        uniform float time,start;uniform vec3 exitPath;varying vec3 P,V,N;varying float t;
        void main(){
          t=clamp((time-start)/.54,0.,1.);
          P=position;
          float fold=sin(8.31*P.y+1.31*P.z-6.28*t);
          float draw=smoothstep(.0,.83,t)*(.53+.37*fold);
          vec3 pt=P+exitPath*draw+vec3(P.z*.3,.135,-P.x*.3)*draw;
          vec4 v=modelViewMatrix*vec4(pt,1.);
          N=normalMatrix*normal;V=-v.xyz;
          gl_Position=projectionMatrix*v;
        }
      `,fragmentShader:`
        uniform float motion;varying float t;varying vec3 P,V,N;
        void main(){
          float fres=1.-abs(dot(normalize(V),normalize(N)));
          float scan=P.y+.06*sin(P.x*21.)+.017*cos(P.z*34.);
          float line=exp(-abs(scan-t*2.17)*31.);
          float a=smoothstep(t*2.21-.1,t*2.21+.05,scan);
          float stripe=smoothstep(.08,.41,fract(scan*29.+t*7.));
          vec3 hue=mix(vec3(.33,.07,1.),vec3(.156,.91,1.76),.76*fres+.24*stripe)+line*.97;
          float fade=(.11+.31*fres*fres+.045*stripe)*a+.52*line;
          gl_FragColor=vec4(hue,fade*(1.-t*t)*smoothstep(.52,1.33,V.z)*(.48+.52*motion));
          #include <colorspace_fragment>
        }`}),t.renderOrder=3,A.add(t),N.push(t),t}function ue(t,e,o,g=!1){if(g){const s=RidgeCastContact.peek(H);if(s){const r=s.gate??={from:x(),to:x(),travel:x()};r.from.copy(t),r.to.copy(e),r.travel.subVectors(e,t),r.age=0}}if(t.distanceToSquared(e)<.63)return;const a=N[I]||fe();I=(I+1)%4,a.material.uniforms.start.value=f.value,a.position.copy(t),a.rotation.y=o,a.visible=!0;const i=a.userData;i.local=g,i.distance=t.distanceTo(e),i.landing.copy(e),i.route.subVectors(e,t).normalize(),i.facing.set(-Math.sin(o),0,-Math.cos(o)),i.exit.copy(i.route).applyAxisAngle(G,-o).multiplyScalar(Math.min(i.distance*.37,1.59)),O(t,!0,!1),O(e,!0,!0,g?.36:.83),R=Math.max(R,f.value+.55)}function ve(t){if(f.value+=t,k.begin(f.value),A.visible=R>f.value,A.visible){Y.value=(window.RidgeControls?.options?.motion??100)*.01;for(const e of N)if(e.visible){const o=f.value-e.material.uniforms.start.value;o>.54?e.visible=!1:de(e,o)}for(const e of W.values())le(e);k.seal(),F&&U.forEach(e=>e.needsUpdate=!0)}else if(P.instanceCount){P.instanceCount=B=0;for(const e of N)e.visible=!1}F=!1}function pe(){R=f.value=0,P.instanceCount=B=I=0,W.clear(),A.visible=F=!1,k.begin(0),N.forEach(t=>t.visible=!1)}return{advance:ce,warp:ue,tick:ve,reset:pe,inspect:()=>({sources:W.size,streaks:P.instanceCount,echo:N.filter(t=>t.visible).length})}};
;
"use strict";window.RidgeAftermath=({T:a,scene:D,camera:k})=>{const n=new a.InstancedBufferGeometry,w=[],M=[];for(let l=0;l<6;l++)for(let i=0;i<=24;i++){const d=w.length/3;w.push(i/24,-1,l,i/24,1,l),i&&M.push(d-2,d-1,d,d,d-1,d+1)}n.setAttribute("position",new a.Float32BufferAttribute(w,3)),n.setIndex(M);function b(l){const i=new a.InstancedBufferAttribute(new Float32Array(96),4);return i.setUsage(a.DynamicDrawUsage),n.setAttribute(l,i),i}const z=b("centre67"),A=b("state67"),W=b("pulse67"),q=new a.ShaderMaterial({transparent:!0,blending:a.AdditiveBlending,depthWrite:!1,side:a.DoubleSide,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      attribute vec4 centre67,state67,pulse67;
      varying vec4 field67;
      varying vec3 tint67;
      // u follows one physical filament, j is one of three paired
      // windings. Opposite windings have opposite handedness.
      vec3 filament(float u,float j,float side){
        float radius=centre67.w;
        float k=state67.x,t=state67.y,seed=state67.z,h=state67.w;
        float left=pulse67.x,span=pulse67.y;
        float a=0.,r=radius,y=0.;
        if(k<.5){
          // A cracked arc across each shoulder and two returns around
          // the lower body. The front gap keeps the core unobscured.
          float life=clamp(left/span,0.,1.);
          float speed=cos(3.51*t+seed);
          float gate=1.-.39*(1.-life);
          float teeth=sin(67.*u+j*3.1+seed+floor(t*14.)*2.17);
          a=side*(1.62+(u-.5)*2.53*gate+.23*speed);
          y=h*(.803-.21*j+.024*cos(7.*u+j*4.1+t*3.8));
          y+=radius*(.075*teeth+.249*side*(u-.5));
          r*=1.04+.224*sin(j+u*2.86)+.073*teeth+.11*speed;
        }else if(k<1.5){
          // The violet iris closes from the temples. Two shorter arcs
          // lift away as visibility returns. The eye itself stays clear.
          float opening=1.-smoothstep(.01,.432,left);
          float q=.55+smoothstep(0.,.12,t)*.45;
          a=side*(.82+u*(1.88-.37*j)+j*.076+.12*cos(seed+t*3.));
          y=h+radius*((u-.6)*.181+(j-1.)*(.093+.41*opening));
          r*=q*(.973-.107*j+.032*sin(6.*t+j)+opening*.37);
        }else{
          // Use identical winding lengths and height on every disguised
          // actor. Neither rig, weapon nor stance is exposed by the veil.
          float f=clamp(t/span,0.,1.);
          float s=k>2.5?f:1.-f;
          a=side*(j*2.0943951+u*1.174+4.45*s);
          y=h*(.04+.93*f)+radius*(u-.5)*1.06;
          r*=.86+.24*j+.44*s;
        }
        return centre67.xyz+vec3(sin(a+pulse67.z)*r,y,cos(a+pulse67.z)*r);
      }
      void main(){
        float u=position.x,j=floor(position.z*.5);
        float side=mod(position.z,2.)*2.-1.;
        vec3 p=filament(u,j,side);
        vec4 view=modelViewMatrix*vec4(p,1.);
        vec3 edge=mat3(modelViewMatrix)*(filament(u+.009,j,side)-p);
        vec2 tang=edge.xy*max(.03,-view.z)+view.xy*edge.z;
        vec2 lateral=vec2(-tang.y,tang.x)*inversesqrt(max(.0000001,dot(tang,tang)));
        float k=state67.x,t=state67.y;
        float span=pulse67.y,remain=pulse67.x;
        float heat=1.-smoothstep(0.,.239,t);
        float gain=.82-.156*j+.29*heat;
        float width=centre67.w*(.034+.036*heat);
        if(k<.5){
          tint67=vec3(.11,.77,1.48);
          gain*=.76+.18*sin(t*13.+u*8.+state67.z);
        }else if(k<1.5){
          tint67=vec3(.617,.33,1.48);
          width*=.93;
        }else{
          width*=1.41;
          tint67=mix(vec3(.453,.232,1.16),vec3(.16,1.16,1.24),j*.48);
          gain*=sin(3.14159*clamp(t/span,0.,1.));
        }
        width=max(width,.0025*abs(view.z)/projectionMatrix[1][1]);
        float tail=smoothstep(0.,.16,u)*(1.-smoothstep(.811,1.,u));
        view.xy+=position.y*lateral*width*(.4+.6*tail);
        field67=vec4(u,position.y,gain*tail*pulse67.w*smoothstep(0.,.156,remain),
          7.1*u+3.9*j+state67.z-8.36*t);
        gl_Position=projectionMatrix*view;
      }
    `,fragmentShader:`
      varying vec4 field67;
      varying vec3 tint67;
      void main(){
        float d=field67.y*field67.y;
        float bead=pow(max(0.,cos(field67.w)),13.);
        float soft=1.-smoothstep(.0,1.,d);
        float sharp=1.-smoothstep(.012,.152,d);
        gl_FragColor=vec4(tint67+vec3(.47,.521,.434)*sharp*(.714+bead),
          field67.z*(.33*soft+.57*sharp+.27*bead*soft));
        #include <colorspace_fragment>
      }
    `}),r=new a.Mesh(n,q);r.name="Afterimage / control",r.renderOrder=5,n.instanceCount=0,r.frustumCulled=r.visible=!1,D.add(r);let u=new WeakMap;const o=new a.Vector3,m=new a.Vector3,U=new a.Vector3;function F(){u=new WeakMap,n.instanceCount=0,r.visible=!1}function I(l,i,d,C){let f=0;if(n.instanceCount=0,r.visible=!1,!(!d||!C)){k.getWorldDirection(U);for(const e of l){const h=e.root;if(!h?.visible||!e.hp||e.hp<=0||e.cloaked||e.kind==="boss"||e.cohort||e.remote&&performance.now()-e.last>2500){u.delete(e);continue}const x=h.position,g=e.veil>0;let s=g?2:e.stun>0?0:e.blind>0?1:-1,t=u.get(e);if(t&&(i-t.at>.24||t.root!==h||i<t.at)&&(t=null),(!g&&t?.kind===2||!g&&s===-1&&t?.kind===3&&i-t.start<.419)&&(s=3),s===-1){t&&u.delete(e);continue}const v=s===0?e.stun:s===1?e.blind:0;(!t||t.kind!==s||v>t.timer+.1)&&(t={root:h,kind:s,duration:s===2?.497:s===3?.419:v,start:i,seed:g||s===3?0:(e.index??e.slot??0)*.754%6.28},u.set(e,t)),t.timer=v,t.at=i;const S=i-t.start,V=s>1?t.duration-S:v;if(V<=0||f>=24)continue;const c=s>1;let p=c?1.67:Math.min(5.8,Math.max(.33,e.eye||1.6));if(o.copy(x),!c&&e.crown){const j=e.crown.matrixWorld.elements;o.x=j[12],o.z=j[14]}else!c&&e.dummy&&e.meshes?.[1]&&(e.meshes[1].getWorldPosition(o),p=Math.max(.33,o.y-x.y),o.y=x.y);const P=e.boss||e.leader||e.elite||e.rider,B=c?.416:s===1?Math.min(1.07,.157*p+.083):P?Math.min(1.51,.329*p+.21):.239*p+.109;m.copy(o).sub(k.position),m.y+=p*.7;const y=m.length();if(y>54||m.dot(U)<-B||y<.71)continue;const X=a.MathUtils.smoothstep(y,.71,1.63)*(1-a.MathUtils.smoothstep(y,34,54)),Y=e.facing&&!c?Math.atan2(e.facing.x,e.facing.z):c?0:h.rotation.y;z.setXYZW(f,o.x,o.y,o.z,B),A.setXYZW(f,s,S,t.seed,p),W.setXYZW(f,V,Math.max(.01,t.duration),Y,X*C),f++}f&&(n.instanceCount=f,r.visible=!0,z.needsUpdate=A.needsUpdate=W.needsUpdate=!0)}}return{show:I,clear:F}};
;
window.NexusBots=({T:j,solids:V,rails:G,player:M,humans:H,emit:N,onDeath:J,missSurface:L,pulseMeshes:Q=()=>V})=>{const z=j.Vector3,g=new Map,S=new j.Raycaster,R=new z(0,1.38,0),v={shots:0,casts:0,respawns:0,pulses:0,assists:0,warps:0,cloaks:0},D=NexusPulse(j),C=new Map,A=(t,e)=>RangeRoster.get(t).skills.find(o=>o.type===e);let I,P=[],y=0,q=-1,U=0;function X(){const t=Math.floor(NexusOffices.limit*2),e=t*2+14,o=new Map,l=(i,p,d)=>d*3e4+(p+30)*e+i+t+6;for(const i of[0,1]){const p=[...V.filter(u=>!u.userData.step).map(u=>u.userData.bounds),...G].filter(u=>u.max.y>4*i+.18&&u.min.y<4*i+1.81),d=new Set;for(const u of p)for(let f=Math.ceil((u.min.x-.34)*2);f<=(u.max.x+.34)*2;f++)for(let h=Math.ceil((u.min.z-.34)*2);h<=(u.max.z+.34)*2;h++)d.add(l(f,h,i));for(let u=-28;u<=28;u++)for(let f=-t;f<=t;f++){const h=Math.abs(f/2),m=Math.abs(u/2),a=l(f,u,i);if(d.has(a)||h<9&&i&&!(m>=3.5&&m<=7.5)||!i&&h>=1&&h<=9&&m>9.15&&m<12.8||h>26.49&&h<35&&m<1.7)continue;const c={p:new z(f/2,i*4,u/2),next:[]};o.set(a,c);for(const w of[a-1,a-e]){const O=o.get(w);O&&(O.next.push(c),c.next.push(O))}}}const s=[];function n(i,p,d,u){let f=o.get(l(2*i*d,p*2,0)),h=o.get(l(2*i*u,p*2,1));if(!(!f||!h)){for(let m=1;m<=25;m++){const a=new z(i*(u-8+.32*(m-.5)),m*.16,p),c={p:a,next:[f]};f.next.push(c),s.push(c),f=c}f.next.push(h),h.next.push(f)}}for(const i of[-1,1])n(i,11,.5,9.5),n(i,-11,.5,9.5),n(i,0,26,35.5);const r=[...o.values(),...s];function k(i){let p,d=1/0;for(const u of r){const f=u.p.distanceToSquared(i);if(f<d&&(p=u,d=f,f<.06))break}return p}return(i,p)=>{const d=k(i),u=k(p),f=[d],h=new Map([[d,null]]);for(let a=0;a<f.length&&!h.has(u);a++)for(const c of f[a].next)h.has(c)||(h.set(c,f[a]),f.push(c));const m=[];if(h.has(u))for(let a=u;a!==d;a=h.get(a))m.push(a.p);return m}}function E(t,e=!1){const o=P.find(i=>i.slot===t.slot)?.lane??0,l=e?Y().filter(i=>i.team!==t.team&&i.hp>0).map(i=>i.pos):[],s=NexusOffices.spawn(t.team,o,l),n=Math.sign(s.x),r=o===1?5.5:-5.5,k=[[n*11.5,4,r],[-n*11.5,4,r],[-n*20.5,4,r],[-n*23.5,4,Math.sign(r)*11],[-n*11.5,4,-r],[n*11.5,4,-r],[n*10,4,-11],[n*1,0,-11],[-n*10,0,1.5],[n*1,0,11],[n*10,4,11]].map(i=>new z(...i));t.life=(t.life||Date.now())+1,RidgeRound.wounded(t),Object.assign(t,{pos:new z(s.x,s.y,s.z),yaw:s.yaw,eye:1.65,hp:200,chilled:0,veil:0,tunnel:0,blind:0,stun:0,dead:0,aim:0,ammo:30,reload:0,cool:.6+t.slot%3*.31,castCd:2.2+t.slot%3*.65,cast:"",wind:0,gadget:null,stickyCd:0,aimSlot:null,pending:null,boost:0,lock:0,ultimate:0,reassess:0,hiddenCharge:!1,cloak:0,at:null,phase:0,recover:0,dash:0,moveCd:5,route:[],routeAt:0,patrol:k,cursor:0,mode:"patrol",think:0,target:null,memory:null,acquired:0,pitch:0,run:0,stride:0,serial:0,kick:0})}function _(t){P=t;for(const e of g.keys())t.some(o=>o.bot&&o.slot===e)||(g.delete(e),C.delete(e));for(const e of t)if(e.bot&&!g.has(e.slot)){I??=X();const o={slot:e.slot,team:e.team,noSkills:e.noSkills===!0,hero:e.hero==="影"?"shadow":"arc"};g.set(e.slot,o),E(o)}}function Y(){const t=[...g.values()];M.hp>0&&t.push({slot:1,hp:M.hp,team:P.find(e=>e.slot===1)?.team,pos:M.pos,yaw:M.yaw,blind:M.blind,tunnel:M.tunnel,eye:M.eye,veil:M.veil,ultimate:M.ultimate,cloak:M.cloak,stun:M.stun});for(const e of H())!g.has(e.slot)&&e.hp>0&&t.push({slot:e.slot,hp:e.hp,team:e.packet.team,pos:e.root.position,yaw:e.yaw,blind:e.blind,tunnel:e.tunnel,eye:e.eye,veil:e.veil,ultimate:e.ultimate,cloak:e.cloak,stun:e.stun});return t}function T(t,e){const o=e.clone().sub(t);return S.far=o.length()-.08,S.near=.035,S.set(t,o.normalize()),!S.intersectObjects(V,!1).length}function $(t,e,o){RidgeRound.wounded(t),t.hp=Math.max(0,t.hp-e),t.veil=t.hp?t.ultimate:0,t.hp||(t.dead=2.4,t.gadget=null,t.cast="",t.wind=t.ultimate=t.cloak=t.phase=t.recover=0,t.hiddenCharge=!1,t.at=null,J?.(t,o))}function B(t){if(!g.size)return;const e=g.get(t.to);if(e){if(!e.hp||e.cloak>0)return;t.type==="hurt"&&e.team!==t.team&&(t.victimLife==null||t.victimLife===e.life)&&(e.chilled=Math.max(e.chilled,RidgeRound.chill(t.element)),$(e,t.amount,t.slot)),t.type==="assist"&&e.team===t.team&&!e.ultimate&&e.veil>0&&e.slot!==t.slot&&(e.veil=0,x(e,"assisted",{to:t.slot})),t.type==="assisted"&&e.team===t.team&&e.pending?.slot===t.slot&&!e.pending.confirmed&&(e.tunnel=6,e.pending.confirmed=!0,v.assists++,e.target===t.slot&&W(e));return}if(!["veil","blast"].includes(t.type))return;const o=new z(...t.at),l=t.type==="veil"&&A("shadow","mirage");for(const s of g.values())if(s.hp&&!s.cloak){if(l){!s.ultimate&&s.pos.distanceToSquared(o)<=l.radius**2&&(s.veil=l.duration);continue}const n=s.pos.clone().add(R),r=o.clone().sub(n);if(t.skill.type==="concussion"){t.team!==s.team&&D.affects(o,s.pos,s.stun?.4:s.eye,t.skill,V)&&(s.stun=t.skill.stun);continue}if(!T(n,o))continue;t.skill.type==="blackout"?r.normalize().dot(new z(-Math.sin(s.yaw),0,-Math.cos(s.yaw)))>.59&&(s.blind=2,s.tunnel=0):s.team!==t.team&&r.length()<=t.skill.radius&&t.skill.stun&&(s.stun=t.skill.stun)}}function x(t,e,o={}){B({slot:t.slot,team:t.team,type:e,...o}),N(t,e,o)}function b(t,e,o){const l=A("shadow","warp");for(const s of t.route){if(Math.abs(s.y-t.pos.y)>.1)continue;const n=s.distanceTo(t.pos);if(!(n>l.range||n<6||s.distanceTo(o.pos)<4)&&T(e,s.clone().setY(s.y+.085)))return s.clone()}return null}function tt(t,e,o){if(!t.at||!t.stun&&(t.phase=Math.max(0,t.phase-e))>1e-8)return;const l=t.at;if(t.at=null,t.phase=0,t.cast="",t.stun||!T(t.pos.clone().add(R),l.clone().setY(l.y+.085))||o.some(r=>r!==t&&r.hp>0&&r.pos.distanceTo(l)<.66)){t.moveCd=2;return}const n=A("shadow","warp");t.pos.copy(l),t.recover=n.recovery,t.moveCd=n.cooldown,q=-1,t.route=[],t.routeAt=0,t.target=null,t.acquired=y,t.think=0,v.warps++}function et(t){const e=g.get(t);e?.hero!=="shadow"||e.noSkills||e.hp<=0||(e.moveCd=0,e.ultimate>0&&(e.hiddenCharge=!0))}function F(t,e,o,l){if(t.noSkills||t.hero!=="shadow"||e.ally||!t.ultimate&&t.lock>0)return;const s=l.find(p=>p.slot===e.slot);if(!s||!s.hp||o.distanceToSquared(e.point)>.75*.75)return;const n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,k=s.yaw||0,i=-(Math.sin(k)*n+Math.cos(k)*r)/Math.max(.01,Math.hypot(n,r));!t.ultimate&&!s.blind&&i>=Math.cos((s.tunnel?25:50)*Math.PI/180)||T(t.pos.clone().add(R),o)&&(t.lock=t.boost=RangeRoster.get("shadow").passive.duration)}function ot(t,e,o,l){const s=e.point.clone();let n;if(o)F(t,e,s,l);else{const r=t.pos.clone().add(R),k=s.clone().sub(r).cross(R).normalize(),i=(.532+Math.random()*.164)*(Math.random()>.5?1:-1);if(s.addScaledVector(k,i),s.y+=.32*(Math.random()-.5),F(t,e,s,l),L){const p=s.clone().sub(r).normalize();S.set(r,p),S.near=.035,S.far=130;const d=S.intersectObjects(V,!1)[0];d?(n=L(d,p),n?.p&&!n.clear?s.fromArray(n.p):s.copy(d.point)):s.copy(r).addScaledVector(p,130)}}x(t,"shot",{end:s.toArray(),struck:o?e.slot:0,response:o&&!e.ally?1:0,missed:!o,surface:n,dry:t.ammo===1}),v.shots++,t.kick=.027,o&&(e.ally?(t.pending={slot:e.slot,until:y+.55,confirmed:!1},x(t,"assist",{to:e.slot})):x(t,"hurt",{to:e.slot,target:"you",amount:28})),t.cool=--t.ammo%4?.152:.86,t.ammo||(t.reload=1.85)}function K(t,e,o){if(o.cloak>0||!o.hp||o.slot===t.slot||t.blind||t.stun||o.team===t.team&&(!o.veil||o.ultimate>0)||t.pending?.slot===o.slot&&t.pending.confirmed)return null;const l=o.pos,s=l.x-e.x,n=l.z-e.z,r=Math.hypot(s,n);if(r<.001||r>(t.tunnel?10:24)||(-Math.sin(t.yaw)*s-Math.cos(t.yaw)*n)/r<Math.cos((t.tunnel?26:52)*Math.PI/180))return null;const i=o.stun?.4:o.eye??1.65;for(const p of[.75,.975]){const d=l.clone();d.y+=i*p;const u=Math.atan2(d.y-e.y,r);if(!(Math.abs(u-t.pitch)>(t.tunnel?.32:.65)||!T(e,d)))return{slot:o.slot,ally:o.team===t.team,masked:o.veil>0,pos:l.clone(),point:d,pitch:u,distance:e.distanceTo(d)}}return null}function W(t){t.target=null,t.memory=null,t.route=[],t.routeAt=0,t.think=0}function st(t,e,o){if(t.pending&&y>=t.pending.until&&(t.pending=null),t.memory&&t.memory.ally){const s=o.find(n=>n.slot===t.memory.slot);(!s?.veil||!s.hp||s.ultimate>0||s.cloak>0)&&W(t)}let l=null;if(t.target!==null){const s=o.find(n=>n.slot===t.target);s&&(l=K(t,e,s))}if(!t.think){t.think=.115+.012*(t.slot%4);for(const s of o){if(s.slot===t.target)continue;const n=K(t,e,s);n&&(!l||n.distance<l.distance*.75)&&(l=n)}}return l?(t.target!==l.slot&&(t.acquired=y,t.routeAt=0),t.target=l.slot,t.memory={slot:l.slot,ally:l.ally,pos:l.pos.clone(),expires:y+2.4}):(t.target!==null&&(t.routeAt=0),t.target=null,t.memory&&y>=t.memory.expires&&(t.memory=null)),l}function nt(t,e){const o=e?"contact":t.memory?"search":"patrol";if(o!==t.mode&&(t.route=[],t.routeAt=0,t.mode=o),o==="patrol"){if(!t.route.length&&y>=t.routeAt){const l=t.patrol[t.cursor];t.cursor=(t.cursor+1)%t.patrol.length,t.route=I(t.pos,l),t.routeAt=y+.36}}else e&&e.distance<=10&&!(t.pos.y>.01&&t.pos.y<3.99)?(t.route=[],t.routeAt=0):y>=t.routeAt&&(t.route=I(t.pos,t.memory.pos),t.routeAt=y+(e?.82:3));return t.route.at(-1)}function at(t,e,o){if(RidgeRound.breathe(t,e),!t.hp){(t.dead-=e)<=0&&(E(t,!0),v.respawns++);return}const l=t.blind>0;for(const a of["reassess","chilled","ultimate","cloak","recover","lock","boost","stun","blind","veil","tunnel","moveCd","dash","cool","castCd","stickyCd","think","kick"])t[a]=t[a]>e+1e-8?t[a]-e:0;if(tt(t,e,o),t.ultimate||(t.hiddenCharge=!1),l&&!t.blind&&(t.tunnel=6),t.reload>0&&(t.reload=Math.max(0,t.reload-e),t.reload||(t.ammo=30)),t.stride=t.run=0,t.gadget){const a=t.gadget;if(a.age+=e,a.pos.lerpVectors(a.from,a.end,Math.min(1,a.age/a.flight)),a.age>=a.flight+a.skill.fuse){const c=a.skill;x(t,"blast",{skill:c,at:a.pos.toArray()});for(const w of o)if(w.team!==t.team&&w.hp&&!w.cloak){const O=w.pos.clone().add(R),Z=O.distanceTo(a.pos);Z<=c.radius&&T(a.pos,O)&&x(t,"hurt",{to:w.slot,target:"you",amount:Math.round(c.damage*(1-.4*Z/c.radius))})}t.gadget=null}}if((t.stun||t.blind)&&(t.aimSlot=null,t.aim=0,t.cast==="concussion"&&(t.cast=""),t.target=null,t.memory=null,t.route=[],t.routeAt=0,t.mode="patrol",t.think=0,t.stun)){t.wind=0,t.cast="";return}if(t.wind>0){if((t.wind-=e)<=1e-8){const a=A("shadow","mirage");t.wind=0,t.cast="",t.castCd=a.cooldown,t.veil=t.ultimate=a.duration,q=-1,x(t,"veil",{at:t.pos.toArray(),ticket:t.serial})}return}if(t.blind)return;const s=t.pos.clone().add(R),n=st(t,s,o);t.aimSlot!==null&&(t.aimSlot!==n?.slot||n.masked)&&(t.aim=0,t.aimSlot=null,t.cast="");const r=nt(t,n),k=n?.pos??r??t.memory?.pos;if(!k)return;const i=t.pos.x-k.x,p=t.pos.z-k.z,d=Math.hypot(i,p)<.035?0:Math.atan2(i,p)-t.yaw,u=Math.atan2(Math.sin(d),Math.cos(d));t.yaw+=j.MathUtils.clamp(u,-e*4.1,e*4.1),t.pitch+=j.MathUtils.clamp((n?.pitch??0)-t.pitch,-e*2.4,e*2.4);const f=n&&y-t.acquired>=.18&&Math.abs(u)<.21&&Math.abs(n.pitch-t.pitch)<.18,h=t.pos.y>.01&&t.pos.y<3.99;!t.noSkills&&t.hiddenCharge&&!t.cloak&&!t.reassess&&!t.cast&&!t.recover&&(t.reload||t.cool>.29&&(t.hp<=86||r))&&(t.hiddenCharge=!1,t.cloak=1.5,t.reassess=5,v.cloaks++,q=-1);const m=!t.noSkills&&!t.cloak&&(t.aimSlot!==null||y-t.acquired>.54&&t.cool>.19);if(m&&t.hero==="shadow"&&f&&!h&&!t.cast&&!t.reload&&!t.recover&&!t.moveCd&&n.distance>11&&r){const a=b(t,s,n);a&&(t.at=a,t.phase=A("shadow","warp").windup,t.cast="warp",v.casts++,q=-1,x(t,"warn",{ability:"warp",at:a.toArray()}))}if(m&&f&&!n.masked&&!t.phase&&!t.recover&&!t.reload&&!t.gadget&&!t.dash&&!C.has(t.slot)){if(!t.castCd){if(t.hero==="shadow"){t.wind=A("shadow","mirage").windup,t.cast="mirage",t.serial++,x(t,"warn",{ability:"mirage"}),v.casts++;return}if(t.aimSlot===null){t.cast="concussion",t.aimSlot=n.slot,t.aim=.42;return}if(t.aim=Math.max(0,t.aim-e),t.aim>0)return;const a=A("arc","concussion"),c=t.pos.clone();c.y+=t.eye;const w=n.point.clone().sub(c);w.y+=.5*9.8*(w.length()/a.speed)**2,C.set(t.slot,{...D.create(c,w,a),serial:++U}),t.cast="",t.aimSlot=null,t.castCd=a.cooldown,t.cool=a.fuse+.21,t.stickyCd=a.fuse+3,t.kick=.04,v.casts++,v.pulses++;return}if(t.hero==="arc"&&!t.stickyCd){const a=A("arc","sticky");t.gadget={serial:++U,from:s.clone(),pos:s.clone(),end:n.point,age:0,flight:Math.max(.08,n.distance/a.speed),skill:a},t.stickyCd=a.cooldown,t.cool=.72,v.casts++;return}}if(t.aimSlot===null){if(r&&(n||Math.abs(u)<1.18)){m&&f&&!n.masked&&!C.has(t.slot)&&!t.moveCd&&t.hero==="arc"&&n.distance>8&&!h&&(t.moveCd=15,t.dash=.37,x(t,"dash"),v.casts++),t.run=n?0:.84,t.stride=1;const a=(t.dash?15:n?2.85:4.52)*(t.boost?1.2:1),c=a*e*(t.chilled?.48:1),w=t.pos.distanceTo(r);w<=c?(t.pos.copy(r),t.route.pop()):t.pos.lerp(r,c/w)}if(f&&!t.cloak&&!t.phase&&!t.recover&&!t.cool&&!t.reload&&!t.dash&&t.pending?.slot!==n.slot){const a=(t.tunnel?.18:t.veil?.25:.42)*Math.min(1,15/n.distance);ot(t,n,Math.random()<a,o)}}}function lt(t){if(!g.size)return;y+=t;for(const[o,l]of C)D.advance(l,t,l.rest?[]:Q(o))&&(C.delete(o),x(g.get(o),"blast",{skill:l.skill,at:l.pos.toArray()}));const e=Y();for(const o of g.values())at(o,t,e);if(!(y-q<.052)){q=y;for(const o of g.values()){const{hero:l,hp:s,yaw:n,stride:r,run:k,dash:i,stun:p,blind:d,veil:u,ultimate:f,tunnel:h,kick:m,cast:a}=o,c=C.get(o.slot)||o.gadget;N(o,"state",{hero:l,hp:s,life:o.life,yaw:n,stride:r,run:k,dash:i,stun:p,blind:d,veil:u,ultimate:f,tunnel:h,kick:m,cast:a,cloak:o.cloak,at:o.at?.toArray(),windup:o.phase||o.wind,warpRecovery:o.recover,pos:o.pos.toArray(),pitch:o.pitch,grounded:!0,eye:o.stun?.4:1.65,slide:0,crouched:!1,prone:!1,zoom:0,ammo:o.ammo,emptyReload:!!o.reload,loading:o.reload?1-o.reload/1.85:0,orbs:c?[c.pos.toArray()]:[],orbTypes:c?[c.skill.type]:[],orbAges:c?[c.life??c.age]:[],orbMeta:c?[[c.serial,c.contacts||0,c===o.gadget&&c.age>=c.flight]]:[]})}}}return{teams:_,tick:lt,receive:B,stats:v,confirmKill:et,find:t=>g.get(t),pulse:t=>C.get(t),reset:()=>{C.clear(),g.forEach(t=>E(t))},pause:()=>g.forEach(t=>N(t,"leave",{}))}};
;
window.RidgeFractures=[window.D3Media83[83],window.D3Media83[84],window.D3Media83[85]];
;
