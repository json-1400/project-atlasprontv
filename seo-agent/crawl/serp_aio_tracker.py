#!/usr/bin/env python3
"""Track target keyword inventory & AI Overviews readiness from keyword-map.json."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Prépare le suivi SERP / AI Overviews pour les 46 mots-clés cibles FR."
    )
    parser.add_argument("--keyword-map", default="seo-agent/config/keyword-map.json")
    parser.add_argument("--out", default="seo-agent/reports/serp-aio-latest.json")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    km_path = Path(args.keyword_map)
    km = json.loads(km_path.read_text(encoding="utf-8"))
    tracked = [
        {
            "path": r["path"],
            "silo": r["silo"],
            "primaryKeyword": r["primaryKeyword"],
            "schemaType": r["schemaType"],
        }
        for r in km.get("routes", [])
    ]
    report = {
        "status": "ok",
        "locale": km.get("locale", "fr-FR"),
        "trackedKeywordsCount": len(tracked),
        "keywords": tracked,
    }
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"SERP/AIO tracker inventory written ({len(tracked)} keywords) -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
