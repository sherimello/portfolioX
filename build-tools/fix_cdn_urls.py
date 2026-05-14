#!/usr/bin/env python3
"""
Fix broken CDN URLs in index.html - add https:// where missing.
Handles common CDN domains that got stripped of protocol/https.
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
HTML_FILE = os.path.join(ROOT, "index.html")

# CDN domains to fix
CDN_DOMAINS = [
    "cdn.prod.website-files.com",
    "cdn.prod.website_files.com",
    "ajax.googleapis.com",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "d3e54v103j8qbb.cloudfront.net",
    "unpkg.com",
]

def fix_urls():
    with open(HTML_FILE, "r", encoding="utf-8") as f:
        content = f.read()

    original_size = len(content)
    fixed = 0

    for domain in CDN_DOMAINS:
        # Find URLs like: domain.com/path that should be https://domain.com/path
        # But not already prefixed with https://
        pattern = f'(?<!https://)(?<!http://)(?<!/){re.escape(domain)}'
        def add_protocol(match):
            return 'https://' + match.group(0)

        new_content, count = re.subn(pattern, add_protocol, content)
        if count > 0:
            print(f"  Fixed {count} URLs for {domain}")
            content = new_content
            fixed += count

    with open(HTML_FILE, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"\nTotal URLs fixed: {fixed}")
    print(f"File size: {original_size:,} → {len(content):,} bytes")
    print("✓ HTML updated with proper CDN URLs")

if __name__ == "__main__":
    fix_urls()
