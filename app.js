"use strict";

const page = document.querySelector("#app");
const dialog = document.querySelector("#dialog");
const status = document.querySelector("#status");
const filePicker = document.querySelector("#package");
const keyPrefix = "itgk.practice.v1.";
const bank = globalThis.LocalExamBank ?? {pdfs: [], questions: {}};
const urls = new Map();
const examById = Object.fromEntries(Exams.map(exam => [exam.id, exam]));
const official = Exams.flatMap(e => e.questions.map(q => ({...q, ...SourceText[q.id], ...Verified[q.id], ...bank.questions[q.id], ...Readable[q.id]})));
const byId = new Map([...official, ...Practice].map(q => [q.id, q]));
const runs = new Map();
let active, toastTimer, pdfShown;
let view = "home";
let saving = true;

const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = value => new Intl.NumberFormat("nb-NO",{maximumFractionDigits:2}).format(value);
const btn = (label,action,style="secondary",attrs="") =>
  `<button class="${style}" type="button" data-action="${action}" ${attrs}>${esc(label)}</button>`;
const link = (label,url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
const code = value => `<pre class="code-block"><code>${esc(value)}</code></pre>`;
const mode = run => run.mode === "exam" ? "Eksamensmodus" : "Øvingsmodus";
const list = run => run.ids.map(id => ({...byId.get(id), points:run.weights?.[id] ?? byId.get(id).points}));
const current = () => list(active)[active.index];
const result = run => Core.summarize(list(run),run.answers,run.scores);
const hasAnswer = (q,run=active) => Core.attempted(run.answers[q.id]);
const pdf = (exam,kind,p) => {
  if (!exam) return "";
  const key = `${exam.id}-${kind}`;
  const base = urls.get(key) ?? (bank.pdfs.includes(exam.id) ? "local/" + key + ".pdf" : "");
  return base && p ? base+"#page="+p+"&view=FitH" : base;
};

function tell(message) {
  status.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{status.textContent="";},3600);
}
function save(run=active) {
  runs.set(run.id,run);
  if (saving) {
    try { localStorage.setItem(keyPrefix+run.id,JSON.stringify(run)); }
    catch { saving=false; tell("Nettleseren kunne ikke lagre. Behold fanen åpen for å fortsette."); }
  }
}
try {
  for (const key of Object.keys(localStorage).filter(key=>key.startsWith(keyPrefix))) {
    let run;
    try { run=JSON.parse(localStorage.getItem(key)); } catch { continue; }
    if (!run?.id || typeof run.title!=="string" || !Array.isArray(run.ids) ||
        !run.ids.length) continue;
    for (const question of run.generated ?? []) {
      if (typeof question?.id === "string" && question.id.startsWith("ai-") && !byId.has(question.id)) byId.set(question.id,question);
    }
    if (!run.ids.every(id=>byId.has(id))) continue;
    if (!run.submitted && run.deadline && Date.now()>=run.deadline) {
      run.submitted=run.deadline;
      save(run);
    } else runs.set(run.id,run);
  }
} catch { saving=false; }

function show(next) {
  view=next;
  document.querySelectorAll("nav button").forEach(button=>{
    if (button.dataset.action===next) button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  });
  ({home,topics,format,"new-exam":newExam,syllabus,ai:aiPage,exam:examView,result:resultView}[next])();
  page.focus();
}

