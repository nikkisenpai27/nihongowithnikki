(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,71711,e=>{"use strict";let r={SIM_RESOLUTION:128,DYE_RESOLUTION:1024,DENSITY_DISSIPATION:1.2,VELOCITY_DISSIPATION:1.2,PRESSURE:.25,PRESSURE_ITERATIONS:20,CURL:0,SPLAT_RADIUS:.15,SPLAT_FORCE:6e3,SHADING:!0,COLORFUL:!0,COLOR_UPDATE_SPEED:10,PAUSED:!1,TRANSPARENT:!0,BACK_COLOR:{r:255,g:255,b:255},BLOOM:!1,BLOOM_ITERATIONS:8,BLOOM_RESOLUTION:256,BLOOM_INTENSITY:.8,BLOOM_THRESHOLD:.6,BLOOM_SOFT_KNEE:.7,SUNRAYS:!0,SUNRAYS_RESOLUTION:196,SUNRAYS_WEIGHT:1,RANDOM_COLORS:!0,SPLAT_HUE:0};function t(e,i={}){let o,n,a={...r,...i.config},u=i.autoSplatMs??2600,l=i.autoSplatStrength??.55,v=e=>Math.floor(e*(window.devicePixelRatio||1));function f(){let r=v(e.clientWidth),t=v(e.clientHeight);return(e.width!==r||e.height!==t)&&(e.width=r,e.height=t,!0)}f();let c={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1},m=e.getContext("webgl2",c),s=!!m;if(m||(m=e.getContext("webgl",c)??e.getContext("experimental-webgl",c)),!m)return{destroy(){}};let d=m,T=null,h=null;s?(d.getExtension("EXT_color_buffer_float"),h=d.getExtension("OES_texture_float_linear")):(T=d.getExtension("OES_texture_half_float"),h=d.getExtension("OES_texture_half_float_linear"));let E=s?d.HALF_FLOAT:T?T.HALF_FLOAT_OES:d.UNSIGNED_BYTE;function x(e,r,t){var i,o,n;let a,u;if(i=e,o=r,n=t,a=d.createTexture(),d.bindTexture(d.TEXTURE_2D,a),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.NEAREST),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.NEAREST),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.texImage2D(d.TEXTURE_2D,0,i,4,4,0,o,n,null),u=d.createFramebuffer(),d.bindFramebuffer(d.FRAMEBUFFER,u),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,a,0),d.checkFramebufferStatus(d.FRAMEBUFFER)!==d.FRAMEBUFFER_COMPLETE){if(s){if(e===d.R16F)return x(d.RG16F,d.RG,t);if(e===d.RG16F)return x(d.RGBA16F,d.RGBA,t)}return null}return{internalFormat:e,format:r}}let g=s?x(d.RGBA16F,d.RGBA,E):x(d.RGBA,d.RGBA,E),R=s?x(d.RG16F,d.RG,E):g,S=s?x(d.R16F,d.RED,E):g;if(!g||!R||!S)return{destroy(){}};let p=!!h;function D(e,r){let t=d.createProgram();return d.attachShader(t,e),d.attachShader(t,r),d.linkProgram(t),d.getProgramParameter(t,d.LINK_STATUS)||console.warn("fluid:",d.getProgramInfoLog(t)),t}function _(e){let r={},t=d.getProgramParameter(e,d.ACTIVE_UNIFORMS);for(let i=0;i<t;i++){let t=d.getActiveUniform(e,i);t&&(r[t.name]=d.getUniformLocation(e,t.name))}return r}function A(e,r,t){let i=r;t&&(i=t.map(e=>`#define ${e}
`).join("")+r);let o=d.createShader(e);return d.shaderSource(o,i),d.compileShader(o),d.getShaderParameter(o,d.COMPILE_STATUS)||console.warn("fluid:",d.getShaderInfoLog(o)),o}/Mobi|Android/i.test(navigator.userAgent)&&(a.DYE_RESOLUTION=512),p||(a.DYE_RESOLUTION=512,a.SHADING=!1,a.BLOOM=!1,a.SUNRAYS=!1);let U=A(d.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),y=A(d.VERTEX_SHADER,`
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        float offset = 1.33333333;
        vL = vUv - texelSize * offset;
        vR = vUv + texelSize * offset;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),L=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;
        sum += texture2D(uTexture, vL) * 0.35294117;
        sum += texture2D(uTexture, vR) * 0.35294117;
        gl_FragColor = sum;
    }
`),O=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`),F=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`),w=A(d.FRAGMENT_SHADER,`
    precision mediump float;

    uniform vec4 color;

    void main () {
        gl_FragColor = color;
    }
`),b=`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform sampler2D uBloom;
    uniform sampler2D uSunrays;
    uniform sampler2D uDithering;
    uniform vec2 ditherScale;
    uniform vec2 texelSize;

    vec3 linearToGamma (vec3 color) {
        color = max(color, vec3(0));
        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
    }

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;

    #ifdef SHADING
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
        c *= diffuse;
    #endif

    #ifdef BLOOM
        vec3 bloom = texture2D(uBloom, vUv).rgb;
    #endif

    #ifdef SUNRAYS
        float sunrays = texture2D(uSunrays, vUv).r;
        c *= sunrays;
    #ifdef BLOOM
        bloom *= sunrays;
    #endif
    #endif

    #ifdef BLOOM
        float noise = texture2D(uDithering, vUv * ditherScale).r;
        noise = noise * 2.0 - 1.0;
        bloom += noise / 255.0;
        bloom = linearToGamma(bloom);
        c += bloom;
    #endif

        float a = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c, a);
    }
`,N=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec3 curve;
    uniform float threshold;

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        float br = max(c.r, max(c.g, c.b));
        float rq = clamp(br - curve.x, 0.0, curve.y);
        rq = curve.z * rq * rq;
        c *= max(rq, br - threshold) / max(br, 0.0001);
        gl_FragColor = vec4(c, 0.0);
    }
