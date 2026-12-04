"""Extract exercise text from the previously inspected exam text archive."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
archive = Path.home() / 'Documents/Codex/2026-12-03/br/work/exam-texts.json'
sources = json.loads(archive.read_text(encoding='utf-8'))
source_names = {'s26': 'Sommer-26', 'h25a': 'H25-0900', 'h25b': 'H25-1500',
                'k25': 'kont25', 'h24a': '2024 sett 1', 'h24b': '2024 sett 2', 'k24': '2024 kont'}
catalog_file = root / 'local/catalog-export.json'
catalog = json.loads(catalog_file.read_text(encoding='utf-8'))
result = {}
for exam in catalog:
    src = next(s for s in sources if source_names[exam['id']] in s['file'])
    for question in exam['questions']:
        pages = src['pages'][question['first'] - 1:question['last']]
        text = '\n\n'.join(pages)
        text = re.split(r'Her kan du kladde|Useful Functions and Methods', text)[0]
        lines = [line.rstrip() for line in text.splitlines()
                 if not re.match(r'^\s*(?:TDT4110.*|\d+/\d+|Maks poeng:.*|Velg alternativ|Skriv svaret ditt her\. Endringer blir lagret automatisk\.|Words:.*)\s*$', line)]
        text = '\n'.join(lines).strip()
        text = re.sub(r'\n[ \t]*\n(?:[ \t]*\n)+', '\n\n', text)
        result[question['id']] = {'sourceText': text}
(root / 'source-text.js').write_text('const SourceText = ' + json.dumps(result, ensure_ascii=True) + ';\n', encoding='utf-8')
print(f'Prepared text for {len(result)} historical exercises.')