function home() {
  const cards=Exams.map((e,i)=>{
    const auto=e.questions.filter(q=>!["manual","code"].includes(byId.get(q.id).type)).length;
    return `<article class="card ${i===0?"featured":""}"><div>
      <span class="tag ${i<3?"blue":""}">${esc(e.date)}</span><h3>${esc(e.title)}</h3></div>
      <div class="card-stats"><span>${e.questions.length} oppgaver</span><span>${fmt(Core.total(e.questions))} råpoeng</span></div>
      <p class="small muted">${auto?auto+" med autoretting":"Egenvurdering mot PDF"}</p>
      <div class="actions">${btn("Velg modus","open-exam","secondary",`data-id="${e.id}"`)}</div></article>`;
  }).join("");
  const history=[...runs.values()].sort((a,b)=>(b.submitted??b.started)-(a.submitted??a.started));
  const attempts=history.map(run=>{
    const score=result(run);
    const state=run.submitted ? `Levert · ${fmt(score.earned)} av ${fmt(score.max)} poeng${score.pending?" · uvurderte svar":""}`
      : `Påbegynt · ${score.answered}/${run.ids.length} besvart`;
    const date=new Intl.DateTimeFormat("nb-NO",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(run.submitted??run.started);
    return `<li><div><strong>${esc(run.title)}</strong><div class="small muted">${state} · ${date}</div></div>
      ${btn(run.submitted?"Se resultat":"Fortsett","resume","secondary",`data-id="${esc(run.id)}"`)}</li>`;
  }).join("");
  page.innerHTML=`<section class="hero"><div><div class="overline">TDT4110 · Python</div><h1>Øv til ITGK-eksamen</h1>
    <p>Ta tidligere eksamener med tidtaking, eller sett sammen en økt for temaene du vil trene på.</p>
    <div class="hero-actions">${btn("Lag ny prøveeksamen","new-exam","primary")}${btn("Lag temasett","topics")}</div></div>
    <div class="hero-data"><strong>Format fra uke 45</strong><div>70 % automatisk · 30 % manuelt</div>
      <div class="hero-bar" aria-hidden="true"><span></span><span></span></div><small>Høst 2026 · 4 timer</small></div></section>
    <p class="small muted bank-count">${Practice.length} egenlagde oppgaver og varianter · 12 temaer · nye sett hver gang</p>
    ${attempts?`<section class="block"><div class="section-head"><h2>Mine forsøk</h2></div><div class="panel"><ul class="attempt-list">${attempts}</ul></div></section>`:""}
    <section class="block"><div class="section-head"><div><h2>Tidligere eksamener</h2>
      <p class="small muted">${Exams.filter(e=>pdf(e,"question")).length} av ${Exams.length} sett har tilkoblede oppgave-PDF-er.</p></div>
    ${btn("Koble til eksamenspakke","attach")}</div><div class="tiles">${cards}</div></section>
    ${saving?"":'<p class="notice block">Lagring er utilgjengelig. Behold fanen åpen for å fortsette.</p>'}`;
}
function topics() {
  const fields=Topics.map((topic,i)=>`<label class="checkbox"><input type="checkbox" name="topic" value="${i}">${esc(topic)}</label>`).join("");
  page.innerHTML=`<section class="heading"><div class="overline">Tematrening</div><h1>Lag ditt eget sett</h1>
    <p class="muted">Velg ett eller flere temaer. Oppgaver du nylig har fått, prioriteres lavere.</p></section>
    <form class="panel" id="topic-form"><fieldset><legend>Temaer</legend><div class="form-grid">${fields}</div></fieldset>
    <div class="grid-settings">
      <label>Antall oppgaver<select name="size"><option>4</option><option selected>8</option><option>12</option><option>18</option><option>24</option></select></label>
      <label>Modus<select name="mode"><option value="practice">Øvingsmodus</option><option value="exam">Eksamensmodus</option></select></label>
      <label>Tidsgrense<select name="minutes"><option value="0">Uten tidsgrense</option><option>20</option><option>45</option><option>90</option><option>240</option></select></label>
      <label>Oppgavebank<select name="source"><option value="mixed">Egenlagde og tidligere oppgaver</option><option value="original">Egenlagde oppgaver</option><option value="official">Tidligere oppgaver</option></select></label></div>
    <p id="pool-size" class="small muted">Velg tema for å se antall tilgjengelige oppgaver.</p>
    <div class="actions" style="margin-top:12px"><button class="primary" type="submit">Lag og start sett</button></div></form>`;
}
function examSettings() {
  return `<div class="grid-settings block"><label>Modus<select name="mode"><option value="exam">Eksamensmodus</option><option value="practice">Øvingsmodus</option></select></label>
      <label>Tidsgrense<select name="minutes"><option value="240">4 timer</option><option value="120">2 timer</option><option value="0">Uten tidsgrense</option></select></label></div>`;
}
function newExam() {
  page.innerHTML=`<section class="heading"><div class="overline">Prøveeksamen</div><h1>Lag en ny eksamen</h1>
    <p class="muted">19 oppgaver og 100 poeng. Du får seks oppgaver med kodeutfylling, åtte med korte svar og fem programmeringsoppgaver.</p></section>
    <form id="new-exam-form" class="panel">
      <h2>Trekk fra oppgavebanken</h2>
      <p>Settet kombinerer ulike temaer og oppgavefamilier. Oppgaver fra de siste forsøkene prioriteres lavere. Programmeringen egenvurderes med løsningsforslag.</p>
      ${examSettings()}
      <button class="primary" type="submit">Lag og start prøveeksamen</button>
    </form>${aiExamForm()}`;
}
function format() {
  page.innerHTML=`<section class="heading"><div class="overline">Kildegrunnlag</div><h1>Slik er eksamen bygd opp</h1>
    <p class="muted">Fire timers skoleeksamen i Inspera. Uke 45-materialet beskriver flervalg, matriser, tekstfelt, nedtrekk og dra-og-slipp, samt manuelt rettede programmeringsoppgaver.</p></section>
    <section class="panel"><h2>Vekting i nyere sett</h2><div class="scroll-table"><table>
      <thead><tr><th>Sett</th><th>Oppgaver</th><th>Automatisk</th><th>Manuelt</th></tr></thead>
      <tbody><tr><td>Høst 2026 · uke 45</td><td>—</td><td>70 %</td><td>30 %</td></tr>
      <tr><td>Sommer 2026</td><td>20</td><td>64 poeng</td><td>36 poeng</td></tr>
      <tr><td>Høst 2025 · sett 1</td><td>17</td><td>75 råpoeng</td><td>30 råpoeng</td></tr>
      <tr><td>Høst 2025 · sett 2</td><td>17</td><td>72 råpoeng</td><td>30 råpoeng</td></tr>
      <tr><td>Høst 2024 · begge sett</td><td>24 per sett</td><td>70 poeng</td><td>30 poeng</td></tr></tbody></table></div>
    <p class="small muted">H2025-tallene er summen av makspoengene i oppgavene. NTNUs løsningsforslag omtaler sensurjusteringer knyttet til vedlegget og standardavvik.</p></section>
    <section class="panel block"><h2>Poeng i øvingsnettleseren</h2><p>Hvert svarfelt vektes likt i oppgaver som rettes automatisk. Flervalg med flere riktige gir full uttelling når alle valgene stemmer. Andre svar vurderer du mot løsningsforslaget.</p>
    <p class="small muted">Kilder: Eksamensrelevant-Atle-Nes.pdf fra uke 45, og oppgavesett og løsningsforslag fra ITGK-eksamenspakke.</p>
    <p>${link("NTNUs emneside for TDT4110","https://www.ntnu.no/studier/emner/TDT4110")}</p></section>`;
}

function modal(title,body,action,onSubmit) {
  dialog.innerHTML=`<form><h2>${esc(title)}</h2>${body}<div class="actions">${btn("Avbryt","close","soft")}
    <button class="primary" type="submit">${esc(action)}</button></div></form>`;
  dialog.querySelector("form").addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    dialog.close();
    onSubmit(data);
  });
  dialog.showModal();
}
function openExam(e) {
  modal(e.title,`<p class="muted">${e.questions.length} oppgaver · ${fmt(Core.total(e.questions))} oppgitte poeng</p>
    ${e.note?`<p class="small muted">${esc(e.note)}</p>`:""}
    ${!pdf(e,"question")?'<p class="notice small">Koble til eksamenspakken for å lese hele oppgavesettet.</p>':""}
    <fieldset><legend>Modus</legend>
      <label class="radio-option"><input type="radio" name="mode" value="exam" checked>Eksamensmodus, fasit etter levering</label>
      <label class="radio-option"><input type="radio" name="mode" value="practice">Øvingsmodus, sjekk underveis</label></fieldset>
    <label class="checkbox"><input name="timed" type="checkbox" checked>Tidsgrense på 4 timer</label>`,
    "Start sett",data=>start(e.title,e.questions,data.get("mode"),data.has("timed")?e.minutes:0));
}
function start(title,qs,selectedMode,minutes,generated) {
  const now=Date.now();
  active={id:crypto.randomUUID?.()??String(now)+"-"+Math.random().toString(36).slice(2),title,ids:qs.map(q=>q.id),
    mode:selectedMode,started:now,deadline:minutes?now+minutes*60000:null,index:0,answers:{},marks:{},shown:{},scores:{},weights:Object.fromEntries(qs.map(q=>[q.id,q.points])),generated};
  pdfShown=undefined;
  save();
  show("exam");
}


