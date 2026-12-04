/* ================= Órbita: motor ================= */
var SPEC = ["#ff5a36", "#f08c00", "#d4a800", "#2fb380", "#3b82f6", "#8b5cf6"];
var SPECCLS = ["M", "K", "G", "F", "A", "B"];
var CODE = ["Antares", "Arcturus", "Capella", "Procyon", "Sirius", "Rigel"];
var SHORT = ["Preparação", "Cloud AWS", "Arquitetura", "Infra e K8s", "Distribuídos e IA", "Fechamento"];
PHASES.forEach(function (p, i) { p.color = SPEC[i]; p.short = SHORT[i]; p.code = CODE[i]; p.cls = SPECCLS[i]; });

var RANKS = [[0, "Cadete"], [200, "Piloto"], [600, "Navegador"], [1400, "Comandante"], [2800, "Almirante"], [5000, "Astrônomo-chefe"]];
var INTERVALS = [1, 2, 4, 8, 16, 32];
var SEEDS = [
  ["seed1", "Security Group x NACL: quais as diferenças?", "Security Group: nível da instância, stateful, só regras de permissão. NACL: nível da sub-rede, stateless, permite e nega, regras avaliadas em ordem."],
  ["seed2", "O que são RTO e RPO?", "RTO é o tempo máximo aceitável de indisponibilidade. RPO é a quantidade máxima de dados que se aceita perder, medida em tempo desde o último backup."],
  ["seed3", "SQS Standard x FIFO", "Standard: throughput quase ilimitado, entrega ao menos uma vez, ordem não garantida. FIFO: ordem preservada e deduplicação, com throughput limitado."],
  ["seed4", "RDS Multi-AZ x réplica de leitura", "Multi-AZ dá alta disponibilidade, com standby síncrono e failover automático. Réplica de leitura escala leituras com replicação assíncrona e pode ser promovida."],
  ["seed5", "Para que serve o S3 Block Public Access?", "Bloqueia o acesso público no nível do bucket ou da conta, mesmo que uma policy ou ACL tentasse liberar."],
  ["seed6", "Quando escolher Lambda e quando ECS Fargate?", "Lambda: trabalhos curtos disparados por evento (limite de 15 min), escala a zero. Fargate: contêineres de longa duração, com mais controle do runtime."],
  ["seed7", "O que é o padrão Saga?", "Sequência de transações locais, cada uma com uma ação compensatória, no lugar de uma transação distribuída. Pode ser coreografada (eventos) ou orquestrada."],
  ["seed8", "O que é o padrão Transactional Outbox?", "Grava o evento numa tabela outbox na mesma transação do dado. Um processo à parte publica no broker. Evita a escrita dupla (banco e fila) sem atomicidade."],
  ["seed9", "O que é idempotência em uma API?", "Repetir a mesma operação produz o mesmo efeito de executá-la uma vez. Costuma usar uma chave de idempotência enviada pelo cliente."],
  ["seed10", "O que um ADR registra?", "Uma decisão de arquitetura: o contexto, a decisão tomada e as consequências, incluindo alternativas descartadas."]
];
var ui = { phase: null, openWeek: null, noteOpen: {}, claudeOpen: {}, ai: {}, fb: {}, focusTask: null, flip: false, intro: false, lib: { lang: "all", cost: "all", q: "" }, armedReset: false, clang: "all", out: {}, sim: null, en: null, restore: null, agStart: {}, swap: {} };
var IN_CLAUDE = !!(window.claude && window.claude.use);

/* ---------- utilidades ---------- */
function $(id) { return document.getElementById(id); }
function h(tag, attrs, kids) {
  var n = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function (k) {
    var v = attrs[k];
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  });
  (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return n;
}
function sv(tag, attrs, kids) {
  var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
  (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
  return n;
}
function pad(n) { return n < 10 ? "0" + n : "" + n; }
function ymd(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return ymd(d); }
function fmtMin(m) { return m < 60 ? Math.round(m) + " min" : (m / 60).toFixed(1).replace(".", ",") + " h"; }
function uid() { return "c" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); }
function safeUrl(u) { u = (u || "").trim(); return /^https:\/\//i.test(u) ? u : ""; }
function go(t) { if (location.hash === "#" + t) render(); else location.hash = t; }

/* ---------- estado ---------- */
var KEY = "trilha-kevin-v2";
function blank() { return { done: {}, custom: [], hide: false, vid: true, courses: {}, pins: {}, notes: {}, log: {}, cards: [], at: {}, tm: {}, exams: {}, sims: [], start: "", profile: { name: "", ctx: "" }, mods: { custom: [] }, perWeek: 5, rev: 0, t: 0 }; }
function norm(p) { var b = blank(); if (!p) return b; Object.keys(b).forEach(function (k) { if (p[k] != null) b[k] = p[k]; }); return b; }
var state = blank(), dbDoc = null, saveTimer = null;
try { var raw = localStorage.getItem(KEY); if (raw) state = norm(JSON.parse(raw)); } catch (e) {}
function snapshot() { return { done: state.done, custom: state.custom, hide: state.hide, vid: state.vid, courses: state.courses, pins: state.pins, notes: state.notes, log: state.log, cards: state.cards, at: state.at, tm: state.tm, exams: state.exams, sims: state.sims, start: state.start, profile: state.profile, mods: state.mods, perWeek: state.perWeek, rev: state.rev, t: state.t }; }
function persist() {
  state.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(snapshot())); } catch (e) {}
  if (dbDoc) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { try { dbDoc.set(snapshot()).catch(function () {}); } catch (e) {} }, 800);
  }
}
function logDay(k) { return state.log[k] || (state.log[k] = { m: 0, t: 0, s: 0 }); }

/* ---------- dados derivados ---------- */
function allWeeks() { if (BLOCKS && BLOCKS.length) return BLOCKS; var w = []; PHASES.forEach(function (p) { p.weeks.forEach(function (k) { w.push({ p: p, w: k }); }); }); return w; }
var TASKS = {};
allWeeks().forEach(function (x) { x.w.items.forEach(function (it) { TASKS[it.id] = { x: x, it: it }; }); });
var MODC = ["#e8492a", "#0ea5e9", "#a855f7", "#14b8a6", "#f59e0b", "#ec4899", "#22c55e", "#6366f1"];
var MODOBJ = {};
function mweek(mid, n, w) {
  var wid = mid + "w" + n, mk = function (k, label, min, text, links) { return { id: wid + "d" + k, label: label, min: min, text: text, links: links || [] }; };
  return { id: wid, n: n, title: w[0], goal: w[1], items: [mk(1, "Estudo", 120, w[2], w[5]), mk(2, "Prática", 150, w[3], w[6]), mk(3, "Entrega", 45, w[4], w[7])] };
}
function modDefs() { return CATALOG.concat((state.mods && state.mods.custom) || []); }
function modDef(id) { var r = null; modDefs().forEach(function (d) { if (d.id === id) r = d; }); return r; }
function modObj(id) {
  if (MODOBJ[id]) return MODOBJ[id];
  var d = modDef(id); if (!d) return null;
  var i = modDefs().indexOf(d), mid = "m-" + d.id;
  (d.links || []).forEach(function (l) { L[l[0]] = { k: l[0], t: l[1], u: l[2], lang: "en", cost: "free", cat: "Módulo" }; });
  var m = { id: mid, key: d.id, mod: true, custom: !!d.custom, color: d.color || MODC[i % MODC.length], title: d.title, short: d.short || d.title, sub: d.sub || "", code: "", weeks: [] };
  m.weeks = d.weeks.map(function (w, k) { return mweek(mid, k + 1, w); });
  m.weeks.forEach(function (w) { w.items.forEach(function (it) { TASKS[it.id] = { x: { p: m, w: w }, it: it }; }); });
  return (MODOBJ[id] = m);
}
function activeMods() { return modDefs().map(function (d) { return modObj(d.id); }).filter(Boolean); }

/* ---------- plano de 365 dias ---------- */
var YEAR = 365, BLOCKS = [], PLAN = [];
function buildPlan() {
  var base = [], mods = [], seq = [], mi = 0;
  PHASES.forEach(function (p) { p.weeks.forEach(function (w) { base.push({ p: p, w: w }); }); });
  CATALOG.forEach(function (d) { var m = modObj(d.id); m.weeks.forEach(function (w) { mods.push({ p: m, w: w }); }); });
  var closing = base.filter(function (b) { return b.p.id === "p5"; }), core = base.filter(function (b) { return b.p.id !== "p5"; });
  core.forEach(function (b, i) {
    seq.push(b);
    var nx = core[i + 1];
    if (nx && /prova/i.test(nx.w.title)) return;
    while (mi < mods.length && (mi + 1) / mods.length <= (i + 1) / core.length) seq.push(mods[mi++]);
  });
  while (mi < mods.length) seq.push(mods[mi++]);
  seq = seq.concat(closing);
  (state.mods.custom || []).forEach(function (d) { var m = modObj(d.id); if (m) m.weeks.forEach(function (w) { seq.push({ p: m, w: w }); }); });
  BLOCKS = seq; PLAN = [];
  var n = 0;
  seq.forEach(function (b) {
    b.days = [];
    var en = null;
    b.w.items.forEach(function (it) {
      if (it.en) { en = it; return; }
      if (it.base == null) it.base = it.label;
      var suf = /·\s*(.+)$/.exec(it.base), lab = /^Dia /.test(it.base) ? (suf ? suf[1] : "") : it.base.toLowerCase();
      n++; it.day = n; it.label = "Dia " + n + (lab ? " · " + lab : "");
      var d = { n: n, items: [it], b: b }; b.days.push(d); PLAN.push(d);
    });
    if (en && b.days.length) b.days[Math.min(1, b.days.length - 1)].items.push(en);
    b.from = b.days.length ? b.days[0].n : n; b.to = n;
  });
}
function dayDone(d) { return d.items.every(function (it) { return state.done[it.id]; }); }
function todayDay() { var r = null; PLAN.some(function (d) { if (!dayDone(d)) { r = d; return true; } return false; }); return r; }
function daysDone() { var c = 0; PLAN.forEach(function (d) { if (d.n <= YEAR && dayDone(d)) c++; }); return c; }
function blockOf(src) { var r = null; BLOCKS.some(function (b) { if (b.p === src) { r = b; return true; } return false; }); return r; }
function basePhaseNow() { var t = todayDay(); if (!t) return PHASES[PHASES.length - 1]; var i = BLOCKS.indexOf(t.b); for (; i >= 0; i--) if (!BLOCKS[i].p.mod) return BLOCKS[i].p; return PHASES[0]; }
function endDate() {
  var t = todayDay(); if (!t || t.n > YEAR) return null;
  var left = YEAR - t.n + 1, d = new Date(); d.setDate(d.getDate() + Math.ceil(left * 7 / (state.perWeek || 5)) - 1);
  return d.toLocaleDateString("pt-BR");
}
function srcName(p) { return p.mod ? (p.custom ? "Módulo extra: " : "Módulo: ") + p.title : p.title.replace(/^Fase \d+: /, ""); }
function countIds(ids) { var c = 0; ids.forEach(function (i) { if (state.done[i]) c++; }); return c; }
function weekIds(w) { return w.items.map(function (i) { return i.id; }); }
function phaseIds(p) { var a = []; p.weeks.forEach(function (w) { a = a.concat(weekIds(w)); }); return p.mod ? a : a.concat(gateIds(p)); }
var EN_MONTHS = 16;
function enIds() { var a = []; for (var i = 1; i <= EN_MONTHS; i++) a.push("enm" + i); return a; }
function everyId() { var a = []; PHASES.concat(activeMods()).forEach(function (p) { a = a.concat(phaseIds(p)); }); return a.concat(enIds()); }
function phasePct(p) { var ids = phaseIds(p); return ids.length ? countIds(ids) / ids.length : 0; }
function currentWeek() { var r = null; allWeeks().some(function (x) { if (countIds(weekIds(x.w)) < x.w.items.length) { r = x; return true; } return false; }); return r; }
function nextTasks(n) {
  var out = [];
  allWeeks().some(function (x) { x.w.items.some(function (it) { if (!state.done[it.id]) out.push({ x: x, it: it }); return out.length >= n; }); return out.length >= n; });
  return out;
}
function totalMin() { var s = 0; Object.keys(state.log).forEach(function (k) { s += state.log[k].m || 0; }); return s; }
function xp() { var s = 0; (state.sims || []).forEach(function (x) { s += (x.ok || 0) * 2; }); return Object.keys(state.done).length * 20 + totalMin() + state.rev * 3 + s; }
function rankOf(x) { var r = 0; RANKS.forEach(function (k, i) { if (x >= k[0]) r = i; }); return r; }
function afterGain(prev) { var a = rankOf(prev), b = rankOf(xp()); if (b > a) setTimeout(function () { toast("Nova patente: " + RANKS[b][1]); }, 900); }
function streak() {
  var d = new Date(), n = 0;
  function act(dd) { var l = state.log[ymd(dd)]; return l && ((l.m || 0) > 0 || (l.t || 0) > 0); }
  if (!act(d)) d.setDate(d.getDate() - 1);
  while (act(d)) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function dueCards() { var t = ymd(); return state.cards.filter(function (c) { return c.due <= t; }); }
function taskName(id) { var t = TASKS[id]; return t ? t.x.p.short + ", sem. " + t.x.w.n + ", " + t.it.label : ""; }

var toastT;
function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2300); }

function toggle(id, on) {
  var prev = xp();
  if (on) { state.done[id] = 1; state.at[id] = ymd(); logDay(ymd()).t++; toast("+20 XP"); }
  else { delete state.done[id]; var k = state.at[id]; if (k && state.log[k] && state.log[k].t > 0) state.log[k].t--; delete state.at[id]; }
  persist(); refreshAll();
  if (on) { var els = document.querySelectorAll('[data-cb="' + id + '"]'); for (var i = 0; i < els.length; i++) els[i].classList.add("pop"); afterGain(prev); }
}

/* ---------- vínculos ---------- */
function linkEl(key) {
  var l = L[key]; if (!l) return null;
  return h("a", { class: "lk", href: l.u, target: "_blank", rel: "noopener noreferrer" }, [
    l.t, h("span", { class: "b " + l.lang, text: l.lang === "pt" ? "PT" : "EN" }), h("span", { class: "b " + l.cost, text: l.cost === "free" ? "Grátis" : "Pago" })
  ]);
}
function linksRow(keys) { var lk = h("div", { class: "links" }); keys.forEach(function (k) { var e = linkEl(k); if (e) lk.appendChild(e); }); return lk; }

