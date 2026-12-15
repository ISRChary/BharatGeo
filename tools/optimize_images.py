#!/usr/bin/env python3
"""
BharatGeo PRO - Batch Offline Image Optimizer (PNG/JPG -> 600px WebP)
Requires Pillow:  pip install pillow

Usage:
  1. Drop raw images into:  assets/images/raw_drop/
     (Name them by Item ID, e.g., WH_HAMPI.jpg, DANCE_KUCHIPUDI.png)
  2. Run:
     python tools/optimize_images.py heritage
  3. Optimized ~25-40 KB WebP images appear in:  assets/images/heritage/
"""

import os
import sys

try:
    from PIL import Image
except ImportError:
    print("Pillow is not installed. Run: pip install pillow")
    sys.exit(1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(ROOT, "assets", "images", "raw_drop")
MAX_WIDTH = 600
QUALITY = 76


def optimize(target_module):
    out_dir = os.path.join(ROOT, "assets", "images", target_module)
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(RAW_DIR, exist_ok=True)

    valid_exts = {".jpg", ".jpeg", ".png", ".bmp", ".tiff", ".webp"}
    files = [f for f in os.listdir(RAW_DIR) if os.path.splitext(f)[1].lower() in valid_exts]
    if not files:
        print(f"No images found in {RAW_DIR}. Drop images there and re-run.")
        return

    total_in, total_out = 0, 0
    for fname in sorted(files):
        src = os.path.join(RAW_DIR, fname)
        stem = os.path.splitext(fname)[0]
        dst = os.path.join(out_dir, f"{stem}.webp")

        total_in += os.path.getsize(src)
        with Image.open(src) as img:
            img = img.convert("RGB")
            if img.width > MAX_WIDTH:
                ratio = MAX_WIDTH / float(img.width)
                img = img.resize((MAX_WIDTH, int(img.height * ratio)), Image.Resampling.LANCZOS)
            img.save(dst, "WEBP", quality=QUALITY, method=6)
        total_out += os.path.getsize(dst)
        print(f"  [OK] {fname} -> assets/images/{target_module}/{stem}.webp ({os.path.getsize(dst) // 1024} KB)")

    print(f"\nOptimized {len(files)} images: {total_in // 1024} KB -> {total_out // 1024} KB")


if __name__ == "__main__":
    mod = sys.argv[1] if len(sys.argv) > 1 else "general"
    optimize(mod)
