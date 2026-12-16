#!/usr/bin/env python3
"""Fetch Google Search Console search analytics for atlasprontv.net."""

from __future__ import annotations

import argparse
import json
import os
from datetime import date, timedelta
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Récupère les performances GSC (clics, impressions, CTR, position)."
    )
    parser.add_argument("--days", type=int, default=28, help="Fenêtre en jours (défaut: 28).")
    parser.add_argument(
        "--out",
        default="seo-agent/reports/gsc-latest.json",
        help="Chemin de sortie JSON.",
    )
    parser.add_argument("--dry-run", action="store_true", help="Génère un rapport vide si identifiants absents.")
    return parser.parse_args()


def fetch_gsc_data(days: int, dry_run: bool) -> dict:
    site_url = os.getenv("GSC_SITE_URL", "sc-domain:atlasprontv.net")
    creds_path = os.getenv("GSC_CREDENTIALS_PATH", "seo-agent/config/gsc-credentials.json")
    end_date = date.today() - timedelta(days=2)
    start_date = end_date - timedelta(days=days)

    if dry_run or not Path(creds_path).exists():
        return {
            "status": "skipped_no_credentials",
            "siteUrl": site_url,
            "startDate": start_date.isoformat(),
            "endDate": end_date.isoformat(),
            "rows": [],
        }

    from google.oauth2 import service_account  # type: ignore
    from googleapiclient.discovery import build  # type: ignore

    scopes = ["https://www.googleapis.com/auth/webmasters.readonly"]
    creds = service_account.Credentials.from_service_account_file(creds_path, scopes=scopes)
    service = build("searchconsole", "v1", credentials=creds)
    body = {
        "startDate": start_date.isoformat(),
        "endDate": end_date.isoformat(),
        "dimensions": ["page", "query"],
        "rowLimit": 1000,
    }
    response = service.searchanalytics().query(siteUrl=site_url, body=body).execute()
    return {
        "status": "ok",
        "siteUrl": site_url,
        "startDate": start_date.isoformat(),
        "endDate": end_date.isoformat(),
        "rows": response.get("rows", []),
    }


def main() -> int:
    args = parse_args()
    data = fetch_gsc_data(args.days, args.dry_run)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"GSC report written to {out_path} (status={data['status']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