/* ---------- Fazer com o Claude ---------- */
var DOIT = /linkedin|reposit[óo]rio|\badr\b|\bpost\b|artigo|estudo de caso|gloss[áa]rio|rascunho|diagrama|docker compose|dockerfile|terraform|manifest|chart|readme|tese do artigo|escreva|t[íi]tulo/i;
var NODO = /\bprova\b|simulado|agende|pergunte ao rh|confirme/i;
function kindOf(it) { if (NODO.test(it.text)) return "guiar"; return DOIT.test(it.text) ? "fazer" : "guiar"; }
var MODES = {
  resumo: ["Resumo para ouvir", "Explique o tema desta tarefa em até 150 palavras, em linguagem falada e simples, como se estivesse me contando em um vídeo curto. Sem listas, sem markdown."],
  explicar: ["Explicar", "Explique em português, para quem já programa, o que é isto e por que importa no dia a dia de um dev experiente. Seja direto: o conceito em poucas frases, um exemplo prático no meu projeto-âncora e 3 erros comuns."],
  guiar: ["Guiar passo a passo", "Me guie para fazer esta tarefa hoje: pré-requisitos, passos numerados com os comandos, como conferir que deu certo e, se envolver nuvem, como evitar custo surpresa."],
  fazer: ["Fazer para mim", "Faça o que puder desta tarefa por mim e entregue o resultado pronto para copiar (texto, código, configuração). Diga com clareza o que ainda preciso fazer na minha conta ou na minha máquina."],
  cartas: ["Gerar cartas de revisão", "Crie 5 flashcards sobre o tema desta tarefa, focados no que mais cai em prova e entrevista. Use exatamente este formato, um par por bloco, sem numeração e sem markdown:\nP: pergunta curta\nR: resposta em até 3 frases\n\nNão escreva nada antes nem depois dos blocos."],
  quiz: ["Testar meu conhecimento","Faça 5 perguntas de múltipla escolha sobre o tema desta tarefa, no nível de uma entrevista técnica para vaga sênior. Coloque o gabarito com uma explicação curta no final, depois de uma linha separadora."]
};
var RULES = "Responda em português do Brasil, sem enrolação. Não invente links, preços, versões nem comandos de que não tenha certeza; se tiver dúvida, diga.";
function ctxFor(id) {
  var t = TASKS[id], x = t.x, it = t.it;
  var s = "Contexto: " + profileCtx() + "\nFase: " + x.p.title + ".\nSemana " + x.w.n + ": " + x.w.title + " (meta: " + x.w.goal + ").\nTarefa (" + it.label + ", " + it.min + " min): " + it.text;
  if (it.links && it.links.length) s += "\nMateriais sugeridos: " + it.links.map(function (k) { return L[k] ? L[k].t + " (" + L[k].u + ")" : ""; }).filter(Boolean).join("; ");
  if (state.notes[id]) s += "\nMinhas anotações até agora: " + state.notes[id];
  return s;
}
function promptFor(id, mode) { return ctxFor(id) + "\n\nPedido: " + MODES[mode][1] + "\n" + RULES; }
function chatPrompt(id, mode) { return promptFor(id, mode) + "\n\nSe isto exigir ferramentas (criar repositório no GitHub, gerar arquivos ou documentos), faça por mim e me diga o que ficou pronto. Se faltar informação sobre mim, pergunte antes de começar."; }
function copyText(text, onFail) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast("Copiado. Cole no chat com o Claude."); }, onFail);
  else onFail();
}
function askClaude(id, mode) {
  if (ui.ai[id] && ui.ai[id].busy) return;
  var cur = ui.ai[id] = { mode: mode, text: "", busy: true };
  refreshAll();
  function out(t) { cur.text = t; var e = $("ai-out-" + id); if (e) e.textContent = t; }
  function fail(e) {
    cur.busy = false;
    var c = e && e.code;
    out(errMsg(e) + " Ou use Copiar pedido.");
  }
  getSampler().then(function (sample) {
    if (!sample) { cur.busy = false; out(NO_AI); return; }
    out("Pensando...");
    return sample(promptFor(id, mode), { cache: false, onText: function (r) { out(r.text || "Pensando..."); } }).then(function (r) { cur.busy = false; out(r.text); if (mode === "cartas") refreshAll(); });
  }).catch(fail);
}
function parseCards(text) {
  var out = [], q = null;
  String(text || "").split(/\r?\n/).forEach(function (ln) {
    var m = ln.match(/^\s*\**\s*([PR])\s*[:.)-]\s*(.+)$/i);
    if (!m) { if (q && out.length && out[out.length - 1].q === q && ln.trim()) out[out.length - 1].a += " " + ln.trim(); return; }
    if (m[1].toUpperCase() === "P") q = m[2].trim();
    else if (q) { out.push({ q: q.slice(0, 300), a: m[2].trim() }); }
  });
  return out.map(function (p) { p.a = p.a.slice(0, 800); return p; });
}
function claudePanel(it) {
  var id = it.id, kind = kindOf(it), cur = ui.ai[id], box = h("div", { class: "cl-panel" });
  box.appendChild(h("p", { class: "cl-kind", text: kind === "fazer" ? "O Claude pode fazer o rascunho ou o código desta tarefa. O que depende da sua conta ou do seu computador, ele guia." : "Esta etapa acontece na sua conta, na sua máquina ou na sua cabeça. O Claude explica, guia e confere o que você fez." }));
  var row = h("div", { class: "row" });
  ["resumo", "explicar", "guiar", "fazer", "quiz", "cartas"].forEach(function (m) {
    if (m === "fazer" && kind !== "fazer") return;
    row.appendChild(h("button", { class: "btn sm" + (cur && cur.mode === m ? " solid" : ""), type: "button", text: MODES[m][0], onclick: function () { askClaude(id, m); } }));
  });
  box.appendChild(row);
  if (cur) {
    box.appendChild(h("div", { class: "cl-out", id: "ai-out-" + id, text: cur.text }));
    box.appendChild(h("div", { class: "row" }, [
      h("button", { class: "btn sm", type: "button", text: "Ouvir", onclick: function () { if (cur.text) speakText(cur.text); } }),
      h("button", { class: "btn sm", type: "button", text: "Parar áudio", onclick: stopSpeak }),
      h("button", { class: "btn sm", type: "button", text: "Copiar resposta", onclick: function () { copyText(cur.text, function () { toast("Não consegui copiar. Selecione o texto."); }); } }),
      h("button", { class: "btn sm", type: "button", text: "Salvar na nota", onclick: function () {
        if (!cur.text) return;
        state.notes[id] = (state.notes[id] ? state.notes[id] + "\n\n" : "") + "Claude (" + MODES[cur.mode][0] + "):\n" + cur.text;
        ui.noteOpen[id] = true; persist(); toast("Salvo na nota"); refreshAll(); } }),
      cur.mode === "cartas" && !cur.busy ? h("button", { class: "btn sm solid", type: "button", text: "Adicionar às minhas cartas", onclick: function () {
        var pairs = parseCards(cur.text);
        if (!pairs.length) { toast("Não achei cartas no formato P:/R:"); return; }
        pairs.forEach(function (p) { state.cards.push({ id: uid(), q: p.q, a: p.a, box: 0, due: ymd(), src: id }); });
        persist(); toast(pairs.length + " cartas na Revisão"); refreshAll();
      } }) : null
    ]));
  }
  var mode = cur ? cur.mode : kind === "fazer" ? "fazer" : "guiar";
  box.appendChild(h("div", { class: "row" }, [h("button", { class: "btn sm", type: "button", text: "Copiar pedido para o chat", onclick: function () {
    var txt = chatPrompt(id, mode);
    copyText(txt, function () { ui.fb[id] = txt; refreshAll(); var f = $("fb-" + id); if (f) { f.focus(); f.select(); } });
  } })]));
  box.lastChild.appendChild(h("a", { class: "btn sm", href: "https://claude.ai/new?q=" + encodeURIComponent(chatPrompt(id, mode).slice(0, 6000)), target: "_blank", rel: "noopener noreferrer", text: "Abrir no claude.ai", onclick: function () { copyText(chatPrompt(id, mode), function () {}); } }));
  box.appendChild(h("p", { class: "cl-hint", text: "Para o que exige ferramentas, como criar o repositório, gerar arquivos ou ajustar o LinkedIn, cole o pedido no chat com o Claude. Lá ele faz por você." }));
  if (ui.fb[id]) { var ta = h("textarea", { class: "nota", id: "fb-" + id, readonly: "readonly", "aria-label": "Pedido para copiar" }); ta.value = ui.fb[id]; box.appendChild(ta); }
  return box;
}

/* ---------- vídeo primeiro ---------- */
var VIDEO_KEYS = { fcyt: 1, linuxtips: 1, bbg: 1, awsyt: 1, nana: 1, fireship: 1, fccyt: 1, reactor: 1 };
var COURSE_KEYS = { aluraaws: 1, udemyaws: 1, alurarq: 1, aluraddd: 1, alurams: 1, fullcycle: 1, alurator: 1, alurak8s: 1, alurakafka: 1, linuxtipssite: 1, devopspro: 1, mslearn: 1, sb: 1, confluent: 1, dlai: 1, killercoda: 1 };
var YSUF = ["", "AWS", "arquitetura de software", "DevOps", "sistemas distribuídos", ""];
function ytLink(q, label, lang) {
  var v = typeof VIDEOS !== "undefined" && VIDEOS[q], id = v && v[lang === "pt" ? 0 : 1];
  var href = id ? "https://www.youtube.com/watch?v=" + id : "https://www.youtube.com/results?search_query=" + encodeURIComponent(q + (lang === "pt" ? " aula" : " tutorial"));
  return h("a", { class: "lk vid", href: href, target: "_blank", rel: "noopener noreferrer" }, [label, h("span", { class: "b " + lang, text: lang === "pt" ? "PT" : "EN" }), h("span", { class: "b free", text: "Grátis" })]);
}
function ytOk(u) { u = safeUrl(u); return u && /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?|playlist\?|live\/|shorts\/)|youtu\.be\/)/.test(u) ? u : ""; }
function vidSlot(w, lang, q) {
  var key = w.id + "|" + lang, pin = state.pins[key], wrap = h("span", { class: "vslot" });
  if (pin) {
    wrap.appendChild(h("a", { class: "lk vid pinned", href: pin.url, target: "_blank", rel: "noopener noreferrer", title: pin.title || "" }, [lang === "pt" ? "Vídeo da semana" : "Video of the week", h("span", { class: "b " + lang, text: lang === "pt" ? "PT" : "EN" })]));
    wrap.appendChild(h("button", { class: "pin-btn", type: "button", "data-pin": key, text: "trocar", "aria-label": "Trocar o vídeo fixado da semana" }));
  } else {
    wrap.appendChild(ytLink(q, lang === "pt" ? "Aula em vídeo" : "Watch in English", lang));
    wrap.appendChild(h("button", { class: "pin-btn", type: "button", "data-pin": key, text: "fixar", "aria-label": "Fixar um vídeo específico para a semana" }));
  }
  return wrap;
}
function pinForm(btn) {
  var key = btn.getAttribute("data-pin"), slot = btn.parentNode;
  if (slot.nextSibling && slot.nextSibling.className === "pin-form") { slot.parentNode.removeChild(slot.nextSibling); return; }
  var f = h("form", { class: "pin-form" }), cur = state.pins[key];
  var inp = h("input", { type: "url", placeholder: "Cole o link do vídeo ou playlist do YouTube", "aria-label": "Link do vídeo" }); if (cur) inp.value = cur.url;
  f.appendChild(inp); f.appendChild(h("button", { class: "btn", type: "submit", text: "Salvar" }));
  if (cur) f.appendChild(h("button", { class: "btn", type: "button", text: "Remover", onclick: function () { delete state.pins[key]; persist(); render(); } }));
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var u = ytOk(inp.value.trim());
    if (!u) { toast("Use um link do YouTube (vídeo ou playlist)."); return; }
    state.pins[key] = { url: u }; persist(); toast("Vídeo fixado para a semana inteira."); render();
  });
  slot.parentNode.insertBefore(f, slot.nextSibling); inp.focus();
}
document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".pin-btn"); if (b) { e.preventDefault(); pinForm(b); } });
function mediaLinks(it) {
  var box = h("div", { class: "media" }), watch = [], read = [], yt = [], t = TASKS[it.id];
  (it.links || []).forEach(function (k) { if (!L[k]) return; (VIDEO_KEYS[k] || COURSE_KEYS[k] ? watch : read).push(k); });
  var row = h("div", { class: "links" });
  if (t && !it.en && !/revis|prova|post|publica|decis/i.test(it.label)) {
    var q = (t.x.w.title + " " + (YSUF[PHASES.indexOf(t.x.p)] || "")).trim();
    yt.push(vidSlot(t.x.w, "pt", q), vidSlot(t.x.w, "en", q));
  }
  yt.forEach(function (e) { row.appendChild(e.cloneNode(true)); });
  if (state.vid) watch.forEach(function (k) { var e = linkEl(k); if (e) row.appendChild(e); });
  if (state.vid) {
    if (row.childNodes.length) box.appendChild(row);
    if (read.length) {
      var d = h("details", { class: "apoio", id: "ap-" + it.id });
      d.appendChild(h("summary", { text: "Leitura de apoio (" + read.length + ")" }));
      d.appendChild(linksRow(read)); box.appendChild(d);
    }
  } else {
    var all = h("div", { class: "links" });
    read.concat(watch).forEach(function (k) { var e = linkEl(k); if (e) all.appendChild(e); });
    yt.forEach(function (e) { all.appendChild(e); });
    if (all.childNodes.length) box.appendChild(all);
  }
  return box;
}
var ttsBusy = false;
function speakText(text, lang) {
  getCap("tts").then(function (t) {
    if (t) { t.stop(); return t.speak(String(text).slice(0, 2000), { language: lang || "pt-BR" }).catch(function () {}); }
    if (!window.speechSynthesis || IN_CLAUDE) { toast("Áudio não disponível aqui."); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).slice(0, 4000)); u.lang = lang === "en" ? "en-US" : "pt-BR"; speechSynthesis.speak(u);
  });
}
function stopSpeak() { getCap("tts").then(function (t) { if (t) t.stop(); else if (window.speechSynthesis) speechSynthesis.cancel(); }); }

function taskRow(it, o) {
  o = o || {};
  var li = h("li", { class: "it" + (state.done[it.id] ? " done" : "") });
  var cb = h("input", { type: "checkbox", id: "cb-" + it.id, "data-cb": it.id, "aria-label": "Concluir: " + it.text.slice(0, 60) });
  cb.checked = !!state.done[it.id];
  cb.addEventListener("change", function () { toggle(it.id, cb.checked); });
  var top = h("div", { class: "top" }, [h("span", { class: "day", text: it.label }), h("span", { text: it.min + " min" })]);
  if (it.ms) top.appendChild(h("span", { class: "ms", text: "Marco" }));
  if (kindOf(it) === "fazer") top.appendChild(h("span", { class: "kc", text: "Claude pode fazer" }));
  if (state.notes[it.id]) top.appendChild(h("span", { class: "nt", title: "Tem nota" }));
  if (state.tm[it.id]) top.appendChild(h("span", { text: fmtMin(state.tm[it.id]) + " de foco" }));
  var body = h("div", { class: "body" }, [top]);
  if (o.crumb) body.appendChild(h("div", { class: "small muted", text: o.crumb }));
  body.appendChild(h("label", { for: "cb-" + it.id }, [h("span", { class: "txt", text: it.text })]));
  body.appendChild(mediaLinks(it));
  var acts = h("div", { class: "acts" }, [
    h("button", { type: "button", class: "claude-btn", "aria-expanded": ui.claudeOpen[it.id] ? "true" : "false", text: "Fazer com o Claude", onclick: function () { ui.claudeOpen[it.id] = !ui.claudeOpen[it.id]; refreshAll(); } }),
    h("button", { type: "button", text: state.notes[it.id] || ui.noteOpen[it.id] ? "Nota" : "Adicionar nota", onclick: function () { ui.noteOpen[it.id] = !ui.noteOpen[it.id]; refreshAll(); var ta = $("nt-" + it.id); if (ta) ta.focus(); } }),
    h("button", { type: "button", text: "Focar nesta tarefa", onclick: function () { ui.focusTask = it.id; saveTimer2(); go("foco"); } })
  ]);
  body.appendChild(acts);
  if (ui.claudeOpen[it.id]) body.appendChild(claudePanel(it));
  if (ui.noteOpen[it.id]) {
    var ta = h("textarea", { class: "nota", id: "nt-" + it.id, placeholder: "O que você aprendeu, o que travou, comandos úteis...", maxlength: "2000" });
    ta.value = state.notes[it.id] || "";
    ta.addEventListener("input", function () { if (ta.value.trim()) state.notes[it.id] = ta.value; else delete state.notes[it.id]; persist(); });
    body.appendChild(ta);
  }
  li.appendChild(cb); li.appendChild(body);
  return li;
}

/* ---------- céu ---------- */
(function sky() {
  var c = $("sky"), x = c.getContext && c.getContext("2d");
  if (!x) return;
  var W = 0, H = 0, stars = [], shoot = null, nextShoot = 8000 + Math.random() * 9000, mx = 0, my = 0, tx = 0, ty = 0, last = 0, t = 0;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TINTS, LK = 1;
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    LK = isLight() ? .55 : 1; TINTS = LK < 1 ? ["40,52,90", "40,52,90", "70,90,160", "150,90,50"] : ["255,255,255", "255,255,255", "200,218,255", "255,236,200", "255,200,170"];
    c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.round(W * H / (LK < 1 ? 9000 : 5200)); stars = [];
    for (var i = 0; i < n; i++) { var z = Math.pow(Math.random(), 2.2); stars.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: .35 + z * 1.25, p: Math.random() * 6.28, s: .5 + Math.random() * 1.6, c: TINTS[Math.floor(Math.random() * TINTS.length)] }); }
    draw(0);
  }
  function draw(dt) {
    t += dt; x.clearRect(0, 0, W, H);
    mx += (tx - mx) * .04; my += (ty - my) * .04;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      if (!reduce) { s.y += s.z * dt * .006; s.x -= s.z * dt * .003; if (s.y > H + 4) { s.y = -4; s.x = Math.random() * W; } if (s.x < -4) s.x = W + 4; }
      var a = LK * (.22 + s.z * .7) * (reduce ? 1 : (.72 + .28 * Math.sin(t * .001 * s.s + s.p)));
      x.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
      x.beginPath(); x.arc(s.x + mx * s.z * 18, s.y + my * s.z * 18, s.r, 0, 6.2832); x.fill();
    }
    if (shoot) {
      shoot.life += dt; var k = shoot.life / 900;
      if (k >= 1) shoot = null;
      else {
        var px = shoot.x + shoot.vx * shoot.life, py = shoot.y + shoot.vy * shoot.life;
        var g = x.createLinearGradient(px, py, px - shoot.vx * 180, py - shoot.vy * 180);
        g.addColorStop(0, "rgba(255,240,210," + (1 - k) + ")"); g.addColorStop(1, "rgba(255,240,210,0)");
        x.strokeStyle = g; x.lineWidth = 1.4; x.beginPath(); x.moveTo(px, py); x.lineTo(px - shoot.vx * 180, py - shoot.vy * 180); x.stroke();
      }
    }
  }
  function loop(ts) {
    var dt = Math.min(ts - last, 50); last = ts;
    nextShoot -= dt;
    if (nextShoot <= 0 && !shoot) { shoot = { x: Math.random() * W * .8, y: Math.random() * H * .35, vx: .9, vy: .4, life: 0 }; nextShoot = 14000 + Math.random() * 14000; }
    draw(dt); requestAnimationFrame(loop);
  }
  addEventListener("resize", function () { clearTimeout(size.tm); size.tm = setTimeout(size, 150); });
  if (!reduce) addEventListener("pointermove", function (e) { tx = e.clientX / W - .5; ty = e.clientY / H - .5; });
  window.__sky = size;
  size();
  if (!reduce) requestAnimationFrame(function (ts) { last = ts; requestAnimationFrame(loop); });
})();

