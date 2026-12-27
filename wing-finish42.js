window.WingFinish42=async(t,m,a,d)=>{const v=[WingGLB,AtriumGLB];delete window.WingGLB,delete window.AtriumGLB;const l="Waterline / bronze / 43",s=TwinFlux42,r=WaterFlux43;delete window.TwinFlux42,delete window.WaterFlux43;function i(e,h,u=t.RGBAFormat){const w=RangeModels.decode(e),o=new t.Data3DTexture(w,...h);return o.format=u,o.minFilter=o.magFilter=t.LinearFilter,o.unpackAlignment=1,o.needsUpdate=!0,o}const c={office42:{value:i(s.light,s.shape)},flow43:{value:0},skylight43:{value:i(r.sun,r.shape,t.RGFormat)},chamber43:{value:i(r.light,r.shape)}},n=`
    precision highp sampler3D;
    uniform highp sampler3D office42;
    uniform highp sampler3D chamber43,skylight43;
    vec3 coord43(vec3 p){
      return (p+vec3(22.5,0.,15.))/vec3(45.,13.5,30.);
    }
    vec4 probe43(vec3 p){
      vec4 data43=texture(chamber43,coord43(p));
      return vec4(data43.rgb*data43.rgb*3.5,data43.a);
    }
    vec2 beam43(vec3 p){
      return texture(skylight43,coord43(p)).rg;
    }
    vec4 probe42(vec3 p){
      vec3 q=(vec3(abs(p.x),p.y,p.z)+vec3(-21.,0.,15.))/vec3(25.,8.,30.);
      q=clamp(q,vec3(.0051,.0159,.0042),vec3(.9949,.9841,.9958));
      q.x=.5*(step(.0,p.x)+q.x);
      vec4 cell=texture(office42,q);
      return vec4(cell.rgb*cell.rgb*3.336,cell.a);
    }
  `;a.userData.interior42={sample:n,params:c};const f=n+`
    uniform sampler2D grit41;
    uniform float flow43;
    vec2 cell42(vec3 p){
      return vec2(abs(p.x)>30.?34.5:26.02,abs(p.z)>8.3?11.74:5.08);
    }
    // Warm incident light in the archive, reception, mess and boardroom.
    // Cold light for specimen handling, clinics and the machine halls.
    vec3 tone42(vec3 p){
      bool a=p.x<0.,b=p.y>3.88,c=p.z<0.,d=abs(p.x)>30.;
      if(b&&a)return c?vec3(1.079,.829,.637):vec3(1.126,.803,.543);
      if(b&&!a)return c?vec3(.475,.788,1.154):vec3(.924,.947,1.077);
      if(!a)return c&&!d?vec3(1.175,.786,.455):vec3(.681,1.03,1.057);
      return c?vec3(.491,.742,1.164):vec3(1.04,.921,.752);
    }
    vec4 energy41(vec3 p){
      vec4 result43=vec4(.38,.41,.42,.94);
      if(abs(p.x)<21.43){
        vec4 c=probe43(p);
        result43=vec4(c.rgb,min(1.,c.a*.781+.235));
      }else{
        vec4 room=probe42(p);
        result43=vec4(room.rgb*(.824+.17*room.a),.252+.747*room.a);
      }
      return result43;
    }
  `,p=`
    if(family41==7.&&abs(world41.x)<21.6){
      // Pigmented enamel. Catch worn corners, and break the gloss lower
      // down where drying drops have deposited lime on the coating.
      vec3 pit43=texture2D(grit41,tex41*vec2(3.59,2.61)).rgb;
      float bead43=smoothstep(.586,.938,pit43.g+.081*a41.r);
      float stream43=smoothstep(.413,.71,texture2D(grit41,tex41*vec2(3.67,.539)).g);
      float lime43=.411*bead43*stream43*(.629+.313*b41.g);
      float foot43=1.-smoothstep(.0,.525,mod(world41.y+.037,4.));
      lobe41+=lime43*.3+.053*bead43;
      tooth41+=.062*pit43.g-.018*stream43;
      film41*=.971+.063*pit43.g-.137*foot43;
      base41=mix(base41,vec3(.761,.766,.743),.138*lime43*(.1+foot43));
    }else if(family41==13.){
      coarse41=.902;
      film41*=.711+.426*a41.g+.247*b41.g;
      lobe41+=a41.r*.079;tooth41+=mic41.r*.071;
    }else if(family41==8.){
      // Folded limestone interrupted by veins of gradually varying width.
      vec2 q42=vec2(local41.x+local41.z*.386,local41.z-local41.y*.83);
      float fold42=sin(q42.x*9.21+14.21*q42.y+4.7*b41.g+1.87*a41.g);
      float vein42=smoothstep(.721,1.17,abs(fold42)+(.84*a41.g-.44));
      film41*=.967+.163*a41.r-.184*vein42;
      base41=mix(base41,vec3(.419,.354,.274),.31*vein42);
      tooth41+=.042*vein42;lobe41+=.048*vein42;
    }else if(family41==9.){
      film41*=.934+.127*mic41.g;
      tooth41+=.091*mic41.b;coarse41=.983;
      edge41*=.273;
    }else if(family41==10.){
      vec2 pitch42=tex41*vec2(369.,417.);
      float screen42=1.-smoothstep(.21,.981,max(fwidth(pitch42.x),fwidth(pitch42.y)));
      float weave42=cos(pitch42.x*6.283)*sin(pitch42.y*6.283)*screen42;
      film41*=.832+.312*mic41.g+.093*weave42;
      tooth41+=.17*weave42+.072*a41.r;lobe41+=.043*weave42;coarse41=.833;
    }
  `,b=`
    vec3 v42=normalize(world41-cameraPosition);
    vec3 rv42=reflect(v42,n41);
    float shine42=pow(1.-roughnessFactor,2.);
    if(family41==13.){
      float lamina43=1.-abs(dot(n41,v42));
      float veins43=smoothstep(.219,.733,wear41.z);
      vec3 lower43=vec3(.611,.826,.552);
      totalEmissiveRadiance+=pigment41.rgb*(lower43*(.29+.271*lamina43)+
          ambient41.rgb*(.421+.316*veins43))*(.631+.369*occ41);
    }
    if(abs(world41.x)<21.26){
      vec2 q43=abs(world41.xz);
      vec2 roof43=world41.xz+rv42.xz*(13.05-world41.y)/max(rv42.y,.021);
      float frame43=smoothstep(.01,.33,rv42.y)*
        (1.-smoothstep(7.86,9.94,abs(roof43.y)))*(1.-smoothstep(12.79,15.64,abs(roof43.x)));
      float break43=smoothstep(.026,.23,abs(sin(1.963495*roof43.x)))*
        smoothstep(.032,.119,abs(sin(.87266*roof43.y)));
      float sh43=smoothstep(.0,.719,n41.y)+.2;
      float front43=pow(1.-abs(dot(v42,n41)),2.6);
      float fog43=exp(-.146*abs(world41.y-9.08)-.212*length(q43));
      vec3 cool43=vec3(.541,.784,.952),gold43=vec3(.973,.699,.431);
      float window43=smoothstep(4.53,7.86,world41.y+rv42.y*10.)*(1.-smoothstep(8.92,10.41,world41.y+rv42.y*10.));
      float girder43=frame43*(.17+.85*break43);
      float spec43=shine42*occ41*(.071+.721*metalnessFactor+.71*clear41)*ambient41.w;
      totalEmissiveRadiance+=cool43*spec43*(girder43*(.44+1.14*front43)+window43*.29);
      vec3 ceiling43=mix(vec3(.84,.784,.69),cool43,.51*sh43);
      vec2 direct43=beam43(world41+n41*.169);
      float copper43=smoothstep(.125,.941,metalnessFactor);
      vec3 facing43=cool43*max(.0,dot(n41,normalize(vec3(.51,.365,-1.))))*direct43.g;
      facing43+=vec3(1.,.869,.652)*max(.0,dot(n41,normalize(vec3(-.561,1.,-.488))))*direct43.r;
      vec3 wash43=ambient41.rgb*(.881-.31*copper43)+ceiling43*(.061+.117*sh43+.272*fog43);
      totalEmissiveRadiance+=diffuseColor.rgb*(wash43*ambient41.w+facing43*.444);
      totalEmissiveRadiance+=vec3(.647,.872,1.)*front43*spec43*ambient41.rgb*.234;
      totalEmissiveRadiance+=gold43*(.11*front43+.047*sh43)*fog43*metalnessFactor;
      if(family41==11.){
        vec3 p43=normalize(local41*vec3(1.,.741,1.));
        float t43=flow43*.37;
        float s43=sin(13.1*p43.x+6.53*p43.y+2.71*t43+2.*sin(7.12*p43.z+.76*t43));
        float v43=sin(8.56*p43.z-4.3*p43.x+1.39*t43+3.94*sin(9.963*p43.y+.718*t43));
        float m43=s43+.964*v43-1.76*sin(t43*1.09+12.63*p43.z);
        float lace43=pow(max(0.,1.-abs(m43)*.6),5.);
        float water43=.068+lace43*1.211+.683*front43+.136*rv42.y;
        totalEmissiveRadiance+=vec3(.057,.773,.893)*water43+.19*gold43*lace43;
      }else if(family41==12.){
        totalEmissiveRadiance+=mix(vec3(.052,.315,.321),vec3(.89,.551,.091),front43)*(.076+front43*.371);
      }
    }else{
    vec2 r42=abs(world41.xz);
    vec2 room42=cell42(world41);
    float z42=mod(world41.y+.079,4.)-.079;
    vec2 tap42=sign(world41.xz)*room42-world41.xz;
    vec3 beam42=vec3(tap42.x-clamp(tap42.x,-2.,2.),max(.024,3.386-z42),tap42.y);
    vec3 source42=normalize(beam42);
    float view42=1.-min(1.,abs(dot(n41,v42)));
    vec2 dx42=abs(tap42-rv42.xz*max(.015,3.421-z42)/max(.024,rv42.y));
    dx42.y=abs(dx42.y-.191);
    float radius42=.063+roughnessFactor*.67;
    vec2 hit42=max(dx42-vec2(2.261,.05),0.);
    float reflected42=exp(-dot(hit42,hit42)/(radius42*radius42))*smoothstep(.02,.21,rv42.y);
    float lit42=max(.019,dot(n41,source42));
    
    vec3 bounce42=ambient41.rgb*ambient41.w*(.592+.525*lit42);
    float glint42=reflected42*shine42*(.79+view42);
    // Daylight seen through adjustable aluminium slats in the deep bays.
    float through42=r42.x+.54*(14.2-r42.y)+.31*z42;
    float blinds42=smoothstep(.085,.27,abs(sin(through42*2.32)));
    float ribbon42=smoothstep(.21,.49,abs(sin((r42.y+z42*2.3)*5.85)));
    float sun42=smoothstep(8.4,12.,r42.y)*(.18+.82*blinds42)*(.43+.57*ribbon42);
    vec3 incident42=normalize(vec3(.54*sign(world41.x),.87,sign(world41.z)));
    float direct42=.07+.9*max(0.,dot(n41,incident42));
    float lobe42=pow(max(0.,dot(rv42,incident42)),23.);
    vec3 window42=vec3(.947,.871,.761)*sun42*occ41;
    totalEmissiveRadiance+=diffuseColor.rgb*bounce42*(.936-.573*metalnessFactor);
    totalEmissiveRadiance+=tone42(world41)*occ41*glint42*(.168+metalnessFactor*.772+clear41*.74);
    totalEmissiveRadiance+=window42*(diffuseColor.rgb*direct42+lobe42*shine42*.287);
    // Short throw LEDs inside the tinted lock-up bays.
    float shelf42=(1.-smoothstep(1.075,1.175,abs(r42.y-5.08)))*step(z42,2.11);
    shelf42*=1.-smoothstep(.414,.447,abs(abs(r42.x-26.02)-1.06));
    float rack42=step(r42.x,29.97)*step(3.91,world41.y)*step(world41.x,0.)*step(.23,world41.z);
    float under42=1.-smoothstep(.014,.33,mod(2.091-z42,.393));
    totalEmissiveRadiance+=vec3(1.,.737,.431)*shelf42*rack42*under42*diffuseColor.rgb*1.01;
    }
  `,g=e=>{e.uniforms.rug42={value:a.userData.officeContact},e.fragmentShader=`uniform sampler2D rug42;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      if(abs(world41.x)<21.6){
        float close43=smoothstep(.181,.93,ambient41.w);
        outgoingLight*=mix(.412,1.004,close43);
      }
      float ground42=abs(world41.y-4.*step(3.89,world41.y));
      if(ground42<.043&&abs(world41.x)>21.){
        vec2 uv42=vec2(.5+world41.x/96.,.75-.5*step(3.91,world41.y)+world41.z/64.);
        float contactTex42=texture2D(rug42,uv42).r;
        outgoingLight*=mix(.206,1.,contactTex42);
      }
      #include <opaque_fragment>`),a.userData.hubShadows.receive(e,"world41","inverseTransformDirection(normalize(vNormal),viewMatrix)")};return NorthFinish41(t,m,a,d,{glb:v,name:l,key:l,irradiance:f,pigments:p,glare:b,params:c,complete:g})};