`),B=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum;
    }
`),I=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform float intensity;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum * intensity;
    }
`),P=A(d.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        vec4 c = texture2D(uTexture, vUv);
        float br = max(c.r, max(c.g, c.b));
        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);
        gl_FragColor = c;
    }
`),M=A(d.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float weight;

    #define ITERATIONS 16

    void main () {
        float Density = 0.3;
        float Decay = 0.95;
        float Exposure = 0.7;

        vec2 coord = vUv;
        vec2 dir = vUv - 0.5;

        dir *= 1.0 / float(ITERATIONS) * Density;
        float illuminationDecay = 1.0;

        float color = texture2D(uTexture, vUv).a;

        for (int i = 0; i < ITERATIONS; i++)
        {
            coord -= dir;
            float col = texture2D(uTexture, coord).a;
            color += col * illuminationDecay * weight;
            illuminationDecay *= Decay;
        }

        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);
    }
`),C=A(d.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
    }
`),X=A(d.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;

        vec2 iuv = floor(st);
        vec2 fuv = fract(st);

        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main () {
    #ifdef MANUAL_FILTERING
        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
        vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
    #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
    }`,p?void 0:["MANUAL_FILTERING"]),z=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;

        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }

        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`),Y=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
`),G=A(d.FRAGMENT_SHADER,`
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;

        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;

        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),H=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`),V=A(d.FRAGMENT_SHADER,`
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`),W=(d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),d.STATIC_DRAW),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),d.STATIC_DRAW),d.vertexAttribPointer(0,2,d.FLOAT,!1,0,0),d.enableVertexAttribArray(0),(e,r=!1)=>{null==e?(d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight),d.bindFramebuffer(d.FRAMEBUFFER,null)):(d.viewport(0,0,e.width,e.height),d.bindFramebuffer(d.FRAMEBUFFER,e.fbo)),r&&(d.clearColor(0,0,0,1),d.clear(d.COLOR_BUFFER_BIT)),d.drawElements(d.TRIANGLES,6,d.UNSIGNED_SHORT,0)});class K{uniforms;program;constructor(e,r){this.program=D(e,r),this.uniforms=_(this.program)}bind(){d.useProgram(this.program)}}let k=new K(y,L),q=new K(U,O),j=new K(U,F),$=new K(U,w),J=new K(U,N),Q=new K(U,B),Z=new K(U,I),ee=new K(U,P),er=new K(U,M),et=new K(U,C),ei=new K(U,X),eo=new K(U,z),en=new K(U,Y),ea=new K(U,G),eu=new K(U,H),el=new K(U,V),ev=new class{vertexShader;fragmentShaderSource;programs={};activeProgram=null;uniforms={};constructor(e,r){this.vertexShader=e,this.fragmentShaderSource=r}setKeywords(e){let r=0;for(let t=0;t<e.length;t++)r+=function(e){if(0===e.length)return 0;let r=0;for(let t=0;t<e.length;t++)r=(r<<5)-r+e.charCodeAt(t)|0;return r}(e[t]);let t=this.programs[r];if(null==t){let i=A(d.FRAGMENT_SHADER,this.fragmentShaderSource,e);t=D(this.vertexShader,i),this.programs[r]=t}t!==this.activeProgram&&(this.uniforms=_(t),this.activeProgram=t)}bind(){d.useProgram(this.activeProgram)}}(U,b),ef=(o=d.createTexture(),d.bindTexture(d.TEXTURE_2D,o),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.REPEAT),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.REPEAT),d.texImage2D(d.TEXTURE_2D,0,d.RGB,1,1,0,d.RGB,d.UNSIGNED_BYTE,new Uint8Array([255,255,255])),{texture:o,width:1,height:1}),ec=null,em=null,es=null,ed=null,eT=null,eh=null,eE=[],ex=null,eg=null;function eR(e,r,t,i,o,n){d.activeTexture(d.TEXTURE0);let a=d.createTexture();d.bindTexture(d.TEXTURE_2D,a),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,n),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,n),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.texImage2D(d.TEXTURE_2D,0,t,e,r,0,i,o,null);let u=d.createFramebuffer();return d.bindFramebuffer(d.FRAMEBUFFER,u),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,a,0),d.viewport(0,0,e,r),d.clear(d.COLOR_BUFFER_BIT),{texture:a,fbo:u,width:e,height:r,texelSizeX:1/e,texelSizeY:1/r,attach:e=>(d.activeTexture(d.TEXTURE0+e),d.bindTexture(d.TEXTURE_2D,a),e)}}function eS(e,r,t,i,o,n){let a=eR(e,r,t,i,o,n),u=eR(e,r,t,i,o,n);return{width:e,height:r,texelSizeX:a.texelSizeX,texelSizeY:a.texelSizeY,get read(){return a},set read(value){a=value},get write(){return u},set write(value){u=value},swap(){let e=a;a=u,u=e}}}function ep(e,r,t,i,o,n,a){var u;let l;return e.width===r&&e.height===t?e:(u=e.read,l=eR(r,t,i,o,n,a),q.bind(),d.uniform1i(q.uniforms.uTexture,u.attach(0)),W(l),e.read=l,e.write=eR(r,t,i,o,n,a),e.width=r,e.height=t,e.texelSizeX=1/r,e.texelSizeY=1/t,e)}function eD(){let e,r,t=eY(a.SIM_RESOLUTION),i=eY(a.DYE_RESOLUTION),o=p?d.LINEAR:d.NEAREST;d.disable(d.BLEND),ec=null==ec?eS(i.width,i.height,g.internalFormat,g.format,E,o):ep(ec,i.width,i.height,g.internalFormat,g.format,E,o),em=null==em?eS(t.width,t.height,R.internalFormat,R.format,E,o):ep(em,t.width,t.height,R.internalFormat,R.format,E,o),es=eR(t.width,t.height,S.internalFormat,S.format,E,d.NEAREST),ed=eR(t.width,t.height,S.internalFormat,S.format,E,d.NEAREST),eT=eS(t.width,t.height,S.internalFormat,S.format,E,d.NEAREST),function(){let e=eY(a.BLOOM_RESOLUTION),r=p?d.LINEAR:d.NEAREST;eh=eR(e.width,e.height,g.internalFormat,g.format,E,r),eE=[];for(let t=0;t<a.BLOOM_ITERATIONS;t++){let i=e.width>>t+1,o=e.height>>t+1;if(i<2||o<2)break;eE.push(eR(i,o,g.internalFormat,g.format,E,r))}}(),e=eY(a.SUNRAYS_RESOLUTION),r=p?d.LINEAR:d.NEAREST,ex=eR(e.width,e.height,S.internalFormat,S.format,E,r),eg=eR(e.width,e.height,S.internalFormat,S.format,E,r)}let e_=[eU()],eA=[];function eU(){return{id:-1,texcoordX:0,texcoordY:0,prevTexcoordX:0,prevTexcoordY:0,deltaX:0,deltaY:0,down:!1,moved:!1,color:{r:30,g:0,b:300}}}function ey(){if(a.RANDOM_COLORS){let e=eL(Math.random(),1,1);return e.r*=.15,e.g*=.15,e.b*=.15,e}let e=eL(a.SPLAT_HUE,1,1);return e.r*=.15,e.g*=.15,e.b*=.15,e}function eL(e,r,t){let i,o,n,a=Math.floor(6*e),u=6*e-a,l=t*(1-r),v=t*(1-u*r),f=t*(1-(1-u)*r);switch(a%6){case 0:i=t,o=f,n=l;break;case 1:i=v,o=t,n=l;break;case 2:i=l,o=t,n=f;break;case 3:i=l,o=v,n=t;break;case 4:i=f,o=l,n=t;break;default:i=t,o=l,n=v}return{r:i,g:o,b:n}}n=[],a.SHADING&&n.push("SHADING"),a.BLOOM&&n.push("BLOOM"),a.SUNRAYS&&n.push("SUNRAYS"),ev.setKeywords(n),eD(),eB(parseInt(String(20*Math.random()))+5);let eO=Date.now(),eF=0,ew=0,eb=null,eN=!1;function eB(e){for(let r=0;r<e;r++){let e=ey();e.r*=10,e.g*=10,e.b*=10,eI(Math.random(),Math.random(),1e3*(Math.random()-.5),1e3*(Math.random()-.5),e)}}function eI(r,t,i,o,n){var u;let l;et.bind(),d.uniform1i(et.uniforms.uTarget,em.read.attach(0)),d.uniform1f(et.uniforms.aspectRatio,e.width/e.height),d.uniform2f(et.uniforms.point,r,t),d.uniform3f(et.uniforms.color,i,o,0),d.uniform1f(et.uniforms.radius,(u=a.SPLAT_RADIUS/100,(l=e.width/e.height)>1&&(u*=l),u)),W(em.write),em.swap(),d.uniform1i(et.uniforms.uTarget,ec.read.attach(0)),d.uniform3f(et.uniforms.color,n.r,n.g,n.b),W(ec.write),ec.swap()}function eP(r,t,i,o){r.id=t,r.down=!0,r.moved=!1,r.texcoordX=i/e.width,r.texcoordY=1-o/e.height,r.prevTexcoordX=r.texcoordX,r.prevTexcoordY=r.texcoordY,r.deltaX=0,r.deltaY=0,r.color=ey()}!function e(){var r,t,i,o,n,u,l,v;let c,m,s;if(eN)return;let T=(m=Math.min(m=((c=Date.now())-eO)/1e3,.016666),eO=c,m);f()&&eD(),r=T,a.COLORFUL&&(eF+=r*a.COLOR_UPDATE_SPEED)>=1&&(t=eF,eF=0==(s=1)?0:(t-0)%s+0,e_.forEach(e=>{e.color=ey()})),eA.length>0&&eB(eA.pop()),e_.forEach(e=>{var r;let t,i;e.moved&&(e.moved=!1,t=(r=e).deltaX*a.SPLAT_FORCE,i=r.deltaY*a.SPLAT_FORCE,eI(r.texcoordX,r.texcoordY,t,i,r.color))}),a.PAUSED||function(e){d.disable(d.BLEND),en.bind(),d.uniform2f(en.uniforms.texelSize,em.texelSizeX,em.texelSizeY),d.uniform1i(en.uniforms.uVelocity,em.read.attach(0)),W(ed),ea.bind(),d.uniform2f(ea.uniforms.texelSize,em.texelSizeX,em.texelSizeY),d.uniform1i(ea.uniforms.uVelocity,em.read.attach(0)),d.uniform1i(ea.uniforms.uCurl,ed.attach(1)),d.uniform1f(ea.uniforms.curl,a.CURL),d.uniform1f(ea.uniforms.dt,e),W(em.write),em.swap(),eo.bind(),d.uniform2f(eo.uniforms.texelSize,em.texelSizeX,em.texelSizeY),d.uniform1i(eo.uniforms.uVelocity,em.read.attach(0)),W(es),j.bind(),d.uniform1i(j.uniforms.uTexture,eT.read.attach(0)),d.uniform1f(j.uniforms.value,a.PRESSURE),W(eT.write),eT.swap(),eu.bind(),d.uniform2f(eu.uniforms.texelSize,em.texelSizeX,em.texelSizeY),d.uniform1i(eu.uniforms.uDivergence,es.attach(0));for(let e=0;e<a.PRESSURE_ITERATIONS;e++)d.uniform1i(eu.uniforms.uPressure,eT.read.attach(1)),W(eT.write),eT.swap();el.bind(),d.uniform2f(el.uniforms.texelSize,em.texelSizeX,em.texelSizeY),d.uniform1i(el.uniforms.uPressure,eT.read.attach(0)),d.uniform1i(el.uniforms.uVelocity,em.read.attach(1)),W(em.write),em.swap(),ei.bind(),d.uniform2f(ei.uniforms.texelSize,em.texelSizeX,em.texelSizeY),p||d.uniform2f(ei.uniforms.dyeTexelSize,em.texelSizeX,em.texelSizeY);let r=em.read.attach(0);d.uniform1i(ei.uniforms.uVelocity,r),d.uniform1i(ei.uniforms.uSource,r),d.uniform1f(ei.uniforms.dt,e),d.uniform1f(ei.uniforms.dissipation,a.VELOCITY_DISSIPATION),W(em.write),em.swap(),p||d.uniform2f(ei.uniforms.dyeTexelSize,ec.texelSizeX,ec.texelSizeY),d.uniform1i(ei.uniforms.uVelocity,em.read.attach(0)),d.uniform1i(ei.uniforms.uSource,ec.read.attach(1)),d.uniform1f(ei.uniforms.dissipation,a.DENSITY_DISSIPATION),W(ec.write),ec.swap()}(T),a.BLOOM&&function(e,r){if(eE.length<2)return;let t=r;d.disable(d.BLEND),J.bind();let i=a.BLOOM_THRESHOLD*a.BLOOM_SOFT_KNEE+1e-4,o=a.BLOOM_THRESHOLD-i;d.uniform3f(J.uniforms.curve,o,2*i,.25/i),d.uniform1f(J.uniforms.threshold,a.BLOOM_THRESHOLD),d.uniform1i(J.uniforms.uTexture,e.attach(0)),W(t),Q.bind();for(let e=0;e<eE.length;e++){let r=eE[e];d.uniform2f(Q.uniforms.texelSize,t.texelSizeX,t.texelSizeY),d.uniform1i(Q.uniforms.uTexture,t.attach(0)),W(r),t=r}d.blendFunc(d.ONE,d.ONE),d.enable(d.BLEND);for(let e=eE.length-2;e>=0;e--){let r=eE[e];d.uniform2f(Q.uniforms.texelSize,t.texelSizeX,t.texelSizeY),d.uniform1i(Q.uniforms.uTexture,t.attach(0)),d.viewport(0,0,r.width,r.height),W(r),t=r}d.disable(d.BLEND),Z.bind(),d.uniform2f(Z.uniforms.texelSize,t.texelSizeX,t.texelSizeY),d.uniform1i(Z.uniforms.uTexture,t.attach(0)),d.uniform1f(Z.uniforms.intensity,a.BLOOM_INTENSITY),W(r)}(ec.read,eh),a.SUNRAYS&&(i=ec.read,o=ec.write,n=ex,d.disable(d.BLEND),ee.bind(),d.uniform1i(ee.uniforms.uTexture,i.attach(0)),W(o),er.bind(),d.uniform1f(er.uniforms.weight,a.SUNRAYS_WEIGHT),d.uniform1i(er.uniforms.uTexture,o.attach(0)),W(n),function(e,r,t){k.bind();for(let t=0;t<1;t++)d.uniform2f(k.uniforms.texelSize,e.texelSizeX,0),d.uniform1i(k.uniforms.uTexture,e.attach(0)),W(r),d.uniform2f(k.uniforms.texelSize,0,e.texelSizeY),d.uniform1i(k.uniforms.uTexture,r.attach(0)),W(e)}(ex,eg,1)),d.blendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA),d.enable(d.BLEND),a.TRANSPARENT||(l=null,v={r:(u=a.BACK_COLOR).r/255,g:u.g/255,b:u.b/255},$.bind(),d.uniform4f($.uniforms.color,v.r,v.g,v.b,1),W(l)),a.TRANSPARENT&&(d.clearColor(0,0,0,0),d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight),d.clear(d.COLOR_BUFFER_BIT)),function(e){let r=null==e?d.drawingBufferWidth:e.width,t=null==e?d.drawingBufferHeight:e.height;if(ev.bind(),a.SHADING&&d.uniform2f(ev.uniforms.texelSize,1/r,1/t),d.uniform1i(ev.uniforms.uTexture,ec.read.attach(0)),a.BLOOM){var i,o,n;d.uniform1i(ev.uniforms.uBloom,eh.attach(1)),d.uniform1i(ev.uniforms.uDithering,(d.activeTexture(d.TEXTURE0+2),d.bindTexture(d.TEXTURE_2D,ef.texture),2));let e=(i=ef,o=r,n=t,{x:o/i.width,y:n/i.height});d.uniform2f(ev.uniforms.ditherScale,e.x,e.y)}a.SUNRAYS&&d.uniform1i(ev.uniforms.uSunrays,ex.attach(3)),W(e)}(null),ew=requestAnimationFrame(e)}();let eM=(r,t)=>{let i=e.getBoundingClientRect();return{x:v(r-i.left),y:v(t-i.top)}},eC=e=>{let{x:r,y:t}=eM(e.clientX,e.clientY),i=e_.find(r=>r.id===e.pointerId);i||(e_.length<8?(i=eU(),e_.push(i)):i=e_[0]),eP(i,e.pointerId,r,t)},eX=r=>{var t,i,o;let n,a,{x:u,y:l}=eM(r.clientX,r.clientY),v="mouse"===r.pointerType&&0===r.buttons,f=e_.find(e=>e.id===r.pointerId);if(!f){if(!v)return;else if((f=e_.find(e=>-1===e.id))||!(e_.length<8)||(f=eU(),e_.push(f)),!f)return}f.down||eP(f,f.id,u,l),(t=f).prevTexcoordX=t.texcoordX,t.prevTexcoordY=t.texcoordY,t.texcoordX=u/e.width,t.texcoordY=1-l/e.height,i=t.texcoordX-t.prevTexcoordX,(n=e.width/e.height)<1&&(i*=n),t.deltaX=i,o=t.texcoordY-t.prevTexcoordY,(a=e.width/e.height)>1&&(o/=a),t.deltaY=o,t.moved=Math.abs(t.deltaX)>0||Math.abs(t.deltaY)>0},ez=e=>{let r=e_.find(r=>r.id===e.pointerId);r&&(r.down=!1)};function eY(e){let r=d.drawingBufferWidth/d.drawingBufferHeight;r<1&&(r=1/r);let t=Math.round(e),i=Math.round(e*r);return d.drawingBufferWidth>d.drawingBufferHeight?{width:i,height:t}:{width:t,height:i}}return window.addEventListener("pointerdown",eC,{passive:!0}),window.addEventListener("pointermove",eX,{passive:!0}),window.addEventListener("pointerup",ez,{passive:!0}),window.addEventListener("pointercancel",ez,{passive:!0}),u>0&&(eb=setInterval(()=>{let e;eN||a.PAUSED||document.hidden||(e=ey(),e.r*=10*l,e.g*=10*l,e.b*=10*l,eI(.1+.8*Math.random(),.1+.8*Math.random(),500*l*(Math.random()-.5),500*l*(Math.random()-.5),e))},u)),{destroy:function(){eN=!0,cancelAnimationFrame(ew),eb&&clearInterval(eb),window.removeEventListener("pointerdown",eC),window.removeEventListener("pointermove",eX),window.removeEventListener("pointerup",ez),window.removeEventListener("pointercancel",ez),d.getExtension("WEBGL_lose_context")?.loseContext()}}}e.s(["DEFAULT_FLUID_CONFIG",0,r,"createFluidSim",()=>t])}]);