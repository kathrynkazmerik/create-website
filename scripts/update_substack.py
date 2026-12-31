#!/usr/bin/env python3
"""Fetch the Held Between the Lines Substack feed and save the latest posts
to assets/data/substack.json for the Book Club page.

Run by .github/workflows/substack.yml on a schedule. Uses only the standard
library. If the feed can't be read, the existing file is left untouched.
"""
import html, json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

FEED = os.environ.get("SUBSTACK_FEED", "https://heldbetweenthelinesyyc.substack.com/feed")
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "data", "substack.json")
MAX_POSTS = 6
NS = {"content": "http://purl.org/rss/1.0/modules/content/"}


def text_of(markup):
    """Turn post HTML into plain text."""
    markup = re.sub(r"(?is)<(script|style|figure|figcaption)[^>]*>.*?</\1>", " ", markup or "")
    markup = re.sub(r"(?s)<[^>]+>", " ", markup)
    return re.sub(r"\s+", " ", html.unescape(markup)).strip()


def shorten(text, limit=220):
    if len(text) <= limit:
        return text
    cut = text[:limit].rsplit(" ", 1)[0].rstrip(",;:.–—-")
    return cut + "…"


def main():
    req = urllib.request.Request(FEED, headers={"User-Agent": "createcounselling.com feed reader"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            root = ET.fromstring(r.read())
    except Exception as e:  # network or parse problem: keep what we have
        print(f"Could not read {FEED}: {e}", file=sys.stderr)
        return 1

    posts = []
    for item in root.iterfind("./channel/item"):
        link = (item.findtext("link") or "").strip()
        title = text_of(item.findtext("title"))
        if not title or not link.startswith("https://"):
            continue
        content = item.findtext("content:encoded", default="", namespaces=NS)
        excerpt = text_of(item.findtext("description")) or text_of(content)
        image = ""
        enc = item.find("enclosure")
        if enc is not None and (enc.get("type") or "").startswith("image/"):
            image = enc.get("url") or ""
        if not image:
            m = re.search(r'<img[^>]+src="(https://[^"]+)"', content or "")
            image = html.unescape(m.group(1)) if m else ""
        try:
            date = parsedate_to_datetime(item.findtext("pubDate")).date().isoformat()
        except Exception:
            date = ""
        posts.append({"title": title, "url": link, "date": date,
                      "excerpt": shorten(excerpt), "image": image if image.startswith("https://") else ""})
        if len(posts) == MAX_POSTS:
            break

    data = {"source": FEED, "posts": posts}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"Saved {len(posts)} posts from {FEED}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
