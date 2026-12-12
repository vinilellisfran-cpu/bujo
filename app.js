'use strict';

/* =========================================================
   ÁREAS DA VIDA
   n = nome · c = código curto · k = palavras que identificam a área
   ========================================================= */
const AREAS = [
  { n: 'Vida Pessoal e Relacionamentos', c: 'VP', s: 'Pessoal', k: 'mae|pai|irma|irmao|amig|aniversario|namor|famil|ligar|visita|hilda|gata|veterin|casa|faxina|limpar|lavar|mercado|feira|parente|avo|tia|tio|primo' },
  { n: 'Profissional', c: 'PR', s: 'Trabalho', k: 'reuniao|cliente|trabalho|job|briefing|apresentacao|entrega|equipe|chefe|freela|portfolio|curriculo|layout|arte final|aprovacao|empresa|escritorio|supervis|design|grafica|campanha' },
  { n: 'Saúde', c: 'SA', s: 'Saúde', k: 'medic|dentista|consulta|exame|remedio|academia|treino|corrida|caminhada|dieta|nutri|hospital|vacina|saude|fisio|pressao|ortoped|dermato' },
  { n: 'Financeiro', c: 'FI', s: 'Finanças', k: 'pagar|conta\\b|contas\\b|boleto|luz\\b|aluguel|fatura|cartao|banco|investi|salario|pix\\b|imposto|divida|orcamento|economizar|dinheiro|poupar|reserva|financ|gasto|renda' },
  { n: 'Bem-Estar', c: 'BE', s: 'Bem-estar', k: 'terapia|psico|meditar|meditacao|descansar|dormir|skincare|autocuidado|relaxar|respirar|massagem|sono' },
  { n: 'Lazer', c: 'LZ', s: 'Lazer', k: 'passeio|passear|viagem|viajar|praia|jogo|game|festa|bar\\b|parque|serie|role\\b|ferias|churrasco' },
  { n: 'Cultura', c: 'CU', s: 'Cultura', k: 'museu|exposicao|cinema|filme|teatro|livro|ler\\b|show|musica|documentario|leitura|bienal|sarau' },
  { n: 'Estudos', c: 'ES', s: 'Estudos', k: 'estudar|estudo|curso|aula|prova|faculdade|aprender|ingles|idioma|apostila|certificado|workshop|pos\\b|mba' },
  { n: 'Espiritualidade', c: 'EP', s: 'Espiritual', k: 'igreja|missa|orar|oracao|culto|templo|espiritual|gratidao|terreiro|benzer|rezar|biblia' },
  { n: 'Hobbies', c: 'HO', s: 'Hobbies', k: 'desenhar|desenho|lettering|foto|fotografia|cozinhar|receita|croche|tocar|violao|pintar|pintura|jardinagem|planta|bordado|costura|ilustra' },
  { n: 'Projetos Pessoais', c: 'PP', s: 'Projetos', k: 'projeto|empreend|negocio|site\\b|loja|marca\\b|app\\b|lancar|lancamento|instagram|perfil' }
];
const AN = AREAS.map(a => a.n);
const AREA_RE = AREAS.map(a => new RegExp('\\b(' + a.k + ')', 'g'));
const codeOf = n => (AREAS.find(a => a.n === n) || {}).s || '';
const idxOf = n => AN.indexOf(n);
const chip = n => n ? `<a class="chip" href="#/area/${idxOf(n)}" title="${esc(n)}">${codeOf(n)}</a>` : '';

function detectArea(text) {
  const t = norm(text || ''); let best = null, max = 0;
  AREA_RE.forEach((re, i) => { const m = t.match(re); if (m && m.length > max) { max = m.length; best = AN[i]; } });
  return best;
}

const HABITOS = ['tomar remédios', 'exercício físico', 'sobriedade', 'alimentação saudável', 'dormir bem', '2L de água', 'escovar os dentes 3x', 'passar fio dental', 'tomar banho', 'ler 1 capítulo de livro', 'sair de casa', 'conversar com amigo', 'responder mensagens', 'skincare'];
const HAB_AREA = {
  'tomar remédios': 'Saúde', 'exercício físico': 'Saúde', 'sobriedade': 'Saúde', 'alimentação saudável': 'Saúde', 'dormir bem': 'Bem-Estar',
  '2L de água': 'Saúde', 'escovar os dentes 3x': 'Saúde', 'passar fio dental': 'Saúde', 'tomar banho': 'Bem-Estar', 'ler 1 capítulo de livro': 'Cultura',
  'sair de casa': 'Bem-Estar', 'conversar com amigo': 'Vida Pessoal e Relacionamentos', 'responder mensagens': 'Vida Pessoal e Relacionamentos', 'skincare': 'Bem-Estar'
};
const DC = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const DL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const SYM = { tarefa: '•', evento: '○', nota: '–' };
const LISTAS = { ideias: 'banco de ideias', aprender: 'quero aprender', incomoda: 'me incomoda x como melhorar', comprar: 'quero comprar x por quê', compras: 'compras' };
const KEY = 'bujo-v1';

/* ====== datas ====== */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayD = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const today = () => ymd(todayD());
const monday = d => addDays(d, -((d.getDay() + 6) % 7));
const ym = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const curYm = () => ym(todayD());
const curY = () => todayD().getFullYear();
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
const fmtShort = s => { const d = fromYmd(s); return `${DC[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const fmtLong = s => { const d = fromYmd(s); return `${DL[d.getDay()]}, ${d.getDate()} de ${MES[d.getMonth()]}`; };
const fmtYm = k => { const [y, m] = k.split('-').map(Number); return `${MES[m - 1]} ${y}`; };
function weekNum(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 86400000 + 1) / 7);
}

/* ====== utilidades ====== */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const $ = s => document.querySelector(s);
function toast(msg, undo) {
  document.querySelectorAll('.toast').forEach(x => x.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">desfazer</button>' : ''}`;
  if (undo) t.querySelector('button').onclick = () => { undo(); t.remove(); };
  document.body.appendChild(t); setTimeout(() => t.remove(), undo ? 6000 : 2600);
}
// executa uma ação destrutiva e oferece "desfazer" por 6 segundos
function undoable(msg, fn) {
  const before = JSON.stringify(S);
  fn(); save();
  toast(msg, () => { S = migrate(JSON.parse(before)); save(); rerender(); });
}

/* ====== estado ====== */
function fresh() {
  return {
    v: 2, updatedAt: 0,
    entries: [],
    metas: [],
    lists: { ideias: [], aprender: [], incomoda: [], comprar: [], compras: [] },
    notasMes: {}, notasSemana: {},
    habitos: HABITOS.slice(), habitoArea: { ...HAB_AREA }, marcas: {},
    terapia: [], chat: [],
    settings: { geminiKey: '', model: 'gemini-flash-latest' }
  };
}
function migrate(d) {
  const s = Object.assign(fresh(), d);
  s.metas = s.metas || [];
  // versão 1: backlog por área e metas do mês em texto
  if (d.backlog) {
    for (const [area, arr] of Object.entries(d.backlog)) for (const it of arr || []) {
      s.metas.push({ id: it.id || uid(), nivel: 'ano', ano: curY(), area, text: it.text, done: !!it.done, parent: null, createdAt: Date.now() });
    }
    delete s.backlog;
  }
  if (d.metasMes) {
    for (const [mes, obj] of Object.entries(d.metasMes)) for (const [area, txt] of Object.entries(obj || {})) {
      String(txt || '').split('\n').map(x => x.trim()).filter(Boolean).forEach(t =>
        s.metas.push({ id: uid(), nivel: 'mes', mes, ano: Number(mes.slice(0, 4)), area, text: t, done: false, parent: null, createdAt: Date.now() }));
    }
    delete s.metasMes;
  }
  s.habitoArea = Object.assign({}, HAB_AREA, s.habitoArea || {});
  s.v = 2;
  return s;
}
let S = load();
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return migrate(JSON.parse(raw)); } catch (e) { /* sem armazenamento */ }
  return fresh();
}
let saveT = null;
function save() {
  S.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* cheio ou bloqueado */ }
  clearTimeout(saveT); saveT = setTimeout(() => Sync.push(), 1200);
}

/* filtro de área (vale para hoje, semana e mês) */
const F = { area: null };
const passF = x => !F.area || x.area === F.area;
function filterBar() {
  return `<div class="filter"><button data-act="filter" data-a="" class="${!F.area ? 'on' : ''}">todas</button>${AREAS.map(a => `<button data-act="filter" data-a="${esc(a.n)}" class="${F.area === a.n ? 'on' : ''}" title="${esc(a.n)}">${a.s}</button>`).join('')}</div>
  ${F.area ? `<p class="small muted" style="margin:0 0 8px">mostrando só: <b>${esc(F.area)}</b></p>` : ''}`;
}

/* =========================================================
   METAS (ano → mês → tarefas)
   ========================================================= */
const findM = id => S.metas.find(m => m.id === id);
const metasAno = (y, area) => S.metas.filter(m => m.nivel === 'ano' && m.ano === Number(y) && (!area || m.area === area));
const metasMes = (k, area) => S.metas.filter(m => m.nivel === 'mes' && m.mes === k && (!area || m.area === area));
const childrenOf = id => S.metas.filter(m => m.parent === id);
function addMeta(o) {
  const parent = o.parent ? findM(o.parent) : null;
  const m = {
    id: uid(), nivel: o.nivel, text: (o.text || '').trim(), area: o.area || (parent && parent.area) || detectArea(o.text) || null,
    ano: Number(o.ano || (o.mes ? o.mes.slice(0, 4) : curY())), mes: o.nivel === 'mes' ? (o.mes || curYm()) : null,
    parent: parent ? parent.id : null, done: false, createdAt: Date.now()
  };
  if (!m.text) return null;
  S.metas.push(m); save(); return m;
}
function tasksOf(id) {
  const ids = new Set([id, ...childrenOf(id).map(c => c.id)]);
  return S.entries.filter(e => e.meta && ids.has(e.meta) && e.status !== 'migrada' && e.status !== 'agendada');
}
function progress(m) {
  const ts = tasksOf(m.id).filter(e => e.type === 'tarefa' && e.status !== 'cancelada');
  const ch = m.nivel === 'ano' ? childrenOf(m.id) : [];
  const total = ts.length + ch.length;
  const done = ts.filter(e => e.status === 'feita').length + ch.filter(c => c.done).length;
  if (m.done) return { pct: 100, done, total };
  return { pct: total ? Math.round(done / total * 100) : 0, done, total };
}
const bar = pct => `<div class="prog" aria-label="${pct}%"><i style="width:${pct}%"></i></div>`;
function metaRow(m, opts = {}) {
  const p = progress(m); const par = m.parent && findM(m.parent);
  return `<div class="meta ${m.done ? 'done' : ''}">
    <div class="mrow">
      <input type="checkbox" ${m.done ? 'checked' : ''} data-act="metaDone" data-id="${m.id}" aria-label="meta cumprida">
      <a class="mtext" href="#/meta/${m.id}">${esc(m.text)}${opts.noChip ? '' : chip(m.area)}</a>
      <span class="mcount">${p.done}/${p.total}</span>
      <button class="more" data-act="metaMenu" data-id="${m.id}" aria-label="opções">⋯</button>
    </div>
    ${par && !opts.noParent ? `<a class="link" href="#/meta/${par.id}">↳ meta do ano: ${esc(par.text)}</a>` : ''}
    ${bar(p.pct)}
  </div>`;
}
const metaLabel = m => m ? `${m.nivel === 'ano' ? 'ano' : fmtYm(m.mes)} · ${m.text}` : '';

