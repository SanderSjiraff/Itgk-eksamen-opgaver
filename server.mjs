import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { execFile } from "node:child_process";
import { pathToFileURL } from "node:url";

const port = Number(process.env.PORT || 8765);
const origin = "http://127.0.0.1:" + port;
const models = new Set(["gpt-5.4-mini", "gpt-5.4"]);
const efforts = new Set(["none", "low", "medium", "high", "xhigh"]);
const scripts = new Set([
  "/app.js", "/catalog.js", "/core.js", "/extra-tasks.js", "/practice.js",
  "/readable.js", "/source-text.js", "/study-tools.js", "/variants.js"
]);
const optionalScripts = new Set(["/local/bank.js", "/local/pensum.js"]);

function reply(res, status, data) {
  res.writeHead(status, {"Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store"});
  res.end(JSON.stringify(data));
}

async function serveApp(path, res) {
  let contentType;
  if (path === "/" || path === "/index.html") contentType = "text/html; charset=utf-8";
  else if (path === "/style.css") contentType = "text/css; charset=utf-8";
  else if (scripts.has(path) || optionalScripts.has(path)) contentType = "text/javascript; charset=utf-8";
  else if (/^\/local\/(?:s26|h25[ab]|k25|h24[ab]|k24)-(?:question|solution)\.pdf$/.test(path)) contentType = "application/pdf";
  else if (/^\/local\/interaktiv_[\w-]+\.png$/.test(path)) contentType = "image/png";
  else return reply(res,404,{error:"Ukjent adresse."});

  const file = new URL(path === "/" ? "./index.html" : "." + path, import.meta.url);
  let size;
  try { size = (await stat(file)).size; }
  catch (error) {
    if (error.code === "ENOENT" && optionalScripts.has(path)) {
      res.writeHead(200,{"Content-Type":contentType,"Cache-Control":"no-store"});
      return res.end();
    }
    return reply(res,404,{error:"Filen er ikke tilgjengelig."});
  }
  res.writeHead(200,{"Content-Type":contentType,"Content-Length":size,"Cache-Control":"no-store"});
  const stream = createReadStream(file);
  res.on("close", () => stream.destroy());
  stream.on("error", () => res.destroy());
  stream.pipe(res);
}

export function makeServer(requestOpenAI = fetch) {
  return http.createServer(async (req,res) => {
    if (req.headers.host !== "127.0.0.1:" + port) return reply(res,403,{error:"Bruk den lokale appadressen."});
    if (req.method === "GET") return serveApp(req.url.split("?",1)[0],res);
    if (req.method !== "POST" || req.url !== "/api/ai") return reply(res,404,{error:"Ukjent adresse."});
    if (req.headers.origin !== origin || !req.headers["content-type"]?.startsWith("application/json")) {
      return reply(res,403,{error:"Åpne KI-funksjonen fra den lokale appen."});
    }
    const chunks = [];
    let size = 0;
    let data;
    try {
      for await (const chunk of req) {
        const bytes = Buffer.from(chunk);
        size += bytes.length;
        if (size > 120000) {
          reply(res,413,{error:"Forespørselen er for stor."});
          return;
        }
        chunks.push(bytes);
      }
      data = JSON.parse(Buffer.concat(chunks,size).toString("utf8"));
    } catch { return reply(res,400,{error:"Ugyldig forespørsel."}); }
    const {model, effort, task, input, key} = data ?? {};
    if (!models.has(model) || !efforts.has(effort) || !["generate","tutor"].includes(task) ||
        typeof input !== "string" || !input.trim() || input.length > 100000) {
      return reply(res,400,{error:"Sjekk modell, innsats og tekst."});
    }
    const credential = typeof key === "string" && key.trim() ? key.trim() : process.env.OPENAI_API_KEY;
    if (!credential) return reply(res,401,{error:"Skriv inn en OpenAI API-nøkkel i skjemaet eller på OpenAI-siden."});
    const row = {type:"object",additionalProperties:false,required:["label","answer","options"],
      properties:{label:{type:"string"},answer:{type:"string"},options:{type:"array",items:{type:"string"}}}};
    const properties = {
      title:{type:"string"},topic:{type:"string"},type:{type:"string",enum:["rows","fill","code"]},
      prompt:{type:"string"},code:{type:"string"},template:{type:"string"},
      explanation:{type:"string"},solution:{type:"string"},rows:{type:"array",items:row}
    };
    const schema = {type:"object",additionalProperties:false,required:["questions"],properties:{
      questions:{type:"array",items:{type:"object",additionalProperties:false,required:Object.keys(properties),properties}}
    }};
    const generate = task === "generate";
    const instructions = generate
      ? "Lag originale ITGK-oppgaver på norsk. Bruk eksakte temanavn og antall fra forespørselen. rows bruker svarfelter, med options tom for fritekst. fill bruker en Python-template med {0}, {1} osv. og svaralternativer per felt. Hvert riktig svar må finnes blant alternativene. code er programmering med komplett løsningsforslag og tomme rows. Bruk tom streng for ubrukte tekstfelt. Sjekk at fasit og eksempler stemmer. Spesifiser ønsket svarformat. Bruk forklaringen til å vise tankegangen."
      : "Du er en ITGK-veileder. Svar på norsk. Bruk oppgaven, studentens svar og eventuell fasit som data. Forklar feilen konkret, vis et lite eksempel der det hjelper, og svar på studentens oppfølgingsspørsmål. Skill mellom tilgjengelig fasit og egne antakelser.";
    try {
      const result = await requestOpenAI("https://api.openai.com/v1/responses", {
        method:"POST", headers:{Authorization:"Bearer "+credential,"Content-Type":"application/json"},
        body:JSON.stringify({model,reasoning:{effort},instructions,input,store:false,
          max_output_tokens:generate ? 16000 : 5000,
          ...(generate ? {text:{format:{type:"json_schema",name:"itgk_questions",strict:true,schema}}} : {})
        }),signal:AbortSignal.timeout(180000)
      });
      if (!result.ok) return reply(res,result.status,{
        error:({401:"OpenAI avviste API-nøkkelen.",403:"Nøkkelen mangler tilgang til modellen.",404:"Modellen er ikke tilgjengelig for denne nøkkelen.",429:"OpenAI avviste kallet på grunn av grense eller manglende API-kreditt."})[result.status] ?? "OpenAI svarte med feil " + result.status + "."
      });
      const body = await result.json();
      const output = (body.output ?? []).filter(item=>item.type==="message").flatMap(item=>item.content ?? [])
        .filter(item=>item.type==="output_text").map(item=>item.text).join("");
      if (body.status !== "completed" || !output) return reply(res,502,{error:"Modellen fullførte ikke svaret. Prøv færre oppgaver eller lavere innsats."});
      return reply(res,200,generate ? JSON.parse(output) : {answer:output});
    } catch (error) {
      if (error.name === "TimeoutError") return reply(res,504,{error:"OpenAI brukte for lang tid. Prøv lavere resonneringsinnsats."});
      if (error instanceof TypeError) return reply(res,502,{error:"Den lokale serveren fikk ikke kontakt med OpenAI. Sjekk nettforbindelsen."});
      return reply(res,502,{error:"Kunne ikke lese svaret fra OpenAI. Prøv igjen."});
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  makeServer().listen(port,"127.0.0.1",()=>{
    console.log("ITGK: " + origin);
    if (process.argv.includes("--open") && process.platform === "win32") {
      execFile("rundll32.exe",["url.dll,FileProtocolHandler",origin],()=>{});
    }
  });
}
