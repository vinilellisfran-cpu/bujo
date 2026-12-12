'use strict';

/* ====== constantes ====== */
const AREAS = ['Vida Pessoal e Relacionamentos', 'Profissional', 'Saúde', 'Financeiro', 'Bem-Estar', 'Lazer', 'Cultura', 'Estudos', 'Espiritualidade', 'Hobbies', 'Projetos Pessoais'];
const HABITOS = ['tomar remédios', 'exercício físico', 'sobriedade', 'alimentação saudável', 'dormir bem', '2L de água', 'escovar os dentes 3x', 'passar fio dental', 'tomar banho', 'ler 1 capítulo de livro', 'sair de casa', 'conversar com amigo', 'responder mensagens', 'skincare'];
const DC = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const DL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const SYM = { tarefa: '•', evento: '○', nota: '–' };
const LISTAS = { ideias: 'banco de ideias', aprender: 'quero aprender', incomoda: 'me incomoda x como melhorar', comprar: 'quero comprar x por quê', compras: 'compras' };
const KEY = 'bujo-v1';

/* ====== datas ====== */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayD = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const today = () => ymd(todayD());
const monday = d => addDays(d, -((d.getDay() + 6) % 7));
const ym = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
const fmtShort = s => { const d = fromYmd(s); return `${DC[d.getDay()]}, ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const fmtLong = s => { const d = fromYmd(s); return `${DL[d.getDay()]}, ${d.getDate()} de ${MES[d.getMonth()]}`; };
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
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

/* ====== estado ====== */
function fresh() {
  return {
    v: 1, updatedAt: 0,
    entries: [],
    lists: { ideias: [], aprender: [], incomoda: [], comprar: [], compras: [] },
    backlog: {}, metasMes: {}, notasMes: {}, notasSemana: {},
    habitos: HABITOS.slice(), marcas: {},
    terapia: [], chat: [],
    settings: { geminiKey: '', model: 'gemini-flash-latest' }
  };
}
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return Object.assign(fresh(), JSON.parse(raw));
  } catch (e) { /* sem armazenamento */ }
  return fresh();
}
let saveT = null;
function save() {
  S.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* cheio ou bloqueado */ }
  clearTimeout(saveT); saveT = setTimeout(() => Sync.push(), 1200);
}

/* ====== entradas (registro rápido) ====== */
function addEntry(o) {
  const e = {
    id: uid(), type: o.type || 'tarefa', text: (o.text || '').trim(), date: o.date || null, week: o.week || null,
    time: o.time || null, area: o.area || null, priority: !!o.priority, status: 'aberta', createdAt: Date.now()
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
const entriesOn = d => S.entries.filter(e => e.date === d).sort(byTime);

function entryRow(e, opts = {}) {
  return `<li class="entry ${e.status}">
    <button class="sym" data-act="toggle" data-id="${e.id}" aria-label="marcar">${symOf(e)}</button>
    <div class="etext">${e.priority ? '<b>*</b> ' : ''}${e.time ? `<span class="etime">${esc(e.time)}</span>` : ''}${esc(e.text)}${opts.showDate && e.date ? ` <span class="muted small">· ${fmtShort(e.date)}</span>` : ''}${e.area ? `<span class="earea">${esc(e.area)}</span>` : ''}</div>
    <button class="more" data-act="menu" data-id="${e.id}" aria-label="opções">⋯</button>
  </li>`;
}
const list = (arr, opts) => arr.length ? `<ul class="entries">${arr.map(e => entryRow(e, opts)).join('')}</ul>` : `<div class="empty">nada aqui</div>`;

/* ====== interpretador local (funciona sem internet e sem chave) ====== */
const WD = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
function parseQuick(raw, baseDate) {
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

  // listas
  let m;
  if ((m = n.match(/^(comprar|compra)\s+/))) return { kind: 'list', list: 'compras', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^ideia:?\s+/))) return { kind: 'list', list: 'ideias', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^(quero aprender|aprender)\s+/))) return { kind: 'list', list: 'aprender', text: text.slice(m[0].length).trim() };
  if ((m = n.match(/^(nota|anotar|anota):?\s+/))) { type = 'nota'; text = text.slice(m[0].length); n = norm(text); }

  const base = todayD();
  if ((m = n.match(/\bdepois de amanha\b/))) { date = addDays(base, 2); cut(m); }
  else if ((m = n.match(/\bamanha\b/))) { date = addDays(base, 1); cut(m); }
  else if ((m = n.match(/\bhoje\b/))) { date = base; cut(m); }
  else if ((m = n.match(/\b(?:(?:na|no|nesta|neste|proxima|proximo|essa|esta)\s+)?(segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:[- ]feira)?\b/))) {
    const w = WD.indexOf(m[1]); let diff = (w - base.getDay() + 7) % 7; if (diff === 0) diff = 7;
    date = addDays(base, diff); cut(m);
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
  return { kind: 'entry', type, text, date: date ? ymd(date) : (baseDate || null), time, priority };
}
function applyParsed(p, fallbackDate) {
  if (p.kind === 'list') {
    if (!p.text) return null;
    S.lists[p.list].push({ id: uid(), text: p.text, extra: '', done: false }); save();
    return `adicionado em ${LISTAS[p.list]}: ${p.text}`;
  }
  const e = addEntry({ ...p, date: p.date || fallbackDate });
  return e ? `${symOf(e)} ${e.time ? e.time + ' ' : ''}${e.text}${e.date ? ' · ' + fmtShort(e.date) : ''}` : null;
}

/* ====== navegação ====== */
const NAV = [
  { r: 'hoje', ic: '•', t: 'hoje' },
  { r: 'semana', ic: '▦', t: 'semana' },
  { r: 'mes', ic: '▢', t: 'mês' },
  { r: 'ano', ic: '▤', t: 'ano' },
  { r: 'listas', ic: '☰', t: 'listas' },
  { r: 'terapia', ic: '☆', t: 'terapia' },
  { r: 'chat', ic: '✎', t: 'chat' },
  { r: 'regras', ic: '?', t: 'regras' },
  { r: 'ajustes', ic: '⚙', t: 'ajustes' }
];
const BOTTOM = ['hoje', 'semana', 'mes', 'chat'];
function navHTML(cur) {
  $('#side').innerHTML = `<div class="brand"><span class="tag">bullet journal</span></div>` +
    NAV.map(n => `<a href="#/${n.r}" class="${cur === n.r ? 'on' : ''}">${n.t}</a>`).join('');
  const inMore = !BOTTOM.includes(cur);
  $('#bottom').innerHTML = BOTTOM.map(r => { const n = NAV.find(x => x.r === r); return `<a href="#/${r}" class="${cur === r ? 'on' : ''}"><span class="ic">${n.ic}</span>${n.t}</a>`; }).join('') +
    `<button data-act="moreNav" class="${inMore ? 'on' : ''}"><span class="ic">⋯</span>mais</button>`;
}

function route() {
  const parts = (location.hash.replace(/^#\/?/, '') || 'hoje').split('/');
  let [r, a] = parts;
  if (r === 'dia') r = 'hoje';
  navHTML(r);
  const main = $('#main');
  const V = { hoje: () => vDia(a || today()), semana: () => vSemana(a), mes: () => vMes(a), ano: () => vAno(a), listas: () => vListas(a), terapia: () => vTerapia(a), chat: vChat, regras: vRegras, ajustes: vAjustes };
  main.innerHTML = (V[r] || V.hoje)();
  if (r === 'chat') afterChat();
}
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
const rerender = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };

/* ====== telas ====== */
function vDia(d) {
  const isToday = d === today();
  const prev = ymd(addDays(fromYmd(d), -1)), next = ymd(addDays(fromYmd(d), 1));
  const pend = isToday ? S.entries.filter(e => e.type === 'tarefa' && e.status === 'aberta' && e.date && e.date < d).sort((a, b) => a.date < b.date ? -1 : 1) : [];
  return `
  <div class="top"><span class="tag">registro diário</span>
    <div class="pager"><button data-go="#/dia/${prev}" aria-label="dia anterior">‹</button>
    ${isToday ? '' : `<button data-go="#/hoje">hoje</button>`}
    <button data-go="#/dia/${next}" aria-label="próximo dia">›</button></div></div>
  <p class="big-date">${fmtLong(d)}</p>
  ${quickForm(d)}
  <div class="box">${list(entriesOn(d))}</div>
  ${pend.length ? `<h2 class="sec">pendentes de dias anteriores</h2>
    <p class="muted small">regra da migração: leve para hoje o que ainda importa. Risque o que não importa mais.</p>
    <div class="box"><ul class="entries">${pend.map(e => `<li class="entry">
      <span class="sym">•</span><div class="etext">${esc(e.text)} <span class="muted small">· ${fmtShort(e.date)}</span></div>
      <button class="btn" data-act="migrateToday" data-id="${e.id}">› hoje</button>
      <button class="more" data-act="cancelE" data-id="${e.id}" aria-label="riscar">✕</button></li>`).join('')}</ul></div>` : ''}`;
}
function quickForm(date, week) {
  return `<form class="quick" data-form="quick" data-date="${date || ''}" data-week="${week || ''}">
    <select name="t" aria-label="tipo"><option value="">auto</option><option value="tarefa">• tarefa</option><option value="evento">○ evento</option><option value="nota">– nota</option></select>
    <input type="text" name="q" placeholder="ex.: dentista quinta 15h" autocomplete="off">
    <button aria-label="adicionar">+</button></form>`;
}

function vSemana(a) {
  const mon = a ? fromYmd(a) : monday(todayD());
  const mk = ymd(mon);
  const prev = ymd(addDays(mon, -7)), next = ymd(addDays(mon, 7));
  const t = today();
  const days = [...Array(7)].map((_, i) => ymd(addDays(mon, i)));
  const marks = S.marcas[mk] || {};
  const tasks = S.entries.filter(e => e.week === mk && !e.date).sort(byTime);
  return `
  <div class="top"><span class="tag">planejamento semanal</span>
    <div class="pager"><button data-go="#/semana/${prev}">‹</button>
    <span class="lbl small">semana ${weekNum(mon)} · ${MES[mon.getMonth()]} · ${mon.getFullYear()}</span>
    <button data-go="#/semana/${next}">›</button></div></div>
  <div class="grid2">
    <div>
      <h2 class="sec">compromissos</h2>
      <div class="days">${days.map(d => { const dd = fromYmd(d); return `
        <div class="day ${d === t ? 'today' : ''}">
          <div class="dname"><a href="#/dia/${d}"><div class="small">${pad(dd.getDate())}/${pad(dd.getMonth() + 1)}</div>${DL[dd.getDay()]}</a></div>
          <div class="dbody">${entriesOn(d).length ? `<ul class="entries">${entriesOn(d).map(e => entryRow(e)).join('')}</ul>` : ''}
            <form class="mini" data-form="quick" data-date="${d}"><input name="q" placeholder="adicionar" autocomplete="off"><button aria-label="adicionar">+</button></form></div>
        </div>`; }).join('')}</div>
    </div>
    <div>
      <h2 class="sec">tarefas da semana</h2>
      <div class="box">${tasks.length ? `<ul class="entries">${tasks.map(e => entryRow(e)).join('')}</ul>` : ''}
        <form class="mini" data-form="quick" data-week="${mk}"><input name="q" placeholder="nova tarefa sem dia" autocomplete="off"><button aria-label="adicionar">+</button></form></div>
      <h2 class="sec">hábitos</h2>
      <div class="box" style="overflow-x:auto"><table class="habits"><tr><th></th>${['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(x => `<th>${x}</th>`).join('')}</tr>
        ${S.habitos.map((h, hi) => `<tr><td class="h">${esc(h)}</td>${[...Array(7)].map((_, di) => { const on = marks[h] && marks[h][di]; return `<td><button class="hcell ${on ? 'on' : ''}" data-act="habit" data-w="${mk}" data-h="${hi}" data-d="${di}" aria-label="${esc(h)} ${DC[(di + 1) % 7]}">${on ? '×' : ''}</button></td>`; }).join('')}</tr>`).join('')}
      </table></div>
      <h2 class="sec">compras</h2>
      ${checkList('compras')}
      <h2 class="sec">notas</h2>
      <textarea data-bind="notasSemana.${mk}" placeholder="notas da semana">${esc(S.notasSemana[mk] || '')}</textarea>
    </div>
  </div>`;
}

function checkList(key, opts = {}) {
  const arr = opts.arr || S.lists[key];
  const path = opts.path || `lists.${key}`;
  return `<div class="box">${arr.map(it => `<div class="check ${it.done ? 'done' : ''}">
      <input type="checkbox" ${it.done ? 'checked' : ''} data-act="checkItem" data-path="${path}" data-id="${it.id}" aria-label="feito">
      <span class="ctext">${esc(it.text)}</span>
      <button class="x" data-act="delItem" data-path="${path}" data-id="${it.id}" aria-label="apagar">✕</button></div>`).join('') || '<div class="empty">vazio</div>'}
    <form class="mini" data-form="item" data-path="${path}"><input name="q" placeholder="adicionar" autocomplete="off"><button aria-label="adicionar">+</button></form></div>`;
}

function vMes(a) {
  const base = a ? fromYmd(a + '-01') : new Date(todayD().getFullYear(), todayD().getMonth(), 1);
  const y = base.getFullYear(), m = base.getMonth(), key = ym(base);
  const prev = ym(new Date(y, m - 1, 1)), next = ym(new Date(y, m + 1, 1));
  const off = base.getDay(), n = daysIn(y, m), t = today();
  const cells = [];
  for (let i = 0; i < off; i++) cells.push('<div class="c off"></div>');
  for (let d = 1; d <= n; d++) {
    const ds = `${key}-${pad(d)}`; const es = entriesOn(ds).filter(e => e.status !== 'migrada');
    cells.push(`<a class="c ${ds === t ? 'today' : ''}" href="#/dia/${ds}"><div class="n">${d}</div>${es.slice(0, 3).map(e => `<div class="ci">${symOf(e)} ${esc(e.text)}</div>`).join('')}${es.length > 3 ? `<div class="ci">+${es.length - 3}</div>` : ''}</a>`);
  }
  const metas = S.metasMes[key] || {};
  return `
  <div class="top"><span class="tag">agenda mensal</span>
    <div class="pager"><button data-go="#/mes/${prev}">‹</button><span class="lbl">${MES[m]} ${y}</span><button data-go="#/mes/${next}">›</button></div></div>
  <div class="cal">${DC.map(d => `<div class="wd">${d}</div>`).join('')}${cells.join('')}</div>
  <h2 class="sec"><span class="tag sm">metas do mês</span></h2>
  ${AREAS.map(ar => `<label class="lb">${esc(ar.toLowerCase())}</label><textarea class="field" rows="1" data-bind="metasMes.${key}.${ar}">${esc(metas[ar] || '')}</textarea>`).join('')}
  <label class="lb">notas</label><textarea data-bind="notasMes.${key}">${esc(S.notasMes[key] || '')}</textarea>`;
}

function vAno(a) {
  const y = Number(a) || todayD().getFullYear(); const t = today();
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
  <div class="yearwrap"><table class="year"><tr><th></th>${MES.map(mm => `<th>${mm.slice(0, 3)}</th>`).join('')}</tr>${rows}</table></div>
  <p class="muted small">toque num dia para abrir o registro diário.</p>`;
}

function vListas(tab) {
  tab = tab || 'metas';
  const tabs = [['metas', 'backlog de metas'], ['ideias', 'banco de ideias'], ['aprender', 'quero aprender'], ['incomoda', 'me incomoda'], ['comprar', 'quero comprar']];
  let body = '';
  if (tab === 'metas') {
    body = AREAS.map(ar => { if (!S.backlog[ar]) S.backlog[ar] = []; return `<h2 class="sec">${esc(ar.toLowerCase())}</h2>${checkList(null, { arr: S.backlog[ar], path: `backlog.${ar}` })}`; }).join('');
  } else if (tab === 'ideias' || tab === 'aprender') {
    body = `<h2 class="sec"><span class="tag sm">${LISTAS[tab]}</span></h2>${checkList(tab)}`;
  } else {
    const isI = tab === 'incomoda';
    const [l1, l2, i1, i2] = isI ? ['me incomoda', 'como melhorar', '😐', '👍'] : ['quero comprar', 'por quê', '$', '?'];
    body = `<h2 class="sec"><span class="tag sm">${LISTAS[tab]}</span></h2><div class="box">
      ${S.lists[tab].map(it => `<div class="pair"><span class="ico">${i1}</span>
        <div class="two"><input value="${esc(it.text)}" placeholder="${l1}" data-bind="lists.${tab}.#${it.id}.text"><input value="${esc(it.extra)}" placeholder="${l2}" data-bind="lists.${tab}.#${it.id}.extra"></div>
        <button class="x" data-act="delItem" data-path="lists.${tab}" data-id="${it.id}" aria-label="apagar">✕</button></div>`).join('') || '<div class="empty">vazio</div>'}
      <form class="pair" data-form="pair" data-list="${tab}"><span class="ico">${i2}</span>
        <div class="two"><input name="a" placeholder="${l1}" autocomplete="off"><input name="b" placeholder="${l2}" autocomplete="off"></div>
        <button class="x" aria-label="adicionar">+</button></form></div>`;
  }
  return `<div class="top"><span class="tag">listas</span></div>
    <div class="tabs">${tabs.map(([k, l]) => `<a href="#/listas/${k}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</div>${body}`;
}

function vTerapia(id) {
  if (id) {
    const s = S.terapia.find(x => x.id === id);
    if (!s) return '<p>sessão não encontrada</p>';
    const b = f => `terapia.#${s.id}.${f}`;
    let body;
    if (s.tipo === 'pre') {
      body = AREAS.map(ar => { const st = (s.notas && s.notas[ar]) || 0; return `
        <div class="arow"><span>${esc(ar.toLowerCase())}</span><span class="stars">${[1, 2, 3, 4, 5].map(i => `<button data-act="star" data-id="${s.id}" data-area="${esc(ar)}" data-v="${i}" aria-label="${i} estrelas">${i <= st ? '★' : '☆'}</button>`).join('')}</span></div>
        <textarea class="field" rows="2" data-bind="${b('txt')}.${ar}">${esc((s.txt && s.txt[ar]) || '')}</textarea>`; }).join('') +
        `<label class="lb">sentimentos</label><textarea data-bind="${b('sentimentos')}">${esc(s.sentimentos || '')}</textarea>
         <label class="lb">observações</label><textarea data-bind="${b('observacoes')}">${esc(s.observacoes || '')}</textarea>`;
    } else {
      body = [['resumo', 'resumo'], ['aprendizados', 'aprendizados'], ['percepcoes', 'percepções'], ['proxima', 'para a próxima sessão'], ['licao', 'lição de casa']]
        .map(([k, l]) => `<label class="lb">${l}</label><textarea data-bind="${b(k)}">${esc(s[k] || '')}</textarea>`).join('');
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
  <h2 class="sec">como usar</h2>
  <div class="box rules">
    <p><b>1. Registro rápido.</b> Frases curtas. Um item por linha.</p>
    <p><b>2. Toque no símbolo</b> para marcar como feito.</p>
    <p><b>3. Migração.</b> Tarefa não feita aparece em "pendentes" no dia seguinte.</p>
    <p><b>4. Decida:</b> levar para hoje, agendar ou riscar.</p>
    <p><b>5. Todo mês</b> revise as metas do mês e o backlog.</p>
    <p><b>6. Toda semana</b> preencha os hábitos e as compras.</p>
  </div>
  <h2 class="sec">atalhos no registro e no chat</h2>
  <div class="box rules">
    <p>"dentista quinta 15h" vira evento na quinta.</p>
    <p>"pagar luz amanhã" vira tarefa amanhã.</p>
    <p>"nota: ..." vira nota.</p>
    <p>"comprar arroz" vai para compras.</p>
    <p>"ideia: ..." vai para o banco de ideias.</p>
    <p>"aprender ..." vai para quero aprender.</p>
  </div>`;
}

function vAjustes() {
  const fb = !!(window.BUJO_CONFIG && window.BUJO_CONFIG.firebase);
  return `<div class="top"><span class="tag">ajustes</span></div>
  <h2 class="sec">chat inteligente (grátis)</h2>
  <div class="box">
    <p class="small">Sem chave, o chat entende frases simples. Com a chave grátis do Google Gemini, ele entende tudo e responde perguntas.</p>
    <p class="small">Crie em <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>. Não pede cartão.</p>
    <label class="lb">chave Gemini</label><input class="field" type="password" data-bind="settings.geminiKey" value="${esc(S.settings.geminiKey)}" placeholder="cole aqui" autocomplete="off">
    <label class="lb">modelo</label><input class="field" data-bind="settings.model" value="${esc(S.settings.model)}">
  </div>
  <h2 class="sec">sincronizar celular e computador</h2>
  <div class="box">${fb ? `<p class="small" id="syncStatus">${Sync.status()}</p>
    ${Sync.user ? `<button class="btn" data-act="logout">sair</button>` : `<button class="btn dark" data-act="login">entrar com Google</button>`}`
    : `<p class="small">Ainda não configurado. Por enquanto, tudo fica salvo só neste aparelho.</p>`}</div>
  <h2 class="sec">hábitos</h2>
  <div class="box"><p class="small">Um hábito por linha.</p>
    <textarea rows="8" data-act-input="habits">${esc(S.habitos.join('\n'))}</textarea></div>
  <h2 class="sec">cópia de segurança</h2>
  <div class="box">
    <p><button class="btn" data-act="export">baixar cópia</button></p>
    <p><label class="btn" style="display:inline-block">restaurar cópia<input type="file" accept="application/json" data-act-file="import" hidden></label></p>
  </div>`;
}

/* ====== chat ====== */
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
ideia: curso de lettering

${S.settings.geminiKey ? 'Pode me perguntar também: "o que tenho amanhã?"' : 'Para perguntas, cole a chave grátis do Gemini em ajustes.'}</div>`}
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
      const lines = text.split(/\n|;/).map(s => s.trim()).filter(Boolean);
      acts = lines.map(l => applyParsed(parseQuick(l), today())).filter(Boolean);
      reply = acts.length ? 'Coloquei na agenda:' : 'Não entendi. Tente: "dentista quinta 15h".';
    }
  } catch (err) {
    reply = 'Erro: ' + (err.message || err) + '\n\nUsei o modo simples.';
    if (text) acts = text.split(/\n|;/).map(s => s.trim()).filter(Boolean).map(l => applyParsed(parseQuick(l), today())).filter(Boolean);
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
    .slice(-120).map(e => ({ id: e.id, tipo: e.type, status: e.status, data: e.date, semana: e.week, hora: e.time, texto: e.text, area: e.area }));
  return { entradas: es, compras: S.lists.compras.filter(i => !i.done).map(i => i.text), habitos: S.habitos };
}
function systemPrompt() {
  const t = todayD();
  return `Você é o assistente de um bullet journal pessoal. Fale português do Brasil.
Hoje é ${DL[t.getDay()]}, ${ymd(t)}. A semana começa na segunda (${ymd(monday(t))}).

Estilo da resposta: frases curtas, sem enfeites, um item por linha. O usuário tem dislexia.

Regras do bullet journal:
- tarefa (•), evento (○), nota (–).
- Evento tem data e normalmente hora. Tarefa pode ter data ou ficar na semana.
- Migrar: levar tarefa aberta para outra data.
- Texto das entradas: curto, sem a data e a hora dentro do texto.

Áreas da vida: ${AREAS.join('; ')}.
Listas: ideias (banco de ideias), aprender (quero aprender), compras (lista de mercado da semana), comprar (quero comprar x por quê; extra = por quê), incomoda (me incomoda x como melhorar; extra = como melhorar).
Hábitos: ${S.habitos.join('; ')}.

Responda SEMPRE só com JSON neste formato:
{"resposta": "texto para o usuário", "acoes": [ ... ]}

Ações possíveis:
{"tipo":"nova_entrada","categoria":"tarefa|evento|nota","texto":"...","data":"AAAA-MM-DD ou null","hora":"HH:MM ou null","semana":"AAAA-MM-DD da segunda, só se for tarefa da semana sem dia","area":"uma das áreas ou null","prioridade":false}
{"tipo":"nova_lista","lista":"ideias|aprender|compras|comprar|incomoda","texto":"...","extra":"..."}
{"tipo":"concluir","id":"..."}
{"tipo":"migrar","id":"...","data":"AAAA-MM-DD"}
{"tipo":"cancelar","id":"..."}
{"tipo":"meta_mes","mes":"AAAA-MM","area":"...","texto":"..."}
{"tipo":"meta_backlog","area":"...","texto":"..."}
{"tipo":"habito","habito":"nome exato","data":"AAAA-MM-DD","feito":true}

Se for só uma pergunta, responda e deixe "acoes" vazio. Use o contexto abaixo para responder sobre a agenda.
Se faltar informação essencial, pergunte e não crie ação.

Contexto atual:
${JSON.stringify(contextForAI())}`;
}
async function askGemini(text, audio) {
  const hist = S.chat.filter(m => !m.pending).slice(-11, -1).map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
  const parts = [];
  if (audio) parts.push({ inlineData: { mimeType: audio.mime, data: audio.b64 } }, { text: 'Este áudio é um pedido do usuário. Transcreva mentalmente e atenda.' });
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
  const done = [];
  for (const a of acoes) {
    try {
      if (a.tipo === 'nova_entrada') {
        const e = addEntry({ type: a.categoria, text: a.texto, date: a.data || null, time: a.hora || null, week: a.data ? null : (a.semana || null), area: AREAS.includes(a.area) ? a.area : null, priority: a.prioridade });
        if (e && !e.date && !e.week) e.week = ymd(monday(todayD()));
        if (e) done.push(`${symOf(e)} ${e.time ? e.time + ' ' : ''}${e.text}${e.date ? ' · ' + fmtShort(e.date) : ' · semana'}`);
      } else if (a.tipo === 'nova_lista' && S.lists[a.lista]) {
        S.lists[a.lista].push({ id: uid(), text: a.texto, extra: a.extra || '', done: false });
        done.push(`${LISTAS[a.lista]}: ${a.texto}`);
      } else if (a.tipo === 'concluir' && findE(a.id)) {
        findE(a.id).status = 'feita'; done.push(`× ${findE(a.id).text}`);
      } else if (a.tipo === 'migrar' && findE(a.id) && a.data) {
        moveEntry(a.id, a.data); done.push(`> ${findE(a.id).text} · ${fmtShort(a.data)}`);
      } else if (a.tipo === 'cancelar' && findE(a.id)) {
        findE(a.id).status = 'cancelada'; done.push(`riscado: ${findE(a.id).text}`);
      } else if (a.tipo === 'meta_mes' && a.mes && a.area) {
        S.metasMes[a.mes] = S.metasMes[a.mes] || {};
        const cur = S.metasMes[a.mes][a.area]; S.metasMes[a.mes][a.area] = cur ? cur + '\n' + a.texto : a.texto;
        done.push(`meta do mês (${a.area}): ${a.texto}`);
      } else if (a.tipo === 'meta_backlog' && a.area) {
        (S.backlog[a.area] = S.backlog[a.area] || []).push({ id: uid(), text: a.texto, done: false });
        done.push(`backlog (${a.area}): ${a.texto}`);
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
function getArr(path) { const [o, k] = resolve(path, true); if (!o) return null; if (!Array.isArray(o[k])) o[k] = []; return o[k]; }

/* ====== eventos ====== */
const ACT = {
  toggle: el => { toggleEntry(el.dataset.id); rerender(); },
  menu: el => {
    const e = findE(el.dataset.id); if (!e) return;
    sheet(`<h3>${symOf(e)} ${esc(e.text)}</h3>
      <button class="opt" data-sact="edit" data-id="${e.id}">editar texto</button>
      <button class="opt" data-sact="time" data-id="${e.id}">mudar hora</button>
      <button class="opt" data-sact="type" data-id="${e.id}">mudar tipo (tarefa / evento / nota)</button>
      <button class="opt" data-sact="prio" data-id="${e.id}">${e.priority ? 'tirar prioridade' : 'marcar prioridade *'}</button>
      <button class="opt" data-sact="tomorrow" data-id="${e.id}">› migrar para amanhã</button>
      <div class="opt"><label>› migrar para a data: <input type="date" data-sact-date="${e.id}"></label></div>
      <button class="opt" data-sact="area" data-id="${e.id}">área da vida</button>
      <button class="opt" data-sact="cancel" data-id="${e.id}">${e.status === 'cancelada' ? 'desfazer risco' : 'riscar (não importa mais)'}</button>
      <button class="opt" data-sact="del" data-id="${e.id}">apagar</button>`);
  },
  migrateToday: el => { moveEntry(el.dataset.id, today()); rerender(); },
  cancelE: el => { const e = findE(el.dataset.id); if (e) { e.status = 'cancelada'; save(); rerender(); } },
  habit: el => {
    const { w, h, d } = el.dataset; const name = S.habitos[h];
    S.marcas[w] = S.marcas[w] || {}; S.marcas[w][name] = S.marcas[w][name] || [0, 0, 0, 0, 0, 0, 0];
    S.marcas[w][name][d] = S.marcas[w][name][d] ? 0 : 1; save();
    el.classList.toggle('on'); el.textContent = S.marcas[w][name][d] ? '×' : '';
  },
  checkItem: el => { const arr = getArr(el.dataset.path); const it = arr && arr.find(x => x.id === el.dataset.id); if (it) { it.done = el.checked; save(); el.closest('.check').classList.toggle('done', it.done); } },
  delItem: el => { const arr = getArr(el.dataset.path); if (!arr) return; const i = arr.findIndex(x => x.id === el.dataset.id); if (i >= 0) { arr.splice(i, 1); save(); rerender(); } },
  star: el => { const s = S.terapia.find(x => x.id === el.dataset.id); s.notas = s.notas || {}; const v = Number(el.dataset.v); s.notas[el.dataset.area] = s.notas[el.dataset.area] === v ? 0 : v; save(); rerender(); },
  newSession: el => { const s = { id: uid(), tipo: el.dataset.t, data: today() }; S.terapia.push(s); save(); location.hash = `#/terapia/${s.id}`; },
  delSession: el => { if (!confirm('Apagar esta sessão?')) return; S.terapia = S.terapia.filter(x => x.id !== el.dataset.id); save(); location.hash = '#/terapia'; },
  moreNav: () => sheet(NAV.filter(n => !BOTTOM.includes(n.r)).map(n => `<a class="opt" href="#/${n.r}" data-close style="text-decoration:none">${n.ic}  ${n.t}</a>`).join('')),
  mic: el => startMic(el),
  clearChat: () => { if (confirm('Limpar a conversa? A agenda não muda.')) { S.chat = []; save(); rerender(); } },
  export: () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bujo-${today()}.json`; a.click();
  },
  login: () => Sync.login(),
  logout: () => Sync.logout()
};
const SACT = {
  edit: e => { const v = prompt('Texto:', e.text); if (v != null && v.trim()) e.text = v.trim(); },
  time: e => { const v = prompt('Hora (HH:MM). Deixe vazio para tirar:', e.time || ''); if (v != null) { const m = v.match(/^(\d{1,2})[:h]?(\d{2})?$/); e.time = m ? `${pad(m[1])}:${pad(m[2] || 0)}` : null; } },
  type: e => { const order = ['tarefa', 'evento', 'nota']; e.type = order[(order.indexOf(e.type) + 1) % 3]; },
  prio: e => { e.priority = !e.priority; },
  tomorrow: e => { moveEntry(e.id, ymd(addDays(e.date ? fromYmd(e.date) : todayD(), 1))); },
  area: e => {
    sheet(`<h3>área da vida</h3>${['', ...AREAS].map(a => `<button class="opt" data-sact="setArea" data-id="${e.id}" data-area="${esc(a)}">${a ? esc(a) : 'nenhuma'}</button>`).join('')}`);
    return 'keep';
  },
  setArea: (e, el) => { e.area = el.dataset.area || null; },
  cancel: e => { e.status = e.status === 'cancelada' ? 'aberta' : 'cancelada'; },
  del: e => { if (confirm('Apagar?')) S.entries = S.entries.filter(x => x.id !== e.id); }
};
$('#sheet').addEventListener('click', ev => {
  if (ev.target.closest('[data-close]')) { closeSheet(); return; }
  const el = ev.target.closest('[data-sact]'); if (!el) return;
  const e = findE(el.dataset.id); if (!e) return;
  const r = SACT[el.dataset.sact](e, el);
  save(); if (r !== 'keep') { closeSheet(); rerender(); }
});
$('#sheet').addEventListener('change', ev => {
  const id = ev.target.dataset.sactDate; if (!id || !ev.target.value) return;
  moveEntry(id, ev.target.value); closeSheet(); rerender();
});

document.addEventListener('click', ev => {
  const go = ev.target.closest('[data-go]'); if (go) { location.hash = go.dataset.go; return; }
  const el = ev.target.closest('[data-act]'); if (!el) return;
  if (el.type === 'checkbox') return; // tratado no change
  ACT[el.dataset.act] && ACT[el.dataset.act](el, ev);
});
document.addEventListener('change', ev => {
  const el = ev.target;
  if (el.type === 'checkbox' && el.dataset.act) ACT[el.dataset.act](el, ev);
  if (el.dataset.actFile === 'import' && el.files[0]) {
    el.files[0].text().then(t => { try { const d = JSON.parse(t); if (!d.entries) throw 0; if (confirm('Substituir tudo pelos dados da cópia?')) { S = Object.assign(fresh(), d); save(); toast('cópia restaurada'); rerender(); } } catch (e) { toast('arquivo inválido'); } });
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
document.addEventListener('submit', ev => {
  const f = ev.target.closest('[data-form]'); if (!f) return;
  ev.preventDefault();
  const kind = f.dataset.form;
  if (kind === 'quick') {
    const q = f.q.value.trim(); if (!q) return;
    const p = parseQuick(q, f.dataset.date || null);
    if (p.kind === 'entry') {
      if (f.t && f.t.value) p.type = f.t.value;
      if (f.dataset.week && !p.date) p.week = f.dataset.week;
      if (!p.date && !p.week) p.date = f.dataset.date || today();
    }
    const msg = applyParsed(p, f.dataset.date || null);
    if (msg && p.kind === 'list') toast(msg);
    if (msg && p.kind === 'entry' && p.date && p.date !== f.dataset.date) toast(msg);
    rerender();
    const again = document.querySelector(`[data-form="quick"][data-date="${f.dataset.date || ''}"][data-week="${f.dataset.week || ''}"] input[name=q], [data-form="quick"][data-date="${f.dataset.date || ''}"]:not([data-week]) input[name=q]`);
    if (again && window.innerWidth >= 900) again.focus();
  } else if (kind === 'item') {
    const q = f.q.value.trim(); if (!q) return;
    getArr(f.dataset.path).push({ id: uid(), text: q, done: false }); save(); rerender();
  } else if (kind === 'pair') {
    const a = f.a.value.trim(), b = f.b.value.trim(); if (!a && !b) return;
    S.lists[f.dataset.list].push({ id: uid(), text: a, extra: b, done: false }); save(); rerender();
  } else if (kind === 'chat') {
    const q = f.q.value.trim(); f.q.value = ''; sendChat(q);
  }
});

/* ====== sincronização (Firebase, opcional) ====== */
const Sync = {
  user: null, db: null, ref: null, unsub: null, ready: false, lastPushed: 0,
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
            S = Object.assign(fresh(), JSON.parse(d.data));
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
    this.ref.set({ data: JSON.stringify(S), updatedAt: S.updatedAt }).catch(e => toast('erro ao sincronizar'));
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
