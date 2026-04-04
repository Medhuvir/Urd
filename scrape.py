#!/usr/bin/env python3
"""
Scraper for dannemirovsky.com/portfolio
Run this locally (not in Claude Code) to download the site.

Usage:
    pip install requests beautifulsoup4 lxml
    python scrape.py

Output:
    ./site/  — local copy of the portfolio, ready to open in browser
"""

import os
import re
import time
import urllib.parse
from pathlib import Path

import requests
from bs4 import BeautifulSoup

BASE_URL = "https://www.dannemirovsky.com"
PORTFOLIO_URL = f"{BASE_URL}/portfolio"
PASSWORD = "makeitso"
OUT_DIR = Path("site")

SESSION = requests.Session()
SESSION.headers.update({
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/120.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
})

VISITED_PAGES = set()
DOWNLOADED_ASSETS = set()


def url_to_local_path(url: str) -> Path:
    """Convert an absolute URL to a local file path under OUT_DIR."""
    parsed = urllib.parse.urlparse(url)
    path = parsed.path.lstrip("/") or "index.html"
    if parsed.query:
        # encode query string into filename
        path = path.rstrip("/") + "_" + re.sub(r"[^a-zA-Z0-9_.-]", "_", parsed.query)
    if not Path(path).suffix:
        path = path.rstrip("/") + "/index.html"
    return OUT_DIR / path


def save(local_path: Path, content: bytes):
    local_path.parent.mkdir(parents=True, exist_ok=True)
    local_path.write_bytes(content)
    print(f"  saved → {local_path}")


def download_asset(url: str) -> str:
    """Download a static asset (CSS/JS/image/font). Returns the local relative path."""
    if url in DOWNLOADED_ASSETS:
        local = url_to_local_path(url)
        return str(local)

    DOWNLOADED_ASSETS.add(url)
    try:
        r = SESSION.get(url, timeout=20)
        r.raise_for_status()
    except Exception as e:
        print(f"  [warn] failed to download asset {url}: {e}")
        return url

    local = url_to_local_path(url)
    save(local, r.content)
    return str(local)


def rewrite_css_urls(css_text: str, css_url: str) -> str:
    """Rewrite url(...) references inside CSS to local paths."""
    def replace_url(m):
        inner = m.group(1).strip("'\"")
        if inner.startswith("data:") or inner.startswith("#"):
            return m.group(0)
        abs_url = urllib.parse.urljoin(css_url, inner)
        if urllib.parse.urlparse(abs_url).netloc == urllib.parse.urlparse(BASE_URL).netloc:
            local = download_asset(abs_url)
            # make relative to the CSS file's directory
            css_local = url_to_local_path(css_url)
            try:
                rel = os.path.relpath(local, str(css_local.parent))
            except ValueError:
                rel = "/" + local
            return f"url('{rel}')"
        return m.group(0)

    return re.sub(r"url\(([^)]+)\)", replace_url, css_text)


def process_page(url: str, html: str) -> str:
    """
    Parse HTML, download all assets, rewrite links to local paths.
    Returns rewritten HTML string.
    """
    soup = BeautifulSoup(html, "lxml")
    page_local = url_to_local_path(url)

    def local_rel(abs_url: str) -> str:
        local = url_to_local_path(abs_url)
        try:
            return os.path.relpath(str(local), str(page_local.parent))
        except ValueError:
            return "/" + str(local)

    # --- CSS ---
    for tag in soup.find_all("link", rel=lambda r: r and "stylesheet" in r):
        href = tag.get("href", "")
        abs_href = urllib.parse.urljoin(url, href)
        if urllib.parse.urlparse(abs_href).netloc == urllib.parse.urlparse(BASE_URL).netloc:
            try:
                r = SESSION.get(abs_href, timeout=20)
                r.raise_for_status()
                rewritten_css = rewrite_css_urls(r.text, abs_href)
                local_css = url_to_local_path(abs_href)
                save(local_css, rewritten_css.encode("utf-8"))
                DOWNLOADED_ASSETS.add(abs_href)
                tag["href"] = local_rel(abs_href)
            except Exception as e:
                print(f"  [warn] CSS {abs_href}: {e}")

    # --- JS ---
    for tag in soup.find_all("script", src=True):
        src = tag.get("src", "")
        abs_src = urllib.parse.urljoin(url, src)
        if urllib.parse.urlparse(abs_src).netloc == urllib.parse.urlparse(BASE_URL).netloc:
            download_asset(abs_src)
            tag["src"] = local_rel(abs_src)

    # --- Images / videos / audio ---
    for attr, tags in [("src", ["img", "video", "audio", "source"]),
                        ("href", ["a"]),
                        ("data-src", ["img"])]:
        for tag in soup.find_all(tags):
            val = tag.get(attr, "")
            if not val:
                continue
            abs_val = urllib.parse.urljoin(url, val)
            parsed = urllib.parse.urlparse(abs_val)
            if parsed.netloc != urllib.parse.urlparse(BASE_URL).netloc:
                continue
            ext = Path(parsed.path).suffix.lower()
            # download media assets; skip internal page links
            if ext in {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg",
                       ".mp4", ".webm", ".mp3", ".woff", ".woff2", ".ttf", ".otf", ".pdf"}:
                download_asset(abs_val)
                tag[attr] = local_rel(abs_val)
            elif attr == "href" and ext not in {".html", ""} and ext != "":
                download_asset(abs_val)
                tag[attr] = local_rel(abs_val)

    return str(soup)