/* ---------- navegação ---------- */
var TABS = [["painel", "Painel"], ["trilha", "Trilha"], ["foco", "Foco"], ["revisao", "Revisão"], ["simulado", "Simulado"], ["ingles", "Inglês"], ["biblioteca", "Biblioteca"], ["ajustes", "Ajustes"]];
var ALIAS = { mapa: "painel", roteiro: "trilha", cursos: "trilha", meus: "ajustes" };
var ICONS = {
  painel: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-25 12 12)"/>',
  trilha: '<path d="M4 19c5 0 3-6 8-6s3-6 8-6"/><circle cx="4" cy="19" r="1.7"/><circle cx="12" cy="13" r="1.7"/><circle cx="20" cy="7" r="1.7"/>',
  foco: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  revisao: '<rect x="4" y="6" width="12" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',
  simulado: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  ingles: '<path d="M4 5h16v11H10l-6 4z"/><path d="M8 9h8M8 12h5"/>',
  biblioteca: '<path d="M5 4h4v16H5zM11 4h4v16h-4zM16.5 5.5l3.6 1-3.4 13.4-3.6-1"/>',
  ajustes: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'
};
function icon(k) { var sp = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sp.setAttribute("viewBox", "0 0 24 24"); sp.setAttribute("aria-hidden", "true"); sp.setAttribute("class", "ic"); sp.innerHTML = ICONS[k] || ""; return sp; }
function curTab() { var t = (location.hash || "").replace("#", ""); t = ALIAS[t] || t; return TABS.some(function (x) { return x[0] === t; }) ? t : "painel"; }
function renderNav() {
  var nav = $("nav"); nav.textContent = "";
  var due = dueCards().length;
  TABS.forEach(function (t) {
    var on = curTab() === t[0];
    var a = h("a", { href: "#" + t[0], class: on ? "on" : "", "aria-current": on ? "page" : null }, [icon(t[0]), h("span", { text: t[1] })]);
    if (t[0] === "revisao" && due) a.appendChild(h("span", { class: "badge", text: String(due) }));
    if (t[0] === "foco") a.appendChild(h("span", { class: "tm", id: "navfoco" }));
    nav.appendChild(a);
  });
}
function renderRank() {
  var el = $("rank"); el.textContent = "";
  var x = xp(), i = rankOf(x), cur = RANKS[i], nx = RANKS[i + 1], f = nx ? (x - cur[0]) / (nx[0] - cur[0]) : 1;
  el.appendChild(h("b", { text: cur[1] }));
  el.appendChild(h("div", { class: "rbar" }, [h("i", { style: "width:" + Math.round(f * 100) + "%" })]));
  el.appendChild(h("div", { text: nx ? x + " de " + nx[0] + " XP" : x + " XP" }));
  var s = streak(); el.appendChild(h("div", { text: s === 1 ? "1 dia seguido" : s + " dias seguidos" }));
  if (INSTALL) el.appendChild(h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Instalar app", onclick: installApp }));
  el.appendChild(themeCtl("theme-t"));
}

/* ---------- Mapa ---------- */
function drawMap() {
  var box = $("map"); if (!box) return;
  box.textContent = "";
  var narrow = innerWidth < 720, W = narrow ? 360 : 1000, H = narrow ? 640 : 330;
  var curIdx = todayDay() ? PHASES.indexOf(basePhaseNow()) : -1;
  var pts = PHASES.map(function (p, i) { return narrow ? { x: [80, 262, 100, 264, 120, 242][i], y: 56 + i * 100 } : { x: 80 + i * 168, y: [240, 165, 228, 120, 190, 92][i] }; });
  var s = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": "Mapa estelar das seis fases" });
  var defs = sv("defs");
  PHASES.forEach(function (p, i) {
    defs.appendChild(sv("radialGradient", { id: "gl" + i }, [sv("stop", { offset: "0", "stop-color": p.color, "stop-opacity": ".9" }), sv("stop", { offset: "1", "stop-color": p.color, "stop-opacity": "0" })]));
  });
  s.appendChild(defs);
  for (var i = 0; i < pts.length - 1; i++) {
    var a = pts[i], b = pts[i + 1], d;
    if (narrow) d = "M" + a.x + " " + a.y + " C" + a.x + " " + (a.y + 50) + " " + b.x + " " + (b.y - 50) + " " + b.x + " " + b.y;
    else d = "M" + a.x + " " + a.y + " C" + (a.x + 84) + " " + a.y + " " + (b.x - 84) + " " + b.y + " " + b.x + " " + b.y;
    s.appendChild(sv("path", { d: d, class: "seg" }));
    var pc = phasePct(PHASES[i]);
    if (pc > 0) s.appendChild(sv("path", { d: d, class: "lit", pathLength: "1", style: "stroke:" + PHASES[i].color + ";color:" + PHASES[i].color + ";stroke-dasharray:" + pc.toFixed(3) + " 2" }));
  }
  PHASES.forEach(function (p, i) {
    var pc = phasePct(p), pt = pts[i], r = 11 + i * 1.4, ids = phaseIds(p), c = countIds(ids), R = r + 10, C = 2 * Math.PI * R;
    var g = sv("g", { class: "star", tabindex: "0", role: "link", "aria-label": p.title + ", " + Math.round(pc * 100) + "% concluída", style: "--d:" + (i * 0.18).toFixed(2) + "s", transform: "translate(" + pt.x + " " + pt.y + ")" });
    g.appendChild(sv("title", null, [document.createTextNode(p.title + " (" + p.code + ", classe " + p.cls + ")")]));
    var sc = sv("g", { class: "sc" });
    sc.appendChild(sv("circle", { class: "glow", r: (r * 3.6).toFixed(1), fill: "url(#gl" + i + ")", style: "opacity:" + (.22 + .7 * pc).toFixed(2) }));
    var L1 = r * 4.2;
    sc.appendChild(sv("line", { x1: -L1, x2: L1, y1: 0, y2: 0, stroke: p.color, "stroke-width": "1", "stroke-opacity": (.12 + .6 * pc).toFixed(2) }));
    sc.appendChild(sv("line", { x1: 0, x2: 0, y1: -L1, y2: L1, stroke: p.color, "stroke-width": "1", "stroke-opacity": (.12 + .6 * pc).toFixed(2) }));
    sc.appendChild(sv("circle", { class: "ring", r: R }));
    sc.appendChild(sv("circle", { class: "prog", r: R, stroke: p.color, transform: "rotate(-90)", "stroke-dasharray": (C * pc).toFixed(1) + " " + C.toFixed(1) }));
    if (i === curIdx) sc.appendChild(sv("circle", { class: "here", r: R + 8 }));
    sc.appendChild(sv("circle", { class: "core", r: r, fill: p.color, "fill-opacity": (.4 + .6 * pc).toFixed(2) }));
    sc.appendChild(sv("circle", { r: (r * .45).toFixed(1), fill: "#fff", "fill-opacity": (.85 * pc).toFixed(2) }));
    g.appendChild(sc);
    var lab = sv("g", { class: "lab" });
    var tx, ta, y1;
    if (narrow) { var right = pt.x < 180; tx = right ? r + 26 : -(r + 26); ta = right ? "start" : "end"; y1 = -2; }
    else { tx = 0; ta = "middle"; y1 = r + 34; }
    function T(txt, cls, dy) { var e = sv("text", { class: cls, x: tx, y: y1 + dy, "text-anchor": ta }); e.textContent = txt; return e; }
    lab.appendChild(T(p.short, "lbl", 0));
    lab.appendChild(T(p.code + ", classe " + p.cls, "sub", 17));
    lab.appendChild(T(i === curIdx ? "você está aqui, " + c + "/" + ids.length : c + "/" + ids.length + " tarefas", "sub" + (i === curIdx ? " gold" : ""), 33));
    g.appendChild(lab);
    function open() { ui.phase = i; ui.openWeek = null; go("trilha"); }
    g.addEventListener("click", open);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    s.appendChild(g);
  });
  box.className = "map" + (ui.intro ? "" : " intro");
  box.appendChild(s);
  ui.intro = true;
}

function heatGrid() {
  var wrap = h("div", { class: "heat", role: "img", "aria-label": "Atividade das últimas 20 semanas" });
  var today = new Date(), dow = (today.getDay() + 6) % 7, start = new Date(today); start.setDate(start.getDate() - (19 * 7 + dow));
  for (var i = 0; i < 140; i++) {
    var d = new Date(start); d.setDate(start.getDate() + i);
    var future = d > today, k = ymd(d), l = state.log[k] || {}, v = (l.m || 0) + (l.t || 0) * 20;
    var lv = v === 0 ? 0 : v < 25 ? 1 : v < 60 ? 2 : v < 120 ? 3 : 4;
    var cell = h("i", { "data-l": String(lv), class: future ? "f" : "", title: d.toLocaleDateString("pt-BR") + ": " + (l.t || 0) + " tarefas, " + (l.m || 0) + " min de foco" });
    wrap.appendChild(cell);
  }
  return wrap;
}

function renderPainel(root) {
  var t = todayDay(), hr = new Date().getHours(), nm = (state.profile.name || "").trim();
  var greet = (hr < 5 ? "Boa madrugada" : hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite") + (nm ? ", " + nm : "") + ".";
  root.appendChild(h("p", { class: "kick", text: greet }));
  if (!t) {
    root.appendChild(h("h1", { class: "page-h", text: "Plano concluído" }));
    root.appendChild(h("p", { class: "lead", text: "Você fez todos os dias do plano. Monte os próximos no fim da Trilha, em “Depois do Dia 365”." }));
  } else {
    root.appendChild(h("h1", { class: "page-h dayh" }, [h("span", { text: "Dia " + t.n }), h("small", { text: t.n <= YEAR ? " de " + YEAR : " (extra)" })]));
    root.appendChild(h("p", { class: "lead", text: srcName(t.b.p) + ". Semana: " + t.b.w.title + ". Meta: " + t.b.w.goal }));
  }
  var pb = paceBox(); if (pb) root.appendChild(pb);

  var dash = h("div", { class: "dash" });
  var mission = h("section", { class: "panel mission", style: t ? "--c:" + t.b.p.color : null });
  mission.appendChild(h("div", { class: "rk" }, [h("h2", { style: "margin:0", text: "O que fazer hoje" }), t ? h("span", { class: "muted small", text: t.items.reduce(function (a, it) { return a + it.min; }, 0) + " min" }) : null]));
  if (!t) mission.appendChild(h("p", { class: "muted", text: "Nada pendente no plano." }));
  else {
    var ul = h("ul", { class: "items" });
    t.items.forEach(function (it) { ul.appendChild(taskRow(it)); });
    mission.appendChild(ul);
    mission.appendChild(h("div", { class: "row", style: "margin-top:12px" }, [
      h("button", { class: "btn solid", type: "button", text: "Iniciar foco", onclick: function () { ui.focusTask = t.items[0].id; saveTimer2(); go("foco"); } }),
      h("button", { class: "btn", type: "button", text: "Ver no plano", onclick: function () { ui.jump = t.b.w.id; go("trilha"); } })
    ]));
    var nx = PLAN.slice(PLAN.indexOf(t) + 1, PLAN.indexOf(t) + 5);
    if (nx.length) {
      var up = h("ol", { class: "upnext" });
      nx.forEach(function (d) { up.appendChild(h("li", { style: "--c:" + d.b.p.color }, [h("b", { text: "Dia " + d.n }), h("span", { class: "ell", text: d.items[0].text }), h("small", { class: "muted", text: d.b.p.short + ", " + d.items[0].min + " min" })])); });
      mission.appendChild(h("h3", { class: "uph", text: "Próximos dias" }));
      mission.appendChild(up);
    }
  }
  dash.appendChild(mission);

  var side = h("div", { class: "dside" });
  var ne = nextExam();
  side.appendChild(h("section", { class: "panel exam" }, ne ? [h("span", { class: "big", text: String(ne.n) }), h("div", null, [h("b", { text: ne.n === 1 ? "dia para a prova" : ne.n === 0 ? "a prova é hoje" : "dias para a prova" }), h("div", { class: "muted small", text: ne.name })])]
    : [h("div", null, [h("b", { text: "Nenhuma prova marcada" }), h("div", { class: "muted small", text: "Marque a data no requisito da fase, na Trilha." })])]));
  var x = xp(), ri = rankOf(x), nx = RANKS[ri + 1], f = nx ? (x - RANKS[ri][0]) / (nx[0] - RANKS[ri][0]) : 1;
  var dl = h("dl", { class: "facts" });
  function fact(a, b) { dl.appendChild(h("div", null, [h("dt", { text: a }), h("dd", { text: b })])); }
  fact("Sequência", streak() + (streak() === 1 ? " dia" : " dias"));
  fact("Tempo de foco", fmtMin(totalMin()));
  fact("Dias concluídos", daysDone() + " de " + YEAR);
  var ed = endDate(); if (ed) fact("Dia " + YEAR + " previsto", ed);
  fact("Cartas para hoje", String(dueCards().length));
  side.appendChild(h("section", { class: "panel" }, [h("div", { class: "rk" }, [h("b", { text: RANKS[ri][1] }), h("span", { class: "muted small", text: nx ? x + " de " + nx[0] + " XP" : x + " XP" })]), h("div", { class: "rbar" }, [h("i", { style: "width:" + Math.round(f * 100) + "%" })]), dl]));
  var cl = h("section", { class: "panel" }, [h("h2", { text: "Cursos" })]);
  var any = false;
  SLOTS.forEach(function (sl) {
    var c = state.courses[sl.id]; if (!c || !c.title) return; any = true;
    var dn = state.done["crs-" + sl.id], pr = dn ? 100 : (c.prog || 0);
    cl.appendChild(h("div", { class: "cprog" }, [h("div", { class: "row small", style: "justify-content:space-between;flex-wrap:nowrap" }, [h("span", { class: "ell", text: c.title }), h("span", { class: "muted", text: pr + "%" })]), h("div", { class: "rbar" }, [h("i", { style: "width:" + pr + "%" })])]));
  });
  if (!any) cl.appendChild(h("p", { class: "muted small", text: "Escolha o curso obrigatório de cada fase na Trilha." }));
  side.appendChild(cl);
  dash.appendChild(side);
  root.appendChild(dash);
  root.appendChild(h("div", { class: "skycard" }, [h("div", { class: "map", id: "map" })]));
  drawMap();

  var row2 = h("div", { class: "dash2" });
  var obs = h("section", { class: "panel" }, [h("h2", { text: "Observatório" }), h("p", { class: "muted small", text: "Cada ponto é um dia das últimas 20 semanas. Quanto mais brilha, mais você estudou." })]);
  obs.appendChild(heatGrid());
  row2.appendChild(obs);
  var ws = h("section", { class: "panel" }); weekSummary(ws); row2.appendChild(ws);
  root.appendChild(row2);
}

/* ---------- Trilha ---------- */
function ring(pc, color) {
  var R = 34, C = 2 * Math.PI * R;
  return sv("svg", { viewBox: "0 0 80 80", class: "ring", "aria-hidden": "true" }, [
    sv("circle", { cx: 40, cy: 40, r: R, class: "ring-t" }),
    sv("circle", { cx: 40, cy: 40, r: R, class: "ring-v", stroke: color, transform: "rotate(-90 40 40)", "stroke-dasharray": (C * pc).toFixed(1) + " " + C.toFixed(1) })
  ]);
}
function yearStrip(t) {
  var g = h("div", { class: "ystrip", role: "img", "aria-label": daysDone() + " de " + YEAR + " dias concluídos" });
  PLAN.forEach(function (d) {
    if (d.n > YEAR) return;
    var c = h("i", { style: "--c:" + d.b.p.color, class: (dayDone(d) ? "on" : "") + (t && d === t ? " now" : ""), title: "Dia " + d.n + ": " + srcName(d.b.p) });
    c.addEventListener("click", function () { ui.jump = d.b.w.id; render(); });
    g.appendChild(c);
  });
  return g;
}
function renderTrilha(root) {
  var t = todayDay();
  root.appendChild(h("h1", { class: "page-h", text: "Plano de " + YEAR + " dias" }));
  root.appendChild(h("p", { class: "lead", text: "Um dia de estudo por vez, sempre em ordem. A trilha base (cloud, arquitetura, infra, sistemas distribuídos) e os módulos de temas atuais (IA, segurança, front, .NET, Node, testes, dados) estão intercalados: você nunca precisa decidir o que estudar, só abrir o dia." }));
  var ed = endDate();
  var st = h("dl", { class: "ph-stats plan-stats" }, [
    h("div", null, [h("dt", { text: "Hoje" }), h("dd", { text: t ? "Dia " + t.n : "concluído" })]),
    h("div", null, [h("dt", { text: "Dias concluídos" }), h("dd", { text: daysDone() + " de " + YEAR })]),
    h("div", null, [h("dt", { text: "Ritmo" }), h("dd", { text: (state.perWeek || 5) + " dias por semana" })]),
    h("div", null, [h("dt", { text: "Dia " + YEAR + " previsto" }), h("dd", { text: ed || "—" })])
  ]);
  var top = h("section", { class: "panel plan-top" }, [st, yearStrip(t), h("div", { class: "row small muted ylegend" }, PHASES.map(function (p) { return h("span", { style: "--c:" + p.color }, [h("i"), p.short]); }).concat([h("span", { class: "lm" }, [h("i"), "Módulos de temas atuais (cores variadas)"])]))]);
  root.appendChild(top);

  var tools = h("div", { class: "row tools" });
  var lab = h("label", { class: "row small muted", style: "cursor:pointer" });
  var tc = h("input", { type: "checkbox", id: "opt-hide" }); tc.checked = state.hide;
  tc.addEventListener("change", function () { state.hide = tc.checked; persist(); document.body.classList.toggle("hide-done", state.hide); });
  lab.appendChild(tc); lab.appendChild(document.createTextNode("Ocultar concluídas"));
  var lab2 = h("label", { class: "row small muted", style: "cursor:pointer" });
  var vc = h("input", { type: "checkbox", id: "opt-vid" }); vc.checked = !!state.vid;
  vc.addEventListener("change", function () { state.vid = vc.checked; persist(); refreshAll(); });
  lab2.appendChild(vc); lab2.appendChild(document.createTextNode("Vídeo primeiro"));
  tools.appendChild(h("h2", { class: "sec", style: "margin:0;flex:1 1 auto", text: "Dia a dia" }));
  tools.appendChild(lab); tools.appendChild(lab2);
  if (t) tools.appendChild(h("button", { class: "btn sm solid", type: "button", text: "Ir para hoje", onclick: function () { ui.jump = t.b.w.id; render(); } }));
  tools.appendChild(h("button", { class: "btn sm", type: "button", text: "Recolher", onclick: function () { document.querySelectorAll("#view details.week").forEach(function (d) { d.open = false; }); } }));
  root.appendChild(tools);
  document.body.classList.toggle("hide-done", state.hide);

  // atalho vindo do mapa (fase) ou de outro lugar (semana)
  if (ui.phase != null) { var src = typeof ui.phase === "string" ? modObj(ui.phase) : PHASES[ui.phase], fb = src && blockOf(src); if (fb) ui.jump = fb.w.id; ui.phase = null; }

  var lastBase = null, seenMod = {}, yearEnd = false;
  BLOCKS.forEach(function (b) {
    var p = b.p;
    if (!yearEnd && b.from > YEAR) {
      yearEnd = true;
      root.appendChild(h("div", { class: "pdivider", style: "--c:var(--acc)" }, [h("b", { text: "Depois do Dia " + YEAR }), h("span", { class: "muted small", text: "Módulos extras que você pediu ao Claude." })]));
    }
    if (!p.mod && p !== lastBase) {
      lastBase = p;
      var pc = phasePct(p), gi = gateIds(p);
      var head = h("div", { class: "pdivider", style: "--c:" + p.color }, [
        h("div", { class: "ph-ring sm" }, [ring(pc, p.color), h("b", { text: Math.round(pc * 100) + "%" })]),
        h("div", { style: "min-width:0" }, [h("p", { class: "kick", text: "Trilha base, fase " + PHASES.indexOf(p) }), h("b", { class: "pd-t", text: p.title.replace(/^Fase \d+: /, "") }), h("span", { class: "muted small", text: p.sub })])
      ]);
      root.appendChild(head);
      if (p.note) root.appendChild(h("p", { class: "pnote", text: p.note }));
      if (gi.length) {
        var gd = h("details", { class: "gate-d", id: "gate-" + p.id }, [h("summary", null, [h("b", { text: "Requisitos para concluir a fase" }), h("span", { class: "muted small", text: " " + countIds(gi) + " de " + gi.length + " cumpridos" })])]);
        if (t && basePhaseNow() === p && countIds(gi) < gi.length) gd.open = true;
        var tmp = h("div"); renderGate(tmp, p, PHASES.indexOf(p)); while (tmp.firstChild) gd.appendChild(tmp.firstChild);
        root.appendChild(gd);
      }
    }
    var first = p.mod && !seenMod[p.id]; seenMod[p.id] = 1;
    var wc = countIds(weekIds(b.w)), full = wc === b.w.items.length;
    var d = h("details", { class: "week" + (full ? " full" : "") + (p.mod ? " modw" : ""), id: "wk-" + b.w.id, style: "--c:" + p.color });
    if ((t && t.b === b) || ui.jump === b.w.id) d.open = true;
    d.appendChild(h("summary", null, [
      h("div", { class: "wn wr", text: full ? "✓" : b.from === b.to ? String(b.from) : b.from + "–" + b.to }),
      h("div", { class: "wt" }, [h("span", { class: "srcchip", text: p.mod ? (first ? "Começa o módulo: " : "Módulo: ") + p.short + ", semana " + b.w.n + " de " + p.weeks.length : p.short + ", semana " + b.w.n }), h("b", { text: b.w.title }), h("small", { text: b.w.goal })]),
      h("div", { class: "wc", text: wc + "/" + b.w.items.length })
    ]));
    var ul = h("ul", { class: "items" });
    b.days.forEach(function (dy) { dy.items.forEach(function (it) { var r = taskRow(it); if (t && dy === t) r.classList.add("today"); ul.appendChild(r); }); });
    d.appendChild(ul); d.appendChild(weekTools(b.w)); root.appendChild(d);
  });
  if (!yearEnd) root.appendChild(h("div", { class: "pdivider", style: "--c:var(--acc)" }, [h("b", { text: "Depois do Dia " + YEAR }), h("span", { class: "muted small", text: "Quando chegar perto do fim, peça ao Claude os próximos módulos. Eles entram aqui, numerados a partir do Dia " + (YEAR + 1) + "." })]));
  renderModGen(root);
  if (ui.jump) { var e = $("wk-" + ui.jump); ui.jump = null; if (e) setTimeout(function () { e.scrollIntoView({ block: "start" }); }, 30); }
  else if (t && !ui.seenTrilha) { ui.seenTrilha = true; var e2 = $("wk-" + t.b.w.id); if (e2 && t.n > 3) setTimeout(function () { e2.scrollIntoView({ block: "start" }); }, 30); }
}

/* ---------- Cursos ---------- */
var CAP = 200;
var SLOTS = [
  { id: "base", ph: 0, label: "Docker e contêineres (base)", q: "docker para desenvolvedores" },
  { id: "aws", ph: 1, label: "AWS Solutions Architect Associate (SAA-C03)", q: "aws solutions architect associate saa-c03" },
  { id: "arq", ph: 2, label: "Arquitetura de software e padrões", q: "arquitetura de software ddd" },
  { id: "sd", ph: 2, label: "System design", q: "system design interview" },
  { id: "tf", ph: 3, label: "Terraform", q: "terraform associate" },
  { id: "k8s", ph: 3, label: "Kubernetes e preparação para a CKA", q: "kubernetes cka" },
  { id: "dist", ph: 4, label: "Microsserviços, Kafka e mensageria", q: "microsserviços kafka" },
  { id: "ia", ph: 4, label: "IA aplicada: LLM, RAG e agentes", q: "llm engineering rag agents" }
];
/* Cursos da Udemy conferidos em dez/2026: nota e nº de avaliações mudam, por isso o aviso na página.
   [slot, título, instrutor, nota, avaliações, idioma, tipo, url, por quê] */
var UROWS = [
 ["base","Docker para Desenvolvedores (com Docker Swarm e Kubernetes)","Matheus Battisti (Hora de Codar)",4.7,"5,8 mil","pt","curso","https://www.udemy.com/course/docker-para-desenvolvedores-com-docker-swarm-e-kubernetes/","Em português, do básico ao Kubernetes. Cobre o que a Fase 0 e a semana de contêineres pedem."],
 ["base","Docker Mastery: with Kubernetes + Swarm","Bret Fisher",4.6,"67 mil","en","curso","https://www.udemy.com/course/docker-mastery/","Referência em inglês, de um Docker Captain. Bom para treinar o ouvido técnico."],
 ["aws","Ultimate AWS Certified Solutions Architect Associate","Stéphane Maarek",4.7,"300 mil","en","curso","https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/","O curso mais avaliado para a SAA. Atualizado todo ano, com legendas em português."],
 ["aws","Practice Exams: AWS Solutions Architect Associate","Stéphane Maarek",4.6,"22 mil","en","simulado","https://www.udemy.com/course/practice-exams-aws-certified-solutions-architect-associate/","Simulados no formato da prova. Use nas semanas 12 a 14 junto com os da Tutorials Dojo."],
 ["arq","Software Architecture & Design of Modern Large Scale Systems","Michael Pogrebinsky",4.7,"19,8 mil","en","curso","https://www.udemy.com/course/software-architecture-design-of-modern-large-scale-systems/","Atributos de qualidade, padrões e trade-offs. Casa com as semanas 1, 2 e 9 da Fase 2."],
 ["arq","The Complete Microservices & Event-Driven Architecture","Michael Pogrebinsky",4.7,"5,5 mil","en","curso","https://www.udemy.com/course/the-complete-microservices-event-driven-architecture/","Microsserviços e eventos com o mesmo professor. Ponte para a Fase 4."],
 ["arq","Design Patterns in C# and .NET","Dmitri Nesteruk",4.6,"14 mil","en","curso","https://www.udemy.com/courses/search/?q=Design%20Patterns%20in%20C%23%20and%20.NET%20Nesteruk","Padrões de projeto no seu stack .NET. Para a semana 3 da Fase 2."],
 ["sd","Mastering the System Design Interview","Frank Kane",4.7,"15,7 mil","en","curso","https://www.udemy.com/course/system-design-interview-prep/","Método e casos de system design, de um ex-gerente da Amazon. Semanas 10 e 11 da Fase 2."],
 ["sd","Software Architecture & System Design Practical Case Studies","Michael Pogrebinsky",4.8,"2,6 mil","en","curso","https://www.udemy.com/course/software-architecture-system-design-practical-case-studies/","Estudos de caso práticos. Bom complemento ao Frank Kane."],
 ["tf","HashiCorp Certified: Terraform Associate","Zeal Vora",4.7,"32 mil","en","curso","https://www.udemy.com/course/terraform-beginner-to-advanced/","O curso de Terraform mais avaliado. Cobre a prova Associate."],
 ["tf","Terraform Associate 004: Practice Exams","Bryan Krausen",4.6,"12 mil","en","simulado","https://www.udemy.com/course/terraform-associate-004-practice-exams/","Simulados da versão atual da prova (004). Para a semana 5 da Fase 3."],
 ["k8s","Certified Kubernetes Administrator (CKA) with Practice Tests","Mumshad Mannambeth (KodeKloud)",4.7,"95 mil","en","curso","https://www.udemy.com/course/certified-kubernetes-administrator-with-practice-tests/","O padrão para a CKA, com laboratórios no navegador incluídos."],
 ["dist","Apache Kafka Series: Learn Apache Kafka for Beginners v3","Stéphane Maarek",4.6,"54 mil","en","curso","https://www.udemy.com/course/apache-kafka/","Fundamentos de Kafka para as semanas 3 e 4 da Fase 4."],
 ["ia","AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents","Ed Donner",4.7,"46 mil","en","curso","https://www.udemy.com/course/llm-engineering-master-ai-and-large-language-models/","RAG, avaliação e agentes na prática. Semanas 9 a 13 da Fase 4."],
 // Em português (áudio PT)
 ["aws","Certificação AWS Solutions Architect Associate SAA-C03","André Iacono",4.8,"12,1 mil","pt","curso","https://www.udemy.com/courses/search/?lang=pt&q=Certifica%C3%A7%C3%A3o%20AWS%20Solutions%20Architect%20Associate%20SAA-C03%20Iacono","O curso de SAA em português mais avaliado, para a versão atual da prova."],
 ["aws","[Simulados] AWS Solutions Architect Associate SAA-C03 PT-BR","CloudForAll",4.9,"165","pt","simulado","https://www.udemy.com/course/aws-solutions-architect-saa-c03-simulados-explicados/","390 questões em 6 simulados, com explicação de cada alternativa. Ainda tem poucas avaliações."],
 ["arq","NodeJs Avançado com Clean Architecture, NestJS e Typescript","",4.7,"466","pt","curso","https://www.udemy.com/course/nodejs-avancado-com-clean-architecture-nestjs-typescript/","NestJS com Clean Architecture e DDD: o mesmo stack do seu projeto-âncora."],
 ["arq","NodeJs, Typescript, TDD, DDD, Clean Architecture e SOLID","Rodrigo Manguinho",5.0,"1,7 mil","pt","curso","https://www.udemy.com/course/tdd-com-mango/","Nota máxima com muitas avaliações. Última atualização em 2021: os conceitos valem, as versões das bibliotecas não."],
 ["sd","Detonando na entrevista de Systems Design","Cleuton Sampaio",4.7,"254","pt","curso","https://www.udemy.com/course/detonando-na-entrevista-de-systems-design/","O único bem avaliado em português sobre o tema. Curto e de 2022: use como introdução."],
 ["tf","Terraform - Do Básico ao Avançado","",4.7,"2,9 mil","pt","curso","https://www.udemy.com/course/terraform-do-basico-ao-avancado/","Terraform em português com AWS e Azure, atualizado em 2025."],
 ["k8s","Kubernetes: Do Básico ao Avançado","Mateus Müller",4.9,"1,1 mil","pt","curso","https://www.udemy.com/course/kubernetes-do-basico-ao-avancado/","Muito bem avaliado e atualizado em 2025. Não é focado na prova: complete com o Killercoda."],
 ["k8s","Curso preparatório: Certificação CKA","Leonardo Romão",4.6,"344","pt","curso","https://www.udemy.com/course/curso-preparatorio-certificacao-cka-kubernetes-v121/","Focado na CKA, mas cobre a versão 1.26 (2023). Confira o temário atual da prova."],
 ["dist","Apache Kafka para iniciantes","Norbert Waage Junior",4.6,"2,3 mil","pt","curso","https://www.udemy.com/course/apache-kafka-para-iniciantes/","O curso de Kafka em português com mais avaliações. Exemplos em Java."],
 ["dist","Domine Apache Kafka, Fundamentos e Aplicações Reais","Fernando Amaral",4.8,"758","pt","curso","https://www.udemy.com/course/aprenda-apache-kafka/","Nota alta e exemplos em Python."],
 ["ia","LangChain e LangGraph: Crie Agentes de IA com LLMs e RAGs","Fernando Amaral",4.6,"1,1 mil","pt","curso","https://www.udemy.com/course/lanchain/","RAG e agentes em português, atualizado em 2025."]
];
var UDEMY = {};
UROWS.forEach(function (r) { (UDEMY[r[0]] = UDEMY[r[0]] || []).push({ slot: r[0], t: r[1], by: r[2], r: r[3], n: r[4], lang: r[5], kind: r[6], u: r[7], why: r[8] }); });
var EXAMS = [["saa", "AWS SAA-C03"], ["tfa", "Terraform Associate"], ["cka", "CKA"]];
function daysTo(d) { return Math.round((new Date(d + "T00:00:00") - new Date(ymd() + "T00:00:00")) / 864e5); }
function nextExam() {
  var best = null;
  EXAMS.forEach(function (e) { var d = state.exams[e[0]]; if (!d || state.done["exam-" + e[0]]) return; var n = daysTo(d); if (n >= 0 && (!best || n < best.n)) best = { name: e[1], n: n }; });
  return best;
}
function stars(r) { var s = ""; for (var i = 1; i <= 5; i++) s += r >= i - .5 ? "★" : "☆"; return s; }
function udemyCard(c, best) {
  var chosen = state.courses[c.slot] && state.courses[c.slot].url === c.u;
  return h("div", { class: "uc" + (chosen ? " on" : "") }, [
    h("div", { class: "uc-top" }, [
      best ? h("span", { class: "ms", text: c.lang === "pt" ? "Melhor em português" : "Melhor em inglês" }) : null,
      c.kind === "simulado" ? h("span", { class: "kc", text: "Simulado" }) : null,
      h("span", { class: "b " + c.lang, text: c.lang === "pt" ? "Áudio PT" : "EN, legenda PT" })
    ]),
    h("a", { class: "uc-t", href: c.u, target: "_blank", rel: "noopener noreferrer", text: c.t }),
    c.by ? h("div", { class: "small muted", text: c.by }) : null,
    h("div", { class: "uc-r" }, [h("span", { class: "st", "aria-hidden": "true", text: stars(c.r) }), h("b", { text: String(c.r).replace(".", ",") }), h("span", { class: "muted small", text: "(" + c.n + " avaliações)" })]),
    h("p", { class: "small", style: "margin:6px 0 10px", text: c.why }),
    h("div", { class: "row" }, [
      h("a", { class: "btn sm", href: c.u, target: "_blank", rel: "noopener noreferrer", text: "Ver na Udemy" }),
      chosen ? h("span", { class: "small", style: "color:var(--ok)", text: "Escolhido" }) : h("button", { class: "btn sm solid", type: "button", text: "Escolher este", onclick: function () {
        var old = state.courses[c.slot] || {};
        state.courses[c.slot] = { title: c.t, url: c.u, prog: old.url === c.u ? old.prog || 0 : 0 }; ui.swap[c.slot] = false;
        persist(); toast("Curso escolhido"); refreshAll();
      } })
    ])
  ]);
}
var EXAMPH = { saa: 1, tfa: 3, cka: 3 }, EXAMLINK = { saa: "saa", tfa: "tfcert", cka: "cka" };
function gateIds(p) {
  var pi = PHASES.indexOf(p), a = [];
  SLOTS.forEach(function (s) { if (s.ph === pi) a.push("crs-" + s.id); });
  Object.keys(EXAMPH).forEach(function (e) { if (EXAMPH[e] === pi) a.push("exam-" + e); });
  return a;
}
function examName(e) { var n = ""; EXAMS.forEach(function (x) { if (x[0] === e) n = x[1]; }); return n; }
function findCourse(slot, url) { var r = null; (UDEMY[slot] || []).forEach(function (c) { if (c.u === url) r = c; }); return r; }
function reqHead(id, label, sub) {
  var cb = h("input", { type: "checkbox", id: "cb-" + id, "data-cb": id, class: "rq-cb" }); cb.checked = !!state.done[id];
  cb.addEventListener("change", function () { toggle(id, cb.checked); });
  return h("div", { class: "rq-h" }, [cb, h("label", { for: "cb-" + id }, [h("b", { text: label }), sub ? h("span", { class: "muted small", text: sub }) : null])]);
}
function progressCtl(slot, cc) {
  var pg = h("input", { type: "number", id: "pg-" + slot, min: "0", max: "100", step: "5", "aria-label": "Progresso do curso em %" }); pg.value = cc.prog || 0;
  var bar = h("div", { class: "rbar", style: "flex:1 1 120px;margin:0" }, [h("i", { style: "width:" + (cc.prog || 0) + "%" })]);
  pg.addEventListener("change", function () {
    var v = Math.max(0, Math.min(100, parseInt(pg.value, 10) || 0)); cc.prog = v; state.courses[slot] = cc; bar.firstChild.style.width = v + "%"; persist();
    if (v === 100 && !state.done["crs-" + slot]) toggle("crs-" + slot, true);
  });
  return h("label", { class: "row small muted prog" }, ["Progresso", pg, "%", bar]);
}
function langChips() {
  var wrap = h("div", { class: "row", style: "justify-content:space-between" });
  var lf = h("div", { class: "filters", role: "group", "aria-label": "Idioma dos cursos" });
  [["all", "Todos"], ["pt", "Áudio em português"], ["en", "Inglês com legenda"]].forEach(function (x) {
    lf.appendChild(h("button", { class: "fchip" + (ui.clang === x[0] ? " on" : ""), type: "button", text: x[1], onclick: function () { ui.clang = x[0]; refreshAll(); } }));
  });
  wrap.appendChild(lf);
  var d = h("details", { class: "apoio", id: "why-lang" }, [h("summary", { text: "Português ou inglês?" }), h("ul", { class: "muted small", style: "max-width:66ch;padding-left:18px" }, [
    h("li", { text: "A Udemy não tem dublagem oficial em português. Os cursos em inglês populares têm legenda em português automática: dá para acompanhar, às vezes erra termo técnico." }),
    h("li", { text: "Para certificação o inglês está bem à frente: 10 a 100 vezes mais avaliações, atualização anual e simulados no formato da prova." }),
    h("li", { text: "Para fundamentos (Docker, Kubernetes, Clean Architecture, Kafka) os de português são tão bons quanto e você aprende mais rápido." })
  ])]);
  wrap.appendChild(d);
  return wrap;
}
function courseReq(s) {
  var id = "crs-" + s.id, c = state.courses[s.id], dn = !!state.done[id];
  var card = h("div", { class: "req" + (dn ? " ok" : "") });
  card.appendChild(reqHead(id, "Curso obrigatório: " + s.label, dn ? "Concluído" : c && c.title ? "Marque quando terminar" : "Escolha uma das opções"));
  if (c && c.title && !ui.swap[s.id]) {
    var info = findCourse(s.id, c.url);
    var meta = info ? [info.by, "nota " + String(info.r).replace(".", ","), info.lang === "pt" ? "áudio em português" : "inglês com legenda em português"].filter(Boolean).join(", ") : "";
    card.appendChild(h("div", { class: "rq-chosen" }, [
      h("div", null, [c.url ? h("a", { class: "uc-t", href: c.url, target: "_blank", rel: "noopener noreferrer", text: c.title }) : h("b", { text: c.title }), meta ? h("div", { class: "small muted", text: meta }) : null]),
      progressCtl(s.id, c)
    ]));
    card.appendChild(h("div", { class: "row" }, [c.url ? h("a", { class: "btn sm solid", href: c.url, target: "_blank", rel: "noopener noreferrer", text: "Abrir curso" }) : null,
      h("button", { class: "btn sm", type: "button", text: "Trocar curso", onclick: function () { ui.swap[s.id] = true; refreshAll(); } })]));
  } else {
    card.appendChild(langChips());
    var all = UDEMY[s.id] || [], seen = {};
    var recs = all.filter(function (rc) { return ui.clang === "all" || rc.lang === ui.clang; });
    if (!recs.length) card.appendChild(h("p", { class: "muted small", text: ui.clang === "pt" ? "Não há curso em português bem avaliado e atual para esta etapa. Veja os em inglês com legenda." : "Sem curso em inglês listado para esta etapa." }));
    else {
      var grid = h("div", { class: "ugrid" });
      recs.forEach(function (rc) { var best = !seen[rc.lang]; seen[rc.lang] = 1; grid.appendChild(udemyCard(rc, best)); });
      card.appendChild(grid);
    }
    var lk = h("div", { class: "row" }, [h("a", { class: "lk", href: "https://www.udemy.com/courses/search/?q=" + encodeURIComponent(s.q), target: "_blank", rel: "noopener noreferrer", text: "Buscar outros na Udemy" })]);
    if (ui.swap[s.id]) lk.appendChild(h("button", { class: "btn sm", type: "button", text: "Cancelar troca", onclick: function () { ui.swap[s.id] = false; refreshAll(); } }));
    card.appendChild(lk);
  }
  return card;
}
function examReq(e) {
  var id = "exam-" + e, dn = !!state.done[id], d = state.exams[e], n = d ? daysTo(d) : null;
  var card = h("div", { class: "req" + (dn ? " ok" : "") });
  card.appendChild(reqHead(id, "Prova: " + examName(e), dn ? "Aprovado" : d ? (n > 0 ? "Faltam " + n + " dias" : n === 0 ? "É hoje. Boa prova." : "A data passou: marque quando sair a aprovação") : "Marque a data quando agendar"));
  var inp = h("input", { type: "date", id: "ex-" + e, "aria-label": "Data da prova " + examName(e) }); inp.value = d || "";
  inp.addEventListener("change", function () { if (inp.value) state.exams[e] = inp.value; else delete state.exams[e]; persist(); refreshAll(); });
  card.appendChild(h("div", { class: "row" }, [h("label", { class: "row small muted" }, ["Data", inp]), linkEl(EXAMLINK[e]),
    h("button", { class: "btn sm", type: "button", text: "Fazer um simulado", onclick: function () { ui.simExam = e; go("simulado"); } })]));
  return card;
}
function renderGate(root, p, pi) {
  var ids = gateIds(p); if (!ids.length) return;
  var sec = h("section", { class: "gate" }, [h("div", { class: "gate-h" }, [h("h2", { text: "Para concluir esta fase" }), h("span", { class: "muted small", text: countIds(ids) + " de " + ids.length + " requisitos cumpridos" })])]);
  SLOTS.forEach(function (s) { if (s.ph === pi) sec.appendChild(courseReq(s)); });
  Object.keys(EXAMPH).forEach(function (e) { if (EXAMPH[e] === pi) sec.appendChild(examReq(e)); });
  root.appendChild(sec);
}

function firstOpen(p) { var r = null; p.weeks.some(function (w) { if (countIds(weekIds(w)) < w.items.length) { r = { p: p, w: w }; return true; } return false; }); return r; }
var CONFIRM = {};
function confirmOnce(k) { if (CONFIRM[k] && Date.now() - CONFIRM[k] < 4000) { delete CONFIRM[k]; return true; } CONFIRM[k] = Date.now(); toast("Clique de novo para confirmar"); return false; }
function modHours(d) { var m = modObj(d.id), t = 0; m.weeks.forEach(function (w) { w.items.forEach(function (it) { t += it.min; }); }); return Math.round(t / 60); }
function renderModGen(root) {
  var g = ui.modgen || (ui.modgen = { topic: "" });
  var box = h("section", { class: "panel", style: "margin-top:14px" }, [h("h2", { text: "Pedir mais dias ao Claude" }),
    h("p", { class: "muted small", text: "O Claude monta um módulo de 3 a 4 semanas (estudo, prática e entrega por semana) sobre o tema que você disser, ou escolhe um tema atual que combine com você. Ele entra no fim do plano, com os dias numerados em sequência." })]);
  var inp = h("input", { type: "text", id: "mod-topic", maxlength: "120", placeholder: "Tema (ex.: Go para APIs, Kafka Streams, WebAssembly). Opcional." }); inp.value = g.topic || "";
  inp.addEventListener("input", function () { g.topic = inp.value; });
  box.appendChild(h("div", { class: "form" }, [inp, h("button", { class: "btn solid", type: "button", disabled: g.busy ? "disabled" : null, text: g.busy ? "Criando..." : "Criar módulo", onclick: function () { genModule(inp.value.trim()); } })]));
  if (g.err) box.appendChild(h("p", { class: "muted small", role: "alert", text: g.err }));
  root.appendChild(box);
}
function cleanLinks(arr, mid) {
  var out = [];
  (Array.isArray(arr) ? arr : []).forEach(function (l, i) {
    if (!l || typeof l.u !== "string" || !/^https:\/\/[^\s]+$/.test(l.u) || out.length >= 3) return;
    out.push([mid + "-l" + i + "-" + Math.random().toString(36).slice(2, 6), String(l.t || l.u).slice(0, 60), l.u]);
  });
  return out;
}
function genModule(topic) {
  var g = ui.modgen; if (g.busy) return;
  g.busy = true; g.err = ""; refreshAll();
  var have = modDefs().map(function (d) { return d.title; }).join("; ");
  var prompt = "Crie um módulo de estudo curto, em português do Brasil, para um dev. Contexto: " + profileCtx() + "\n" +
    (topic ? "Tema: " + topic + "." : "Escolha você um tema técnico atual, com demanda real no mercado hoje, que combine com o contexto e que NÃO esteja nesta lista: " + have + ".") +
    "\nDe 3 a 4 semanas, cerca de 5 horas por semana. Cada semana tem: estudo (o que ler ou assistir), prática (o que construir) e entrega (o que fica pronto e é verificável). Seja concreto, sem enrolação." +
    "\nLinks: só documentação oficial ou repositório oficial que você tem certeza que existe; na dúvida, deixe a lista vazia." +
    '\nResponda APENAS com JSON neste formato: {"title":"até 45 caracteres","short":"até 16 caracteres","sub":"uma frase","weeks":[{"title":"","goal":"","estudo":"","pratica":"","entrega":"","links":[{"t":"nome","u":"https://..."}]}]}';
  getSampler().then(function (smp) {
    if (!smp) throw { code: "no_ai" };
    return smp.json(prompt, { cache: false, modelTier: "default" });
  }).then(function (j) {
    if (!j || !Array.isArray(j.weeks) || !j.weeks.length || !j.title) throw { code: "invalid_json" };
    var id = "c" + Date.now().toString(36), links = [];
    var weeks = j.weeks.slice(0, 6).map(function (w, k) {
      var ls = cleanLinks(w.links, id + "w" + k); links = links.concat(ls);
      var keys = ls.map(function (l) { return l[0]; });
      var t = function (x, n) { return String(x || "").slice(0, n); };
      return [t(w.title, 80) || "Semana " + (k + 1), t(w.goal, 160), t(w.estudo, 500), t(w.pratica, 500), t(w.entrega, 300), keys, [], []];
    });
    var def = { id: id, custom: true, title: String(j.title).slice(0, 60), short: String(j.short || j.title).slice(0, 20), sub: String(j.sub || "").slice(0, 200), weeks: weeks, links: links };
    state.mods.custom.push(def); persist(); buildPlan();
    var nb = blockOf(modObj(id)); g.busy = false; g.topic = ""; if (nb) ui.jump = nb.w.id; toast("Módulo criado: Dias " + (nb ? nb.from : "") + " a " + PLAN.length); render();
  }).catch(function (e) {
    g.busy = false; g.err = e && e.code === "no_ai" ? NO_AI : errMsg(e); refreshAll();
  });
}

/* ---------- Foco ---------- */
var T = { mode: "foco", dur: { foco: 25, pausa: 5, longa: 15 }, run: false, end: 0, left: 25 * 60000 };
function saveTimer2() { try { localStorage.setItem("orbita-timer", JSON.stringify({ mode: T.mode, dur: T.dur, run: T.run, end: T.end, left: T.left, task: ui.focusTask })); } catch (e) {} }
function mmss(ms) { var s = Math.ceil(ms / 1000); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
function beep() { try { var A = window.AudioContext || window.webkitAudioContext, c = new A(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 660; g.gain.value = .07; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .4); } catch (e) {} }
function complete(silent) {
  T.run = false;
  if (T.mode === "foco") {
    var m = T.dur.foco, prev = xp(), d = logDay(ymd());
    d.m += m; d.s = (d.s || 0) + 1;
    if (ui.focusTask) state.tm[ui.focusTask] = (state.tm[ui.focusTask] || 0) + m;
    persist(); toast("Sessão concluída: +" + m + " XP"); afterGain(prev);
    T.mode = d.s % 4 === 0 ? "longa" : "pausa";
  } else T.mode = "foco";
  T.left = T.dur[T.mode] * 60000; saveTimer2(); if (!silent) beep();
  renderNav(); renderRank(); if (curTab() === "foco") render();
}
function setMode(m) { T.run = false; T.mode = m; T.left = T.dur[m] * 60000; saveTimer2(); render(); }
function updateTimerUI() {
  var left = T.run ? Math.max(0, T.end - Date.now()) : T.left, total = T.dur[T.mode] * 60000, f = Math.min(1, Math.max(0, 1 - left / total));
  var a = $("tm-time"); if (a) a.firstChild.textContent = mmss(left);
  var arc = $("tm-arc"); if (arc) { var C = 2 * Math.PI * 88; arc.setAttribute("stroke-dasharray", (C * f).toFixed(1) + " " + C.toFixed(1)); }
  var pl = $("tm-planet"); if (pl) pl.setAttribute("transform", "rotate(" + (f * 360).toFixed(2) + " 100 100)");
  var nf = $("navfoco"); if (nf) nf.textContent = T.run ? mmss(left) : "";
}
setInterval(function () { if (T.run && Date.now() >= T.end) complete(); updateTimerUI(); }, 250);

function renderFoco(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Foco" }));
  root.appendChild(h("p", { class: "lead", text: "Sessões cronometradas. Cada sessão de foco concluída soma XP e acende o seu Observatório." }));
  var day = state.log[ymd()] || {};
  var wrap = h("div", { class: "focus" });
  var clock = h("div", { class: "clock" });
  var svg = sv("svg", { viewBox: "0 0 200 200", "aria-hidden": "true" }, [
    sv("circle", { class: "track", cx: 100, cy: 100, r: 88 }),
    sv("circle", { class: "arc", id: "tm-arc", cx: 100, cy: 100, r: 88, transform: "rotate(-90 100 100)", "stroke-dasharray": "0 553" }),
    sv("g", { id: "tm-planet" }, [sv("circle", { cx: 100, cy: 12, r: 9, fill: "currentColor", "fill-opacity": ".25" }), sv("circle", { cx: 100, cy: 12, r: 4.2, fill: "currentColor" })])
  ]);
  clock.appendChild(svg);
  clock.appendChild(h("div", { class: "time", id: "tm-time" }, ["00:00", h("small", { text: T.mode === "foco" ? "foco" : T.mode === "pausa" ? "pausa curta" : "pausa longa" })]));
  wrap.appendChild(clock);

  var side = h("div");
  var modes = h("div", { class: "modes", role: "group", "aria-label": "Modo" });
  [["foco", "Foco"], ["pausa", "Pausa"], ["longa", "Pausa longa"]].forEach(function (m) {
    modes.appendChild(h("button", { type: "button", text: m[1], "aria-pressed": T.mode === m[0] ? "true" : "false", onclick: function () { setMode(m[0]); } }));
  });
  side.appendChild(modes);
  var f1 = h("div", { class: "field" }, [h("label", { for: "tm-task", text: "Tarefa em foco" })]);
  var sel = h("select", { id: "tm-task" }); sel.appendChild(h("option", { value: "", text: "Sem tarefa específica" }));
  var ids = nextTasks(14).map(function (o) { return o.it.id; });
  if (ui.focusTask && ids.indexOf(ui.focusTask) < 0 && TASKS[ui.focusTask]) ids.unshift(ui.focusTask);
  ids.forEach(function (id) { var t = TASKS[id]; sel.appendChild(h("option", { value: id, text: taskName(id) + ": " + t.it.text.slice(0, 56) })); });
  sel.value = ui.focusTask || "";
  sel.addEventListener("change", function () { ui.focusTask = sel.value || null; saveTimer2(); });
  f1.appendChild(sel); side.appendChild(f1);
  var f2 = h("div", { class: "field" }, [h("label", { for: "tm-dur", text: "Minutos de foco" })]);
  var dur = h("input", { type: "number", id: "tm-dur", min: "5", max: "120" }); dur.value = T.dur.foco;
  dur.addEventListener("change", function () { var v = Math.max(5, Math.min(120, parseInt(dur.value, 10) || 25)); T.dur.foco = v; if (!T.run && T.mode === "foco") T.left = v * 60000; saveTimer2(); render(); });
  f2.appendChild(dur); side.appendChild(f2);
  side.appendChild(h("div", { class: "row" }, [
    h("button", { class: "btn solid", id: "tm-btn", type: "button", text: T.run ? "Pausar" : "Iniciar", onclick: function () {
      if (T.run) { T.left = Math.max(0, T.end - Date.now()); T.run = false; } else { T.end = Date.now() + T.left; T.run = true; }
      saveTimer2(); render(); } }),
    h("button", { class: "btn", type: "button", text: "Reiniciar", onclick: function () { T.run = false; T.left = T.dur[T.mode] * 60000; saveTimer2(); render(); } })
  ]));
  var dl = h("dl", { class: "facts", style: "margin-top:22px;max-width:420px" });
  dl.appendChild(h("div", null, [h("dt", { text: "Sessões hoje" }), h("dd", { text: String(day.s || 0) })]));
  dl.appendChild(h("div", null, [h("dt", { text: "Foco hoje" }), h("dd", { text: fmtMin(day.m || 0) })]));
  if (ui.focusTask) dl.appendChild(h("div", null, [h("dt", { text: "Nesta tarefa" }), h("dd", { text: fmtMin(state.tm[ui.focusTask] || 0) })]));
  side.appendChild(dl);
  wrap.appendChild(side); root.appendChild(wrap);
  updateTimerUI();
}

/* ---------- Revisão ---------- */
function review(c, ok) {
  var prev = xp(); c.box = ok ? Math.min(c.box + 1, 5) : 0; c.due = addDays(INTERVALS[c.box]); state.rev++;
  var ld = logDay(ymd()); ld.r = (ld.r || 0) + 1;
  persist(); ui.flip = false; afterGain(prev); render();
}
function renderRevisao(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Revisão" }));
  root.appendChild(h("p", { class: "lead", text: "Cartas voltam em intervalos crescentes: 1, 2, 4, 8, 16 e 32 dias. Se você lembrou, a carta avança. Se errou, volta ao começo." }));
  var due = dueCards();
  if (due.length) {
    var c = due[0];
    var st = h("div", { class: "card-study" }, [h("div", { class: "q", text: c.q })]);
    if (ui.flip) {
      st.appendChild(h("div", { class: "a", text: c.a }));
      st.appendChild(h("div", { class: "row" }, [
        h("button", { class: "btn warn", type: "button", text: "Errei", onclick: function () { review(c, false); } }),
        h("button", { class: "btn solid", type: "button", text: "Lembrei", onclick: function () { review(c, true); } })
      ]));
    } else st.appendChild(h("button", { class: "btn solid", type: "button", text: "Mostrar resposta", onclick: function () { ui.flip = true; render(); } }));
    root.appendChild(h("p", { class: "muted small", text: due.length + (due.length === 1 ? " carta para hoje" : " cartas para hoje") }));
    root.appendChild(st);
  } else {
    root.appendChild(h("p", { class: "empty", text: state.cards.length ? "Nada para revisar hoje. A próxima carta volta em " + Math.max(1, Math.min.apply(null, state.cards.map(function (c) { return Math.round((new Date(c.due) - new Date(ymd())) / 864e5); }))) + " dia(s)." : "Você ainda não tem cartas. Crie as suas abaixo ou adicione as cartas iniciais." }));
  }
  var has = state.cards.some(function (c) { return /^seed/.test(c.id); });
  if (!has) root.appendChild(h("button", { class: "btn", type: "button", text: "Adicionar 10 cartas iniciais (AWS, Saga, ADR)", onclick: function () {
    SEEDS.forEach(function (s) { state.cards.push({ id: s[0], q: s[1], a: s[2], box: 0, due: ymd() }); }); persist(); render(); } }));
  root.appendChild(h("h2", { class: "sec", text: "Nova carta" }));
  var f = h("form", { class: "stack" });
  var q = h("textarea", { id: "nc-q", placeholder: "Pergunta (ex.: O que é um bounded context?)", maxlength: "300", rows: "2" });
  var a = h("textarea", { id: "nc-a", placeholder: "Resposta, nas suas palavras", maxlength: "800", rows: "3" });
  f.appendChild(q); f.appendChild(a); f.appendChild(h("div", null, [h("button", { class: "btn solid", type: "submit", text: "Criar carta" })]));
  f.addEventListener("submit", function (e) { e.preventDefault(); if (!q.value.trim() || !a.value.trim()) { toast("Preencha pergunta e resposta"); return; } state.cards.push({ id: uid(), q: q.value.trim(), a: a.value.trim(), box: 0, due: ymd() }); persist(); render(); });
  root.appendChild(f);
  if (state.cards.length) {
    root.appendChild(h("h2", { class: "sec", text: "Todas as cartas (" + state.cards.length + ")" }));
    var ul = h("ul", { class: "clist" });
    state.cards.forEach(function (c) {
      var rm = h("button", { class: "x", type: "button", title: "Excluir carta", "aria-label": "Excluir carta", text: "×" });
      rm.addEventListener("click", function () { state.cards = state.cards.filter(function (x) { return x.id !== c.id; }); persist(); render(); });
      ul.appendChild(h("li", null, [h("div", { class: "t" }, [c.q, h("span", { text: c.a })]), h("div", { class: "box", text: "caixa " + (c.box + 1) + ", volta em " + c.due.split("-").reverse().join("/") }), rm]));
    });
    root.appendChild(ul);
  }
}

/* ---------- Inglês ---------- */
function renderIngles(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Inglês, sem gastar nada" }));
  root.appendChild(h("p", { class: "lead", text: "Meta: explicar uma decisão de arquitetura, conduzir uma entrevista de system design e escrever um post sem tradutor. Tudo aqui é gratuito e usa o conteúdo técnico que você já estuda." }));
  root.appendChild(h("h2", { class: "sec", text: "Rotina da semana" }));
  var r = h("div", { class: "routine" });
  [["1", "Shadowing, 2 vezes de 15 min", "Abra um vídeo técnico com o Language Reactor e repita em voz alta, frase por frase.", ["reactor"]],
   ["2", "Listening, 3 vezes de 20 min", "Podcasts técnicos. Salve 5 expressões por episódio no Anki e revise 5 min por dia.", ["sed", "changelog", "anki"]],
   ["3", "Conversa, 1 ou 2 vezes de 30 min", "Troca de idiomas: você ensina português e pratica inglês falando do seu projeto.", ["hellotalk", "tandem", "convex"]],
   ["4", "Escrita, 1 vez por semana", "Resumo da semana em 5 frases e um post em inglês por fase.", ["devto"]],
   ["5", "Entrevistas, a partir do mês 12", "Mock interviews de system design entre pares.", ["pramp"]]].forEach(function (x) {
    r.appendChild(h("div", { class: "rt" }, [h("i", { text: x[0] }), h("div", null, [h("b", { text: x[1] }), h("div", { class: "muted small", text: x[2] }), linksRow(x[3])])]));
  });
  root.appendChild(r);
  enSection(root);
  root.appendChild(h("h2", { class: "sec", text: "Nos vídeos em inglês" }));
  root.appendChild(h("ul", { class: "muted", style: "max-width:62ch;padding-left:18px" }, [
    h("li", { text: "Use legenda em inglês e pause para anotar os termos novos." }),
    h("li", { text: "Assista a 1,25x o que já conhece e a 0,85x o que é novo." }),
    h("li", { text: "Explique o conceito da semana em voz alta, em inglês. Anote a palavra que faltou." }),
    h("li", { text: "Para treinar conversa, peça ao Claude uma simulação de entrevista de system design com correção do seu inglês." })
  ]));
  root.appendChild(h("h2", { class: "sec", text: "Conteúdo gratuito" }));
  var g = h("div", { class: "lib" });
  Object.keys(L).filter(function (k) { return L[k].cat === "Inglês"; }).forEach(function (k) {
    var l = L[k];
    g.appendChild(h("a", { class: "l", href: l.u, target: "_blank", rel: "noopener noreferrer" }, [h("b", { text: l.t }), h("div", { class: "bd" }, [h("span", { class: "b en", text: "EN" }), h("span", { class: "b free", text: "Grátis" })])]));
  });
  root.appendChild(g);
  root.appendChild(h("h2", { class: "sec", text: "Meses de rotina cumprida" }));
  var grid = h("div", { class: "months" });
  for (var m = 1; m <= EN_MONTHS; m++) (function (m) {
    var id = "enm" + m, lab = h("label", { class: state.done[id] ? "done" : "" });
    var cb = h("input", { type: "checkbox" }); cb.checked = !!state.done[id];
    cb.addEventListener("change", function () { toggle(id, cb.checked); });
    lab.appendChild(cb); lab.appendChild(document.createTextNode("Mês " + m)); grid.appendChild(lab);
  })(m);
  root.appendChild(grid);
}

/* ---------- Biblioteca ---------- */
function renderBiblioteca(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Biblioteca" }));
  root.appendChild(h("p", { class: "lead", text: "Todos os links da trilha. Filtre por Português e Grátis para estudar já, sem gastar." }));
  var q = h("input", { type: "search", id: "lib-q", placeholder: "Buscar (kubernetes, DDD, kafka)", value: ui.lib.q, style: "max-width:420px" });
  var list = h("div");
  function draw() {
    list.textContent = "";
    var cats = {};
    Object.keys(L).forEach(function (k) {
      var l = L[k];
      if (ui.lib.lang !== "all" && l.lang !== ui.lib.lang) return;
      if (ui.lib.cost !== "all" && l.cost !== ui.lib.cost) return;
      if (ui.lib.q && (l.t + " " + l.cat).toLowerCase().indexOf(ui.lib.q.toLowerCase()) < 0) return;
      (cats[l.cat] = cats[l.cat] || []).push(l);
    });
    var names = Object.keys(cats);
    if (!names.length) list.appendChild(h("p", { class: "empty", text: "Nenhum link com esses filtros. Tire um filtro ou busque por outro termo." }));
    names.forEach(function (c) {
      list.appendChild(h("h2", { class: "sec", text: c + " (" + cats[c].length + ")" }));
      var g = h("div", { class: "lib" });
      cats[c].forEach(function (l) {
        g.appendChild(h("a", { class: "l", href: l.u, target: "_blank", rel: "noopener noreferrer" }, [h("b", { text: l.t }), h("div", { class: "bd" }, [h("span", { class: "b " + l.lang, text: l.lang === "pt" ? "PT" : "EN" }), h("span", { class: "b " + l.cost, text: l.cost === "free" ? "Grátis" : "Pago" })])]));
      });
      list.appendChild(g);
    });
  }
  q.addEventListener("input", function () { ui.lib.q = q.value; draw(); });
  root.appendChild(q);
  var f = h("div", { class: "filters" });
  [["Todos os idiomas", "lang", "all"], ["Português", "lang", "pt"], ["Inglês", "lang", "en"], ["Qualquer custo", "cost", "all"], ["Grátis", "cost", "free"], ["Pago", "cost", "paid"]].forEach(function (x) {
    f.appendChild(h("button", { class: "fchip" + (ui.lib[x[1]] === x[2] ? " on" : ""), type: "button", text: x[0], onclick: function () { ui.lib[x[1]] = x[2]; render(); } }));
  });
  root.appendChild(f); root.appendChild(list); draw();
}

/* ---------- Meus itens ---------- */
var armedDel = null;
function renderListas(root) {
  root.appendChild(h("h2", { class: "sec", text: "Minhas listas" }));
  root.appendChild(h("p", { class: "muted small", text: "Listas suas para depois da trilha: novos cursos, certificações, projetos." }));
  var f = h("form", { class: "form" });
  var inp = h("input", { type: "text", id: "nl-t", placeholder: "Nome da lista (ex.: Próximo ciclo, Azure, Open source)", maxlength: "80" });
  f.appendChild(inp); f.appendChild(h("button", { class: "btn solid", type: "submit", text: "Criar lista" }));
  f.addEventListener("submit", function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; state.custom.push({ id: uid(), title: v, items: [] }); persist(); render(); });
  root.appendChild(f);
  if (!state.custom.length) root.appendChild(h("p", { class: "empty", text: "Nenhuma lista ainda. Crie a primeira acima." }));
  state.custom.forEach(function (lst) {
    var done = lst.items.filter(function (i) { return state.done[i.id]; }).length;
    var del = h("button", { class: "btn sm", type: "button", text: "Excluir lista" });
    del.addEventListener("click", function () {
      if (armedDel !== lst.id) { armedDel = lst.id; del.textContent = "Confirmar exclusão"; del.classList.add("warn"); setTimeout(function () { if (armedDel === lst.id) { armedDel = null; del.textContent = "Excluir lista"; del.classList.remove("warn"); } }, 3000); return; }
      state.custom = state.custom.filter(function (x) { return x.id !== lst.id; }); armedDel = null; persist(); render();
    });
    root.appendChild(h("div", { class: "row", style: "justify-content:space-between;margin-top:34px" }, [h("h2", { class: "sec", style: "margin:0", text: lst.title + " (" + done + "/" + lst.items.length + ")" }), del]));
    var ul = h("ul", { class: "items" });
    lst.items.forEach(function (it) {
      var li = h("li", { class: "it" + (state.done[it.id] ? " done" : "") });
      var cb = h("input", { type: "checkbox", id: "cb-" + it.id, "data-cb": it.id, "aria-label": "Concluir: " + it.t }); cb.checked = !!state.done[it.id];
      cb.addEventListener("change", function () { toggle(it.id, cb.checked); });
      var body = h("div", { class: "body" }, [h("label", { for: "cb-" + it.id }, [h("span", { class: "txt", text: it.t })])]);
      if (safeUrl(it.u)) body.appendChild(h("div", { class: "links" }, [h("a", { class: "lk", href: safeUrl(it.u), target: "_blank", rel: "noopener noreferrer", text: "Abrir link" })]));
      var rm = h("button", { class: "x", type: "button", title: "Remover item", "aria-label": "Remover item", text: "×" });
      rm.addEventListener("click", function () { lst.items = lst.items.filter(function (x) { return x.id !== it.id; }); delete state.done[it.id]; persist(); render(); });
      li.appendChild(cb); li.appendChild(body); li.appendChild(rm); ul.appendChild(li);
    });
    root.appendChild(ul);
    var af = h("form", { class: "form" });
    var t = h("input", { type: "text", id: "ni-" + lst.id, placeholder: "Novo item", maxlength: "200" });
    var u = h("input", { type: "url", id: "nu-" + lst.id, placeholder: "Link (opcional, https://...)" });
    af.appendChild(t); af.appendChild(u); af.appendChild(h("button", { class: "btn", type: "submit", text: "Adicionar" }));
    af.addEventListener("submit", function (e) { e.preventDefault(); var v = t.value.trim(); if (!v) return; lst.items.push({ id: uid(), t: v, u: safeUrl(u.value) }); persist(); render(); });
    root.appendChild(af);
  });
  root.appendChild(h("h2", { class: "sec", text: "Zerar progresso" }));
  root.appendChild(h("p", { class: "muted small", text: "Apaga tarefas concluídas, foco e XP. Suas listas, notas e cartas continuam." }));
  var rb = h("button", { class: "btn", type: "button", text: "Zerar progresso" });
  rb.addEventListener("click", function () {
    if (!ui.armedReset) { ui.armedReset = true; rb.textContent = "Tem certeza? Clique de novo"; rb.classList.add("warn"); setTimeout(function () { ui.armedReset = false; rb.textContent = "Zerar progresso"; rb.classList.remove("warn"); }, 4000); return; }
    state.done = {}; state.at = {}; state.log = {}; state.tm = {}; state.rev = 0; ui.armedReset = false; persist(); render(); toast("Progresso zerado");
  });
  root.appendChild(rb);
}

/* ---------- apoio: Claude, arquivos ---------- */
function getCap(name) { return window.claude && window.claude.use ? window.claude.use(name).catch(function () { return null; }) : Promise.resolve(null); }
var NO_AI = "Para o Claude responder aqui, conecte uma chave da API em Ajustes. Ou use Copiar pedido e cole no claude.ai.";
function aiConf() { try { return JSON.parse(localStorage.getItem("orbita-ai")) || {}; } catch (e) { return {}; } }
function looseJson(t) {
  try { return JSON.parse(t); } catch (e) {}
  var m = t.match(/```(?:json)?\s*([\s\S]*?)```/); if (m) { try { return JSON.parse(m[1]); } catch (e) {} }
  var a = t.search(/[\[{]/), b = Math.max(t.lastIndexOf("]"), t.lastIndexOf("}"));
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) {} }
  throw { code: "invalid_json", text: t };
}
function apiSampler(conf) {
  function call(input, opts) {
    opts = opts || {};
    var msgs = [];
    (typeof input === "string" ? [{ role: "user", content: input }] : input).forEach(function (m) {
      var last = msgs[msgs.length - 1];
      if (last && last.role === m.role) last.content += "\n\n" + m.content; else msgs.push({ role: m.role, content: m.content });
    });
    return fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal: opts.signal,
      headers: { "content-type": "application/json", "x-api-key": conf.key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: conf.model || "claude-sonnet-5-5", max_tokens: 8000, messages: msgs })
    }).then(function (r) {
      if (!r.ok) throw { code: r.status === 401 || r.status === 403 ? "bad_key" : r.status === 429 ? "rate_limited" : "upstream_error", message: "HTTP " + r.status };
      return r.json();
    }, function (e) { throw { code: e && e.name === "AbortError" ? "cancelled" : "upstream_error" }; }).then(function (j) {
      var text = (j.content || []).filter(function (c) { return c.type === "text"; }).map(function (c) { return c.text; }).join("");
      if (!text) throw { code: "empty_completion" };
      if (opts.onText) opts.onText({ text: text, delta: text });
      return { text: text, truncated: j.stop_reason === "max_tokens" };
    });
  }
  call.json = function (input, opts) { return call(input, opts).then(function (r) { return looseJson(r.text); }); };
  return call;
}
function getSampler() { return getCap("sample").then(function (s) { if (s) return s; var c = aiConf(); return c.key ? apiSampler(c) : null; }); }
function errMsg(e) {
  var c = e && e.code;
  if (c === "bad_key") return "A chave da API foi recusada. Confira em Ajustes.";
  if (c === "not_granted" || c === "sampling_disabled") return "O Claude não foi autorizado nesta página.";
  if (c === "rate_limited") return "Muitos pedidos seguidos ou limite de uso atingido. Tente de novo daqui a pouco.";
  if (c === "cancelled") return "Interrompido.";
  if (c === "invalid_json") return "O Claude respondeu fora do formato. Tente de novo.";
  return "Não consegui falar com o Claude agora. Tente de novo.";
}
function runSample(key, input, done) {
  var cur = ui.out[key] = { text: "Pensando...", busy: true };
  refreshAll();
  getSampler().then(function (s) {
    if (!s) { cur.busy = false; cur.text = NO_AI; refreshAll(); return; }
    return s(input, { cache: false, onText: function (r) { cur.text = r.text; var e = $("out-" + key); if (e) e.textContent = r.text; } })
      .then(function (r) { cur.busy = false; cur.text = r.text; if (done) done(r.text); refreshAll(); });
  }).catch(function (e) { cur.busy = false; cur.text = (e && e.text ? e.text + "\n\n" : "") + errMsg(e); refreshAll(); });
}
function outBox(key) {
  var cur = ui.out[key]; if (!cur) return null;
  return h("div", null, [
    h("div", { class: "cl-out", id: "out-" + key, text: cur.text }),
    cur.busy ? null : h("div", { class: "row", style: "margin-top:8px" }, [h("button", { class: "btn sm", type: "button", text: "Copiar", onclick: function () { copyText(cur.text, function () { toast("Não consegui copiar. Selecione o texto."); }); } })])
  ]);
}
function saveFile(name, data) {
  getCap("downloads").then(function (d) {
    if (!d) {
      if (IN_CLAUDE) { toast("Download não disponível nesta visualização."); return; }
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: /\.csv$/.test(name) ? "text/csv" : "application/json" })); a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast("Arquivo salvo"); return;
    }
    return d.save({ filename: name, data: data }).then(function () { toast("Arquivo salvo"); }, function (e) {
      var c = e && e.code; if (c === "declined") return;
      toast(c === "rate_limited" ? "Espere um instante e tente de novo." : c === "host_unavailable" ? "Este app não salva arquivos. Abra no navegador." : "Não consegui salvar o arquivo.");
    });
  });
}

