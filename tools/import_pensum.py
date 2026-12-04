"""Package the course compendium for local reading."""
import argparse
import base64
import json
import mimetypes
import re
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("folder", type=Path, help="Path to Undervisning/Kompendium")
folder = parser.parse_args().folder.resolve()
chapters = []
for file in sorted(folder.glob("Kompendium_del_*.ipynb")):
    cells = []
    for cell in json.loads(file.read_text(encoding="utf-8"))["cells"]:
        kind = cell["cell_type"]
        if kind not in ("markdown", "code"):
            continue
        source = "".join(cell["source"]).strip()
        images = {}
        for name in re.findall(r'!?\[[^\]]*\]\((bilder/[^)]+)\)|src=["\'](bilder/[^"\']+)["\']', source):
            path = (folder / (name[0] or name[1])).resolve()
            mime = mimetypes.guess_type(path)[0]
            if path.is_relative_to(folder) and path.is_file() and mime in ("image/png", "image/jpeg", "image/gif", "image/webp"):
                images[name[0] or name[1]] = "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode("ascii")
        if source:
            cells.append({"kind":kind,"source":source,"images":images})
    chapters.append(cells)
if len(chapters) != 6:
    raise SystemExit("Expected the six ITGK compendium notebooks.")
out = Path(__file__).resolve().parents[1] / "local/pensum.js"
out.parent.mkdir(exist_ok=True)
out.write_text("globalThis.CourseChapters = " + json.dumps(chapters, ensure_ascii=True) + ";\n", encoding="utf-8")
print(f"Imported {len(chapters)} chapters and {sum(map(len, chapters))} cells.")
