"""Check documentation paths and Speaking manifests. Run after staging new files."""
import json
import posixpath
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
ARCHIVES = {"docs/HAMKORLIK.md", "docs/KEYINGI_SESSIYA.md"}
LINK = re.compile(r'''\]\(([^)\s]+)\)|(?:src|href)=["']([^"']+)["']''')


def load(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def check(files):
    problems = []
    directories = {str(parent) for f in files for parent in Path(f).parents}
    docs = sorted(f for f in files - ARCHIVES if f.endswith(".md"))
    gallery = "docs/screenshots/README.md"
    images = set()
    links = 0
    for doc in docs:
        text = (ROOT / doc).read_text(encoding="utf-8")
        for match in LINK.finditer(re.sub(r"```.*?```", "", text, flags=re.S)):
            url = urlsplit(match[1] or match[2])
            if url.scheme or url.netloc or not url.path:
                continue
            links += 1
            path = posixpath.normpath(posixpath.join(posixpath.dirname(doc), unquote(url.path)))
            if path not in files and path not in directories:
                problems.append(f"{doc}: missing {path}")
            if doc == gallery and path.endswith(".jpg"):
                images.add(path)

    shots = {f for f in files if f.startswith("docs/screenshots/") and f.endswith(".jpg")}
    if not shots or images != shots:
        problems.append(f"Gallery mismatch: {sorted(images ^ shots)}")

    cards = 0
    for part, field in (("p12", "pairs"), ("p2", "pics")):
        base = f"ml-speaking/{part}/v1/"
        bank = load(f"fronted/{base}{part}.json")
        built = load(f"fronted/ml-sk/{part}.v1.json")
        audio = load(f"fronted/ml-sk/{part}.audio.v1.json")
        rows = {r["id"]: r for r in built[field]}
        ids = {r["id"] for r in bank}
        if not ids or not (len(ids) == len(bank) == len(built[field]) and ids == rows.keys() == audio.keys()):
            problems.append(f"{part}: duplicate or inconsistent IDs")
        for item in bank:
            key = item["id"]
            row = rows.get(key, {})
            cards += 1
            if len(item["qs"]) != 3 or item["qs"] != row.get("qs"):
                problems.append(f"{key}: questions differ")
            if part == "p12":
                pics, output = item["pics"], row.get("pics")
                times, expected = row.get("sec"), [45, 30, 30]
                if len(pics) != 2 or item["seconds"] != expected:
                    problems.append(f"{key}: invalid pair or timing")
            else:
                pics, output = [item["pic"]], [row.get("pic")]
                times = built.get("sec")
                expected = [item["prepSeconds"], item["speakSeconds"]]
                if expected != [60, 120]:
                    problems.append(f"{key}: unexpected preparation or speaking time")
            if times != expected or output != [dict(p, url=base + p["url"]) for p in pics]:
                problems.append(f"{key}: stale picture or timing data")
            for path in [base + p["url"] for p in pics] + [audio.get(key, {}).get("a", "")]:
                if "fronted/" + path not in files:
                    problems.append(f"{key}: missing {path}")
    if problems:
        raise SystemExit("\n".join(problems))
    print(f"OK: {len(docs)} Markdown files, {links} local paths, {len(shots)} screenshots, {cards} Speaking cards")


if __name__ == "__main__":
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
    check(set(tracked) - {""})