/* ---------- Simulado ---------- */
var EXAMDEF = {
  saa: { name: "AWS SAA-C03", pass: 72, doms: ["Segurança", "Resiliência", "Desempenho", "Custo"], ctx: "prova AWS Certified Solutions Architect Associate (SAA-C03): questões de cenário no estilo da prova, distribuídas pelos domínios com os pesos oficiais (segurança 30%, resiliência 26%, desempenho 24%, custo 20%)" },
  tfa: { name: "Terraform Associate", pass: 70, doms: ["Conceitos de IaC", "Terraform CLI e fluxo", "Configuração HCL", "Módulos e state", "HCP Terraform"], ctx: "prova HashiCorp Certified Terraform Associate (004)" },
  cka: { name: "CKA (teoria)", pass: 66, doms: ["Cluster e instalação", "Workloads e scheduling", "Serviços e rede", "Armazenamento", "Troubleshooting"], ctx: "conteúdo da prova CKA. A prova real é prática; aqui são questões conceituais e de comandos kubectl, com o comando certo entre as alternativas" },
  sd: { name: "Arquitetura e system design", pass: 70, doms: ["Escalabilidade", "Dados e consistência", "Mensageria", "Disponibilidade", "Trade-offs"], ctx: "entrevista sênior de system design: padrões (Saga, Outbox, CQRS), DDD, system design e trade-offs" }
};
function genSim(exam, n) {
  var def = EXAMDEF[exam], ctl = new AbortController();
  var sim = ui.sim = { exam: exam, n: n, qs: [], i: 0, ans: {}, phase: "gen", ctl: ctl, err: "" };
  render();
  getSampler().then(function (s) {
    if (!s) { sim.phase = "err"; sim.err = NO_AI; render(); return; }
    function batch() {
      if (ui.sim !== sim) return;
      var k = Math.min(10, n - sim.qs.length);
      if (k <= 0) { sim.phase = "run"; sim.end = Date.now() + n * 2 * 60000; render(); return; }
      var prev = sim.qs.map(function (q) { return "- " + q.q.slice(0, 80); }).join("\n");
      var p = "Crie " + k + " questões de múltipla escolha, em português do Brasil, para um simulado da " + def.ctx + ".\n" +
        "Domínios permitidos (use o nome exato no campo d): " + def.doms.join("; ") + ".\n" +
        "Nível de prova real: cenários concretos, uma única alternativa correta, distratores plausíveis. Varie a posição da correta.\n" +
        (prev ? "Não repita estes temas já usados:\n" + prev + "\n" : "") +
        'Responda só com um array JSON. Cada item: {"q": "enunciado", "o": ["A", "B", "C", "D"], "a": índice da correta de 0 a 3, "d": "domínio", "e": "explicação curta de por que a correta está certa e as outras não"}';
      var el = $("sim-gen"); if (el) el.textContent = "Gerando questões " + (sim.qs.length + 1) + " a " + (sim.qs.length + k) + " de " + n + "...";
      return s.json(p, { cache: false, signal: ctl.signal }).then(function (arr) {
        if (!Array.isArray(arr)) throw { code: "invalid_json" };
        arr.forEach(function (x) {
          if (!x || typeof x.q !== "string" || !Array.isArray(x.o) || x.o.length !== 4) return;
          var a = parseInt(x.a, 10); if (!(a >= 0 && a <= 3)) return;
          sim.qs.push({ q: String(x.q), o: x.o.map(String), a: a, d: def.doms.indexOf(x.d) >= 0 ? x.d : def.doms[0], e: String(x.e || "") });
        });
        if (sim.qs.length > n) sim.qs.length = n;
        return batch();
      });
    }
    return batch();
  }).catch(function (e) {
    if (ui.sim !== sim) return;
    if (sim.qs.length >= 5) { sim.n = sim.qs.length; sim.phase = "run"; sim.end = Date.now() + sim.n * 2 * 60000; toast("Simulado com " + sim.n + " questões (o resto falhou)"); }
    else { sim.phase = "err"; sim.err = errMsg(e); }
    render();
  });
}
function finishSim() {
  var sim = ui.sim; if (!sim || sim.phase !== "run") return;
  var by = {}, ok = 0;
  sim.qs.forEach(function (q, i) { var b = by[q.d] = by[q.d] || [0, 0]; b[1]++; if (sim.ans[i] === q.a) { b[0]++; ok++; } });
  sim.ok = ok; sim.by = by; sim.phase = "done";
  var prev = xp();
  state.sims.unshift({ d: ymd(), exam: sim.exam, n: sim.qs.length, ok: ok, by: by });
  if (state.sims.length > 40) state.sims.length = 40;
  persist(); afterGain(prev); render();
}
function simTick() {
  var sim = ui.sim; if (!sim || sim.phase !== "run") return;
  var left = sim.end - Date.now();
  if (left <= 0) { toast("Tempo esgotado"); finishSim(); return; }
  var e = $("sim-time"); if (e) e.textContent = mmss(left);
}
setInterval(simTick, 500);
function renderSimulado(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Simulado" }));
  var sim = ui.sim;
  if (!sim || sim.phase === "err") {
    root.appendChild(h("p", { class: "lead", text: "O Claude monta um simulado novo a cada vez, no estilo da prova, com 2 minutos por questão e nota por domínio. Complementa os simulados pagos, não substitui." }));
    if (sim && sim.err) root.appendChild(h("p", { class: "ms", text: sim.err }));
    var f = h("form", { class: "form" });
    var se = h("select", { "aria-label": "Prova" }); Object.keys(EXAMDEF).forEach(function (k) { se.appendChild(h("option", { value: k, text: EXAMDEF[k].name })); });
    se.value = ui.simExam || "saa";
    var sn = h("select", { "aria-label": "Número de questões" }); [10, 20, 30].forEach(function (k) { sn.appendChild(h("option", { value: String(k), text: k + " questões (" + k * 2 + " min)" })); });
    sn.value = String(ui.simN || 10);
    se.style.flex = sn.style.flex = "1 1 200px"; se.style.width = sn.style.width = "auto";
    f.appendChild(se); f.appendChild(sn); f.appendChild(h("button", { class: "btn solid", type: "submit", text: "Gerar simulado" }));
    f.addEventListener("submit", function (e) { e.preventDefault(); ui.simExam = se.value; ui.simN = parseInt(sn.value, 10); genSim(se.value, ui.simN); });
    root.appendChild(f);
    root.appendChild(h("p", { class: "muted small", text: "Questões geradas por IA podem ter erro. Na dúvida, confira na documentação oficial e anote numa carta." }));
  } else if (sim.phase === "gen") {
    root.appendChild(h("p", { class: "lead", id: "sim-gen", text: "Gerando as questões. Leva cerca de 1 minuto a cada 10." }));
    root.appendChild(h("button", { class: "btn", type: "button", text: "Cancelar", onclick: function () { sim.ctl.abort(); ui.sim = null; render(); } }));
  } else if (sim.phase === "run") {
    var q = sim.qs[sim.i], def = EXAMDEF[sim.exam];
    root.appendChild(h("div", { class: "row", style: "justify-content:space-between" }, [
      h("p", { class: "muted", style: "margin:0", text: def.name + " · questão " + (sim.i + 1) + " de " + sim.qs.length + " · " + q.d }),
      h("b", { class: "sim-time", id: "sim-time", text: mmss(sim.end - Date.now()) })
    ]));
    var box = h("div", { class: "card-study", style: "text-align:left;justify-items:stretch" }, [h("div", { class: "q", style: "max-width:none;font-size:1.15rem", text: q.q })]);
    var opts = h("div", { class: "stack", role: "radiogroup", "aria-label": "Alternativas" });
    q.o.forEach(function (o, j) {
      opts.appendChild(h("button", { class: "opt" + (sim.ans[sim.i] === j ? " on" : ""), type: "button", role: "radio", "aria-checked": sim.ans[sim.i] === j ? "true" : "false", onclick: function () { sim.ans[sim.i] = j; render(); } }, [h("b", { text: "ABCD"[j] + ") " }), o]));
    });
    box.appendChild(opts); root.appendChild(box);
    root.appendChild(h("div", { class: "row" }, [
      h("button", { class: "btn", type: "button", text: "Anterior", disabled: sim.i === 0 ? "disabled" : null, onclick: function () { sim.i--; render(); } }),
      sim.i < sim.qs.length - 1 ? h("button", { class: "btn solid", type: "button", text: "Próxima", onclick: function () { sim.i++; render(); } }) : null,
      h("button", { class: "btn" + (Object.keys(sim.ans).length === sim.qs.length ? " solid" : ""), type: "button", text: "Entregar (" + Object.keys(sim.ans).length + "/" + sim.qs.length + ")", onclick: finishSim })
    ]));
    var dots = h("div", { class: "qdots", "aria-label": "Ir para a questão" });
    sim.qs.forEach(function (x, i) { dots.appendChild(h("button", { type: "button", class: (sim.ans[i] != null ? "a" : "") + (i === sim.i ? " c" : ""), text: String(i + 1), onclick: function () { sim.i = i; render(); } })); });
    root.appendChild(dots);
  } else {
    var d2 = EXAMDEF[sim.exam], pct = Math.round(sim.ok / sim.qs.length * 100);
    root.appendChild(h("p", { class: "lead", text: d2.name + ": " + sim.ok + " de " + sim.qs.length + " (" + pct + "%). " + (pct >= d2.pass ? "Acima da linha de aprovação (" + d2.pass + "%)." : "Abaixo da linha de aprovação (" + d2.pass + "%). Foque nos domínios mais fracos.") }));
    root.appendChild(domBars(sim.by));
    var wrong = [];
    sim.qs.forEach(function (q, i) { if (sim.ans[i] !== q.a) wrong.push({ q: q, i: i }); });
    root.appendChild(h("div", { class: "row", style: "margin:16px 0" }, [
      wrong.length && !sim.carded ? h("button", { class: "btn solid", type: "button", text: "Criar " + wrong.length + " cartas com os erros", onclick: function () {
        wrong.forEach(function (w) { state.cards.push({ id: uid(), q: w.q.q.slice(0, 300), a: ("Resposta: " + w.q.o[w.q.a] + ". " + w.q.e).slice(0, 800), box: 0, due: ymd() }); });
        sim.carded = true; persist(); toast(wrong.length + " cartas na Revisão"); refreshAll();
      } }) : null,
      h("button", { class: "btn", type: "button", text: "Novo simulado", onclick: function () { ui.sim = null; render(); } })
    ]));
    if (wrong.length) {
      root.appendChild(h("h2", { class: "sec", text: "O que você errou" }));
      var ul = h("ul", { class: "clist" });
      wrong.forEach(function (w) {
        var mine = sim.ans[w.i];
        ul.appendChild(h("li", null, [h("div", { class: "t" }, [w.q.q,
          h("span", { text: "Sua resposta: " + (mine != null ? w.q.o[mine] : "em branco") }),
          h("span", { style: "color:var(--ok)", text: "Correta: " + w.q.o[w.q.a] }),
          h("span", { text: w.q.e })])]));
      });
      root.appendChild(ul);
    }
  }
  if (state.sims.length) {
    root.appendChild(h("h2", { class: "sec", text: "Histórico" }));
    var ul2 = h("ul", { class: "clist" });
    state.sims.slice(0, 12).forEach(function (s) {
      var dd = EXAMDEF[s.exam] || { name: s.exam, pass: 70 }, p = Math.round(s.ok / s.n * 100);
      ul2.appendChild(h("li", null, [h("div", { class: "t" }, [dd.name, h("span", { text: s.d.split("-").reverse().join("/") + " · " + s.ok + " de " + s.n })]), h("div", { class: "box", style: p >= dd.pass ? "color:var(--ok)" : "color:var(--warn)", text: p + "%" })]));
    });
    root.appendChild(ul2);
  }
}
function domBars(by) {
  var wrap = h("div", { class: "stack", style: "max-width:520px" });
  Object.keys(by).forEach(function (d) {
    var b = by[d], p = Math.round(b[0] / b[1] * 100);
    wrap.appendChild(h("div", null, [h("div", { class: "row small", style: "justify-content:space-between" }, [h("span", { text: d }), h("span", { class: "muted", text: b[0] + "/" + b[1] + " · " + p + "%" })]),
      h("div", { class: "rbar" }, [h("i", { style: "width:" + p + "%" + (p < 60 ? ";background:var(--warn);box-shadow:none" : "") })])]));
  });
  return wrap;
}

