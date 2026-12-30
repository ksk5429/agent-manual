"""Packs the built website into one ZIP that opens by double-click, without internet.

Run it after `quarto render`:  python3 tools/offline-copy.py agent-manual-offline.zip
"""
import re, sys, zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
site, target = root / "_site", Path(sys.argv[1] if len(sys.argv) > 1 else "agent-manual-offline.zip")
version = re.search(r"Agent Manual, version ([^<\"]+)", (root / "_quarto.yml").read_text(encoding="utf-8")).group(1).strip()
start = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Agent Manual</title><meta http-equiv="refresh" content="0; url=pages/index.html">
<style>body {{ font: 1.1rem/1.6 system-ui, sans-serif; max-width: 34rem; margin: 4rem auto; padding: 0 1.2rem; }}</style></head>
<body><h1>Agent Manual</h1><p>Version {version}</p>
<p><a href="pages/index.html">Open the manual</a></p>
<p>Nothing opens? Then this file is still inside the ZIP. Close it, right-click the ZIP, choose <b>Extract All</b>, and open this file in the new folder.</p>
</body></html>
"""
files = sorted(p for p in site.rglob("*") if p.is_file() and p.name not in ("404.html", ".nojekyll"))
if not (site / "index.html").exists() or not (site / "offline.js").exists():
    sys.exit("Build the website first: quarto render")
with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("Agent Manual/Open the Agent Manual.html", start)
    for p in files:
        name = "Agent Manual/pages/" + p.relative_to(site).as_posix()
        if p.suffix != ".html":
            z.write(p, name)
            continue
        # Quarto forgets the choice of light or dark when a page is opened as a file. Browsers can keep it.
        text, n = re.subn(r"(const isFileUrl = \(\) => \{\s*return )window\.location\.protocol === 'file:'", r"\1false", p.read_text(encoding="utf-8"))
        if n != 1:
            sys.exit(f"{p.name}: the place that remembers light or dark was not found")
        z.writestr(name, text)
print(f"{target}: {len(files) + 1} files, version {version}")
