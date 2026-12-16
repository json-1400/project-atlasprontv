#!/usr/bin/env python3
"""Weekly SEO/GEO orchestration runner for atlasprontv.net."""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Exécute le cycle hebdomadaire complet seo-agent."
    )
    parser.add_argument("--dry-run", action="store_true", help="Mode sans appels API externes.")
    return parser.parse_args()


def run_step(script_name: str, extra_args: list[str]) -> None:
    script_path = Path(__file__).resolve().parent / script_name
    cmd = [sys.executable, str(script_path), *extra_args]
    print(f"Running: {' '.join(cmd)}")
    subprocess.run(cmd, check=True)


def main() -> int:
    args = parse_args()
    dry = ["--dry-run"] if args.dry_run else []

    run_step("gsc_fetch.py", dry)
    run_step("ga4_fetch.py", dry)
    run_step("pagespeed_crux_fetch.py", dry)
    run_step("geo_ai_check.py", [])
    run_step("seo_scorecard.py", [])
    run_step("tickets_seo_intel.py", dry)
    run_step("serp_aio_tracker.py", [])
    run_step("offpage_tracker.py", [])
    run_step("indexnow_ping.py", dry)

    print("Weekly seo-agent cycle completed cleanly.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
