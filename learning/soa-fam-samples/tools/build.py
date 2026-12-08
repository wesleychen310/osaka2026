#!/usr/bin/env python3
"""Build the public index and a private, source-faithful SOA sample pack."""
import argparse
import base64
import csv
import hashlib
import io
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

import fitz
from PIL import Image, ImageChops

SITE = Path(__file__).resolve().parents[1]
LIVE = "https://wesleychen310.github.io/osaka2026/learning/soa-fam-samples/"
SOA = "https://www.soa.org/globalassets/assets/files/edu/2024/fall"
RELEASE = "2026-12-08.1"
SCALE = 3
WHITE = (255, 255, 255)
SOURCE_REVISIONS = {
    ("s", "questions"): ("June 15, 2026", "ef535e2198444052082114642e5884d8fe279975ebe7059abb363c5ecfcfd4de"),
    ("s", "solutions"): ("July 17, 2026", "7b3f61d8c385f486f3dbc586cdaab035fe9c45a055710e8327d213c4d3e71b48"),
    ("l", "questions"): ("August 18, 2026", "4aaf3469628f2b63a689c187d963857a5a6e749c5eaca9978b264d854f60a28d"),
    ("l", "solutions"): ("August 18, 2026", "9e7f7b03e0252ccb8f69e4f453d443d8d7cb43ef3945d05c935fdf234cae72ab"),
}
EXCLUDED = {"s": {"5", "62", "65", "66", "67", "79", "80"}, "l": {"3.10", "3.17"}}
OPTION = re.compile(r"^\(?([A-E])(?:\)|\.)(?=\s|$)")
KEY = re.compile(r"^(?:Key|Answer)\s*:?\s*([A-E])\s*[.]?\s*$", re.I)


def question_order(number):
    return tuple(map(int, number.split(".")))


def write_json(path, value, pretty=False):
    formatted = json.dumps(value, ensure_ascii=False, indent=2 if pretty else None,
                           separators=None if pretty else (",", ":"))
    path.write_text(formatted + "\n", encoding="utf-8")


def source_lines(page):
    for block in page.get_text("dict", flags=fitz.TEXTFLAGS_TEXT)["blocks"]:
        for line in block["lines"]:
            value = "".join(span["text"] for span in line["spans"]).strip()
            if value:
                yield (value, fitz.Rect(line["bbox"]), line["spans"])


def title_pattern(part, kind):
    number = r"\d{1,3}" if part == "s" else r"\d{1,2}\.\d{1,2}"
    if kind == "solutions":
        return re.compile(rf"^Question\s*:?\s*#?\s*({number})(?:\s|$)", re.I)
    ending = r"\." if part == "s" else r"\.?"
    return re.compile(rf"^({number}){ending}(?:\s|$)")


def discover(doc, part, kind):
    starts = []
    lines_by_page = {}
    footers = {}
    pattern = title_pattern(part, kind)
    for page in doc:
        if page.number == 0:
            continue
        lines = sorted(source_lines(page), key=lambda line: (line[1].y0, line[1].x0))
        lines_by_page[page.number] = lines
        footer = [box.y0 for text, box, _ in lines
                  if box.y0 > 690 and (re.fullmatch(r"Page\s+\d+", text)
                                       or "Copyright © Society of Actuaries" in text)]
        if footer:
            footers[page.number] = min(footer)
        for text, box, _ in lines:
            match = pattern.match(text)
            x_limit = 85 if part == "l" and kind == "questions" else 61
            if match and (kind == "solutions" or box.x0 < x_limit):
                starts.append((match[1], page.number, box.y0))
    ids = [number for number, _, _ in starts]
    if ids != sorted(set(ids), key=question_order):
        raise ValueError(f"{part}/{kind}: ambiguous or unordered heading scan")
    first = starts[0][1]
    for page_number in range(first, len(doc)):
        if page_number not in footers:
            raise ValueError(f"{part}/{kind}: no footer on PDF p.{page_number + 1}")
    return starts, lines_by_page, footers


def render_page(page):
    pixels = page.get_pixmap(matrix=fitz.Matrix(SCALE, SCALE), alpha=False)
    return Image.frombytes("RGB", (pixels.width, pixels.height), pixels.samples)


def ink_box(image):
    return ImageChops.difference(image, Image.new("RGB", image.size, WHITE)).getbbox()


def white_cut(image, y, label):
    # Use a whitespace row immediately before the heading, never cut through its ink.
    guessed = round(y * SCALE)
    offsets = sorted(range(-4 * SCALE, 9 * SCALE), key=abs)
    for offset in offsets:
        point = guessed - offset
        if 0 <= point < image.height and ink_box(image.crop((0, point, image.width, point + 1))) is None:
            return point
    raise ValueError(f"No blank boundary at {label}: PDF y={y}")


