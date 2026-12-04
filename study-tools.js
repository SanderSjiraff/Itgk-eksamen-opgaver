"use strict";

const aiSettings = {model:"gpt-5.4-mini",effort:"low",key:""};
const conversations = new Map();
let chapter = 0;
const chapterNames = ["Grunnleggende Python", "Betingelser og tall", "Løkker", "Funksjoner", "Datastrukturer, NumPy og plotting", "Filer og unntak"];

function theme(toggle = false) {
  let dark = document.documentElement.dataset.theme === "dark";
  if (toggle) dark = !dark;
  else {
    try {
      const saved = localStorage.getItem("itgk.theme");
      dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {}
  }
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.querySelector('[data-action="theme"]').setAttribute("aria-pressed", String(dark));
  if (toggle) try { localStorage.setItem("itgk.theme", dark ? "dark" : "light"); } catch {}
}

function studyText(source, images) {
  function inline(line) {
    return esc(line).replace(/!\[([^\]]*)\]\((bilder\/[^)]+)\)/g, (match, alt, name) => {
      const image = images[name];
      return image ? '<img loading="lazy" src="' + esc(image) + '" alt="' + alt + '">' : match;
    }).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  return source.split(/(```[\s\S]*?```)/g).map(part => {
    if (part.startsWith("```")) return code(part.replace(/^```[^\n]*\n/, "").slice(0,-3));
    return part.split("\n").map(line => {
      const heading = /^(#{1,6})\s+(.+)$/.exec(line);
      if (heading) {
        const level = Math.max(3, Math.min(6, heading[1].length + 1));
        return "<h"+level+">"+inline(heading[2])+"</h"+level+">";
      }
      const image = /<img[^>]+src=["'](bilder\/[^"']+)["'][^>]*>/i.exec(line);
      if (image && images[image[1]]) return '<img loading="lazy" src="'+esc(images[image[1]])+'" alt="Illustrasjon fra kompendiet">';
      if (/^\s*<(?:a |div|center|\/)/i.test(line)) return "";
      return line.trim() ? "<div>"+inline(line)+"</div>" : "<div class='study-gap'></div>";
    }).join("");
  }).join("");
}

function syllabus() {
  const chapters = globalThis.CourseChapters ?? [];
  const currentChapter = chapters[chapter];
  page.innerHTML = '<section class="heading"><h1>Pensum</h1><p>TDT4110 · Kompendium og øvingsnotater</p><p class="actions">'+
    link("NTNUs emneside","https://www.ntnu.no/studier/emner/TDT4110")+
    link("Offisiell pensumliste","https://bibsys-ntnu-ub.alma.exlibrisgroup.com/leganto/public/47BIBSYS_NTNU_UB/lists?courseCode=UE_194_TDT4110_1_2026_H%C3%98ST_1")+'</p></section>'+
    '<div class="actions">'+chapterNames.map((name,i)=>btn("Del "+(i+1)+" · "+name,"chapter",i===chapter?"primary":"secondary",'data-chapter="'+i+'" aria-pressed="'+(i===chapter)+'"')).join("")+'</div>'+
    '<article class="panel study-reader block"><h2>'+esc(chapterNames[chapter])+'</h2>'+
    (currentChapter ? currentChapter.map(cell=>cell.kind==="code"?code(cell.source):studyText(cell.source,cell.images)).join("") :
      '<p>Kompendiet kan importeres fra eksamenspakken. NTNUs pensumliste og emneside er lenket ovenfor.</p>')+'</article>';
}

function aiFields() {
  const options = (values,current)=>values.map(v=>'<option value="'+v+'" '+(v===current?"selected":"")+'>'+v+'</option>').join("");
  return '<div class="grid-settings"><label>Modell<select name="model">'+options(["gpt-5.4-mini","gpt-5.4"],aiSettings.model)+'</select></label>'+
    '<label>Resonneringsinnsats<select name="effort">'+options(["none","low","medium","high","xhigh"],aiSettings.effort)+'</select></label></div>';
}
function useAiSettings(data) {
  aiSettings.model = data.get("model");
  aiSettings.effort = data.get("effort");
}
function localAi() { return location.origin === "http://127.0.0.1:8765" || (location.protocol==="http:" && location.hostname==="127.0.0.1"); }
function aiKeyField() {
  return '<label>OpenAI API-nøkkel<input type="password" name="key" autocomplete="off" placeholder="Bruk nøkkel for denne fanen"></label>'+
    '<p class="small muted">Nøkkelen beholdes i minnet i fanen. En nøkkel konfigurert på serveren kan også brukes. API-bruk kan koste penger.</p>';
}
function aiLevelField() {
  return '<label>Nivå<select name="level"><option>Eksamensnivå</option><option>Grunnleggende</option><option>Krevende</option></select></label>';
}
function aiExamForm() {
  const body = localAi() ? '<form id="generate-ai-exam" class="ai-form">'+aiFields()+aiKeyField()+aiLevelField()+
    '<label>Ønsker for eksamen<textarea name="request" maxlength="2500" placeholder="F.eks. mest løkker og filbehandling, med litt NumPy"></textarea></label>'+
    examSettings()+'<div class="actions"><button class="primary" type="submit">Generer prøveeksamen</button></div><p class="ai-status" role="status"></p></form>' :
    '<p>Start appen via Start-ITGK.cmd for å generere et sett med OpenAI. '+link("Åpne lokal app","http://127.0.0.1:8765/")+'</p>';
  return '<section class="panel block"><h2>Generer prøveeksamen med OpenAI</h2><p>Få nye ITGK-oppgaver med fasit og forklaringer. Du kan velge nivå og hvilke temaer som skal vektlegges.</p>'+body+'</section>';
}
function aiPage() {
  page.innerHTML='<section class="heading"><h1>OpenAI</h1><p>Lag egne oppgaver med GPT. Velg tema, nivå og antall.</p></section>'+
    (!localAi()?'<p class="notice">Åpne appen via Start-ITGK.cmd for å bruke KI. '+link("Åpne lokal app","http://127.0.0.1:8765/")+'</p>':
      '<form id="generate-ai" class="panel ai-form">'+aiFields()+aiKeyField()+
      '<div class="grid-settings"><label>Antall<input type="number" name="count" value="5" min="1" max="10" required></label>'+
      aiLevelField()+
      '<label>Oppgavetype<select name="kind"><option value="mixed">Blandet</option><option value="rows">Korte svar</option><option value="fill">Kodeutfylling</option><option value="code">Programmering</option></select></label>'+
      '<label>Modus<select name="mode"><option value="practice">Øvingsmodus</option><option value="exam">Eksamensmodus</option></select></label></div>'+
      '<label>Hva vil du øve på?<textarea name="request" maxlength="2500" required placeholder="F.eks. løkker, filbehandling og NumPy"></textarea></label>'+
      '<div class="actions"><button class="primary" type="submit">Lag nye KI-oppgaver</button></div><p class="ai-status" role="status"></p></form>');
}

async function askOpenAI(task,input,settings = aiSettings) {
  if (!localAi()) throw new Error("Start den lokale appen med Start-ITGK.cmd først.");
  const response = await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({...settings,task,input})});
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Modellkallet feilet.");
  return data;
}

function generatedQuestions(data,count,kind) {
  if (!Array.isArray(data.questions) || data.questions.length !== count) throw new Error("Modellen returnerte feil antall oppgaver. Prøv igjen.");
  const ids = new Set();
  return data.questions.map(q=>{
    const validType = ["rows","fill","code"].includes(q.type) && (kind==="mixed" || q.type===kind);
    const validRows = Array.isArray(q.rows) && q.rows.length>0 && q.rows.every(row=>
      typeof row.label==="string" && row.answer?.trim() && Array.isArray(row.options) &&
      row.options.every(opt=>typeof opt==="string" && opt.trim()) &&
      (!row.options.length || row.options.includes(row.answer)));
    const indices = [...(q.template ?? "").matchAll(/\{(\d+)\}/g)].map(match=>Number(match[1]));
    const validFill = q.type!=="fill" || (validRows && indices.length===q.rows.length &&
      new Set(indices).size===q.rows.length && indices.every(i=>q.rows[i]?.options.length>=2));
    const title = q.title?.trim();
    if (!validType || !title || ids.has(title) || !Topics.includes(q.topic) || !q.prompt?.trim() ||
        !q.explanation?.trim() || !validFill || (q.type==="code" ? !q.solution?.trim() : !validRows)) {
      throw new Error("En oppgave manglet gyldig oppgavetekst, svar eller fasit. Prøv igjen.");
    }
    ids.add(title);
    return {id:"ai-"+crypto.randomUUID(),title,topic:q.topic,type:q.type,prompt:q.prompt,explanation:q.explanation,
      code:q.code || undefined,template:q.type==="fill"?q.template:undefined,solution:q.type==="code"?q.solution:undefined,
      rows:q.type==="code"?[]:q.rows.map(row=>({...row,options:row.options.length?row.options:undefined})),
      points:Core.examSections.find(section=>section.type===q.type).points};
  });
}

async function generateQuestions(count,kind,data,settings,previous = []) {
  const input=JSON.stringify({antall:count,type:kind,nivå:data.get("level"),ønske:data.get("request"),gyldigeTemaer:Topics,
    tidligereOppgaver:previous.map(q=>({tittel:q.title,tekst:q.prompt})),
    merknad:"Lag oppgaver som kan løses uten ekstra filer. Varier temaene innenfor ønsket og unngå å gjenbruke tidligere oppgaver. Ved mixed, varier oppgaveformatene."});
  return generatedQuestions(await askOpenAI("generate",input,settings),count,kind);
}

async function aiSubmit(form,data) {
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector(".ai-status");
  useAiSettings(data);
  if (data.get("key")?.trim()) {
    aiSettings.key=data.get("key").trim();
    form.elements.key.value="";
  }
  button.disabled=true;
  status.textContent="Venter på svar fra OpenAI …";
  try {
    if (form.id==="generate-ai" || form.id==="generate-ai-exam") {
      const settings={...aiSettings};
      const fullExam=form.id==="generate-ai-exam";
      const title=fullExam ? "KI-generert prøveeksamen" : "KI-generert øving";
      const minutes=fullExam ? Number(data.get("minutes")) : 0;
      const questions=[];
      if (fullExam) {
        for (const {count,type,label} of Core.examSections) {
          status.textContent=`Lager ${label} · ${questions.length} av 19 oppgaver klare …`;
          questions.push(...await generateQuestions(count,type,data,settings,questions));
        }
        if (new Set(questions.map(q=>q.title.toLowerCase())).size !== questions.length) {
          throw new Error("Modellen ga flere oppgaver samme tittel. Prøv å generere eksamen på nytt.");
        }
      } else {
        questions.push(...await generateQuestions(Number(data.get("count")),data.get("kind"),data,settings));
      }
      questions.forEach(q=>byId.set(q.id,q));
      if (form.isConnected) start(title,questions,data.get("mode"),minutes,questions);
      else {
        save({id:crypto.randomUUID(),title,ids:questions.map(q=>q.id),generated:questions,mode:data.get("mode"),
          started:Date.now(),deadline:null,pendingMinutes:minutes || undefined,index:0,answers:{},marks:{},shown:{},scores:{}});
        if (view==="home") home();
        tell("KI-oppgavene ligger under Mine forsøk.");
      }
    } else {
      const question=String(data.get("question")).trim();
      if (!question) throw new Error("Skriv et spørsmål først.");
      const thread=conversations.get(form.dataset.thread);
      const history=[...thread.messages,{role:"user",text:question}];
      const {answer}=await askOpenAI("tutor",JSON.stringify({oppgave:thread.context,samtale:history.slice(-10)}));
      thread.messages.push({role:"user",text:question},{role:"assistant",text:answer});
      if (form.isConnected) { form.elements.question.value=""; renderChat(form,thread); status.textContent=""; }
    }
  } catch (error) {
    if (form.isConnected) status.textContent=error.message;
    else if (form.id==="generate-ai-exam") tell(error.message);
  }
  finally { button.disabled=false; }
}
function renderChat(form,thread) {
  form.querySelector(".chat-history").innerHTML=thread.messages.map(m=>
    '<div class="chat-message"><strong>'+(m.role==="user"?"Du":"KI")+'</strong><div>'+esc(m.text)+'</div></div>').join("");
}
function tutor(q,grade) {
  const id=active.id+"/"+q.id;
  const context={title:q.title,prompt:q.prompt||q.sourceText,code:q.code,template:q.template,
    rows:q.rows,options:q.options,correct:q.correct,solution:q.solution,explanation:q.explanation,
    answer:active.answers[q.id],grade};
  const thread=conversations.get(id) ?? {messages:[]};
  thread.context=context;
  conversations.set(id,thread);
  dialog.innerHTML='<form id="tutor-ai" class="ai-form" data-thread="'+esc(id)+'"><h2>Spør KI om '+esc(q.title)+'</h2>'+
    (localAi()?'<p class="small muted">Oppgaven, svaret ditt og tilbakemeldingen sendes til OpenAI når du spør.</p>'+aiFields()+
      '<div class="chat-history" aria-live="polite"></div><label>Spørsmål<textarea name="question" maxlength="2500" required placeholder="Hvorfor ble svaret mitt feil?"></textarea></label>'+
      '<p class="ai-status" role="status"></p><div class="actions"><button type="submit" class="primary">Send spørsmål</button>'+btn("Lukk","close")+'</div>':
      '<p>Start den lokale appen for å bruke KI.</p>'+link("Åpne lokal app","http://127.0.0.1:8765/")+btn("Lukk","close"))+'</form>';
  const form=dialog.querySelector("form");
  if (localAi()) renderChat(form,thread);
  dialog.showModal();
}

document.addEventListener("submit",event=>{
  if (!["generate-ai","generate-ai-exam","tutor-ai"].includes(event.target.id)) return;
  event.preventDefault();
  if (event.target.querySelector('[type="submit"]').disabled) return;
  aiSubmit(event.target,new FormData(event.target));
});

