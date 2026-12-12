{
/* ---------- utilidades ---------- */
const NAMES = ['Dó', 'Dó#', 'Ré', 'Ré#', 'Mi', 'Fá', 'Fá#', 'Sol', 'Sol#', 'Lá', 'Lá#', 'Si'];
const nm = m => NAMES[((m % 12) + 12) % 12] + ' ' + (Math.floor(m / 12) - 1);
const m2f = m => 440 * 2 ** ((m - 69) / 12);
const f2m = f => 69 + 12 * Math.log2(f / 440);
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const app = $('#app');
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dkey(new Date());

/* ---------- estado ---------- */
const SKILLS = [
  { k: 'afin', name: 'Afinação', les: 'afin1', what: 'cantar a nota certa' },
  { k: 'estab', name: 'Firmeza', les: 'hold2', what: 'nota sem tremer' },
  { k: 'folego', name: 'Fôlego', les: 'sss1', what: 'segurar o ar' },
  { k: 'dinam', name: 'Volume', les: 'messa1', what: 'crescer e diminuir' },
  { k: 'ext', name: 'Extensão', les: 'ext2', what: 'do grave ao agudo' },
  { k: 'ouvido', name: 'Ouvido', les: 'ouv1', what: 'perceber as notas' },
  { k: 'agil', name: 'Agilidade', les: 'stac1', what: 'notas curtas e rápidas' }
];
let S = { onb: false, base: 48, voice: true, goal: 30, xp: 0, days: {}, les: {}, sk: {}, range: null };
try { Object.assign(S, JSON.parse(localStorage.getItem('canto2') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('canto2', JSON.stringify(S)); } catch (e) {} };
const ALL = UNITS.flatMap((u, ui) => u.lessons.map(l => ({ ...l, ui })));
const unlocked = i => i === 0 || (S.les[ALL[i - 1].id] || {}).stars >= 1;
const curIndex = () => { const i = ALL.findIndex((l, i) => unlocked(i) && !(S.les[l.id] || {}).stars); return i < 0 ? ALL.length : i; };
function streak() {
  const d = new Date(); if (!S.days[dkey(d)]) d.setDate(d.getDate() - 1);
  let n = 0; while (S.days[dkey(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function addXP(n) { S.xp += n; S.days[today()] = (S.days[today()] || 0) + n; save(); }
function addSkills(o) {
  for (const k in o) {
    if (o[k] == null || isNaN(o[k])) continue;
    const cur = S.sk[k];
    S.sk[k] = cur == null ? Math.round(o[k]) : Math.round(cur * 0.65 + o[k] * 0.35);
  }
  save();
}

/* ---------- áudio ---------- */
let ctx = null, an = null, buf = null, mic = false, wave = null, hist = [];
function ensureCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const re = new Float32Array([0, 1, .55, .3, .18, .1, .05]);
    wave = ctx.createPeriodicWave(re, new Float32Array(re.length));
  }
  if (ctx.state === 'suspended') ctx.resume();
}
async function initMic() {
  ensureCtx();
  if (mic) return;
  const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  const src = ctx.createMediaStreamSource(st);
  an = ctx.createAnalyser(); an.fftSize = 2048; src.connect(an);
  buf = new Float32Array(an.fftSize); mic = true;
}
function tone(m, dur = 1.1, when = 0, vol = .35) {
  ensureCtx();
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + when;
  o.setPeriodicWave(wave); o.frequency.value = m2f(m);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02);
  g.gain.exponentialRampToValueAtTime(vol / 3, t + dur * .6); g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + .05);
}
const fx = {
  ok() { tone(84, .15, 0, .2); tone(88, .3, .1, .2); },
  bad() { tone(55, .25, 0, .2); tone(54, .3, .12, .2); },
  win() { [72, 76, 79, 84].forEach((m, i) => tone(m, .35, i * .1, .2)); }
};
/* nota cantada (YIN) e volume */
function frame(listen = true) {
  an.getFloatTimeDomainData(buf);
  let r = 0; for (let i = 0; i < buf.length; i++) r += buf[i] * buf[i];
  const rms = Math.sqrt(r / buf.length);
  let m = null;
  if (listen && rms > .01) m = yin();
  hist.push(m); if (hist.length > 3) hist.shift();
  const v = hist.filter(x => x != null);
  m = (m != null && v.length === 3) ? v.slice().sort((a, b) => a - b)[1] : null;
  return { m, rms, db: 20 * Math.log10(rms + 1e-9) };
}
function yin() {
  const sr = ctx.sampleRate, N = 1024, tMin = Math.floor(sr / 1100), tMax = Math.min(N - 1, Math.floor(sr / 65));
  const d = new Float32Array(tMax + 2); let sum = 0, tau = -1;
  for (let t = 1; t <= tMax; t++) { let s = 0; for (let i = 0; i < N; i++) { const x = buf[i] - buf[i + t]; s += x * x; } sum += s; d[t] = s * t / (sum || 1); }
  for (let t = tMin; t < tMax; t++) { if (d[t] < .15) { while (t + 1 < tMax && d[t + 1] < d[t]) t++; tau = t; break; } }
  if (tau < 1) return null;
  const a = d[tau - 1], b = d[tau], c = d[tau + 1] || b, den = a - 2 * b + c;
  return f2m(sr / (den ? tau + (a - c) / (2 * den) : tau));
}
let raf = 0, loopFn = null;
function loop(fn) { loopFn = fn; hist = []; if (!raf) raf = requestAnimationFrame(step); }
function step(t) { if (!loopFn) { raf = 0; return; } loopFn(t); raf = requestAnimationFrame(step); }
function stopLoop() { loopFn = null; }

/* ---------- professor (voz) ---------- */
const NATIVE = window.AndroidTTS;
function speak(t) {
  if (!S.voice) return;
  if (NATIVE) { try { NATIVE.speak(t); } catch (e) {} return; }
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = 1.02;
    const v = speechSynthesis.getVoices().find(v => (v.lang || '').replace('_', '-').toLowerCase() === 'pt-br');
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}
const hush = () => { try { NATIVE ? NATIVE.stop() : speechSynthesis.cancel(); } catch (e) {} };

/* ---------- telas principais ---------- */
function setTab(t) { document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === t)); }
function route() {
  stopLoop(); hush(); clearTimers(); document.body.classList.remove('inlesson');
  if (!S.onb) return onboarding();
  const t = (location.hash || '#trilha').slice(1);
  setTab(t);
  if (t === 'treino') treino(); else if (t === 'perfil') perfil(); else trilha();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

function onboarding() {
  setTab('');
  document.body.classList.add('inlesson');
  const v = { base: S.base, goal: S.goal };
  const draw = () => {
    app.innerHTML = `<span class="tag">Canto</span>
    <h1>Seu professor de canto</h1>
    <p>Lições curtas todo dia.</p>
    <p>O app toca a nota, ouve você e avalia.</p>
    <h2>Sua voz</h2>
    <div class="list">
      ${[[48, 'Grave', 'A maioria dos homens'], [55, 'Média', 'Entre as duas'], [60, 'Aguda', 'A maioria das mulheres']].map(([b, n, d]) => `<button class="item ${v.base === b ? '' : ''}" data-b="${b}" style="${v.base === b ? 'background:#111;color:#fff' : ''}"><strong>${n}</strong><span style="${v.base === b ? 'color:#ddd' : ''}">${d}</span><em>${v.base === b ? '✓' : ''}</em></button>`).join('')}
    </div>
    <p class="small muted" style="margin-top:8px">Na primeira unidade o app mede sua extensão e ajusta.</p>
    <h2>Meta diária</h2>
    <div class="row">${[[20, 'Leve'], [30, 'Normal'], [50, 'Puxada']].map(([g, n]) => `<button class="chip ${v.goal === g ? 'on' : ''}" data-g="${g}">${n}: ${g} XP</button>`).join('')}</div>
    <h2>Professor falando</h2>
    <div class="row"><button class="chip ${S.voice ? 'on' : ''}" data-v="1">Ligado</button><button class="chip ${!S.voice ? 'on' : ''}" data-v="0">Desligado</button></div>
    <div style="margin-top:28px"><button class="btn main wide" id="go">Começar a trilha</button></div>`;
    app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { v.base = +b.dataset.b; draw(); });
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { v.goal = +b.dataset.g; draw(); });
    app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { S.voice = b.dataset.v === '1'; draw(); });
    $('#go').onclick = () => { S.base = v.base; S.goal = v.goal; S.onb = true; save(); ensureCtx(); location.hash = '#trilha'; route(); };
  };
  draw();
}

