// Tela cheia: nada rola. O que não cabe na tela vira página, no dedo ou na seta
const MEN=[['pet',()=>petN(+petI()),()=>ARTE[`pr${petI()}_${petE().cara}`]],['semana',()=>'Semana',()=>ARTE.tl0],['historia',()=>'História',()=>ARTE.tl1],['evolucao',()=>'Evolução',()=>ARTE.tf0]],
avisoM=k=>k==='semana'?!!fechV():k==='pet'?petE().r:k==='evolucao'?!!baus().length:0,
menuV=()=>`<button class="s-t" popovertarget="men" aria-label="Menu">${avisoM('pet')||avisoM('semana')?'<u></u>':''}<i></i><i></i><i></i></button><nav class="s-l" id="men" popover aria-label="Menu">${MEN.map(([k,n,im])=>`<a href="#${k}"><img alt="" src="${im()||''}"><b>${esc(n())}</b>${avisoM(k)?'<u></u>':''}</a>`).join('')}<button data-a="tema">${ic(document.documentElement.dataset.tema==='escuro'?'sol':'lua')}<b>${document.documentElement.dataset.tema==='escuro'?'Tema claro':'Tema escuro'}</b></button></nav>`,
diaS=()=>{const l=diaH(),v=l.length>5?[...l].sort((a,b)=>feitoH(a)-feitoH(b)).slice(0,5):l;return l.length?`<div class="s-5" role="group" aria-label="Todo dia">${v.map(fxB).join('')}</div>`:''},
hdT=x=>`<div class="hd"><h2>${x}</h2></div>`,
enerV=()=>`<section class="card" id="mj" data-m="energia"><h3>Energia</h3><div class="ene">${chips('ene',PL()?.e,ENE())}</div><button class="add" data-a="maisHoje">Pôr mais uma em hoje</button></section>`;
const TELAS={
hoje(){const d=new Date(),ev=eventos(iso(plus(d,1)),iso(plus(d,14))).slice(0,3);return `<div class="hd"><h2>${cap(SEML[d.getDay()])}, ${d.getDate()}</h2>${abasM()}</div>${deHoje()}${enerV()}${evH()}${ev.length?`<section class="card"><h3>Próximos dias</h3><ul>${ev.map(evento).join('')}</ul></section>`:''}${novoTri()}`},
pet(){return hdT(esc(petN(+petI())))+petV1()+petsV()},semana(){return hdT('Semana')+fechV()+semV()},historia(){return hdT('História')+hqV()},evolucao(){return hdT('Evolução')+evoV()+cacaV()+cofreV()}};
const pgE=document.createElement('nav');pgE.id='pag';pgE.setAttribute('aria-label','Páginas');$('#m').after(pgE);
const cabE=document.createElement('div');cabE.id='cab';$('#m').before(cabE);
const anE=document.createElement('dialog');anE.id='anot';anE.setAttribute('aria-label','Anotar');document.body.append(anE);
const GP=24;let pgA=0,pgN=1,pgT=0,pgR='';
const pgW=()=>$('#m').clientWidth+GP;
function pagina(p){olha();const m=$('#m'),ini=document.body.classList.contains('ini');cabE.replaceChildren();if(ini){pgE.hidden=true;pgE.innerHTML='';m.scrollLeft=0;pgN=1;return}
const h=m.firstElementChild;if(h?.classList.contains('hd')){cabE.append(h);if(!raizT())h.insertAdjacentHTML('afterbegin',`<button class="vlt" data-a="volta1" aria-label="Voltar">${ic('bai')}</button>`);const o=h.querySelector('.tabs .on,.tabs [aria-pressed=true],.tabs [aria-selected=true]'),t=o?.closest('.tabs');if(t)t.scrollLeft=o.offsetLeft-t.offsetLeft-60}pgE.hidden=false;const k=location.hash+[...cabE.querySelectorAll('.on')].map(b=>b.dataset.v)+(U.ar||'')+(U.ses||'');let ag;if(k!==pgR){pgR=k;p=0;ag=rota()==='hoje'}reparte(p);if(ag)conta2(Math.max(0,pgM(agora()?.id||'fim')))}
// Reparte os cartões em páginas do tamanho da tela. O cartão grande continua na página seguinte
const INT='.msn,.hjx,.pst,.ter,.ch,.ft,.fxs,.prx3,.mrh,.hqq,.abm,.chips,.tabs,.esf,.hz,.row,.sts,.god,.ene,.moe,#mapaV,.palco,table,.pca3,.nums,.vzs,.wd,.s7',CABE=e=>e&&(/^H[1-4]$/.test(e.tagName)||e.matches('.ch,.tri,.cap,.mrh,.ter,.hd')),parteE=e=>e.children.length>1&&/^(SECTION|DIV|UL|OL)$/.test(e.tagName)&&!e.matches(INT);
function reparte(p){const m=$('#m'),its=[...m.querySelectorAll(':scope>.pg').length?[]:m.children],H=m.clientHeight;if(!its.length||!H){conta2(p);return}
m.style.setProperty('--ph',H+'px');m.textContent='';let pg,cad=[];const nova=()=>{pg=document.createElement('div');pg.className='pg';m.append(pg);let d=pg;cad=cad.map(c=>{const k=c.o.cloneNode(false);k.classList.add('cont');c.e=k;d.append(k);d=k;return c})},dest=()=>cad.length?cad.at(-1).e:pg,
folga=()=>cad.reduce((s,c)=>s+(c.pb??=parseFloat(getComputedStyle(c.o.isConnected?c.o:c.e).paddingBottom)||0),0),cabeQ=e=>e.getBoundingClientRect().bottom+folga()<=pg.getBoundingClientRect().top+H-3;
const vira=()=>{const d=dest(),lv=[];while(CABE(d.lastElementChild)&&lv.length<3){lv.unshift(d.lastElementChild);d.lastElementChild.remove()}const vz=cad.map(c=>c.e);nova();for(const e of vz.reverse())if(!e.children.length)e.remove();if(pg.previousElementSibling&&!pg.previousElementSibling.children.length)pg.previousElementSibling.remove();dest().append(...lv);return lv.length};
const poe=e=>{dest().append(e);if(cabeQ(e))return;const alt=e.getBoundingClientRect().height,so=pg.querySelectorAll('*').length-e.querySelectorAll('*').length-1<=cad.length,sobra=pg.getBoundingClientRect().top+H-e.getBoundingClientRect().top;
if(parteE(e)&&(alt>H*.62||alt>H-40)&&(so||sobra>170)){const f=[...e.children];e.textContent='';cad.push({o:e,e});for(const c of f)poe(c);cad.pop();return}
e.remove();if(!so){vira();dest().append(e);if(cabeQ(e))return;if(parteE(e)){const f=[...e.children];e.textContent='';cad.push({o:e,e});for(const c of f)poe(c);cad.pop();return}}else dest().append(e);
const r=e.getBoundingClientRect(),c=pg.getBoundingClientRect().top+H-folga()-r.top-14;if(r.height>c&&c>80)e.style.zoom=Math.max(.5,Math.floor(c/r.height*100)/100)};
nova();its.forEach(poe);m.querySelectorAll('.msn').forEach(e=>{const H1=e.parentNode.clientHeight;for(let z=1;z>.66&&e.getBoundingClientRect().height>H1+1;)e.style.zoom=z-=.04});conta2(p)}
function conta2(p){const m=$('#m');pgN=Math.max(1,m.querySelectorAll(':scope>.pg').length);pgA=Math.max(0,Math.min(pgN-1,p??pgA));m.scrollLeft=pgA*pgW();pontosP()}
function pontosP(){pgE.classList.toggle('ms',rota()==='hoje');pgE.innerHTML=pgN<2?'':`<button data-a="pgV" data-v="-1" aria-label="Página anterior" ${pgA?'':'disabled'}>${ic('bai')}</button><span aria-live="polite">${pgN<=9?Array.from({length:pgN},(_,i)=>`<i class="${i===pgA?'on':''}"></i>`).join(''):''}<b>${pgA+1} de ${pgN}</b></span><button data-a="pgV" data-v="1" aria-label="Próxima página" ${pgA<pgN-1?'':'disabled'}>${ic('bai')}</button>`;marcaM()}
function vaiP(p){const m=$('#m'),de=m.scrollLeft,q=Math.max(0,Math.min(pgN-1,p)),ate=q*pgW(),t0=performance.now(),k=++pgT,du=matchMedia('(prefers-reduced-motion: reduce)').matches?0:260;if(q!==pgA){pgA=q;pontosP();som([[420,0,.05]],.03);vibra(8)}
const f=t=>{if(k!==pgT)return;const x=du?Math.min(1,(t-t0)/du):1;m.scrollLeft=de+(ate-de)*(1-(1-Math.max(0,x))**3);if(x<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// Vai até a página onde o item está
function vaiE(e){const m=$('#m');const p=e?.closest?.('.pg');if(p)vaiP([...m.children].indexOf(p))}
{const m=$('#m');let d=null,rl=0;const dentro=e=>{for(let z=e.target;z&&z!==m;z=z.parentElement)if(z.scrollWidth>z.clientWidth+4&&/auto|scroll/.test(getComputedStyle(z).overflowX))return 1;const c=e.target.closest('input,textarea,select');return c&&c===document.activeElement};
m.addEventListener('pointerdown',e=>{d=pgN>1&&!dentro(e)?{x:e.clientX,y:e.clientY,s:pgA*pgW()}:null});
addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(!d.m&&Math.hypot(x,y)<10)return;d.m=d.m||(Math.abs(x)>Math.abs(y)?'x':'y');if(d.m==='x'){pgT++;m.scrollLeft=d.s-x}});
const fim=e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y,v=d.m==='x'?x:y;if(d.m){rl=Date.now();vaiP(pgA+(Math.abs(v)>44?v<0?1:-1:0))}d=null};
addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
document.addEventListener('click',e=>{if(Date.now()-rl<80&&m.contains(e.target)){e.preventDefault();e.stopImmediatePropagation()}},true);
let w=0;addEventListener('wheel',e=>{if(pgN<2||document.querySelector('dialog[open]')||dentro(e)||Date.now()-w<420)return;const v=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(v)<8)return;w=Date.now();vaiP(pgA+(v>0?1:-1))},{passive:true});
addEventListener('keydown',e=>{if(pgN<2||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const v={ArrowRight:1,PageDown:1,ArrowDown:1,ArrowLeft:-1,PageUp:-1,ArrowUp:-1}[e.key];if(v){e.preventDefault();vaiP(pgA+v)}});
// O foco do teclado pode puxar a tela: encaixa de volta na página certa
m.addEventListener('focusin',e=>{if(!d)requestAnimationFrame(()=>{const p=Math.round(m.scrollLeft/pgW());m.scrollTop=0;if(pgN>1&&m.scrollLeft%pgW()>1&&!e.target.closest('.abm'))vaiP(p)})});
let lw=0;new ResizeObserver(()=>{if(lw!==m.clientWidth+'x'+m.clientHeight){lw=m.clientWidth+'x'+m.clientHeight;if(!document.body.classList.contains('ini')&&!pgE.hidden){desenha()}}}).observe(m);
// Tela cheia de verdade no primeiro toque do celular, quando o aparelho deixa
let fs=0;addEventListener('pointerup',e=>{if(fs||saiu||document.fullscreenElement||e.pointerType==='mouse'||e.target.closest?.('input,textarea,select,label,#sair'))return;try{document.documentElement.requestFullscreen?.({navigationUI:'hide'})?.catch(()=>{fs=1})}catch{fs=1}},true)}
// Janela também não rola: o que passa da tela diminui até caber
{const cabeD=d=>{if(!d.open||d.id==='hum'||d.classList.contains('hq'))return;d.style.zoom='';d.style.maxHeight='';if(d.scrollHeight<=d.clientHeight+2)return;let z=1;for(let i=0;i<9&&z>.62;i++){z-=.045;d.style.zoom=z;d.style.maxHeight=innerHeight*.96/z+'px';if(d.scrollHeight<=d.clientHeight+2)break}};
document.querySelectorAll('dialog').forEach(d=>{let t=0;const f=()=>{cancelAnimationFrame(t);t=requestAnimationFrame(()=>cabeD(d))};new MutationObserver(f).observe(d,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});addEventListener('resize',f)})}