/* ---------- Agenda (.csv e Google Agenda) ---------- */
function nextMonday() { var d = new Date(); var k = (8 - d.getDay()) % 7 || 7; d.setDate(d.getDate() + k); return ymd(d); }
function weekPlan(w, start, hour) {
  var nDays = w.items.filter(function (i) { return !i.en; }).length, map = nDays === 3 ? [0, 5, 6] : [0, 2, 4, 5, 6];
  var hh = parseInt(hour.split(":")[0], 10) || 20, mm = parseInt(hour.split(":")[1], 10) || 0, di = 0;
  return w.items.map(function (it) {
    var off = it.en ? 1 : (map[di++] != null ? map[di - 1] : di), d = new Date(start + "T00:00:00");
    d.setDate(d.getDate() + off);
    var weekend = d.getDay() === 0 || d.getDay() === 6;
    d.setHours(weekend ? 9 : hh, weekend ? 0 : mm, 0, 0);
    return { it: it, s: d, e: new Date(d.getTime() + it.min * 60000) };
  });
}
function gcalStamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00"; }
function gcalLink(ev, w) { return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Órbita: " + w.title + " (" + ev.it.label + ")") + "&dates=" + gcalStamp(ev.s) + "/" + gcalStamp(ev.e) + "&details=" + encodeURIComponent(ev.it.text); }
function csvWeek(plan, w) {
  function q(v) { return '"' + String(v).replace(/"/g, '""') + '"'; }
  function dt(d) { return pad(d.getMonth() + 1) + "/" + pad(d.getDate()) + "/" + d.getFullYear(); }
  function tm(d) { var hr = d.getHours(), ap = hr >= 12 ? "PM" : "AM"; hr = hr % 12 || 12; return pad(hr) + ":" + pad(d.getMinutes()) + " " + ap; }
  var rows = ["Subject,Start Date,Start Time,End Date,End Time,Description"];
  plan.forEach(function (ev) { rows.push([q("Órbita: " + w.title + " (" + ev.it.label + ")"), dt(ev.s), tm(ev.s), dt(ev.e), tm(ev.e), q(ev.it.text)].join(",")); });
  return rows.join("\r\n");
}
function weekTools(w) {
  var st = ui.agStart[w.id] || { d: nextMonday(), t: "20:00" };
  var d = h("details", { class: "apoio wk-ag", id: "ag-" + w.id },[h("summary", { text: "Levar esta semana para a agenda" })]);
  var di = h("input", { type: "date", "aria-label": "Segunda-feira da semana" }); di.value = st.d;
  var ti = h("input", { type: "time", "aria-label": "Horário das sessões de dia de semana" }); ti.value = st.t;
  function upd() { ui.agStart[w.id] = { d: di.value || nextMonday(), t: ti.value || "20:00" }; refreshAll(); }
  di.addEventListener("change", upd); ti.addEventListener("change", upd);
  var plan = weekPlan(w, st.d, st.t), DN = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  d.appendChild(h("p", { class: "small muted", text: "Estudo e revisão nos dias de semana no horário escolhido; prática no sábado e revisão no domingo às 9h. O .csv entra no Google Agenda (Configurações > Importar) e no Outlook." }));
  d.appendChild(h("div", { class: "form" }, [h("label", { class: "field", style: "margin:0;flex:1 1 160px" }, [h("span", { class: "small muted", text: "Começa na segunda" }), di]), h("label", { class: "field", style: "margin:0;flex:1 1 120px" }, [h("span", { class: "small muted", text: "Horário" }), ti])]));
  d.appendChild(h("div", { class: "row" }, [h("button", { class: "btn sm solid", type: "button", text: "Baixar agenda da semana (.csv)", onclick: function () { saveFile("orbita-semana-" + w.id + ".csv", csvWeek(plan, w)); } })]));
  var lk = h("div", { class: "links" });
  plan.forEach(function (ev) { lk.appendChild(h("a", { class: "lk", href: gcalLink(ev, w), target: "_blank", rel: "noopener noreferrer", text: DN[ev.s.getDay()] + " " + pad(ev.s.getDate()) + "/" + pad(ev.s.getMonth() + 1) + " " + pad(ev.s.getHours()) + "h · " + ev.it.label })); });
  d.appendChild(h("p", { class: "small muted", style: "margin:10px 0 0", text: "Ou uma sessão por vez no Google Agenda:" }));
  d.appendChild(lk);
  return d;
}

/* ---------- Ritmo e resumo da semana ---------- */
function startDate() { if (state.start) return state.start; var ds = Object.keys(state.at).map(function (k) { return state.at[k]; }).sort(); return ds[0] || null; }
function pace() {
  var s = startDate(), t = todayDay(); if (!s || !t) return null;
  var expected = Math.floor(-daysTo(s) * (state.perWeek || 5) / 7) + 1;
  return { diff: t.n - expected, day: t.n, start: s };
}
function weekStats() {
  var m = 0, t = 0, r = 0, done = [], from = addDays(-6);
  for (var i = 0; i < 7; i++) { var l = state.log[addDays(-i)] || {}; m += l.m || 0; t += l.t || 0; r += l.r || 0; }
  Object.keys(state.at).forEach(function (id) { if (state.at[id] >= from && TASKS[id]) done.push(TASKS[id]); });
  var sims = state.sims.filter(function (s) { return s.d >= from; });
  return { m: m, t: t, r: r, done: done, sims: sims };
}
function paceBox() {
  var p = pace(); if (!p) return null;
  var box = h("div", { class: "pace" + (p.diff < 0 ? " late" : "") });
  var since = p.start.split("-").reverse().join("/");
  box.appendChild(h("b", { text: p.diff === 0 ? "No ritmo do plano." : p.diff > 0 ? "Adiantado " + p.diff + (p.diff === 1 ? " dia." : " dias.") : "Atrasado " + (-p.diff) + (p.diff === -1 ? " dia de estudo." : " dias de estudo.") }));
  box.appendChild(h("span", { class: "small muted", text: " Início em " + since + ", " + (state.perWeek || 5) + " dias de estudo por semana. Ajuste em Ajustes." }));
  if (p.diff < 0) {
    box.appendChild(h("div", { class: "row", style: "margin-top:8px" }, [h("button", { class: "btn sm solid", type: "button", text: "Plano de recuperação com o Claude", disabled: ui.out.pace && ui.out.pace.busy ? "disabled" : null, onclick: function () {
      var rest = [];
      PLAN.slice(p.day - 1, p.day + 14).forEach(function (d) { d.items.forEach(function (it) { if (!state.done[it.id]) rest.push(it.label + " (" + d.b.p.short + ", " + it.min + " min): " + it.text.slice(0, 140)); }); });
      runSample("pace", "Estou " + (-p.diff) + " dia(s) de estudo atrasado no meu plano de 365 dias (estudo " + (state.perWeek || 5) + " dias por semana). Estes são os próximos dias pendentes:\n" + rest.join("\n") + "\n\nMonte um plano curto para recuperar o atraso em 2 a 4 semanas sem aumentar muito as horas: o que juntar, o que pular sem perda real (diga por quê), o que nunca pular (práticas e simulados) e a ordem. Português do Brasil, direto, no máximo 200 palavras, sem markdown pesado.");
    } })]));
    var ob = outBox("pace"); if (ob) box.appendChild(ob);
  }
  return box;
}
function weekSummary(root) {
  var s = weekStats();
  root.appendChild(h("h2", { class: "sec", text: "Resumo da semana" }));
  var dl = h("dl", { class: "facts", style: "max-width:460px" });
  [["Foco nos últimos 7 dias", fmtMin(s.m)], ["Tarefas concluídas", String(s.t)], ["Cartas revisadas", String(s.r)], ["Simulados", s.sims.length ? s.sims.map(function (x) { return Math.round(x.ok / x.n * 100) + "%"; }).join(", ") : "nenhum"]].forEach(function (f) {
    dl.appendChild(h("div", null, [h("dt", { text: f[0] }), h("dd", { text: f[1] })]));
  });
  root.appendChild(dl);
  root.appendChild(h("div", { class: "row", style: "margin-top:12px" }, [h("button", { class: "btn solid", type: "button", text: "Gerar post para o LinkedIn", disabled: (ui.out.post && ui.out.post.busy) || !s.done.length ? "disabled" : null, onclick: function () {
    var items = s.done.slice(0, 15).map(function (t) { return "- " + t.x.p.short + ", " + t.x.w.title + ": " + t.it.text.slice(0, 160); }).join("\n");
    runSample("post", "Escreva um post de LinkedIn em português do Brasil, em primeira pessoa, sobre a minha semana de estudos.\nO que fiz nesta semana:\n" + items + "\nNúmeros: " + fmtMin(s.m) + " de foco, " + s.t + " tarefas, " + s.r + " cartas revisadas.\nRegras: 120 a 180 palavras; comece com uma frase concreta sobre algo que aprendi ou errei, não com clichê; um aprendizado específico e útil para outros devs; tom de conversa, sem autopromoção; sem emoji, sem hashtags em excesso (no máximo 3 no fim), sem travessão; termine com uma pergunta simples para os leitores. Devolva só o texto do post.");
  } })]));
  if (!s.done.length) root.appendChild(h("p", { class: "muted small", text: "Conclua tarefas nesta semana para gerar o post." }));
  var ob = outBox("post"); if (ob) root.appendChild(ob);
}

/* ---------- Entrevista em inglês ---------- */
var EN_TOPICS = ["Design a URL shortener", "Design a rate limiter", "Design a notification system", "Walk me through the architecture of your B2B order platform", "Tell me about a hard architecture decision you made and its trade-offs"];
var DICT = null, dictOn = false;
function webDictation() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR || IN_CLAUDE) return null;
  var rec = null, fin = [], st = [];
  function emit(s2) { st.forEach(function (f) { f({ state: s2 }); }); }
  return {
    onFinal: function (f) { fin.push(f); }, onState: function (f) { st.push(f); },
    start: function () {
      try { rec = new SR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = false;
        rec.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { var t = e.results[i][0].transcript; fin.forEach(function (f) { f({ text: t }); }); } };
        rec.onend = function () { emit("idle"); }; rec.onerror = function () { emit("idle"); };
        rec.start(); emit("listening"); return Promise.resolve();
      } catch (e) { return Promise.reject({ code: "unavailable" }); }
    },
    stop: function () { if (rec) rec.stop(); return Promise.resolve(); }
  };
}
getCap("dictation").then(function (d) {
  d = d || webDictation(); if (!d) return; DICT = d;
  d.onFinal(function (r) { var ta = $("en-msg"); if (ta && r.text) { ta.value = (ta.value ? ta.value + " " : "") + r.text; } });
  d.onState(function (r) { dictOn = r.state === "listening"; var b = $("en-mic"); if (b) b.textContent = dictOn ? "Parar de falar" : "Falar"; });
  if (curTab() === "ingles") refreshAll();
});
function enRules(topic) { return "You are a friendly senior software engineer running a system design interview in English with a Brazilian developer who is practicing English (intermediate level). Topic: " + topic + ". Ask ONE question at a time. Keep each message under 80 words. React briefly to the answer, then go deeper: requirements, estimates, API, data model, scaling, trade-offs. Do not correct the candidate's English during the interview. Plain text, no markdown."; }
function enSend(text) {
  var en = ui.en; if (!en || en.busy) return;
  if (text) en.turns.push({ role: "user", content: text });
  en.busy = true; en.live = "Thinking..."; refreshAll();
  getSampler().then(function (s) {
    if (!s) { en.busy = false; en.live = ""; en.err = NO_AI; refreshAll(); return; }
    var input = [{ role: "user", content: enRules(en.topic) + (en.turns.length ? "" : "\nStart now with a one-line greeting and your first question.") }].concat(en.turns);
    return s(input, { cache: false, modelTier: "quick", onText: function (r) { en.live = r.text; var e = $("en-live"); if (e) e.textContent = r.text; } }).then(function (r) {
      en.busy = false; en.live = ""; en.turns.push({ role: "assistant", content: r.text }); refreshAll();
    });
  }).catch(function (e) { en.busy = false; en.live = ""; en.err = errMsg(e); refreshAll(); });
}
function enSection(root) {
  root.appendChild(h("h2", { class: "sec", text: "Entrevista em inglês com o Claude" }));
  var en = ui.en;
  if (!en) {
    root.appendChild(h("p", { class: "muted", style: "max-width:62ch", text: "O Claude faz o papel do entrevistador, uma pergunta por vez. Responda escrevendo ou falando. No fim, ele corrige o seu inglês em português." }));
    var sel = h("select", { "aria-label": "Tema da entrevista", style: "max-width:460px" });
    EN_TOPICS.forEach(function (t) { sel.appendChild(h("option", { value: t, text: t })); });
    root.appendChild(h("div", { class: "form" }, [sel, h("button", { class: "btn solid", type: "button", text: "Começar entrevista", onclick: function () { ui.en = { topic: sel.value, turns: [], busy: false, live: "" }; delete ui.out.enfb; enSend(""); } })]));
    return;
  }
  var chat = h("div", { class: "chat" });
  en.turns.forEach(function (t) {
    var me = t.role === "user";
    chat.appendChild(h("div", { class: "msg" + (me ? " me" : "") }, [h("small", { text: me ? "Você" : "Entrevistador" }), h("div", { text: t.content }),
      me ? null : h("button", { class: "acts-link", type: "button", text: "Ouvir", onclick: function () { speakText(t.content, "en"); } })]));
  });
  if (en.busy) chat.appendChild(h("div", { class: "msg" }, [h("small", { text: "Entrevistador" }), h("div", { id: "en-live", text: en.live || "Thinking..." })]));
  root.appendChild(chat);
  if (en.err) root.appendChild(h("p", { class: "ms", text: en.err }));
  var ta = h("textarea", { id: "en-msg", class: "nota", rows: "3", placeholder: "Your answer, in English...", maxlength: "2000" });
  ta.value = en.draft || ""; ta.addEventListener("input", function () { en.draft = ta.value; });
  root.appendChild(ta);
  var row = h("div", { class: "row", style: "margin-top:8px" }, [
    h("button", { class: "btn solid", type: "button", text: "Enviar", disabled: en.busy ? "disabled" : null, onclick: function () { var v = ($("en-msg").value || "").trim(); if (!v) return; en.draft = ""; en.err = ""; enSend(v); } })
  ]);
  if (DICT) row.appendChild(h("button", { class: "btn", type: "button", id: "en-mic", text: dictOn ? "Parar de falar" : "Falar", onclick: function () {
    if (dictOn) { DICT.stop().catch(function () {}); return; }
    DICT.start().catch(function (e) { if (e && e.code === "not_granted") { DICT = null; refreshAll(); } });
  } }));
  row.appendChild(h("button", { class: "btn", type: "button", text: "Encerrar e corrigir meu inglês", disabled: en.busy || en.turns.length < 3 || (ui.out.enfb && ui.out.enfb.busy) ? "disabled" : null, onclick: function () {
    var tr = en.turns.map(function (t) { return (t.role === "user" ? "CANDIDATE: " : "INTERVIEWER: ") + t.content; }).join("\n\n");
    runSample("enfb", "Abaixo está uma entrevista de system design em inglês (tema: " + en.topic + "). O candidato é um dev brasileiro praticando inglês. Em português do Brasil, avalie só as falas do candidato:\n1) nota de 1 a 10 para clareza e outra para correção;\n2) até 8 correções no formato: você disse → melhor dizer (por quê);\n3) 5 expressões úteis para entrevistas de system design, com exemplo;\n4) um ponto técnico que faltou na resposta.\nSem markdown pesado.\n\n" + tr.slice(-20000));
  } }));
  row.appendChild(h("button", { class: "btn sm", type: "button", text: "Nova entrevista", onclick: function () { ui.en = null; delete ui.out.enfb; refreshAll(); } }));
  root.appendChild(row);
  var ob = outBox("enfb"); if (ob) { root.appendChild(h("h2", { class: "sec", text: "Correção" })); root.appendChild(ob); }
}