function statsBar() {
  const xt = S.days[today()] || 0;
  return `<div class="stats">
    <div class="stat"><b>${streak()} ${streak() === 1 ? 'dia' : 'dias'}</b><span>sequência</span></div>
    <div class="stat"><b>${xt}/${S.goal}</b><span>XP hoje</span><div class="goal"><i style="width:${clamp(xt / S.goal * 100)}%"></i></div></div>
    <div class="stat"><b>${S.xp}</b><span>XP total</span></div>
  </div>`;
}
const starStr = n => `<span class="stars">${[1, 2, 3].map(i => `<span class="${i <= n ? 'on' : ''}">★</span>`).join('')}</span>`;

function trilha() {
  const cur = curIndex();
  let gi = 0;
  const off = [0, 1, 2, 1, 0, -1, -2, -1];
  app.innerHTML = `<span class="tag">Canto</span><h1>Trilha</h1>${statsBar()}
  ${UNITS.map((u, ui) => {
    const first = ALL.findIndex(l => l.ui === ui);
    const lockU = !unlocked(first);
    return `<section class="unit ${lockU ? 'lock' : ''}"><header><b>Unidade ${ui + 1}: ${u.name}</b><span>${u.goal}</span></header>
    <div class="path">${u.lessons.map(l => {
      const i = gi++; const rec = S.les[l.id] || {}; const st = i === cur ? 'cur' : rec.stars ? 'done' : unlocked(i) ? '' : 'lock';
      const x = off[i % off.length];
      return `<button class="node ${st}" data-i="${i}" style="margin-left:calc(50% - 36px + ${x} * min(13vw,56px))" ${st === 'lock' ? 'aria-disabled="true"' : ''}>
        <span class="dot">${st === 'done' ? '✓' : st === 'lock' ? '·' : i + 1}</span>
        <span class="nm">${l.name}</span>${st === 'cur' ? '<span class="go">começar</span>' : rec.stars ? starStr(rec.stars) : ''}</button>`;
    }).join('')}</div></section>`;
  }).join('')}
  ${cur >= ALL.length ? '<div class="note" style="margin-top:24px"><b>Trilha completa.</b> Continue no Treino e refaça lições para 3 estrelas.</div>' : ''}`;
  app.querySelectorAll('.node').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (!unlocked(i)) { b.querySelector('.nm').textContent = 'Termine a anterior'; return; }
    startLesson(ALL[i], 'trilha');
  });
  const c = app.querySelector('.node.cur'); if (c) setTimeout(() => c.scrollIntoView({ block: 'center' }), 50);
}

function treino() {
  app.innerHTML = `<span class="tag">Canto</span><h1>Treino</h1>${statsBar()}
  <h2>Rotinas</h2>
  <div class="list">${PRACTICE.map(p => `<button class="item" data-p="${p.id}"><strong>${p.name}</strong><span>${p.sub}</span><em>→</em></button>`).join('')}
  <button class="item" id="tuner"><strong>Afinador livre</strong><span>Cante e veja a nota em tempo real.</span><em>→</em></button></div>
  <h2>Lições feitas</h2>
  <div class="list">${ALL.filter(l => (S.les[l.id] || {}).stars).map(l => `<button class="item" data-l="${l.id}"><strong>${l.name}</strong><span>Unidade ${l.ui + 1}</span><em>${starStr(S.les[l.id].stars)}</em></button>`).join('') || '<p class="muted">Nenhuma ainda. Comece pela Trilha.</p>'}</div>`;
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => startLesson(PRACTICE.find(p => p.id === b.dataset.p), 'treino'));
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => startLesson(ALL.find(l => l.id === b.dataset.l), 'treino'));
  $('#tuner').onclick = tuner;
}

function perfil() {
  const lvl = Math.floor(S.xp / 100) + 1;
  const done = ALL.filter(l => (S.les[l.id] || {}).stars).length;
  const have = SKILLS.filter(s => S.sk[s.k] != null);
  const low = have.slice().sort((a, b) => S.sk[a.k] - S.sk[b.k])[0];
  const lowLes = low && ALL.findIndex(l => l.id === low.les);
  const week = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); week.push({ d, xp: S.days[dkey(d)] || 0 }); }
  const wmax = Math.max(S.goal, ...week.map(w => w.xp));
  const wd = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  app.innerHTML = `<span class="tag">Canto</span><h1>Perfil</h1>
  <div class="stats">
    <div class="stat"><b>Nível ${lvl}</b><span>${100 - S.xp % 100} XP para o próximo</span></div>
    <div class="stat"><b>${done}/${ALL.length}</b><span>lições</span></div>
    <div class="stat"><b>${S.range ? nm(S.range.lo).split(' ')[0] + '–' + nm(S.range.hi).split(' ')[0] : '—'}</b><span>${S.range ? (S.range.hi - S.range.lo) + ' semitons' : 'extensão'}</span></div>
  </div>
  <h2>Suas habilidades</h2>
  <div class="skills">${SKILLS.map(s => { const v = S.sk[s.k]; return `<div class="sk"><b>${s.name}</b><div class="bar"><i class="${v == null ? '' : v < 50 ? 'low' : v >= 80 ? 'hi' : ''}" style="width:${v || 0}%"></i></div><span>${v == null ? '—' : v}</span></div>`; }).join('')}
  <p class="small muted" style="margin:0">De 0 a 100. Atualiza a cada exercício.</p></div>
  ${low ? `<div class="note" style="margin-top:12px"><b>Foque em ${low.name.toLowerCase()}</b><br>É o seu ponto mais fraco agora: ${low.what}.<div style="margin-top:10px"><button class="btn" id="rec">${lowLes >= 0 && unlocked(lowLes) ? 'Treinar: ' + ALL[lowLes].name : 'Continuar a trilha'}</button></div></div>` : `<div class="note" style="margin-top:12px">Faça a <b>Avaliação vocal</b> para ver suas habilidades.</div>`}
  <div style="margin-top:12px"><button class="btn main wide" id="aval">Fazer avaliação vocal</button></div>
  <h2>Últimos 7 dias</h2>
  <div class="skills">${week.map(w => `<div class="sk"><b>${wd[w.d.getDay()]} ${w.d.getDate()}</b><div class="bar"><i class="${w.xp >= S.goal ? 'hi' : ''}" style="width:${w.xp / wmax * 100}%"></i></div><span>${w.xp}</span></div>`).join('')}</div>
  <h2>Ajustes</h2>
  <div class="set">
    <div class="lbl"><span>Nota base</span><span class="row base"><button class="chip" id="bd" aria-label="mais grave">−</button><b id="bn">${nm(S.base)}</b><button class="chip" id="bu" aria-label="mais agudo">+</button><button class="chip" id="bo">Ouvir</button></span></div>
    <div class="lbl"><span>Meta diária</span><span class="row">${[20, 30, 50].map(g => `<button class="chip ${S.goal === g ? 'on' : ''}" data-g="${g}">${g} XP</button>`).join('')}</span></div>
    <div class="lbl"><span>Professor falando</span><span class="row"><button class="chip ${S.voice ? 'on' : ''}" data-v="1">Sim</button><button class="chip ${!S.voice ? 'on' : ''}" data-v="0">Não</button></span></div>
    <div class="lbl"><span>Apagar progresso</span><span class="row" id="rz"><button class="chip" id="r1">Apagar</button></span></div>
  </div>`;
  const setB = v => { S.base = clamp(v, 36, 72); save(); $('#bn').textContent = nm(S.base); };
  $('#bd').onclick = () => setB(S.base - 1); $('#bu').onclick = () => setB(S.base + 1);
  $('#bo').onclick = () => tone(S.base);
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { S.goal = +b.dataset.g; save(); perfil(); });
  app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { S.voice = b.dataset.v === '1'; save(); perfil(); });
  $('#aval').onclick = () => startLesson(PRACTICE.find(p => p.id === 'aval'), 'perfil');
  const rec = $('#rec'); if (rec) rec.onclick = () => (lowLes >= 0 && unlocked(lowLes)) ? startLesson(ALL[lowLes], 'perfil') : (location.hash = '#trilha');
  $('#r1').onclick = () => {
    $('#rz').innerHTML = '<span class="small">Tem certeza?</span><button class="chip" id="r2">Sim, apagar</button><button class="chip" id="r3">Não</button>';
    $('#r2').onclick = () => { localStorage.removeItem('canto2'); location.hash = ''; location.reload(); };
    $('#r3').onclick = perfil;
  };
}

