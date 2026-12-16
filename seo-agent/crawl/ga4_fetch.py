#!/usr/bin/env python3
"""Fetch GA4 sessions and e-commerce funnel events (view_item, begin_checkout, purchase)."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Récupère les métriques GA4 e-commerce et pages de destination."
    )
    parser.add_argument("--days", type=int, default=28, help="Fenêtre en jours.")
    parser.add_argument("--out", default="seo-agent/reports/ga4-latest.json")
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def fetch_ga4(days: int, dry_run: bool) -> dict:
    property_id = os.getenv("GA4_PROPERTY_ID", "").strip()
    creds_path = os.getenv("GSC_CREDENTIALS_PATH", "seo-agent/config/gsc-credentials.json")

    if dry_run or not property_id or not Path(creds_path).exists():
        return {
            "status": "skipped_no_credentials",
            "propertyId": property_id or None,
            "days": days,
            "events": [],
        }

    from google.analytics.data_v1beta import BetaAnalyticsDataClient  # type: ignore
    from google.analytics.data_v1beta.types import (  # type: ignore
        DateRange,
        Dimension,
        Metric,
        RunReportRequest,
    )

    os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = creds_path
    client = BetaAnalyticsDataClient()
    req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[DateRange(start_date=f"{days}daysAgo", end_date="today")],
        dimensions=[Dimension(name="eventName"), Dimension(name="landingPagePlusQueryString")],
        metrics=[Metric(name="eventCount"), Metric(name="sessions")],
    )
    resp = client.run_report(req)
    rows = [
        {
            "event": row.dimension_values[0].value,
            "landingPage": row.dimension_values[1].value,
            "eventCount": int(row.metric_values[0].value),
            "sessions": int(row.metric_values[1].value),
        }
        for row in resp.rows
    ]
    return {"status": "ok", "propertyId": property_id, "days": days, "events": rows}


def main() -> int:
    args = parse_args()
    data = fetch_ga4(args.days, args.dry_run)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"GA4 report written to {out_path} (status={data['status']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