/* ---------- Ajustes ---------- */
var DEFAULT_CTX = "sou desenvolvedor full stack (Node/NestJS, C#/.NET, React, PostgreSQL, Docker), com cerca de 2 anos de experiência, seguindo um plano de 365 dias de estudo: trilha base de engenharia e cloud intercalada com módulos de temas atuais. Projeto-âncora: mini-plataforma B2B de pedidos.";
function profileCtx() { return (state.profile && state.profile.ctx || "").trim() || DEFAULT_CTX; }
var INSTALL = null;
addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); INSTALL = e; renderRank(); if (curTab() === "ajustes") refreshAll(); });
function installApp() { if (!INSTALL) return; INSTALL.prompt(); INSTALL.userChoice.then(function () { INSTALL = null; renderRank(); refreshAll(); }); }
function renderAjustes(root) {
  root.appendChild(h("h1", { class: "page-h", text: "Ajustes" }));
  root.appendChild(h("p", { class: "lead", text: "Seu perfil, a conexão com o Claude, o backup e as suas listas." }));
  var g = h("div", { class: "cols2" });
  var pf = h("section", { class: "panel" }, [h("h2", { text: "Perfil" })]);
  var nm = h("input", { type: "text", id: "pf-name", maxlength: "40", placeholder: "Como quer ser chamado" }); nm.value = state.profile.name || "";
  nm.addEventListener("change", function () { state.profile.name = nm.value.trim(); persist(); toast("Salvo"); });
  var cx = h("textarea", { id: "pf-ctx", rows: "4", maxlength: "800", placeholder: DEFAULT_CTX }); cx.value = state.profile.ctx || "";
  cx.addEventListener("change", function () { state.profile.ctx = cx.value.trim(); persist(); toast("Salvo"); });
  pf.appendChild(h("label", { class: "field", for: "pf-name" }, [h("span", { text: "Nome" })])); pf.appendChild(nm);
  var pw = h("select", { id: "pf-week", "aria-label": "Dias de estudo por semana" });
  [3, 4, 5, 6, 7].forEach(function (n) { pw.appendChild(h("option", { value: String(n), text: n + " dias por semana" })); });
  pw.value = String(state.perWeek || 5);
  pw.addEventListener("change", function () { state.perWeek = parseInt(pw.value, 10) || 5; persist(); toast("Salvo"); });
  pf.appendChild(h("label", { class: "field", for: "pf-week", style: "margin-top:14px" }, [h("span", { text: "Ritmo (usado no aviso de atraso e na data prevista do Dia " + YEAR + ")" })])); pf.appendChild(pw);
  pf.appendChild(h("label", { class: "field", for: "pf-ctx", style: "margin-top:14px" }, [h("span", { text: "Sobre você (vai junto em todo pedido ao Claude)" })])); pf.appendChild(cx);
  g.appendChild(pf);
  var ai = h("section", { class: "panel" }, [h("h2", { text: "Claude" })]);
  if (IN_CLAUDE) ai.appendChild(h("p", { class: "muted", text: "Você está no claude.ai: o Claude responde com a sua conta, sem configurar nada. O progresso também é salvo na sua conta." }));
  else {
    var conf = aiConf();
    ai.appendChild(h("p", { class: "muted small", text: "Fora do claude.ai, as funções de IA (simulado, entrevista, cartas, explicações) usam uma chave da API da Anthropic. A chave fica só neste navegador, não entra no backup e só é enviada para api.anthropic.com. O uso é cobrado na sua conta da API." }));
    var key = h("input", { type: "password", id: "ai-key", autocomplete: "off", placeholder: "sk-ant-...", spellcheck: "false" }); key.value = conf.key || "";
    var md = h("select", { id: "ai-model", "aria-label": "Modelo" });
    [["claude-sonnet-5-5", "Sonnet 5.5 (equilibrado)"], ["claude-haiku-5-5", "Haiku 5.5 (rápido e barato)"], ["claude-opus-5-5", "Opus 5.5 (mais capaz)"]].forEach(function (m) { md.appendChild(h("option", { value: m[0], text: m[1] })); });
    md.value = conf.model || "claude-sonnet-5-5";
    ai.appendChild(h("label", { class: "field", for: "ai-key" }, [h("span", { text: "Chave da API" })])); ai.appendChild(key);
    ai.appendChild(h("label", { class: "field", for: "ai-model", style: "margin-top:14px" }, [h("span", { text: "Modelo" })])); ai.appendChild(md);
    ai.appendChild(h("div", { class: "row", style: "margin-top:14px" }, [
      h("button", { class: "btn solid", type: "button", text: "Salvar e testar", onclick: function () {
        try { localStorage.setItem("orbita-ai", JSON.stringify({ key: key.value.trim(), model: md.value })); } catch (e) {}
        runSample("aitest", "Responda só: Conexão ok.");
      } }),
      h("button", { class: "btn", type: "button", text: "Remover chave", onclick: function () { try { localStorage.removeItem("orbita-ai"); } catch (e) {} delete ui.out.aitest; toast("Chave removida"); refreshAll(); } }),
      h("a", { class: "lk", href: "https://console.anthropic.com/settings/keys", target: "_blank", rel: "noopener noreferrer", text: "Criar uma chave" })
    ]));
    var ob = outBox("aitest"); if (ob) ai.appendChild(ob);
  }
  g.appendChild(ai);
  root.appendChild(g);
  if (!IN_CLAUDE) {
    var inst = h("section", { class: "panel", style: "margin-top:20px" }, [h("h2", { text: "Usar como app" }),
      h("p", { class: "muted small", text: matchMedia("(display-mode: standalone)").matches ? "Você já está usando o Órbita como app." : "No Chrome ou Edge, instale pelo botão abaixo ou pelo ícone na barra de endereço. No celular, use Adicionar à tela inicial. Funciona offline." })]);
    if (INSTALL) inst.appendChild(h("button", { class: "btn solid", type: "button", text: "Instalar o Órbita", onclick: installApp }));
    root.appendChild(inst);
  }
  var bk = h("section", { class: "panel", style: "margin-top:20px" }); backupSection(bk); root.appendChild(bk);
  renderListas(root);
}

