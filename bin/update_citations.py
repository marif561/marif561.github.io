#!/usr/bin/env python3
"""Refresh _data/citation_counts.yml with citation counts from OpenAlex.

Each paper in _bibliography/papers.bib is matched to an OpenAlex work by DOI,
arXiv id or title. If OpenAlex can't be reached, the existing file is left alone.
"""
import datetime
import json
import re
import sys
import urllib.request
from pathlib import Path

AUTHOR = "A5004870431"  # OpenAlex author id (ORCID 0000-0001-6141-0204)
ROOT = Path(__file__).resolve().parent.parent
BIB = ROOT / "_bibliography" / "papers.bib"
OUT = ROOT / "_data" / "citation_counts.yml"
SCHOLAR = ROOT / "_data" / "scholar_counts.yml"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "personal-website-citation-updater"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def norm(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def bib_entries():
    text = BIB.read_text(encoding="utf-8")
    for m in re.finditer(r"@\w+\{([^,]+),(.*?)\n\}", text, re.S):
        key, body = m.group(1).strip(), m.group(2)

        def field(name):
            f = re.search(r"\b%s\s*=\s*\{(.*?)\}\s*,?\s*\n" % name, body + "\n")
            return f.group(1) if f else ""

        yield key, field("title").replace("\\&", "&"), field("doi").lower(), field("arxiv").lower()


def scholar_counts():
    counts = {}
    if SCHOLAR.exists():
        for line in SCHOLAR.read_text(encoding="utf-8").splitlines():
            m = re.match(r"\s*([\w-]+)\s*:\s*(\d+)", line)
            if m:
                counts[m.group(1)] = int(m.group(2))
    return counts


def main():
    try:
        author = get(f"https://api.openalex.org/authors/{AUTHOR}")
        works = get(f"https://api.openalex.org/works?filter=author.id:{AUTHOR}&per-page=200"
                    "&select=title,doi,cited_by_count")["results"]
    except Exception as exc:  # keep the committed numbers if the API is down
        print(f"OpenAlex not reachable, keeping existing counts: {exc}")
        return 0

    by_doi, by_title = {}, {}
    for w in works:
        doi = (w.get("doi") or "").lower().replace("https://doi.org/", "")
        if doi:
            by_doi[doi] = w["cited_by_count"]
        t = norm(w.get("title") or "")
        by_title[t] = max(by_title.get(t, 0), w["cited_by_count"])

    counts = {}
    for key, title, doi, arxiv in bib_entries():
        n = by_doi.get(doi) or (by_doi.get(f"10.48550/arxiv.{arxiv}") if arxiv else None) or by_title.get(norm(title))
        if n:
            counts[key] = n

    # Google Scholar usually finds more citations; use its number where it is higher
    total = author.get("cited_by_count", 0)
    for key, n in scholar_counts().items():
        if n > counts.get(key, 0):
            total += n - counts.get(key, 0)
            counts[key] = n

    lines = [
        "# Citation counts from OpenAlex and Google Scholar. bin/update_citations.py refreshes this file on every build.",
        f'updated: "{datetime.date.today().isoformat()}"',
        f"total: {total}",
        f"h_index: {author.get('summary_stats', {}).get('h_index', 0)}",
        "papers:",
    ] + [f"  {k}: {v}" for k, v in sorted(counts.items(), key=lambda kv: -kv[1])]
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Updated {len(counts)} papers, total {total}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