function answerSelect(row,value,i,locked) {
  const items=row.options.map(opt=>`<option value="${esc(opt)}" ${opt===value?"selected":""}>${esc(opt)}</option>`).join("");
  return `<select id="ans-${i}" aria-label="${esc(row.label)}" data-answer="${i}" ${locked?"disabled":""}><option value="">Velg</option>${items}</select>`;
}
function answerForm(q,locked) {
  const answer=active.answers[q.id];
  const values=Array.isArray(answer)?answer:[];
  if (["manual","code"].includes(q.type)) {
    return `<label class="title" for="written">${q.type==="code"?"Python-svar":"Ditt svar"}</label>
      <textarea id="written" data-written spellcheck="false" placeholder="Skriv svaret ditt her" ${locked?"readonly":""}>${esc(answer)}</textarea>`;
  }
  if (q.type==="multi") {
    return `<fieldset class="check-list"><legend>Velg alle riktige alternativer</legend>${q.options.map((opt,i)=>
      `<label class="checkbox"><input type="checkbox" data-multi value="${i}" ${values.includes(String(i))?"checked":""} ${locked?"disabled":""}>${esc(opt)}</label>`).join("")}</fieldset>`;
  }
  if (q.template) {
    const filled=esc(q.template).replace(/\{(\d+)\}/g,(_,n)=>answerSelect(q.rows[Number(n)],values[n],n,locked));
    const tiles=q.bank?.length&&!locked ? `<p class="small muted">Velg kodelinje i hvert felt, eller dra en brikke til feltet.</p>
      <div class="tiles-bank">${q.bank.map((v,i)=>`<span class="tile" draggable="true" data-tile="${i}">${esc(v)}</span>`).join("")}</div>`:"";
    return `<div class="code-template">${filled}</div>${tiles}`;
  }
  return `<ul class="input-rows">${q.rows.map((row,i)=>`<li><label for="ans-${i}">${esc(row.label)}</label>
    ${row.options?answerSelect(row,values[i],i,locked):
      `<input type="text" id="ans-${i}" data-answer="${i}" value="${esc(values[i])}" spellcheck="false" autocomplete="off" ${locked?"readonly":""}>`}</li>`).join("")}</ul>`;
}