/* ---------- lição ---------- */
let L = null, timers = [];
const later = (f, ms) => timers.push(setTimeout(f, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

function startLesson(lesson, from) {
  L = { lesson, from, i: 0, res: [] };
  document.body.classList.add('inlesson');
  app.innerHTML = `<div class="lesson"><div class="lhead"><button class="x" id="x" aria-label="sair">×</button><div class="pbar"><i id="pb"></i></div></div><section class="stage" id="stage"></section><footer class="foot" id="foot"></footer></div>`;
  $('#x').onclick = askExit;
  showAct();
}
function askExit() {
  stopLoop(); hush();
  foot({ cls: 'bad', title: 'Sair da lição?', text: 'O progresso desta lição se perde.', btns: [['Sair', 'offb', () => { L = null; route(); }], ['Continuar', '', () => showAct()]] });
}
function foot({ cls = '', title = '', text = '', btns = [] }) {
  const f = $('#foot'); f.className = 'foot ' + cls;
  f.innerHTML = (title || text ? `<div class="fmsg">${title ? `<b>${esc(title)}</b>` : ''}${text ? `<span>${esc(text)}</span>` : ''}</div>` : '') +
    `<div class="row">${btns.map((b, i) => `<button class="btn ${b[1] || ''}" data-f="${i}" style="flex:${i === btns.length - 1 ? 2 : 1}" ${b[3] ? 'disabled' : ''}>${b[0]}</button>`).join('')}</div>`;
  f.querySelectorAll('[data-f]').forEach(b => b.onclick = () => btns[+b.dataset.f][2]());
}
function showAct() {
  stopLoop(); clearTimers(); hush();
  const acts = L.lesson.acts;
  $('#pb').style.width = (L.i / acts.length * 100) + '%';
  const a = acts[L.i]; const st = $('#stage'); st.innerHTML = ''; scrollTo(0, 0);
  ACT[a.t](a, st, res => { stopLoop(); hush(); if (res && res.skills) addSkills(res.skills); L.res.push(res || {}); L.i++; L.i >= acts.length ? endLesson() : showAct(); });
}
function endLesson() {
  const sc = L.res.filter(r => r.score != null).map(r => r.score);
  const avg = sc.length ? Math.round(mean(sc)) : 100;
  const stars = avg >= 90 ? 3 : avg >= 70 ? 2 : avg >= 40 ? 1 : 0;
  const xp = stars ? 10 + stars * 5 : 5;
  const before = S.days[today()] || 0;
  addXP(xp);
  const id = L.lesson.id, rec = S.les[id] || {};
  if (stars) S.les[id] = { stars: Math.max(stars, rec.stars || 0), best: Math.max(avg, rec.best || 0) };
  save();
  const goalHit = before < S.goal && S.days[today()] >= S.goal;
  fx.win();
  $('#pb').style.width = '100%';
  const msg = stars === 3 ? 'Excelente!' : stars === 2 ? 'Muito bem!' : stars === 1 ? 'Lição concluída' : 'Quase lá';
  $('#stage').innerHTML = `<div class="done"><div class="big">${msg}</div>
    <div style="margin:14px 0">${starStr(stars).replace('stars', 'stars')}</div>
    <div class="grid">
      <div class="stat"><b>+${xp}</b><span>XP</span></div>
      <div class="stat"><b>${sc.length ? avg + '%' : '—'}</b><span>precisão</span></div>
      <div class="stat"><b>${streak()}</b><span>${streak() === 1 ? 'dia seguido' : 'dias seguidos'}</span></div>
    </div>
    ${goalHit ? '<div class="note" style="text-align:left"><b>Meta do dia batida.</b></div>' : ''}
    ${!stars ? '<p>Faça de novo para liberar a próxima lição.</p>' : ''}</div>`;
  $('.done .stars').style.fontSize = '40px';
  speak(msg + (goalHit ? ' Meta do dia batida.' : ''));
  const back = L.from;
  foot({ btns: stars ? [['Continuar', 'main', () => { L = null; location.hash = '#' + back; route(); }]] : [['Sair', '', () => { L = null; location.hash = '#' + back; route(); }], ['Repetir', 'main', () => startLesson(L.lesson, back)]] });
}

/* ---------- atividades ---------- */
const ACT = {};

ACT.card = (a, st, done) => {
  st.innerHTML = `<div class="art">${ART[a.art] || ART.voz}</div><div class="ttl">${a.title}</div><ul class="bul">${a.body.map(b => `<li>${b}</li>`).join('')}</ul>${('speechSynthesis' in window || NATIVE) ? '<button class="spk" id="spk">Ouvir o professor</button>' : ''}`;
  const txt = a.title + '. ' + a.body.join(' ');
  const sp = $('#spk'); if (sp) sp.onclick = () => { const v = S.voice; S.voice = true; speak(txt); S.voice = v; };
  speak(txt);
  foot({ btns: [['Continuar', 'main', () => done({})]] });
};

ACT.quiz = (a, st, done) => {
  let sel = -1;
  st.innerHTML = `<div class="ttl" style="margin-top:4px">${a.q}</div><div class="opts">${a.opts.map((o, i) => `<button class="opt" data-o="${i}">${o}</button>`).join('')}</div>`;
  speak(a.q);
  const btns = st.querySelectorAll('.opt');
  const check = () => {
    const ok = sel === a.a;
    btns.forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === a.a) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); });
    ok ? fx.ok() : fx.bad();
    speak((ok ? 'Correto. ' : 'Não é essa. ') + a.why);
    foot({ cls: ok ? 'ok' : 'bad', title: ok ? 'Correto!' : 'Resposta: ' + a.opts[a.a], text: a.why, btns: [['Continuar', ok ? 'okb' : 'offb', () => done({ score: ok ? 100 : 0 })]] });
  };
  const idle = () => foot({ btns: [['Verificar', 'main', check, sel < 0]] });
  btns.forEach(b => b.onclick = () => { sel = +b.dataset.o; btns.forEach(x => x.classList.toggle('sel', x === b)); idle(); });
  idle();
};

