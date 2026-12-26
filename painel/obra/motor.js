// Motor: cada arte vira uma malha que respira, balança, anda e pula
const Vivo=(()=>{
const N=34,M=46,VS=`attribute vec2 p;uniform vec4 u,w,H,Q,V;varying vec2 v;
float s(float a,float b,float x){return smoothstep(a,b,x);}
vec2 rot(vec2 q,vec2 c,float a){vec2 d=q-c;float S=sin(a),C=cos(a);return c+vec2(d.x*C-d.y*S,d.x*S+d.y*C);}
void main(){v=p;vec2 q=p;float t=u.x,an=u.y,fe=u.z,ti=u.w,am=w.x,ve=w.y;
if(ti<.5||ti>2.5){float bu=step(2.5,ti),d=distance(p,H.xy)/H.z,cab=(1.-s(1.25,2.5,d))*(1.-s(H.w,H.w+H.z*.9,p.y)),tor=(1.-s(.40,.78,p.y))*(1.-bu*.5),per=s(.60,.98,p.y)*(1.-bu),dx=p.x-.5,la=s(.09,.26,abs(dx))*s(.10,.26,p.y)*(1.-s(.50,.74,p.y))*(1.-cab)*(1.-bu);
q=rot(q,vec2(H.x,H.w),Q.x*cab);q+=vec2(Q.y,Q.z)*cab;
q.y-=(.012*am*sin(t*ve)+Q.w)*tor;q.x+=dx*.030*am*sin(t*ve)*s(.12,.30,p.y)*tor;
q.x+=V.x*(1.-p.y)*(1.-bu*.6);q.y+=V.x*dx*.5*tor;
q.y-=la*V.y*sin(t*ve*.5+step(0.,dx)*2.2);q.x+=la*V.y*.5*cos(t*ve*.5)*sign(dx);
q.x+=V.z*dx*sin(t*2.4)*s(.14,.30,abs(dx))*(1.-s(.40,.62,p.y));q.y+=V.z*.5*abs(dx)*sin(t*2.4-.7)*s(.14,.30,abs(dx))*(1.-s(.40,.62,p.y));
q.x+=.014*am*sin(t*ve*1.1+p.y*18.)*(1.-s(H.w,H.w+.10,p.y))*s(.9,1.9,d)*(1.-s(2.6,4.,d));
q.x+=.020*am*sin(t*ve*.8+p.y*9.)*per*s(.05,.3,abs(dx));
q.y-=V.w*(.5+.5*sin(t*1.7));
float l=s(.44,.56,p.x)*2.-1.;q.x+=an*.020*sin(t*9.)*(.5-p.y);q.y-=an*l*sin(t*9.)*.014*per;q.y-=an*abs(sin(t*9.))*.012*(1.-per);
}else if(ti<1.5){float a=1.-s(.35,.9,p.y);q.x+=.026*sin(t*1.6)*a+(p.x-.5)*.034*sin(t*2.4)*(1.-a);q.y-=.018*sin(t*2.4)*a;q.x+=.032*sin(t*3.+p.y*5.)*s(.24,.5,abs(p.x-.5));q=rot(q,vec2(.5,.7),.05*sin(t*1.3)*a*step(.55,fract(t*.11)));q.y-=an*abs(sin(t*10.))*.05;}
else{float d=abs(p.x-.5)*2.;q.y+=.06*sin(t*3.2)*d*d;q.x+=(p.x-.5)*.10*cos(t*3.2)*d;}
float j=fe>0.?sin(min(fe,1.)*3.14159*3.):0.;q.y-=abs(j)*(ti>2.5?.04:.10)*step(.001,fe);float sq=fe>0.?-.05*cos(fe*3.14159*6.):0.;q.y+=(p.y-1.)*sq;q.x+=(p.x-.5)*-sq*.8;
if(ti<2.5)q=(q-.5)/1.24+.5;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
FS=`precision mediump float;varying vec2 v;uniform sampler2D i;uniform highp vec4 L,D,B,H,F,X,Y,K,S,G;
vec2 lo(vec2 p){return vec2(p.x*F.y+p.y*F.x,p.y*F.y-p.x*F.x);}
vec2 iv(vec2 p){return vec2(p.x*F.y-p.y*F.x,p.y*F.y+p.x*F.x);}
void palp(vec2 s,vec4 O,float b,inout vec4 c){vec2 e=lo(s-O.xy);float x=e.x/(O.z*1.32),y=e.y/(O.w*1.5),q=1.-x*x;if(q<=0.)return;float ry=sqrt(q),yl=mix(-ry-.05,ry*.62,b),d=(1.-smoothstep(yl-.10,yl+.10,y))*smoothstep(-ry-.12,-ry+.12,y);c.rgb=mix(c.rgb,S.rgb*(.80+.16*(y+1.))*c.a,d*smoothstep(0.,.12,b));float li=exp(-pow((y-yl)*4.2,2.))*smoothstep(.05,.4,b)*smoothstep(0.,.25,q);c.rgb*=1.-.85*li;}
void main(){vec2 s=v;float gl=0.;if(F.w>.5){vec2 h=lo(v-H.xy)/H.z;float r=1.-dot(h*vec2(1.3,1.),h*vec2(1.3,1.));if(r>-3.){r=max(r,0.);r=r*r*(3.-2.*r);s-=iv(vec2(Y.y,Y.z))*H.z*r;
vec2 m=lo(s-B.xy),o=vec2(0.);float a=m.x/B.z,aa=abs(a),fy=exp(-pow(m.y/(B.z*.85),2.));o.y+=X.z*B.z*.42*smoothstep(.15,1.,aa)*(1.-smoothstep(1.05,1.9,aa))*fy;o.x-=a*X.z*B.z*.13*fy*(1.-smoothstep(.8,1.8,aa));
float dn=m.y/B.w;o.y-=X.w*B.w*.34*smoothstep(-.05,.4,dn)*(1.-smoothstep(1.1,2.1,dn))*exp(-a*a*.4);
vec2 e=lo(s-L.xy)/L.z,d=lo(s-D.xy)/D.z;o.y+=Y.x*L.z*.34*(exp(-e.x*e.x*.6-pow((e.y+1.05)*1.3,2.))+exp(-d.x*d.x*.6-pow((d.y+1.05)*1.3,2.)));s+=iv(o);
gl=exp(-dot(e,e)*.55)*(1.-X.x)+exp(-dot(d,d)*.55)*(1.-X.y);}}
if(G.x>0.){float f=floor(v.y*18.)+floor(G.y*24.);s.x+=G.x*.030*(fract(sin(f*12.9)*43758.)-.5);}
vec4 c=texture2D(i,s);if(G.x>0.){vec4 a=texture2D(i,s+vec2(.012*G.x,0.)),b=texture2D(i,s-vec2(.012*G.x,0.));c=vec4(a.r,c.g,b.b,max(c.a,max(a.a,b.a)*.7));}
if(F.w>1.5){if(X.x>.01)palp(s,L,X.x,c);if(X.y>.01)palp(s,D,X.y,c);}
float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),em=smoothstep(.62,.95,mx)*smoothstep(.45,.75,(mx-mn)/max(mx,.01));
c.rgb+=c.rgb*em*(.18+.62*max(0.,sin(G.y*3.2+v.y*9.+v.x*4.)));
c.rgb+=K.rgb*gl*K.a*c.a;
float bd=(v.y+v.x*.45)-S.a;c.rgb+=(K.rgb*.55+.45)*c.rgb*exp(-bd*bd*170.)*.6;
gl_FragColor=min(c,vec4(c.a));}`;
let gl,cv,U={},tx={},ok=true,cont=0;
function abre(){cv=document.createElement('canvas');cv.width=cv.height=16;gl=cv.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true});if(!gl)throw 0;const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);
const b=[],P=(x,y)=>b.push(x/N,y/M);for(let y=0;y<M;y++)for(let x=0;x<N;x++){P(x,y);P(x+1,y);P(x,y+1);P(x+1,y);P(x+1,y+1);P(x,y+1)}cont=b.length/2;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const n of 'uwHQVLDBFXYKSG')U[n]=gl.getUniformLocation(pr,n);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)}
const im={};function img(k){if(im[k])return im[k];if(!ARTE[k])return{};const e=im[k]=new Image();e.src=ARTE[k];return e}
function tex(k){if(tx[k])return tx[k];const e=img(k);if(!e.complete||!e.naturalWidth)return null;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return tx[k]=t}
// Atuação: cada humor tem um roteiro que se repete
const p01=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},jan=(a,b,x,s=.25)=>p01(a,a+s,x)*(1-p01(b-s,b,x)),sen=Math.sin,LZ={m0:[1,.72,.3],m1:[1,.12,.04],m2:[.4,.72,1],m3:[.75,.3,1]};
function ator(m,t){let c,pis=x=>{const y=c-x;return y>0&&y<.26?sen(y/.26*3.1416):0},o={l:0,r:0,s:0,a:0,b:0,vx:.05*sen(t*.7),vy:0,g:.04*sen(t*.9),hx:0,hy:0,to:0,q:.015*sen(t*.8),br:.016,gl:0};
if(m==='m1'){c=t%7;const ri=jan(2.2,4.6,c),bt=Math.abs(sen(t*4.4)),hb=jan(4.8,6.6,c);o.l=o.r=Math.max(pis(.9),pis(1.3),pis(4.7),ri*.45);o.s=.55+.4*sen(t*2.1)+ri*.3;o.a=ri*(.45+.55*Math.abs(sen(t*11)))+.1*bt;o.b=.55*sen(t*4.4)+ri*.5;o.vx=.15*sen(t*2.2);o.vy=.07*bt+ri*-.08;o.g=.075*sen(t*2.2)+hb*.09*sen(t*8.8);o.hy=.008*bt+hb*.013*bt;o.to=.010*bt;o.q=.032*sen(t*2.2);o.br=.034}
else if(m==='m2'){c=t%10;const su=jan(3.2,6.4,c,1.1),ol=jan(7,9.4,c,.7);o.l=o.r=Math.max(.24+.12*sen(t*.6),jan(1.4,2.5,c,.4),su*.95,pis(8));o.s=-.55-.25*sen(t*.7);o.a=su*.7;o.b=.35+.35*su;o.vx=-.05+ol*.17;o.vy=.10*(1-ol)-.05*su;o.g=.055*sen(t*.5)+.05-ol*.07;o.hy=.006+.010*jan(5,8,c,1.2);o.to=su*.016-.012*jan(6,9,c,1.2);o.q=.018*sen(t*.45);o.br=.014}
else if(m==='m3'){c=t%8;const tq=jan(2,2.35,c,.08)-jan(2.35,2.8,c,.1),ri=jan(3.6,6,c),gz=jan(6.6,6.95,c,.05);o.l=Math.max(pis(.8),pis(1.15),ri*.5,pis(6.4));o.r=Math.max(pis(1.15),ri*.2,pis(6.4));o.s=.4+.5*sen(t*1.7)+ri*.4;o.a=ri*(.4+.6*Math.abs(sen(t*13)))+gz*.7;o.b=sen(t*2.6)*.6-ri*.4;o.vx=.10*sen(t*1.1)+tq*.22;o.vy=.05*sen(t*1.9);o.g=.05*sen(t*1.3)+tq*.17+ri*.022*sen(t*17);o.hy=ri*.005*Math.abs(sen(t*13));o.q=.024*sen(t*1.3)-tq*.022;o.br=.028;o.gl=gz}
else{c=t%9;const so=jan(1.6,4.4,c,.5),pc=jan(3,3.5,c,.14),d=jan(5,6.3,c,.35)-jan(6.4,7.7,c,.35);o.l=Math.max(pis(.8),pc,pis(4.9),pis(7.9));o.r=Math.max(pis(.8),pis(4.9),pis(7.9),so*.12);o.s=.12+so*.85;o.a=so*.16;o.b=.12*sen(t)+so*.45;o.vx=.05*sen(t*.7)+d*.17;o.vy=-.03*so;o.g=.03*sen(t*.9)+pc*.10-d*.05;o.hx=d*.004;o.to=.006*so;o.q=.022*sen(t*.9);o.br=.022}
return o}
// Rostos: quadros desenhados em sequência, a troca acontece no piscar
const GIF={0:0,1:[1,3,1,4],2:[2,7,2,0],3:[3,0,1],4:[4,1],5:[5,6,0],6:[6,5],7:[7,2,3],8:[8]},GH={m0:[0,3,1,3,4],m1:[3,1,7,1],m2:[0,6,5,6],m3:[3,7,1,4]};
function gif(c,t){const k=c.dataset.k;if(c.dataset.t!=='3')return k;const m=/^r(\d)_(\d)$/.exec(k);if(!m)return k;const l=GIF[m[2]]||GH['m'+m[1]],d=m[1]==='1'?1.1:m[1]==='2'?2.8:m[1]==='3'?1.35:1.9,x=t/d,f=`r${m[1]}_${l[Math.floor(x)%l.length]}`;c._x=x%1*d;c._d=d;return ARTE[f]?f:k}
let cX=0,cD=9;
function rostoU(k,m,t,fz,ti){const p=PTS[k],f=(n,...a)=>gl.uniform4f(U[n],...a),z=LZ[m]||LZ.m0,nf=ti?0:+k.slice(1).split('_')[0],o=ator(m,t),C=[...z];if(fz){o.s=1;o.a=Math.max(o.a,.5*Math.abs(sen(fz*14)));o.b=.9;o.l=o.r=0}
if(ti){const b=Math.max(1-Math.min(1,cX/.11),Math.min(1,Math.max(0,cX-cD+.11)/.11));o.l=Math.max(o.l*.9,b);o.r=Math.max(o.r*.9,b);o.s*=.4;o.a*=.35;o.to=.018*sen(Math.min(1,cX/.3)*3.1416);o.hx*=2;o.hy*=2.2;o.g*=1.15}
if(p){f('L',p[0],p[1],p[2],p[3]);f('D',p[4],p[5],p[6],p[7]);f('B',p[8],p[9],p[10],p[11]);f('H',p[12],p[13],p[14],p[16]);f('F',sen(p[17]),Math.cos(p[17]),0,p[21]?2:1);f('S',p[18]/255,p[19]/255,p[20]/255,((t/(m==='m1'?3:5))%1)*3-.5);f('X',o.l,o.r,o.s,p[22]?o.a:o.a*.28)}else{f('H',.5,.13,.06,.19);f('F',0,1,0,0);f('S',1,1,1,((t/5)%1)*3-.5);f('X',0,0,0,0)}
f('Q',par?0:o.g,o.hx,o.hy,o.to);f('V',o.q*(ti?.5:1),o.br,nf>=10?.10:0,nf>=9?.022:0);f('Y',o.b,o.vx,o.vy,0);f('K',...C,m==='m0'?0:.22+.2*sen(t*(m==='m1'?6:2.4)));f('G',o.gl,t,0,0)}
const par=matchMedia('(prefers-reduced-motion: reduce)').matches,RIT={m0:[1,2.1],m1:[1.7,4.2],m2:[.6,1.1],m3:[1.3,3.1]};let fe0=-1e9;
function quadro(now){requestAnimationFrame(quadro);if(document.hidden)return;const l=document.querySelectorAll('canvas.vv');if(!l.length)return;if(!gl&&ok)try{abre()}catch(e){ok=false}
const t=par?0:now/1000,fe=(now-fe0)/1500;for(const c of l){if(!c.offsetParent&&!c.closest('dialog'))continue;const k=par?c.dataset.k:gif(c,t),e=img(k);if(!e.complete||!e.naturalWidth)continue;if(par&&c.dataset.p===k)continue;
const r=c.getBoundingClientRect();if(!r.width||r.bottom<-80||r.top>innerHeight+80)continue;const d=Math.min(2,devicePixelRatio||1),W=Math.min(900,Math.round(c.offsetWidth*d)),H=Math.min(1100,Math.round(c.offsetHeight*d));if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.clearRect(0,0,W,H);c.dataset.p=k;
cX=c._x??9;cD=c._d??99;const T=ok&&tex(k);if(!T){const g=c.dataset.t==='3'?0:.0968;x.drawImage(e,W*g,H*g,W*(1-2*g),H*(1-2*g));continue}
if(cv.width<W||cv.height<H){cv.width=Math.max(cv.width,W);cv.height=Math.max(cv.height,H)}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,T);const ti=+c.dataset.t||0,m=c.dataset.m||'m0',tt=t+(+c.dataset.o||0),fz=fe>0&&fe<1&&!par?fe:0;if(ti===3||ti===0)rostoU(k,m,tt,fz,ti);else{gl.uniform4f(U.F,0,1,0,0);gl.uniform4f(U.G,0,tt,0,0);gl.uniform4f(U.K,1,.8,.6,0);gl.uniform4f(U.S,1,1,1,((tt/5.5)%1)*3.6-.6)}const ri=RIT[m]||RIT.m0;gl.uniform4f(U.u,tt,c.closest('.anda')&&!par?1:0,fz,ti);gl.uniform4f(U.w,ri[0],ri[1],0,0);gl.drawArrays(gl.TRIANGLES,0,cont);x.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);if(W>170&&!par&&c.dataset.f)fa(x,W,H,t,c.dataset.m,+c.dataset.f)}}
// Faíscas do humor: brasa sobe, gota cai, raio pisca, luz flutua
const FC={m0:['#ffe3a0','#ffb347'],m1:['#ff5a3c','#ffc21c'],m2:['#6f9bff','#bfe0ff'],m3:['#c06bff','#f0d9ff']};
function fa(x,W,H,t,m,f){const n=6+f*2,C=FC[m]||FC.m0;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=(i*.618034)%1,b=(i*.381966+.13)%1,v=m==='m2'?.10+.1*b:m==='m1'?.16+.2*b:.05+.08*b,c=(t*v+a)%1,y=m==='m2'?c:1-c,px=W*(.12+.76*((a*7.3+b)%1)+.03*Math.sin(t*1.7+i)),r=W*(.004+.006*b);x.globalAlpha=Math.sin(c*3.1416)*.9;x.fillStyle=C[i%2];x.beginPath();if(m==='m2')x.ellipse(px,H*y,r*.6,r*2.4,0,0,7);else x.arc(px,H*y,r,0,7);x.fill()}
if(m==='m3'&&Math.sin(t*3.1)+Math.sin(t*7.7)>1.45){x.globalAlpha=.9;x.strokeStyle='#e6c8ff';x.lineWidth=W*.006;x.beginPath();let px=W*(.2+.6*((Math.floor(t*2)*.618)%1)),y=0;x.moveTo(px,y);while(y<H*.6){y+=H*.07;px+=W*.09*(((y*13.7+Math.floor(t*12))%1)-.5);x.lineTo(px,y)}x.stroke()}x.restore()}
requestAnimationFrame(quadro);
return{feliz(){fe0=performance.now()},el:(k,t=0,m='m0',o=0,cl='',f='')=>`<canvas ${f===''?'':`data-f="${f}"`} class="vv ${cl}" data-k="${k}" data-t="${t}" data-m="${m}" data-o="${o}"></canvas>`}})();
