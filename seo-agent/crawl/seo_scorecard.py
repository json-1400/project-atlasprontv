#!/usr/bin/env python3
"""5-pillar SEO/GEO scorecard with French Kandel-Moles readability & IPTV LSI entity coverage."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

IPTV_LSI_ENTITIES = [
    "atlas pro",
    "downloader",
    "tizen",
    "webos",
    "xtream",
    "m3u",
    "fire tv",
    "android tv",
    "epg",
    "vod",
    "dns",
]


def count_syllables_fr(word: str) -> int:
    vowels = re.findall(r"[aeiouyàâäéèêëîïôöùûü]+", word.lower())
    return max(1, len(vowels))


def kandel_moles_score(text: str) -> float:
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
    words = re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿ0-9'-]+", text)
    if not sentences or not words:
        return 0.0
    asl = len(words) / len(sentences)
    syllables = sum(count_syllables_fr(w) for w in words)
    asw = syllables / len(words)
    return round(207.0 - (1.015 * asl) - (73.6 * asw), 2)


def score_page(page: dict) -> dict:
    body = page.get("bodyText", "")
    lower_body = body.lower()
    lsi_hits = [ent for ent in IPTV_LSI_ENTITIES if ent in lower_body]
    readability = kandel_moles_score(body)

    technical = 100 if page.get("canonical") and page.get("hreflangs") else 50
    onpage = 100 if page.get("h1Count") == 1 and 30 <= len(page.get("title", "")) <= 68 else 60
    geo = 100 if len(page.get("jsonLds", [])) > 0 else 40
    lsi_score = min(100, round((len(lsi_hits) / len(IPTV_LSI_ENTITIES)) * 140))
    readability_score = 100 if 30 <= readability <= 85 else 70

    overall = round((technical + onpage + geo + lsi_score + readability_score) / 5, 1)
    return {
        "path": page.get("path"),
        "overall": overall,
        "pillars": {
            "technical": technical,
            "onpage": onpage,
            "geo": geo,
            "readabilityKandelMoles": readability,
            "readabilityScore": readability_score,
            "lsiEntitiesMatched": len(lsi_hits),
            "lsiScore": lsi_score,
        },
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Calcule le scorecard SEO 5 piliers + lisibilité Kandel-Moles + entités LSI IPTV."
    )
    parser.add_argument("--export-file", default="scripts/.seo-export.json")
    parser.add_argument("--out", default="seo-agent/reports/scorecard-latest.json")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    export_path = Path(args.export_file)
    if not export_path.exists():
        report = {"status": "missing_export", "pages": []}
    else:
        data = json.loads(export_path.read_text(encoding="utf-8"))
        pages = [score_page(p) for p in data.get("pages", []) if "noindex" not in p.get("robots", "")]
        avg = round(sum(p["overall"] for p in pages) / len(pages), 1) if pages else 0.0
        report = {"status": "ok", "averageScore": avg, "pagesScored": len(pages), "pages": pages}

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Scorecard written to {out_path} (avg={report.get('averageScore', 0)})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
