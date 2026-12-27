#!/usr/bin/env python3
"""Dependency-free structural contract for the user-focused Magrathea OSS GitHub Pages portal."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import hashlib
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
ERRORS = []


def require(condition, message):
    if not condition:
        ERRORS.append(message)


class Document(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.text = text
        self.tags = []
        self.attrs = []
        self.ids = set()
        self.links = []
        self.images = []
        self.meta = []
        self.headings = []
        self._heading = None

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        self.tags.append(tag)
        self.attrs.append((tag, values))
        if values.get("id"):
            self.ids.add(values["id"])
        if tag == "a":
            self.links.append(values)
        if tag == "img":
            self.images.append(values)
        if tag == "meta":
            self.meta.append(values)
        if tag in {"h1", "h2", "h3"} and self._heading is None:
            self._heading = [tag, ""]

    def handle_data(self, data):
        if self._heading:
            self._heading[1] += data

    def handle_endtag(self, tag):
        if self._heading and self._heading[0] == tag:
            self.headings.append((tag, " ".join(self._heading[1].split())))
            self._heading = None


def parse(path):
    require(path.is_file(), f"missing required file: {path.relative_to(ROOT)}")
    if not path.is_file():
        return None
    document = Document(path.read_text(encoding="utf-8"))
    document.feed(document.text)
    return document


required_files = [
    "index.html",
    "object-storage/index.html",
    "object-storage/benchmarks/index.html",
    "404.html",
    "assets/css/site.css",
    "assets/js/site.js",
    "assets/img/magrathea-orbit.svg",
    "assets/img/magrathea-orbit.provenance.json",
    "assets/img/og-card.png",
    "site.webmanifest",
    "robots.txt",
    "sitemap.xml",
    ".nojekyll",
    "README.md",
    "features/presentation-site.feature",
]
for filename in required_files:
    require((ROOT / filename).is_file(), f"missing required file: {filename}")

index = parse(ROOT / "index.html")
obj_page = parse(ROOT / "object-storage/index.html")
bench_page = parse(ROOT / "object-storage/benchmarks/index.html")
not_found = parse(ROOT / "404.html")


def validate_links(doc, base_dir):
    for link in doc.links:
        href = link.get("href", "")
        require(bool(href), f"anchor in {base_dir} has an empty href")
        if link.get("target") == "_blank":
            rel = set(link.get("rel", "").split())
            require({"noopener", "noreferrer"}.issubset(rel), f"external link lacks safe rel: {href}")
        if href.startswith("#"):
            require(href[1:] in doc.ids, f"fragment in {base_dir} does not resolve: {href}")
        parsed = urlparse(href)
        if href and not href.startswith("#") and not parsed.scheme and not href.startswith("mailto:"):
            target = href.split("#", 1)[0].split("?", 1)[0]
            if target:
                resolved = (ROOT / target.lstrip("/")) if target.startswith("/") else (base_dir / target)
                require(resolved.exists(), f"local link in {base_dir} does not resolve: {href}")


# Internal developer jargon must never leak onto the end-user portal
DEVELOPER_JARGON = (
    "object-store-reactive-application",
    "s3-reactive-api-adapter",
    "webdav-reactive-api-adapter",
    "samba-vfs-gateway-grpc-adapter",
    "hexagonal ports",
    "gherkin",
    "module layering invariant",
    "pure domain",
    "persistence acl",
)

# Strictly zero unannounced internal requirements across all pages
UNANNOUNCED_REQUIREMENTS = (
    "erasure coding",
    "reed-solomon",
    "deduplication",
    "paranoid_mode",
    "ratis",
    "ha3",
    "sse-kms",
    "sse-c",
    "vault transit",
    "prometheus",
    "policy studio",
    "presigned",
    "selectobjectcontent",
)

if index:
    lower = index.text.lower()
    html_tags = [attrs for tag, attrs in index.attrs if tag == "html"]
    require(html_tags and html_tags[0].get("lang") == "en", "home page must declare lang=en")
    for landmark in ("header", "nav", "main", "footer"):
        require(landmark in index.tags, f"home page is missing <{landmark}>")
    require(sum(1 for tag, _ in index.headings if tag == "h1") == 1, "home page must contain exactly one h1")
    require(any("skip-link" in a.get("class", "") for a in index.links), "home page needs a skip link")

    # All 6 generic Magrathea suite products announced on home page
    for product_id, product_heading in (
        ("object-storage", "Magrathea Object Storage"),
        ("git", "Magrathea Git"),
        ("registry", "Magrathea Registry"),
        ("pki", "Magrathea PKI & KMS"),
        ("cicd", "Magrathea CI/CD"),
        ("identity", "Magrathea Identity / OIDC"),
    ):
        require(product_id in index.ids, f"home page is missing #{product_id}")
        require(
            ("h3", product_heading) in index.headings,
            f"home page is missing product heading: {product_heading}",
        )

    # Strictly ONLY Object Storage has a product-link on the home page
    product_links = [a.get("href") for a in index.links if "product-link" in a.get("class", "")]
    require(
        product_links == ["object-storage/"],
        f"only Object Storage may expose a direct product link on home; got {product_links}",
    )
    for other_repo in ("magrathea-git", "magrathea-pki", "magrathea-registry", "magrathea-cicd", "magrathea-identity"):
        require(other_repo not in lower, f"home page must not link to non-ObjectStorage product repo: {other_repo}")

    # Promotional slogans and internal developer jargon removed
    for marketing_phrase in (
        "worlds, made to measure",
        "software made to measure",
        "enter the constellation",
        "from commit to custody",
        "the next world starts with a boundary",
    ):
        require(marketing_phrase not in lower, f"promotional copy must be removed: {marketing_phrase}")

    for unannounced in UNANNOUNCED_REQUIREMENTS:
        require(unannounced not in lower, f"home page must not announce requirement: {unannounced}")

    for jargon in DEVELOPER_JARGON:
        require(jargon not in lower, f"home page must stay user-facing (remove developer jargon: {jargon})")

    validate_links(index, ROOT)

if obj_page:
    obj_lower = obj_page.text.lower()
    require(sum(1 for tag, _ in obj_page.headings if tag == "h1") == 1, "object-storage page must contain one h1")
    for section_id in ("quickstart", "requirements", "scenarios"):
        require(section_id in obj_page.ids, f"object-storage page must expose #{section_id}")

    # Strictly the 3 active adapters and the 4th marked ...incoming
    for row_id in ("adapter-s3", "adapter-webdav", "adapter-samba", "adapter-timemachine"):
        require(row_id in obj_page.ids, f"object-storage page missing requirement row #{row_id}")
    for token in (
        "s3 reactive api adapter",
        "webdav reactive api adapter",
        "samba vfs gateway adapter",
        "apple time machine adapter",
        "...incoming",
    ):
        require(token in obj_lower, f"object-storage page missing adapter requirement token: {token}")

    require(
        any(a.get("href") == "benchmarks/" for a in obj_page.links),
        "object-storage page must link to dedicated benchmarks/ subpage",
    )

    for unannounced in UNANNOUNCED_REQUIREMENTS:
        require(unannounced not in obj_lower, f"object-storage page must not announce requirement: {unannounced}")

    for jargon in DEVELOPER_JARGON:
        require(jargon not in obj_lower, f"object-storage page must stay user-facing (remove developer jargon: {jargon})")

    validate_links(obj_page, ROOT / "object-storage")

if bench_page:
    bench_lower = bench_page.text.lower()
    for landmark in ("header", "nav", "main", "footer"):
        require(landmark in bench_page.tags, f"benchmarks page is missing <{landmark}>")
    require(sum(1 for tag, _ in bench_page.headings if tag == "h1") == 1, "benchmarks page must contain one h1")
    require(any("skip-link" in a.get("class", "") for a in bench_page.links), "benchmarks page needs a skip link")
    for section_id in ("methodology", "measurements", "reproduce"):
        require(section_id in bench_page.ids, f"benchmarks page must expose #{section_id}")

    for minio_doc_url in (
        "https://docs.min.io/aistor/operations/benchmarking/",
        "https://docs.min.io/warp/",
        "https://docs.min.io/warp/reference/cli/run/",
    ):
        require(minio_doc_url in bench_page.text, f"benchmarks page missing MinIO source citation: {minio_doc_url}")

    for unannounced in UNANNOUNCED_REQUIREMENTS:
        require(unannounced not in bench_lower, f"benchmarks page must not announce requirement: {unannounced}")

    for jargon in DEVELOPER_JARGON:
        require(jargon not in bench_lower, f"benchmarks page must stay user-facing (remove developer jargon: {jargon})")

    validate_links(bench_page, ROOT / "object-storage/benchmarks")

if not_found:
    require("Page not found" in not_found.text, "404 page needs a clear title")

css_path = ROOT / "assets/css/site.css"
if css_path.is_file():
    css = css_path.read_text(encoding="utf-8")
    for token in (":focus-visible", "prefers-reduced-motion", "forced-colors", ".product-grid", ".req-table"):
        require(token in css, f"CSS missing required functional/accessibility token: {token}")
    require("100svh" not in css, "full-screen 100svh marketing hero must not be present in CSS")

logo_path = ROOT / "assets/img/magrathea-orbit.svg"
provenance_path = ROOT / "assets/img/magrathea-orbit.provenance.json"
if logo_path.is_file() and provenance_path.is_file():
    provenance = json.loads(provenance_path.read_text(encoding="utf-8"))
    digest = hashlib.sha256(logo_path.read_bytes()).hexdigest()
    require(digest == provenance.get("sha256"), "orbit mark does not match recorded provenance")

if ERRORS:
    print("SITE CONTRACT: FAIL", file=sys.stderr)
    for error in ERRORS:
        print(f" - {error}", file=sys.stderr)
    sys.exit(1)

print("SITE CONTRACT: PASS")
