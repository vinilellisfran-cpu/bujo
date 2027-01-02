// Avisos: tudo que falta fazer ou ler tem número. Acumula e só some quando faz, lê ou diz que não fez
const AV0='2027-01-02',AVC=1798866200000,bdg=(n,c='')=>n>0?`<em class="bdg ${c}">${n>99?'99+':n}</em>`:'';
const respD=(o,k)=>!!o.m?.[k]||!!o.nf?.[k],diaN=(o,t)=>DS.indexOf(norm(t||'').split(/[^a-z]/)[0]);
// Dias sem resposta nos últimos 7
const semR=o=>Array.from({length:7},(_,i)=>iso(plus(new Date(),i-6))).filter(k=>k>=AV0&&(!o.ent||k>=o.ent)&&!respD(o,k));
// Rotina sem dia marcado entra uma por dia, para não cair tudo de uma vez
function pendR(o){const h=hoje(),a=perI(o),sm=seg1(h);if(h<INI()||feitoH(o))return 0;const nf=Object.keys(o.nf||{}).filter(k=>o.nf[k]&&k>=a&&k<=h).length,irm=()=>rotH().filter(z=>z.q===o.q&&!z.dias?.length&&diaN(z,z.x)<0&&diaN(z,z.qd)<0&&!z.av).sort((x,y)=>(x.c||0)-(y.c||0)).indexOf(o),d=difD(a,h);
if(o.q==='Toda semana'){const ds=o.dias?.length?o.dias:[diaN(o,o.x),diaN(o,o.qd)].filter(x=>x>=0).slice(0,1);if(ds.length){let n=0;for(let k=sm;k<=h;k=iso(plus(D(k),1)))if(ds.includes(D(k).getDay()))n++;return Math.max(0,n-contH(o)-nf)}return!nf&&d>=irm()%7?1:0}
if(o.q==='Todo trimestre')return!nf&&novoTri()?1:0;return!nf&&d>=(o.av?o.av-1:o.q===SIM?7+irm()*2%7:3+irm()*3%27)?1:0}
const pendH=o=>diario(o)?semR(o).length:pendR(o),evA=()=>eventos(hoje(),iso(plus(new Date(),1))).map(e=>({...e,k:norm(e.x).replace(/[^a-z0-9]/g,'')+e.d})).filter(e=>!JG().vi?.[e.k]);
function avL(){if(!pronto)return[];const h=hoje(),p=PL(),r=[],ja=new Set();
[...de('tarefa').filter(o=>!o.ok&&o.d&&o.d<h),...itensHoje().filter(o=>!feitoP(o.id)),...de('tarefa').filter(o=>!o.ok&&o.d===h)].forEach(o=>{if(ja.has(o.id))return;ja.add(o.id);const at=o.d&&o.d<h?difD(o.d,h):0,a=o.t==='tarefa'?partes(o).length<2&&'ok':'';r.push({g:'f',k:'m',o,x:at?o.x:ordem(o),n:at?at+1:(p?.h?.[o.id]||0)+1,s:at?'Há '+pl1(at,'dia','dias'):o.d===h?'Hoje':p?.h?.[o.id]?`Há ${pl1((p.h[o.id]||0)+1,'dia','dias')}`:GR[grupo(o)],a:'foca',c:a})});
diaH().forEach(o=>{const l=semR(o);if(l.length)r.push({g:'f',k:'h',o,x:o.x,n:l.length,s:o.ct||'',a:'habV',c:l.length===1&&l[0]===h&&'hab'})});
rotH().forEach(o=>{const n=pendR(o);if(n)r.push({g:'f',k:'r',o,x:o.x,n,s:o.ct||o.q,a:'habV',c:n===1&&'hab'})});
if(fechV())r.push({g:'f',k:'s',x:'Fechar a semana',n:1,s:'Marcar boa ou fraca',a:'habI',v:'semana',im:'tl0'});
const b=baus().length;if(b)r.push({g:'l',k:'b',x:'Abrir baú',n:b,s:pl1(b,'baú fechado','baús fechados'),a:'bau',im:'b'+TB[baus()[0]][2]});
for(let i=0;i<=forma(nCq());i++)if(!JG().lo?.[i])r.push({g:'l',k:'c',x:`Ler o capítulo ${i+1}`,n:1,s:Arte.TRAJ[i][1],a:'cap',v:i,im:'tl1'});
const nv=novasA();if(nv.length)r.push({g:'l',k:'n',x:'Ler o que entrou no jogo',n:nv.length,s:'Das suas conversas no Claude',a:'novL',im:'tl2'});
r.splice(r.findIndex(z=>z.k!=='m')<0?r.length:r.findIndex(z=>z.k!=='m'),0,...contaL());r.push(...carL());evA().forEach(e=>r.push({g:'l',k:'e',x:e.x,n:1,s:e.d===h?'Hoje':'Amanhã',a:'',v:e.k,c:'viE',im:'tl0'}));return r}
// Carinho dos pets: soma 1 por dia sem, até 7
const carN=i=>{if(!temP(i))return 0;const u=JG().ca?.[i],r=JG().res[i];return u>=hoje()?0:Math.min(7,Math.max(1,difD(u||iso(plus(D(r>AV0?r:AV0),-1)),hoje())))};
const carL=()=>[0,1,2,3].filter(i=>carN(i)).map(i=>({g:'f',k:'p',x:'Fazer carinho: '+petN(i),n:carN(i),s:carN(i)>1?pl1(carN(i),'dia','dias')+' sem carinho':'Hoje',a:'carP',v:i,c:'carP',im:`pr${i}_${carN(i)>2?4:0}`}));
// O que ainda falta na semana, no mês e no ano
const semL=()=>{const h=hoje(),c=CA(),an=h<INI(),r=rotH().filter(o=>(o.q==='Toda semana'||o.q===SIM)&&!feitoH(o)).map(o=>{const n=an?0:Math.max(1,(o.q===SIM?1:vzR(o))-contH(o));return{k:'r',o,x:o.x,n,s:an?'Começa segunda':o.ct||o.q,a:'habV',c:n===1&&'hab'}});
const m=c&&caF(c)<c.k?c.l.map(acha).filter(o=>o&&!o.ok&&!feitoP(o.id)).map(o=>({k:'m',o,x:ordem(o),n:1,s:'Caçada',a:'foca',c:o.t==='tarefa'&&partes(o).length<2&&'ok'})):[];
return[...(fechV()?[{k:'s',x:'Fechar a semana',n:1,s:'Marcar boa ou fraca',a:'habI',v:'semana',im:'tl0'}]:[]),...contaS(),...m,...r]},vzR=o=>o.dias?.length||vzs(o),
mesL=()=>{const m=mesEt(),an=hoje()<INI();return[...contaM(),...de('tarefa').filter(o=>!o.ok&&o.pz&&o.pz<=m).sort((a,b)=>odN(a)-odN(b)).map(o=>({k:'m',o,x:ordem(o),n:1,s:o.area,a:'foca',c:partes(o).length<2&&'ok'})),...rotH().filter(o=>(o.q==='Todo mês'||o.q==='Todo trimestre')&&!feitoH(o)).map(o=>({k:'r',o,x:o.x,n:an?0:1,s:an?'Começa segunda':o.ct||o.q,a:'habV',c:!an&&'hab'}))]},
anoL=()=>AR.map(a=>({a:a.n,l:metas27().filter(o=>o.area===a.n&&!o.ok)})).filter(z=>z.l.length).sort((x,y)=>y.l.length-x.l.length).map(z=>({k:'a',x:z.a,n:z.l.length,s:z.l[0].x,a:'irA',v:z.a,ar:z.a})),
petL=()=>[...carL(),...[0,1,2,3].filter(i=>!temP(i)).map(i=>({k:'q',x:'Pet preso',n:0,s:'Liberta com: '+Arte.PETS[i][4].toLowerCase(),a:'habI',v:'pet',im:'pc'+i}))];
const AVT=[['hoje','Hoje',avL],['semana','Semana',semL],['mes','Mês',mesL],['ano','Ano',anoL],['pets','Pets',petL]];
const avA=a=>somA(avs().filter(z=>z.o?.area===a));
const novasA=()=>de('tarefa').concat(de('meta'),de('habito'),de('desejo')).filter(o=>o.or==='claude'&&!o.ok&&(o.c||0)>Math.max(AVC,JG().vc||0)),somA=l=>l.reduce((s,z)=>s+z.n,0);
// A conta vale por um desenho
let avI=null,avK='',avC=[];const avs=()=>{const k=hoje()+(pronto?1:0);if(avI!==I||avK!==k){avI=I;avK=k;avC=avL()}return avC},avN=()=>somA(avs()),avT=(...k)=>somA(avs().filter(z=>k.includes(z.k)));
const sinoV=()=>{const n=avN();return `<a class="s-av ${n?'':'zero'} ${n>9?'treme':''}" href="#avisos" aria-label="${n?pl1(n,'aviso','avisos'):'Sem avisos'}">${ic('sino')}${bdg(n)}</a>`},
avM=k=>k==='pet'?avT('h','p'):k==='semana'?avT('r','s'):k==='historia'?avT('c'):k==='evolucao'?avT('b'):0;
const avR=z=>`<li class="avr" style="--c:${z.o||z.ar?viv(z.ar||z.o.area):'var(--pri)'}"><button class="tx" data-a="${z.a||'viE'}" ${z.o?`data-id="${z.o.id}"`:''} ${z.v!=null?`data-v="${esc(z.v)}"`:''}>${z.im?`<img alt="" src="${ARTE[z.im]||''}">`:z.k==='m'||z.ar?tagA(z.ar||z.o.area):hbI(z.o)}<span><b>${esc(z.x)}</b>${z.s?`<small>${esc(z.s)}</small>`:''}</span></button>${bdg(z.n)}${z.c?`<button class="ck" data-a="avOk" data-w="${z.c}" ${z.o?`data-id="${z.o.id}"`:''} ${z.v!=null?`data-v="${esc(z.v)}"`:''} aria-label="${z.c==='viE'?'Vi':'Fiz'}: ${esc(z.x)}"><i></i></button>`:'<span class="ck0"></span>'}</li>`;
function avisosV(){if(!pronto)return '';const t=U.av||'hoje',L=AVT.map(([k,n,f])=>({k,n,l:k==='hoje'?avs():f()})),z=L.find(q=>q.k===t),l=z.l,f=l.filter(q=>q.g!=='l'),e=l.filter(q=>q.g==='l');
return `<div class="hd"><h2>Avisos${bdg(avN())}</h2><div class="avt" role="group" aria-label="Período">${L.map(q=>`<button data-a="abAv" data-v="${q.k}" aria-pressed="${q.k===t}">${bdg(somA(q.l))||`<em class="bdg z">${ic('ok')}</em>`}<b>${q.n}</b></button>`).join('')}</div></div>${l.length?[[{hoje:'Fazer hoje',semana:'Falta na semana',mes:'Falta no mês',ano:'Conquistas que faltam',pets:'Pets'}[t],f],['Ler e abrir',e]].filter(q=>q[1].length).map(([n,q])=>`<section class="card avs"><div class="ch"><h3>${n}</h3>${bdg(somA(q))}</div><ul>${q.map(avR).join('')}</ul></section>`).join(''):`<section class="card av0">${palco(`<img class="sol" alt="" src="${ARTE.tf3||''}">`)}<h3>Tudo limpo</h3></section>`}`}
const novC=()=>{const l=novasA(),v=l.slice(0,6);cena({k:'grande',h:`<p class="cap">Entrou no jogo</p><h2 id="fxh">${l.length}</h2><ul class="nvl">${v.map(o=>`<li>${tagA(o.area)}<span>${esc(o.x)}</span></li>`).join('')}</ul>${l.length>6?`<p>E mais ${l.length-6}</p>`:''}<button class="btn" data-a="novK">Li tudo</button><button class="btn s" data-a="fxok">Depois</button>`},1)};
// O número caiu: som, batida no sino e festa quando zera
let avP=null;function avB(){if(!pronto)return;const n=avN(),a=avP;avP=n;if(a===null||n>=a)return;som([[880,0,.07],[1320,.07,.14]],.045);vibra(16);setTimeout(()=>document.querySelectorAll('.s-av,#cab h2 .bdg').forEach(e=>e.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:320,easing:'ease-out'})),60);
if(!n&&!JG().zr?.[hoje()]){jogo({zr:{[hoje()]:1}});setTimeout(()=>cena({r:1,k:'grande',h:`<p class="cap">0 avisos</p><h2 id="fxh">Tudo limpo</h2>${palco(Arte.retrato()).replace('class="palco','class="palco nasce')}<button class="btn" data-a="fxok">Seguir</button>`,f(){fanfa();fogos()}},1),900)}}
