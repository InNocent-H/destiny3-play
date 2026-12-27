window.NorthDeck41=function(a,v,p,u,m){const h=v.capabilities.isWebGL2&&v.extensions.has("EXT_color_buffer_float"),r=h?new a.WebGLRenderTarget(448,256,{type:a.HalfFloatType,minFilter:a.LinearMipmapLinearFilter,magFilter:a.LinearFilter,generateMipmaps:!0,depthBuffer:!0}):null,g=new a.Matrix4,t=new a.PerspectiveCamera,i=new a.Vector3,f=new a.Vector3,q=new a.Vector3,b=new a.Vector3(100,100,100),x=new a.Quaternion;let y=-1e6,n=!1,w=0;t.layers.set(2);const s={value:0},l=new a.MeshStandardMaterial({color:7369593,envMapIntensity:.329,roughness:.475});l.name="Aggregate • ground coat",l.customProgramCacheKey=()=>"North41 / deck / 3",l.onBeforeCompile=e=>{Object.assign(e.uniforms,u.data,{reflection41:{value:r?.texture||u.data.grit41.value},eye41:{value:g},blend41:s}),e.vertexShader=`varying vec3 deck41;
`+e.vertexShader.replace("#include <project_vertex>",`
        deck41=(modelMatrix*vec4(transformed,1.)).xyz;
        #include <project_vertex>`),e.fragmentShader=u.irradiance+`
      varying vec3 deck41;
      uniform mat4 eye41;
      uniform sampler2D reflection41, contact41;
      uniform float blend41;
      float rule41(float q,float halfWidth){
        float band=clamp(fwidth(q),.00034,.34);
        return (1.-smoothstep(halfWidth-band*.51,halfWidth+band*.51,abs(q)))*min(1.,2.*halfWidth/band);
      }
      float spacing41(float q,float pitch41){
        return mod(q+pitch41*.5,pitch41)-pitch41*.5;
      }
    `+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 uv41=deck41.xz;
        vec3 spots41=texture2D(grit41,uv41*.2123).rgb;
        vec3 micro41=texture2D(grit41,uv41*.846).rgb;
        vec3 patches41=texture2D(grit41,uv41.yx*.0776).rgb;
        vec3 path41=texture2D(grit41,uv41*vec2(.291,.068)).rgb;
        vec4 light41=energy41(deck41+.12);
        float ao41=texture2D(contact41,(uv41+vec2(32.,73.))/vec2(64.,100.)).r;
        float room41=smoothstep(10.6,11.,uv41.y);
        float lane41=spacing41(uv41.x,10.);
        if(uv41.x>16.441)lane41=uv41.x-23.;
        vec2 joint41=abs(vec2(spacing41(uv41.x+1.25,2.5),spacing41(uv41.y+.85,2.5)));
        float seam41=rule41(min(joint41.x,joint41.y),.0052);
        float sloping41=rule41(min(joint41.x,joint41.y),.017);
        float shock41=smoothstep(2.24,2.265,abs(lane41))*(1.-smoothstep(2.554,2.57,abs(lane41)));
        float wet41=clamp(.716*patches41.g+.643*spots41.g+.452*path41.g-.542,0.,1.);
        float speck41=.138*spots41.r+.093*micro41.r-.113*micro41.b;
        float pale41=(.804+speck41+.412*spots41.g+.254*(path41.g-.54)-.417*spots41.b);
        vec3 base41=mix(vec3(.097,.112,.124),vec3(.061,.069,.077),room41*.951);
        float guard41=step(15.83,uv41.x);
        base41*=mix(vec3(1.),vec3(.754,1.,1.07),guard41);
        base41*=1.-.347*shock41;
        // A double taped firing line, lane edge paint, distance ticks and
        // expansion joints. Wear is correlated in colour and roughness.
        float flag41=.5+.5*sign(sin((lane41+uv41.y)*18.84));
        float stop41=rule41(uv41.y-10.69,.051);
        stop41+=rule41(uv41.y-10.513,.045)*flag41;
        stop41+=rule41(uv41.x-15.021,.078)*(.52+.48*flag41);
        float white41=max(rule41(abs(lane41)-2.493,.021),rule41(abs(lane41)-2.168,.014));
        white41+=rule41(abs(lane41)-2.316,.044)*step(.5,fract(uv41.y*.981));
        float pitch41=spacing41(uv41.y,5.);
        float tick41=rule41(pitch41,.024)*step(1.718,abs(lane41))*step(abs(lane41),2.148);
        tick41+=rule41(spacing41(uv41.y,1.),.009)*step(1.989,abs(lane41))*step(abs(lane41),2.169);
        white41+=tick41;
        white41+=rule41(uv41.y-15.,.018)*(1.-smoothstep(.81,.82,abs(lane41)));
        white41=clamp(white41*(1.-step(17.5,uv41.y))*(1.-step(-uv41.y, -10.5)*guard41*.31),0.,1.);
        float hold41=1.-clamp(.69*spots41.b+micro41.b+.15*spots41.g,0.,1.);
        base41=mix(base41,vec3(.53,.525,.464),white41*hold41);
        base41=mix(base41,vec3(.915,.277,.026),clamp(stop41*hold41,0.,1.));
        diffuseColor.rgb=base41*max(pale41,.3)*ao41*(.968-.712*seam41-.092*sloping41);
        float finish41=clamp(.548-.267*wet41+.105*micro41.b+.251*spots41.b-.038*room41+.08*seam41,.216,.727);
        float bump41=.085*micro41.r+.158*spots41.r-.164*seam41-.033*sloping41;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=finish41;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 grain41=vec2(dFdx(bump41),dFdy(bump41));
        normal=normalize(normal-vec3(grain41*.889,0.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 dir41=normalize(deck41-cameraPosition);
        vec3 reflected41=reflect(dir41,vec3(0.,1.,0.));
        vec2 refract41=reflected41.xz/max(.016,reflected41.y);
        float fall41=.037+.467*pow(1.-abs(dir41.y),3.);
        float smear41=finish41*1.942;
        float narrow41=abs(spacing41(uv41.y+refract41.y*10.-3.87,10.));
        float skylight41=1.-smoothstep(1.09-smear41,1.09+smear41,narrow41);
        float apert41=1.-smoothstep(27.,34.,abs(uv41.x+refract41.x*10.));
        vec3 spec41=vec3(.525,.711,.824)*(.052+.67*skylight41*apert41);
        if(blend41>.001){
          vec4 proj41=eye41*vec4(deck41,1.);
          vec2 uvR41=proj41.xy/proj41.w*.5+.5;
          vec2 safe41=min(uvR41,1.-uvR41);
          float coverage41=smoothstep(.006,.115,min(safe41.x,safe41.y))*step(0.,proj41.w);
          uvR41+=grain41*vec2(.026,.123)+(spots41.rg-.5)*vec2(.0035,.005);
          float mip41=clamp(7.12*finish41+.166,1.3,4.31);
          vec2 offset41=vec2(.0008,.019)*finish41;
          vec3 image41=textureLod(reflection41,uvR41,mip41).rgb*.5+
                   textureLod(reflection41,uvR41-offset41,mip41+.38).rgb*.25+
                   textureLod(reflection41,uvR41+offset41,mip41+.38).rgb*.25;
          spec41=mix(spec41,min(vec3(2.2),image41),coverage41*blend41);
        }
        totalEmissiveRadiance+=light41.rgb*diffuseColor.rgb*light41.a*.764;
        totalEmissiveRadiance+=spec41*fall41*pow(max(0.,1.-finish41),2.)*ao41*(1.-seam41);
      `)};const c=new a.Mesh(new a.PlaneGeometry(64.24,100.31),l);if(c.position.set(0,0,-23),c.rotation.x=-Math.PI/2,c.receiveShadow=!0,p.add(c),!h)return;const d=new a.Vector2;p.userData.reflect=(e,o,D)=>{const M=performance.now();o.updateMatrixWorld(!0),o.getWorldDirection(i);const k=M-y;if(i.y>Math.sin(o.fov*Math.PI/360)+.12)return;const j=1-Math.abs(x.dot(o.quaternion)),_=b.distanceToSquared(o.position);if(D&&n&&(s.value=Math.max(0,1-j*45-Math.sqrt(_)*.39),k<760||s.value>.11)||n&&k<112||n&&j<379e-6&&_<.015&&Math.abs(o.fov-w)<1.9)return;e.getDrawingBufferSize(d);const R=Math.min(640,Math.ceil(d.x*.306)),W=Math.min(432,Math.ceil(d.y*.306));(r.width!==R||r.height!==W)&&r.setSize(R,W),t.position.copy(o.position),t.position.y*=-1,i.y*=-1,f.set(0,1,0).applyQuaternion(o.quaternion),f.y*=-1,t.up.copy(f),t.lookAt(q.copy(t.position).add(i)),t.near=.2,t.far=129,t.aspect=o.aspect,t.fov=Math.min(110,o.fov*1.114),t.updateProjectionMatrix(),t.updateMatrixWorld(!0),g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const F=e.getRenderTarget(),S=e.shadowMap.enabled,C=e.autoClear;e.shadowMap.enabled=!1,e.autoClear=!0;try{m.choose(t,!0),e.setRenderTarget(r),e.render(p,t),s.value=1,y=M,w=o.fov,n=!0,b.copy(o.position),x.copy(o.quaternion)}finally{e.setRenderTarget(F),e.shadowMap.enabled=S,e.autoClear=C,m.choose(o)}}};