/* =========================================================
   ENTRADAS (registro rápido)
   ========================================================= */
function addEntry(o) {
  const meta = o.meta ? findM(o.meta) : null;
  const e = {
    id: uid(), type: o.type || 'tarefa', text: (o.text || '').trim(), date: o.date || null, week: o.week || null,
    time: o.time || null, area: o.area || (meta && meta.area) || detectArea(o.text) || null, meta: meta ? meta.id : null,
    priority: !!o.priority, status: 'aberta', createdAt: Date.now()
  };
  if (!e.text) return null;
  S.entries.push(e); save(); return e;
}
const findE = id => S.entries.find(e => e.id === id);
function toggleEntry(id) {
  const e = findE(id); if (!e || e.type === 'nota') return;
  e.status = e.status === 'feita' ? 'aberta' : 'feita'; save();
}
function moveEntry(id, date) {
  const e = findE(id); if (!e) return;
  const sameMonth = e.date && date.slice(0, 7) === e.date.slice(0, 7);
  e.status = sameMonth || !e.date ? 'migrada' : 'agendada';
  S.entries.push({ ...e, id: uid(), date, week: null, status: 'aberta', from: e.id, createdAt: Date.now() });
  save();
}
function symOf(e) {
  if (e.status === 'feita') return e.type === 'evento' ? '⦻' : '×';
  if (e.status === 'migrada') return '>';
  if (e.status === 'agendada') return '<';
  return SYM[e.type] || '•';
}
const byTime = (a, b) => (a.time || '99') < (b.time || '99') ? -1 : (a.time || '99') > (b.time || '99') ? 1 : a.createdAt - b.createdAt;
const entriesOn = d => S.entries.filter(e => e.date === d && passF(e)).sort(byTime);

function entryRow(e, opts = {}) {
  const m = e.meta && findM(e.meta);
  return `<li class="entry ${e.status}">
    <button class="sym" data-act="toggle" data-id="${e.id}" aria-label="marcar">${symOf(e)}</button>
    <div class="etext">${e.priority ? '<b>*</b> ' : ''}${e.time ? `<span class="etime">${esc(e.time)}</span>` : ''}${esc(e.text)}${opts.showDate && e.date ? ` <span class="muted small">· ${fmtShort(e.date)}</span>` : ''}${chip(e.area)}
      ${m && !opts.noMeta ? `<a class="link" href="#/meta/${m.id}">↳ ${esc(m.text)}</a>` : ''}</div>
    <button class="more" data-act="menu" data-id="${e.id}" aria-label="opções">⋯</button>
  </li>`;
}
const list = (arr, opts) => arr.length ? `<ul class="entries">${arr.map(e => entryRow(e, opts)).join('')}</ul>` : `<div class="empty">nada aqui</div>`;

/* ====== interpretador local (funciona sem internet e sem chave) ====== */
const WD = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
function parseQuick(raw, baseDate, weekMon) {
  let text = raw.normalize('NFC').trim();
  let type = null, priority = false, date = null, time = null;
  const pre = text.match(/^([•.○–\-*!])\s*/);
  if (pre) {
    const c = pre[1];
    if (c === '•' || c === '.') type = 'tarefa';
    else if (c === '○') type = 'evento';
    else if (c === '–' || c === '-') type = 'nota';
    else if (c === '*') priority = true;
    text = text.slice(pre[0].length);
  }
  let n = norm(text);
  const cut = (m) => { text = text.slice(0, m.index) + ' ' + text.slice(m.index + m[0].length); n = norm(text); };

  let m;
  if ((m = n.match(/^(comprar|compra)\s+/))) return { kind: 'list', list: 'compras', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^ideia:?\s+/))) return { kind: 'list', list: 'ideias', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^(quero aprender|aprender)\s+/))) return { kind: 'list', list: 'aprender', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^meta( do ano| do mes)?:?\s+/))) return { kind: 'meta', nivel: /ano/.test(m[0]) ? 'ano' : 'mes', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^(nota|anotar|anota):?\s+/))) { type = 'nota'; text = text.slice(m[0].length); n = norm(text); }

  const base = todayD();
  if ((m = n.match(/\bdepois de amanha\b/))) { date = addDays(base, 2); cut(m); }
  else if ((m = n.match(/\bamanha\b/))) { date = addDays(base, 1); cut(m); }
  else if ((m = n.match(/\bhoje\b/))) { date = base; cut(m); }
  else if ((m = n.match(/\b(?:(?:na|no|nesta|neste|proxima|proximo|essa|esta)\s+)?(segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:[- ]feira)?\b/))) {
    const w = WD.indexOf(m[1]);
    if (weekMon) date = addDays(fromYmd(weekMon), (w + 6) % 7);
    else { let diff = (w - base.getDay() + 7) % 7; if (diff === 0) diff = 7; date = addDays(base, diff); }
    cut(m);
  } else if ((m = n.match(/\b(?:dia\s+)?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/))) {
    let y = m[3] ? Number(m[3]) : base.getFullYear(); if (y < 100) y += 2000;
    date = new Date(y, Number(m[2]) - 1, Number(m[1]));
    if (!m[3] && date < base) date.setFullYear(y + 1);
    cut(m);
  } else if ((m = n.match(/\bdia\s+(\d{1,2})\b/))) {
    date = new Date(base.getFullYear(), base.getMonth(), Number(m[1]));
    if (date < base) date = new Date(base.getFullYear(), base.getMonth() + 1, Number(m[1]));
    cut(m);
  }
  if ((m = n.match(/\b(?:as\s+|a\s+)?(\d{1,2})(?:h|:)(\d{2})?(?:min)?\b/)) || (m = n.match(/\bas\s+(\d{1,2})\b/))) {
    const h = Number(m[1]); const mi = m[2] ? Number(m[2]) : 0;
    if (h < 24 && mi < 60) { time = `${pad(h)}:${pad(mi)}`; cut(m); }
  }
  text = text.replace(/\s{2,}/g, ' ').replace(/^\s*(de|no|na|em|para|pra)\s+/i, '').replace(/\s+(de|no|na|em|e)\s*$/i, '').trim();
  if (!type) type = time || /\b(aniversario|consulta|reuniao|festa|show|viagem|dentista|medico|terapia|exame)\b/.test(norm(text)) ? 'evento' : 'tarefa';
  return { kind: 'entry', type, text, date: date ? ymd(date) : (baseDate || null), time, priority, area: detectArea(raw) };
}
function applyParsed(p, fallbackDate, extra = {}) {
  if (p.kind === 'list') {
    if (!p.text) return null;
    S.lists[p.list].push({ id: uid(), text: p.text, extra: '', done: false, area: detectArea(p.text) }); save();
    return `${LISTAS[p.list]}: ${p.text}`;
  }
  if (p.kind === 'meta') {
    const m = addMeta({ nivel: p.nivel, text: p.text, area: extra.area || F.area });
    return m ? `meta ${m.nivel === 'ano' ? 'do ano' : 'do mês'}: ${m.text} ${m.area ? '(' + codeOf(m.area) + ')' : ''}` : null;
  }
  const e = addEntry({ ...p, date: p.date || fallbackDate, area: extra.area || (extra.meta && findM(extra.meta) ? findM(extra.meta).area : null) || F.area || p.area, meta: extra.meta });
  return e ? `${symOf(e)} ${e.time ? e.time + ' ' : ''}${e.text}${e.date ? ' · ' + fmtShort(e.date) : ''}${e.area ? ' · ' + codeOf(e.area) : ''}` : null;
}

/* =========================================================
   NAVEGAÇÃO
   ========================================================= */
