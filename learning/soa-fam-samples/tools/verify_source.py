#!/usr/bin/env python3
"""Verify each generated crop against the pinned PDF and find uncovered source ink."""
import argparse
import base64
import io
import json
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageChops

from build import EXCLUDED, SCALE, ink_box, open_source, render_page, discover, white_cut


def verify(source_dir, private_dir):
    pack = json.loads((private_dir / "SOA-FAM-Import.json").read_text(encoding="utf-8"))
    qa = json.loads((private_dir / "QA-manifest.json").read_text(encoding="utf-8"))
    qa_by_id = {(row["part"], row["number"]): row for row in qa}
    counts = {"source_pages": 0, "original_crops": 0, "pairs": len(qa)}
    for part in EXCLUDED:
        for kind, column in (("questions", "question"), ("solutions", "solution")):
            doc, _ = open_source(source_dir, part, kind)
            grouped = defaultdict(list)
            for row in pack["records"]:
                if row["part"] != part:
                    continue
                ledger = qa_by_id[part, row["number"]]
                assert ledger["answer"] == row["answer"]
                assert ledger[column + "_pages"] == sorted({c["page"] for c in row[column]})
                for clip in row[column]:
                    grouped[clip["page"] - 1].append((row["number"], clip))

            with doc:
                starts, _, footers = discover(doc, part, kind)
                by_page = defaultdict(list)
                for number, page, y in starts:
                    by_page[page].append((number, y))
                active_number = None
                for page in doc:
                    if page.number < starts[0][1]:
                        continue
                    original = render_page(page)
                    restored = Image.new("RGB", original.size, "white")
                    page_boundaries = [(0, active_number)]
                    for number, y in by_page[page.number]:
                        page_boundaries.append((white_cut(original, y, f"{part}/{number}"), number))
                        active_number = number
                    page_boundaries.append((white_cut(original, footers[page.number], "footer"), None))
                    active_areas = defaultdict(list)
                    for (start, number), (stop, _) in zip(page_boundaries, page_boundaries[1:]):
                        if number and number not in EXCLUDED[part]:
                            active_areas[number].append((start, stop))
                    for number, clip in grouped[page.number]:
                        rect = tuple(clip["rect"])
                        assert any(start <= rect[1] < rect[3] <= end for start, end in active_areas[number]), (
                            part, kind, number, page.number + 1, rect, active_areas[number])
                        with Image.open(io.BytesIO(base64.b64decode(clip["png"], validate=True))) as image:
                            assert image.size == (clip["width"], clip["height"])
                            pixels = image.convert("RGB")
                            assert not ImageChops.difference(pixels, original.crop(rect)).getbbox(), (
                                part, kind, number, page.number + 1)
                            restored.paste(pixels, rect[:2])
                        counts["original_crops"] += 1
                    for number, ranges in active_areas.items():
                        for start, end in ranges:
                            frame = (0, start, original.width, end)
                            if ink_box(original.crop(frame)):
                                assert not ImageChops.difference(original.crop(frame), restored.crop(frame)).getbbox(), (
                                    part, kind, number, page.number + 1, "uncovered source ink")
                    counts["source_pages"] += 1
    print(counts)
    return counts


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("private", type=Path)
    args = parser.parse_args()
    result = verify(args.source, args.private)
    (args.private / "QA-source.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
