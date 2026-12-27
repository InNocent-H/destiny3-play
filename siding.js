window.Ballast38=(()=>{const b=THREE,A=Math.PI;async function T(){const c=await RangeModels.imageAsset("AtelierBallast"),s=new b.Texture(c);return s.wrapS=s.wrapT=b.RepeatWrapping,s.anisotropy=8,s.needsUpdate=!0,s}function D(c){const s=c?.venues[2]?.paths;if(!s?.length){const r=new b.DataTexture(new Uint8Array(4),1,1);return r.needsUpdate=!0,r}const f=document.createElement("canvas"),d=32;f.width=48*d,f.height=80*d;const e=f.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,f.width,f.height),e.translate(24*d,40*d),e.scale(d,d),e.globalCompositeOperation="lighter",e.lineCap="round";let y=8321;const l=()=>((y=Math.imul(y,1664525)+1013904223|0)>>>0)/4294967296;function h(r,t,o){e.beginPath();for(let a=0;a<r.length;a++){const{x:i,z:n}=r[a];a?e.lineTo(i,n):e.moveTo(i,n)}e.lineWidth=t,e.strokeStyle=o,e.stroke()}const x=(r,t,o,a)=>{const i=e.createRadialGradient(r,t,.01,r,t,o);i.addColorStop(0,"rgba(0,0,237,"+a+")"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(r-o,t-o,2*o,2*o)};for(const r of s){const t=Math.ceil(r.length/.181),o=r.curve,a=[],i=[[],[]];for(let n=0;n<=t;n++){const u=n/t,g=o.getPointAt(u),v=o.getTangentAt(u);a.push(g);for(let p=0;p<=1;p++){const C=(p-.5)*1.576,z=g.x+C*v.z,w=g.z-C*v.x;i[p].push({x:z,z:w}),l()<.276&&x(z+.168*(l()-.5),w+.168*(l()-.5),.122+.29*l(),.514)}if(l()<.143){const p=(l()-.5)*.94;x(g.x+v.z*p,g.z-v.x*p,.097+l()*.304,.181+l()*.761)}}for(const[n,u]of[[2.31,28],[2.08,43],[1.943,55],[1.822,64],[1.567,43]])h(a,n,"rgb("+u+",0,0)");for(const n of i)for(const[u,g]of[[.36,41],[.227,71],[.132,81],[.087,58]])h(n,u,"rgb(0,0,"+g+")")}function m(r,t,o,a,i){e.save(),e.translate(r,t),e.rotate(o),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#00ff00",e.strokeStyle="#00ff00",e.font="900 1.42px Georgia",e.fillText(a,0,.04,i),e.setLineDash([.24,.09]),e.lineWidth=.047,e.strokeRect(-i*.5-.25,-.794,i+.5,1.588),e.restore()}m(-5.48,30.89,0,"01",1.62),m(5.32,24.72,0,"B",1.19),m(-6.4,24.34,-.447,"A",1.19),m(5.68,4.12,0,"02",1.87),m(-4.79,-28.7,0,"03",1.82);for(const r of[-1,1]){for(let t=0;t<2;t++)e.setLineDash(t?[.87,.44]:[]),h([{x:r*(4.78+t*.17),z:-8.64},{x:r*(4.78+t*.17),z:-32.64}],t?.066:.099,"#00de00");e.setLineDash([]);for(const t of[3.04,14.21,17.72,-3.58,-22.47])for(let o=0;o<11;o++){if(l()>.91)continue;const a=r*(13.31+.509*o);h([{x:a,z:t},{x:a+r*.343,z:t+.559}],.143,"#00b700")}for(let t=0;t<32;t++)x(r*(6.3+8*l()),61*l()-32,.4+l()*.711,.102+l()*.28)}const k=new b.CanvasTexture(f);return k.flipY=!1,k.anisotropy=8,k}function S(c,s,f){c.uniforms.rock38={value:s},c.uniforms.route38=f,c.fragmentShader=`uniform sampler2D rock38,route38;
`+c.fragmentShader.replace("#include <alphamap_fragment>",`
      #include <alphamap_fragment>
      vec3 grain38=texture2D(rock38,p*.1961).rgb;
      vec3 irregular38=texture2D(rock38,p*mat2(.0621,.0461,-.0461,.0621)).rgb;
      vec3 macro38=texture2D(rock38,p*.0347+vec2(.233,-.31)).rgb;
      float crag38=grain38.r-.53;
      float cast38=irregular38.r-.532;
      float crack38=grain38.b*smoothstep(.19,.73,irregular38.g)+.64*irregular38.b;
      float grime38=.52*grain38.g+.28*macro38.g+.2*irregular38.g;
      float erosion38=smoothstep(.281,.673,.26*grain38.r+.74*irregular38.g);
      float grease38=0.;
      float yard38=step(1.5,venue17);
      float rain38=step(.5,venue17)-yard38;
      float dull38=0.;
      float peel38=0.;
      if(venue17>1.5){
        vec3 lead38=texture2D(route38,p/vec2(48.,80.)+.5).rgb;
        float bed38=lead38.r*smoothstep(.12,.26,grime38);
        grease38=lead38.b*(.76+.239*irregular38.r);
        peel38=lead38.g*smoothstep(.252,.553,grime38+crag38*.77-crack38*.31);
        float oil=pow(max(.0,lead38.b*1.05),.69);
        vec3 rust38=vec3(.122,.061,.039);
        vec3 base38=mix(vec3(.052,.058,.082),rust38,grain38.g);
        float scrapes38=texture2D(rock38,p*vec2(.327,.033)).g;
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.053,.913,.817),
          base38*(.676+scrapes38*.644),.656*bed38);
        diffuseColor.rgb*=1.-.636*oil;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.638,.422,.171),.861*peel38);
        diffuseColor.rgb*=.88+.247*macro38.g;
        puddle17=mix(.57*puddle17,1.,grease38*.75);
        dull38+=.082*(1.-puddle17)-grease38*.14;
      }
      if(rain38>.5){
        vec2 sett=abs(fract(grid17+.5)-.5)*vec2(1.282,.543);
        float chipped=1.-smoothstep(.007,.031+edgeWidth17,min(sett.x,sett.y)-.009*grain38.g);
        float patina=fract(fleck17*54.62);
        diffuseColor.rgb*=mix(vec3(.89,.823,.847),vec3(1.21,1.014,.92),patina);
        diffuseColor.rgb*=1.-.244*chipped;
        joint17=max(joint17,chipped*.883);
        float r=length(plaza17),t=atan(plaza17.x,plaza17.y);
        float fret=abs(abs(r-7.64)-.253);
        float spokes=(1.-smoothstep(.012,.061+edgeWidth17,fret))*(1.-smoothstep(.001,.616,abs(sin(t*60.))));
        float chorus=(1.-smoothstep(.103,.148+edgeWidth17,abs(r-7.64)))*(1.-smoothstep(.015,.089+edgeWidth17,abs(sin(t*81.))));
        float lyre=clamp((spokes+chorus)*erosion38,0.,1.);
        brass17=max(lyre,brass17);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.191,.051),lyre);
        float elevation51=.58*grime38+.18*grit.b+.24*macro38.g;
        float basin51=elevation51+.036*joint17-.048*crag38-.047*(fleck17-.47);
        float pool=smoothstep(.427,.583,basin51);
        puddle17=mix(.165,.997,pool);
        float tide51=(1.-smoothstep(.009,.04,abs(basin51-.429)))*smoothstep(.23,.69,irregular38.g);
        diffuseColor.rgb*=1.26-.34*pool+.193*tide51;
        dull38=.123*(1.-pool)-.035*tide51;
      }
      float surface38=clamp(yard38+rain38,0.,1.);
      float variation38=mix(.226,1.,surface38);
      diffuseColor.rgb*=1.+variation38*(.394*crag38+.461*cast38+.313*(grime38-.5));
      diffuseColor.rgb*=1.-.549*clamp(crack38,0.,1.)*variation38;
      float bump38=variation38*((.001236+.00153*yard38)*crag38+.0031*cast38
        -.00523*crack38-.00714*joint17+.00287*peel38)*(1.-.79*puddle17);
      bump38+=.001857*brass17;
      dull38+=variation38*(.212*(grime38-.5)+.075*crag38+.17*crack38);
      `),FieldTailor.relief(c,"bump38")}return{load:T,track:D,apply:S}})();