const NAV = [
  { r: 'hoje', ic: '•', t: 'hoje' },
  { r: 'semana', ic: '▦', t: 'semana' },
  { r: 'mes', ic: '▢', t: 'mês' },
  { r: 'ano', ic: '▤', t: 'ano' },
  { r: 'metas', ic: '◎', t: 'plano do ano', b: 'plano' },
  { r: 'areas', ic: '◫', t: 'áreas' },
  { r: 'listas', ic: '☰', t: 'listas' },
  { r: 'terapia', ic: '☆', t: 'terapia' },
  { r: 'chat', ic: '✎', t: 'chat' },
  { r: 'regras', ic: '?', t: 'regras' },
  { r: 'ajustes', ic: '⚙', t: 'ajustes' }
];
const BOTTOM = ['hoje', 'semana', 'mes', 'metas'];
function navHTML(cur) {
  if (cur === 'meta') cur = 'metas';
  if (cur === 'area') cur = 'areas';
  $('#side').innerHTML = `<div class="brand"><span class="tag">bullet journal</span></div>` +
    NAV.map(n => `<a href="#/${n.r}" class="${cur === n.r ? 'on' : ''}">${n.t}</a>`).join('');
  const inMore = !BOTTOM.includes(cur);
  $('#bottom').innerHTML = BOTTOM.map(r => { const n = NAV.find(x => x.r === r); return `<a href="#/${r}" class="${cur === r ? 'on' : ''}"><span class="ic">${n.ic}</span>${n.b || n.t}</a>`; }).join('') +
    `<button data-act="moreNav" class="${inMore ? 'on' : ''}"><span class="ic">⋯</span>mais</button>`;
  $('#fab').hidden = cur === 'chat';
}
function route() {
  let [r, a] = (location.hash.replace(/^#\/?/, '') || 'hoje').split('/');
  if (r === 'dia') r = 'hoje';
  a = a ? decodeURIComponent(a) : a;
  navHTML(r);
  const V = {
    hoje: () => vDia(a || today()), semana: () => vSemana(a), mes: () => vMes(a), ano: () => vAno(a),
    metas: () => vMetas(a), meta: () => vMeta(a), areas: vAreas, area: () => vArea(a),
    listas: () => vListas(a), terapia: () => vTerapia(a), chat: vChat, regras: vRegras, ajustes: vAjustes
  };
  $('#main').innerHTML = (V[r] || V.hoje)();
  if (r === 'chat') afterChat();
}
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
const rerender = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };

/* =========================================================
   TELAS
   ========================================================= */
function quickForm(date, opts = {}) {
  return `<form class="quick" data-form="quick" data-date="${date || ''}" data-week="${opts.week || ''}" data-meta="${opts.meta || ''}">
    <select name="t" aria-label="tipo"><option value="">auto</option><option value="tarefa">• tarefa</option><option value="evento">○ evento</option><option value="nota">– nota</option></select>
    <input type="text" name="q" placeholder="${opts.ph || 'ex.: dentista quinta 15h'}" autocomplete="off">
    <button aria-label="adicionar">+</button></form>`;
}

/* ---------- registro diário ---------- */
function vDia(d) {
  const isToday = d === today();
  const prev = ymd(addDays(fromYmd(d), -1)), next = ymd(addDays(fromYmd(d), 1));
  const pend = isToday ? S.entries.filter(e => e.type === 'tarefa' && e.status === 'aberta' && e.date && e.date < d && passF(e)).sort((a, b) => a.date < b.date ? -1 : 1) : [];
  const weekT = isToday ? S.entries.filter(e => e.week === ymd(monday(todayD())) && !e.date && e.status === 'aberta' && passF(e)) : [];
  return `
  <div class="top"><span class="tag">registro diário</span>
    <div class="pager"><button data-go="#/dia/${prev}" aria-label="dia anterior">‹</button>
    ${isToday ? '' : `<button data-go="#/hoje">hoje</button>`}
    <button data-go="#/dia/${next}" aria-label="próximo dia">›</button></div></div>
  <p class="big-date">${fmtLong(d)}</p>
  ${filterBar()}
  ${quickForm(d)}
  <div class="box">${entriesOn(d).length ? list(entriesOn(d)) : '<div class="empty">Nada anotado neste dia.<br>Escreva no campo acima ou toque em ✎ para falar.</div>'}</div>
  ${pend.length ? `<h2 class="sec">pendentes de dias anteriores</h2>
    <p class="muted small">Leve para hoje o que ainda importa. Risque o que não importa mais.</p>
    <div class="box"><ul class="entries">${pend.map(e => `<li class="entry">
      <span class="sym">•</span><div class="etext">${esc(e.text)} <span class="muted small">· ${fmtShort(e.date)}</span>${chip(e.area)}</div>
      <button class="btn" data-act="migrateToday" data-id="${e.id}">› hoje</button>
      <button class="more" data-act="cancelE" data-id="${e.id}" aria-label="riscar">✕</button></li>`).join('')}</ul></div>` : ''}
  ${weekT.length ? `<h2 class="sec">tarefas da semana sem dia</h2><div class="box"><ul class="entries">${weekT.map(e => `<li class="entry">
      <span class="sym">•</span><div class="etext">${esc(e.text)}${chip(e.area)}</div>
      <button class="btn" data-act="toDay" data-id="${e.id}" data-d="${d}">› hoje</button></li>`).join('')}</ul></div>` : ''}
  ${isToday ? focoMes() : ''}`;
}
function focoMes() {
  const ms = metasMes(curYm()).filter(m => !m.done && passF(m));
  if (!ms.length) return `<h2 class="sec">metas do mês</h2><div class="box"><div class="empty">Nenhuma meta para ${MES[todayD().getMonth()]}. <a href="#/mes">Definir no mês</a>.</div></div>`;
  return `<h2 class="sec">foco do mês</h2><div class="box">${ms.map(m => metaRow(m, { noParent: true })).join('')}</div>`;
}

/* ---------- semana ---------- */
function vSemana(a) {
  const mon = a ? fromYmd(a) : monday(todayD());
  const mk = ymd(mon);
  const prev = ymd(addDays(mon, -7)), next = ymd(addDays(mon, 7));
  const t = today();
  const days = [...Array(7)].map((_, i) => ymd(addDays(mon, i)));
  const marks = S.marcas[mk] || {};
  const tasks = S.entries.filter(e => e.week === mk && !e.date && !e.meta && passF(e)).sort(byTime);
  const habs = S.habitos.map((h, i) => [h, i]).filter(([h]) => !F.area || S.habitoArea[h] === F.area);
  const monthMetas = metasMes(ym(mon)).filter(m => !m.done && passF(m));
  return `
  <div class="top"><span class="tag">planejamento semanal</span>
    <div class="pager"><button data-go="#/semana/${prev}">‹</button>
    <span class="lbl small">semana ${weekNum(mon)} · ${MES[mon.getMonth()]} · ${mon.getFullYear()}</span>
    <button data-go="#/semana/${next}">›</button></div></div>
  ${filterBar()}
  <div class="grid2">
    <div>
      <h2 class="sec">compromissos</h2>
      <div class="days">${days.map(d => { const dd = fromYmd(d); const es = entriesOn(d); return `
        <div class="day ${d === t ? 'today' : ''}">
          <div class="dname"><a href="#/dia/${d}"><div class="small">${pad(dd.getDate())}/${pad(dd.getMonth() + 1)}</div>${DL[dd.getDay()]}</a></div>
          <div class="dbody">${es.length ? `<ul class="entries">${es.map(e => entryRow(e)).join('')}</ul>` : ''}
            <form class="mini" data-form="quick" data-date="${d}"><input name="q" placeholder="adicionar" autocomplete="off"><button aria-label="adicionar">+</button></form></div>
        </div>`; }).join('')}</div>
    </div>
    <div>
      <h2 class="sec">metas do mês nesta semana</h2>
      <p class="small muted" style="margin-top:0">O passo a passo de cada meta. Cada tarefa feita enche a barra.</p>
      ${monthMetas.length ? monthMetas.map(m => weekMetaBlock(m, mk, days)).join('') : `<div class="box"><div class="empty">nenhuma meta neste mês. <a href="#/metas/${mon.getFullYear()}">abrir o plano do ano</a></div></div>`}
      <h2 class="sec">tarefas da semana</h2>
      <div class="box">${tasks.length ? `<ul class="entries">${tasks.map(e => entryRow(e)).join('')}</ul>` : ''}
        <form class="mini" data-form="quick" data-week="${mk}"><input name="q" placeholder="nova tarefa sem dia" autocomplete="off"><button aria-label="adicionar">+</button></form></div>
      <h2 class="sec">hábitos</h2>
      <div class="box" style="overflow-x:auto"><table class="habits"><tr><th></th>${['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(x => `<th>${x}</th>`).join('')}</tr>
        ${habs.map(([h, hi]) => `<tr><td class="h"><button class="hname" data-act="habArea" data-h="${hi}">${esc(h)}</button>${chip(S.habitoArea[h])}</td>${[...Array(7)].map((_, di) => { const on = marks[h] && marks[h][di]; return `<td><button class="hcell ${on ? 'on' : ''}" data-act="habit" data-w="${mk}" data-h="${hi}" data-d="${di}" aria-label="${esc(h)} ${DC[(di + 1) % 7]}">${on ? '×' : ''}</button></td>`; }).join('')}</tr>`).join('')}
      </table><p class="small muted">toque no nome do hábito para mudar a área.</p></div>
      <h2 class="sec">compras</h2>
      ${checkList('compras')}
      <h2 class="sec">notas</h2>
      <textarea data-bind="notasSemana.${mk}" placeholder="notas da semana">${esc(S.notasSemana[mk] || '')}</textarea>
    </div>
  </div>`;
}

function checkList(key) {
  const arr = S.lists[key];
  return `<div class="box">${arr.map(it => `<div class="check ${it.done ? 'done' : ''}">
      <input type="checkbox" ${it.done ? 'checked' : ''} data-act="checkItem" data-l="${key}" data-id="${it.id}" aria-label="feito">
      <span class="ctext">${esc(it.text)}${chip(it.area)}</span>
      ${key !== 'compras' ? `<button class="more" data-act="itemMenu" data-l="${key}" data-id="${it.id}" aria-label="opções">⋯</button>` : ''}
      <button class="x" data-act="delItem" data-l="${key}" data-id="${it.id}" aria-label="apagar">✕</button></div>`).join('') || '<div class="empty">vazio</div>'}
    <form class="mini" data-form="item" data-l="${key}"><input name="q" placeholder="adicionar" autocomplete="off"><button aria-label="adicionar">+</button></form></div>`;
}

/* ---------- mês ---------- */
function vMes(a) {
  const base = a ? fromYmd(a + '-01') : new Date(curY(), todayD().getMonth(), 1);
  const y = base.getFullYear(), m = base.getMonth(), key = ym(base);
  const prev = ym(new Date(y, m - 1, 1)), next = ym(new Date(y, m + 1, 1));
  const off = base.getDay(), n = daysIn(y, m), t = today();
  const cells = [];
  for (let i = 0; i < off; i++) cells.push('<div class="c off"></div>');
  for (let d = 1; d <= n; d++) {
    const ds = `${key}-${pad(d)}`; const es = entriesOn(ds).filter(e => e.status !== 'migrada');
    cells.push(`<a class="c ${ds === t ? 'today' : ''}" href="#/dia/${ds}"><div class="n">${d}</div>${es.slice(0, 3).map(e => `<div class="ci">${symOf(e)} ${esc(e.text)}</div>`).join('')}${es.length > 3 ? `<div class="ci">+${es.length - 3}</div>` : ''}</a>`);
  }
  const areas = F.area ? [F.area] : AN;
  return `
  <div class="top"><span class="tag">agenda mensal</span>
    <div class="pager"><button data-go="#/mes/${prev}">‹</button><span class="lbl">${MES[m]} ${y}</span><button data-go="#/mes/${next}">›</button></div></div>
  ${filterBar()}
  <div class="cal">${DC.map(d => `<div class="wd">${d}</div>`).join('')}${cells.join('')}</div>
  <h2 class="sec"><span class="tag sm">metas do mês</span></h2>
  <p class="small muted">Cada meta do mês pode sair de uma meta do ano. As tarefas ligadas a ela enchem a barra.</p>
  ${areas.map(ar => areaBlockMes(ar, key, y)).join('')}
  <label class="lb">notas do mês</label><textarea data-bind="notasMes.${key}">${esc(S.notasMes[key] || '')}</textarea>`;
}
function areaBlockMes(ar, key, y) {
  const ms = metasMes(key, ar);
  const anos = metasAno(y, ar).filter(x => !x.done);
  const sug = anos.filter(x => !childrenOf(x.id).some(c => c.mes === key));
  return `<details class="area" ${ms.length || sug.length || F.area ? "open" : ""}>
    <summary><b style="font-weight:500">${esc(ar)}</b> <span class="muted small" style="margin-left:6px">${ms.length || ''}</span></summary>
    <div class="in">
      ${ms.map(x => metaRow(x, { noChip: true })).join('')}
      ${sug.map(x => `<button class="sug" data-act="bringMeta" data-id="${x.id}" data-mes="${key}">+ trazer meta do ano: ${esc(x.text)}</button>`).join('')}
      <form class="addmeta" data-form="meta" data-nivel="mes" data-mes="${key}" data-area="${esc(ar)}">
        ${anos.length ? `<select name="p" aria-label="meta do ano"><option value="">sem meta do ano</option>${anos.map(x => `<option value="${x.id}">↳ ${esc(x.text)}</option>`).join('')}</select>` : ''}
        <div class="row"><input name="q" placeholder="nova meta do mês" autocomplete="off"><button aria-label="adicionar">+</button></div>
      </form>
    </div></details>`;
}

/* ---------- plano do ano: 12 metas por área, uma por mês ---------- */
function slotRow(ar, y, i) {
  const key = `${y}-${pad(i + 1)}`; const cur = key === curYm();
  const ms = metasMes(key, ar); const m = ms[0];
  const lbl = `<a href="#/mes/${key}" class="slotm ${cur ? 'cur' : ''}">${MES[i].slice(0, 3)}</a>`;
  if (!m) return `<div class="slot ${cur ? 'cur' : ''}">${lbl}<input placeholder="meta de ${MES[i]}" data-slot="1" data-area="${esc(ar)}" data-mes="${key}" autocomplete="off"><span></span><span></span></div>`;
  const p = progress(m);
  return `<div class="slot ${cur ? 'cur' : ''} ${m.done ? 'done' : ''}">${lbl}
    <div><input value="${esc(m.text)}" data-bind="metas.#${m.id}.text" aria-label="meta de ${MES[i]}">${bar(p.pct)}</div>
    <input type="checkbox" ${m.done ? 'checked' : ''} data-act="metaDone" data-id="${m.id}" aria-label="cumprida">
    <a href="#/meta/${m.id}" class="slotgo" aria-label="abrir">${p.done}/${p.total} ›</a></div>
    ${ms.length > 1 ? `<div class="small muted" style="padding-left:52px">+${ms.length - 1} outra(s) meta(s) neste mês</div>` : ''}`;
}
function vMetas(a) {
  const y = Number(a) || curY();
  const mesAll = S.metas.filter(m => m.nivel === 'mes' && m.ano === y);
  const done = mesAll.filter(m => m.done).length;
  return `<div class="top"><span class="tag">plano do ano</span>
    <div class="pager"><button data-go="#/metas/${y - 1}">‹</button><span class="lbl">${y}</span><button data-go="#/metas/${y + 1}">›</button></div></div>
  <p class="small muted">12 metas por área. Uma por mês. ${done} de ${mesAll.length} cumpridas.</p>
  <p class="small muted">Escreva a meta no mês. Toque em › para abrir e criar as tarefas.</p>
  ${filterBar()}
  ${(F.area ? [F.area] : AN).map(ar => { const anos = metasAno(y, ar); const n = mesAll.filter(m => m.area === ar).length; return `<details class="area" ${n || anos.length || F.area ? 'open' : ''}>
    <summary><b style="font-weight:500">${esc(ar)}</b> <span class="muted small" style="margin-left:6px">${n}/12</span></summary>
    <div class="in">
      <p class="small" style="margin:4px 0">objetivo do ano (opcional)</p>
      ${anos.map(m => metaRow(m, { noChip: true })).join('')}
      ${anos.length ? '' : `<form class="addmeta" data-form="meta" data-nivel="ano" data-ano="${y}" data-area="${esc(ar)}"><div class="row"><input name="q" placeholder="ex.: ter uma reserva de emergência" autocomplete="off"><button aria-label="adicionar">+</button></div></form>`}
      <p class="small" style="margin:12px 0 4px">metas de cada mês</p>
      ${[...Array(12)].map((_, i) => slotRow(ar, y, i)).join('')}
    </div></details>`; }).join('')}`;
}

/* desenrolar na semana: cada meta do mês com as tarefas desta semana */
function weekMetaBlock(m, mk, days) {
  const ts = tasksOf(m.id).filter(e => (e.date && days.includes(e.date)) || e.week === mk).sort(byTime);
  const p = progress(m);
  return `<div class="box" style="margin-bottom:8px">
    <div class="mrow" style="display:flex;gap:8px;align-items:flex-start">
      <a class="mtext" href="#/meta/${m.id}" style="flex:1;text-decoration:none;font-weight:500">${esc(m.text)}${chip(m.area)}</a>
      <span class="mcount small muted">${p.done}/${p.total}</span></div>
    ${bar(p.pct)}
    ${ts.length ? `<ul class="entries" style="margin-top:6px">${ts.map(e => entryRow(e, { showDate: true, noMeta: true })).join('')}</ul>` : '<div class="empty">nenhum passo nesta semana</div>'}
    <form class="mini" data-form="quick" data-week="${mk}" data-meta="${m.id}"><input name="q" placeholder="passo desta semana (ex.: quarta guardar 50)" autocomplete="off"><button aria-label="adicionar">+</button></form>
  </div>`;
}

/* ---------- uma meta ---------- */
function vMeta(id) {
  const m = findM(id); if (!m) return '<p>meta não encontrada. <a href="#/metas">voltar</a></p>';
  const p = progress(m); const par = m.parent && findM(m.parent);
  const tasks = tasksOf(m.id).sort((a, b) => (a.date || a.week || '9') < (b.date || b.week || '9') ? -1 : 1);
  const open = tasks.filter(e => e.status === 'aberta'), closed = tasks.filter(e => e.status !== 'aberta');
  const kids = m.nivel === 'ano' ? childrenOf(m.id).sort((a, b) => a.mes < b.mes ? -1 : 1) : [];
  const hasCur = kids.some(k => k.mes === curYm());
  return `<div class="top"><span class="tag">${m.nivel === 'ano' ? 'meta do ano' : 'meta do mês'}</span>
    <div class="pager"><button data-go="${m.nivel === 'ano' ? '#/metas/' + m.ano : '#/mes/' + m.mes}">‹ voltar</button></div></div>
  <div class="crumb">${m.area ? `<a href="#/area/${idxOf(m.area)}">${esc(m.area)}</a> › ` : ''}${par ? `<a href="#/meta/${par.id}">${esc(par.text)}</a> › ` : ''}${m.nivel === 'mes' ? fmtYm(m.mes) : m.ano}</div>
  <div class="box">
    <div class="meta ${m.done ? 'done' : ''}" style="border:0"><div class="mrow">
      <input type="checkbox" ${m.done ? 'checked' : ''} data-act="metaDone" data-id="${m.id}" aria-label="meta cumprida">
      <span class="mtext" style="font-size:20px;font-weight:500">${esc(m.text)}${chip(m.area)}</span>
      <button class="more" data-act="metaMenu" data-id="${m.id}" aria-label="opções">⋯</button></div>
      ${bar(p.pct)}<p class="small muted" style="margin:6px 0 0">${p.pct}% · ${p.done} de ${p.total} passos feitos</p></div>
  </div>
  ${m.nivel === 'ano' ? `<h2 class="sec">metas do mês ligadas</h2>
    <div class="box">${kids.map(k => `<p class="small muted" style="margin:8px 0 0">${fmtYm(k.mes)}</p>${metaRow(k, { noParent: true, noChip: true })}`).join('') || '<div class="empty">nenhuma ainda</div>'}
    ${hasCur ? '' : `<button class="sug" data-act="bringMeta" data-id="${m.id}" data-mes="${curYm()}">+ criar meta de ${MES[todayD().getMonth()]} a partir desta</button>`}
    <form class="addmeta" data-form="meta" data-nivel="mes" data-mes="${curYm()}" data-parent="${m.id}" data-area="${esc(m.area || '')}"><div class="row"><input name="q" placeholder="nova meta de ${MES[todayD().getMonth()]} para esta meta" autocomplete="off"><button aria-label="adicionar">+</button></div></form></div>` : ''}
  <h2 class="sec">tarefas desta meta</h2>
  ${quickForm('', { meta: m.id, week: ymd(monday(todayD())), ph: 'ex.: pesquisar preços sexta' })}
  <div class="box">${open.length ? list(open, { showDate: true, noMeta: m.nivel === 'mes' }) : '<div class="empty">nenhuma tarefa aberta</div>'}</div>
  ${closed.length ? `<h2 class="sec">feitas e riscadas</h2><div class="box">${list(closed, { showDate: true, noMeta: m.nivel === 'mes' })}</div>` : ''}`;
}

/* ---------- áreas ---------- */
function areaStats(ar) {
  const k = curYm();
  const mo = S.entries.filter(e => e.area === ar && e.type === 'tarefa' && e.status !== 'migrada' && e.status !== 'agendada' && e.status !== 'cancelada' && (e.date ? e.date.startsWith(k) : e.week && e.week.startsWith(k)));
  return {
    ano: metasAno(curY(), ar).length, mes: metasMes(k, ar).length,
    abertas: S.entries.filter(e => e.area === ar && e.type === 'tarefa' && e.status === 'aberta').length,
    feitas: mo.filter(e => e.status === 'feita').length, total: mo.length
  };
}
function vAreas() {
  return `<div class="top"><span class="tag">áreas da vida</span></div>
  <p class="small muted">Cada área junta as metas do ano, as metas do mês, as tarefas, os hábitos e as notas da terapia.</p>
  <div class="cards">${AN.map((ar, i) => { const s = areaStats(ar); const pct = s.total ? Math.round(s.feitas / s.total * 100) : 0; return `
    <a class="card" href="#/area/${i}"><div class="ttl"><span class="chip lg">${codeOf(ar)}</span>${esc(ar)}</div>
      <div class="nums">metas do ano: ${s.ano} · do mês: ${s.mes}<br>tarefas abertas: ${s.abertas} · feitas no mês: ${s.feitas}/${s.total}</div>${bar(pct)}</a>`; }).join('')}</div>`;
}
function vArea(i) {
  const ar = AN[Number(i)]; if (!ar) return vAreas();
  const s = areaStats(ar);
  const open = S.entries.filter(e => e.area === ar && e.status === 'aberta' && e.type !== 'nota').sort((a, b) => (a.date || a.week || '9') < (b.date || b.week || '9') ? -1 : 1);
  const pre = S.terapia.filter(t => t.tipo === 'pre' && t.notas && t.notas[ar]).sort((a, b) => a.data < b.data ? 1 : -1)[0];
  const mk = ymd(monday(todayD())); const marks = S.marcas[mk] || {};
  const habs = S.habitos.filter(h => S.habitoArea[h] === ar);
  const items = ['ideias', 'aprender', 'incomoda', 'comprar'].flatMap(l => S.lists[l].filter(it => it.area === ar).map(it => ({ ...it, l })));
  return `<div class="top"><span class="tag">${esc(ar.toLowerCase())}</span><div class="pager"><button data-go="#/areas">‹ áreas</button></div></div>
  <div class="box"><p style="margin:0">tarefas feitas no mês: <b>${s.feitas}/${s.total}</b></p>${bar(s.total ? Math.round(s.feitas / s.total * 100) : 0)}
    ${pre ? `<p class="small" style="margin:8px 0 0">última nota na pré terapia (${fmtShort(pre.data)}): ${'★'.repeat(pre.notas[ar])}${'☆'.repeat(5 - pre.notas[ar])}</p>` : ''}</div>
  <h2 class="sec">metas do ano ${curY()}</h2>
  <div class="box">${metasAno(curY(), ar).map(m => metaRow(m, { noChip: true })).join('') || '<div class="empty">nenhuma</div>'}
    <form class="addmeta" data-form="meta" data-nivel="ano" data-ano="${curY()}" data-area="${esc(ar)}"><div class="row"><input name="q" placeholder="nova meta do ano" autocomplete="off"><button aria-label="adicionar">+</button></div></form></div>
  <h2 class="sec">metas de ${MES[todayD().getMonth()]}</h2>
  <div class="box">${metasMes(curYm(), ar).map(m => metaRow(m, { noChip: true })).join('') || '<div class="empty">nenhuma</div>'}</div>
  <h2 class="sec">tarefas e eventos abertos</h2>
  ${quickForm('', { week: mk, ph: 'nova tarefa desta área' }).replace('data-form="quick"', `data-form="quick" data-area="${esc(ar)}"`)}
  <div class="box">${list(open, { showDate: true })}</div>
  ${habs.length ? `<h2 class="sec">hábitos desta semana</h2><div class="box">${habs.map(h => { const c = (marks[h] || []).filter(Boolean).length; return `<div class="check"><span class="ctext">${esc(h)}</span><span class="small">${c}/7</span></div>`; }).join('')}</div>` : ''}
  ${items.length ? `<h2 class="sec">nas listas</h2><div class="box">${items.map(it => `<div class="check"><span class="ctext">${esc(it.text)}${it.extra ? ` <span class="muted small">· ${esc(it.extra)}</span>` : ''}</span><a class="small muted" href="#/listas/${it.l}">${LISTAS[it.l]}</a></div>`).join('')}</div>` : ''}`;
}

/* ---------- ano ---------- */
function vAno(a) {
  const y = Number(a) || curY(); const t = today();
  let rows = '';
  for (let d = 1; d <= 31; d++) {
    rows += `<tr><td class="d">${pad(d)}</td>`;
    for (let m = 0; m < 12; m++) {
      if (d > daysIn(y, m)) { rows += '<td class="na"></td>'; continue; }
      const ds = `${y}-${pad(m + 1)}-${pad(d)}`;
      const es = entriesOn(ds).filter(e => e.status !== 'migrada' && e.type !== 'nota');
      rows += `<td class="${ds === t ? 'td' : ''}"><a href="#/dia/${ds}">${es.length ? esc(symOf(es[0]) + ' ' + es[0].text) + (es.length > 1 ? ` +${es.length - 1}` : '') : '&nbsp;'}</a></td>`;
    }
    rows += '</tr>';
  }
  return `
  <div class="top"><span class="tag">agenda anual</span>
    <div class="pager"><button data-go="#/ano/${y - 1}">‹</button><span class="lbl">${y}</span><button data-go="#/ano/${y + 1}">›</button></div></div>
  <div class="yearwrap"><table class="year"><tr><th></th>${MES.map(mm => `<th><a href="#/mes/${y}-${pad(MES.indexOf(mm) + 1)}" style="color:#fff;text-decoration:none">${mm.slice(0, 3)}</a></th>`).join('')}</tr>${rows}</table></div>
  <p class="muted small">Toque num dia para abrir o registro diário. Toque no mês para abrir o mês.</p>
  <p><a class="btn" href="#/metas/${y}" style="text-decoration:none;display:inline-block">ver metas do ano ${y}</a></p>`;
}

/* ---------- listas ---------- */
function vListas(tab) {
  tab = tab || 'ideias';
  const tabs = [['ideias', 'banco de ideias'], ['aprender', 'quero aprender'], ['incomoda', 'me incomoda'], ['comprar', 'quero comprar']];
  let body = '';
  if (tab === 'ideias' || tab === 'aprender') {
    body = `<h2 class="sec"><span class="tag sm">${LISTAS[tab]}</span></h2>${checkList(tab)}`;
  } else {
    const isI = tab === 'incomoda';
    const [l1, l2, i1, i2] = isI ? ['me incomoda', 'como melhorar', '😐', '👍'] : ['quero comprar', 'por quê', '$', '?'];
    body = `<h2 class="sec"><span class="tag sm">${LISTAS[tab]}</span></h2><div class="box">
      ${S.lists[tab].map(it => `<div class="pair" style="grid-template-columns:28px 1fr 32px 32px"><span class="ico">${i1}</span>
        <div class="two"><input value="${esc(it.text)}" placeholder="${l1}" data-bind="lists.${tab}.#${it.id}.text"><input value="${esc(it.extra)}" placeholder="${l2}" data-bind="lists.${tab}.#${it.id}.extra">${it.area ? `<span>${chip(it.area)}</span>` : ''}</div>
        <button class="more" data-act="itemMenu" data-l="${tab}" data-id="${it.id}" aria-label="opções">⋯</button>
        <button class="x" data-act="delItem" data-l="${tab}" data-id="${it.id}" aria-label="apagar">✕</button></div>`).join('') || '<div class="empty">vazio</div>'}
      <form class="pair" data-form="pair" data-list="${tab}"><span class="ico">${i2}</span>
        <div class="two"><input name="a" placeholder="${l1}" autocomplete="off"><input name="b" placeholder="${l2}" autocomplete="off"></div>
        <button class="x" aria-label="adicionar">+</button></form></div>`;
  }
  return `<div class="top"><span class="tag">listas</span></div>
    <div class="tabs">${tabs.map(([k, l]) => `<a href="#/listas/${k}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</div>${body}
    <p class="small muted">Use ⋯ para transformar um item em tarefa ou em meta.</p>`;
}

/* ---------- terapia ---------- */
function sinceLine(ar, since, until) {
  const es = S.entries.filter(e => e.area === ar && e.type === 'tarefa' && e.date && e.date >= since && e.date <= until && e.status !== 'migrada' && e.status !== 'agendada');
  const feitas = es.filter(e => e.status === 'feita').length, abertas = es.filter(e => e.status === 'aberta').length;
  const ms = metasMes(until.slice(0, 7), ar).map(m => m.text);
  if (!es.length && !ms.length) return '';
  return `<div class="ctx">desde ${fmtShort(since)}: ${feitas} feitas · ${abertas} abertas${ms.length ? '<br>metas do mês: ' + ms.map(esc).join('; ') : ''}</div>`;
}
function vTerapia(id) {
  if (id) {
    const s = S.terapia.find(x => x.id === id);
    if (!s) return '<p>sessão não encontrada</p>';
    const b = f => `terapia.#${s.id}.${f}`;
    let body;
    if (s.tipo === 'pre') {
      const prevS = S.terapia.filter(x => x.data < s.data).sort((a, c) => a.data < c.data ? 1 : -1)[0];
      const since = prevS ? prevS.data : ymd(addDays(fromYmd(s.data), -14));
      body = `<p class="small muted">Abaixo de cada área: o que aconteceu na agenda desde a última sessão.</p>` + AN.map(ar => { const st = (s.notas && s.notas[ar]) || 0; return `
        <div class="arow"><span>${chip(ar).replace('class="chip"', 'class="chip lg"')}${esc(ar.toLowerCase())}</span><span class="stars">${[1, 2, 3, 4, 5].map(i => `<button data-act="star" data-id="${s.id}" data-area="${esc(ar)}" data-v="${i}" aria-label="${i} estrelas">${i <= st ? '★' : '☆'}</button>`).join('')}</span></div>
        ${sinceLine(ar, since, s.data)}
        <textarea class="field" rows="2" data-bind="${b('txt')}.${ar}">${esc((s.txt && s.txt[ar]) || '')}</textarea>`; }).join('') +
        `<label class="lb">sentimentos</label><textarea data-bind="${b('sentimentos')}">${esc(s.sentimentos || '')}</textarea>
         <label class="lb">observações</label><textarea data-bind="${b('observacoes')}">${esc(s.observacoes || '')}</textarea>`;
    } else {
      body = [['resumo', 'resumo'], ['aprendizados', 'aprendizados'], ['percepcoes', 'percepções'], ['proxima', 'para a próxima sessão'], ['licao', 'lição de casa']]
        .map(([k, l]) => `<label class="lb">${l}</label><textarea data-bind="${b(k)}">${esc(s[k] || '')}</textarea>`).join('') +
        `<p><button class="btn" data-act="licaoTask" data-id="${s.id}">transformar lição de casa em tarefas da semana</button></p>`;
    }
    return `<div class="top"><span class="tag">${s.tipo === 'pre' ? 'pré terapia' : 'pós terapia'}</span>
      <div class="pager"><button data-go="#/terapia">‹ voltar</button></div></div>
      <label class="lb">data</label><input type="date" class="field" value="${s.data}" data-bind="${b('data')}">
      ${body}
      <p><button class="btn" data-act="delSession" data-id="${s.id}">apagar sessão</button></p>`;
  }
  const items = S.terapia.slice().sort((a, b) => a.data < b.data ? 1 : -1);
  return `<div class="top"><span class="tag">terapia</span></div>
    <div class="grid2" style="grid-template-columns:1fr 1fr"><button class="btn dark" data-act="newSession" data-t="pre">+ pré terapia</button><button class="btn dark" data-act="newSession" data-t="pos">+ pós terapia</button></div>
    <h2 class="sec">sessões</h2>
    <div class="box">${items.map(s => `<a class="check" href="#/terapia/${s.id}" style="text-decoration:none"><span class="ctext">${fmtShort(s.data)} · ${s.tipo === 'pre' ? 'pré terapia' : 'pós terapia'}</span><span>›</span></a>`).join('') || '<div class="empty">nenhuma sessão ainda</div>'}</div>`;
}

