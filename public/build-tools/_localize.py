"""
Extract every remote asset URL from the saved site, build a url->localpath
manifest, and rewrite the source files to point at the local copies.

  python _localize.py extract    # (re)build _manifest.tsv only
  python _localize.py rewrite    # rewrite index.html + CSS using the manifest
  python _localize.py            # both

The actual downloading is done by the standalone download_assets.py, which
only needs _manifest.tsv.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))

SOURCES = [
    os.path.join(ROOT, "index.html"),
    os.path.join(ROOT, "cdn.prod.website_files.com", "699b6466d5f19893993a4bf2",
                 "css", "monof_template.webflow.shared.ed8969994.css"),
    os.path.join(ROOT, "fonts.googleapis.com", "css"),
]

# Remote host -> local folder name
HOST_DIR = {
    "cdn.prod.website-files.com": "cdn.prod.website_files.com",
    "d3e54v103j8qbb.cloudfront.net": "d3e54v103j8qbb.cloudfront.net",
    "fonts.gstatic.com": "fonts.gstatic.com",
}

HOST_RE = "|".join(re.escape(h) for h in HOST_DIR)
# A URL ends at whitespace, a quote, a comma, or '&' (start of an HTML &quot;).
# Parentheses are NOT delimiters: filenames here contain literal "(2)" etc.
URL_RE = re.compile(r'https://(?:' + HOST_RE + r')/[^\s"\',&]+')


def clean(u):
    # unquoted CSS  url(...woff2)  captures a trailing ')' -- drop it
    while u.endswith(")") and u.count("(") < u.count(")"):
        u = u[:-1]
    return u


def url_to_local(url):
    """Deterministic absolute-URL -> relative local path (posix separators)."""
    host, path = url[len("https://"):].split("/", 1)
    path = path.replace("%2F", "/").replace("%2f", "/")  # encoded dir separator
    path = path.replace("%", "_")                        # %20 -> _20, etc.
    return HOST_DIR[host] + "/" + path


def collect():
    """Return {url: localpath} and {srcfile: set(urls)}."""
    urls, per_file = {}, {}
    for src in SOURCES:
        with open(src, "r", encoding="utf-8") as f:
            text = f.read()
        found = {clean(u) for u in URL_RE.findall(text)}
        per_file[src] = found
        for u in found:
            urls[u] = url_to_local(u)
    return urls, per_file


def extract():
    urls, per_file = collect()
    with open(os.path.join(ROOT, "_manifest.tsv"), "w", encoding="utf-8") as f:
        for u, lp in sorted(urls.items()):
            f.write(u + "\t" + lp + "\n")

    exts = {}
    for lp in urls.values():
        e = os.path.splitext(lp)[1].lower() or "(none)"
        exts[e] = exts.get(e, 0) + 1
    print("Unique remote asset URLs:", len(urls))
    for src in SOURCES:
        print("  %-58s %3d" % (os.path.relpath(src, ROOT), len(per_file[src])))
    print("By extension:", dict(sorted(exts.items(), key=lambda x: -x[1])))
    print("Wrote _manifest.tsv")
    return urls


def rel_for(src_file, local_path):
    src_dir = os.path.dirname(os.path.abspath(src_file))
    rel = os.path.relpath(os.path.join(ROOT, local_path), src_dir)
    return rel.replace(os.sep, "/")


def rewrite():
    urls, per_file = collect()
    for src in SOURCES:
        with open(src, "r", encoding="utf-8") as f:
            text = f.read()
        orig = src + ".orig"
        if not os.path.exists(orig):
            with open(orig, "w", encoding="utf-8") as f:
                f.write(text)
        # longest first so no URL is a prefix of another
        n = 0
        for u in sorted(per_file[src], key=len, reverse=True):
            rel = rel_for(src, urls[u])
            if u in text:
                text = text.replace(u, rel)
                n += 1
        with open(src, "w", encoding="utf-8") as f:
            f.write(text)
        print("  rewrote %-58s %3d refs" % (os.path.relpath(src, ROOT), n))
    print("Originals saved as *.orig")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "both"
    if mode in ("extract", "both"):
        extract()
    if mode in ("rewrite", "both"):
        rewrite()
