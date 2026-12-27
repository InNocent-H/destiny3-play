window.A17Foyer=function({T:n,scene:p,renderer:t,props:s,advance:_,restore:C,draw:g}){const y=matchMedia("(prefers-reduced-motion: reduce)"),w=t.capabilities.isWebGL2&&t.extensions.has("EXT_color_buffer_float");let o=null,c=null,r=null,D=!1,m=0,u=0,d=0,v=!1;const x=new n.Vector2,z=new n.OrthographicCamera(-1,1,1,-1,0,1);function S(){o=new n.WebGLRenderTarget(1,1,{type:n.HalfFloatType,depthBuffer:!0,stencilBuffer:!1,depthTexture:new n.DepthTexture(1,1,n.UnsignedIntType)}),o.texture.generateMipmaps=!1;const a=new n.ShaderMaterial({uniforms:{colour:{value:o.texture},distanceMap:{value:o.depthTexture},pixel:{value:new n.Vector2}},depthWrite:!0,depthTest:!0,depthFunc:n.AlwaysDepth,vertexShader:`
        varying vec2 screen;
        void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
      `,fragmentShader:`
        uniform sampler2D colour,distanceMap;
        uniform vec2 pixel;
        varying vec2 screen;
        void main(){
          // Preserve the depth at the centre of each sample. A far carriage
          // can then disappear behind the scalloped roof and its finials.
          float z=texture2D(distanceMap,screen).r;
          gl_FragDepth=z;
          vec3 c=texture2D(colour,screen).rgb;
          // The focus pull is very short, just enough to soften specular
          // aliasing along the strings of bulbs and the enamel mouldings.
          vec2 p=pixel*(.57+.38*smoothstep(.981,.997,z));
          vec3 halo=texture2D(colour,screen+p*vec2(.916,.401)).rgb;
          halo+=texture2D(colour,screen-p*vec2(.916,.401)).rgb;
          halo+=texture2D(colour,screen+p*vec2(-.401,.916)).rgb;
          halo+=texture2D(colour,screen-p*vec2(-.401,.916)).rgb;
          c=mix(c,halo*.25,.424);
          gl_FragColor=vec4(max(vec3(0.),c),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});c=new n.Mesh(new n.PlaneGeometry(2,2),a),c.frustumCulled=!1,r=new n.Scene,r.matrixWorldAutoUpdate=!1,r.environment=p.environment,r.fog=p.fog,p.traverseVisible(e=>{e.isLight&&r.children.push(e)}),r.children.push(...s)}function A(a){t.getDrawingBufferSize(x),o.setSize(Math.max(1,x.x),Math.max(1,x.y)),c.material.uniforms.pixel.value.set(1/o.width,1/o.height);const e=s.map(i=>i.visible),l=t.getRenderTarget();try{for(const i of s)i.visible=!1;t.setRenderTarget(o),g(a)}finally{t.setRenderTarget(l);for(let i=0;i<s.length;i++)s[i].visible=e[i]}}function F(a){const e=t.shadowMap,l=e.autoUpdate,i=e.needsUpdate,h=t.autoClear;try{_(m);for(const f of s)f.visible&&f.updateWorldMatrix(!0,!0);e.autoUpdate=e.needsUpdate=!1,t.autoClear=!0,t.render(c,z),t.autoClear=!1,t.render(r,a)}finally{t.autoClear=h,e.autoUpdate=l,e.needsUpdate=i}}function b(){o&&(C(),o.dispose(),c?.geometry.dispose(),c?.material.dispose(),r&&(r.children.length=0),o=r=c=null,m=u=d=0,v=!1)}function W(a,e,l,i,h){if(!w||D||y.matches||!h.hdr||h.mode==="fast"){const M=v;b(),(l||M)&&g(a);return}if(!l&&(document.hidden||i)){u=0;return}const f=!o;if(!f&&!l&&e<d)return;u>0&&(m+=Math.max(0,Math.min(.093,(e-u)*.001)));const U=1e3/(h.slow?16:24);d=e+U-Math.min(U*.7,Math.max(0,e-d))*(u>0?1:0),u=e;try{f&&S(),(f||l)&&A(a),F(a),v=!0}catch(M){D=!0,b(),console.warn("A17 foyer",M),g(a)}}function R(a){return w&&!y.matches&&a.hdr&&a.mode!=="fast"?s:null}return{render:W,close:b,moving:R}};
