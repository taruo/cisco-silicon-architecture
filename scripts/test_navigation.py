import unittest
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parent.parent / "docs"

class Links(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.hrefs = []
        self.ids = []
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "a" and "href" in d:
            self.hrefs.append(d["href"])
        if "id" in d:
            self.ids.append(d["id"])

class NavigationTests(unittest.TestCase):
    def page(self, name):
        return (ROOT / name).read_text(encoding="utf-8")
    def test_home_and_product_directory(self):
        home = Links(self.page("index.html"))
        self.assertIn("products.html", home.hrefs)
        directory = Links(self.page("products.html"))
        for field in ("lan-switching", "data-center", "enterprise-wan", "service-provider", "security", "wireless"):
            self.assertIn(field + "/index.html", directory.hrefs)
        for url in ("lan-switching/9000.html#c9350-product", "lan-switching/9000.html#c9550-product", "lan-switching/9000.html#c9610-product", "security/index.html#secure-fw-modern", "wireless/index.html#meraki"):
            self.assertIn(url, directory.hrefs)
    def test_campus_toc_and_technology_links(self):
        page = self.page("lan-switching/9000.html")
        self.assertIn('class="panel localtoc"', page)
        links = Links(page)
        for anchor in ("cat9k-access", "cat9k-stack", "c9350-product", "c9550-product", "c9610-product"):
            self.assertIn("#" + anchor, links.hrefs)
            self.assertIn(anchor, links.ids)
        s1 = Links(self.page("silicon/silicon-one.html"))
        self.assertIn("../lan-switching/9000.html#c9550-product", s1.hrefs)
    def test_comparison_and_breadcrumb(self):
        page = self.page("lan-switching/index.html")
        self.assertIn('class="comparisonlanes"', page)
        self.assertIn(' / <a href="../products.html">', page)
    def test_technology_overview(self):
        links = Links(self.page("silicon/index.html"))
        self.assertIn("other.html#other-k", links.hrefs)
        self.assertIn("crypto.html#crypto-placement", links.hrefs)

if __name__ == "__main__":
    unittest.main()
