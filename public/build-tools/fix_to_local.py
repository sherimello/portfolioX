#!/usr/bin/env python3
"""
Rewrite all script/stylesheet URLs to use local files instead of CDN.
Maps https://domain/path to local folder structure.
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
HTML_FILE = os.path.join(ROOT, "index.html")

# URL patterns to replace - order matters (longest first)
REPLACEMENTS = [
    ("https://cdn.prod.website-files.com/", "./cdn.prod.website_files.com/"),
    ("https://d3e54v103j8qbb.cloudfront.net/", "./d3e54v103j8qbb.cloudfront.net/"),
    ("https://ajax.googleapis.com/", "./ajax.googleapis.com/"),
    ("https://fonts.googleapis.com/", "./fonts.googleapis.com/"),
    ("https://fonts.gstatic.com/", "./fonts.gstatic.com/"),
    ("https://unpkg.com/", "./unpkg.com/"),
]

with open(HTML_FILE, "r", encoding="utf-8") as f:
    content = f.read()

replacements_made = 0
for old, new in REPLACEMENTS:
    count = content.count(old)
    if count > 0:
        content = content.replace(old, new)
        print(f"  Replaced {count}x: {old} -> {new}")
        replacements_made += count

with open(HTML_FILE, "w", encoding="utf-8") as f:
    f.write(content)

print(f"\nTotal replacements: {replacements_made}")
print("All assets now use local paths")
