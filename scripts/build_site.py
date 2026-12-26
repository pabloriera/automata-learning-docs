"""Generate the static site with Pandoc and native MathML."""
from html import escape
from pathlib import Path
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "_site"
GROUPS = {
    "Introduction": {"index": "Overview", "project": "Learning from traces"},
    "Methods": {
        "definitions": "Definitions Summary",
        "wfst": "WFST",
        "probabilistic-automata": "Probabilistic automata",
        "iohmm": "IOHMM",
        "hmm": "HMM",
        "machines": "Mealy machines",
    },
    "Learning and evaluation": {
        "learning": "Learning algorithms",
        "metrics": "Metrics and equivalence",
    },
    "Labs": {"trace-lab": "Trace lab", "forward-lab": "Forward lab"},
    "Reference": {"bibliography": "Bibliography", "knowledge": "Knowledge base"},
}
PAGES = {key: title for group in GROUPS.values() for key, title in group.items()}


def navigation(current):
    parts = []
    for group, links in GROUPS.items():
        parts.append(f'<h3>{group}</h3>')
        for key, title in links.items():
            active = ' aria-current="page"' if key == current else ''
            parts.append(f'<a href="{key}.html"{active}>{title}</a>')
    return ''.join(parts)


def render(key):
    source = DOCS / ("knowledge/index.md" if key == "knowledge" else key + ".md")
    args = ["pandoc", "-f", "markdown-smart", "-t", "html5", "--mathml", "--wrap=none"]
    if key == "bibliography":
        args += ["--citeproc", "--bibliography", str(DOCS / "knowledge/references.bib")]
    result = subprocess.run(args + [str(source)], capture_output=True, text=True, check=True)
    if result.stderr:
        raise ValueError(result.stderr)
    body = result.stdout.replace('<table>', '<div class="scroll"><table>').replace('</table>', '</table></div>')
    return body


def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(DOCS / 'assets', OUT / 'assets')
    shutil.copy2(DOCS / 'knowledge/references.bib', OUT)
    for i, (key, title) in enumerate(PAGES.items()):
        group = next(group for group, links in GROUPS.items() if key in links)
        following = list(PAGES)[(i + 1) % len(PAGES)]
        page = f"""<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · Automata Learning</title>
<link rel="stylesheet" href="assets/site.css">
<script defer src="assets/models.js"></script><script defer src="assets/site.js"></script>
</head><body data-page="{key}">
<a class="skip" href="#content">Skip to content</a>
<aside><header><a class="brand" href="index.html"><svg width="37" height="32" viewBox="0 0 37 32" aria-hidden="true">
<path d="M7 17L19 6L30 24L7 17" stroke="currentColor" stroke-width="2" fill="none"/>
<g fill="#244d94"><circle cx="7" cy="17" r="5"/><circle cx="19" cy="6" r="5"/></g>
<circle cx="30" cy="24" r="5" fill="#087568"/></svg>Automata Learning</a>
<button id="menu" aria-controls="nav" aria-expanded="false">Menu</button></header>
<nav id="nav" aria-label="Chapters">{navigation(key)}</nav></aside>
<main id="content"><article><div class="eyebrow">{group} <span> / </span> {i+1:02d}</div>
{render(key)}
<footer><a href="{following}.html">Next · {PAGES[following]} →</a></footer>
</article></main></body></html>"""
        (OUT / f'{key}.html').write_text(page, encoding='utf-8')


if __name__ == '__main__':
    build()
