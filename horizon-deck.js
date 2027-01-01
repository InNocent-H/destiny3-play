"use strict";window.HorizonDeck78=function({T:b,root:j,block:q,floor:k,grain:$,pool:N,project:X,mirrorRes:Y,tools:Z,uniforms:J,random:K}){const{builder:_,mount:M}=Z,H=Math.PI,L=2*H,l7=(...t)=>new b.Vector3(...t),D=[[-8.32,3.2,3.56,1.46,1.21],[8.32,3.2,3.56,1.46,1.21],[-16.14,-9.77,1.76,4.1,1.84],[16.14,-9.77,1.76,4.1,1.84],[-14.95,14.1,1.66,3.75,1.33],[14.95,14.1,1.66,3.75,1.33],[-7.9,-21.65,3.77,1.52,1.33],[7.9,-21.65,3.77,1.52,1.33],[0,23.6,4.67,1.73,1.7]],Q=D.map(([t,m,n,f,r])=>{const a=q(t,r*.5,m,n,r,f);return a.name="装甲挡板",a.userData.deck78=!0,new b.Vector4(t,m,n*.5,f*.5)}),R=new b.MeshStandardMaterial({color:6447980,metalness:.55,roughness:.38,envMapIntensity:.59});R.name="Tidal observatory · alignment dial",R.onBeforeCompile=t=>{Object.assign(t.uniforms,J,{grain78:{value:$},facets78:{value:Q},reflect78:{value:N},project78:{value:X},mirrorRes78:Y}),t.vertexShader=`varying vec3 site78;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      site78=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`
      varying vec3 site78;
      uniform vec4 facets78[${D.length}];
      uniform sampler2D grain78,reflect78;
      uniform mat4 project78;
      uniform vec2 mirrorRes78;
      uniform vec3 heat78,white78,ice78,flux78;
      uniform vec4 evolve78;
      uniform float orbit78;
      float line78(float d,float width,float aa){
        return 1.-smoothstep(width-aa,width+aa,abs(d));
      }
      float box78(vec2 p,vec2 halfWidth){
        vec2 d=abs(p)-halfWidth;
        return length(max(d,vec2(0.)))+min(max(d.x,d.y),0.);
      }
      float grainHash78(vec2 p){return fract(sin(dot(p,vec2(14.47,71.91)))*44723.23);}
    `+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p78=site78.xz;
        vec4 oxide78=texture2D(grain78,p78*.084);
        vec4 score78=texture2D(grain78,p78*vec2(.57,.314));
        float r78=length(p78);
        float a78=atan(p78.y,p78.x+.000001);
        float aa78=max(.001,.517*max(length(dFdx(p78)),length(dFdy(p78))));
        float edge78=max(.001,.5*fwidth(r78));
        float fine78=1.-smoothstep(.014,.089,aa78);
        vec2 plate78=abs(fract(p78/2.64)-.5)*2.64;
        float groove78=min(plate78.x,plate78.y);
        float plateV78=grainHash78(floor(p78/2.64))-.5;
        vec2 drill78=vec2(min(plate78.x,plate78.y),max(plate78.x,plate78.y));
        float bolt78=length(drill78-vec2(.095,.174));
        float joint78=line78(groove78,.016,aa78);
        float collar78=line78(bolt78,.042,aa78);
        float thread78=line78(bolt78,.023,aa78);
        float grooveEdge78=line78(groove78-.021,.004,aa78);
        float grooveLight78=grooveEdge78+.82*line78(bolt78-.035,.004,aa78);
        float slat78=box78(vec2(drill78.x-.037,drill78.y-1.32),vec2(.032,.136));
        float vent78=line78(max(.0,slat78),.006,aa78);
        float bevel78=(.69*grooveLight78+.28*thread78)*fine78;
        float jointMix78=clamp(joint78+fine78*(collar78*.78+.77*vent78-.38*thread78),0.,1.);
        vec3 titanium78=mix(vec3(.048,.053,.081),vec3(.116,.125,.153),.53*oxide78.g+.48*oxide78.r);
        titanium78*=.84+.23*score78.a+.18*plateV78;
        vec2 radial78=abs(fract((a78/6.2831853)*vec2(36.,144.)+.5)-.5)*r78*vec2(.174533,.043633);
        float ticks78=line78(radial78.y,.012,aa78)*line78(r78-7.34,.101,edge78);
        ticks78+=line78(radial78.x,.023,aa78)*line78(r78-7.26,.18,edge78);
        float band78=min(min(abs(r78-1.25),abs(r78-4.76)),min(abs(r78-7.52),abs(r78-24.3)));
        float ring78=line78(band78,.033,edge78)+.8*line78(band78-.094,.009,edge78);
        float link78=line78(min(abs(p78.x),abs(p78.y)),.018,aa78)*(1.-smoothstep(7.6,7.72,r78));
        float boundary78=line78(r78-30.68,.024,edge78)+line78(r78-31.14,.054,edge78);
        float scale78=line78(radial78.x,.052,aa78)*line78(r78-30.87,.164,edge78);
        float outer78=line78(r78-17.83,.169,edge78);
        float grid78=outer78*(.2+.8*line78(radial78.y,.054,aa78));
        float distance78=100.;
        for(int j=0;j<${D.length};j++){
          vec4 b=facets78[j];
          distance78=min(distance78,box78(p78-b.xy,b.zw));
        }
        float surround78=line78(distance78-.33,.13,aa78);
        float grill78=.5+.5*cos(distance78*6.+(p78.x+p78.y)*67.);
        float channel78=surround78*(.67+.33*grill78*fine78);
        float brass78=clamp(ring78+ticks78+link78+boundary78+scale78+line78(distance78-.573,.036,aa78),0.,1.);
        vec3 colour78=mix(titanium78,vec3(.568,.292,.119)*(.79+.39*oxide78.r),brass78);
        float edgeWear78=clamp(max(0.,score78.b-.51)*2.13+max(0.,oxide78.a-.677),0.,1.);
        colour78+=vec3(.186,.151,.127)*bevel78;
        colour78*=1.-.76*jointMix78-.127*edgeWear78;
        colour78*=1.-.74*max(grid78,channel78);
        diffuseColor.rgb=colour78;
        float contact78=1.-.69*exp(-5.4*max(.0,distance78))-.26*exp(-.77*max(.0,distance78));
        float ao78=contact78*(1.-.6*smoothstep(31.68,32.64,r78));
        float slit78=line78(distance78-.79,.031,aa78);
        float stable78=.4+.6*line78(radial78.y,.12,aa78);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=.493+.26*brass78-.277*jointMix78;
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.342+.155*oxide78.b+.071*(score78.a-.5)+.18*jointMix78-.08*brass78+.057*plateV78,.172,.67);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec2 micro78=(oxide78.rb-.5)*.036+(score78.ag-.5)*.011;
        normal=normalize(normal+mat3(viewMatrix)*vec3(micro78.x,0.,micro78.y));
      `).replace("#include <opaque_fragment>",`
        vec4 proj78=project78*vec4(site78,1.);
        vec2 uv78=proj78.xy/max(.001,proj78.w)*.5+.5;
        vec2 span78=max(abs(dFdx(uv78)),abs(dFdy(uv78)))*mirrorRes78;
        float width78=log2(max(1.,max(span78.x,span78.y)));
        float lod78=max(width78,1.88+3.76*roughnessFactor+log2(mirrorRes78.x/960.));
        float inside78=smoothstep(0.,.047,min(min(uv78.x,uv78.y),min(1.-uv78.x,1.-uv78.y)));
        float up78=clamp(dot(normal,normalize(vViewPosition)),.0,1.);
        float fr78=pow(1.-up78,3.9);
        uv78+=micro78*vec2(.162,.49);
        vec3 mirror78=textureLod(reflect78,uv78,lod78).rgb;
        float coat78=(.072+.283*fr78)*(1.-.78*jointMix78)*inside78;
        mirror78/=1.+.11*max(max(mirror78.r,mirror78.b),mirror78.g);
        outgoingLight=mix(outgoingLight,mirror78,coat78)*ao78;
        float run78=.5+.5*cos(a78*4.-orbit78*.74);
        float guide78=line78(r78-30.43,.035,edge78)*stable78;
        outgoingLight+=white78*(slit78*1.326+.041*exp(-abs(distance78-.79)*6.3));
        outgoingLight+=flux78*guide78*(.39+1.01*pow(run78,6.)+.49*evolve78.w);
        #include <opaque_fragment>
      `)},k.material=R,k.geometry.dispose(),k.geometry=new b.CircleGeometry(32.91,192),k.name="星轨刻度盘",k.receiveShadow=!0;const z=[14275783,.21,.353],U=[15329502,.14,.316],T=[12434872,.34,.39],p=[14789470,.87,.265],S=[16172669,.71,.214],g=[9794391,.79,.34],F=[1712175,.56,.44],h=[4608360,.75,.29],v=[3160137,.71,.331],B=[856866,.36,.41],W=[8777215,.23,.164,2.49],E=[16767649,.17,.19,3.68],e7=[8841724,.24,.187,.83],C=[7766937,.84,.29];function i(t,m,n,f,r){t.part(new b.BoxGeometry(...f),m,n,r)}function y(t,m,n,f,r,a=.024,d){const e=new b.Shape;for(let c=0;c<f.length;c++){const[l,s]=f[c];c?e.lineTo(l,s):e.moveTo(l,s)}e.closePath();const o=new b.ExtrudeGeometry(e,{depth:r,steps:1,bevelEnabled:a>0,bevelSegments:2,bevelThickness:a,bevelSize:a}).translate(0,0,-r*.5);t.part(o,m,n,d)}const V=new b.Object3D;function I(t,m,n,f=!1,r=j){const a=M(r,t.bake(m),n.length);for(const[d,[e,o,c,l=0,s=1,u=s,x=s]]of n.entries())V.position.set(e,o,c),V.rotation.set(0,l,0),V.scale.set(s,u,x),V.updateMatrix(),a.setMatrixAt(d,V.matrix);return a.computeBoundingSphere(),a.castShadow=f,a}function t7(){const t=_();y(t,v,[0,0,0],[[-1.7,0],[1.7,0],[1.77,.079],[1.77,.175],[1.689,.261],[-1.689,.261],[-1.77,.175],[-1.77,.079]],1.405,.015),y(t,F,[0,0,0],[[-1.697,.257],[1.697,.257],[1.697,.49],[1.216,1.133],[1.114,1.182],[-1.114,1.182],[-1.216,1.133],[-1.697,.49]],1.341,.018);const f=[[-.382,.282],[.404,.282],[.404,.463],[-.052,1.096],[-.172,1.152],[-.356,1.152],[-.429,1.076],[-.429,.366]];for(const r of[-1,1]){y(t,z,[1.264*r,0,0],f.map(([a,d])=>[r*a,d]),1.369,.018);for(const a of[-1,1]){const d=[[-.716,.282],[.716,.282],[.758,.331],[.758,1.072],[.696,1.139],[-.696,1.139],[-.758,1.072],[-.758,.331]];if(r===1){y(t,h,[0,0,a*.671],d,.046,.023),y(t,B,[0,.038,a*.703],d.map(([e,o])=>[e*.9,o*.925]),.039,.01);for(let e=0;e<7;e++){const o=.383+e*.097;i(t,v,[0,o,a*.73],[1.284,.059,.067],[-a*.32,0,0]),i(t,C,[0,o+.026,a*.748],[1.238,.009,.041])}}i(t,g,[r*.798,.71,a*.704],[.093,.828,.087]),i(t,p,[r*.82,.726,a*.744],[.023,.76,.044]);for(const e of[.409,.641,.958])t.rod(F,[r*.788,e,a*.75],[r*.788,e,a*.774],.035,.033,6);i(t,h,[r*1.143,.684,a*.706],[.497,.128,.057],[0,0,r*-.163]),i(t,B,[r*1.143,.684,a*.738],[.449,.091,.023],[0,0,r*-.163]),i(t,W,[r*1.143,.684,a*.751],[.398,.042,.021],[0,0,r*-.163]),i(t,E,[r*1.167,.13,a*.72],[.609,.045,.027]),i(t,p,[r*1.618,.289,a*.715],[.137,.029,.026])}i(t,h,[r*1.201,1.086,0],[.077,.104,1.394],[0,0,-r*.81]);for(const a of[-.414,.414])i(t,p,[r*1.48,.752,a],[.029,.804,.028],[0,0,r*.627])}i(t,h,[0,1.168,0],[1.539,.053,1.332]),i(t,g,[0,1.199,0],[1.526,.008,.153]),I(t,"复合装甲 · 双重进气格栅",D.map(([r,a,d,e,o])=>[r,0,a,d<e?H/2:0,Math.max(d,e)/3.56,o/1.21,Math.min(d,e)/1.53]),!0)}t7();function a7(){const t=_();i(t,B,[0,-.57,0],[3.19,1.53,1.036]),i(t,h,[0,.105,0],[3.21,.32,.84]),i(t,v,[0,.354,0],[3.18,.231,.538]),i(t,g,[0,.512,0],[3.2,.083,.632]),i(t,z,[0,.583,.011],[3.183,.096,.703]),i(t,p,[0,.631,-.181],[3.187,.013,.058]);for(const n of[-1,1])i(t,h,[n*.974,.316,-.34],[.227,.387,.244],[0,0,-n*.42]),i(t,C,[n*1.411,.227,-.401],[.046,.47,.091],[0,0,n*.24]),i(t,v,[n*.859,-.279,-.609],[.247,1.283,.253],[-.24,0,0]),i(t,g,[n*.859,.062,-.691],[.199,.101,.196]);y(t,F,[0,0,-.493],[[-.498,0],[.498,0],[.279,.363],[-.279,.363]],.343,.013),i(t,E,[0,.204,-.681],[.412,.12,.042]),i(t,p,[0,.057,-.677],[.646,.015,.046]);const m=[];for(let n=0;n<64;n++){const f=L*n/64;m.push([32.72*Math.sin(f),0,32.72*Math.cos(f),f])}I(t,"Observatory · segmented bulwark",m)}a7();function o7(){const t=_();y(t,v,[0,0,0],[[-4.491,-1.28],[4.491,-1.28],[4.491,1.03],[3.272,3.58],[2.405,4.1],[-2.405,4.1],[-3.272,3.58],[-4.491,1.03]],5.37,.12),i(t,g,[0,.12,-.38],[9.409,.67,5.356]),i(t,F,[0,3.93,-.089],[6.84,.39,5.885]),i(t,z,[0,4.237,0],[7.241,.316,5.943]),i(t,p,[0,4.449,0],[7.168,.056,5.967]);for(const e of[-1,1]){y(t,T,[e*2.607,0,2.843],[[e*-.613,.38],[e*1.676,.38],[e*1.676,.981],[e*.433,3.619],[e*-.469,3.619],[e*-.613,3.33]],1.031,.084),i(t,h,[e*3.129,2.031,3.459],[.31,2.743,.16],[0,0,e*.4]);for(let o=0;o<6;o++){const c=2.11-o*.813;i(t,p,[e*3.916,2.2,c],[.093,2.959,.262],[0,0,e*.439])}for(let o=0;o<3;o++)t.rod(o===1?g:h,[e*(.58+o*.406),.27,2.688],[e*(.58+o*.406),3.844,2.688],.163,.207,12);i(t,W,[e*2.668,2.983,3.445],[.514,.123,.132]),i(t,E,[e*2.74,.731,3.427],[.891,.167,.187])}t.rod(g,[0,4.43,0],[0,5.409,0],2.687,2.391,32),t.rod(B,[0,4.833,0],[0,6.69,0],1.992,1.67,32);for(let e=0;e<12;e++){const o=e*L/12,c=[2.13*Math.cos(o),5.829,2.13*Math.sin(o)];i(t,e%2===0?C:v,c,[.34,2.386,.343],[0,-o,0]),i(t,p,[c[0],5.347,c[2]],[.401,.127,.401],[0,-o,0])}t.rod(v,[0,6.364,0],[0,6.673,0],2.94,2.76,32),t.rod(S,[0,6.677,0],[0,6.761,0],2.81,2.69,32);function n(e,o,c){const l=(4.179+.61*Math.sin(5.3*e))*(1-Math.pow(e,2.33))+.073,s=1.067+2.362*Math.sin(e*3.139)-2.579*e*e,u=6.71+e*13.87+.889*e*o*(1-e),x=(2.31+1.13*Math.sin(3.82*e))*(1-e*.791)+.04;return[s+o*l-1.02,u,c*x]}const f=36;function r(e,o,c,l,s,u,x){const O=[],P=[];for(let A=e;A<=o;A++){const r7=A/f;for(const[w,i7]of[[c,s],[l,u]])O.push(...n(r7,w,i7));if(A!==e){const w=(A-e)*2;P.push(w-2,w-1,w,w,w-1,w+1)}}const G=new b.BufferGeometry;G.setAttribute("position",new b.Float32BufferAttribute(O,3)),G.setIndex(P),G.computeVertexNormals(),t.part(G,x)}for(const e of[-1,1]){r(0,36,-.41,.136,e*.64,e,z),r(0,36,.136,.499,e,e*.516,U),r(0,36,-.43,-.396,e*.63,e*.65,S),r(0,36,.129,.146,e*1.003,e*1.011,p);for(let l=0;l<6;l++){const s=l/6;t.bead(p,[n(s,-.41,e*.654),n(s+.028,-.13,e*.862),n(s+.061,.143,e*1.02),n(s+.049,.318,e*.81),n(s+.027,.49,e*.562)],.031,13)}for(let l=0;l<11;l++){const s=l/12,u=(l+1)/12;t.rod(l%3===0?p:g,n(s,-.41,e*.6),n(u,-.945,e*.369),.054,.034),t.rod(v,n(s,-.945,e*.369),n(u,-.41,e*.6),.061,.047),t.rod(h,n(s,-.939,e*.379),n(s,-.41,e*.611),.092,.075),t.ball(S,n(s,-.94,e*.381),.109)}const o=(l,s)=>Array.from({length:13},(u,x)=>n(x/12,l,s));t.bead(v,o(-.956,e*.348),.15,39),t.bead(p,o(-.97,e*.391),.065,39),t.bead(g,o(-.419,e*.653),.079,39),t.bead(F,o(.499,e*.503),.061,39);const c=(l,s)=>Array.from({length:7},(u,x)=>n(.127+x*.039,l,s*e));t.bead(h,c(-.388,.694),.239,21),t.bead(W,c(-.423,.771),.069,21),t.bead(e7,c(-.512,.563),.045,21);for(const l of[.121,.373,.69])t.rod(p,n(l,-.931,e*.356),n(l,-.41,e*.68),.141,.102)}r(0,36,.497,.497,-.523,.523,z),r(0,36,-.409,-.409,-.64,.64,v);for(let e=0;e<9;e++)t.rod(p,n(e/9,-.953,-.35),n(e/9,-.953,.35),.061);const a=M(j,t.bake("收束阵列 · 白瓷弦塔"));a.position.set(28.77,0,-21.7),a.rotation.y=-.271;const d=a.clone();d.scale.x=-1,d.position.x=-28.77,d.rotation.y=.271,j.add(d);for(const e of[-1,1]){const o=a.clone();o.position.set(e*26.29,-.36,25.4),o.scale.set(.67*e,.67,.67),o.rotation.y=e*2.456,j.add(o)}}o7();function n7(){const t=_();t.ring(g,[0,0,0],13.78,.176,[0,0,0],144),t.ring(p,[0,0,0],13.096,.045,[0,0,0],144),t.ring(v,[0,0,0],14.269,.149,[0,0,0],144);for(let a=0;a<72;a++){const d=a*L/72,e=Math.cos(d),o=Math.sin(d),c=a%6===0;i(t,c?S:g,[13.921*e,13.921*o,0],[c?1.429:.572,c?.231:.089,.437],[0,0,d]),c&&i(t,E,[13.127*e,13.127*o,0],[.31,.14,.23],[0,0,d])}const m=t.bake("Armillary · brass meridian"),n=_();n.ball(g,[0,0,0],2.161,34),n.ring(S,[0,0,0],2.27,.106,[.926,0,.21],64),n.rod(p,[-1,-6,0],[1,6,0],.167,.069);const f=n.bake("Armillary · centre"),r=[];for(const[a,d,e,o,c]of[[38,-1.27,-56,1.21,.36],[-31,-4.89,-48,.85,-.56],[57,3.7,21,.91,-.27],[-62,-5.41,3,1.83,-.66],[5,-6.81,73,1.71,.3]]){const l=new b.Group;l.name="黄道仪",l.position.set(a,d,e),l.rotation.set(.64,Math.atan2(a,e)+.136,c,"YXZ"),l.scale.setScalar(o),j.add(l);const s=M(l,m),u=M(l,m),x=M(l,m);u.scale.setScalar(.76),x.scale.setScalar(.508),M(l,f),r.push({meridian:s,path:u,track:x,offset:K()*L})}return(a,d,e)=>{for(const{meridian:o,path:c,track:l,offset:s}of r)o.rotation.z=a*.049+s,c.rotation.set(.197+.12*Math.sin(s+a*.081),a*.069+s+d*.63,-s+.19),l.rotation.set(-.58+.47*Math.cos(a*.16+s),.3+a*.068,s-a*.074+.059*e)}}return n7()};
