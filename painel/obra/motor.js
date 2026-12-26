// Motor: cada arte vira uma malha que respira, balança, anda e pula
const Vivo=(()=>{
const N=18,M=26,VS=`attribute vec2 p;uniform vec4 u;uniform vec4 w;varying vec2 v;
float s(float a,float b,float x){return smoothstep(a,b,x);}
void main(){v=p;vec2 q=p;float t=u.x,an=u.y,fe=u.z,ti=u.w,am=w.x,ve=w.y;
if(ti<.5){float cab=1.-s(.10,.26,p.y),tor=1.-s(.42,.66,p.y),per=s(.60,.98,p.y),l=s(.44,.56,p.x)*2.-1.;
q.x+=(p.x-.5)*.016*am*sin(t*ve)*s(.12,.30,p.y)*tor;q.y-=.006*am*sin(t*ve)*tor;
float g=.022*am*sin(t*ve*.5);vec2 c=vec2(.5,.20);q.x+=-(p.y-c.y)*g*cab;q.y+=(p.x-c.x)*g*cab;
q.x+=.008*am*sin(t*ve*1.1+p.y*16.)*cab*s(.0,.12,abs(p.x-.5));
q.x+=.010*am*sin(t*ve*.5)*tor;
q.x+=.007*am*sin(t*ve*.8+p.y*9.)*per*abs(p.x-.5)*3.;q.x+=an*.020*sin(t*9.)*(.5-p.y);q.y-=an*l*sin(t*9.)*.014*per;q.y-=an*abs(sin(t*9.))*.012*(1.-per);
}else if(ti<1.5){float a=1.-s(.35,.9,p.y);q.x+=.012*sin(t*1.6)*a+(p.x-.5)*.02*sin(t*2.4)*(1.-a);q.y-=.010*sin(t*2.4)*a;q.x+=.02*sin(t*3.+p.y*5.)*s(.30,.5,abs(p.x-.5));q.y-=an*abs(sin(t*10.))*.05;}
else{float d=abs(p.x-.5)*2.;q.y+=.035*sin(t*3.2)*d*d;q.x+=(p.x-.5)*.06*cos(t*3.2)*d;}
float j=fe>0.?sin(min(fe,1.)*3.14159*3.):0.;q.y-=abs(j)*.10*step(.001,fe);float sq=fe>0.?-.05*cos(fe*3.14159*6.):0.;q.y+=(p.y-1.)*sq;q.x+=(p.x-.5)*-sq*.8;
q=(q-.5)/1.24+.5;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
FS=`precision mediump float;varying vec2 v;uniform sampler2D i;void main(){gl_FragColor=texture2D(i,v);}`;
let gl,cv,u,w,tx={},ok=true,cont=0;
function abre(){cv=document.createElement('canvas');cv.width=cv.height=16;gl=cv.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true});if(!gl)throw 0;const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);
const b=[],P=(x,y)=>b.push(x/N,y/M);for(let y=0;y<M;y++)for(let x=0;x<N;x++){P(x,y);P(x+1,y);P(x,y+1);P(x+1,y);P(x+1,y+1);P(x,y+1)}cont=b.length/2;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);u=gl.getUniformLocation(pr,'u');w=gl.getUniformLocation(pr,'w');gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)}
const im={};function img(k){if(im[k])return im[k];if(!ARTE[k])return{};const e=im[k]=new Image();e.src=ARTE[k];return e}
function tex(k){if(tx[k])return tx[k];const e=img(k);if(!e.complete||!e.naturalWidth)return null;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return tx[k]=t}
const par=matchMedia('(prefers-reduced-motion: reduce)').matches,RIT={m0:[1,2.1],m1:[1.7,4.2],m2:[.6,1.1],m3:[1.3,3.1]};let fe0=-1e9;
function quadro(now){requestAnimationFrame(quadro);if(document.hidden)return;const l=document.querySelectorAll('canvas.vv');if(!l.length)return;if(!gl&&ok)try{abre()}catch(e){ok=false}
const t=par?0:now/1000,fe=(now-fe0)/1500;for(const c of l){if(!c.offsetParent&&!c.closest('dialog'))continue;const k=c.dataset.k,e=img(k);if(!e.complete||!e.naturalWidth)continue;if(par&&c.dataset.p===k)continue;
const r=c.getBoundingClientRect();if(!r.width||r.bottom<-80||r.top>innerHeight+80)continue;const d=Math.min(2,devicePixelRatio||1),W=Math.min(900,Math.round(c.offsetWidth*d)),H=Math.min(1100,Math.round(c.offsetHeight*d));if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.clearRect(0,0,W,H);c.dataset.p=k;
const T=ok&&tex(k);if(!T){x.drawImage(e,W*.0968,H*.0968,W*.8064,H*.8064);continue}
if(cv.width<W||cv.height<H){cv.width=Math.max(cv.width,W);cv.height=Math.max(cv.height,H)}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,T);const ri=RIT[c.dataset.m]||RIT.m0;gl.uniform4f(u,t+(+c.dataset.o||0),c.closest('.anda')&&!par?1:0,fe>0&&fe<1&&!par?fe:0,+c.dataset.t||0);gl.uniform4f(w,ri[0],ri[1],0,0);gl.drawArrays(gl.TRIANGLES,0,cont);x.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);if(W>170&&!par&&c.dataset.f)fa(x,W,H,t,c.dataset.m,+c.dataset.f)}}
// Faíscas do humor: brasa sobe, gota cai, raio pisca, luz flutua
const FC={m0:['#ffe3a0','#ffb347'],m1:['#ff5a3c','#ffc21c'],m2:['#6f9bff','#bfe0ff'],m3:['#c06bff','#f0d9ff']};
function fa(x,W,H,t,m,f){const n=6+f*2,C=FC[m]||FC.m0;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=(i*.618034)%1,b=(i*.381966+.13)%1,v=m==='m2'?.10+.1*b:m==='m1'?.16+.2*b:.05+.08*b,c=(t*v+a)%1,y=m==='m2'?c:1-c,px=W*(.12+.76*((a*7.3+b)%1)+.03*Math.sin(t*1.7+i)),r=W*(.004+.006*b);x.globalAlpha=Math.sin(c*3.1416)*.9;x.fillStyle=C[i%2];x.beginPath();if(m==='m2')x.ellipse(px,H*y,r*.6,r*2.4,0,0,7);else x.arc(px,H*y,r,0,7);x.fill()}
if(m==='m3'&&Math.sin(t*3.1)+Math.sin(t*7.7)>1.45){x.globalAlpha=.9;x.strokeStyle='#e6c8ff';x.lineWidth=W*.006;x.beginPath();let px=W*(.2+.6*((Math.floor(t*2)*.618)%1)),y=0;x.moveTo(px,y);while(y<H*.6){y+=H*.07;px+=W*.09*(((y*13.7+Math.floor(t*12))%1)-.5);x.lineTo(px,y)}x.stroke()}x.restore()}
requestAnimationFrame(quadro);
return{feliz(){fe0=performance.now()},el:(k,t=0,m='m0',o=0,cl='',f='')=>`<canvas ${f===''?'':`data-f="${f}"`} class="vv ${cl}" data-k="${k}" data-t="${t}" data-m="${m}" data-o="${o}"></canvas>`}})();
