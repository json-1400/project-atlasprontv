#!/usr/bin/env python3
"""Ping IndexNow API with all indexable URLs from keyword-map.json."""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Soumet les URLs indexables de atlasprontv.net à l'API IndexNow."
    )
    parser.add_argument("--keyword-map", default="seo-agent/config/keyword-map.json")
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    km = json.loads(Path(args.keyword_map).read_text(encoding="utf-8"))
    site_url = km.get("siteUrl", "https://www.atlasprontv.net")
    urls = [f"{site_url}{'' if r['path'] == '/' else r['path']}" for r in km.get("routes", [])]
    key = os.getenv("INDEXNOW_KEY", "").strip()

    if args.dry_run or not key:
        print(f"IndexNow dry-run/skipped ({len(urls)} URLs prepared; INDEXNOW_KEY unset)")
        return 0

    payload = json.dumps({
        "host": "www.atlasprontv.net",
        "key": key,
        "keyLocation": f"{site_url}/{key}.txt",
        "urlList": urls,
    }).encode("utf-8")

    req = Request(
        "https://api.indexnow.org/indexnow",
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urlopen(req, timeout=20) as resp:  # nosec B310
        print(f"IndexNow HTTP {resp.status} for {len(urls)} URLs")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
