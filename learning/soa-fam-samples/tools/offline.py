#!/usr/bin/env python3
"""Create a self-contained private offline reader from the current public shell."""
import argparse
import base64
import hashlib
import re
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]


def csp_hash(text):
    return "'sha256-" + base64.b64encode(hashlib.sha256(text.encode()).digest()).decode() + "'"


def offline(private_dir):
    html = (SITE / "index.html").read_text(encoding="utf-8")
    css = (SITE / "reader.css").read_text(encoding="utf-8")
    js = (SITE / "reader.js").read_text(encoding="utf-8")
    catalog = (SITE / "catalog.json").read_text(encoding="utf-8")
    pack = (private_dir / "SOA-FAM-Import.json").read_text(encoding="utf-8")
    data = "".join(f'<script type="application/json" id="{name}">{value.replace("<", chr(92) + "u003c")}</script>\n'
                   for name, value in (("offline-catalog", catalog), ("offline-pack", pack)))
    html = html.replace("script-src 'self'; style-src 'self'; img-src data:; connect-src 'self'; worker-src 'self'",
                        f"script-src {csp_hash(js)}; style-src {csp_hash(css)}; img-src data:; connect-src 'none'; worker-src 'none'")
    html = re.sub(r'<link rel="stylesheet" href="reader.css[^"]*">', lambda _: f"<style>{css}</style>", html)
    html = re.sub(r'<script src="reader.js[^"]*" defer></script>', "", html)
    html = html.replace("</body>", f"{data}<script>{js}</script>\n</body>")
    (private_dir / "SOA-FAM-Offline.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("private_dir", type=Path)
    offline(parser.parse_args().private_dir)
