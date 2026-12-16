#!/usr/bin/env python3
"""Cluster support tickets from Supabase to surface new FAQ / guide SEO opportunities."""

from __future__ import annotations

import argparse
import json
import os
from collections import Counter
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Analyse les tickets support Supabase pour détecter de nouveaux sujets SEO/FAQ."
    )
    parser.add_argument("--limit", type=int, default=200)
    parser.add_argument("--out", default="seo-agent/reports/tickets-seo-intel.json")
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    url = os.getenv("SUPABASE_URL", "").strip()
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()

    if args.dry_run or not url or not key:
        report = {"status": "skipped_no_credentials", "categories": {}, "topTerms": []}
    else:
        from supabase import create_client  # type: ignore

        client = create_client(url, key)
        res = client.table("tickets").select("category,subject").limit(args.limit).execute()
        rows = res.data or []
        cat_counts = Counter(r.get("category", "autre") for r in rows)
        words = Counter(
            w.lower()
            for r in rows
            for w in str(r.get("subject", "")).split()
            if len(w) >= 4
        )
        report = {
            "status": "ok",
            "ticketsAnalyzed": len(rows),
            "categories": dict(cat_counts),
            "topTerms": words.most_common(20),
        }

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Tickets SEO intel written to {out_path} (status={report['status']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