/* ---------- regras ---------- */
function vRegras() {
  return `<div class="top"><span class="tag">regras do bullet journal</span></div>
  <h2 class="sec">símbolos</h2>
  <div class="box"><ul class="legend">
    <li><b>•</b><span>tarefa</span></li>
    <li><b>○</b><span>evento ou compromisso</span></li>
    <li><b>–</b><span>nota</span></li>
    <li><b>×</b><span>tarefa feita</span></li>
    <li><b>⦻</b><span>evento que já aconteceu</span></li>
    <li><b>&gt;</b><span>migrada (levada para outro dia do mesmo mês)</span></li>
    <li><b>&lt;</b><span>agendada (levada para outro mês)</span></li>
    <li><b><s>abc</s></b><span>riscada (não importa mais)</span></li>
    <li><b>*</b><span>prioridade (escreva * no começo)</span></li>
  </ul></div>
  <h2 class="sec">como tudo se liga</h2>
  <div class="box rules">
    <p><b>1. Área.</b> Tudo tem uma das 11 áreas. O nome curto aparece ao lado (ex.: Saúde, Finanças).</p>
    <p><b>2. Meta do ano.</b> O que você quer no ano, por área.</p>
    <p><b>3. Meta do mês.</b> Um pedaço da meta do ano para este mês.</p>
    <p><b>4. Tarefa.</b> Um passo da meta do mês. Cada tarefa feita enche a barra.</p>
    <p><b>5. Hábitos.</b> Também têm área. Aparecem na página da área.</p>
    <p><b>6. Terapia.</b> A pré terapia mostra o que você fez em cada área desde a última sessão.</p>
  </div>
  <h2 class="sec">como usar</h2>
  <div class="box rules">
    <p><b>1. Registro rápido.</b> Frases curtas. Um item por linha.</p>
    <p><b>2. Toque no símbolo</b> para marcar como feito.</p>
    <p><b>3. Migração.</b> Tarefa não feita aparece em "pendentes" no dia seguinte.</p>
    <p><b>4. Decida:</b> levar para hoje, agendar ou riscar.</p>
    <p><b>5. Todo mês</b> traga as metas do ano para o mês.</p>
    <p><b>6. Toda semana</b> preencha os hábitos e as compras.</p>
  </div>
  <h2 class="sec">nomes curtos das áreas</h2>
  <div class="box"><ul class="legend">${AREAS.map(a => `<li><b style="font-size:14px;width:90px;text-align:left">${a.s}</b><span>${esc(a.n)}</span></li>`).join('')}</ul></div>
  <h2 class="sec">atalhos no registro e no chat</h2>
  <div class="box rules">
    <p>"dentista quinta 15h" vira evento na quinta, área Saúde.</p>
    <p>"pagar luz amanhã" vira tarefa amanhã, área Financeiro.</p>
    <p>"nota: ..." vira nota.</p>
    <p>"meta do ano: ..." cria meta do ano.</p>
    <p>"meta: ..." cria meta do mês.</p>
    <p>"comprar arroz" vai para compras.</p>
    <p>"ideia: ..." vai para o banco de ideias.</p>
    <p>"aprender ..." vai para quero aprender.</p>
  </div>`;
}

