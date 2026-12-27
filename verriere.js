"use strict";window.Verriere39=(()=>{const S=5.818181818181818;function R(d,p){const t=p.attributes.position,u=p.index,c=new Uint8Array(768*768*4);for(let f=0;f<768;f++)for(let o=0;o<768;o++){const e=(o+.5-384)/S,n=(f+.5-768*.5)/S,h=(e-9.93)**2+(n+17.4)**2,r=(f*768+o)*4,v=1-d.MathUtils.smoothstep(h,35.2*35.2,37.6*37.6);c[r]=138*v,c[r+1]=169*v,c[r+2]=229*v,c[r+3]=e*e+n*n<36.5*36.5?255:0}let M=97;function y(){return((M=Math.imul(M,1664525)+1013904223|0)>>>0)/4294967296}function i(f,o,e){const n=new Float32Array(t.count),h=new Float32Array(t.count);for(let r=0;r<t.count;r++)n[r]=(t.getX(r)-f*t.getY(r))*S+768*.5,h[r]=(t.getZ(r)-o*t.getY(r))*S+768*.5;for(let r=0;r<u.count;r+=3){const g=u.getX(r),v=u.getX(r+1),a=u.getX(r+2),s=n[g],m=h[g],x=n[v],b=h[v],w=n[a],z=h[a],X=Math.max(0,Math.floor(Math.min(s,x,w))),G=Math.min(767,Math.ceil(Math.max(s,x,w))),I=Math.max(0,Math.floor(Math.min(m,b,z))),W=Math.min(767,Math.ceil(Math.max(m,b,z))),F=(x-s)*(z-m)>(w-s)*(b-m)?1:-1,Z=y(),k=y();for(let C=I;C<=W;C++)for(let L=X;L<=G;L++){const j=L+.5,P=C+.5;if(((x-s)*(P-m)-(b-m)*(j-s))*F<-.0157||((w-x)*(P-b)-(z-b)*(j-x))*F<-.0157||((s-w)*(P-z)-(m-z)*(j-w))*F<-.0157)continue;const Q=4*(768*C+L);e?c[Q+3]=0:(c[Q]=12+Z*34*k,c[Q+1]=10+Z*17,c[Q+2]=23+47*Z*(1-k))}}}i(-.375,.65625,!1),i(0,0,!0);const l=new d.DataTexture(c,768,768,d.RGBAFormat);return l.generateMipmaps=!0,l.minFilter=d.LinearMipmapLinearFilter,l.magFilter=d.LinearFilter,l.needsUpdate=!0,l.name="Verrière • lumière et pluie",l}function A(d){const p=document.createElement("canvas");p.width=768,p.height=3072;const t=p.getContext("2d"),u="#142331",c="#bb8253",M="#306084";t.lineJoin=t.lineCap="round",t.translate(384,0);const y=t.createLinearGradient(0,0,0,3072);for(const[o,e]of[[0,"#402942"],[.161,"#b5684a"],[.367,"#4c4673"],[.52,"#2f536b"],[.788,"#213651"],[1,"#442943"]])y.addColorStop(o,e);t.fillStyle=y,t.fillRect(-384,0,768,3072);function i(o,e="",n=5){typeof o=="string"&&(o=new Path2D(o)),e&&(t.fillStyle=e,t.fill(o)),n&&(t.lineWidth=n,t.strokeStyle=u,t.stroke(o),n>=8&&(t.lineWidth=1.4,t.strokeStyle="#af8360",t.stroke(o)))}function l(o,e,n,h,r=6){const g=new Path2D;g.arc(o,e,n,0,Math.PI*2),i(g,h,r)}for(let o=-4;o<=4;o++)i("M0 493 L"+o*122+" 0","",4);for(const o of[477,339,277,217,201,183])l(0,608,o,null,o===217?11:6);l(0,608,157,"#c9874c",12),l(0,608,134,"#ebc990",6),i("M 90 501 C -163 578 14 799 114 669 C 4 815 -164 694 -129 583 Q -89 444 90 501 Z","#993a42");for(const o of[14,22]){t.save(),t.translate(0,608);for(let e=0;e<o;e++){t.rotate(Math.PI*2/o);const n=o===14?249:397;i("M0 "+(n-42)+" Q38 "+n+" 0 "+(n+47)+" Q-38 "+n+" 0 "+(n-42)+"Z",e%2?"#bd6b4f":"#698790",6)}t.restore()}for(let o=0;o<13;o++){const e=857+o*144;i("M-379 "+e+" Q0 "+(e+357)+" 379 "+e,"",5)}for(let o=0;o<2;o++){t.save(),o&&t.scale(-1,1),i("M15 1858 C310 1700 -21 1045 198 810 Q429 1207 369 1776 C329 2008 177 2237 0 2335 Q114 2122 15 1858Z","#294353",12);for(let e=0;e<4;e++){const n=1028+e*159;i("M350 "+(n-7)+" Q159 "+(n+205)+" 318 "+(n+435)+" Q382 "+(n+211)+" 350 "+(n-7)+"Z",e%2?"#557882":"#8f5447")}i("M 5 1771 C 193 1538 374 1687 163 1434 C 37 1283 231 1113 164 982 Q255 1023 255 1141 C 248 1313 70 1262 272 1498 Q406 1681 214 1819 Z","#c9aa86",9),i("M163 980 L134 911 L217 993 Z","#bc6634",5),l(197,1045,14,u,3);for(let e=0;e<7;e++)t.save(),t.translate(17+e*25,1822+e*27),t.rotate(-.217+e*.05),i("M0 0 Q -18 -228 161 -407 Q 179 -114 0 0Z",["#bb9576","#897981","#cd8357","#5f8491"][e%4],6),i("M0 0 L 125 -314","",3),t.restore();for(let e=0;e<7;e++)t.save(),t.translate(0,1908+e*124),i("M0 0 Q 80 152 283 189 Q51 219 0 0Z",e%2?"#994452":M),t.restore();i("M0 2833 C226 2632 294 2547 331 2084 L318 2882 Z","#985251",12),i("M0 2811 L177 2558 L163 2887Z","#d58845");for(let e=0;e<4;e++)t.fillStyle=[u,c,u,"#b56041"][e],t.fillRect(381-9*e,0,10,3072);for(let e=0;e<40;e++)l(336,39+e*77,14,c,4);t.restore()}for(let o=1;o<14;o++){const e=3072*(1-o/14);t.fillStyle=u,t.fillRect(-380,e-4,760,8),t.fillStyle="#b19c82",t.fillRect(-380,e-2,760,1)}for(const o of[-128,128])t.fillStyle=u,t.fillRect(o-3,0,6,3072);for(const o of[46,2819,3004])for(let e=-4;e<=4;e++)l(74*e,o,23,c,9);const f=new d.CanvasTexture(p);return f.name="Les cygnes de la dernière nuit",f.wrapS=d.RepeatWrapping,f.anisotropy=6,f.colorSpace=d.SRGBColorSpace,f}function D({T:d,asset:p,scene:t,repeat:u,grain:c,clock:M,frame:y}){const i=p("Calotte39",t);i.castShadow=i.receiveShadow=!1,i.renderOrder=-3;const l=R(d,i.geometry),f=new d.ShaderMaterial({transparent:!0,side:d.DoubleSide,depthWrite:!1,uniforms:{wash39:{value:A(d)},noise39:{value:c},cycle39:y,t39:M},vertexShader:`varying vec3 pos39;
        void main(){
          pos39=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`varying vec3 pos39;
        uniform sampler2D wash39,noise39;
        uniform vec4 cycle39;
        uniform float t39;
        void main(){
          float r=length(pos39.xz);
          vec2 coord=vec2(5.72957795*atan(pos39.x,pos39.z),(37.-r)/27.59);
          vec2 dx=dFdx(coord),dy=dFdy(coord);
          if(abs(dx.x)>18.)dx.x-=sign(dx.x)*36.;
          if(abs(dy.x)>18.)dy.x-=sign(dy.x)*36.;
          vec3 sheet=textureGrad(wash39,coord,dx,dy).rgb;
          vec3 stain=texture2D(noise39,pos39.xz*.144).rgb;
          vec3 coarse=texture2D(noise39,pos39.xz*.036).rgb;
          vec3 normal39=normalize(vec3(.01616*pos39.x,1.,.01616*pos39.z));
          vec3 view=normalize(pos39-cameraPosition);
          float rim=1.-abs(dot(normal39,view));
          float day=1.-cycle39.z*.65;
          float fog=mix(.74,.29,cycle39.z);
          float sky=pow(max(0.,dot(normalize(vec3(-.32,.56,-1.)),view)),3.);
          float fire=pow(max(0.,dot(normalize(vec3(.47,.52,-1.)),view)),41.);
          float through=smoothstep(.004,.194,dot(sheet,vec3(.26,.39,.35)));
          float dull=mix(.88,.44,through)+.113*coarse.b;
          float glint=(.5+.84*stain.b+.091*stain.r)*(1.+rim*.84);
          vec3 tint=sheet*(.571+.64*sky*day+.071*fire);
          vec3 film=mix(vec3(.053,.063,.137),vec3(.173,.121,.137),fog)*(.66+rim*.41);
          tint*=glint;
          tint+=film*(.242+coarse.b*.51+.29*through);
          tint=mix(tint,tint*vec3(.427,.61,.99),cycle39.z*.91);
          gl_FragColor=vec4(tint,clamp(dull,.2,.969));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});f.forceSinglePass=!0,i.material=f;const o=Math.PI*2,e=o/36,n=p("Aureole39",t,0,36.814,0);n.castShadow=!1;const h={Arbalete39:[],Sheared39:[],Lune39:[],Flambeau39:[]},r=new Set([3,11,16,17,18,19,20,27,35]),g=(a,s,m,x=1)=>[Math.sin(a)*s,m,Math.cos(a)*s,Math.PI+a,x],v=a=>37.538-.00808*a*a;for(let a=0;a<36;a++){const s=a*e,m=a===10||a===27;if(h[m?"Sheared39":"Arbalete39"].push(g(s,29,26)),r.has(a)||h.Lune39.push(g(s+e/2,37,17.4,1.039)),a%3||m||a===18)continue;const x=a%2?29:24.246;h.Flambeau39.push(g(s,x,v(x)-.388,1.26+a%2*.25))}for(const[a,s]of Object.entries(h))u(a,s);return{projection:l,glass:i,crown:n}}return{erect:D}})();
