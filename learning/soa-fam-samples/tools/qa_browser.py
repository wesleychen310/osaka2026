#!/usr/bin/env python3
"""Exercise the live shell or a local checkout with an owner-provided pack."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit
from pathlib import Path

from playwright.sync_api import sync_playwright

WIDTHS = (320, 390, 430, 768, 1130)


def ready(page):
    page.locator("#view[aria-busy=false]").wait_for()


def viewport_fits(page):
    assert page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth")


def images(page, selector):
    assert page.locator(selector).count() > 0
    page.wait_for_function(
        "selector => [...document.querySelectorAll(selector)].every(img => img.complete && img.naturalWidth > 0)",
        arg=selector,
    )


def check_one(page, url, row, previous=None, following=None, expect_navigation=False):
    page.goto(url, wait_until="domcontentloaded")
    ready(page)
    assert page.locator("h1").inner_text() == "Q" + row["number"]
    assert page.locator(".question-body img").count() == len(row["question"])
    assert page.locator(".solution-body").inner_text() == ""
    assert page.locator(".solution[open]").count() == 0
    assert page.locator(".solution-body img").count() == 0
    images(page, ".question-body img")
    viewport_fits(page)
    if expect_navigation:
        nav = page.locator(".pager")
        assert nav.get_by_text("返回目錄").get_attribute("href") == "./?part=" + row["part"]
        if previous:
            assert nav.get_by_text("上一題").get_attribute("href").endswith("&q=" + previous)
        else:
            assert nav.get_by_text("上一題").count() == 0
        if following:
            assert nav.get_by_text("下一題").get_attribute("href").endswith("&q=" + following)
        else:
            assert nav.get_by_text("下一題").count() == 0
    page.get_by_text("展開官方解答", exact=True).click()
    page.get_by_text("Key: " + row["answer"], exact=True).wait_for()
    assert page.locator(".solution-body img").count() == len(row["solution"])
    images(page, ".solution-body img")
    viewport_fits(page)
    page.get_by_text("收合官方解答", exact=True).click()
    page.wait_for_function("() => document.querySelector('.solution-body').childElementCount === 0")


def run(app, args, rows, server):
    engine = getattr(app, args.engine)
    launch = {"executable_path": args.chromium} if args.engine == "chromium" and args.chromium else {}
    browser = engine.launch(**launch)
    context = browser.new_context(viewport={"width": 390, "height": 844}, accept_downloads=True)
    page = context.new_page()
    page.set_default_timeout(12000)
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    base = args.url.rstrip("/") + "/"
    start = base + "?part=s&q=6"

    page.goto(base + "../")
    page.get_by_role("heading", name="SOA FAM 官方題庫").click()
    ready(page)
    for name in ("FAM-S", "FAM-L"):
        assert page.get_by_role("link", name=name, exact=False).count() == 1
    for part in ("s", "l"):
        page.goto(base + "?part=" + part)
        ready(page)
        assert page.locator(".question-link").count() == sum(row["part"] == part for row in rows)
    assert page.locator("h2").count() == 7

    page.goto(start)
    ready(page)
    assert page.locator(".solution").count() == 0
    assert page.get_by_text("請先匯入私人資料包", exact=False).is_visible()
    page.locator("#file").set_input_files(str(args.pack))
    page.get_by_text(f"已匯入 {len(rows)} 題。").wait_for()
    page.locator(".solution").wait_for()
    assert page.locator("h1").inner_text() == "Q6"
    page.wait_for_function("() => navigator.serviceWorker && navigator.serviceWorker.controller !== null")
    page.get_by_text("離線介面已就緒。").wait_for()
    page.locator("#file").set_input_files({"name": "bad.json", "mimeType": "application/json", "buffer": b"{}"})
    page.get_by_text("資料包版本與目前目錄不同。").wait_for()
    assert page.locator(".solution").count() == 1

    checked = {}
    if not args.representative_only:
        for i, row in enumerate(rows):
            part = row["part"]
            before = rows[i - 1]["number"] if i > 0 and rows[i - 1]["part"] == part else None
            after = rows[i + 1]["number"] if i + 1 < len(rows) and rows[i + 1]["part"] == part else None
            check_one(page, base + f"?part={part}&q={row['number']}", row, before, after, True)
            checked[part + "/" + row["number"]] = "pass"
            if len(checked) % 50 == 0:
                print(f"{args.engine}: {len(checked)}/{len(rows)}", flush=True)

    mapping = {(row["part"], row["number"]): row for row in rows}
    selected = [mapping[k] for k in [("s", "6"), ("s", "17"), ("s", "110"),
                                     ("l", "3.12"), ("l", "6.19"), ("l", "7.18"), ("l", "7.41"), ("s", "106")]]
    ui_cases = 0
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 850})
        for row in selected:
            check_one(page, base + f"?part={row['part']}&q={row['number']}", row)
            page.get_by_text("放大原版", exact=True).click()
            assert page.get_by_text("符合螢幕", exact=True).get_attribute("aria-pressed") == "true"
            viewport_fits(page)
            ui_cases += 1
        page.goto(base + "../")
        viewport_fits(page)
        old_entries = page.locator("#current-heading + .grid .entry")
        assert old_entries.count() >= 6

    page.goto(start)
    ready(page)
    page.get_by_text("展開官方解答", exact=True).click()
    page.get_by_text("下一題").click()
    ready(page)
    assert page.locator("h1").inner_text() == "Q7"
    assert page.locator(".solution[open]").count() == 0
    page.go_back()
    ready(page)
    assert page.locator("h1").inner_text() == "Q6"
    page.wait_for_function("() => !document.querySelector('.solution').open")
    page.reload()
    ready(page)
    assert page.locator(".solution[open]").count() == 0

    if not page.locator("#settings").evaluate("(element) => element.open"):
        page.get_by_text("本機資料", exact=True).click()
    with page.expect_download() as transfer:
        page.get_by_text("匯出備份").click()
    backup_file = Path(transfer.value.path())
    restored = json.loads(backup_file.read_text(encoding="utf-8"))["records"]
    key = lambda row: (row["part"], row["number"])
    assert sorted(restored, key=key) == sorted(rows, key=key)
    fresh = browser.new_context(accept_downloads=True)
    restored_page = fresh.new_page()
    restored_page.goto(start)
    ready(restored_page)
    restored_page.locator("#file").set_input_files(str(backup_file))
    restored_page.get_by_text(f"已匯入 {len(rows)} 題。").wait_for()
    check_one(restored_page, start, mapping["s", "6"])
    fresh.close()

    offline_website = "skipped"
    if args.engine == "chromium":
        context.set_offline(True)
        check_one(page, base + "?part=l&q=3.12", mapping["l", "3.12"])
        offline_website = "pass"
    elif server:
        server.shutdown()
        server.server_close()
        check_one(page, base + "?part=l&q=3.12", mapping["l", "3.12"])
        offline_website = "pass"
    else:
        context.set_offline(True)
    offline_url = args.offline.resolve().as_uri() + "?part=l&q=3.12"
    check_one(page, offline_url, mapping["l", "3.12"])
    page.get_by_text("下一題").click()
    ready(page)
    assert page.locator("h1").inner_text() == "Q3.13"
    assert page.locator(".solution[open]").count() == 0
    assert not errors, errors
    assert all(url.startswith(base) or url == base.removesuffix("soa-fam-samples/") or url.startswith("file:") or
               url.startswith("data:image/png;") or url.endswith("portal.css?v=20261106-backup1")
               for url in requests), sorted(set(requests))
    result = {"engine": args.engine, "version": browser.version, "all_routes": checked,
              "mobile_layout_cases": ui_cases, "widths": WIDTHS, "samples": [row["number"] for row in selected],
              "import_backup_roundtrip": "pass", "offline_website": offline_website,
              "standalone_file": "pass", "browser": "automated"}
    if args.result:
        args.result.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print({k: (len(v) if k == "all_routes" else v) for k, v in result.items()}, flush=True)
    browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True)
    parser.add_argument("--serve", type=Path, help="Serve this local checkout and stop its origin for the WebKit offline test")
    parser.add_argument("--pack", required=True, type=Path)
    parser.add_argument("--offline", required=True, type=Path)
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--chromium", help="Use a system Chromium executable instead of Playwright Chromium")
    parser.add_argument("--result", type=Path)
    parser.add_argument("--representative-only", action="store_true")
    args = parser.parse_args()
    rows = json.loads(args.pack.read_text(encoding="utf-8"))["records"]
    server = None
    if args.serve:
        url = urlsplit(args.url)
        if url.hostname != "127.0.0.1" or not url.port:
            parser.error("--serve requires a 127.0.0.1 URL with an explicit port")
        handler = partial(SimpleHTTPRequestHandler, directory=str(args.serve))
        server = ThreadingHTTPServer((url.hostname, url.port), handler)
        Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as app:
            run(app, args, rows, server)
    finally:
        if server:
            server.shutdown()
            server.server_close()