/* ---------- ajustes ---------- */
function vAjustes() {
  const fb = !!(window.BUJO_CONFIG && window.BUJO_CONFIG.firebase);
  return `<div class="top"><span class="tag">ajustes</span></div>
  <h2 class="sec">chat inteligente (grátis)</h2>
  <div class="box">
    <p class="small">Sem chave, o chat entende frases simples. Com a chave grátis do Google Gemini, ele entende tudo, liga tarefas às metas e responde perguntas.</p>
    <p class="small">Crie em <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Não pede cartão.</p>
    <label class="lb">chave Gemini</label><input class="field" type="password" data-bind="settings.geminiKey" value="${esc(S.settings.geminiKey)}" placeholder="cole aqui" autocomplete="off">
    <label class="lb">modelo</label><input class="field" data-bind="settings.model" value="${esc(S.settings.model)}">
  </div>
  <h2 class="sec">sincronizar celular e computador</h2>
  <div class="box">${fb ? `<p class="small" id="syncStatus">${Sync.status()}</p>
    ${Sync.user ? `<button class="btn" data-act="logout">sair</button>` : `<button class="btn dark" data-act="login">entrar com Google</button>`}`
    : `<p class="small">Ainda não configurado. Por enquanto, tudo fica salvo só neste aparelho.</p>`}</div>
  <h2 class="sec">hábitos</h2>
  <div class="box"><p class="small">Um hábito por linha. A área se muda na tela da semana.</p>
    <textarea rows="8" data-act-input="habits">${esc(S.habitos.join('\n'))}</textarea></div>
  <h2 class="sec">cópia de segurança</h2>
  <div class="box">
    <p><button class="btn" data-act="export">baixar cópia</button></p>
    <p><label class="btn" style="display:inline-block">restaurar cópia<input type="file" accept="application/json" data-act-file="import" hidden></label></p>
  </div>`;
}

