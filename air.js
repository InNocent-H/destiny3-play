window.A17Air=(()=>{const a=`
    uniform sampler2D glass39;
    vec3 projected39(vec3 point,float width39){
      vec2 p=point.xz-point.y*vec2(-.375,.65625);
      return textureLod(glass39,.5+p/132.,width39).rgb;
    }
    float clerestory38(vec3 w){
      vec3 y=vec3(13.76,16.19,14.55)-w.y;
      vec3 x=w.x-.41*y-vec3(-13.411,-.894,11.619);
      vec3 z=w.z-.513*y;
      vec3 r=mod(z+4.2,8.4);
      vec3 low=min(abs(r-1.701),abs(r-3.729));
      vec3 high=min(abs(r-5.941),abs(r-8.17));
      vec3 soft=.084+.028*max(y,vec3(0.));
      vec3 hit=1.-smoothstep(.711-soft,.817+soft,abs(x));
      vec3 hot=(1.-smoothstep(.295-soft*.71,.497+soft,min(low,high)));
      vec3 span=1.-smoothstep(vec3(35.82),vec3(37.76),abs(z));
      vec3 gate=mix(vec3(.264),vec3(1.),hot)*hit*span*step(vec3(.01),y);
      // Momentary breaks in the storm strike selected bays more directly.
      vec3 beam=.61+.381*cos(z*.274+vec3(1.68,-.64,2.3));
      return dot(gate,beam*vec3(1.,.862,1.));
    }
  `,r=`
    #include <packing>
    uniform sampler2D zMap,sunDepth,hazeMap38;
    uniform vec2 planes;
    uniform mat4 transformEye,worldToSun;
    uniform float scale,aspect,room38,time38;
    uniform vec4 spot39,look39;
    uniform highp sampler3D energy47;
    uniform vec4 fixtures47[4];
    uniform vec3 practical47,spacing47;
    uniform float pit47;
    // Irradiance in suspended particles. Integrate the four travelling
    // lamps analytically, truncating the segment at the first opaque surface.
    vec3 catch47(vec3 start,vec3 facing,float metres,float noise){
      vec3 diffuse=vec3(0.);
      float step47=metres/8.;
      for(int i=0;i<8;i++){
        float t=(float(i)+.213+.563*noise)*step47;
        vec3 p=start+facing*t;
        if(p.y>14.31)break;
        vec3 uv=vec3(.5+p.x*spacing47.x,(sqrt(.054289+.06*max(p.y,0.))-.233)*spacing47.y,.5+p.z*spacing47.z);
        vec4 field=textureLod(energy47,uv,0.);
        float soft=1.-smoothstep(.425,.507,max(max(abs(uv.x-.5),abs(uv.z-.5)),uv.y-.5));
        float veil=field.a*soft*(.36+.64*smoothstep(.21,3.41,p.y));
        diffuse+=field.rgb*field.rgb*veil*exp2(-.038*t);
      }
      float path=0.;
      for(int i=0;i<4;i++){
        vec4 lamp=fixtures47[i];
        if(lamp.w<.01)continue;
        vec3 gap=lamp.xyz-start;
        float along=dot(gap,facing);
        float squared=max(0.,dot(gap,gap)-along*along);
        if(squared>18.1||along< -3.6||along>metres+3.6)continue;
        float span=sqrt(18.1-squared);
        float begin=max(-along,-span),end=min(metres-along,span);
        float inv=inversesqrt(.214+squared);
        float energy=max(0.,atan(end*inv)-atan(begin*inv))*inv;
        float taper=max(0.,1.-squared/18.1);
        path+=energy*lamp.w*taper*taper;
      }
      vec3 source=diffuse*(pit47*step47*.00537)+practical47*min(.049,.00213*path);
      return min(vec3(.065),source);
    }
    ${a}
    // Attenuate sunlit droplets and dust with the stage's actual shadow
    // surface. Positions outside the atlas fade to unoccluded skylight.
    float visibility38(vec3 s){
      vec2 edge=smoothstep(vec2(.004),vec2(.043),min(s.xy,1.-s.xy));
      float shadow=unpackRGBAToDepth(textureLod(sunDepth,s.xy,0.));
      return 1.-smoothstep(.00006,.00163,s.z-shadow)*edge.x*edge.y;
    }
    void main(){
      float z=texture2D(zMap,v).r;
      float d=planes.x*planes.y/(planes.y-(planes.y-planes.x)*z);
      vec3 eye=transformEye[3].xyz;
      vec3 ray=mat3(transformEye)*vec3((v*2.-1.)*vec2(aspect,1.)*scale,-1.)*d;
      float dist=min(length(ray),room38>2.5?48.:38.);
      vec3 dir=normalize(ray);
      gl_FragColor=vec4(0.,0.,0.,d);
      if(dist<.446)return;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      vec3 stepW=dir*(dist/24.);
      vec3 w=eye+stepW*(.14+.717*jitter);
      vec3 shadow=(worldToSun*vec4(w,1.)).xyz;
      vec3 drift=mat3(worldToSun)*stepW;
      vec2 gust=vec2(-.0047,.0032)*time38;
      vec3 energy=vec3(0.);
      if(room38<1.5){
        vec3 axis=normalize(vec3(-.539,.397,-1.));
        float phase=.234+.813*pow(max(0.,dot(dir,axis)),7.);
        for(int i=0;i<24;i++){
          // The continuous awnings and the ticket roofs leave a gap
          // over the organ. Broken cloud shadows travel down the lane.
          float shadowing=visibility38(shadow);
          float cloud=textureLod(hazeMap38,w.xz*.026+w.y*.013+gust,1.6).b;
          float low=1.-smoothstep(.9,4.88,w.y);
          float spray=smoothstep(.39,.679,cloud)*low;
          float beam=smoothstep(.37,.65,cloud);
          float edge=smoothstep(0.,4.,w.y)*(1.-smoothstep(13.1,21.6,w.y));
          energy+=vec3(1.,.561,.29)*shadowing*phase*(.087*spray+.47*beam*edge);
          energy+=vec3(.087,.109,.191)*low*spray;
          shadow+=drift;w+=stepW;
        }
        energy*=.0152;
      }else if(room38<2.5){
        float phase=.641+.93*pow(max(.0,dot(dir,normalize(vec3(-.41,1.,-.513)))),2.);
        for(int i=0;i<24;i++){
          float glowStep38=clerestory38(w);
          float drift38=textureLod(hazeMap38,(w.xz+w.y*.63)*.033+gust,1.37).b;
          float depth=smoothstep(1.3,11.8,w.y);
          float beam=glowStep38*(.67+drift38)*(.193+.807*visibility38(shadow));
          energy+=vec3(.557,.741,1.)*beam*phase*(.19+.81*depth);
          shadow+=drift;w+=stepW;
        }
        energy=energy*.047;
      }else{
        vec3 axis39=normalize(vec3(-.375,1.,.65625));
        // Integrate the same cone as the moving stage follow-spot.
        // Eye-depth terminates the march before the beam can cross a body.
        float hero39=.52+1.18*pow(max(0.,dot(dir,-look39.xyz)),5.);
        float phase39=.52+.48*pow(max(.0,dot(dir,axis39)),3.);
        for(int i=0;i<24;i++){
          float falloff=(1.-smoothstep(24.,35.,w.y))*smoothstep(.5,9.6,w.y);
          vec3 ray39=projected39(w,1.84-.047*max(0.,w.y));
          float haze=textureLod(hazeMap38,(w.xz+.876*w.y)*.029+gust,1.53).b;
          float dust39=.32+.83*smoothstep(.265,.79,haze);
          // The conductor is outlined by the backlight. Limit haze in
          // the near part of that sightline while retaining the side fans.
          float wing39=smoothstep(4.6,16.8,abs(w.x));
          float downstage39=mix(.493,1.,wing39)*(1.-smoothstep(29.,34.,length(w.xz)));
          energy+=ray39*dust39*falloff*visibility38(shadow)*phase39*downstage39;
          vec3 travel39=w-spot39.xyz;
          float along39=dot(travel39,look39.xyz);
          float len239=dot(travel39,travel39);
          float cone39=smoothstep(look39.w,mix(look39.w,1.,.91),along39*inversesqrt(.001+len239));
          float range39=smoothstep(.12,1.13,along39)*(1.-smoothstep(13.,20.,along39));
          float shaft39=spot39.w*hero39*cone39*range39*2.36/(1.+.021*len239);
          energy+=vec3(1.,.763,.51)*shaft39*dust39;
          shadow+=drift;w+=stepW;
        }
        energy*=.0147;
      }
      gl_FragColor.rgb=min(vec3(.292),energy*(dist/24.)+catch47(eye,dir,dist,jitter));
    }
  `;function i(e,o=!1,l){e.uniforms.glass39={value:l},o||(e.vertexShader=`varying vec3 prism38;
`+e.vertexShader.replace("#include <project_vertex>",`
        vec4 local38=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          local38=instanceMatrix*local38;
        #endif
        prism38=(modelMatrix*local38).xyz;
        #include <project_vertex>`),e.fragmentShader=`varying vec3 prism38;
`+e.fragmentShader);const t=o?"floor17":"prism38",s=o?"venue17":"scene38";e.fragmentShader=a+e.fragmentShader.replace("#include <opaque_fragment>",`
      if(${s}>1.5){
        float leak=clerestory38(${t});
        float angle38=max(0.,dot(normal,mat3(viewMatrix)*normalize(vec3(-.41,1.,-.513))));
        vec3 colour38=vec3(.304,.516,.779);
        outgoingLight+=leak*colour38*(.097+1.51*diffuseColor.rgb)*(.12+.88*angle38);
      }else if(${s}<.5&&${t}.y<26.){
        vec3 through39=projected39(${t},1.68-.054*max(0.,${t}.y));
        float setup39=max(0.,dot(normal,mat3(viewMatrix)*normalize(vec3(-.375,1.,.65625))));
        float energy39=smoothstep(.0,.97,setup39)*(.013+.997*(1.-smoothstep(.0,.2,dot(totalEmissiveRadiance,vec3(1.)))));
        vec3 key39=through39*vec3(.55,.63,.75);
        outgoingLight*=mix(vec3(1.),vec3(.821,.803,.8)+key39*.32,energy39);
        outgoingLight+=energy39*key39*(.028+.683*diffuseColor.rgb);
      }
      #include <opaque_fragment>`)}return{shutters:a,air:r,mark:i,diffuse:`
    uniform vec2 airPixel;
    uniform sampler2D rawVolume38;
    void main(){
      vec4 c=textureLod(rawVolume38,v,0.);
      vec3 filtered=vec3(0.);
      float sum=0.;
      float edge=1./(.26+.082*c.a);
      for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
        vec2 u=vec2(float(x),float(y));
        vec4 s=textureLod(rawVolume38,v+u*airPixel,0.);
        float gap=abs(s.a-c.a)*edge;
        float norm=(3.-abs(u.x))*(3.-abs(u.y));
        float w=norm/(1.+gap*gap);
        filtered+=s.rgb*w;
        sum+=w;
      }
      gl_FragColor=vec4(filtered/max(sum,.0001),c.a);
    }`}})();
