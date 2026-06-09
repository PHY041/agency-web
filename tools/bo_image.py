#!/usr/bin/env python3
"""BO model (gpt-image-2) image generation via Baidu BCE.

Doc: BO模型 - Feishu Docs. Endpoint returns base64 PNG.
Usage:
    python bo_image.py "a cinematic dark dashboard" out.png --size 1536x1024 --quality high
    python bo_image.py --batch jobs.json        # jobs.json = [{"prompt":..,"out":..,"size":..,"quality":..}]
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests

BO_URL = "https://vod.bj.baidubce.com/v3/aigc/v1/images/generations"
BO_KEY = os.environ.get("BO_API_KEY")
if not BO_KEY:
    raise SystemExit("Set BO_API_KEY env var (BO model / gpt-image-2 key). See SKILL.md.")
RETRYABLE = {429, 408, 502, 503, 500}


def generate(prompt: str, out: str, size: str = "1536x1024",
             quality: str = "high", max_retries: int = 5) -> dict:
    """Generate one image to `out`. Returns {ok, out, bytes, err}."""
    headers = {"Authorization": f"Bearer {BO_KEY}", "Content-Type": "application/json"}
    payload = {"model": "gpt-image-2", "prompt": prompt, "n": 1,
               "size": size, "quality": quality}
    last_err = None
    for attempt in range(1, max_retries + 1):
        try:
            r = requests.post(BO_URL, headers=headers, json=payload, timeout=300)
            if r.status_code in RETRYABLE:
                last_err = f"http {r.status_code}"
                time.sleep(min(2 ** attempt, 30))
                continue
            if r.status_code != 200:
                return {"ok": False, "out": out, "err": f"http {r.status_code}: {r.text[:300]}"}
            b64 = r.json()["data"][0]["b64_json"]
            raw = base64.b64decode(b64)
            os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
            with open(out, "wb") as f:
                f.write(raw)
            return {"ok": True, "out": out, "bytes": len(raw)}
        except requests.RequestException as e:
            last_err = str(e)[:200]
            time.sleep(min(2 ** attempt, 30))
    return {"ok": False, "out": out, "err": last_err or "unknown"}


def run_batch(jobs: list[dict], workers: int = 4) -> list[dict]:
    results: list[dict] = []
    with ThreadPoolExecutor(max_workers=workers) as ex:
        futs = {ex.submit(generate, j["prompt"], j["out"],
                          j.get("size", "1536x1024"), j.get("quality", "high")): j
                for j in jobs}
        for fut in as_completed(futs):
            res = fut.result()
            tag = "ok  " if res["ok"] else "FAIL"
            print(f"  {tag} {res['out']}"
                  + (f"  ({res['bytes']//1024}KB)" if res["ok"] else f"  {res.get('err')}"),
                  flush=True)
            results.append(res)
    return results


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("prompt", nargs="?")
    ap.add_argument("out", nargs="?")
    ap.add_argument("--size", default="1536x1024")
    ap.add_argument("--quality", default="high", choices=["low", "medium", "high"])
    ap.add_argument("--batch", help="path to jobs JSON")
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()

    if args.batch:
        with open(args.batch) as f:
            jobs = json.load(f)
        res = run_batch(jobs, args.workers)
        ok = sum(1 for r in res if r["ok"])
        print(f"\nbatch done: {ok}/{len(res)} ok")
        sys.exit(0 if ok == len(res) else 1)

    if not args.prompt or not args.out:
        ap.error("need prompt and out (or --batch)")
    res = generate(args.prompt, args.out, args.size, args.quality)
    if res["ok"]:
        print(f"ok: {res['out']} ({res['bytes']//1024}KB)")
    else:
        print(f"FAIL: {res['err']}")
        sys.exit(1)


if __name__ == "__main__":
    main()
