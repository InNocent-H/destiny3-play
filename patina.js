window.EncoreSurface=(()=>{const i=THREE;async function b(){const e=await RangeModels.imageAsset("AtelierWeather"),a=new i.Texture(e);return a.wrapS=a.wrapT=i.RepeatWrapping,a.anisotropy=4,a.needsUpdate=!0,a}async function w(){const e=await RangeModels.imageAsset("AtelierClouds"),a=new i.Texture(e);return a.wrapS=i.RepeatWrapping,a.flipY=!1,a.generateMipmaps=!1,a.minFilter=i.LinearFilter,a.needsUpdate=!0,a}function z(e,a){const s=window.A17Marquee;delete window.A17Marquee;const t=[null],r=new i.PMREMGenerator(e),o=new Float32Array(512*256*4),c=new i.DataTexture(o,512,256,i.RGBAFormat,i.FloatType);c.mapping=i.EquirectangularReflectionMapping;try{for(let l=a;l<=3;l++){const f=atob(s[l]);if(f.length!==o.length)throw Error("缺少场地环境光 "+l);const k=l===1?1.09:l===2?1.71:1.33;for(let m=0;m<256;m++){const R=((m+.5)/256-.5)*Math.PI,G=.49+.47*Math.sin(R),g=(l===2?.021:.025)+G*(l===1?.038:l===2?.083:.062);for(let p=0;p<512;p++){const n=4*(p+m*512),d=k*Math.pow(2,f.charCodeAt(n+3)-32)/255;let h=f.charCodeAt(n)*d,u=f.charCodeAt(n+1)*d,v=f.charCodeAt(n+2)*d;const x=(1+.596*i.MathUtils.smoothstep(Math.max(h,u,v),1.15,4.8))*Math.min(1,15/Math.max(.01,h,u,v));o[n]=h*x+g*(l===2?.73:.91),o[n+1]=u*x+g*(l===1?.83:.84),o[n+2]=v*x+g*(l===1?.92:1.28),o[n+3]=1}}c.needsUpdate=!0,t[l]=r.fromEquirectangular(c).texture,t[l].name="A17 · "+l}}finally{c.dispose(),r.dispose()}return t}const M=[["OiledWalnut","Rosewood","Noyer","EbonyInlay","WalnutStain","Moulding"],["Saddle","Reins","Manchette","Basil","ChestnutLeather"],["OldTicket","Newsprint","Letterpress","OldPoster"],["ArtTin","Charcoal","Oxide","Coachwork","PuddleIron","GrisVert","Enamel","Cinnabar","SteelFrame","Slag"],["VerreGlace","BottleGreen","BlindGlass","Cobalt"],["Leafy","Moss","Rosebud","Laurel","Fern","Burgundy","LaurelGold"],["ArtDeco","Gold","PatinaGold","Clockwork","Galanterie","Phosphor","Corniches","CastBrass"],["CeramicClad","PaintedIron","AntiqueIvory","Serpentine"],["Putty","StoneBorder","Mortar","RedBrick","SlateBlue","Rubble","Scagliola","Grisaille"],["Linen","Tassel","Indienne","Hessian","Greige","RedRibbon"],["Opaline"],["GrosDeTours"],["BleuRoyal"]],y=new Map;M.forEach((e,a)=>e.forEach(s=>y.set(s,11+a)));function A(e){return y.get(e.name)||0}function C(e,a,s){if(!e||e.count!==a||e.itemSize!==4)throw Error(s+" 缺少表面烘焙数据");if(e.normalized&&e.array instanceof Uint8Array&&!e.isInterleavedBufferAttribute)return e.array;const t=new Uint8Array(a*4);for(let r=0;r<a;r++){const o=r*4;t[o]=Math.round(255*e.getX(r)),t[o+1]=Math.round(255*e.getY(r)),t[o+2]=Math.round(255*e.getZ(r)),t[o+3]=Math.round(255*e.getW(r))}return t}function S(e,a,s){const t=`varying vec4 local38; varying vec3 normal38; varying float offset38;
`;e.uniforms.patina38={value:a},e.uniforms.scene38=s,e.vertexShader=t+`attribute vec4 field38;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      local38=field38;normal38=normal;offset38=.0;
      #ifdef USE_INSTANCING
        offset38=fract(dot(instanceMatrix[3].xyz,vec3(.3983,.14,.313)));
      #endif
    `),e.fragmentShader=t+`uniform sampler2D patina38;uniform float scene38;
`+e.fragmentShader.replace("#include <alphamap_fragment>",`
      #include <alphamap_fragment>
      float wet38=1.-smoothstep(.1,.7,abs(scene38-1.));
      float chamber=clamp(local38.r,.12,1.);
      float gleam=local38.g;
      float open=local38.b;
      float seams=local38.a;
      vec3 baseN=normalize(normal38);
      vec3 mix38=abs(baseN);mix38*=mix38;mix38*=mix38;
      mix38/=max(.0001,dot(mix38,vec3(1.)));
      vec3 q38=p17*vec3(.61,.467,.61)+offset38;
      vec3 patina=texture2D(patina38,q38.zy).rgb*mix38.x+
        texture2D(patina38,q38.xz).rgb*mix38.y+texture2D(patina38,q38.xy).rgb*mix38.z;
      vec3 fine38=texture2D(patina38,uv17*vec2(1.17,.934)+offset38).rgb;
      float wear38=clamp(.57*patina.g+.27*fine38.g+.16*wear17,0.,1.);
      float cut38=smoothstep(.52,.735,1.-patina.r)*smoothstep(.64,.87,wear38+.13*gleam);
      float soil38=smoothstep(.45,.73,wear38+.18*(1.-chamber)+.116*seams);
      float scour38=clamp((.249+.76*gleam)*(.321+.79*patina.r),0.,1.);
      float smooth38=fill17.a;
      float relief38=.000056*(metal17.g-.5);
      float varnish38=0.;
      float spill38=open*wet38*clamp(.249+.533*baseN.y+.63*patina.g,0.,1.);
      float light38=1.-smoothstep(.01,.167,dot(fill17.rgb,vec3(1.)));
      float contact38=(.574+.426*chamber)*(.997-.053*seams);
      vec3 glaze38=diffuseColor.rgb;
      if(family17==11.){
        float lines=.67*patina.b+.33*fine38.b;
        float flake=smoothstep(.639,.856,wear38+.25*gleam);
        glaze38*=mix(vec3(.36,.276,.243),vec3(1.74,1.67,1.51),lines);
        glaze38=mix(glaze38,vec3(.313,.148,.067)*(.54+lines),.53*flake);
        gloss17+=.213*(.53-lines)+.229*flake;
        relief38+=(patina.b-.5)*.00161+(fine38.b-.5)*.000348-.00024*flake;
        varnish38=.12;
      }else if(family17==12.){
        float crack=smoothstep(.512,.854,1.-fine38.r+.17*seams);
        glaze38*=.661+.491*patina.r+.173*fine38.g;
        glaze38+=vec3(.08,.029,.012)*crack*(.5+.55*gleam);
        gloss17+=.235*crack-.106*scour38;
        relief38+=.000984*(patina.r-.5)-.000283*crack;
      }else if(family17==13.){
        float age=smoothstep(.04,.58,wear38);
        glaze38*=mix(vec3(.811,.647,.449),vec3(1.004),age);
        relief38+=.000182*(metal17.r-.52);
      }else if(family17==14.||family17==18.){
        float endMetal=smoothstep(.614,.882,.395*gleam+.402*fine38.g+.5*patina.g);
        float scale=clamp(.74*cut38+.71*endMetal,0.,.91);
        glaze38=mix(glaze38,vec3(.22,.178,.137)*(.59+.61*patina.r),scale);
        glaze38=mix(glaze38,vec3(.165,.071,.031),.26*soil38);
        gloss17+=.192*soil38-.074*scour38;
        smooth38=mix(smooth38,.774,scale);
        relief38+=.000859*(patina.r-.5)-.000464*scale+.000313*(fine38.r-.5);
        varnish38=.28;
      }else if(family17==4.||family17==17.){
        float bloom=smoothstep(.445,.72,wear38+.122*seams+.113*(1.-chamber)-.12*gleam);
        float polish=smoothstep(.246,.874,gleam*(.89+.53*patina.r));
        vec3 verdigris=mix(vec3(.028,.063,.052),vec3(.051,.194,.167),patina.r);
        glaze38=mix(glaze38,verdigris,bloom*(family17==17.?.35:.58));
        glaze38=mix(glaze38,tint17.rgb*1.119,polish*.76);
        smooth38*=1.-.378*bloom;
        gloss17+=.211*bloom-.123*polish;
        relief38+=.000817*(patina.r-.52)+.000373*(fine38.r-.54)+.000369*bloom;
        varnish38=.54;
      }else if(family17==15.){
        glaze38+=vec3(.009,.021,.024)*rim17;
        gloss17+=.132*soil38-.096;
        relief38+=.000078*(fine38.g-.5);
        varnish38=.63;
      }else if(family17==16.){
        float leaf=dot(normalize(vNormal),normalize(vViewPosition));
        glaze38*=.62+.25*patina.r+.48*fine38.g;
        light17+=vec3(.057,.049,.013)*abs(leaf)*.34;
        gloss17+=.112-.24*spill38;
        relief38+=.000293*(patina.r-.5);
      }else if(family17==19.||family17==3.){
        vec3 dust=vec3(.208,.192,.131)*(.26+.8*patina.r);
        glaze38=mix(glaze38,dust,.278*soil38);
        glaze38*=.701+.57*patina.r;
        gloss17+=.091*patina.g;
        relief38+=.00414*(patina.r-.51)+.00082*(fine38.g-.5)-.0027*cut38;
      }else if(family17==2.||family17==10.||family17==20.){
        glaze38*=.886+.192*fine38.r+.07*patina.g;
        relief38+=.000436*(fine38.b-.5);
        float pile38=pow(max(0.,rim17),2.224)*(.54+.56*patina.r);
        glaze38+=tint17.rgb*vec3(.33,.316,.43)*pile38;
        varnish38=.032;
      }else if(family17==1.){
        float crazing=smoothstep(.62,.89,wear38+.15*seams);
        glaze38*=1.-.214*crazing;
        relief38+=.00026*(patina.r-.5);
        varnish38=.22;
      }else if(family17==0.){
        relief38+=.00038*(patina.r-.5);
        gloss17+=.145*soil38;
        varnish38=.14;
      }
      float damp38=spill38*light38;
      gloss17+=.073*(1.-chamber)-.099*damp38;
      diffuseColor.rgb=mix(diffuseColor.rgb,glaze38*contact38*(1.-.114*damp38),light38);
    `).replace("metalnessFactor=fill17.a;","metalnessFactor=smooth38;").replace("#include <opaque_fragment>",`
        vec3 reflect38=reflect(-normalize(vViewPosition),normal);
        float roll38=exp(-11.72*abs(reflect38.y-.37));
        float bright38=smoothstep(.863,.991,reflect38.x)*smoothstep(.106,.731,reflect38.z);
        vec3 gold38=mix(vec3(.364,.526,.634),vec3(1.26,.704,.339),.5+.46*reflect38.x);
        float concentration38=(.33+.54*varnish38+.28*gleam)*(1.-roughnessFactor);
        outgoingLight+=gold38*(.064*roll38+.068*bright38)*varnish38*concentration38*chamber*light38;
        #include <opaque_fragment>
      `),FieldTailor.relief(e,"relief38*light38")}return{load:b,bank:w,marquee:z,family:A,support:C,apply:S}})();