/* ---------- Backup ---------- */
function backupSection(root) {
  root.appendChild(h("h2", { class: "sec", text: "Backup do progresso" }));
  root.appendChild(h("p", { class: "muted small", style: "max-width:62ch", text: "Seu progresso já é salvo neste navegador e na sua conta. O backup é uma cópia em arquivo para guardar ou levar para outro lugar." }));
  var fi = h("input", { type: "file", accept: ".json,application/json", id: "bk-file", style: "display:none" });
  fi.addEventListener("change", function () {
    var f = fi.files && fi.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try { var o = JSON.parse(String(rd.result)), st = o && o.state ? o.state : o; if (!st || typeof st.done !== "object") throw 0; ui.restore = { st: st, at: o.at || "" }; }
      catch (e) { toast("Arquivo inválido. Use um backup do Órbita."); }
      refreshAll();
    };
    rd.readAsText(f);
  });
  root.appendChild(fi);
  root.appendChild(h("div", { class: "row" }, [
    h("button", { class: "btn solid", type: "button", text: "Baixar backup (.json)", onclick: function () { saveFile("orbita-backup-" + ymd() + ".json", JSON.stringify({ app: "orbita", v: 2, at: new Date().toISOString(), state: snapshot() }, null, 1)); } }),
    h("button", { class: "btn", type: "button", text: "Restaurar de um arquivo", onclick: function () { fi.click(); } })
  ]));
  if (ui.restore) {
    var r = ui.restore, n = Object.keys(r.st.done || {}).length;
    root.appendChild(h("div", { class: "pace late", style: "margin-top:12px" }, [
      h("b", { text: "Restaurar este backup?" }),
      h("span", { class: "small muted", text: " " + n + " tarefas concluídas" + (r.at ? ", salvo em " + new Date(r.at).toLocaleString("pt-BR") : "") + ". O progresso atual será substituído." }),
      h("div", { class: "row", style: "margin-top:8px" }, [
        h("button", { class: "btn sm warn", type: "button", text: "Substituir pelo backup", onclick: function () { state = norm(r.st); ui.restore = null; persist(); buildPlan(); toast("Backup restaurado"); render(); } }),
        h("button", { class: "btn sm", type: "button", text: "Cancelar", onclick: function () { ui.restore = null; refreshAll(); } })
      ])
    ]));
  }
  root.appendChild(h("h2", { class: "sec", text: "Início da trilha" }));
  root.appendChild(h("p", { class: "muted small", text: "Usada para medir se você está no ritmo. Sem data, vale o dia da primeira tarefa concluída." }));
  var sd = h("input", { type: "date", "aria-label": "Data de início da trilha", style: "max-width:220px" }); sd.value = state.start || startDate() || "";
  sd.addEventListener("change", function () { state.start = sd.value || ""; persist(); toast("Data de início salva"); });
  root.appendChild(sd);
}

