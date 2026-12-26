"""Check internal URLs, fragments and navigation in the generated site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1] / '_site'


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids, self.urls = set(), []
        self.active = self.headings = 0
        self.feed(path.read_text(encoding="utf-8"))
        assert self.active == self.headings == 1, path

    def handle_starttag(self, tag, attrs):
        info = dict(attrs)
        if 'id' in info:
            assert info['id'] not in self.ids, info['id']
            self.ids.add(info['id'])
        self.active += info.get('aria-current') == 'page'
        self.headings += tag == 'h1'
        self.urls.extend(info[k] for k in ('href','src') if k in info)


pages = {path.name: Page(path) for path in ROOT.glob('*.html')}
assert 'index.html' in pages
for name, page in pages.items():
    for url in page.urls:
        parts = urlsplit(url)
        if parts.scheme or parts.netloc:
            continue
        target = parts.path or name
        assert (ROOT / target).is_file(), (name, url)
        if parts.fragment:
            assert parts.fragment in pages[target].ids, (name, url)
print(f"Verified {len(pages)} pages and all local links.")
