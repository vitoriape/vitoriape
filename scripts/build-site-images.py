"""Create web-optimized WebP copies of every image referenced by data/career.json in site/img/.

Run after adding or replacing screenshots: python scripts/build-site-images.py
Requires Pillow (python -m pip install -r scripts/requirements.txt).
"""
import json
from pathlib import Path

from PIL import Image, ImageFile

ImageFile.LOAD_TRUNCATED_IMAGES = True
root = Path(__file__).resolve().parents[1]
data = json.loads((root / "data" / "career.json").read_text(encoding="utf-8"))


def collect(node):
    if isinstance(node, dict):
        for value in node.values():
            yield from collect(value)
    elif isinstance(node, list):
        for value in node:
            yield from collect(value)
    elif isinstance(node, str) and node.startswith("assets/") and node.rsplit(".", 1)[-1] in {"png", "jpg", "jpeg"}:
        yield node


out = root / "site" / "img"
out.mkdir(parents=True, exist_ok=True)
for relative in sorted(set(collect(data))):
    source = root / relative
    target = out / (source.stem + ".webp")
    if not source.exists():
        print(f"missing  {relative}")
        continue
    if target.exists() and target.stat().st_mtime >= source.stat().st_mtime:
        continue
    with Image.open(source) as image:
        image = image.convert("RGB")
        if image.width > 1800:
            image = image.resize((1800, round(image.height * 1800 / image.width)), Image.LANCZOS)
        if image.height > 2400:
            image = image.crop((0, 0, image.width, 2400))
        image.save(target, "WEBP", quality=82, method=6)
    print(f"{target.stat().st_size // 1024:>5} KB  {target.name}")
