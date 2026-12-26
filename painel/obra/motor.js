// Motor: o corpo é uma malha suave desenhada direto na placa de vídeo; o rosto troca entre quadros prontos
const Vivo=(()=>{
const N=26,M=36,VS=`attribute vec2 p;uniform highp vec4 u,w,H,Q,C;varying vec2 v,c;
float s(float a,float b,float x){return smoothstep(a,b,x);}
void main(){v=p;c=(p-C.xy)/max(C.z,.001);vec2 q=p;float t=u.x,am=w.x,ve=w.y,dx=p.x-.5,d=distance(p,H.xy)/H.z,cab=(1.-s(1.3,3.6,d))*(1.-s(H.w,H.w+H.z*2.2,p.y)),tor=1.-s(.34,.86,p.y),k=(1.-p.y);
vec2 r=q-vec2(H.x,H.w);q+=vec2(-r.y*Q.x,r.x*Q.x)*cab;
q.y-=(.007*am*sin(t*ve)+Q.w)*tor;q.x+=dx*.014*am*sin(t*ve)*tor;
q.x+=Q.y*k*k;
q.x+=.009*am*sin(t*ve*.55+p.y*5.)*s(.06,.34,abs(dx))*s(.30,.62,p.y);
q.x+=.006*am*sin(t*ve*.7+p.y*7.)*s(1.1,2.2,d)*(1.-s(2.2,4.4,d));
float asa=s(.14,.40,abs(dx))*(1.-s(.36,.66,p.y))*w.z;q.x+=dx*asa*sin(t*1.9);q.y+=.4*abs(dx)*asa*sin(t*1.9-.8);
q.y-=w.w*(.5+.5*sin(t*1.5));
q.y-=u.y;q=vec2(.5+(q.x-.5)*(1.+u.z),1.+(q.y-1.)*(1.-u.z));q.x+=u.w*(1.-q.y);
q=(q-.5)/1.24+.5;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v,c;uniform sampler2D i,f;uniform vec4 E,K;
vec4 cel(float l,float e){vec2 q=clamp(c,.006,.994);return texture2D(f,vec2((q.x+l)*.25,(q.y+e)/6.));}
void main(){vec4 b=texture2D(i,v);if(E.w>.5&&c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){float l=c.x<K.w?E.x:E.y,g=floor(E.z),h=E.z-g;vec4 r=mix(cel(l,g),cel(l,min(g+1.,5.)),h);vec2 z=min(c,1.-c);b=mix(b,r,smoothstep(0.,.10,min(z.x,z.y)));}
float mx=max(b.r,max(b.g,b.b)),mn=min(b.r,min(b.g,b.b));b.rgb+=b.rgb*smoothstep(.62,.95,mx)*smoothstep(.45,.75,(mx-mn)/max(mx,.01))*K.x;gl_FragColor=min(b,vec4(b.a));}`;
const par=matchMedia('(prefers-reduced-motion: reduce)').matches,im={},P=[],pedido={};let fe0=-1e9,quad=0,res=1,ant=0,med=16,morto=false;
function img(k){if(im[k])return im[k];if(!ARTE[k])return null;const e=im[k]=new Image();e.src=ARTE[k];return e}const pronta=e=>e&&e.complete&&e.naturalWidth;
// Três telas reaproveitadas: nunca abre contexto a mais
function nova(){const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false,powerPreference:'high-performance'});if(!gl){morto=true;return null}const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){morto=true;console.warn(gl.getShaderInfoLog(h));return null}gl.attachShader(pr,h)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){morto=true;return null}gl.useProgram(pr);
const b=[],V=(x,y)=>b.push(x/N,y/M);for(let y=0;y<M;y++)for(let x=0;x<N;x++){V(x,y);V(x+1,y);V(x,y+1);V(x+1,y);V(x+1,y+1);V(x,y+1)}gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);const U={};for(const n of 'uwHQCEK')U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(gl.getUniformLocation(pr,'i'),0);gl.uniform1i(gl.getUniformLocation(pr,'f'),1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
const o={cv,gl,U,n:b.length/2,tx:new Map(),d:null};cv.addEventListener('webglcontextlost',()=>{solta(o);P.splice(P.indexOf(o),1)});P.push(o);return o}
function solta(o){if(o.d){o.d.classList.remove('gl');o.d=null}o.cv.remove()}
function tex(o,k,un){const gl=o.gl;gl.activeTexture(un?gl.TEXTURE1:gl.TEXTURE0);let t=o.tx.get(k);if(!t){const e=img(k);if(!pronta(e))return null;t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(o.tx.size>7){const[a,b]=o.tx.entries().next().value;gl.deleteTexture(b);o.tx.delete(a)}}else{o.tx.delete(k);gl.bindTexture(gl.TEXTURE_2D,t)}o.tx.set(k,t);return t}
function escala(){const raiz=document.querySelector('#hum[open]')||document.querySelector('#fx[open]')||document,l=[];for(const d of raiz.querySelectorAll('.vg')){const r=d.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight&&ARTE[d.dataset.k])l.push([d,r.width])}
const q=l.sort((a,b)=>b[1]-a[1]).slice(0,3).map(z=>z[0]);for(const o of[...P])if(o.d&&!q.includes(o.d))solta(o);for(const d of q){if(P.some(o=>o.d===d))continue;const o=P.find(o=>!o.d)||(P.length<3&&!morto?nova():null);if(!o)continue;o.d=d;o.ok=0;d.append(o.cv)}
for(const d of q){const f=d.dataset.k.split('_')[0].slice(1);if(!ARTE['c'+d.dataset.k.slice(1)]&&!pedido[f]&&ROS[d.dataset.k]){pedido[f]=1;const e=document.createElement('script');e.src=`arte-c${f}.js`;e.onerror=()=>setTimeout(()=>pedido[f]=0,5000);document.head.append(e)}}}
// Atuação: cada humor tem um roteiro que se repete
const sen=Math.sin,p01=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},jan=(a,b,x,s=.35)=>p01(a,a+s,x)*(1-p01(b-s,b,x)),lim=x=>Math.max(0,Math.min(1,x));
function ator(m,t){let c;const pis=x=>jan(x,x+.26,c,.1),o={l:0,r:0,e:0,g:.02*sen(t*.9),q:.010*sen(t*.8),y:0,s:0,am:1,ve:2,k:.12+.12*sen(t*2)};
if(m==='m1'){c=t%7;const ri=jan(2.2,4.8,c),b=sen(t*3.4),b2=b*b;o.l=o.r=Math.max(pis(.9),pis(1.35),pis(5.4));o.e=.25+.2*b+ri*(.35+.35*sen(t*9));o.g=.045*sen(t*1.7)+ri*.012*sen(t*9);o.y=.010*b2;o.s=.010*(1-b2);o.q=.020*sen(t*1.7);o.am=1.3;o.ve=3.4;o.k=.2+.2*b}
else if(m==='m2'){c=t%10;const su=jan(3,6.6,c,1.2);o.l=o.r=Math.max(.2+.14*sen(t*.6),jan(1.2,2.5,c,.5),su*.9,pis(8.4));o.e=.35+.65*su;o.g=.028*sen(t*.5)+.02*su;o.q=.010*sen(t*.45);o.y=-.005*su;o.am=1.2;o.ve=1.2;o.k=.1+.1*sen(t*1.1)}
else if(m==='m3'){c=t%8;const tq=jan(2,2.5,c,.16),ri=jan(3.6,6.2,c);o.l=Math.max(pis(.8),pis(1.2),pis(6.8));o.r=Math.max(pis(1.2),pis(6.8));o.e=.35+.25*sen(t*1.7)+ri*(.25+.25*sen(t*10));o.g=.030*sen(t*1.2)+tq*.05+ri*.007*sen(t*10);o.q=.014*sen(t*1.2)-tq*.010;o.s=.005*sen(t*2.6);o.am=1.2;o.ve=2.6;o.k=.22+.2*sen(t*2.6)}
else{c=t%9;const so=jan(1.6,4.8,c,.7),pc=jan(3,3.5,c,.16);o.l=Math.max(pis(.8),pc,pis(5.2),pis(7.6));o.r=Math.max(pis(.8),pis(5.2),pis(7.6));o.e=.12+.08*sen(t)+so*.8;o.g=.018*sen(t*.9)+pc*.022+so*.010;o.q=.011*sen(t*.9)}
return o}
const pal=x=>x<.2?0:x<.62?1:x<.9?2:3;
function pinta(o,now){const d=o.d,k=d.dataset.k,m=d.dataset.m||'m0',gl=o.gl,L=d.offsetWidth;if(!L)return;const zo=d.closest('.perto')?2:1,e=Math.min(3,Math.max(1,(devicePixelRatio||1)*res)*zo),W=Math.max(32,Math.min(1080,Math.round(L*e)));if(o.cv.width!==W){o.cv.width=o.cv.height=W}gl.viewport(0,0,W,W);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!tex(o,k,0))return;
const t=par?0:now/1000+(+d.dataset.o||0),a=ator(m,t),R=ROS[k],p=PTS[k]||[],nf=+k.slice(1).split('_')[0],ck='c'+k.slice(1),tem=!!(R&&tex(o,ck,1)),f=(n,...z)=>gl.uniform4f(o.U[n],...z),x=(now-fe0)/1500;let y=a.y,sq=a.s,lean=0;
if(x>0&&x<1&&!par){const j=Math.abs(sen(x*9.4248))*(1-x*.45);y+=j*.085;sq+=.045*Math.cos(x*18.85)*(1-x);a.e=1;a.l=a.r=0}
if(!par&&d.closest('.anda')){const b=sen(t*7);y+=.016*b*b;lean=.035*sen(t*7)}
f('u',t,y,sq,lean);f('w',par?0:a.am,a.ve,nf>=10?.09:0,nf>=9&&!par?.018:0);f('H',p[12]??.5,p[13]??.13,p[14]??.06,p[16]??.19);f('Q',par?0:a.g,par?0:a.q,0,0);f('C',...(R||[0,0,1]),0);f('E',pal(a.l),pal(a.r),lim(a.e)*5,tem?1:0);f('K',a.k,0,0,R&&p.length?((p[0]+p[4])/2-R[0])/R[2]:.5);gl.drawArrays(gl.TRIANGLES,0,o.n);if(!o.ok){o.ok=1;d.classList.add('gl')}}
function quadro(now){requestAnimationFrame(quadro);if(document.hidden){ant=0;return}if(ant){med=med*.96+Math.min(80,now-ant)*.04;if(med>24&&res>.55){res=Math.max(.5,res-.12);med=17}}ant=now;if(quad++%10===0)escala();for(const o of P)if(o.d&&(!par||!o.ok||quad%20===0))pinta(o,now)}
const GIF={0:0,1:[1,3,1,4],2:[2,7,2,0],3:[3,0,1],4:[4,1],5:[5,6,0],6:[6,5],7:[7,2,3],8:[8]},GH={m0:[0,3,1,3,4],m1:[3,1,7,1],m2:[0,6,5,6],m3:[3,7,1,4]};
// Retratos: sequência de expressões com passagem curta
function prox(k,t){const m=/^r(\d)_(\d)$/.exec(k);if(!m)return k;const l=GIF[m[2]]||GH['m'+m[1]],d=[1.6,1,2.6,1.2][m[1]],f=`r${m[1]}_${l[Math.floor(t/d)%l.length]}`;return ARTE[f]?f:k}
if(!par)setInterval(()=>{if(document.hidden)return;for(const d of document.querySelectorAll('.vr')){const k=prox(d.dataset.k,performance.now()/1000),a=d.lastElementChild;if(!a||d._k===k)continue;if(!d._k&&k===d.dataset.k){d._k=k;continue}d._k=k;const e=new Image();e.alt='';e.src=ARTE[k];e.decode().catch(()=>{}).then(()=>{if(!d.isConnected)return;d.append(e);const q=e.animate([{opacity:0},{opacity:1}],{duration:140});q.onfinish=()=>{while(d.children.length>1)d.firstElementChild.remove()}})}},120);
requestAnimationFrame(quadro);
return{feliz(){fe0=performance.now()},estado:()=>({telas:P.length,res,med}),el:(k,t=0,m='m0',o=0,cl='')=>`<span class="vv ${['vg','vp','va','vr'][t]} ${m} ${cl}" data-k="${k}" data-m="${m}" data-o="${o}" style="--at:${-(performance.now()/1000%84).toFixed(2)}s">${ARTE[k]?`<img alt="" src="${ARTE[k]}">`:''}</span>`}})();
