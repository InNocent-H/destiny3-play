"use strict";window.Maison39=(()=>{function w(l){const c=document.createElement("canvas");c.width=c.height=1024;const t=c.getContext("2d",{alpha:!1});t.fillStyle="#000",t.fillRect(0,0,1024,1024);const C=(a,e,n)=>{t.lineWidth=e,t.strokeStyle=n,t.stroke(a)},b=(a,e=1)=>{const n=new Path2D(a);t.fillStyle="rgb("+Math.round(219*e)+",0,0)",t.fill(n),C(n,4,"#00b000")},p=(a,e=5)=>C(new Path2D(a),e,"#00c300"),r=(a,e,n)=>{const m=new Path2D;m.ellipse(a,e,n,n*1.15,0,0,Math.PI*2),t.fillStyle="#2030f1",t.fill(m)};t.lineCap=t.lineJoin="round",t.globalCompositeOperation="lighter",t.translate(512,0);for(const a of[-1,1]){t.save(),t.scale(a,1),b("M 34 347 C 89 259 209 278 215 387 C 217 448 129 486 174 533 Q 218 569 315 496 L 368 464 Q 379 575 246 629 C 162 666 66 594 83 531 C 111 445 219 406 159 348 Q 139 338 113 361 Q 87 377 57 346 Z"),p("M 75 341 Q 103 301 155 316 M 190 366 C 196 416 130 457 122 514 S 142 603 189 612",6),r(108,334,7),p("M 64 346 L 19 370 L 54 342 M 47 341 L 16 361");for(let e=0;e<5;e++){t.save(),t.translate(147+e*21,562+e*14),t.rotate(.032-e*.064);const n=170-e*16;b("M 0 1 Q 42 -52 "+n+" -90 C "+(n-29)+" -13 58 17 0 1 Z",.67),p("M 9 0 Q 78 -15 "+(n-30)+" -63",3),t.restore()}p("M 0 131 C 89 84 131 116 178 170 S 310 317 417 225 S 484 80 429 117 C 415 126 412 158 437 161",8),p("M 1 178 C 181 35 209 371 411 252 C 526 189 461 355 419 389 C 395 414 368 423 332 434",3.5);for(let e=0;e<7;e++)t.save(),t.translate(465-e*14,246+e*37),t.rotate(1.14-.46*Math.sin(e*.66)),b("M 0 0 C -14 36 -46 56 -64 10 Q -22 8 0 0",.74),r(-78,11,5.5),t.restore();p("M 0 781 C 59 773 114 726 157 697 C 236 646 293 663 321 715 C 359 775 289 822 263 791 Q 235 749 275 745",9),p("M 0 813 Q 65 799 153 737 T 265 708 M 346 734 C 471 707 476 800 420 843 S 272 897 231 918 S 155 1005 0 1023",4);for(let e=0;e<15;e++)r(27*e+32,887-81*Math.cos(e*.347),e%2===0?4:7);t.restore()}for(const[a,e,n]of[[0,219,.87],[0,683,1],[0,911,.83],[-357,331,1.1],[357,331,1.1]]){t.save(),t.translate(a,e),t.scale(n,n);for(let m=0;m<8;m++)b("M 0 -5 C -24 -31 -15 -49 0 -73 Q 29 -39 0 -5 Z",.81),p("M 0 -12 L 0 -52",2),t.rotate(Math.PI/4);r(0,0,13),t.restore()}for(const a of[18,34,52,1020])p("M -512 "+a+" H 512",a===34?9:3);for(let a=-17;a<=17;a++)r(a*30,79+11*Math.cos(a*1.04),4.6);const u=new l.CanvasTexture(c);return u.flipY=!1,u.wrapS=u.wrapT=l.RepeatWrapping,u.anisotropy=4,u.needsUpdate=!0,{value:u}}function y({T:l,lib:h,lens:c,repeat:t,scene:C,asset:b,group:p}){c.built(h,8.8,13.7,"Cabinet39","Cabinet39","CabinetBack39"),c.built(h,6.4,11.6,"Entracte39","Entracte39","Entracte39Far"),c.built(h,6.1,11.6,"Chagrin39","Chagrin39","Chagrin39Far"),c.built(h,6.4,12.3,"Rake39","Rake39","RakeLow39");const r={Loge:[],Stalls:[],StallsFar:[],Cabinet39:[],Rake39:[],Entracte39:[],Chagrin39:[]},u=Math.PI/18,a=(s,f,o,g=1,i=0)=>[f*Math.sin(s),o,f*Math.cos(s),Math.PI+s+i,g];let e=99229;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}for(let s=0;s<36;s++){const f=u*s;if(!(Math.cos(f)<-.79)){for(let o=0;o<3;o++){const g=36.7+o*.85,i=a(f,g,1.8+o*5.16,1.01+o*.02);r.Loge.push(i),o<2&&r.Cabinet39.push(i);const v=(s*17+o*23)%11;(o<2||v<5)&&r[o===2||v<3?"Chagrin39":"Entracte39"].push(i);for(let d=-4;d<=4;d++){if(o===2&&v>8&&d<2||n()<.048)continue;const x=f+d*.01745;r.StallsFar.push(a(x,g+.85,3.06+o*5.16,.97,-.043+.086*n()))}}r.Rake39.push(a(f,34,0));for(let o=-4;o<=4;o++){const g=f+o*.01698;for(let i=0;i<3;i++){if(s===3&&i===1&&o>1||s===31&&i===0&&o<0&&o>-4||n()<.022)continue;const d=n()<.042&&i!==0;r.Stalls.push(a(g,33+i+(d?.137:0),.35+i*.46,.905,d?-.39+.91*n():-.024+.048*n()))}}}}for(const[s,f]of Object.entries(r))t(s,f);const m={value:new l.Vector4(0,0,0,0)};return m.silk39=w(l),{frame:m,animate(s,f,o,g){const i=m.value,v=s.time<i.x||s.time===0,d=s.mode==="end"?l.MathUtils.smootherstep(s.ending,.44,3.1):0,x=(g?.63:1)*(1-.48*o);i.set(s.time,v?x:l.MathUtils.damp(i.y,x,3.14,f),o,d)}}}function M(l,h){l.uniforms.maison39=h,l.uniforms.silk39=h.silk39;const c=`uniform vec4 maison39; varying vec4 promenade39;
`;l.vertexShader=c+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      promenade39=vec4(0.);
      #ifdef USE_INSTANCING
        vec3 centre39=instanceMatrix[3].xyz;
        if(dot(centre39.xz,centre39.xz)>1024.&&centre39.y<17.3){
          vec3 local39=(instanceMatrix*vec4(transformed,1.)).xyz;
          float r39=length(local39.xz);
          float tier39=floor((centre39.y-1.71)*.19379);
          float cell39=floor(atan(centre39.x,centre39.z)*5.729578+.5);
          float unit39=fract(sin(2.36*cell39+.813*tier39)*29.7767);
          float select39=step(.315,unit39);
          float haze39=.893+.084*sin(1.942*maison39.x+unit39*25.)+.021*sin(12.41*maison39.x+cell39);
          float curtain39=1.-smoothstep(.01+unit39*.56,.413+unit39*.566,maison39.w);
          float dim39=maison39.y*curtain39*(.14+.86*select39*haze39);
          float warmth39=.51+.45*cos(2.78*cell39+3.25*tier39);
          float depth39=smoothstep(34.,39.,r39);
          float beam39=.32+.68*smoothstep(1.93,2.97,p17.y)*(1.-smoothstep(3.11,4.97,p17.y));
          float bounce39=beam39*depth39*dim39;
          promenade39=vec4(bounce39,dim39,warmth39,1.);
        }
      #else
        vec3 anchor39=modelMatrix[3].xyz;
        float rig39=step(-32.95,anchor39.z)*step(anchor39.z,-20.031)
                    *step(abs(anchor39.x),10.13)*step(anchor39.y,21.06);
        promenade39.w=-rig39;
      #endif`),l.fragmentShader=c+`uniform sampler2D silk39;
`+l.fragmentShader.replace("float damp38=spill38*light38;",`
      if(family17==10.&&scene38<.5){
        float top39=step(.177,tint17.r);
        float panel39=1.-smoothstep(-.129,-.022,p17.y);
        float v39=(.06-p17.y)/mix(2.609,1.867,top39);
        float a39=atan(p17.x,p17.z+.47)-mix(.211,-.214,top39)*v39-.061*sin(v39*3.4);
        // The extra 5 mm of bias along the hem makes it possible to
        // cut the pattern into a narrower section, keeping the neck seam.
        vec2 cut39=vec2(.5+1.548*a39,v39*1.113-.063);
        vec2 tile39=vec2(.537*p17.x+.182*p17.z,.37*p17.y+.144*p17.z);
        vec2 uv39=mix(tile39,cut39,panel39);
        vec3 silk39a=texture2D(silk39,uv39).rgb;
        float sewn39=mix(.514,1.,panel39)*(1.-smoothstep(.048,.326,length(fwidth(uv39))));
        float gold39=clamp(sewn39*silk39a.g,0.,1.);
        float satin39=sewn39*silk39a.r;
        float beads39=sewn39*silk39a.b;
        vec3 shade39=vec3(.016,.009,.014);
        vec3 antique39=vec3(.439,.203,.078)*(.672+.556*metal17.g);
        vec3 ivory39=vec3(.643,.492,.235);
        vec3 cloth39=mix(diffuseColor.rgb,shade39,.318*satin39)+vec3(.044,.006,.01)*satin39;
        cloth39+=.27*tint17.rgb*satin39*pow(max(.0,rim17),1.68);
        cloth39=mix(mix(cloth39,antique39,gold39*.906),ivory39,beads39);
        glaze38*=cloth39/max(vec3(.002),diffuseColor.rgb);
        diffuseColor.rgb=cloth39;
        gloss17-=.246*gold39+.128*beads39+.114*satin39;
        smooth38+=.574*gold39+.216*beads39;
        relief38+=.0032*gold39+.0057*beads39+.0011*satin39;
      }
      float damp38=spill38*light38;`).replace("#include <emissivemap_fragment>",`
        if(scene38<.5&&promenade39.w>.5){
          vec3 temp39=mix(vec3(.358,.455,.682),vec3(1.,.487,.198),promenade39.z);
          float fall39=promenade39.x;
          float window39=promenade39.y;
          if(family17==21.){
            vec2 pos39=abs(p17.xy-vec2(0.,3.074));
            float border39=smoothstep(.0,.17,min(pos39.x-.063,.824-pos39.x));
            float dim39=.58+.34*border39+.296*smoothstep(.25,.39,p17.y-2.91);
            float bands39=.73+.22*cos(39.*pos39.x)+.15*cos(9.87*pos39.y);
            float int39=(.147+.52*window39)*(.63+.49*patina.r)*bands39*dim39;
            light17+=temp39*int39;
            diffuseColor.rgb*=.246+.19*window39;
          }else{
            float surface39=.169+.81*max(0.,abs(normal38.x))+.27*rim17;
            light17+=temp39*(.013+(.039+1.189*diffuseColor.rgb)*surface39*fall39);
            diffuseColor.rgb*=.56+.36*smoothstep(.03,.98,promenade39.z)+.16*window39;
            if(family17==22.||family17==23.){
              float knot39=sin(24.*p17.y)*.5+.5;
              vec2 damask39=p17.xy*vec2(5.875,3.3);
              float fade39=1.-smoothstep(.063,.972,length(fwidth(damask39)));
              vec2 heart39=fract(damask39)-.5;
              float petal39=.241+.129*cos(4.*atan(heart39.x,heart39.y)+p17.y*.22);
              float ornament39=fade39*(1.-smoothstep(.016,.083,abs(length(heart39)-petal39)));
              float band39=1.-smoothstep(.03,.122,abs(p17.y-1.49));
              vec3 edge39=vec3(.229,.062,.049)*pow(max(0.,rim17),2.16);
              if(family17==23.)edge39=edge39.bgr*vec3(.63,1.,.58);
              diffuseColor.rgb+=vec3(.18,.091,.058)*(.31*ornament39+.92*knot39*band39)+edge39;
              light17+=edge39*.061+.119*diffuseColor.rgb*window39;
            }
          }
        }
        #include <emissivemap_fragment>`).replace("#include <opaque_fragment>",`
      if(scene38<.5&&promenade39.w<-.5){
        float cold39=smoothstep(.0,.193,maison39.z);
        outgoingLight*=mix(vec3(1.),vec3(.136,.164,.23),cold39);
      }
      #include <opaque_fragment>`)}return{build:y,shade:M}})();