def unlock_portfolio():
    """Handle password gate if present (Squarespace / custom form)."""
    print(f"Fetching {PORTFOLIO_URL} ...")
    r = SESSION.get(PORTFOLIO_URL, timeout=20)

    # Squarespace password page posts to /api/auth/form/password
    if "password" in r.url or r.status_code in (401, 403) or "password" in r.text.lower():
        print("Password gate detected — submitting password ...")
        soup = BeautifulSoup(r.text, "lxml")

        # find form action
        form = soup.find("form")
        action = PORTFOLIO_URL  # default
        if form:
            action = urllib.parse.urljoin(BASE_URL, form.get("action", PORTFOLIO_URL))

        # Squarespace CSRF token
        token_input = soup.find("input", {"name": re.compile(r"token|csrf|_form", re.I)})
        token_val = token_input["value"] if token_input else ""

        payload = {
            "password": PASSWORD,
        }
        if token_val:
            token_name = token_input["name"]
            payload[token_name] = token_val

        # Some Squarespace sites use JSON endpoint
        headers_json = {"Content-Type": "application/x-www-form-urlencoded",
                        "Referer": PORTFOLIO_URL}
        rp = SESSION.post(action, data=payload, headers=headers_json,
                          allow_redirects=True, timeout=20)
        print(f"  POST {action} → {rp.status_code}")
        if rp.status_code >= 400:
            # Try Squarespace JSON auth
            json_action = f"{BASE_URL}/api/auth/form/password"
            rj = SESSION.post(json_action,
                              json={"password": PASSWORD, "pageId": ""},
                              headers={"Content-Type": "application/json",
                                       "Referer": PORTFOLIO_URL},
                              timeout=20)
            print(f"  JSON auth → {rj.status_code}: {rj.text[:200]}")

        # Re-fetch after auth
        r = SESSION.get(PORTFOLIO_URL, timeout=20)

    return r


def crawl(url: str, depth: int = 2):
    """Recursively crawl internal pages up to `depth` levels."""
    if url in VISITED_PAGES or depth < 0:
        return
    VISITED_PAGES.add(url)

    print(f"\nCrawling ({depth}): {url}")
    try:
        r = SESSION.get(url, timeout=20)
        r.raise_for_status()
    except Exception as e:
        print(f"  [error] {e}")
        return

    html = process_page(url, r.text)
    local = url_to_local_path(url)
    save(local, html.encode("utf-8"))

    if depth == 0:
        return

    # find internal links to follow
    soup = BeautifulSoup(r.text, "lxml")
    for a in soup.find_all("a", href=True):
        href = a["href"]
        abs_href = urllib.parse.urljoin(BASE_URL, href)
        parsed = urllib.parse.urlparse(abs_href)
        if parsed.netloc == urllib.parse.urlparse(BASE_URL).netloc:
            if abs_href not in VISITED_PAGES:
                time.sleep(0.3)  # be polite
                crawl(abs_href, depth - 1)


def main():
    OUT_DIR.mkdir(exist_ok=True)

    # Step 1: unlock the portfolio
    r = unlock_portfolio()
    print(f"Portfolio page status: {r.status_code}")
    if r.status_code >= 400:
        print("[fatal] Could not access portfolio. Check password or URL.")
        return

    # Step 2: save the portfolio index
    html = process_page(PORTFOLIO_URL, r.text)
    save(url_to_local_path(PORTFOLIO_URL), html.encode("utf-8"))

    # Step 3: crawl linked pages within the portfolio
    soup = BeautifulSoup(r.text, "lxml")
    internal_links = set()
    for a in soup.find_all("a", href=True):
        href = a["href"]
        abs_href = urllib.parse.urljoin(BASE_URL, href)
        if urllib.parse.urlparse(abs_href).netloc == urllib.parse.urlparse(BASE_URL).netloc:
            if abs_href not in VISITED_PAGES:
                internal_links.add(abs_href)

    for link in sorted(internal_links):
        time.sleep(0.3)
        crawl(link, depth=1)

    print(f"\nDone. Site saved to ./{OUT_DIR}/")
    print("Open site/portfolio/index.html in your browser to preview.")


if __name__ == "__main__":
    main()
