#!/usr/bin/env python3
"""
Download all missing assets from the manifest.
Uses the _manifest.tsv to map URLs to local file paths.
"""
import os
import re
import urllib.request
from pathlib import Path

ROOT = os.path.dirname(os.path.abspath(__file__))
MANIFEST_FILE = os.path.join(ROOT, "_manifest.tsv")

def download_assets():
    """Parse manifest and download any missing files."""
    downloaded = 0
    failed = 0
    skipped = 0

    if not os.path.exists(MANIFEST_FILE):
        print(f"Manifest not found: {MANIFEST_FILE}")
        return

    with open(MANIFEST_FILE, "r", encoding="utf-8") as f:
        lines = f.readlines()

    print(f"Found {len(lines)} assets in manifest")

    for i, line in enumerate(lines, 1):
        parts = line.strip().split("\t")
        if len(parts) < 2:
            continue

        url, local_path = parts[0], parts[1]
        full_path = os.path.join(ROOT, local_path)

        # Ensure directory exists
        os.makedirs(os.path.dirname(full_path), exist_ok=True)

        # Skip if file exists
        if os.path.exists(full_path):
            skipped += 1
            continue

        # Download
        try:
            print(f"[{i}/{len(lines)}] Downloading: {url}")
            urllib.request.urlretrieve(url, full_path)
            downloaded += 1
        except Exception as e:
            print(f"  FAILED: {e}")
            failed += 1

    print(f"\n✓ Downloaded: {downloaded}")
    print(f"✗ Failed: {failed}")
    print(f"⊘ Skipped (already exist): {skipped}")

if __name__ == "__main__":
    download_assets()
