#!/usr/bin/env python3
"""Dependency-free structural contract for the protocol-centric Magrathea OSS GitHub Pages portal."""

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


PROTOCOL_SUBPAGES = (
    "object-storage/s3/index.html",
    "object-storage/smb/index.html",
    "object-storage/webdav/index.html",
    "object-storage/time-machine/index.html",
    "object-storage/sync/index.html",
)

required_files = [
    "index.html",
    "object-storage/index.html",
    "object-storage/manual/index.html",
    *PROTOCOL_SUBPAGES,
    "object-storage/benchmarks/index.html",
    "404.html",
    "assets/css/site.css",
    "assets/js/site.js",
    "assets/js/api-catalog.js",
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
manual_page = parse(ROOT / "object-storage/manual/index.html")
proto_docs = {rel: parse(ROOT / rel) for rel in PROTOCOL_SUBPAGES}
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


# Internal developer jargon must never leak onto the public portal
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

# Strictly zero unannounced internal storage engine requirements across all pages
UNANNOUNCED_REQUIREMENTS = (
    "policy studio",
)


def validate_common_hygiene(doc, label):
    lower = doc.text.lower()
    html_tags = [attrs for tag, attrs in doc.attrs if tag == "html"]
    require(html_tags and html_tags[0].get("lang") == "en", f"{label} must declare lang=en")
    for landmark in ("header", "nav", "main", "footer"):
        require(landmark in doc.tags, f"{label} is missing <{landmark}>")
    require(sum(1 for tag, _ in doc.headings if tag == "h1") == 1, f"{label} must contain exactly one h1")
    require(any("skip-link" in a.get("class", "") for a in doc.links), f"{label} needs a skip link")

    for unannounced in UNANNOUNCED_REQUIREMENTS:
        require(unannounced not in lower, f"{label} must not announce requirement: {unannounced}")
    for jargon in DEVELOPER_JARGON:
        require(jargon not in lower, f"{label} must stay free of internal module jargon: {jargon}")


if index:
    validate_common_hygiene(index, "home page")
    lower = index.text.lower()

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

    product_links = [a.get("href") for a in index.links if "product-link" in a.get("class", "")]
    require(
        product_links == ["object-storage/"],
        f"only Object Storage may expose a direct product link on home; got {product_links}",
    )
    require("s3-quality-home" in index.ids, "home page must expose #s3-quality-home")
    require(
        any(a.get("href") == "object-storage/benchmarks/#ceph-s3tests" for a in index.links),
        "home page must link to object-storage/benchmarks/#ceph-s3tests",
    )
    for other_repo in ("magrathea-git", "magrathea-pki", "magrathea-registry", "magrathea-cicd", "magrathea-identity"):
        require(other_repo not in lower, f"home page must not link to non-ObjectStorage product repo: {other_repo}")

    for marketing_phrase in (
        "worlds, made to measure",
        "software made to measure",
        "enter the constellation",
        "from commit to custody",
        "the next world starts with a boundary",
    ):
        require(marketing_phrase not in lower, f"promotional copy must be removed: {marketing_phrase}")

    validate_links(index, ROOT)

if obj_page:
    validate_common_hygiene(obj_page, "object-storage hub")
    obj_lower = obj_page.text.lower()
    for section_id in ("protocols", "namespace", "requirements", "quickstart"):
        require(section_id in obj_page.ids, f"object-storage page must expose #{section_id}")

    for row_id in ("adapter-s3", "adapter-webdav", "adapter-samba", "adapter-timemachine", "adapter-sync"):
        require(row_id in obj_page.ids, f"object-storage page missing protocol row #{row_id}")
    for token in (
        "s3 reactive api adapter",
        "webdav reactive api adapter",
        "samba vfs gateway adapter",
        "apple time machine adapter",
        "sync control adapter",
    ):
        require(token in obj_lower, f"object-storage page missing protocol adapter token: {token}")
    require("...incoming" not in obj_lower, "Object Storage protocols must not use legacy ...incoming label")
    require("planned · sb-35" not in obj_lower, "SMB / CIFS (:445 smbd + vfs_magrathea) is now Active and must not be marked Planned · SB-35")
    require("vfs_magrathea" in obj_lower, "object-storage page must document active loadable vfs_magrathea module")

    for target_href in ("s3/", "smb/", "webdav/", "time-machine/", "sync/", "manual/", "benchmarks/", "benchmarks/#ceph-s3tests"):
        require(
            any(a.get("href") == target_href for a in obj_page.links),
            f"object-storage hub must link to dedicated subpage: {target_href}",
        )
    require("s3-quality-index" in obj_page.ids, "object-storage page must expose #s3-quality-index")

    validate_links(obj_page, ROOT / "object-storage")

if manual_page:
    validate_common_hygiene(manual_page, "object-storage user manual")
    for section_id in (
        "quickstart",
        "interface",
        "files",
        "sharing-recovery",
        "devices",
        "administration",
        "adm-pipeline",
        "pipeline-chapter",
        "pipeline-visualizer",
        "yaml-builder",
        "pipeline-blocks",
        "parameter-hash",
        "s3tables-chapter",
        "s3tables-architecture",
        "s3tables-engines",
        "s3tables-maintenance",
        "acl-crypto-chapter",
        "acl-governance",
        "worm-legal-hold",
        "cryptography",
        "yaml-config-chapter",
        "api-reference-chapter",
        "scenarios",
    ):
        require(section_id in manual_page.ids, f"user manual must expose #{section_id}")
    for token in ("parameterHash", "/iceberg/v1", "/tables", "BucketOwnerEnforced", "PutObjectLegalHold", "ML-KEM-1024"):
        require(token in manual_page.text, f"unified user manual missing required technical token: {token}")
    api_catalog_path = ROOT / "assets/js/api-catalog.js"
    if api_catalog_path.is_file():
        api_js = api_catalog_path.read_text(encoding="utf-8")
        prefix = "window.MAGRATHEA_API_CATALOG = "
        idx = api_js.find(prefix)
        require(idx != -1, "api-catalog.js must assign window.MAGRATHEA_API_CATALOG")
        if idx != -1:
            catalog_data = json.loads(api_js[idx + len(prefix):].rstrip().rstrip(";"))
            require(len(catalog_data) >= 200, f"expected >= 200 individual AWS-style API operations, got {len(catalog_data)}")
            op_names = {entry.get("name") for entry in catalog_data}
            for must_have in ("CreateBucket", "PutObject", "GetObject", "ListObjectsV2", "PutObjectLegalHold", "PutObjectAcl", "SelectObjectContent", "CompleteMultipartUpload", "CreateTableBucket", "UpdateTableMetadataLocation", "IcebergCommitTransaction", "DriveStreamChanges", "WebDavLock", "AdminValidateStoragePolicy"):
                require(must_have in op_names, f"api-catalog.js missing required operation: {must_have}")
            for jargon in DEVELOPER_JARGON:
                require(jargon not in api_js.lower(), f"api-catalog.js leaked developer jargon: {jargon}")
    require(len(manual_page.images) >= 10, f"user manual must embed all 10 live UI screenshots, got {len(manual_page.images)}")
    for img in manual_page.images:
        src = img.get("src", "")
        if "assets/img/ui/" in src:
            resolved = (ROOT / "object-storage/manual" / src).resolve()
            require(resolved.is_file(), f"missing UI screenshot on disk: {src}")
            require(bool(img.get("alt", "").strip()), f"UI screenshot missing descriptive alt text: {src}")
    validate_links(manual_page, ROOT / "object-storage/manual")

for rel, doc in proto_docs.items():
    if not doc:
        continue
    validate_common_hygiene(doc, rel)
    require("scenarios" in doc.ids, f"{rel} must expose #scenarios")
    slides = [attrs for tag, attrs in doc.attrs if "data-slide" in attrs]
    step_items = [attrs for tag, attrs in doc.attrs if "data-step-item" in attrs]
    require(len(slides) >= 4, f"{rel} must contain at least 4 visual preview slides")
    require(
        len(slides) == len(step_items),
        f"{rel} must keep 1:1 parity between visual slides ({len(slides)}) and instruction steps ({len(step_items)})",
    )
    validate_links(doc, (ROOT / rel).parent)

if bench_page:
    validate_common_hygiene(bench_page, "benchmarks page")
    for section_id in ("methodology", "measurements", "conformance", "ceph-s3tests", "ceph-s3tests-excluded", "reproduce"):
        require(section_id in bench_page.ids, f"benchmarks page must expose #{section_id}")
    require("931 / 931" in bench_page.text, "benchmarks page must display 931 / 931 executable Standard AWS CI score")

    for minio_doc_url in (
        "https://docs.min.io/aistor/operations/benchmarking/",
        "https://docs.min.io/warp/",
        "https://docs.min.io/warp/reference/cli/run/",
    ):
        require(minio_doc_url in bench_page.text, f"benchmarks page missing MinIO source citation: {minio_doc_url}")

    require(
        "https://github.com/ceph/ceph/tree/main/src/test/rgw/s3-tests" in bench_page.text,
        "benchmarks page missing upstream ceph/ceph s3-tests source citation",
    )
    require("c8ec34128db" in bench_page.text, "benchmarks page missing pinned ceph/ceph commit c8ec34128db")
    failed_test_items = sum(
        1 for tag, attrs in bench_page.attrs if tag == "li" and "data-failed-test" in attrs
    )
    require(
        failed_test_items == 17,
        f"benchmarks page must list all 17 failed ceph/ceph s3-tests items, got {failed_test_items}",
    )

    validate_links(bench_page, ROOT / "object-storage/benchmarks")

if not_found:
    require("Page not found" in not_found.text, "404 page needs a clear title")

css_path = ROOT / "assets/css/site.css"
if css_path.is_file():
    css = css_path.read_text(encoding="utf-8")
    for token in (":focus-visible", "prefers-reduced-motion", "forced-colors", ".product-grid", ".protocol-grid", ".req-table"):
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