ACT.breath = (a, st, done) => {
  st.innerHTML = `<div class="ttl" style="margin-top:4px">Respiração guiada</div>
  <p>${a.rounds} vezes: inspire ${a.inhale} s${a.hold ? `, segure ${a.hold} s` : ''}, solte ${a.exhale} s${a.sss ? ' em "sss"' : ''}.</p>
  <div class="breath"><div class="ball" id="ball"></div><div class="bword" id="bw">Pronto?</div></div>
  <p class="small muted" style="margin-top:8px">Mão na barriga. Ombros parados.</p>`;
  const ball = $('#ball'), bw = $('#bw');
  const run = () => {
    foot({ btns: [['Respirando...', '', () => {}, true]] });
    const seq = [];
    for (let r = 0; r < a.rounds; r++) {
      seq.push(['Inspire', a.inhale, 'pelo nariz, barriga para frente', 1.9]);
      if (a.hold) seq.push(['Segure', a.hold, 'sem travar a garganta', 1.9]);
      seq.push(['Solte', a.exhale, a.sss ? 'em "sss", bem constante' : 'pela boca, devagar', 1]);
    }
    let t = 0;
    seq.forEach(([w, s, sub, sc], idx) => {
      later(() => {
        ball.style.transitionDuration = s + 's'; ball.style.transform = `scale(${sc})`;
        speak(w);
        for (let k = 0; k < s; k++) later(() => { bw.innerHTML = `<div>${w}<small>${sub}</small><small>${s - k}</small></div>`; }, k * 1000);
      }, t * 1000);
      t += s;
    });
    later(() => { bw.innerHTML = '<div>Muito bem<small>Respiração feita</small></div>'; fx.ok(); foot({ btns: [['Continuar', 'main', () => done({})]] }); }, t * 1000 + 200);
  };
  foot({ btns: [['Começar', 'main', () => { ensureCtx(); run(); }]] });
};

ACT.ear = (a, st, done) => {
  let r = 0, right = 0, pair = null;
  const higher = a.mode === 'higher';
  const mk = () => {
    const base = S.base + Math.floor(Math.random() * 8);
    if (higher) { const d = (a.min || 1) + Math.floor(Math.random() * ((a.max || 5) - (a.min || 1) + 1)); const up = Math.random() < .5; return { x: base, y: base + (up ? d : -d), ans: up ? 1 : 0 }; }
    const same = Math.random() < .5; const d = 1 + Math.floor(Math.random() * 2);
    return { x: base, y: same ? base : base + (Math.random() < .5 ? d : -d), ans: same ? 0 : 1 };
  };
  const play = () => { ensureCtx(); tone(pair.x, .8, 0); tone(pair.y, .8, 1.0); };
  const labels = higher ? ['Mais grave', 'Mais aguda'] : ['Iguais', 'Diferentes'];
  const round = () => {
    pair = mk();
    st.innerHTML = `<div class="prompt">Pergunta ${r + 1} de ${a.rounds}</div>
    <div class="ttl" style="margin-top:4px">${higher ? 'A segunda nota é mais aguda ou mais grave?' : 'As duas notas são iguais ou diferentes?'}</div>
    <div class="art">${ART.ouvido}</div>
    <div class="ear"><div class="play"><button class="btn" id="pl">Tocar as notas</button></div>
    <div class="ch">${labels.map((l, i) => `<button class="opt" data-c="${i}">${l}</button>`).join('')}</div></div>`;
    $('#pl').onclick = play;
    foot({ btns: [['Escolha uma resposta', '', () => {}, true]] });
    st.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const c = +b.dataset.c, ok = c === pair.ans; if (ok) right++;
      st.querySelectorAll('[data-c]').forEach(x => { x.disabled = true; if (+x.dataset.c === pair.ans) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      ok ? fx.ok() : fx.bad();
      const info = `Foi ${nm(pair.x)} e depois ${nm(pair.y)}.`;
      r++;
      const nextF = () => r >= a.rounds ? fin() : round();
      foot({ cls: ok ? 'ok' : 'bad', title: ok ? 'Correto!' : 'Era: ' + labels[pair.ans], text: info, btns: [['Ouvir de novo', '', play], ['Continuar', ok ? 'okb' : 'offb', nextF]] });
    });
    later(play, 400);
  };
  const fin = () => {
    const sc = Math.round(right / a.rounds * 100);
    result(st, { score: sc, rows: [{ l: 'Acertos', v: `${right} de ${a.rounds}`, p: sc }], tip: sc >= 80 ? 'Ouvido afiado. Pode avançar.' : 'Antes de responder, cante baixinho as duas notas. Isso ajuda a comparar.' },
      () => ACT.ear(a, st, done), () => done({ score: sc, skills: { ouvido: sc } }));
  };
  round();
};

/* tela de resultado comum */
function result(st, { score, rows, tip, extra = '' }, retry, cont) {
  const col = p => p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--ink)' : 'var(--off)';
  st.innerHTML = `<div class="prompt">Resultado</div><div class="score" style="color:${col(score)}">${score}%</div>
  <div class="mrows">${rows.map(r => `<div class="mrow"><b>${r.l}</b><span>${r.v}</span>${r.p != null ? `<div class="bar"><i style="width:${clamp(r.p)}%;background:${col(r.p)}"></i></div>` : ''}</div>`).join('')}</div>
  <div class="tip"><b>Dica do professor</b>${esc(tip)}</div>${extra}`;
  score >= 70 ? fx.ok() : fx.bad();
  speak(tip);
  foot({ btns: [['Tentar de novo', '', retry], ['Continuar', 'main', cont]] });
}

/* introdução das atividades com microfone */
function micIntro(st, title, lines, start) {
  st.innerHTML = `<div class="ttl" style="margin-top:4px">${title}</div><div class="intro"><ol>${lines.map(l => `<li>${l}</li>`).join('')}</ol></div><div id="merr"></div>`;
  speak(title + '. ' + lines.join(' '));
  foot({ btns: [['Começar', 'main', async () => {
    hush();
    try { await initMic(); } catch (e) { $('#merr').innerHTML = '<div class="err">Não consegui usar o microfone. Libere o microfone para esta página nas configurações do navegador e toque em Começar de novo.</div>'; return; }
    start();
  }]] });
}
function liveView(st, { meter = false, ml = '', mr = '' } = {}) {
  st.innerHTML = `<div class="prompt" id="pr"></div><div class="live"><div class="say" id="say"></div><div class="now"><b id="nb">—</b><small id="nc">sua nota</small></div></div>
  <div class="fig"><canvas id="cv"></canvas></div>${meter ? `<div class="meter"><i id="mt"></i></div><div class="mlbl"><span>${ml}</span><span>${mr}</span></div>` : ''}`;
  const sayEl = $('#say'), pr = $('#pr'), nb = $('#nb'), nc = $('#nc'), mt = $('#mt');
  return {
    cv: $('#cv'),
    say(t, c = '') { if (sayEl.textContent !== t) sayEl.textContent = t; sayEl.className = 'say ' + c; },
    pr(t) { if (pr.textContent !== t) pr.textContent = t; },
    note(m, ref) { if (m == null) return; nb.textContent = nm(Math.round(m)); const c = Math.round((m - (ref ?? Math.round(m))) * 100); nc.textContent = Math.abs(c) >= 100 ? 'longe do alvo' : (c > 0 ? '+' : '') + c + ' cents'; },
    nb(t, s) { nb.textContent = t; nc.textContent = s; },
    meter(p) { if (mt) mt.style.width = clamp(p) + '%'; }
  };
}

