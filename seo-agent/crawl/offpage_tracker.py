#!/usr/bin/env python3
"""Audit external links & brand entity signals (off-page / Trustpilot / no banned mirrors)."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

BANNED_DOMAINS = ("apkpure", "uptodown", "apkmirror", "aptoide")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Vérifie les signaux hors-site et la conformité des liens sortants."
    )
    parser.add_argument("--export-file", default="scripts/.seo-export.json")
    parser.add_argument("--out", default="seo-agent/reports/offpage-latest.json")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    export_path = Path(args.export_file)
    if not export_path.exists():
        report = {"status": "missing_export", "externalLinks": [], "violations": []}
    else:
        data = json.loads(export_path.read_text(encoding="utf-8"))
        external = set()
        violations = []
        for p in data.get("pages", []):
            for link in p.get("links", []):
                href = str(link.get("href", ""))
                if href.startswith("http") and "atlasprontv.net" not in href:
                    external.add(href)
                    if any(b in href.lower() for b in BANNED_DOMAINS):
                        violations.append({"path": p.get("path"), "href": href})
        report = {
            "status": "ok" if not violations else "violations_found",
            "uniqueExternalUrls": sorted(external),
            "violations": violations,
        }

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Off-page tracker written to {out_path} (status={report['status']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
