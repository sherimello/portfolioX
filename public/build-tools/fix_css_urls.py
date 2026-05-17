#!/usr/bin/env python3
"""Fix CDN URLs in CSS files"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
CDN_DOMAINS = ["cdn.prod.website-files.com", "cdn.prod.website_files.com", "d3e54v103j8qbb.cloudfront.net", "unpkg.com"]

CSS_FILES = [
    os.path.join(ROOT, "cdn.prod.website_files.com/699b6466d5f19893993a4bf2/css/monof_template.webflow.shared.ed8969994.css"),
    os.path.join(ROOT, "css/inline_styles.css"),
    os.path.join(ROOT, "unpkg.com/lenis_1.3.4/dist/lenis.css"),
]

fixed_count = 0
for css_file in CSS_FILES:
    if not os.path.exists(css_file):
        continue
    with open(css_file, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    for domain in CDN_DOMAINS:
        pattern = f'(?<!https://)(?<!http://)(?<!/){re.escape(domain)}'
        new_content, count = re.subn(pattern, lambda m: 'https://' + m.group(0), content)
        if count > 0:
            print(f"  {os.path.basename(css_file)}: fixed {count} URLs")
            content = new_content
            fixed_count += count
    with open(css_file, "w", encoding="utf-8") as f:
        f.write(content)

print(f"Total CSS URLs fixed: {fixed_count}")
