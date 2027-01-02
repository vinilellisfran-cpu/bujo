// Voltar do aparelho: fecha o que está aberto, volta uma tela e, no Início, pergunta antes de sair
let PS=[],kA=null,vd=0,nD=history.state?.d||0,saiu=0,tV=0,tArq=0,hA=null;
try{history.replaceState({d:nD},'')}catch{}
const chT=()=>rota()+'|'+(rota()==='areas'?U.ar||'':''),RZ=['inicio','rota','agenda','heroi'],raizT=()=>RZ.includes(rota())||rota()==='areas'&&!U.ar;
// Chamado a cada desenho: guarda a tela de onde ele veio
function olha(){const k=chT();if(kA===null||k===kA){kA=k;return}if(!vd){const i=PS.indexOf(k);if(k==='inicio|')PS=[];else if(i>=0)PS.length=i;else PS.push(kA)}kA=k}
function rend(){hA=location.hash;$('#q').value='';pgA=0;desenha();Arte.segue();const m=$('#m');m.classList.remove('entra');void m.offsetWidth;m.classList.add('entra')}
const poeH=h=>{try{history.replaceState({d:nD},'','#'+h)}catch{}};
function vai(h){h=h.replace('#','');if(h===location.hash.slice(1))return;poeH(h);rend()}
const IRH={set h(v){vai(v)}};
function passoV(){const sa=$('#sair');if(sa.open)return sa.close();const mn=$('#men');if(mn?.matches(':popover-open'))return mn.hidePopover();
const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){if(d.id==='hum'&&hAuto&&!ultH())return sairV();if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();return}
if(!PS.length&&kA==='inicio|')return sairV();const[h,ar]=(PS.pop()||'inicio|').split('|');vd=1;if(h==='areas')U.ar=ar;if(h===location.hash.slice(1)){pgA=0;desenha()}else vai(h);vd=0;som([[330,0,.05]],.03);vibra(8)}
// Segundo caminho: o aparelho avisa o pedido de fechar sem mexer no histórico
let cwV=null,tD=0;for(const k of['cancel','close','toggle'])document.addEventListener(k,e=>{if(e.target!==cwV)tD=Date.now()},true);
function vigia(){if(cwV||saiu||!window.CloseWatcher||!matchMedia('(pointer:coarse)').matches)return;try{cwV=new CloseWatcher();cwV.onclose=()=>{cwV=null;if(saiu)return;if(Date.now()-tD>80){tV=Date.now();regV('aviso');passoV()}setTimeout(vigia,120)}}catch{cwV=null}}
// Guarda por qual caminho o voltar chegou, para saber o que o aparelho entrega
let rgV={};function regV(k){rgV[k]=(rgV[k]||0)+1;if(!pronto||rgV[k]>1)return;const d={t:'diag',d:hoje(),[k]:true,cheia:!!document.fullscreenEnabled,aviso0:!!window.CloseWatcher,toque:matchMedia('(pointer:coarse)').matches,c:Date.now()};grava('diag',()=>acha('diag')?ref('diag').update(d):ref('diag').set(d))}
// Deixa sempre uma volta guardada, para o aparelho não fechar o jogo direto
function arma(){if(saiu)return;const q=PS.length+1+(document.querySelector('dialog[open]')||$('#men')?.matches(':popover-open')?1:0);try{while(nD<q)history.pushState({d:++nD},'',location.href)}catch{}}
function sairV(){const s=$('#sair');s.innerHTML=`${Arte.rosto(0,'sro')}<h2 id="sah">Quer sair do jogo?</h2><div class="ft"><button class="btn" data-a="ficaV">Ficar</button><button class="btn s" data-a="saiV">Sair</button></div>`;if(!s.open)s.showModal()}
function saiV(){$('#sair').close();saiu=1;try{cwV?.destroy()}catch{}cwV=null;try{document.exitFullscreen?.()?.catch(()=>{})}catch{}const n=nD;try{history.go(-n-1)}catch{}
setTimeout(()=>{if(document.visibilityState!=='visible')return;if(nD>0)history.go(-nD);toast('Aperte voltar de novo para fechar');setTimeout(()=>{saiu=0;vigia()},6000)},600)}
addEventListener('popstate',e=>{const s=e.state,h=(kA||'inicio|').split('|')[0];if(s?.d==null){nD++;try{history.replaceState({d:nD},'')}catch{}return}
const volta=s.d<nD;nD=s.d;if(hA!==null)poeH(h);hA=location.hash;if(!volta||saiu)return;tV=Date.now();regV('historico');passoV();arma()});
addEventListener('hashchange',()=>{if(location.hash!==hA)rend()});
document.addEventListener('click',e=>{if(e.target.closest('input[type=file],.camb'))tArq=Date.now();const a=e.target.closest('a[href^="#"]');if(a&&!e.defaultPrevented){e.preventDefault();$('#men')?.matches(':popover-open')&&$('#men').hidePopover();vai(a.getAttribute('href'))}setTimeout(arma,60);setTimeout(arma,800);setTimeout(vigia,0);setTimeout(regV,1500,'abriu')});vigia();
// Em tela cheia o primeiro voltar só tira a tela cheia: conta como voltar
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement||saiu)return;setTimeout(()=>{if(document.visibilityState==='visible'&&Date.now()-tV>700&&Date.now()-tArq>8000){regV('cheiaSaiu');passoV();arma()}},350)});
// Missões do dia: uma por página, as medalhas em cima trocam
const pgM=id=>[...$('#m').children].findIndex(p=>p.querySelector(`[data-m="${CSS.escape(id)}"]`));
function marcaM(){if(rota()!=='hoje')return;const s=$('#m').children[pgA]?.querySelector('[data-m]'),id=s?.dataset.m;cabE.querySelectorAll('.mtb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
if(s&&!s.classList.contains('ja')&&acha(id)&&!feitoP(id)){U.fo=id;$('#agora')?.removeAttribute('id');s.id='agora'}
const b=pgE.querySelector('b'),n=itensHoje().findIndex(o=>o.id===id);if(b)b.textContent=n>=0?`Missão ${n+1} de ${itensHoje().length}`:id==='energia'?'Energia':id==='fim'?'Feito':'Hoje'}
const abasM=()=>{const l=itensHoje();return `<div class="mtb" role="group" aria-label="Missões de hoje">${l.map(o=>{const m=metaV(o),i=m?Arte.CQI.indexOf(m.id):-1,k=feitoP(o.id);return `<button data-a="irM" data-id="${o.id}" class="${k?'k':''}" style="--c:${viv(o.area)}" aria-label="${esc(ordem(o))}${k?', feita':''}"><img alt="" src="${(m?ARTE[i<0?'tf0':'cq'+i]:tal(o.area||'Bem-estar',0))||''}">${k?ic('ok'):''}</button>`}).join('')}<button data-a="irM" data-id="energia" style="--c:#fff" aria-label="Energia">${ic('rai')}</button></div>`};
// No Início o balão passa de lado para trocar a missão
function trocaM(v){const l=itensHoje().filter(o=>!feitoP(o.id)),i=l.indexOf(agora());if(l.length<2)return;U.fo=l[(i+v+l.length)%l.length].id;som([[420,0,.05]],.03);vibra(8);Arte.segue();desenha();const q=$('.s-q');q?.animate([{transform:`translateX(${v*46}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:220,easing:'ease-out'})}
{let x=null,y=0,r=0;document.addEventListener('pointerdown',e=>{x=e.target.closest('.s-q')?e.clientX:null;y=e.clientY});document.addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>36&&Math.abs(d)>Math.abs(e.clientY-y)){r=Date.now();trocaM(d<0?1:-1)}});document.addEventListener('click',e=>{if(Date.now()-r<120){e.preventDefault();e.stopImmediatePropagation()}},true)}
