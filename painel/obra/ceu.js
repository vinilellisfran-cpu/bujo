// Ar: partículas em camadas. Cada humor tem o próprio clima e o dedo empurra tudo
const Ceu=(()=>{
const par=matchMedia('(prefers-reduced-motion: reduce)').matches,COR={m0:['#ffe3a0','#ffb347','#ffffff'],m1:['#ff3a24','#ffc21c','#ff7a1c'],m2:['#6f9bff','#bfe0ff','#3f66d8'],m3:['#c06bff','#f0d9ff','#7a3cff']},SP={},ST=new WeakMap();
let q=1,ant=0,lento=0,md='m0';const mao={x:-999,y:-999,t:-9e9},inc={x:0,y:0,ax:0,ay:0};
function luz(c){if(SP[c])return SP[c];const s=SP[c]=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.18,c);g.addColorStop(.45,c+'55');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,64,64);return s}
const R=Math.random,novo=(W,H,m,ini)=>{const z=.35+R()*R()*1.4,p={z,x:R()*W,y:ini?R()*H:m==='m2'?-20:m==='m0'?R()*H:H+20,f:R()*6.28,c:R()*3|0,v:ini?R():0,k:R()};if(m==='m3'&&!ini)p.y=p.k<.4?-20:H+20;return p};
function pinta(c,dt,t){const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const W=c.offsetWidth,H=c.offsetHeight,e=1;if(c.width!==Math.round(W*e)||c.height!==Math.round(H*e)){c.width=Math.round(W*e);c.height=Math.round(H*e)}
const m=c.dataset.m||md,x=c.getContext('2d'),C=COR[m],fun=c.dataset.f==='1';let s=ST.get(c);if(!s||s.m!==m||Math.abs(s.W-W)>40){const vel=s?.l||[];s={m,W,H,l:vel,r:null,b:0};ST.set(c,s)}
const alvo=Math.round(Math.min(90,W*H/(fun?16000:4600))*q*(+c.dataset.q||1));while(s.l.length<alvo)s.l.push(novo(W,H,m,1));if(s.l.length>alvo)s.l.length=alvo;
x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,W,H);x.globalCompositeOperation=fun?'source-over':'lighter';
if(!fun)for(let i=0;i<3;i++){const g=W*.9+80*i;x.globalAlpha=.07+.03*Math.sin(t*.4+i*2);x.drawImage(luz(C[1]),((t*(12+i*7)+i*W*.6)%(W+g))-g,H*(.42+.17*i),g,H*.6)}
const mx=mao.x-r.left,my=mao.y-r.top,at=t-mao.t<1.2;
for(let i=0;i<s.l.length;i++){const p=s.l[i];p.v=Math.min(1,p.v+dt);let vx=0,vy=0,z=p.z;
if(m==='m0'){vx=Math.sin(t*.5+p.f)*14*z;vy=-9*z+Math.cos(t*.7+p.f*2)*10*z}
else if(m==='m1'){vx=Math.sin(t*2.6+p.f+p.y*.02)*42*z;vy=-(70+90*p.k)*z}
else if(m==='m2'){vx=-46*z;vy=(300+260*p.k)*z}
else{vx=Math.sin(t*1.4+p.f)*55*z;vy=(p.k<.4?1:-1)*(34+60*p.k)*z}
if(at){const dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<16000){const f=(1-d/16000)*520/(Math.sqrt(d)+12);vx+=dx*f*.5;vy+=dy*f*.5}}
p.x+=vx*dt;p.y+=vy*dt;if(p.y<-40||p.y>H+40||p.x<-60||p.x>W+60){s.l[i]=novo(W,H,m,0);if(m==='m2')s.l[i].x=R()*(W+80);continue}
const px=p.x+inc.x*22*z,py=p.y+inc.y*14*z,pul=.55+.45*Math.sin(t*(m==='m1'?7:2.2)*(.6+p.k)+p.f);
if(m==='m2'&&p.c){x.globalAlpha=(fun?.35:.5)*p.v*Math.min(1,z);x.strokeStyle=C[p.c-1];x.lineWidth=.7+z*.7;x.beginPath();x.moveTo(px,py);x.lineTo(px+4*z,py-26*z);x.stroke();continue}
if(m==='m3'&&p.c===1){x.globalAlpha=(fun?.4:.85)*pul*p.v;x.fillStyle=C[1];x.save();x.translate(px,py);x.rotate(t*(p.k-.5)*4+p.f);const g=2+4*z;x.beginPath();x.moveTo(0,-g*1.6);x.lineTo(g*.7,0);x.lineTo(0,g*1.6);x.lineTo(-g*.7,0);x.fill();x.restore();continue}
const g=(m==='m0'?7:6)*(.5+z*1.3);x.globalAlpha=(fun?.5:.95)*pul*p.v;if(m==='m1'&&p.k>.5){x.save();x.translate(px,py);x.rotate(Math.atan2(vy,vx));x.drawImage(luz(C[p.c]),-g*1.7,-g*.4,g*3.4,g*.8);x.restore()}else x.drawImage(luz(C[p.c]),px-g,py-g,g*2,g*2)}
x.globalAlpha=1}
function gira(n){requestAnimationFrame(gira);if(document.hidden||n-ant<30)return;const dt=Math.min(.06,(n-ant)/1000);lento=lento*.95+(n-ant)*.05;ant=n;if(lento>58&&q>.35)q-=.02;else if(lento<42&&q<1)q+=.005;inc.x+=(inc.ax-inc.x)*.08;inc.y+=(inc.ay-inc.y)*.08;const dl=document.querySelector('#hum[open]')||document.querySelector('#fx[open]');for(const c of document.querySelectorAll('canvas.ceu'))if(!dl||dl.contains(c))pinta(c,dt,n/1000)}
if(!par){requestAnimationFrame(gira);const mv=e=>{mao.x=e.clientX;mao.y=e.clientY;mao.t=performance.now()/1000;if(e.pointerType==='mouse'){inc.ax=e.clientX/innerWidth*2-1;inc.ay=e.clientY/innerHeight*2-1}};addEventListener('pointermove',mv,{passive:true});addEventListener('pointerdown',mv,{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;inc.ax=Math.max(-1,Math.min(1,e.gamma/28));inc.ay=Math.max(-1,Math.min(1,(e.beta-45)/32))},{passive:true})}
return{COR,humor(m){md=m},el:(a='')=>`<canvas class="ceu" aria-hidden="true" ${a}></canvas>`}})();
