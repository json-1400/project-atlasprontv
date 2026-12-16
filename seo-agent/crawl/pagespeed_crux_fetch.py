#!/usr/bin/env python3
"""Fetch Google PageSpeed Insights & CrUX mobile scores for priority URLs."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen


DEFAULT_PATHS = [
    "/",
    "/abonnements/12-mois",
    "/applications/ontv-apk",
    "/guides/installer-atlas-pro-samsung-smart-tv",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Vérifie les scores Lighthouse Mobile (cible >= 92) et CLS (= 0.00) via PSI."
    )
    parser.add_argument("--site-url", default="https://www.atlasprontv.net")
    parser.add_argument("--out", default="seo-agent/reports/psi-latest.json")
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def query_psi(url: str, api_key: str) -> dict:
    params = {"url": url, "strategy": "mobile", "category": "performance"}
    if api_key:
        params["key"] = api_key
    endpoint = f"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?{urlencode(params)}"
    with urlopen(endpoint, timeout=30) as resp:  # nosec B310
        payload = json.loads(resp.read().decode("utf-8"))
    cats = payload.get("lighthouseResult", {}).get("categories", {})
    audits = payload.get("lighthouseResult", {}).get("audits", {})
    perf = cats.get("performance", {}).get("score")
    cls_val = audits.get("cumulative-layout-shift", {}).get("numericValue")
    lcp_val = audits.get("largest-contentful-paint", {}).get("numericValue")
    return {
        "url": url,
        "mobileScore": round(perf * 100) if isinstance(perf, (int, float)) else None,
        "cls": cls_val,
        "lcpMs": round(lcp_val) if isinstance(lcp_val, (int, float)) else None,
    }


def main() -> int:
    args = parse_args()
    api_key = os.getenv("PSI_API_KEY", "").strip()
    results = []
    if args.dry_run:
        results = [{"url": f"{args.site_url}{p}", "status": "dry_run"} for p in DEFAULT_PATHS]
    else:
        for p in DEFAULT_PATHS:
            target = f"{args.site_url}{'' if p == '/' else p}"
            try:
                results.append(query_psi(target, api_key))
            except Exception as exc:
                results.append({"url": target, "error": str(exc)})

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps({"results": results}, indent=2), encoding="utf-8")
    print(f"PSI report written to {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
