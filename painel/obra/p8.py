import re
src=open('antes8.html').read();s=src
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def entre(a,b,novo):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);v=s[i:j];s=s[:i]+novo+s[j:];return v
i=s.index('const Arte=(()=>{');j=s.index('\n})();\n',i)+7;a=s[i:j]
arte=open('pontos.js').read()+open('recorte.js').read()+open('motor.js').read()+open('ceu.js').read()+open('arte5.js').read()
s=s[:i]+arte+s[j:]
entre('// RPG: XP',"const PAR=",'')
entre("const LH=","const simb=",open('vida.js').read()+open('cacada.js').read()+open('prova.js').read()+open('jogo.js').read()+open('metas.js').read()+open('sims.js').read()+open('app.js').read()+'\n'+open('volta.js').read()+'\n'+open('habito.js').read()+'\n'+open('avisos.js').read()+'\n'+open('grana.js').read()+'\n'+open('lore.js').read()+open('hq.js').read()+open('humor.js').read()+open('intro.js').read()+'\n')
entre("inicio(){const{p,R,ts}=estado()","diario(){const h=",open('telas.js').read())
entre("ok:(b,o)=>{ganho=!o.ok","hab:(b,o)",open('acoes.js').read())
v=entre("terra:b=>",";\nfunction conta" if False else "\n",'')
open('v.txt','w').write(v)
r("['inicio','Início'],['tarefas','Tarefas'],['agenda','Agenda'],['metas','Metas'],","['inicio','Início'],['rota','Rota'],['agenda','Agenda'],['heroi','Herói'],['tarefas','Tarefas'],['metas','Metas'],")
r("const IC={diario:","const IC={rota:'M5 20c0-6 14-4 14-10a4 4 0 00-8 0M5 20a2 2 0 100-4 2 2 0 000 4zM15 4v6M15 4h5l-1.5 2L20 8h-5',heroi:'M12 3a4 4 0 100 8 4 4 0 000-8zM4 21c0-5 3-8 8-8s8 3 8 8z',diario:")
r("if(!q&&r==='inicio')Arte.monta($('#mapaV'),$('#bonecoV'),placas(terras()))","if(!q&&['inicio','heroi'].includes(r)){Arte.monta($('#mapaV'),$('#bonecoV'));}")
r("function desenha(){const r=rota(),q=norm($('#q').value.trim()),H=new Date();","function desenha(){const r=rota(),q=norm($('#q').value.trim()),H=new Date();document.body.classList.toggle('ini',r==='inicio'&&!q);")
i=s.index('<dialog id="fx"');j=s.index('</dialog>',i)+9;s=s[:i]+'<dialog id="hum" aria-label="Humor"></dialog><dialog id="sair" aria-labelledby="sah"></dialog><dialog id="fx" aria-labelledby="fxh"></dialog><dialog id="foco" aria-labelledby="foh"></dialog>'+s[j:]
r("document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');","$('#fx').addEventListener('cancel',e=>{e.preventDefault();A.fxok()});$('#foco').addEventListener('cancel',e=>{e.preventDefault();fechaF()});$('#hum').addEventListener('cancel',e=>{e.preventDefault();if(pronto)fechaH()});\ndocument.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const q=b.getBoundingClientRect();onde=[q.x+Math.min(q.width/2,60),q.y+q.height/2]}")
r("U.ref=U.dia=ult;U.mes=ult.slice(0,7);desenha()}});","U.ref=U.dia=ult;U.mes=ult.slice(0,7);fazPlano();desenha();abreH()}});setInterval(()=>{if(ult!==hoje()&&!document.hidden){ult=hoje();fazPlano();desenha();abreH()}},6e4);")
r("</style><script>try{",open('jogo.css').read()+"</style><script>try{")
r("Arte.segue();desenha();scrollTo(0,0)}","desenha();Arte.segue();scrollTo(0,0);const m=$('#m');m.classList.remove('entra');void m.offsetWidth;m.classList.add('entra')}")
r("A tela inicial é o jogo.","A tela inicial é o jogo: uma tarefa por vez, plano do dia, hábitos, baús, pets e a rota das conquistas.")
r("const cor=a=>AR","const ICA={Casa:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',Trabalho:'M3 8h18v12H3zM8 8V4h8v4M3 13h18','LEVI SINKO':'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3','Saúde':'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 1.5C21 12 19 15 12 20zM12 9v6M9 12h6',Dinheiro:'M12 3a9 9 0 100 18 9 9 0 000-18zM15 9c-1-2-6-2-6 .5s6 1.5 6 4-5 2.5-6 .5M12 6v12','Bem-estar':'M12 20c-5 0-9-3-9-8 3 0 5 1 6 3-1-4 0-8 3-11 3 3 4 7 3 11 1-2 3-3 6-3 0 5-4 8-9 8z',Pessoas:'M9 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 010 6.5M18 14.5c2.5.8 4 2.6 4 5.5',Lazer:'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',Cultura:'M4 4h7a2 2 0 011 1v15a3 3 0 00-2-1H4zM20 4h-7a2 2 0 00-1 1v15a3 3 0 012-1h6z',Estudos:'M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6M22 9v6',Espiritualidade:'M12 3c4 4 6 7 6 11a6 6 0 01-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3 1-6 1-9z',Hobbies:'M4 20l1-5L16 4l4 4L9 19z',x:'M5 12l5 5 9-10'};\nconst VIV={Casa:'#ff9f1c',Trabalho:'#4aa8ff','LEVI SINKO':'#ff4d5e','Saúde':'#00dc5a',Dinheiro:'#c3e81a','Bem-estar':'#2fe0d0',Pessoas:'#ff7fc0',Lazer:'#a884ff',Cultura:'#8fa2ff',Estudos:'#ffe600',Espiritualidade:'#e2b8ff',Hobbies:'#e3a878'},viv=a=>VIV[a]||'#d9d4e0',icA=a=>`<svg class=\"i ia\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"${ICA[a]||ICA.x}\"/></svg>`,tagA=a=>a?`<i class=\"tA\" style=\"background:${viv(a)}\" title=\"${a}\">${icA(a)}</i>`:'';\nconst cor=a=>AR")
import re as R2
s,k=R2.subn(r'<i class="dot" style="background:\$\{cor\((a|r|U\.ar|o\.area)\)\}"></i>',r'${tagA(\1)}',s);print('tags',k)
r("${esc(o.x)}</span>${g.n?`<small>","${esc(o.x)}</span>${g.n?`<small>") if s.count("${esc(o.x)}</span>${g.n?`<small>")==1 else None
#TAGROW
r('''<span class="xp">+${xpDe(o)}</span></li>`;''','''${sa?tagA(o.area):''}<span class="xp">+${xpDe(o)}</span></li>`;''') if s.count('''<span class="xp">+${xpDe(o)}</span></li>`;''')==1 else print('linhas xp',s.count('''<span class="xp">+${xpDe(o)}</span></li>`;'''))
r('<script>\n','<canvas class="ceu" id="ar" data-f="1" aria-hidden="true"></canvas>'+open('carga.html').read()+'<script>\n')
r("linhaH=o=>`<li class=\"row ${feitoH(o)?'done':''}\">${ck(o,feitoH(o),'hab')}","linhaH=o=>`<li class=\"row ${feitoH(o)?'done':''}\">${ck(o,feitoH(o),'hab')}${hbI(o)}")
r('<span class="xp">+${xpDe(o)}</span></li>`,filhas=','${feitoH(o)&&!temPa(o)?camP(o):`<span class="xp">+${xpDe(o)}</span>`}</li>`,filhas=')
r("<a href=\"#${k}\">${ic(k)}${n}</a>`).join('')}</nav>`","<a href=\"#${k}\">${{agenda:0,diario:1,listas:2,terapia:3,dinheiro:4,cultura:5,lugares:6,desejos:7}[k]===undefined?`<i class=\"tl\">${ic(k)}</i>`:`<img class=\"tl\" alt=\"\" src=\"${ARTE['tl'+{agenda:0,diario:1,listas:2,terapia:3,dinheiro:4,cultura:5,lugares:6,desejos:7}[k]]}\">`}${n}</a>`).join('')}</nav>`")
r("const z=placar();nv.innerHTML=`Nível ${z.n}<i><b style=\"width:${(z.x-z.de)/(z.ate-z.de)*100}%\"></b></i>`","nv.innerHTML=`Nível ${nivA(nCq())}<i><b style=\"width:${nCq()/totCq()*100}%\"></b></i>`")
r("fxok:()=>$('#fx').close(),modo:b=>acha('rpg')&&muda('rpg',{modo:b.dataset.v}),","")
r("const volta=d=>{if(!d)return;","const volta=d=>{if(!d||!d.U||d.h){if(!jaP()||!viuI()){abreI();return}if(!d||!d.U)return}")
r("confere();if(document.activeElement","if($('#hum').open)montaH();confere();if(document.activeElement")
r("erro='Dados indisponíveis. Abra pelo app do Claude.';desenha();","erro='Dados indisponíveis. Abra pelo app do Claude.';fechaH();desenha();")
r("erro='Sem resposta. Confira a internet.';desenha()","erro='Sem resposta. Confira a internet.';fechaH();desenha()")
r("erro='A conexão caiu. Feche e abra de novo.';desenha()","erro='A conexão caiu. Feche e abra de novo.';fechaH();desenha()")
s=s.replace('.500','.5')
r("({cx:$('#cx').value","({h:$('#hum').open,cx:$('#cx').value")
i=s.index("(async()=>{const tm=setTimeout");j=s.index("I=s.docs.map(d=>({c:0",i)
s=s[:i]+"""(async()=>{const diz=t=>{const e=$('.humE');if(e)e.textContent=t;erro=t;if(!$('#hum').open)desenha()},tm=setTimeout(()=>{if(!pronto)diz('A internet está lenta. Continuo buscando.')},10000);
db=await window.dados;
if(!db){clearTimeout(tm);erro='Dados indisponíveis. Abra pelo app do Claude.';fechaH();desenha();return}
const liga=()=>db.collection('itens').onSnapshot(s=>{if(s.metadata?.fromCache&&!s.docs.length&&!pronto)return;clearTimeout(tm);const nova1=!pronto;erro='';"""+s[j:]
r("()=>{clearTimeout(tm);pronto=false;erro='A conexão caiu. Feche e abra de novo.';fechaH();desenha()})})();","()=>{if(pronto)toast('A conexão caiu. Religando.');else diz('A conexão caiu. Religando.');setTimeout(liga,3000)});liga()})();")
r("if($('#hum').open)montaH();confere()","if($('#hum').open)montaH();else if(nova1&&!ultH())abreH();marcaP();confere()")
# Sem bullet journal: os compromissos, tarefas e metas vivem no jogo
r("['diario','Bullet journal'],","")
r("${ic(k)}${x}</a>`);bt.splice(2,0","${ic(k)}${x}${pronto?bdg(k==='agenda'?avT('e'):k==='inicio'&&r!=='inicio'?avN():0):''}</a>`);bt.splice(2,0")
r('</title>','</title>\n<link rel="artifact-thumbnail" href="capa.jpg">\n<link rel="icon" type="image/png" href="icone.png">\n<link rel="apple-touch-icon" href="icone.png">')
i=s.index("diario(){const h=");j=s.index("\nlistas(){return",i);s=s[:i].rstrip('\n')+s[j:]
r("nota:['Nota','diario',","nota:['Nota','listas',")
r("listas(){return `<div class=\"hd\"><h2>Listas</h2></div>${tabs('li',U.li,LI.map(x=>[x,x]))}${itens(U.li)}`}","listas(){return `<div class=\"hd\"><h2>Listas</h2>${U.li==='Notas'?mais('nota','Nova nota'):''}</div>${tabs('li',U.li,[...LI,'Notas'].map(x=>[x,x]))}${U.li==='Notas'?`<section class=\"card\">${lista(de('nota').sort((a,b)=>(b.d||'').localeCompare(a.d||'')||(b.c||0)-(a.c||0)),reg,'Vazio.')}</section>`:itens(U.li)}`}")
r("nota:()=>({d:U.dd})","nota:()=>({d:hoje()})")
r("'<p class=\"empty\">Nenhum atalho ainda.</p>'}</div>`}","'<p class=\"empty\">Nenhum atalho ainda.</p>'}</div><label class=\"btn s\" style=\"justify-self:start;cursor:pointer\">Trazer cópia do bullet journal<input type=\"file\" id=\"copia\" accept=\"application/json,.json\" hidden></label>`}")
r("metas do ano e do mês com passos, bullet journal com registro diário, agenda","metas do ano e do mês com passos, agenda")
r("// Metas com passos, usadas em Metas, Bullet journal e RPG","// Metas com passos, usadas em Metas e no jogo")
# Metas 2027: tipos, focos, calendário
r("const feitoH=h=>h.q==='Toda semana'?Object.keys(h.m||{}).some(d=>h.m[d]&&d>=seg1(hoje())&&d<=hoje()):!!h.m?.[hoje()];","const feitoH=h=>diario(h)?!!h.m?.[hoje()]:contH(h)>=vzs(h);")
r("if(!b.dataset.v&&o.q==='Toda semana'&&feitoH(o)){","if(!b.dataset.v&&!diario(o)&&vzs(o)<2&&feitoH(o)){")
r("ganho=!on;muda(o.id,{m:{[d]:!on}})}","ganho=!on;ulA=o.id;if(!on&&d===hoje())come(b,o);muda(o.id,{m:{[d]:!on}})}")
r("['q','Frequência','sel',['Todo dia','Toda semana']]","['q','Frequência','sel',()=>FRQ],['vz','Quantas vezes','number'],['ct','Conta se']")
r("filter(o=>o.meta===id).sort((a,b)=>(a.e||999)","filter(o=>o.meta===id&&!foraP(id,o.id)).sort((a,b)=>(a.e||999)")
r("const prog=o=>{const l=","const prog=o=>{const cs=consM(o.id);if(cs){const p=Math.min(12,niv(cs).p);return{f:o.ok?12:p,n:12,p:o.ok?100:Math.round(p/12*100)}}const l=")
r("const t=de('tarefa').filter(o=>!o.passo||","const t=de('tarefa').filter(o=>o.ok||o.d||!acha(o.meta)||noFoco(acha(o.meta))&&passosF(acha(o.meta)).includes(o)).filter(o=>!o.passo||")
i=s.index("habitos(){const l=de('habito')");j=s.index("\ndinheiro(){",i);s=s[:i]+"habitos(){return `<div class=\"hd\"><h2>Hábitos</h2>${mais('habito','Novo hábito')}</div>${calV()||'<p class=\"empty\">Nenhum hábito ainda.</p>'}`},"+s[j:]
r("[['ano','Ano'],['mes','Mês'],['plano','Plano']].map(([k,n])=>","ABM.map(([k,n])=>")
r("if(U.mv==='mes'){","if(!['ano','mes','plano'].includes(U.mv))return h+abaM(U.mv);if(U.mv==='mes'){")
r("mv:'ano'","mv:'foco'")
r('<h2>Metas</h2><div class="tabs">','<h2>Metas</h2><div class="tabs abm">')
r("X=s=>cap((s||x).trim()||txt.trim()),sem=re=>{const q=norm(x).match(re);return q&&norm(x).length===x.length?x.slice(q[0].length):x};","X=s=>cap((s||x).trim()||txt.trim()),sem=re=>{const q=norm(x).match(re);return q&&norm(x).length===x.length?x.slice(q[0].length):x};{const q=n.match(/\\b(todo dia|todos os dias|toda semana|semana sim,? semana nao|todo mes|todo trimestre)\\b/);if(q&&n.length===x.length&&!/^(gastei|paguei|recebi|ganhei)/.test(n)){const y=(x.slice(0,q.index)+' '+x.slice(q.index+q[0].length)).replace(/\\s+/g,' ').replace(/^[\\s,:]+|[\\s,:]+$/g,'');if(y)return{t:'habito',x:cap(y),area:area(y)||'Bem-estar',q:/dia/.test(q[0])?'Todo dia':/sim/.test(q[0])?SIM:/mes/.test(q[0])?'Todo mês':/trim/.test(q[0])?'Todo trimestre':'Toda semana'}}}")
# Vida: o menu vira as áreas do personagem
i=s.index("areas(){const m=hoje()");j=s.index("}});",i);s=s[:i]+"areas(){return vidaV()"+s[j:]
i=s.index("mais(){return `<h2>Mais</h2>");j=s.index("</nav>`}",i)+7;s=s[:i]+"mais(){return vidaV()"+s[j:]
r("dica();toast(destino(o),","dica();const oi=o.id;setTimeout(()=>IA&&novoV(acha(oi))&&planeja(acha(oi),0,v),500);toast(o.t==='desejo'?'Entrou no cofre':o.t==='habito'?diario(o)?'Entrou na fila de hábitos':'Entrou nos hábitos':'Entrou na jornada',")
r("['heroi','Herói'],","['heroi','Herói'],['provas','Diário'],")
r("areas(){return vidaV()","provas(){return provasV()},areas(){return vidaV()")
r("const IC={rota:","const IC={sino:'M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4',foto:'M4 8h4l2-3h4l2 3h4v12H4zM12 10a4 4 0 100 8 4 4 0 000-8z',provas:'M5 3h14v18H5zM9 3v18M12 8h4M12 12h4',rota:")
r("pend=false;desenha()}},150));","pend=false;desenha()}},700));")
r('<header id="hero"><div id="mapaV"></div><div class="pe">','<header id="hero"><div class="pe">')
r("$('#hero').hidden=r!=='inicio'||!!q;","$('#hero').hidden=true;if(pronto&&(r!=='inicio'||q)){tomT(tri(mesEt()));mistT(tri(mesEt()))}const fxO=document.activeElement===CX;$('#hero .pe').append(INB);")
r("const rota=()=>","const INB=document.createElement('div'),CX=$('#cx');INB.id='inb';INB.append($('#in'),$('#hint'));$('#hero .pe').append(INB);\nconst rota=()=>")
r("['areas','Áreas']","['areas','Vida']")
r("'<b>Minha vida</b>'+NAV.map(","'<b>Minha vida</b>'+NAV.filter(z=>!['listas','terapia','dinheiro','cultura','lugares','desejos','paineis'].includes(z[0])).map(")
r("r:'mais';const bt=[...NAV.slice(0,4),['mais','Mais']].map(([k,x])=>`<a href=\"#${k}\" class=","r:'areas';const bt=[...NAV.slice(0,4),['areas','Vida']].map(([k,x])=>`<a href=\"#${k}\" ${k==='areas'?'data-a=\"arv\" data-v=\"\"':''} class=")
r("I=s.docs.map(d=>({c:0,...d.data(),id:d.id}))","I=s.docs.map(d=>comA({c:0,...d.data(),id:d.id}))")
r("['st','Situação','sel',['Quero ir','Já fui']]","['d','Dia','date'],['st','Situação','sel',['Quero ir','Já fui']]")
r("['v','Preço (R$)','money'],","['v','Preço (R$)','money'],['g0','Já tinha guardado (R$)','money'],")
r("if(/^quero comprar\\b/.test(n))return{t:'desejo',x:X(sem(/^quero comprar (um |uma |o |a )?/)),area:area(x)||'',st:'Quero'};","""{const re=/^((eu )?(quero|queria|preciso|vou|pretendo|to querendo|estou querendo) (muito )?(comprar|trocar( de)?|juntar( dinheiro| grana)?( para| pra)?( comprar)?)|juntar( dinheiro| grana)?( para| pra)( comprar)?|quero (?=(um|uma|uns|umas) )) ?(um |uma |uns |umas |o |a |os |as )?/;if(re.test(n)){let y=sem(re),v='';const q=norm(y).match(/\\s*(,|por|de|custa|uns|r\\$|\\s)*\\s*(r\\$ ?)?(\\d[\\d.,]*)( reais| conto)?$/);if(q&&/r\\$|reais|conto|por|custa/.test(q[0])){v=num(q[3]);y=y.slice(0,y.length-q[0].length)}return{t:'desejo',x:X(y),area:area(y)||'Dinheiro',st:'Juntando dinheiro',...(v?{v}:{})}}}""")
import re
r("ok:'M5 12l5 5 9-10'","ok:'M5 12l5 5 9-10',rel:'M12 5a8 8 0 100 16 8 8 0 000-16zM12 9v4l3 2M9 2h6',rai:'M13 2L4 14h7l-1 8 9-12h-7z'")
r("tarefas(){const t=de('tarefa').filter(o=>o.ok||o.d||","tarefas(){if(U.arq){const l=I.filter(o=>o.t==='tarefa'&&o.arq&&!o.ok);return `<div class=\"hd\"><h2>Arquivadas</h2><div class=\"tabs\"><button data-a=\"arqs\">Voltar</button></div></div><div class=\"g2\">${AR.map(a=>[a.n,l.filter(o=>o.area===a.n)]).concat([['',l.filter(o=>!o.area)]]).filter(z=>z[1].length).map(([a,q])=>`<section class=\"card\"><div class=\"ch\">${tagA(a)}<h3>${a||'Sem área'}</h3><span class=\"cap\">${q.length}</span></div><ul>${q.map(o=>`<li class=\"row\"><span class=\"tx\"><span>${esc(o.x)}</span></span><button class=\"btn s\" data-a=\"volta\" data-id=\"${o.id}\" aria-label=\"Trazer de volta: ${esc(o.x)}\">Trazer</button></li>`).join('')}</ul></section>`).join('')}</div>`}const t=de('tarefa').filter(o=>o.ok||o.d||o.od<100||")
r(".filter(o=>!o.passo||o.d||o.pz&&",".filter(o=>!o.passo||o.d||o.od<100||o.pz&&")
r('aria-pressed="${U.feitas}">Mostrar feitas</button>','aria-pressed="${U.feitas}">Feitas</button><button data-a="arqs">Arquivadas</button>')
r("v=l.filter(o=>U.feitas||!o.ok).sort(ordT)","v=l.filter(o=>U.feitas||!o.ok).sort((a,b)=>(a.ok?1:0)-(b.ok?1:0)||odN(a)-odN(b)||ordT(a,b))")
# Tela cheia. Arquivada sai do jogo, mas continua no banco
r("const de=t=>I.filter(o=>o.t===t&&!o.z)","const de=t=>I.filter(o=>o.t===t&&!o.z&&!o.arq)")
r("f=l.filter(x=>x.ok).length;return{f,n:l.length,p:o.ok?100:o.alvo>0?pctM(o):l.length?Math.round(f/l.length*100):0}}","f=l.filter(x=>x.ok).length,n=l.length+(autoM(o)||o.ok?0:1);return{f,n,p:o.ok?100:o.alvo>0?pctM(o):n?Math.round(f/n*100):0}}")
r("$('#hero .pe').append(INB);$('#oi')","$('#oi')")
r("$('#hero .pe').append(INB);","anE.innerHTML='<h2>Anotar</h2>';anE.append(INB);")
r("caixa:()=>{$('#q').value='';if(rota()!=='inicio')history.replaceState(null,'','#inicio');desenha();scrollTo(0,0);$('#cx').focus()},","caixa:()=>{anE.showModal();CX.focus()},")
r("$('#cx').value='';dica();const oi=o.id;","$('#cx').value='';dica();anE.close();const oi=o.id;")
r("if(k)m.querySelector(k)?.focus({preventScroll:true})}","pagina();if(k)(m.querySelector(k)||cabE.querySelector(k))?.focus({preventScroll:true})}")
r("k=m.contains(f)&&f.dataset.a?","k=(m.contains(f)||cabE.contains(f))&&f.dataset.a?")
r("document.body.classList.toggle('ini',r==='inicio'&&!q);","document.body.classList.toggle('ini',r==='inicio'&&!q);document.body.classList.toggle('busca',!!q||r==='areas'&&!U.ar);")
r("m.innerHTML=`<p class=\"empty\">${erro||'Carregando…'}</p>`;return}","m.innerHTML=`<p class=\"empty\">${erro||'Carregando…'}</p>`;pagina(0);return}")
r("desenha();Arte.segue();scrollTo(0,0);const m=$('#m');","pgA=0;desenha();Arte.segue();const m=$('#m');")
r("const bk=NAV.slice(0,4).some(x=>x[0]===r)?r:'areas'","const bk=TELAS[r]?'inicio':NAV.slice(0,4).some(x=>x[0]===r)?r:'areas'")
r('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-visual"><meta name="mobile-web-app-capable" content="yes"><meta name="theme-color" content="#0b0b0f">')
i=s.index('<div class="wk"><i></i>');j=s.index("</div></section>`},",i)
s=s[:i]+"""<ul class="agd">${(l=>l.length?l.map(o=>o.t==='tarefa'?tarefa(o,1):`<li class="row"><span class="tg hrA" style="--c:${cx(o)}">${o.h?esc(o.h)+(o.h2?'<br>'+esc(o.h2):''):'Dia todo'}</span><button class="tx" ${o.id?`data-a="ed" data-id="${o.id}"`:'disabled'}><span>${esc(o.x)}</span></button></li>`).join(''):'<li class="empty">Nada neste dia.</li>')([...doDia(sel),...de('bloco').filter(b=>(b.dias||[]).includes(D(sel).getDay()))].sort((a,b)=>(a.h||'').localeCompare(b.h||'')))}</ul>"""+s[j+6:]
i=s.index("const col=d=>{const w=D(d).getDay()");j=s.index("const f=D(ds[6]);",i);s=s[:i]+s[j:]
# Dinheiro com contas fixas e Compras
i=s.index("\ndinheiro(){")+1;j=s.index("\ncultura(){",i);s=s[:i]+"dinheiro(){return granaV()},"+s[j:]
i=s.index("\ndesejos(){")+1;j=s.index("\npaineis(){",i);s=s[:i]+"desejos(){return comprasV()},"+s[j:]
r("['desejos','Desejos']","['desejos','Compras']")
r("lanc:['Lançamento','dinheiro',","conta:['Conta','dinheiro',[['x','Nome'],['v','Valor (R$)','money'],['dia','Dia de pagar','number'],['s','Tipo','sel',['Saída','Entrada']],['vr','O valor muda todo mês','check'],['auto','Débito automático','check'],['cc','Cobra no cartão','check']]],\nmerc:['Item do mercado','desejos',[['x','Item'],['qt','Quanto'],['v','Preço (R$)','money'],['wk','Quando','sel',[['t','Toda semana'],['l','Semana da lentilha'],['g','Semana da galinhada'],['r','Quando acabar']]]]],\nlanc:['Gasto','dinheiro',")
r("['rep','Repete todo mês','check']]]","['cc','No cartão de crédito','check'],['sw','Saiu do vale','sel',()=>[['','Não'],...vales().map(o=>[o.id,o.x])]],['rep','Repete todo mês','check']]]")
r("['x','O que comprar'],","['x','O que comprar'],['pc','Lista','sel',[['p','Preciso'],['q','Quero']]],")
r("lanc:()=>({d:hoje(),cat:'Outros'})","lanc:()=>({d:hoje(),cat:'Outros',s:'Saída'}),conta:()=>({area:'Dinheiro',s:'Saída'}),merc:()=>({wk:'t'})")
r("if(E.id)muda(E.id,o);","if(E.t==='conta'){if(o.dia)o.du=0;if(o.vr&&o.v>0)o.vm={[U.mes]:o.v}}if(E.id)muda(E.id,o);")
r("[[/^comprar? /,'Compras'],","[")
r("area:area(y)||'Dinheiro',st:'Juntando dinheiro'","area:area(y)||'Dinheiro',pc:/^(eu )?preciso/.test(n)||/^comprar? /.test(n)?'p':'q',st:/juntar/.test(n)?'Juntando dinheiro':'Quero'")
r("{const re=/^((eu )?(quero|","if(m=n.match(/^conta (?:fixa )?(?:de |da |do )?(.+?)(?: (?:de )?(?:r\\$ ?)?(\\d[\\d.,]*)(?: reais)?)?(?: (?:todo )?dia (\\d{1,2}))$/))return{t:'conta',x:cap(x.slice(n.indexOf(m[1]),n.indexOf(m[1])+m[1].length)),area:'Dinheiro',s:'Saída',dia:+m[3],...(m[2]?{v:num(m[2])}:{})};\n{const re=/^((eu )?(quero|")
r("quero (?=(um|uma|uns|umas) )) ?","quero (?=(um|uma|uns|umas) )|comprar?(?= )) ?")
r("/ifood|delivery|lanche|","/ifood|delivery|restaurante|hamburguer|marmita|lanche|")
r("s:e?'Entrada':'Saída',cat:ct,","s:e?'Entrada':'Saída',cat:ct,cc:!e&&/\\bcartao\\b|\\bcredito\\b/.test(n),sw:e?'':(q=>q?q.id:/\\bvale\\b/.test(n)||vales().some(o=>o.gp&&n.includes(norm(o.gp)))||ct==='Delivery'&&!/\\bcartao\\b|\\bcredito\\b|\\bpix\\b|dinheiro/.test(n)?valeD(ct):'')(vales().find(o=>n.includes(norm(o.x)))),")
i=s.rindex('<script>\n')+9;q=s[i:]
for x,y in [('Tarefas','Missões'),('Tarefa','Missão'),('Nova tarefa','Nova missão'),('Tarefas do dia','Missões do dia')]:q=re.sub(r'(?<![\w.$])'+x+r'(?![\w:(=.$])',y,q)
s=s[:i]+q
# Voltar do aparelho: toda troca de tela passa pelo mesmo caminho
s,k=re.subn(r'location\.hash=(?![=])','IRH.h=',s);print('telas',k)
s,k=re.subn(r"addEventListener\('hashchange',\(\)=>\{\$\('#q'\).*?classList\.add\('entra'\)\}\);",'',s,flags=re.S);assert k==1
i=s.rindex('<script>\n')+9;j=s.rindex('</script>');s=s[:i]+'function inicia(){\n'+s[i:j]+'\n}\ncarga();\n'+s[j:]
s,k=R2.subn(r'<link rel="stylesheet" href="(https://fonts[^"]+)">',r'<meta name="fonte" content="\1">',s);assert k==1
open('/home/user/bujo/painel/index.html','w').write(s)
js=s[s.rindex('<script>\n')+9:s.rindex('</script>')];open('chk.js','w').write(js)