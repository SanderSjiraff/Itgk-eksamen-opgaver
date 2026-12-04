"""Bundle the ITGK app and the prepared exam PDFs into one offline HTML file."""
import base64
import json
import re
import sys
from pathlib import Path

root = Path.cwd()
local = root / "local"
out = Path(sys.argv[1])
if not out.is_absolute():
    raise SystemExit("Expected an absolute output path.")

def read(path):
    return (root / path).read_text(encoding="utf-8")

def data64(path):
    return base64.b64encode(path.read_bytes()).decode("ascii")

bank_js = read("local/bank.js").strip()
bank = json.loads(bank_js.split("=", 1)[1].removesuffix(";"))
for question in bank["questions"].values():
    if "figure" in question:
        resource = root / question["figure"]
        question["figure"] = "data:image/png;base64," + data64(resource)

pdfs = {}
for exam in bank["pdfs"]:
    for kind in ("question", "solution"):
        name = f"{exam}-{kind}"
        path = local / f"{name}.pdf"
        if path.read_bytes()[:5] != b"%PDF-":
            raise ValueError(f"Invalid PDF: {path}")
        pdfs[name] = data64(path)

bootstrap = """(() => {
  let files;
  const cache = new Map();
  globalThis.embeddedPdf = key => {
    if (cache.has(key)) return cache.get(key);
    files ??= JSON.parse(document.getElementById("exam-pdfs").textContent);
    const encoded = files[key];
    if (!encoded) return "";
    const data = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([data], {type: "application/pdf"}));
    cache.set(key, url);
    return url;
  };
})();"""
app = read("app.js")
old = 'const base = urls.get(key) ?? (bank.pdfs.includes(exam.id) ? "local/" + key + ".pdf" : "");'
new = 'const base = urls.get(key) ?? globalThis.embeddedPdf(key);'
if app.count(old) != 1:
    raise ValueError("Could not locate the PDF resolver.")
app = app.replace(old, new)
# The landing page needs to know which exams are bundled without building all Blob URLs.
app = app.replace('Exams.filter(e=>pdf(e,"question")).length',
                  'Exams.filter(e=>bank.pdfs.includes(e.id)||urls.has(e.id+"-question")).length')

html = re.sub(r'<link rel="stylesheet" href="style\.css">\s*', "", read("index.html"))
html = re.sub(r'\s*<script defer src="[^"]+"></script>', "", html)
style = read("style.css") + "\n@media print { #status { display: none; } }\n"
html = html.replace("</head>", f"<style>\n{style}</style>\n</head>")

def inline(program):
    return "<script>\n" + program.replace("</script", r"<\/script") + "\n</script>"

bank_code = "globalThis.LocalExamBank = " + json.dumps(bank, ensure_ascii=True) + ";"
pensum = read("local/pensum.js") if (root / "local/pensum.js").is_file() else ""
scripts = "\n".join(map(inline, (read("catalog.js"), read("practice.js"), read("variants.js"), read("extra-tasks.js"), read("source-text.js"), read("readable.js"), bank_code, pensum, read("core.js"), read("study-tools.js"), bootstrap, app)))
assets = '<script type="application/json" id="exam-pdfs">' + json.dumps(pdfs, separators=(",", ":")) + "</script>"
html = html.replace("</body>", assets + "\n" + scripts + "\n</body>")

assert '<base ' not in html and "<script defer" not in html
assert len(pdfs) == 14 and len(bank["questions"]) == 12
out.write_text(html, encoding="utf-8")
print("LIBRARY_OUTPUT=" + json.dumps(str(out.resolve())))
print(f"{out.stat().st_size:,} bytes, {len(pdfs)} PDFs, {len(bank['questions'])} notebook questions")