/* gráfico da nota */
function sizeCv(cv) {
  const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight, g = cv.getContext('2d');
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  return { g, W, H };
}
function plotPitch(cv, now, trace, o) {
  const { g, W, H } = sizeCv(cv);
  const lo = o.center - o.span, hi = o.center + o.span, Lx = 62, nowX = W * .78;
  const y = m => H - 8 - (m - lo) / (hi - lo) * (H - 16);
  const x = t => nowX - (now - t) / 6000 * (nowX - Lx);
  g.font = '13px Poppins,system-ui,sans-serif'; g.textBaseline = 'middle';
  for (let m = Math.ceil(lo); m <= Math.floor(hi); m++) {
    const nat = [0, 2, 4, 5, 7, 9, 11].includes(((m % 12) + 12) % 12);
    g.strokeStyle = nat ? '#dcdcd8' : '#efefec'; g.lineWidth = 1; g.beginPath(); g.moveTo(Lx, y(m)); g.lineTo(W, y(m)); g.stroke();
    if (nat && (hi - lo < 20 || m % 12 === 0 || m % 12 === 7)) { g.fillStyle = '#6b6b6b'; g.fillText(nm(m), 6, y(m)); }
  }
  if (o.target != null) {
    const tm = o.target, bh = y(tm - .35) - y(tm + .35);
    g.fillStyle = '#d9efe1'; g.fillRect(Lx, y(tm + .35), W - Lx, bh);
    g.fillStyle = '#1f8a4c'; g.fillRect(nowX, y(tm + .35), W - nowX, bh);
    g.font = '600 13px Poppins,system-ui,sans-serif'; const lb = nm(tm), lw = g.measureText(lb).width;
    g.fillStyle = '#fff'; g.fillText(lb, Math.max(nowX + 6, W - lw - 8), y(tm));
    if (o.next) { g.font = '13px Poppins,system-ui,sans-serif'; g.fillStyle = '#6b6b6b'; const t = 'próxima: ' + o.next; g.fillText(t, W - g.measureText(t).width - 8, 14); }
  }
  g.strokeStyle = '#111'; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(nowX, 0); g.lineTo(nowX, H); g.stroke(); g.setLineDash([]);
  g.lineWidth = 4; g.lineCap = 'round';
  let prev = null;
  for (const p of trace) {
    if (p.m == null || p.m < lo - 2 || p.m > hi + 2) { prev = null; continue; }
    if (prev) {
      let col = '#111';
      if (o.target != null && o.sing) col = Math.abs(p.m - o.target) < .35 ? '#1f8a4c' : '#c8372d';
      else if (o.free) col = Math.abs(p.m - Math.round(p.m)) < .15 ? '#1f8a4c' : '#111';
      g.strokeStyle = col; g.beginPath(); g.moveTo(x(prev.t), y(prev.m)); g.lineTo(x(p.t), y(p.m)); g.stroke();
    }
    prev = p;
  }
  const last = trace[trace.length - 1];
  if (last && last.m != null) { g.fillStyle = '#111'; g.beginPath(); g.arc(nowX, y(clamp(last.m, lo, hi)), 7, 0, 7); g.fill(); }
}
const pushTrace = (tr, now, m) => { tr.push({ t: now, m }); while (tr.length && now - tr[0].t > 6000) tr.shift(); };

/* análise de nota sustentada */
function smoothT(s, win = 125) { return s.map(p => mean(s.filter(q => Math.abs(q.t - p.t) <= win).map(q => q.c))); }
function analyzeHold(samples, target, secs) {
  if (samples.length < 12) return null;
  const s = samples.map(p => ({ t: p.t, c: clamp((p.m - target) * 100, -200, 200) }));
  const dur = samples[samples.length - 1].t / 1000;
  const acc = Math.round(clamp(100 - mean(s.map(p => Math.abs(p.c)))));
  const sm = smoothT(s);
  const stab = Math.round(clamp(100 - sd(sm) * 2));
  const det = s.map((p, i) => p.c - sm[i]);
  let cross = 0; for (let i = 1; i < det.length; i++) if ((det[i - 1] < 0) !== (det[i] < 0)) cross++;
  const rate = dur > 0 ? cross / 2 / dur : 0, ext = 2 * Math.SQRT2 * sd(det);
  return { dur, acc, stab, durPct: Math.round(clamp(dur / secs * 100)), rate, ext, vib: rate >= 4 && rate <= 8 && ext >= 25 && ext <= 220 };
}
function tipFor(o) {
  const T = {
    acc: 'Afinação: ouça a nota de novo e imagine o som antes de cantar.',
    stab: 'Firmeza: solte o ar de forma constante. Pense no apoio da barriga.',
    dur: 'Fôlego: inspire mais fundo, pela barriga, sem subir os ombros.',
    dyn: 'Volume: comece bem fraco e cresça aos poucos. Use o ar, não a garganta.',
    steady: 'Mantenha o "sss" com a mesma força do início ao fim.',
    short: 'Notas curtas: dê um pulinho com a barriga em cada "ha".'
  };
  const e = Object.entries(o).filter(([, v]) => v != null).sort((a, b) => a[1] - b[1])[0];
  if (!e || e[1] >= 85) return 'Muito bem. Pode avançar.';
  return T[e[0]];
}

