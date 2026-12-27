"use strict";window.A17Return=({T:e,scene:m,player:c,hud:g,endless:p})=>{const B=matchMedia("(prefers-reduced-motion: reduce)"),i=document.createElement("span"),o=document.createElement("div"),V=p?"本局":"本幕";i.className="lifeline67",i.innerHTML='<svg viewBox="0 0 28 22" fill="none" aria-hidden="true"><path d="M6 2H22L26 6V8Q21 11 26 14V16L22 20H6L2 16V14Q7 11 2 8V6Z"/><path d="M14 5V17M8 11H20"/></svg>',document.getElementById("heroName").parentElement.appendChild(i),o.className="stand67",o.hidden=!0,o.innerHTML='<div class="standBeat67"><span></span><time></time></div><div class="standBar67"><i></i></div><small></small>',g.appendChild(o);const _=o.querySelector("span"),L=o.querySelector("small"),h=o.querySelector("time");let l="",b=null;const y={value:new e.Vector4(0,0,0,0)},d=new e.InstancedBufferGeometry,w=[],x=[],k=[],M=[];for(let t=0;t<=4;t++){const s=t*.25;for(const a of[-1,1])w.push(a,s-.5,.17*Math.abs(t-2)),x.push(a*.5+.5,s);if(t){const a=2*t;k.push(a-2,a-1,a,a,a-1,a+1)}}for(let t=0;t<84;t++)M.push(t*2.399963,t*.238713%1,t*.707107%1,t*.31357%1);d.setIndex(k),d.setAttribute("position",new e.Float32BufferAttribute(w,3)),d.setAttribute("uv",new e.Float32BufferAttribute(x,2)),d.setAttribute("pass67",new e.InstancedBufferAttribute(new Float32Array(M),4));const F=new e.Color(p?9156607:16759660),A={beat67:y,alloy67:{value:F}},C=new e.ShaderMaterial({uniforms:A,side:e.DoubleSide,transparent:!0,depthWrite:!1,vertexShader:`
      uniform vec4 beat67;uniform vec3 alloy67;
      attribute vec4 pass67;
      varying vec2 stock67;varying vec4 dye67;
      void main(){
        stock67=uv;
        float t=beat67.x,key=pass67.w;
        float q=clamp((t-.137-.933*pass67.y)/(2.31-pass67.y*.78),0.,1.);
        float curl=smoothstep(.0,1.,q);
        float wake=smoothstep(.0,.18,q)*(1.-smoothstep(.77,1.,q));
        float angle=pass67.x+curl*(1.27+1.09*key);
        vec3 radial=vec3(sin(angle),0.,cos(angle));
        vec3 lateral=vec3(radial.z,0.,-radial.x);
        float r=mix(.88+.86*pass67.z,.052,curl);
        float y=.036+.53*curl+(.21+.513*key)*sin(q*3.14159);
        vec3 centre=radial*r+vec3(0.,y,0.);
        float twist=q*(3.79+7.63*pass67.z)+key*6.283+position.y*.726;
        vec3 across=radial*cos(twist)+lateral*sin(twist);
        vec3 along=vec3(0.,1.,0.)+lateral*(.23+curl*.79)+radial*(.39-.73*curl);
        float width=.011+.018*key;
        vec3 local=centre+width*(position.x*across+position.y*along*4.16+position.z*radial);
        vec4 p=modelViewMatrix*vec4(local,1.);
        vec3 n=normalize(cross(across,along));
        float flash=pow(abs(dot(n,vec3(-.572,.413,.708))),10.);
        vec3 pigment=mix(alloy67,vec3(.34,1.,.86),curl*curl);
        dye67=vec4(pigment*(.54+1.84*flash)+.61*flash,
                    wake*beat67.y*smoothstep(.257,.58,-p.z));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 stock67;varying vec4 dye67;
      void main(){
        vec2 d=abs(stock67-.5);
        if(d.x+d.y*2.>1.36||length(vec2(.5-d.x,(stock67.y-.294)*2.))<.114)discard;
        float edge=1.-smoothstep(.023,.076,min(.5-d.x,1.-2.*d.y));
        float band=1.-smoothstep(.012,.023,abs(stock67.y-.787));
        gl_FragColor=vec4(dye67.rgb*(1.+.96*edge+.89*band),dye67.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});C.forceSinglePass=!0;const f=new e.Mesh(d,C);f.name="A17 · return slips",f.frustumCulled=!1;const r=new e.Mesh(new e.PlaneGeometry(3.93,3.93),new e.ShaderMaterial({transparent:!0,blending:e.AdditiveBlending,uniforms:A,depthWrite:!1,vertexShader:`
      varying vec2 at67;
      void main(){at67=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 at67;uniform vec4 beat67;uniform vec3 alloy67;
      void main(){
        float r=length(at67),theta=atan(at67.y,at67.x+.0001);
        float u=theta*.159154943+.5;
        float dial=abs(fract(u*52.+beat67.x*.527)-.5);
        float band=abs(r-1.274);
        float feather=clamp(fwidth(r),.003,.049);
        float key=1.-smoothstep(.066,.066+feather,band);
        float tick=key*(1.-smoothstep(.076,.156,dial));
        float lands=1.-smoothstep(.005,.005+feather,abs(band-.074));
        float moving=abs(r-1.286*beat67.z);
        float ring=(lands+.83*tick)*beat67.z+
          exp(-7.82*band)*.267*beat67.z+.381*exp(-17.1*moving);
        vec3 glow=mix(alloy67,vec3(.19,.973,.72),beat67.w);
        gl_FragColor=vec4(glow,ring*beat67.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));r.name="A17 · return dial",r.rotation.x=-Math.PI/2,f.visible=r.visible=!1,m.add(f,r);function P(t){b!==t&&(b=t,i.classList.toggle("spent",!t),i.title=V+"原地复活"+(t?"可用":"已用"),i.setAttribute("aria-label",i.title));const s=c.dead,a=c.reviveGuard,S=s?t?"rise":p?"finish":"retry":"";if(l!==S&&(l=S,o.hidden=!l,g.classList.toggle("fallen67",!!l),l&&(o.dataset.take=l,_.textContent=t?"原地复活":p?"挑战结束":"返回检查点",L.textContent=t?"恢复全部生命　·　获得 3 秒保护":p?"本局复活已用":"保留本幕已完成的目标")),s>0){const z=(Math.ceil(s*10)/10).toFixed(1)+" s";h.textContent!==z&&(h.textContent=z),o.style.setProperty("--fraction",String(1-s/(l==="finish"?.82:2.4)))}const n=t&&s?2.4-s:a>2.49?2.4+3-a:-1,q=B.matches?0:(window.RidgeControls?.options.flare??100)*.01,v=q>0&&n>=0&&n<2.91&&!c.blind;if(f.visible=v&&n<2.43,r.visible=v&&c.grounded,!v)return;const u=e.MathUtils.smoothstep,H=u(n,.097,.481)*(1-u(n,2.21,2.89));y.value.set(n,.783*q*H,1-.97*u(n,1.793,2.473),u(n,1.477,2.19)),f.position.copy(c.pos),r.position.copy(c.pos),r.position.y+=.036,d.instanceCount=m.userData.pass51?.slow?38:84}return{draw:P}};
