#!/usr/bin/env python3
"""Archive ShoeShiner.ca pages and first-party media for the rebuild."""

from __future__ import annotations

import hashlib
import json
import mimetypes
import re
import urllib.parse
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "content" / "legacy"
ASSETS = ROOT / "public" / "legacy-assets"
SEEDS = [
    "https://shoeshiner.ca/",
    "https://shoeshiner.ca/automatic-shoe-polishing-machines",
    "https://shoeshiner.ca/shoe-polish-and-shine-cream-refill",
    "https://shoeshiner.ca/shoe-polishing-signs",
    "https://shoeshiner.ca/replacement-parts-for-shoe-shine-machines",
    "https://shoeshiner.ca/shoe-shine-machines-warranty",
    "https://shoeshiner.ca/about-electric-shoe-shine-machines",
    "https://shoeshiner.ca/order-electric-shoe-shine-machines",
    "https://shoeshiner.ca/facilities-that-use-shoe-polishing-machines",
    "https://shoeshiner.ca/blog",
    "https://shoeshiner.ca/buy-automatic-shoe-shine-machines-in-toronto-canada",
    "https://shoeshiner.ca/buy-automatic-shoe-shine-machines-in-vancouver-canada",
    "https://shoeshiner.ca/electric-shoe-shine-machines-in-ottawa-ontario",
]
HEADERS = {"User-Agent": "Mozilla/5.0 ShoeShiner rebuild archival import"}


def get(url: str) -> tuple[bytes, str]:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=35) as response:
        return response.read(), response.headers.get("Content-Type", "")


def safe_stem(url: str) -> str:
    path = urllib.parse.urlparse(url).path.rstrip("/") or "/home"
    stem = Path(path).stem.lower()
    stem = re.sub(r"[^a-z0-9]+", "-", stem).strip("-") or "asset"
    return stem[:48]


def extension(url: str, content_type: str) -> str:
    ext = Path(urllib.parse.urlparse(url).path).suffix.lower()
    if ext in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".ico"}:
        return ext
    return mimetypes.guess_extension(content_type.split(";", 1)[0]) or ".bin"


def html_links(html: str, base: str) -> tuple[set[str], set[str]]:
    pages: set[str] = set()
    assets: set[str] = set()
    for raw in re.findall(r'''(?:href|src|data-original|data-src)=["']([^"']+)["']''', html, re.I):
        url = urllib.parse.urljoin(base, raw.replace("&amp;", "&"))
        parsed = urllib.parse.urlparse(url)
        clean = urllib.parse.urlunparse(parsed._replace(fragment="", query=""))
        if parsed.hostname in {"shoeshiner.ca", "www.shoeshiner.ca"} and not Path(parsed.path).suffix:
            pages.add(clean)
        if parsed.hostname in {
            "shoeshiner.ca", "www.shoeshiner.ca", "static.tildacdn.one",
            "thb.tildacdn.one", "optim.tildacdn.one",
        } and re.search(r"\.(?:jpe?g|png|webp|gif|svg|ico)(?:$|\?)", parsed.path, re.I):
            assets.add(url)
    for raw in re.findall(r'''https://(?:static|thb|optim)\.tildacdn\.one/[^"' )]+''', html, re.I):
        if re.search(r"\.(?:jpe?g|png|webp|gif|svg|ico)(?:$|\?)", raw, re.I):
            assets.add(raw.replace("&amp;", "&"))
    return pages, assets


def main() -> None:
    ARCHIVE.mkdir(parents=True, exist_ok=True)
    ASSETS.mkdir(parents=True, exist_ok=True)
    queue = list(SEEDS)
    seen_pages: set[str] = set()
    found_assets: set[str] = set()
    manifest: dict[str, str] = {}

    while queue and len(seen_pages) < 80:
        url = queue.pop(0)
        if url in seen_pages:
            continue
        seen_pages.add(url)
        try:
            body, _ = get(url)
        except Exception as exc:  # noqa: BLE001
            print(f"skip page {url}: {exc}")
            continue
        html = body.decode("utf-8", "replace")
        path = urllib.parse.urlparse(url).path.strip("/") or "home"
        filename = re.sub(r"[^a-z0-9]+", "-", path.lower()).strip("-") + ".html"
        (ARCHIVE / filename).write_text(html, encoding="utf-8")
        pages, assets = html_links(html, url)
        found_assets.update(assets)
        for page in sorted(pages):
            if page not in seen_pages and page not in queue:
                queue.append(page)

    for url in sorted(found_assets):
        try:
            body, content_type = get(url)
        except Exception as exc:  # noqa: BLE001
            print(f"skip asset {url}: {exc}")
            continue
        digest = hashlib.sha1(url.encode()).hexdigest()[:10]
        name = f"{safe_stem(url)}-{digest}{extension(url, content_type)}"
        (ASSETS / name).write_bytes(body)
        manifest[url] = f"/legacy-assets/{name}"

    (ARCHIVE / "asset-manifest.json").write_text(
        json.dumps(manifest, indent=2, sort_keys=True), encoding="utf-8"
    )
    print(json.dumps({"pages": len(seen_pages), "assets": len(manifest)}))


if __name__ == "__main__":
    main()
