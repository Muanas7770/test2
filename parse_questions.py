import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
RAW_PATH = BASE_DIR / "questions_raw.txt"
OUTPUT_PATH = BASE_DIR / "questions-data.js"

arrow_replacements = {
    "â†’": "->",
    "â€™": "'",
    "â€œ": '"',
    "â€\u009d": '"',
    "â€“": "-",
    "â€”": "-",
    "Â": "",
}

def clean_text(value: str) -> str:
    for bad, good in arrow_replacements.items():
        value = value.replace(bad, good)
    return " ".join(value.split())

lines = RAW_PATH.read_text(encoding="utf-8").splitlines()
questions = []
section = ""
i = 0
question_pattern = re.compile(r"\*\*Q(\d+)\.\s*(.*?)\*\*")
option_pattern = re.compile(r"-\s*([A-D])\)\s*(.*)")
answer_pattern = re.compile(r"\*\*Answer:\s*([A-D])\*\*")

while i < len(lines):
    line = lines[i].strip()
    if line.startswith("## Section"):
        section = clean_text(re.sub(r"^##\s*", "", line))
        i += 1
        continue
    if line.startswith("**Q"):
        match = question_pattern.match(line)
        if not match:
            raise ValueError(f"Unable to parse question line: {line}")
        qnum = int(match.group(1))
        prompt = clean_text(match.group(2))
        options = []
        current_option = None
        answer_value = None
        i += 1
        while i < len(lines):
            raw_line = lines[i]
            stripped = raw_line.strip()
            if not stripped:
                i += 1
                continue
            if stripped.startswith("---"):
                i += 1
                continue
            answer_match = answer_pattern.match(stripped)
            if answer_match:
                answer_value = answer_match.group(1)
                i += 1
                break
            option_match = option_pattern.match(stripped)
            if option_match:
                label = option_match.group(1)
                text = clean_text(option_match.group(2))
                current_option = {"label": label, "text": text}
                options.append(current_option)
            else:
                if current_option is None:
                    raise ValueError(f"Text outside option for Q{qnum}: {stripped}")
                current_option["text"] = clean_text(f"{current_option['text']} {stripped}")
            i += 1
        if answer_value is None:
            raise ValueError(f"Missing answer for Q{qnum}")
        questions.append(
            {
                "id": qnum,
                "section": section,
                "prompt": prompt,
                "options": options,
                "answer": answer_value,
            }
        )
        continue
    i += 1

questions.sort(key=lambda item: item["id"])

serialized = json.dumps(questions, ensure_ascii=True, indent=2)
OUTPUT_PATH.write_text(
    "const QUESTIONS = Object.freeze(" + serialized + ");\nwindow.QUESTIONS = QUESTIONS;\n",
    encoding="utf-8",
)

print(f"Wrote {len(questions)} questions to {OUTPUT_PATH.name}")
