"""Copy the selected exam PDFs and convert literal notebook exercises to browser data."""
import argparse
import ast
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PDFS = {
    "s26": ("2026 kont", "Eksamen-TDT4110-Sommer-26.pdf", "LF-Eksamen-TDT4110-sommer-26.pdf"),
    "h25a": ("2025 ord", "Eksamen-TDT4110-H25-0900.pdf", "LF-Eksamen-TDT4110-H25-0900.pdf"),
    "h25b": ("2025 ord", "Eksamen-TDT4110-H25-1500.pdf", "LF-Eksamen-TDT4110-H25-1500.pdf"),
    "k25": ("2025 kont", "Eksamen-TDT4110-kont25.pdf", "LF-TDT4110-kont-25-automatisk-rettet.pdf"),
    "h24a": ("2024 ord/Sett 1", "TDT4110 2024 sett 1.pdf", "LF TDT4110 2024 sett 1.pdf"),
    "h24b": ("2024 ord/Sett 2", "TDT4110 2024 sett 2.pdf", "LF TDT4110 2024 sett 2.pdf"),
    "k24": ("2024 kont", "TDT4110 2024 kont.pdf", "LF TDT4110 2024 kont.pdf"),
}
MODULES = {"h25a": ("interaktiv_h25_1.py", set(range(6, 13))),
           "s26": ("interaktiv_s26.py", {7, 10, 11, 12, 13})}
EXPLANATIONS = {
    "h25a-6": "Bruk snitt for dyr to medlemmer har felles. Fjern dyr som også finnes hos andre medlemmer.",
    "h25a-7": "Les matrisen fra fil, iterer over radene og oppdater negative elementer før du skriver hele matrisen tilbake.",
    "h25a-8": "Partalls- og oddetallsindekser skiller x- og y-koordinatene for hver trekant.",
    "h25a-9": "Del gjentatte ganger med samme faktor før du går videre til neste og registrer eksponenten.",
    "h25a-10": "Oppsummer hver indre liste før du går videre til neste rad.",
    "h25a-11": "Hold orden på hvilke elementer som allerede er tatt med, samtidig som du tester om de finnes i remaining.",
    "h25a-12": "Vinduer må kuttes ved arraykantene. Bruk en midlertidig verdi, slik at en endring ikke påvirker tester for senere naboer.",
    "s26-7": "Tell hver rad høyst én gang. Gå videre til neste rad ved første tall som oppfyller begge betingelser.",
    "s26-10": "find gir -1 for en bokstav som mangler. Heltallsdivisjon med tre identifiserer kanten.",
    "s26-11": "Sjekk både overgangen mellom to ord og om alle de gyldige bokstavene faktisk er brukt.",
    "s26-12": "Hver kurve får sitt eget x-array ut fra ønsket intervall og antall prøvepunkter.",
    "s26-13": "Aktiviteter på forskjellige dager kan ikke kollidere. På samme dag overlapper intervallene bare når begge begynner før den andre slutter.",
}


def notebook_questions(source, exam_id, selected, output):
    module = ast.parse(source.read_text(encoding="utf-8-sig"), filename=str(source))
    questions = {}
    images = []
    for node in module.body:
        name = re.fullmatch(r"oppgave(\d+)", node.name) if isinstance(node, ast.FunctionDef) else None
        if not name or int(name[1]) not in selected:
            continue
        values = {}
        for statement in node.body:
            if isinstance(statement, ast.Assign) and isinstance(statement.targets[0], ast.Name):
                values[statement.targets[0].id] = ast.literal_eval(statement.value)

        def value(node):
            if isinstance(node, ast.Name):
                return values[node.id]
            return ast.literal_eval(node)

        call = next(statement.value for statement in node.body
                    if isinstance(statement, ast.Expr) and isinstance(statement.value, ast.Call))
        template = value(call.args[0]).strip("\n")
        choices = value(call.args[1])
        options = {kw.arg: kw.value for kw in call.keywords}
        drag = call.func.attr == "drag_fill"
        bank = []
        if drag:
            answers = choices
            bank = choices + (value(options["distractors"]) if "distractors" in options else [])
            bank.sort(key=str.casefold)
            choices = [sorted(set(bank), key=str.casefold) for _ in answers]
        else:
            answers = [row[index] for row, index in zip(choices, value(call.args[2]), strict=True)]
        placeholders = {int(token) for token in re.findall(r"\{(\d+)\}", template)}
        if placeholders != set(range(len(answers))):
            raise ValueError(f"Uventede kodefelter i {source.name}, oppgave {name[1]}")
        qid = f"{exam_id}-{name[1]}"
        question = {
            "type": "order" if drag else "fill",
            "template": template,
            "bank": bank,
            "prompt": value(options["question_text"]).strip(),
            "rows": [{"label": f"Felt {i}", "answer": answer, "options": row}
                     for i, (answer, row) in enumerate(zip(answers, choices, strict=True), start=1)],
            "explanation": EXPLANATIONS[qid],
        }
        if "img_src" in options:
            picture_name = ast.literal_eval(options["img_src"].args[0])
            if Path(picture_name).name != picture_name:
                raise ValueError(f"Ugyldig bildefil: {picture_name}")
            images.append((source.parent / picture_name, output / picture_name))
            question["figure"] = f"local/{picture_name}"
        questions[qid] = question
    if len(questions) != len(selected):
        raise ValueError(f"Forventet {len(selected)} oppgaver i {source}, fant {len(questions)}")
    return questions, images


def prepare(package):
    output = ROOT / "local"
    copies = []
    for exam_id, (folder, question, solution) in PDFS.items():
        for kind, name in (("question", question), ("solution", solution)):
            source = package / "nyere-eksamener" / folder / name
            if source.read_bytes()[:5] != b"%PDF-":
                raise ValueError(f"Ugyldig PDF: {source}")
            copies.append((source, output / f"{exam_id}-{kind}.pdf"))

    questions = {}
    for exam_id, (name, selected) in MODULES.items():
        source = package / "Undervisning" / "Forelesninger" / "uke46" / "Files" / name
        items, images = notebook_questions(source, exam_id, selected, output)
        questions.update(items)
        copies.extend(images)
    if any(not src.is_file() for src, _ in copies):
        raise FileNotFoundError("Minst én fil i eksamenspakken mangler.")

    output.mkdir(exist_ok=True)
    for src, dst in copies:
        shutil.copyfile(src, dst)
    bank = json.dumps({"pdfs": list(PDFS), "questions": questions}, ensure_ascii=True, indent=2)
    (output / "bank.js").write_text("globalThis.LocalExamBank = " + bank + ";\n", encoding="utf-8")
    print(f"Klargjorde {len(PDFS)} eksamenssett og {len(questions)} kodeoppgaver i local/.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package", type=Path, help="Mappen ITGK-eksamenspakke")
    prepare(parser.parse_args().package)