def clip_record(image, start, end, page_number):
    box = ink_box(image.crop((0, start, image.width, end)))
    if box is None:
        return None
    x0, y0, x1, y1 = box
    padding = 2 * SCALE
    rect = (max(x0 - padding, 0), start + max(y0 - padding, 0),
            min(x1 + padding, image.width), min(start + y1 + padding, end))
    crop = image.crop(rect)
    # Grayscale conversion is exact when all three channels are identical.
    red, green, blue = crop.split()
    if not ImageChops.difference(red, green).getbbox() and not ImageChops.difference(red, blue).getbbox():
        crop = red
    stream = io.BytesIO()
    crop.save(stream, format="PNG", compress_level=6)
    png = stream.getvalue()
    with Image.open(io.BytesIO(png)) as decoded:
        if decoded.size != crop.size or ImageChops.difference(decoded, crop).getbbox():
            raise ValueError("PNG pixels changed during encoding")
    return {"page": page_number + 1, "width": crop.width, "height": crop.height,
            "rect": list(rect), "png": base64.b64encode(png).decode()}


def selectable_option(lines, clip):
    """Reflow an option only when its source spans cover the entire single-line crop."""
    left, top, right, bottom = [value / SCALE for value in clip["rect"]]
    inside = [(value, box, spans) for value, box, spans in lines
              if top - 8 <= box.y0 < bottom and box.y1 > top and box.x1 > left and box.x0 < right]
    inside.sort(key=lambda line: line[1].x0)
    spans = [span for _, _, group in inside for span in group if span["text"].strip()]
    if not spans:
        return None
    baselines = [span["origin"][1] for span in spans]
    if max(baselines) - min(baselines) > 1.6:
        return None
    if any(span["font"] != "TimesNewRomanPSMT" or span["flags"] & 3 for span in spans):
        return None
    value = " ".join(value for value, _, _ in inside)
    if not re.fullmatch(r"[ A-Za-z0-9(),.$:;–—’'!?%/-]+", value):
        return None
    if clip["option"] != "unlabelled":
        match = OPTION.match(value)
        if not match or match[1] != clip["option"] or not value[match.end():].strip():
            return None
    boxes = [box for _, box, _ in inside]
    if (min(box.x0 for box in boxes) > left + 6 or max(box.x1 for box in boxes) < right - 6
            or min(box.y0 for box in boxes) > top + 5 or max(box.y1 for box in boxes) < bottom - 5):
        return None
    return value


def split_source(doc, part, kind, metadata_only):
    starts, lines_by_page, footers = discover(doc, part, kind)
    if part == "s" and starts[0][0] != "1":
        raise ValueError("FAM-S numbering does not start at 1")
    areas = {}
    layouts = {}
    for pos, (number, first, top) in enumerate(starts):
        _, next_page, next_top = starts[pos + 1] if pos + 1 < len(starts) else ("", len(doc), 0)
        last = min(next_page, len(doc) - 1)
        pages = []
        text_lines = []
        for page in range(first, last + 1):
            start = top if page == first else 0
            stop = next_top if page == next_page else footers[page]
            lines = [line for line in lines_by_page[page] if start - 0.01 <= line[1].y0 < stop - 0.01]
            text_lines.extend(line[0] for line in lines)
            # Verify that a possible continuation includes ink. Empty text layers can
            # still contain a diagram, while paths used by the PDF may draw white.
            if page != first and not lines:
                preview = render_page(doc[page])
                cut = white_cut(preview, stop, f"{part}/{kind}/{number}/p{page + 1}")
                if not ink_box(preview.crop((0, 0, preview.width, cut))):
                    continue
            pages.append((page, start, stop, lines))
        first_lines = text_lines[:3]
        if any(re.search(r"\bdeleted\b", line, re.I) for line in first_lines[:2]):
            if number not in EXCLUDED[part]:
                raise ValueError(f"Unexpected deletion: {part}/{kind}/{number}")
            continue
        if number in EXCLUDED[part]:
            raise ValueError(f"Expected explicit deletion: {part}/{kind}/{number}")
        # The official PDF prints five numeric options for 6.19 without labels.
        unlabelled = kind == "questions" and (part, number) == ("l", "6.19")
        letters = [m[1] for text in text_lines if (m := OPTION.match(text))]
        if unlabelled:
            choices = [text for text in text_lines if re.fullmatch(r"0\.\d{3}", text)]
            if len(set(choices)) != 5:
                raise ValueError("Expected five unique unlabelled choices in FAM-L 6.19")
        keys = [m[1].upper() for text in text_lines if (m := KEY.fullmatch(text))]
        if kind == "questions" and "".join(letters) != "ABCDE" and not unlabelled:
            raise ValueError(f"{part}/{number}: options in PDF = {letters}")
        if kind == "solutions" and len(keys) != 1:
            raise ValueError(f"{part}/{number}: official keys in PDF = {keys}")
        areas[number] = {"pages": [page + 1 for page, _, _, _ in pages],
                         "answer": keys[0] if keys else "", "clips": []}
        for page, start, stop, lines in pages:
            options = [(box.y0, m[1]) for text, box, _ in lines if (m := OPTION.match(text))] if kind == "questions" else []
            if unlabelled:
                options = [(box.y0, "unlabelled") for text, box, _ in lines
                           if re.fullmatch(r"0\.\d{3}", text)]
            if options:
                refs = [(box.y0, None) for text, box, _ in lines
                        if box.y0 >= options[-1][0] + 18 and text.startswith("[")]
                if refs:
                    options.append(refs[0])
            layouts.setdefault(page, []).append((number, start, stop, options, lines))
    if metadata_only:
        return areas
    for page_number, entries in layouts.items():
        image = render_page(doc[page_number])
        for number, start, stop, options, lines in entries:
            boundaries = [(start, None), *options, (stop, None)]
            anchors = [(white_cut(image, y, f"{part}/{kind}/{number}/p{page_number + 1}"), letter)
                       for y, letter in boundaries]
            for (pixel_top, letter), (pixel_bottom, _) in zip(anchors, anchors[1:]):
                clip = clip_record(image, pixel_top, pixel_bottom, page_number)
                if clip:
                    if letter:
                        clip["option"] = letter
                        text = selectable_option(lines, clip)
                        if text:
                            clip["text"] = text
                    areas[number]["clips"].append(clip)
    for number, entry in areas.items():
        covered = sorted(set(clip["page"] for clip in entry["clips"]))
        if covered != entry["pages"]:
            raise ValueError(f"{part}/{kind}/{number} crop/page mismatch: {covered} vs {entry['pages']}")
        choices = [clip["option"] for clip in entry["clips"] if "option" in clip]
        expected = ["unlabelled"] * 5 if (part, number) == ("l", "6.19") else list("ABCDE")
        if kind == "questions" and choices != expected:
            raise ValueError(f"{part}/{number}: images missing an answer option: {choices}")
    return areas


