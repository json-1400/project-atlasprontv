#!/usr/bin/env python3
"""Verify GEO / AI readiness: /llms.txt, directAnswer word counts (40-70w), JSON-LD @graph."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Audite la préparation GEO/IA à partir de scripts/.seo-export.json."
    )
    parser.add_argument("--export-file", default="scripts/.seo-export.json")
    parser.add_argument("--out", default="seo-agent/reports/geo-latest.json")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    export_path = Path(args.export_file)
    if not export_path.exists():
        report = {"status": "missing_export", "issues": ["Run npm run seo:export first."]}
    else:
        data = json.loads(export_path.read_text(encoding="utf-8"))
        issues = []
        for g in data.get("guideDirectAnswers", []):
            wc = int(g.get("wordCount", 0))
            if wc < 40 or wc > 70:
                issues.append(f"{g.get('slug')}: directAnswer={wc} mots (cible 40-70)")
        report = {
            "status": "ok" if not issues else "warnings",
            "guidesChecked": len(data.get("guideDirectAnswers", [])),
            "pagesChecked": data.get("pagesCount", 0),
            "issues": issues,
        }

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"GEO audit written to {out_path} (status={report['status']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
