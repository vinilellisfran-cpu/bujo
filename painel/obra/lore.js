// Lore: um capítulo por forma
const POC=[['Aurora','Ouro. As duas pedras descansam no seu peito.'],['Brasa','Rubra. O sangue corre antes de você.'],['Maré','Azul. A água pesa. Um passo já conta.'],['Eclipse','Violeta. Fogo e água na mesma taça.']],
LORE=[['A cidade apagada','Na última noite de 2026, a cidade perdeu a luz.\nCada conquista guardava um pedaço dela. Todas se partiram.\nVocê acordou no escuro, com sede e um microfone na mão.'],
['As quatro poções','Na cripta havia quatro frascos: Aurora, Brasa, Maré e Eclipse.\nNenhum é cura. Nenhum é veneno.\nEles mostram quem acordou naquele corpo.'],
['As duas pedras','Você achou um colar no pó. Uma pedra vermelha, uma pedra azul.\nElas brigam há séculos.\nQuem usa o colar anda com as duas.'],
['A primeira caça','Aqui não se caça gente. Se caça promessa esquecida.\nCada etapa feita devolve um caco de luz.\nAs ruas começaram a dizer seu nome.'],
['Criaturas de cristal','Alguém prendeu quatro criaturas antes de a cidade cair.\nElas ouviram seus passos.\nCristal só quebra para quem voltou no dia seguinte.'],
['O juramento','Você acendeu a primeira torre e ficou de guarda.\nTeve noite em que o mapa mudou sozinho.\nVocê seguiu pelo caminho novo.'],
['As quatro terras','Deserto, floresta, gelo, cidade alta.\nCada terra guarda conquistas de vidas diferentes.\nTodas são a sua.'],
['Runas elétricas','As runas não eram magia antiga. Eram circuitos.\nSeu sangue conduz corrente.\nOs prédios piscaram quando você cantou.'],
['O salão dos espelhos','Quatro reflexos esperavam no salão. Ouro, rubro, azul, violeta.\nVocê não quebrou nenhum espelho.\nSentou os quatro na mesma mesa.'],
['Aço e neon','Forjaram uma armadura com o que você já tinha feito.\nCada placa, um dia.\nEla pesa menos que o começo.'],
['O trono vazio','O trono da cidade nunca teve dono.\nEsperava alguém que caísse e levantasse com o mesmo nome.\nFalta acender o céu.'],
['Godlike','Todas as conquistas brilham de uma vez.\nA noite se ajoelha. A cidade canta sua voz.\nVocê não venceu a escuridão. Virou a luz dela.']];
const capH=i=>`<p class="cap">Capítulo ${i+1}</p><h2 id="fxh">${LORE[i][0]}</h2>${palco(Arte.retrato({...Arte.G,cq:cqDe(i),eq:{...Arte.G.eq,traje:`traje-${i}-0`}}))}<div class="lor">${LORE[i][1].split('\n').map((l,j)=>`<p style="--d:${.3+j*.9}s">${l}</p>`).join('')}</div>`,
cenaL=i=>{toca(LORE[i][1].split('\n').map((x,j)=>({q:[Math.min(3,Math.floor(i/3)),j===1?'':[0,4,3][j],j===1?['rt7','po3_1','in9','rt1','pc0','rt3','f1','rt1','hb13','in6','tl3','lg2'][i]:'',x,j===2?'l':j?'n':'r'],e:-1,i:j,n:3,t:`Capítulo ${i+1}`,s:LORE[i][0]})));if(!JG().lo?.[i])jogo({lo:{[i]:hoje()}})},
loreV=fm=>`<section class="card" id="lor"><div class="ch"><h2 style="flex:1">Crônicas da noite</h2><b class="ct">${fm+1} de ${LORE.length}</b></div><ol class="lol">${LORE.map((l,i)=>i<=fm?`<li><button data-a="cap" data-v="${i}"><b>${i+1}</b><span>${l[0]}</span>${JG().lo?.[i]?'':'<em class="tg p">Novo</em>'}</button></li>`:`<li class="fec"><b>${i+1}</b><span>${Arte.TRAJ[i][1]}</span><small>${faltaF(i)}</small></li>`).join('')}</ol><button class="btn s" data-a="intro" style="margin-top:12px">Rever intro</button></section>`;