/* =========================================================
   CHAT
   ========================================================= */
function vChat() {
  const msgs = S.chat.slice(-60);
  return `<div class="top"><span class="tag">chat</span>
    ${S.chat.length ? `<button class="btn" data-act="clearChat">limpar</button>` : ''}</div>
  <div class="chat" id="chatList">
    ${msgs.length ? '' : `<div class="msg">Me diga o que colocar na agenda.

Exemplos:
dentista quinta 15h
pagar a luz amanhã
comprar ração da Hilda
meta do ano: juntar dinheiro para um sofá
ideia: curso de lettering

${S.settings.geminiKey ? 'Pode me perguntar também: "o que tenho amanhã?" ou "como estão minhas metas de saúde?"' : 'Para perguntas e ligar tarefas às metas, cole a chave grátis do Gemini em ajustes.'}</div>`}
    ${msgs.map(m => `<div class="msg ${m.role === 'user' ? 'me' : ''}">${esc(m.text)}${m.acts && m.acts.length ? `<div class="acts">${m.acts.map(esc).join('<br>')}</div>` : ''}</div>`).join('')}
  </div>
  <form class="chatbar" data-form="chat">
    <button type="button" data-act="mic" id="micBtn" aria-label="falar">🎤</button>
    <textarea name="q" id="chatIn" rows="1" placeholder="escreva ou fale"></textarea>
    <button class="send" aria-label="enviar">➤</button>
  </form>`;
}
function afterChat() {
  window.scrollTo(0, document.body.scrollHeight);
  const ta = $('#chatIn');
  if (ta) ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && window.innerWidth >= 900) { e.preventDefault(); ta.form.requestSubmit(); } });
}
let busy = false;
const localChat = text => text.split(/\n|;/).map(s => s.trim()).filter(Boolean).map(l => applyParsed(parseQuick(l), today())).filter(Boolean);
async function sendChat(text, audio) {
  if (busy || (!text && !audio)) return;
  busy = true;
  S.chat.push({ role: 'user', text: text || '🎤 áudio', t: Date.now() });
  S.chat.push({ role: 'model', text: 'pensando…', pending: true });
  rerender(); window.scrollTo(0, document.body.scrollHeight);
  let reply, acts = [];
  try {
    if (S.settings.geminiKey) {
      const r = await askGemini(text, audio);
      reply = r.resposta || 'feito.';
      acts = applyActions(r.acoes || []);
    } else {
      acts = localChat(text);
      reply = acts.length ? 'Coloquei na agenda:' : 'Não entendi. Tente: "dentista quinta 15h".';
    }
  } catch (err) {
    reply = 'Erro: ' + (err.message || err) + '\n\nUsei o modo simples.';
    if (text) acts = localChat(text);
  }
  S.chat = S.chat.filter(m => !m.pending);
  S.chat.push({ role: 'model', text: reply, acts, t: Date.now() });
  if (S.chat.length > 80) S.chat = S.chat.slice(-80);
  save(); busy = false;
  if (location.hash.startsWith('#/chat')) { rerender(); window.scrollTo(0, document.body.scrollHeight); }
}
function contextForAI() {
  const t = todayD(); const from = ymd(addDays(t, -7)), to = ymd(addDays(t, 60));
  const es = S.entries.filter(e => (e.date && e.date >= from && e.date <= to && e.status !== 'migrada') || (e.type === 'tarefa' && e.status === 'aberta'))
    .slice(-120).map(e => ({ id: e.id, tipo: e.type, status: e.status, data: e.date, semana: e.week, hora: e.time, texto: e.text, area: e.area, meta: e.meta }));
  const ms = S.metas.filter(m => (m.nivel === 'ano' && m.ano >= curY()) || (m.nivel === 'mes' && m.mes >= ym(addDays(t, -31))))
    .map(m => { const p = progress(m); return { id: m.id, nivel: m.nivel, ano: m.ano, mes: m.mes, area: m.area, texto: m.text, metaDoAno: m.parent, cumprida: m.done, progresso: `${p.done}/${p.total}` }; });
  return { metas: ms, entradas: es, compras: S.lists.compras.filter(i => !i.done).map(i => i.text), habitos: S.habitos.map(h => ({ nome: h, area: S.habitoArea[h] })) };
}
function systemPrompt() {
  const t = todayD();
  return `Você é o assistente de um bullet journal pessoal. Fale português do Brasil.
Hoje é ${DL[t.getDay()]}, ${ymd(t)}. A semana começa na segunda (${ymd(monday(t))}). Mês atual: ${curYm()}.

Estilo da resposta: frases curtas, sem enfeites, um item por linha. O usuário tem dislexia.

Regras do bullet journal:
- tarefa (•), evento (○), nota (–).
- Evento tem data e normalmente hora. Tarefa pode ter data ou ficar na semana.
- Migrar: levar tarefa aberta para outra data.
- Texto das entradas: curto, sem a data e a hora dentro do texto.

Estrutura conectada (siga sempre):
- Toda entrada, meta e item de lista tem UMA área: ${AN.join('; ')}.
- Meta do ano (nivel "ano") → metas do mês (nivel "mes", campo metaDoAno) → tarefas (campo meta).
- Ao criar uma tarefa que ajuda uma meta existente, ligue com "meta": id da meta do mês. Se não houver meta do mês, use a meta do ano.
- Ao criar uma meta do mês ligada a uma meta do ano, use "parent".
- Se o usuário pedir para planejar uma meta, quebre em metas do mês e tarefas ligadas.

Listas: ideias, aprender, compras (mercado da semana), comprar (quero comprar x por quê; extra = por quê), incomoda (me incomoda x como melhorar; extra = como melhorar).

Responda SEMPRE só com JSON neste formato:
{"resposta": "texto para o usuário", "acoes": [ ... ]}

Ações possíveis:
{"tipo":"nova_entrada","categoria":"tarefa|evento|nota","texto":"...","data":"AAAA-MM-DD ou null","hora":"HH:MM ou null","semana":"AAAA-MM-DD da segunda, se for tarefa sem dia","area":"área","meta":"id ou null","prioridade":false}
{"tipo":"nova_meta","nivel":"ano|mes","texto":"...","area":"área","ano":2026,"mes":"AAAA-MM se nivel mes","parent":"id da meta do ano ou null"}
{"tipo":"ligar","id":"id da entrada","meta":"id da meta"}
{"tipo":"nova_lista","lista":"ideias|aprender|compras|comprar|incomoda","texto":"...","extra":"...","area":"área"}
{"tipo":"concluir","id":"id da entrada"}
{"tipo":"concluir_meta","id":"id da meta"}
{"tipo":"migrar","id":"...","data":"AAAA-MM-DD"}
{"tipo":"cancelar","id":"..."}
{"tipo":"habito","habito":"nome exato","data":"AAAA-MM-DD","feito":true}

Se for só uma pergunta, responda e deixe "acoes" vazio. Use o contexto para responder sobre agenda, metas e áreas.
Se faltar informação essencial, pergunte e não crie ação.

Contexto atual:
${JSON.stringify(contextForAI())}`;
}
async function askGemini(text, audio) {
  const hist = S.chat.filter(m => !m.pending).slice(-11, -1).map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
  const parts = [];
  if (audio) parts.push({ inlineData: { mimeType: audio.mime, data: audio.b64 } }, { text: 'Este áudio é um pedido do usuário. Entenda e atenda.' });
  if (text) parts.push({ text });
  const body = {
    systemInstruction: { parts: [{ text: systemPrompt() }] },
    contents: [...hist, { role: 'user', parts }],
    generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
  };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(S.settings.model || 'gemini-flash-latest')}:generateContent`;
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.settings.geminiKey }, body: JSON.stringify(body) });
  const j = await res.json();
  if (!res.ok) throw new Error((j.error && j.error.message) || res.status);
  const out = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts.map(p => p.text || '').join('');
  try { return JSON.parse(out); } catch (e) { return { resposta: out || 'sem resposta', acoes: [] }; }
}
function applyActions(acoes) {
  const done = []; const area = a => AN.includes(a) ? a : null;
  const ref = {}; // ids temporários criados na mesma resposta
  const rid = id => ref[id] || id;
  for (const a of acoes) {
    try {
      if (a.tipo === 'nova_meta') {
        const m = addMeta({ nivel: a.nivel === 'ano' ? 'ano' : 'mes', text: a.texto, area: area(a.area), ano: a.ano, mes: a.mes, parent: rid(a.parent) });
        if (m) { if (a.id) ref[a.id] = m.id; done.push(`meta ${m.nivel === 'ano' ? 'do ano' : 'de ' + fmtYm(m.mes)}: ${m.text}${m.area ? ' · ' + codeOf(m.area) : ''}`); }
      } else if (a.tipo === 'nova_entrada') {
        const e = addEntry({ type: a.categoria, text: a.texto, date: a.data || null, time: a.hora || null, week: a.data ? null : (a.semana || null), area: area(a.area), meta: rid(a.meta), priority: a.prioridade });
        if (e && !e.date && !e.week) e.week = ymd(monday(todayD()));
        if (e) done.push(`${symOf(e)} ${e.time ? e.time + ' ' : ''}${e.text}${e.date ? ' · ' + fmtShort(e.date) : ' · semana'}${e.area ? ' · ' + codeOf(e.area) : ''}${e.meta ? ' ↳ ' + findM(e.meta).text : ''}`);
      } else if (a.tipo === 'ligar' && findE(a.id) && findM(rid(a.meta))) {
        const e = findE(a.id), m = findM(rid(a.meta)); e.meta = m.id; e.area = e.area || m.area; done.push(`${e.text} ↳ ${m.text}`);
      } else if (a.tipo === 'nova_lista' && S.lists[a.lista]) {
        S.lists[a.lista].push({ id: uid(), text: a.texto, extra: a.extra || '', done: false, area: area(a.area) || detectArea(a.texto) });
        done.push(`${LISTAS[a.lista]}: ${a.texto}`);
      } else if (a.tipo === 'concluir' && findE(a.id)) {
        findE(a.id).status = 'feita'; done.push(`× ${findE(a.id).text}`);
      } else if (a.tipo === 'concluir_meta' && findM(a.id)) {
        findM(a.id).done = true; done.push(`meta cumprida: ${findM(a.id).text}`);
      } else if (a.tipo === 'migrar' && findE(a.id) && a.data) {
        moveEntry(a.id, a.data); done.push(`> ${findE(a.id).text} · ${fmtShort(a.data)}`);
      } else if (a.tipo === 'cancelar' && findE(a.id)) {
        findE(a.id).status = 'cancelada'; done.push(`riscado: ${findE(a.id).text}`);
      } else if (a.tipo === 'habito' && a.data && S.habitos.includes(a.habito)) {
        const d = fromYmd(a.data), mk = ymd(monday(d)), di = (d.getDay() + 6) % 7;
        S.marcas[mk] = S.marcas[mk] || {}; S.marcas[mk][a.habito] = S.marcas[mk][a.habito] || [0, 0, 0, 0, 0, 0, 0];
        S.marcas[mk][a.habito][di] = a.feito === false ? 0 : 1; done.push(`hábito: ${a.habito} · ${fmtShort(a.data)}`);
      }
    } catch (e) { /* ignora ação inválida */ }
  }
  save(); return done;
}

/* ====== voz ====== */
let rec = null, mediaRec = null;
function startMic(btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const ta = $('#chatIn');
  if (rec || mediaRec) { stopMic(); return; }
  if (SR) {
    rec = new SR(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false;
    const before = ta.value ? ta.value + ' ' : '';
    rec.onresult = ev => { ta.value = before + [...ev.results].map(r => r[0].transcript).join(''); };
    rec.onend = () => { rec = null; btn.classList.remove('rec'); if (ta.value.trim()) ta.form.requestSubmit(); };
    rec.onerror = () => { rec = null; btn.classList.remove('rec'); };
    rec.start(); btn.classList.add('rec');
  } else if (navigator.mediaDevices && window.MediaRecorder && S.settings.geminiKey) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      const chunks = []; mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = e => chunks.push(e.data);
      mediaRec.onstop = () => {
        stream.getTracks().forEach(t => t.stop()); btn.classList.remove('rec');
        const blob = new Blob(chunks, { type: mediaRec.mimeType }); mediaRec = null;
        const fr = new FileReader();
        fr.onload = () => sendChat('', { mime: blob.type.split(';')[0] || 'audio/webm', b64: fr.result.split(',')[1] });
        fr.readAsDataURL(blob);
      };
      mediaRec.start(); btn.classList.add('rec'); toast('gravando… toque de novo para enviar');
    }).catch(() => toast('sem acesso ao microfone'));
  } else {
    toast('use o microfone do teclado do celular');
  }
}
function stopMic() { if (rec) rec.stop(); if (mediaRec) mediaRec.stop(); }

/* ====== folha de opções ====== */
function sheet(html) { $('#sheet').innerHTML = html; $('#sheet').hidden = false; $('#sheetBg').hidden = false; }
function closeSheet() { $('#sheet').hidden = true; $('#sheetBg').hidden = true; }
$('#sheetBg').addEventListener('click', closeSheet);
const areaOpts = (act, extra) => ['', ...AN].map(a => `<button class="opt" data-sact="${act}" ${extra} data-area="${esc(a)}">${a ? `<b>${codeOf(a)}</b> · ${esc(a)}` : 'nenhuma'}</button>`).join('');
function metaPicker(act, extra, area) {
  const ms = [...metasMes(curYm()), ...metasAno(curY())].filter(m => !m.done);
  ms.sort((a, b) => (a.area === area ? 0 : 1) - (b.area === area ? 0 : 1));
  return `<h3>ligar a qual meta?</h3>${ms.map(m => `<button class="opt" data-sact="${act}" ${extra} data-meta="${m.id}"><b>${codeOf(m.area)}</b> · ${esc(metaLabel(m))}</button>`).join('') || '<p class="small">nenhuma meta criada ainda.</p>'}
    <button class="opt" data-sact="${act}" ${extra} data-meta="">nenhuma</button>`;
}

/* ====== caminhos (data-bind) ====== */
function resolve(path, create) {
  const segs = path.split('.'); let o = S;
  for (let i = 0; i < segs.length - 1; i++) {
    const k = segs[i];
    if (k.startsWith('#')) o = o.find(x => x.id === k.slice(1));
    else { if (o[k] == null && create) o[k] = {}; o = o[k]; }
    if (o == null) return [null];
  }
  return [o, segs[segs.length - 1]];
}

/* ====== ações ====== */
const ACT = {
  filter: el => { F.area = el.dataset.a || null; rerender(); },
  toggle: el => { toggleEntry(el.dataset.id); rerender(); },
  menu: el => {
    const e = findE(el.dataset.id); if (!e) return;
    const m = e.meta && findM(e.meta);
    sheet(`<h3>${symOf(e)} ${esc(e.text)}</h3>
      <button class="opt" data-sact="edit" data-id="${e.id}">editar texto, data e hora</button>
      <button class="opt" data-sact="type" data-id="${e.id}">mudar tipo (tarefa / evento / nota)</button>
      <button class="opt" data-sact="prio" data-id="${e.id}">${e.priority ? 'tirar prioridade' : 'marcar prioridade *'}</button>
      <button class="opt" data-sact="area" data-id="${e.id}">área da vida: ${e.area ? esc(e.area) : 'nenhuma'}</button>
      <button class="opt" data-sact="pickMeta" data-id="${e.id}">meta ligada: ${m ? esc(m.text) : 'nenhuma'}</button>
      <button class="opt" data-sact="tomorrow" data-id="${e.id}">› migrar para amanhã</button>
      <div class="opt"><label>› migrar para a data: <input type="date" data-sact-date="${e.id}"></label></div>
      <button class="opt" data-sact="cancel" data-id="${e.id}">${e.status === 'cancelada' ? 'desfazer risco' : 'riscar (não importa mais)'}</button>
      <button class="opt" data-sact="del" data-id="${e.id}">apagar</button>`);
  },
  migrateToday: el => { moveEntry(el.dataset.id, today()); rerender(); },
  toDay: el => { const e = findE(el.dataset.id); if (e) { e.date = el.dataset.d; e.week = null; save(); rerender(); } },
  cancelE: el => { const e = findE(el.dataset.id); if (e) { e.status = 'cancelada'; save(); rerender(); } },
  habit: el => {
    const { w, h, d } = el.dataset; const name = S.habitos[h];
    S.marcas[w] = S.marcas[w] || {}; S.marcas[w][name] = S.marcas[w][name] || [0, 0, 0, 0, 0, 0, 0];
    S.marcas[w][name][d] = S.marcas[w][name][d] ? 0 : 1; save();
    el.classList.toggle('on'); el.textContent = S.marcas[w][name][d] ? '×' : '';
  },
  habArea: el => sheet(`<h3>área de: ${esc(S.habitos[el.dataset.h])}</h3>${areaOpts('setHabArea', `data-h="${el.dataset.h}"`)}`),
  checkItem: el => { const it = S.lists[el.dataset.l].find(x => x.id === el.dataset.id); if (it) { it.done = el.checked; save(); el.closest('.check').classList.toggle('done', it.done); } },
  delItem: el => { const arr = S.lists[el.dataset.l]; const i = arr.findIndex(x => x.id === el.dataset.id); if (i >= 0) { undoable('item apagado', () => arr.splice(i, 1)); rerender(); } },
  itemMenu: el => {
    const it = S.lists[el.dataset.l].find(x => x.id === el.dataset.id); if (!it) return;
    const ex = `data-l="${el.dataset.l}" data-id="${it.id}"`;
    sheet(`<h3>${esc(it.text)}</h3>
      <button class="opt" data-sact="itemTask" ${ex}>virar tarefa desta semana</button>
      <button class="opt" data-sact="itemMetaMes" ${ex}>virar meta deste mês</button>
      <button class="opt" data-sact="itemMetaAno" ${ex}>virar meta do ano</button>
      <button class="opt" data-sact="itemArea" ${ex}>área: ${it.area ? esc(it.area) : 'nenhuma'}</button>`);
  },
  metaDone: el => { const m = findM(el.dataset.id); if (m) { m.done = el.checked; save(); rerender(); } },
  metaMenu: el => {
    const m = findM(el.dataset.id); if (!m) return;
    const par = m.parent && findM(m.parent);
    sheet(`<h3>${esc(m.text)}</h3>
      <button class="opt" data-sact="metaEdit" data-mid="${m.id}">editar texto</button>
      <button class="opt" data-sact="metaArea" data-mid="${m.id}">área: ${m.area ? esc(m.area) : 'nenhuma'}</button>
      ${m.nivel === 'mes' ? `<button class="opt" data-sact="metaParent" data-mid="${m.id}">meta do ano: ${par ? esc(par.text) : 'nenhuma'}</button>
      <button class="opt" data-sact="metaNext" data-mid="${m.id}">levar para o próximo mês</button>` : ''}
      <a class="opt" href="#/meta/${m.id}" data-close style="text-decoration:none">abrir e adicionar tarefas</a>
      <button class="opt" data-sact="metaDel" data-mid="${m.id}">apagar meta</button>`);
  },
  bringMeta: el => {
    const p = findM(el.dataset.id); if (!p) return;
    addMeta({ nivel: 'mes', mes: el.dataset.mes, text: p.text, parent: p.id }); toast('meta trazida para o mês'); rerender();
  },
  star: el => { const s = S.terapia.find(x => x.id === el.dataset.id); s.notas = s.notas || {}; const v = Number(el.dataset.v); s.notas[el.dataset.area] = s.notas[el.dataset.area] === v ? 0 : v; save(); rerender(); },
  newSession: el => { const s = { id: uid(), tipo: el.dataset.t, data: today() }; S.terapia.push(s); save(); location.hash = `#/terapia/${s.id}`; },
  delSession: el => { undoable('sessão apagada', () => { S.terapia = S.terapia.filter(x => x.id !== el.dataset.id); }); location.hash = '#/terapia'; },
  licaoTask: el => {
    const s = S.terapia.find(x => x.id === el.dataset.id); const lines = String(s.licao || '').split('\n').map(x => x.replace(/^[-•*\s]+/, '').trim()).filter(Boolean);
    if (!lines.length) { toast('escreva a lição de casa primeiro'); return; }
    lines.forEach(l => addEntry({ type: 'tarefa', text: l, week: ymd(monday(todayD())), area: detectArea(l) || 'Bem-Estar' }));
    toast(`${lines.length} tarefa(s) criada(s) na semana`);
  },
  moreNav: () => sheet(NAV.filter(n => !BOTTOM.includes(n.r)).map(n => `<a class="opt" href="#/${n.r}" data-close style="text-decoration:none">${n.ic}  ${n.t}</a>`).join('')),
  mic: el => startMic(el),
  clearChat: () => { undoable('conversa limpa. A agenda não mudou.', () => { S.chat = []; }); rerender(); },
  export: () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bujo-${today()}.json`; a.click();
  },
  login: () => Sync.login(),
  logout: () => Sync.logout()
};

/* ações dentro da folha de opções. Retornar 'keep' mantém a folha aberta. */
const SACT = {
  edit: e => {
    sheet(`<h3>editar</h3><form data-sform="editE" data-id="${e.id}">
      <label class="lb">texto</label><input class="field" name="t" value="${esc(e.text)}" autocomplete="off">
      <label class="lb">data</label><input class="field" type="date" name="d" value="${e.date || ''}">
      <label class="lb">hora</label><input class="field" type="time" name="h" value="${e.time || ''}">
      <p><button class="btn dark full">salvar</button></p></form>`);
    setTimeout(() => $('#sheet input[name=t]').focus(), 50); return 'keep';
  },
  type: e => { const order = ['tarefa', 'evento', 'nota']; e.type = order[(order.indexOf(e.type) + 1) % 3]; },
  prio: e => { e.priority = !e.priority; },
  tomorrow: e => { moveEntry(e.id, ymd(addDays(e.date ? fromYmd(e.date) : todayD(), 1))); },
  area: e => { sheet(`<h3>área da vida</h3>${areaOpts('setArea', `data-id="${e.id}"`)}`); return 'keep'; },
  setArea: (e, el) => { e.area = el.dataset.area || null; },
  pickMeta: e => { sheet(metaPicker('setMeta', `data-id="${e.id}"`, e.area)); return 'keep'; },
  setMeta: (e, el) => { const m = findM(el.dataset.meta); e.meta = m ? m.id : null; if (m && !e.area) e.area = m.area; },
  cancel: e => { e.status = e.status === 'cancelada' ? 'aberta' : 'cancelada'; },
  del: e => { undoable('apagado', () => { S.entries = S.entries.filter(x => x.id !== e.id); }); }
};
const SACT_M = {
  metaEdit: m => {
    sheet(`<h3>editar meta</h3><form data-sform="editM" data-mid="${m.id}"><input class="field" name="t" value="${esc(m.text)}" autocomplete="off"><p><button class="btn dark full">salvar</button></p></form>`);
    setTimeout(() => $('#sheet input[name=t]').focus(), 50); return 'keep';
  },
  metaArea: m => { sheet(`<h3>área da meta</h3>${areaOpts('metaSetArea', `data-mid="${m.id}"`)}`); return 'keep'; },
  metaSetArea: (m, el) => { m.area = el.dataset.area || null; },
  metaParent: m => {
    const anos = metasAno(m.ano).sort((a, b) => (a.area === m.area ? 0 : 1) - (b.area === m.area ? 0 : 1));
    sheet(`<h3>de qual meta do ano?</h3>${anos.map(a => `<button class="opt" data-sact="metaSetParent" data-mid="${m.id}" data-p="${a.id}"><b>${codeOf(a.area)}</b> · ${esc(a.text)}</button>`).join('')}<button class="opt" data-sact="metaSetParent" data-mid="${m.id}" data-p="">nenhuma</button>`);
    return 'keep';
  },
  metaSetParent: (m, el) => { const p = findM(el.dataset.p); m.parent = p ? p.id : null; if (p && !m.area) m.area = p.area; },
  metaNext: m => {
    const d = fromYmd(m.mes + '-01'); const nk = ym(new Date(d.getFullYear(), d.getMonth() + 1, 1));
    addMeta({ nivel: 'mes', mes: nk, text: m.text, area: m.area, parent: m.parent }); toast(`levada para ${fmtYm(nk)}`);
  },
  metaDel: m => {
    undoable('meta apagada. As tarefas continuam.', () => {
      S.entries.forEach(e => { if (e.meta === m.id) e.meta = null; });
      S.metas.forEach(x => { if (x.parent === m.id) x.parent = null; });
      S.metas = S.metas.filter(x => x.id !== m.id);
    });
    if (location.hash.includes(m.id)) location.hash = '#/metas';
  }
};
const SACT_I = {
  itemTask: (it, l) => { addEntry({ type: 'tarefa', text: l === 'incomoda' && it.extra ? it.extra : it.text, week: ymd(monday(todayD())), area: it.area }); toast('tarefa criada na semana'); },
  itemMetaMes: (it, l) => { addMeta({ nivel: 'mes', mes: curYm(), text: l === 'incomoda' && it.extra ? it.extra : it.text, area: it.area }); toast('meta do mês criada'); },
  itemMetaAno: (it, l) => { addMeta({ nivel: 'ano', ano: curY(), text: it.text, area: it.area || (l === 'comprar' ? 'Financeiro' : null) }); toast('meta do ano criada'); },
  itemArea: (it, l) => { sheet(`<h3>área</h3>${areaOpts('itemSetArea', `data-l="${l}" data-id="${it.id}"`)}`); return 'keep'; },
  itemSetArea: (it, l, el) => { it.area = el.dataset.area || null; }
};
$('#sheet').addEventListener('click', ev => {
  if (ev.target.closest('[data-close]')) { closeSheet(); return; }
  const el = ev.target.closest('[data-sact]'); if (!el) return;
  const k = el.dataset.sact; let r;
  if (SACT[k]) { const e = findE(el.dataset.id); if (!e) return; r = SACT[k](e, el); }
  else if (SACT_M[k]) { const m = findM(el.dataset.mid); if (!m) return; r = SACT_M[k](m, el); }
  else if (SACT_I[k]) { const it = S.lists[el.dataset.l].find(x => x.id === el.dataset.id); if (!it) return; r = SACT_I[k](it, el.dataset.l, el); }
  else if (k === 'setHabArea') { S.habitoArea[S.habitos[el.dataset.h]] = el.dataset.area || null; }
  save(); if (r !== 'keep') { closeSheet(); rerender(); }
});
$('#sheet').addEventListener('submit', ev => {
  const f = ev.target.closest('[data-sform]'); if (!f) return; ev.preventDefault();
  if (f.dataset.sform === 'editE') {
    const e = findE(f.dataset.id); if (!e) return;
    if (f.t.value.trim()) e.text = f.t.value.trim();
    e.time = f.h.value || null;
    if (f.d.value && f.d.value !== e.date) { e.date = f.d.value; e.week = null; }
  } else if (f.dataset.sform === 'editM') {
    const m = findM(f.dataset.mid); if (m && f.t.value.trim()) m.text = f.t.value.trim();
  }
  save(); closeSheet(); rerender();
});
$('#sheet').addEventListener('change', ev => {
  const id = ev.target.dataset.sactDate; if (!id || !ev.target.value) return;
  moveEntry(id, ev.target.value); closeSheet(); rerender();
});

document.addEventListener('click', ev => {
  const go = ev.target.closest('[data-go]'); if (go) { location.hash = go.dataset.go; return; }
  const el = ev.target.closest('[data-act]'); if (!el || el.closest('#sheet')) return;
  if (el.type === 'checkbox') return; // tratado no change
  ACT[el.dataset.act] && ACT[el.dataset.act](el, ev);
});
document.addEventListener('change', ev => {
  const el = ev.target;
  if (el.type === 'checkbox' && el.dataset.act) ACT[el.dataset.act](el, ev);
  if (el.dataset.slot && el.value.trim()) {
    const y = Number(el.dataset.mes.slice(0, 4));
    const par = metasAno(y, el.dataset.area).find(m => !m.done);
    addMeta({ nivel: 'mes', mes: el.dataset.mes, text: el.value, area: el.dataset.area, parent: par ? par.id : null });
    rerender();
  }
  if (el.dataset.actFile === 'import' && el.files[0]) {
    el.files[0].text().then(t => { try { const d = JSON.parse(t); if (!d.entries) throw 0; if (confirm('Substituir tudo pelos dados da cópia?')) { S = migrate(d); save(); toast('cópia restaurada'); rerender(); } } catch (e) { toast('arquivo inválido'); } });
  }
});
let bindT = null;
document.addEventListener('input', ev => {
  const el = ev.target;
  if (el.dataset.bind) {
    const [o, k] = resolve(el.dataset.bind, true); if (!o) return;
    o[k] = el.value; clearTimeout(bindT); bindT = setTimeout(save, 400);
  }
  if (el.dataset.actInput === 'habits') {
    S.habitos = el.value.split('\n').map(s => s.trim()).filter(Boolean); clearTimeout(bindT); bindT = setTimeout(save, 400);
  }
});
function refocus(sig) {
  const f = [...document.querySelectorAll('form[data-form]')].find(x => JSON.stringify(x.dataset) === sig);
  const i = f && f.querySelector('input[name=q], input[name=a]'); if (i) i.focus();
}
document.addEventListener('submit', ev => {
  const f = ev.target.closest('[data-form]'); if (!f) return;
  ev.preventDefault();
  const kind = f.dataset.form;
  if (kind !== 'chat') setTimeout(() => refocus(JSON.stringify(f.dataset)), 0);
  if (kind === 'quick') {
    const q = f.q.value.trim(); if (!q) return;
    const p = parseQuick(q, f.dataset.date || null, f.dataset.week || null);
    if (p.kind === 'entry') {
      if (f.t && f.t.value) p.type = f.t.value;
      if (f.dataset.week && !p.date) p.week = f.dataset.week;
      if (!p.date && !p.week) p.date = f.dataset.date || today();
    }
    const msg = applyParsed(p, f.dataset.date || null, { meta: f.dataset.meta || null, area: f.dataset.area || null });
    if (msg && (p.kind !== 'entry' || (p.date && p.date !== f.dataset.date))) toast(msg);
    rerender();
  } else if (kind === 'item') {
    const q = f.q.value.trim(); if (!q) return;
    S.lists[f.dataset.l].push({ id: uid(), text: q, done: false, area: f.dataset.l === 'compras' ? null : detectArea(q) }); save(); rerender();
  } else if (kind === 'pair') {
    const a = f.a.value.trim(), b = f.b.value.trim(); if (!a && !b) return;
    S.lists[f.dataset.list].push({ id: uid(), text: a, extra: b, done: false, area: detectArea(a + ' ' + b) || (f.dataset.list === 'comprar' ? 'Financeiro' : null) }); save(); rerender();
  } else if (kind === 'meta') {
    const q = f.q.value.trim(); if (!q) return;
    addMeta({ nivel: f.dataset.nivel, text: q, area: f.dataset.area || null, ano: f.dataset.ano, mes: f.dataset.mes, parent: (f.p && f.p.value) || f.dataset.parent || null });
    rerender();
  } else if (kind === 'chat') {
    const q = f.q.value.trim(); f.q.value = ''; sendChat(q);
  }
});

/* =========================================================
   SINCRONIZAÇÃO (Firebase, opcional)
   ========================================================= */
const Sync = {
  user: null, db: null, ref: null, unsub: null, lastPushed: 0,
  status() { return this.user ? `conectado como ${esc(this.user.email)}` : 'não conectado'; },
  async init() {
    const cfg = window.BUJO_CONFIG && window.BUJO_CONFIG.firebase; if (!cfg) return;
    const v = '10.12.2';
    for (const m of ['app', 'auth', 'firestore']) await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-${m}-compat.js`);
    firebase.initializeApp(cfg);
    this.db = firebase.firestore();
    firebase.auth().getRedirectResult().catch(() => {});
    firebase.auth().onAuthStateChanged(u => {
      this.user = u; if (this.unsub) { this.unsub(); this.unsub = null; }
      if (u) {
        this.ref = this.db.collection('bujo').doc(u.uid);
        this.unsub = this.ref.onSnapshot(snap => {
          if (!snap.exists) { this.push(true); return; }
          const d = snap.data();
          if (d.updatedAt > S.updatedAt) {
            S = migrate(JSON.parse(d.data));
            try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* */ }
            const active = document.activeElement;
            if (!active || !/INPUT|TEXTAREA/.test(active.tagName)) rerender();
          } else if (d.updatedAt < S.updatedAt) this.push(true);
        });
      }
      if (location.hash.startsWith('#/ajustes')) rerender();
    });
  },
  push(force) {
    if (!this.ref || (!force && S.updatedAt === this.lastPushed)) return;
    this.lastPushed = S.updatedAt;
    this.ref.set({ data: JSON.stringify(S), updatedAt: S.updatedAt }).catch(() => toast('erro ao sincronizar'));
  },
  login() {
    const p = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(p).catch(() => firebase.auth().signInWithRedirect(p));
  },
  logout() { firebase.auth().signOut(); }
};
function loadScript(src) { return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); }

/* ====== início ====== */
route();
Sync.init().catch(() => toast('sincronização indisponível agora'));
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