/* ---------- render ---------- */
function render() {
  renderNav(); renderRank();
  var root = $("view"); root.textContent = "";
  document.body.classList.toggle("hide-done", state.hide && curTab() === "trilha");
  var t = curTab();
  if (t === "painel") renderPainel(root);
  else if (t === "trilha") renderTrilha(root);
  else if (t === "foco") renderFoco(root);
  else if (t === "revisao") renderRevisao(root);
  else if (t === "simulado") renderSimulado(root);
  else if (t === "ingles") renderIngles(root);
  else if (t === "biblioteca") renderBiblioteca(root);
  else renderAjustes(root);
}
function refreshAll() {
  var open = {};
  document.querySelectorAll("#view details[id]").forEach(function (d) { open[d.id] = d.open; });
  var y = window.scrollY;
  render();
  document.querySelectorAll("#view details[id]").forEach(function (d) { if (open[d.id] != null) d.open = open[d.id]; });
  window.scrollTo(0, y);
}
addEventListener("hashchange", function () { ui.seenTrilha = false; render(); window.scrollTo(0, 0); });
var rz; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (curTab() === "painel") drawMap(); }, 200); });

try {
  var tr = JSON.parse(localStorage.getItem("orbita-timer"));
  if (tr) { T.mode = tr.mode || "foco"; T.dur = tr.dur || T.dur; T.run = !!tr.run; T.end = tr.end || 0; T.left = tr.left; ui.focusTask = tr.task || null; }
} catch (e) {}
if (typeof T.left !== "number" || T.left <= 0) T.left = T.dur[T.mode] * 60000;
if (T.run && Date.now() >= T.end) complete(true);
buildPlan();
render();

/* ---------- sincronização opcional (privada por pessoa) ---------- */
(function () {
  if (!window.claude || !window.claude.use) return;
  Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (r) {
    var db = r[0], user = r[1];
    if (!db || !user) return null;
    return user.id().then(function (id) {
      if (!id) return null;
      var ref = db.collection("data/users/" + id).doc("progress-v2");
      return ref.get().then(function (snap) {
        dbDoc = ref;
        if (snap.exists) {
          var rem = snap.data() || {}, rt = rem.t || 0;
          if (rt > state.t) { state = norm(rem); state.t = rt; buildPlan(); try { localStorage.setItem(KEY, JSON.stringify(snapshot())); } catch (e) {} refreshAll(); }
          else if (state.t > rt) persist();
        } else if (Object.keys(state.done).length || state.custom.length || state.cards.length) persist();
      });
    });
  }).catch(function () {});
})();


/* ---------- tema e app instalável ---------- */
function isLight() { var t = document.documentElement.getAttribute("data-theme"); return t ? t === "light" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches); }
(function () {
  function re() { if (window.__sky) window.__sky(); }
  try { matchMedia("(prefers-color-scheme: light)").addEventListener("change", re); } catch (e) {}
  try { new MutationObserver(re).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); } catch (e) {}
  if (IN_CLAUDE || !("serviceWorker" in navigator) || !(location.protocol === "https:" || location.hostname === "localhost")) return;
  var m = document.createElement("link"); m.rel = "manifest"; m.href = "manifest.webmanifest"; document.head.appendChild(m);
  navigator.serviceWorker.register("sw.js").catch(function () {});
})();
/* ---------- tema claro/escuro ---------- */
function getTheme() { try { return localStorage.getItem("orbita-theme") || "auto"; } catch (e) { return "auto"; } }
function applyTheme(t) {
  if (t === "auto") { if (!IN_CLAUDE) document.documentElement.removeAttribute("data-theme"); }
  else document.documentElement.setAttribute("data-theme", t);
}
function themeCtl(cls) {
  var cur = getTheme(), w = h("div", { class: cls, role: "group", "aria-label": "Tema" });
  [["auto", "Auto"], ["light", "Claro"], ["dark", "Escuro"]].forEach(function (x) {
    w.appendChild(h("button", { type: "button", "aria-pressed": cur === x[0] ? "true" : "false", text: x[1], onclick: function () {
      try { localStorage.setItem("orbita-theme", x[0]); } catch (e) {}
      applyTheme(x[0]); renderRank(); fillThemeM();
    } }));
  });
  return w;
}
function fillThemeM() { var m = $("theme-m"); if (!m) return; m.replaceWith(themeCtl("theme-m")); document.querySelector(".theme-m").id = "theme-m"; }
applyTheme(getTheme());
fillThemeM();