ACT.hold = (a, st, done) => {
  const target = S.base + a.note, vw = a.vowels ? a.vowels.map(v => `"${v}"`).join(' ') : `"${a.vowel}"`;
  micIntro(st, a.vib ? 'Vibrato' : a.vowels ? 'Vogais na mesma nota' : 'Nota sustentada', [
    `Ouça a nota ${nm(target)}.`,
    a.vowels ? `Cante ${vw}, trocando quando o app pedir.` : `Cante ${vw} e segure ${a.secs} segundos.`,
    a.vib ? 'Garganta solta. Veja se aparece vibrato.' : 'Mantenha a nota reta e firme.'
  ], () => {
    const V = liveView(st, { meter: true, ml: 'tempo', mr: a.secs + ' s' });
    const R = { ph: 'listen', t0: performance.now(), tr: [], sm: [], st0: 0, lastV: 0 };
    tone(target, 1.2); V.say('Ouça: ' + nm(target)); V.pr(`Segure ${a.secs} segundos`);
    foot({ btns: [['Ouvir de novo', '', () => { R.ph = 'listen'; R.t0 = performance.now(); R.sm = []; tone(target, 1.2); V.say('Ouça: ' + nm(target)); V.meter(0); }]] });
    const end = () => {
      stopLoop();
      const r = analyzeHold(R.sm, target, a.secs);
      if (!r) return result(st, { score: 0, rows: [{ l: 'Nota', v: 'não ouvi', p: 0 }], tip: 'Não ouvi a nota. Cante mais perto do microfone, num lugar silencioso.' }, () => ACT.hold(a, st, done), () => done({ score: 0 }));
      const score = Math.round(r.acc * .4 + r.stab * .3 + r.durPct * .3);
      const rows = [{ l: 'Afinação', v: r.acc + '%', p: r.acc }, { l: 'Firmeza', v: r.stab + '%', p: r.stab }, { l: 'Tempo', v: r.dur.toFixed(1) + ' de ' + a.secs + ' s', p: r.durPct }];
      if (a.vib) rows.push({ l: 'Vibrato', v: r.vib ? `${r.rate.toFixed(1)} por segundo` : 'não apareceu' });
      let tip = tipFor({ acc: r.acc, stab: a.vib ? null : r.stab, dur: r.durPct });
      if (a.vib) tip = r.vib ? 'Vibrato detectado. Ótimo: sinal de voz solta e ar constante.' : 'Nota reta. Tudo bem. O vibrato aparece com ar constante e garganta solta. ' + tip;
      result(st, { score, rows, tip }, () => ACT.hold(a, st, done), () => done({ score, skills: { afin: r.acc, estab: a.vib ? null : r.stab, folego: a.secs >= 6 ? r.durPct : null } }));
    };
    loop(now => {
      const listening = R.ph === 'listen' && now - R.t0 < 1250;
      const f = frame(!listening); pushTrace(R.tr, now, f.m); V.note(f.m, target);
      if (R.ph === 'listen' && !listening) { R.ph = 'wait'; R.t0 = now; V.say('Cante: ' + nm(target)); }
      if (R.ph === 'wait') {
        if (f.m != null && Math.abs(f.m - target) < 1.5) { R.ph = 'sing'; R.st0 = now; R.lastV = now; }
        else if (now - R.t0 > 12000) return end();
      }
      if (R.ph === 'sing') {
        const el = now - R.st0;
        if (f.m != null) {
          R.sm.push({ t: el, m: f.m }); R.lastV = now;
          const d = f.m - target;
          if (a.vowels) { const vi = Math.min(a.vowels.length - 1, Math.floor(el / (a.secs * 1000 / a.vowels.length))); V.pr('Vogal: "' + a.vowels[vi] + '"'); }
          Math.abs(d) < .3 ? V.say('Isso, segure', 'ok') : V.say(d < 0 ? 'Mais agudo ↑' : 'Mais grave ↓', 'off');
        }
        V.meter(el / (a.secs * 10));
        if (el >= a.secs * 1000 || now - R.lastV > 650) return end();
      }
      plotPitch(V.cv, now, R.tr, { center: target, span: 6, target, sing: R.ph === 'sing' });
    });
  });
};

ACT.notes = (a, st, done) => {
  const holdMs = a.fast ? 400 : 1000;
  micIntro(st, a.fast ? 'Escala rápida' : 'Cante as notas', [
    `São ${a.seq.length} notas, uma de cada vez.`,
    `Ouça cada nota e cante "${a.vowel}".`,
    a.fast ? 'Basta acertar a nota por um instante.' : 'Segure até a barra verde encher.'
  ], () => {
    const V = liveView(st, { meter: true, ml: 'segure a nota', mr: a.fast ? '0,4 s' : '1 s' });
    const R = { i: -1, ph: '', t0: 0, hold: 0, errs: [], res: [], tr: [], last: 0 };
    const tg = () => S.base + a.seq[R.i];
    const next = () => {
      R.i++; if (R.i >= a.seq.length) return fin();
      R.hold = 0; R.errs = []; R.ph = 'listen'; R.t0 = performance.now();
      V.pr(`Nota ${R.i + 1} de ${a.seq.length}`); V.say('Ouça: ' + nm(tg())); V.meter(0);
      tone(tg(), a.fast ? .7 : 1.1);
    };
    const finStep = hit => { R.res.push({ m: tg(), hit, sc: hit ? Math.round(clamp(100 - mean(R.errs.map(Math.abs)), 50, 100)) : 0 }); hit ? fx.ok() : 0; next(); };
    const fin = () => {
      stopLoop();
      const sc = Math.round(mean(R.res.map(r => r.sc))), hits = R.res.filter(r => r.hit).length;
      result(st, { score: sc, rows: [{ l: 'Notas certas', v: `${hits} de ${R.res.length}`, p: hits / R.res.length * 100 }, ...R.res.map(r => ({ l: nm(r.m), v: r.hit ? r.sc + '%' : 'não acertou', p: r.sc }))],
        tip: sc >= 85 ? 'Muito bem. Pode avançar.' : hits < R.res.length / 2 ? 'Ouça cada nota com calma. Cante baixinho junto antes de soltar a voz.' : tipFor({ acc: sc }) },
        () => ACT.notes(a, st, done), () => done({ score: sc, skills: a.fast ? { afin: sc, agil: sc } : { afin: sc } }));
    };
    foot({ btns: [['Ouvir de novo', '', () => { R.ph = 'listen'; R.t0 = performance.now(); tone(tg(), 1.1); V.say('Ouça: ' + nm(tg())); }], ['Pular nota', '', () => finStep(false)]] });
    next();
    loop(now => {
      const listening = R.ph === 'listen' && now - R.t0 < (a.fast ? 800 : 1250);
      const f = frame(!listening); const dt = R.last ? now - R.last : 16; R.last = now;
      pushTrace(R.tr, now, f.m); V.note(f.m, tg());
      if (R.ph === 'listen' && !listening) { R.ph = 'sing'; R.t0 = now; V.say('Cante: ' + nm(tg())); }
      if (R.ph === 'sing') {
        if (f.m != null) {
          const d = f.m - tg();
          if (Math.abs(d) < 1.5) R.errs.push(d * 100);
          if (Math.abs(d) < .35) { R.hold += dt; V.say('Na nota ✓', 'ok'); } else V.say(d < 0 ? 'Mais agudo ↑' : 'Mais grave ↓', 'off');
        }
        V.meter(R.hold / holdMs * 100);
        if (R.hold >= holdMs) finStep(true); else if (now - R.t0 > 10000) finStep(false);
      }
      if (R.i < a.seq.length) plotPitch(V.cv, now, R.tr, { center: tg(), span: 7, target: tg(), sing: R.ph === 'sing', next: a.seq[R.i + 1] != null ? nm(S.base + a.seq[R.i + 1]) : '' });
    });
  });
};

ACT.stacc = (a, st, done) => {
  micIntro(st, 'Staccato', ['Ouça a nota.', 'Cante um "ha" curto e solto.', 'Menos de meio segundo.'], () => {
    const V = liveView(st);
    const R = { i: -1, ph: '', t0: 0, run: null, tries: 0, res: [], tr: [] };
    const tg = () => S.base + a.seq[R.i];
    const next = () => {
      R.i++; if (R.i >= a.seq.length) return fin();
      R.ph = 'listen'; R.t0 = performance.now(); R.tries = 0; R.run = null;
      V.pr(`Nota ${R.i + 1} de ${a.seq.length}`); V.say('Ouça: ' + nm(tg())); tone(tg(), .35);
    };
    const fin = () => {
      stopLoop();
      const sc = Math.round(mean(R.res.map(r => r.sc))), hits = R.res.filter(r => r.sc > 0).length;
      result(st, { score: sc, rows: [{ l: 'Notas curtas certas', v: `${hits} de ${R.res.length}`, p: hits / R.res.length * 100 }, ...R.res.map(r => ({ l: nm(r.m), v: r.sc ? r.sc + '%' : r.why, p: r.sc }))],
        tip: sc >= 85 ? 'Muito bem. Pode avançar.' : tipFor({ short: sc }) }, () => ACT.stacc(a, st, done), () => done({ score: sc, skills: { agil: sc, afin: sc } }));
    };
    foot({ btns: [['Ouvir de novo', '', () => { R.ph = 'listen'; R.t0 = performance.now(); tone(tg(), .35); }], ['Pular', '', () => { R.res.push({ m: tg(), sc: 0, why: 'pulada' }); next(); }]] });
    next();
    loop(now => {
      const listening = R.ph === 'listen' && now - R.t0 < 600;
      const f = frame(!listening); pushTrace(R.tr, now, f.m); V.note(f.m, tg());
      if (R.ph === 'listen' && !listening) { R.ph = 'sing'; R.t0 = now; V.say('"Ha": ' + nm(tg())); }
      if (R.ph === 'sing') {
        if (f.m != null) { if (!R.run) R.run = { s: now, ms: [] }; R.run.ms.push(f.m); R.run.e = now; }
        else if (R.run && now - R.run.e > 90) {
          const len = R.run.e - R.run.s, med = R.run.ms.slice().sort((x, y) => x - y)[R.run.ms.length >> 1], d = med - tg(); R.run = null;
          if (len < 40) return;
          R.tries++;
          if (len > 500) V.say('Mais curto', 'off');
          else if (Math.abs(d) < .6) { fx.ok(); R.res.push({ m: tg(), sc: Math.round(clamp(100 - Math.abs(d) * 100, 50, 100)) }); V.say('Isso ✓', 'ok'); return next(); }
          else V.say(d < 0 ? 'Mais agudo ↑' : 'Mais grave ↓', 'off');
          if (R.tries >= 4) { R.res.push({ m: tg(), sc: 0, why: len > 500 ? 'longa' : 'fora' }); return next(); }
        }
        if (now - R.t0 > 9000) { R.res.push({ m: tg(), sc: 0, why: 'não ouvi' }); return next(); }
      }
      if (R.i < a.seq.length) plotPitch(V.cv, now, R.tr, { center: tg(), span: 7, target: tg(), sing: R.ph === 'sing' });
    });
  });
};