function examView() {
  const q=current(), locked=Boolean(active.submitted);
  const e=examById[q.exam], original=pdf(e,"question",q.first);
  const shouldShow=pdfShown??false;
  const done=list(active).filter(q=>hasAnswer(q)).length;
  const units=active.ids.length;
  const flagged=Boolean(active.marks[q.id]);
  const questionNav=list(active).map((item,i)=>{
    const number=active.title===examById[item.exam]?.title?item.number:i+1;
    return `<button type="button" class="${hasAnswer(item)?"done":""} ${active.marks[item.id]?"flagged":""}"
      ${i===active.index?'aria-current="step"':""} data-label="Oppgave ${esc(number)}"
      aria-label="Oppgave ${esc(number)}${active.marks[item.id]?", markert":""}" data-action="jump" data-index="${i}">${esc(number)}</button>`;
  }).join("");
  const pdfBar=e?`<div class="pdf-header">${original?
    btn(shouldShow?"Skjul oppgavetekst":"Vis oppgavetekst","toggle-pdf","soft")+link("Åpne PDF · side "+q.first+(q.last>q.first?"–"+q.last:""),original)
    :`<span class="small muted">Originaloppgaven står på side ${q.first}.</span>${btn("Koble til eksamenspakke","attach","soft")}`}</div>`:"";
  page.innerHTML=`<header class="exam-top"><div><div class="overline">${locked?"Gjennomgang":mode(active)}</div><h1>${esc(active.title)}</h1></div>
    <div class="actions">${active.deadline&&!locked?'<span class="clock" id="clock" aria-label="Tid igjen"></span>':""}
      ${locked?btn("Til resultat","result"):btn("Lever","finish","primary")}</div></header>
    <div class="exam-layout"><aside class="panel sidebar" aria-label="Oppgavenavigasjon"><strong>Oppgaver</strong>
      <div class="small muted" id="progress-label">${done} av ${units} besvart</div>
      <div class="progress" aria-hidden="true"><span id="progress-fill" style="width:${done/units*100}%"></span></div>
      <div class="question-grid">${questionNav}</div>${btn("Til oversikten","home","soft")}</aside>
    <article class="panel exam-question"><div class="question-heading">
      <div class="inline"><span class="tag blue">${esc(q.topic)}</span><span class="tag">${fmt(q.points)} poeng</span><span class="tag">${Core.types[q.type]}</span></div>
      <h2>${esc(e&&e.title===active.title?q.number:active.index+1)}. ${esc(q.title)}</h2>
      ${e&&e.title!==active.title?`<p class="small muted">${esc(e.title)} · oppgave ${esc(q.number)}</p>`:""}</div>
      ${q.prompt?`<p class="question-text">${esc(q.prompt)}</p>`:""}${q.code?code(q.code):""}
      ${!q.prompt&&q.sourceText?`<div class="source-text">${esc(q.sourceText)}</div><p class="small muted source-note">Kontroller originalen hvis oppgaven viser til en figur eller kode som mangler her.</p>`:""}
      ${q.figure?`<img class="figure" src="${esc(q.figure)}" alt="Figur til oppgaven">`:""}
      ${pdfBar}<div class="answer-layout ${shouldShow&&original?"split":""}">
        ${shouldShow&&original?`<iframe class="pdf-frame" title="Originaloppgaven · side ${q.first}" src="${esc(original)}"></iframe>`:""}
        <div class="question-form">${answerForm(q,locked)}</div></div>
      <div id="feedback">${locked||active.shown[q.id]?feedback(q):""}</div>
      <footer class="exam-bottom"><div class="actions">${active.index?btn("Forrige","prev"):""}
        ${active.index<units-1?btn("Neste oppgave","next","primary"):locked?btn("Til resultat","result"):btn("Lever sett","finish","primary")}</div>
        <div class="actions">${locked?"":btn(flagged?"Fjern markering":"Marker for senere","flag","soft",`aria-pressed="${flagged}"`)}
          ${!locked&&active.mode==="practice"?btn("Sjekk oppgaven","check"):""}</div></footer></article></div>`;
  updateClock();
}
function feedback(q) {
  const grade=Core.evaluate(q,active.answers[q.id],active.scores[q.id]);
  const manual=["manual","code"].includes(q.type);
  const answer=hasAnswer(q);
  const review=pdf(examById[q.exam],"solution",q.solutionPage);
  const solution=q.template?.replace(/\{(\d+)\}/g,(_,i)=>q.rows[Number(i)].answer)??q.solution;
  const score=grade.pending?"Venter på egenvurdering":fmt(grade.earned)+" / "+fmt(q.points)+" poeng";
  const rows=grade.parts.map(p=>`<li class="${p.correct?"correct":""}"><strong>${esc(p.label)}</strong> ·
    ${p.correct?"Riktig":p.given?"Feil · ditt svar: "+esc(p.given):"Ubesvart"}</li>`).join("");
  const expected=grade.parts.map(p=>`<li class="correct"><strong>${esc(p.label)}</strong> · ${esc(p.expected)}</li>`).join("");
  return `<section class="feedback" aria-label="Tilbakemelding"><header><strong>${manual?"Egenvurdering":"Tilbakemelding"}</strong><span id="score-label">${score}</span></header>
    ${!answer?'<p class="small muted">Oppgaven er ubesvart.</p>':""}
    ${rows?`<ul class="results-list">${rows}</ul>`:""}
    ${answer && (grade.pending || grade.earned < q.points) ? `<div class="actions block">${btn("Spør KI","tutor")}</div>` : ""}
    ${manual&&!solution&&!review?'<p>Koble til fasit-PDF-en for å sjekke løsningen.</p>':""}
    ${q.explanation||solution||expected||review?`<details><summary>Vis fasit og forklaring</summary>
      ${q.explanation?`<p>${esc(q.explanation)}</p>`:""}
      ${solution?code(solution):expected?`<ul class="results-list">${expected}</ul>`:""}
      ${review?`<p>${link("Åpne NTNUs løsningsforslag",review)}</p>`:""}
      ${q.exam==="k25"&&manual?'<p class="small">Øvrige løsninger ligger i lf_kont2025.ipynb og PDF/bilder i eksamenspakken.</p>':""}
    </details>`:""}
    ${manual&&answer?`<div class="review-score"><label for="self-score">Dine poeng</label>
      <input id="self-score" type="number" min="0" max="${q.points}" step="0.01" value="${esc(active.scores[q.id])}"> av ${fmt(q.points)}</div>`:""}</section>`;
}
function resultView() {
  const summary=result(active);
  const rows=list(active).map((q,i)=>{
    const grade=Core.evaluate(q,active.answers[q.id],active.scores[q.id]);
    return `<tr><td>${i+1}</td><td>${esc(q.title)}</td><td>${grade.pending?"Egenvurdering":fmt(grade.earned)+" / "+fmt(q.points)}</td>
      <td>${btn("Gjennomgå","jump","soft",`data-index="${i}"`)}</td></tr>`;
  }).join("");
  const strengths=Object.entries(summary.topics).map(([name,v])=>
    `<li><div>${esc(name)}${v.pending?`<div class="small muted">${fmt(v.pending)} poeng uvurdert</div>`:""}</div><strong>${fmt(v.earned)} / ${fmt(v.points)}</strong></li>`).join("");
  page.innerHTML=`<section class="heading"><div class="overline">Resultat</div><h1>${esc(active.title)}</h1>
    <p class="muted">${summary.answered} av ${active.ids.length} oppgaver besvart · ${mode(active)}</p></section>
    <div class="results"><section class="panel"><h2>Dine øvingspoeng</h2><div class="score-big">${fmt(summary.earned)} / ${fmt(summary.max)}</div>
      <p>${summary.pending?fmt(summary.pending)+" poeng gjenstår å egenvurdere.":Math.round(summary.earned/summary.max*100)+" % av makspoeng."}</p>
      ${summary.pending?'<p class="muted small">Åpne en oppgave merket «Egenvurdering» for å sammenligne med fasit og legge inn poeng.</p>':""}
      <div class="actions" style="margin-top:12px">${btn("Til eksamenssett","home","primary")}</div></section>
    <section class="panel"><h2>Poeng per tema</h2><ul class="attempt-list">${strengths}</ul></section></div>
    <section class="panel block"><h2>Oppgavegjennomgang</h2><div class="scroll-table"><table>
      <thead><tr><th>Nr.</th><th>Oppgave</th><th>Poeng</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}


function finish(when=Date.now()) {
  if (!active||active.submitted) return;
  if (dialog.open) dialog.close();
  active.submitted=when;
  save();
  show("result");
}
function updateClock() {
  if (!active?.deadline||active.submitted) return;
  const seconds=Math.max(0,Math.ceil((active.deadline-Date.now())/1000));
  const clock=page.querySelector("#clock");
  if (clock) {
    const pad=n=>String(n).padStart(2,"0");
    clock.textContent=`${pad(Math.floor(seconds/3600))}:${pad(Math.floor(seconds/60)%60)}:${pad(seconds%60)}`;
    clock.classList.toggle("urgent",seconds<900);
  }
  if (!seconds) {
    if (view==="exam") finish(active.deadline);
    else {active.submitted=active.deadline; save(); if(view==="home") home();}
    tell("Tiden er ute. Forsøket er levert.");
  }
}
function jump(index) {
  if (index<0||index>=active.ids.length) return;
  active.index=index;
  pdfShown=undefined;
  save();
  show("exam");
}
function mark(button) {
  const id=current().id;
  const marked=active.marks[id]=!active.marks[id];
  save();
  button.textContent=marked?"Fjern markering":"Marker for senere";
  button.setAttribute("aria-pressed",String(marked));
  const nav=page.querySelector('[aria-current="step"]');
  nav.classList.toggle("flagged",marked);
  nav.setAttribute("aria-label",nav.dataset.label+(marked?", markert":""));
}
function onAction(event) {
  const target=event.target.closest("[data-action]");
  if (!target) return;
  const action=target.dataset.action;
  if (["home","topics","format","result","new-exam","syllabus","ai"].includes(action)) show(action);
  else if (action==="theme") theme(true);
  else if (action==="chapter") { chapter=Number(target.dataset.chapter); show("syllabus"); }
  else if (action==="tutor" && view==="exam" && (active.submitted || active.shown[current().id])) {
    const q=current();
    tutor(q,Core.evaluate(q,active.answers[q.id],active.scores[q.id]));
  }
  else if (action==="open-exam") openExam(examById[target.dataset.id]);
  else if (action==="attach") filePicker.click();
  else if (action==="close") dialog.close();
  else if (action==="finish") {
    const count=list(active).filter(q=>hasAnswer(q)).length;
    modal("Lever settet?",`<p class="muted">${count} av ${active.ids.length} oppgaver er besvart.</p>`,"Lever",()=>finish());
  } else if (action==="resume") {
    active=runs.get(target.dataset.id);
    pdfShown=undefined;
    if (active.pendingMinutes) {
      active.started=Date.now();
      active.deadline=active.started+active.pendingMinutes*60000;
      delete active.pendingMinutes;
      save();
    }
    if (!active.submitted&&active.deadline&&Date.now()>=active.deadline) finish(active.deadline);
    else show(active.submitted?"result":"exam");
  } else if (action==="jump") jump(Number(target.dataset.index));
  else if (action==="next") jump(active.index+1);
  else if (action==="prev") jump(active.index-1);
  else if (action==="flag") mark(target);
  else if (action==="check"&&active.mode==="practice") {
    active.shown[current().id]=true;
    save();
    const panel=page.querySelector("#feedback");
    panel.innerHTML=feedback(current());
    panel.scrollIntoView({block:"nearest"});
  } else if (action==="toggle-pdf") {
    pdfShown=!page.querySelector(".pdf-frame");
    examView();
    page.querySelector('[data-action="toggle-pdf"]')?.focus();
  }
}
function pool(data) {
  const selected=new Set(data.getAll("topic").map(i=>Topics[Number(i)]));
  const source=data.get("source");
  const all=source==="official"?official:source==="original"?Practice:[...official,...Practice];
  return all.filter(q=>selected.has(q.topic)&&(!q.exam||q.prompt||pdf(examById[q.exam],"question")));
}
function updateAnswer(input) {
  const q=current(), id=q.id;
  if (input.id==="self-score") {
    if (input.value==="") delete active.scores[id];
    else if (input.validity.valid) active.scores[id]=Number(input.value);
    else return;
    const grade=Core.evaluate(q,active.answers[id],active.scores[id]);
    page.querySelector("#score-label").textContent=grade.pending?"Venter på egenvurdering":fmt(grade.earned)+" / "+fmt(q.points)+" poeng";
  } else {
    if (active.submitted) return;
    if (input.hasAttribute("data-written")) active.answers[id]=input.value;
    if (input.hasAttribute("data-answer")) {
      const values=active.answers[id]??=[];
      const i=Number(input.dataset.answer);
      if (q.bank?.length&&input.value) {
        const available=q.bank.filter(tile=>tile===input.value).length;
        if (values.filter((tile,index)=>index!==i&&tile===input.value).length>=available) {
          input.value=values[i]??"";
          tell("Alle brikkene med dette innholdet er allerede i bruk.");
          return;
        }
      }
      values[i]=input.value;
    }
    if (input.hasAttribute("data-multi")) active.answers[id]=[...page.querySelectorAll("[data-multi]:checked")].map(opt=>opt.value);
    if (active.shown[id]) {
      delete active.shown[id];
      delete active.scores[id];
      page.querySelector("#feedback").textContent="";
    }
    const done=list(active).filter(q=>hasAnswer(q)).length;
    page.querySelector("#progress-label").textContent=`${done} av ${active.ids.length} besvart`;
    page.querySelector("#progress-fill").style.width=done/active.ids.length*100+"%";
    page.querySelector('[aria-current="step"]').classList.toggle("done",hasAnswer(q));
  }
  save();
}

document.addEventListener("click",onAction);
page.addEventListener("submit",event=>{
  if (event.target.id === "new-exam-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    const previous = [...runs.values()].sort((a,b)=>b.started-a.started).slice(0,5).flatMap(run=>run.ids);
    const selected = Core.newExam(Practice, previous);
    const number = [...runs.values()].filter(run=>run.title.startsWith("Prøveeksamen ")).length + 1;
    start("Prøveeksamen " + number, selected, data.get("mode"), Number(data.get("minutes")));
    return;
  }
  if (event.target.id!=="topic-form") return;
  event.preventDefault();
  const data=new FormData(event.target);
  const selected=data.getAll("topic").map(i=>Topics[Number(i)]);
  const recent=[...runs.values()].sort((a,b)=>b.started-a.started).slice(0,5).flatMap(run=>run.ids);
  const count=Number(data.get("size"));
  const qs=Core.topicSet(pool(data),selected,count,recent);
  if (!qs.length) {tell("Velg minst ett tema med tilgjengelige oppgaver.");return;}
  if (qs.length<count) tell(`Fant ${qs.length} oppgaver med disse valgene.`);
  start(selected.length===1?selected[0]:"Blandet temasett",qs,data.get("mode"),Number(data.get("minutes")));
});
page.addEventListener("input",event=>{
  const input=event.target;
  if (view==="exam"&&input.matches("[data-written],[data-multi],[data-answer],#self-score")) updateAnswer(input);
  if (view==="topics"&&input.form?.id==="topic-form") {
    page.querySelector("#pool-size").textContent=pool(new FormData(input.form)).length+" tilgjengelige oppgaver med disse valgene.";
  }
});
page.addEventListener("dragstart",event=>{
  const tile=event.target.closest("[data-tile]");
  if (tile) event.dataTransfer.setData("application/x-itgk-tile",tile.dataset.tile);
});
page.addEventListener("dragover",event=>{
  const field=event.target.closest(".code-template select");
  if (!active?.submitted&&field&&event.dataTransfer.types.includes("application/x-itgk-tile")) {
    event.preventDefault();
    field.classList.add("drag-target");
  }
});
page.addEventListener("dragleave",event=>event.target.classList?.remove("drag-target"));
page.addEventListener("drop",event=>{
  const field=event.target.closest(".code-template select");
  const index=event.dataTransfer.getData("application/x-itgk-tile");
  if (!field||index===""||active?.submitted) return;
  event.preventDefault();
  field.classList.remove("drag-target");
  const value=current().bank?.[Number(index)];
  if (value) {field.value=value;updateAnswer(field);}
});
filePicker.addEventListener("change",()=>{
  const files=[...filePicker.files];
  let found=0;
  for (const e of Exams) {
    for (const [kind,name] of [["question",e.questionFile],["solution",e.solutionFile]]) {
      const suffix="/"+e.folder+"/"+name;
      const match=files.find(file=>file.webkitRelativePath.endsWith("/nyere-eksamener"+suffix))
        ?? files.find(file=>file.webkitRelativePath.endsWith(suffix));
      if (!match) continue;
      const key=e.id+"-"+kind;
      if (urls.has(key)) URL.revokeObjectURL(urls.get(key));
      urls.set(key,URL.createObjectURL(match));
      found+=1;
    }
  }
  filePicker.value="";
  if (found) {tell(found+" PDF-er koblet til for denne fanen.");show(view);}
  else tell("Fant ingen eksamens-PDF-er. Velg ITGK-eksamenspakke eller nyere-eksamener.");
});
theme();
setInterval(updateClock,1000);
show("home");