def open_source(folder, part, kind):
    name = f"2024-10-exam-fam-{part}-sample-{kind}.pdf"
    path = folder / name
    version, expected = SOURCE_REVISIONS[part, kind]
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    doc = fitz.open(path)
    if version not in doc[0].get_text() or digest != expected:
        doc.close()
        raise ValueError(f"{name}: source edition changed. Check the official cover, changelog and SHA-256.")
    return doc, {"part": part, "kind": kind, "edition": version, "sha256": digest,
                 "pages": len(doc), "url": f"{SOA}/{kind}/{name}"}


def build(source, output, index_path, metadata_only):
    output.mkdir(parents=True, exist_ok=True)
    sources, records, qa, catalog = [], [], [], {"s": [], "l": []}
    for part in catalog:
        contents = {}
        for kind in ("questions", "solutions"):
            doc, citation = open_source(source, part, kind)
            with doc:
                contents[kind] = split_source(doc, part, kind, metadata_only)
                sources.append(citation)
        questions, solutions = contents["questions"], contents["solutions"]
        if questions.keys() != solutions.keys():
            raise ValueError(f"{part}: Q-only {questions.keys() - solutions.keys()}, S-only {solutions.keys() - questions.keys()}")
        for number in questions:
            q, s = questions[number], solutions[number]
            url = LIVE + "?" + urlencode({"part": part, "q": number})
            catalog[part].append(number)
            option_status = ("5 original unlabelled choices verified" if (part, number) == ("l", "6.19")
                             else "5 original A–E markers checked")
            qa.append({"part": part, "number": number, "question_pages": q["pages"],
                       "solution_pages": s["pages"], "answer": s["answer"],
                       "text_status": f"official source clips; {option_status}",
                       "formula_status": "official source pixels; LaTeX transcription pending",
                       "figure_status": "official source pixels; full manual review pending",
                       "url": url, "web_status": "pending"})
            records.append({"part": part, "number": number, "question": q["clips"],
                            "solution": s["clips"], "answer": s["answer"]})
    index = {"schema": 1, "release": RELEASE, "parts": catalog}
    write_json(index_path, index, pretty=True)
    print({key: len(ids) for key, ids in catalog.items()})
    if metadata_only:
        return
    manifest = {"schema": 1, "release": RELEASE, "sources": sources, "records": records}
    write_json(output / "SOA-FAM-Import.json", manifest)
    write_json(output / "QA-manifest.json", qa, pretty=True)
    with (output / "SOA-FAM-Question-Links.csv").open("w", newline="", encoding="utf-8-sig") as target:
        fields = ("part", "number", "question_pages", "solution_pages", "url")
        writer = csv.DictWriter(target, fieldnames=fields)
        writer.writeheader()
        for row in qa:
            writer.writerow({k: ",".join(map(str, row[k])) if k.endswith("_pages") else row[k] for k in fields})
    print("Source clips:", Counter(row["part"] for row in records for clip in row["question"] + row["solution"]))
    print("Across PDF pages:", {name: sum(len(row[name]) > 1 for row in qa) for name in ("question_pages", "solution_pages")})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path)
    parser.add_argument("--private-output", required=True, type=Path)
    parser.add_argument("--index", type=Path, default=SITE / "catalog.json")
    parser.add_argument("--metadata-only", action="store_true")
    args = parser.parse_args()
    if SITE.parent.parent.resolve() in (args.private_output.resolve(), *args.private_output.resolve().parents):
        parser.error("Write the private output outside the Git checkout.")
    build(args.source, args.private_output, args.index, args.metadata_only)


if __name__ == "__main__":
    main()