ACT.siren = (a, st, done) => {
  const secs = 15;
  micIntro(st, 'Sirene', [`Faça "${a.vowel}" como uma sirene.`, 'Vá do mais grave ao mais agudo que der.', 'Suba e desça. Sem forçar.'], () => {
    const V = liveView(st, { meter: true, ml: 'tempo', mr: secs + ' s' });
    const R = { t0: performance.now(), tr: [], lo: 999, hi: -999, prev: null, center: S.base + 7 };
    foot({ btns: [['Terminar', '', () => end()]] });
    const end = () => {
      stopLoop();
      const got = R.hi >= R.lo;
      if (!got) return result(st, { score: 0, rows: [{ l: 'Extensão', v: 'não ouvi', p: 0 }], tip: 'Não ouvi sua voz. Cante mais perto do microfone.' }, () => ACT.siren(a, st, done), () => done({ score: 0 }));
      const semis = R.hi - R.lo, sc = Math.round(clamp(semis / 24 * 100));
      const prevR = S.range; S.range = prevR ? { lo: Math.min(prevR.lo, R.lo), hi: Math.max(prevR.hi, R.hi) } : { lo: R.lo, hi: R.hi }; save();
      const sug = clamp(R.lo + 3, 36, 72);
      result(st, { score: sc, rows: [{ l: 'Mais grave', v: nm(R.lo) }, { l: 'Mais aguda', v: nm(R.hi) }, { l: 'Extensão', v: semis + ' semitons', p: sc }],
        tip: semis >= 20 ? 'Ótima extensão. Mantenha o agudo leve.' : 'A extensão cresce com o tempo. Faça a sirene todo dia, sem forçar.',
        extra: sug !== S.base ? `<div class="note" style="margin-top:12px">Nota base sugerida: <b>${nm(sug)}</b>. Deixa os exercícios no seu tom.<div style="margin-top:8px"><button class="btn" id="useb">Usar ${nm(sug)}</button></div></div>` : '' },
        () => ACT.siren(a, st, done), () => done({ score: sc, skills: { ext: sc } }));
      const ub = $('#useb'); if (ub) ub.onclick = () => { S.base = sug; save(); ub.textContent = 'Nota base: ' + nm(sug) + ' ✓'; ub.disabled = true; };
    };
    loop(now => {
      const f = frame(); pushTrace(R.tr, now, f.m); V.note(f.m);
      const el = (now - R.t0) / 1000;
      if (f.m != null) {
        if (R.prev != null && Math.abs(f.m - R.prev) < 1) { const r = Math.round(f.m); R.lo = Math.min(R.lo, r); R.hi = Math.max(R.hi, r); }
        R.prev = f.m; R.center += (f.m - R.center) * .04;
      }
      V.pr(Math.ceil(secs - el) + ' segundos');
      V.say(R.hi >= R.lo ? `${nm(R.lo)} a ${nm(R.hi)}` : 'Comece no grave');
      V.meter(el / secs * 100);
      plotPitch(V.cv, now, R.tr, { center: R.center, span: 13 });
      if (el >= secs) end();
    });
  });
};

/* volume: messa di voce e sss */
function plotVol(cv, pts, o) {
  const { g, W, H } = sizeCv(cv);
  const Lx = 10, Rx = W - 10, T = 16, B = H - 24;
  const x = t => Lx + t / o.secs * (Rx - Lx), y = v => B - clamp(v, 0, 1) * (B - T);
  g.strokeStyle = '#dcdcd8'; g.lineWidth = 1; g.beginPath(); g.moveTo(Lx, B); g.lineTo(Rx, B); g.stroke();
  if (o.shape) {
    g.fillStyle = '#d9efe1'; g.beginPath(); g.moveTo(x(0), y(0)); for (let i = 0; i <= 40; i++) { const t = i / 40 * o.secs; g.lineTo(x(t), y(o.shape(t / o.secs) + .08)); } for (let i = 40; i >= 0; i--) { const t = i / 40 * o.secs; g.lineTo(x(t), y(o.shape(t / o.secs) - .08)); } g.fill();
  }
  if (o.goal) { g.strokeStyle = '#1f8a4c'; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(x(o.goal), T); g.lineTo(x(o.goal), B); g.stroke(); g.setLineDash([]); g.fillStyle = '#1f8a4c'; g.font = '13px Poppins,system-ui,sans-serif'; g.fillText('meta ' + o.goal + ' s', Math.min(x(o.goal) + 4, W - 70), T + 4); }
  g.fillStyle = '#6b6b6b'; g.font = '13px Poppins,system-ui,sans-serif'; g.textBaseline = 'alphabetic';
  g.fillText('0 s', Lx, H - 6); const e = o.secs + ' s'; g.fillText(e, Rx - g.measureText(e).width, H - 6);
  g.strokeStyle = '#111'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath();
  pts.forEach((p, i) => i ? g.lineTo(x(p.t), y(p.v)) : g.moveTo(x(p.t), y(p.v))); g.stroke();
}
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };

ACT.messa = (a, st, done) => {
  const target = S.base + a.note, secs = a.secs;
  const shape = p => p < .5 ? .15 + p * 1.5 : .15 + (1 - p) * 1.5;
  micIntro(st, 'Messa di voce', [`Ouça a nota ${nm(target)}.`, 'Comece bem fraco, cresça até forte e volte ao fraco.', `São ${secs} segundos. Siga a faixa verde.`], () => {
    const V = liveView(st, { meter: true, ml: 'tempo', mr: secs + ' s' });
    const R = { ph: 'listen', t0: performance.now(), s: [], st0: 0, lastV: 0, ref: null };
    tone(target, 1.2); V.say('Ouça: ' + nm(target)); V.pr('Fraco → forte → fraco');
    foot({ btns: [['Ouvir de novo', '', () => { R.ph = 'listen'; R.t0 = performance.now(); R.s = []; R.ref = null; tone(target, 1.2); }]] });
    const end = () => {
      stopLoop();
      if (R.s.length < 30) return result(st, { score: 0, rows: [{ l: 'Nota', v: 'não ouvi', p: 0 }], tip: 'Não ouvi a nota. Cante mais perto do microfone.' }, () => ACT.messa(a, st, done), () => done({ score: 0 }));
      const dur = R.s[R.s.length - 1].t / 1000, dbs = R.s.map(p => p.db), shp = R.s.map(p => shape(p.t / 1000 / secs));
      const c = Math.round(clamp(corr(dbs, shp) * 100)), rng = Math.max(...dbs) - Math.min(...dbs), rp = Math.round(clamp(rng / 12 * 100));
      const h = analyzeHold(R.s, target, secs) || { acc: 0, stab: 0 };
      const dyn = Math.round(c * .6 + rp * .4), score = Math.round(dyn * .6 + h.stab * .2 + h.acc * .2);
      result(st, { score, rows: [{ l: 'Forma do volume', v: c + '%', p: c }, { l: 'Diferença forte e fraco', v: Math.round(rng) + ' dB', p: rp }, { l: 'Nota estável', v: h.stab + '%', p: h.stab }, { l: 'Tempo', v: dur.toFixed(1) + ' de ' + secs + ' s', p: dur / secs * 100 }],
        tip: tipFor({ dyn, stab: h.stab, acc: h.acc }) }, () => ACT.messa(a, st, done), () => done({ score, skills: { dinam: dyn, estab: h.stab } }));
    };
    loop(now => {
      const listening = R.ph === 'listen' && now - R.t0 < 1250;
      const f = frame(!listening); V.note(f.m, target);
      if (R.ph === 'listen' && !listening) { R.ph = 'wait'; R.t0 = now; V.say('Comece fraco: ' + nm(target)); }
      if (R.ph === 'wait') { if (f.m != null && Math.abs(f.m - target) < 1.5) { R.ph = 'sing'; R.st0 = now; R.lastV = now; } else if (now - R.t0 > 12000) return end(); }
      if (R.ph === 'sing') {
        const el = now - R.st0, p = el / 1000 / secs;
        if (f.m != null) {
          R.lastV = now; R.s.push({ t: el, m: f.m, db: f.db });
          if (R.ref == null && el > 500) R.ref = mean(R.s.map(q => q.db));
          if (R.ref == null) V.say('Comece fraco', 'ok');
          else { const v = .15 + (f.db - R.ref) / 20, w = shape(p), dir = p < .5 ? 'cresça' : 'diminua';
            v < w - .12 ? V.say('Mais forte ↑', 'off') : v > w + .12 ? V.say('Mais fraco ↓', 'off') : V.say('Isso, ' + dir, 'ok'); }
        }
        V.meter(p * 100);
        if (el >= secs * 1000 || now - R.lastV > 800) return end();
      }
      const ref = R.ref ?? -45;
      plotVol(V.cv, R.s.map(q => ({ t: q.t / 1000, v: .15 + (q.db - ref) / 20 })), { secs, shape });
    });
  });
};

ACT.sss = (a, st, done) => {
  micIntro(st, 'Fôlego no "sss"', ['Primeiro, 1 segundo de silêncio.', 'Inspire fundo pela barriga.', `Solte um "sss" fraco e constante. Meta: ${a.target} segundos.`], () => {
    const V = liveView(st, { meter: true, ml: 'tempo', mr: 'meta ' + a.target + ' s' });
    const R = { ph: 'calib', t0: performance.now(), noise: [], thr: .006, s: [], st0: 0, lastV: 0, max: Math.max(a.target + 5, 20) };
    V.say('Silêncio...'); V.pr('Medindo o ambiente'); V.nb('—', 'segundos');
    foot({ btns: [['Recomeçar', '', () => ACT.sss(a, st, done)]] });
    const end = () => {
      stopLoop();
      if (R.s.length < 20) return result(st, { score: 0, rows: [{ l: 'Tempo', v: 'não ouvi', p: 0 }], tip: 'Não ouvi o "sss". Fique mais perto do microfone.' }, () => ACT.sss(a, st, done), () => done({ score: 0 }));
      const dur = R.s[R.s.length - 1].t, mid = R.s.filter(p => p.t > .3 && p.t < dur - .3).map(p => p.db);
      const steady = Math.round(clamp(100 - sd(mid.length > 5 ? mid : R.s.map(p => p.db)) * 6)), dp = Math.round(clamp(dur / a.target * 100));
      const score = Math.round(dp * .6 + steady * .4);
      result(st, { score, rows: [{ l: 'Tempo', v: dur.toFixed(1) + ' de ' + a.target + ' s', p: dp }, { l: 'Constância', v: steady + '%', p: steady }],
        tip: tipFor({ dur: dp, steady }) }, () => ACT.sss(a, st, done), () => done({ score, skills: { folego: Math.round(clamp(dur / 20 * 100) * .7 + steady * .3) } }));
    };
    loop(now => {
      const f = frame(false), el = (now - R.t0) / 1000;
      if (R.ph === 'calib') { R.noise.push(f.rms); if (el > 1) { R.thr = Math.max(mean(R.noise) * 3, .006); R.ph = 'in'; R.t0 = now; speak('Inspire'); } }
      else if (R.ph === 'in') { V.say('Inspire... ' + Math.max(1, Math.ceil(3 - el))); V.pr('Pela barriga'); if (el >= 3) { R.ph = 'wait'; R.t0 = now; V.say('Agora: sssss', 'ok'); } }
      else if (R.ph === 'wait') { if (f.rms > R.thr) { R.ph = 'blow'; R.st0 = now; R.lastV = now; } else if (el > 6) return end(); }
      else if (R.ph === 'blow') {
        const t = (now - R.st0) / 1000;
        if (f.rms > R.thr) { R.lastV = now; R.s.push({ t, db: f.db }); }
        V.nb(t.toFixed(1) + ' s', 'tempo'); V.meter(t / a.target * 100);
        V.say(t >= a.target ? 'Meta batida ✓' : 'sssss...', 'ok');
        if (now - R.lastV > 600 || t > R.max) return end();
      }
      const ref = R.s.length ? R.s[0].db : -40;
      plotVol(V.cv, R.s.map(p => ({ t: p.t, v: .5 + (p.db - ref) / 30 })), { secs: R.max, goal: a.target });
    });
  });
};

/* afinador livre */
function tuner() {
  document.body.classList.add('inlesson');
  app.innerHTML = `<div class="lesson"><div class="lhead"><button class="x" id="x" aria-label="sair">×</button><span class="tag">Afinador livre</span></div><section class="stage" id="stage"></section><footer class="foot" id="foot"></footer></div>`;
  $('#x').onclick = () => { stopLoop(); route(); };
  const st = $('#stage');
  micIntro(st, 'Afinador livre', ['Cante qualquer nota.', 'Veja o nome da nota.', 'Fica verde quando está afinado.'], () => {
    const V = liveView(st); const R = { tr: [], center: S.base + 5 };
    foot({ btns: [['Fechar', '', () => { stopLoop(); route(); }]] });
    V.pr('Cante à vontade');
    loop(now => {
      const f = frame(); pushTrace(R.tr, now, f.m); V.note(f.m);
      if (f.m != null) { const c = Math.abs(f.m - Math.round(f.m)) * 100; V.say(c < 15 ? 'Afinado ✓' : f.m > Math.round(f.m) ? 'Um pouco agudo' : 'Um pouco grave', c < 15 ? 'ok' : ''); R.center += (Math.round(f.m) - R.center) * .05; }
      plotPitch(V.cv, now, R.tr, { center: R.center, span: 7, free: true });
    });
  });
}

/* início */
if (!NATIVE && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
route();
}
