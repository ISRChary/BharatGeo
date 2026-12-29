#!/usr/bin/env python3
"""
Sync BharatGeo PRO static runtime files into www/ for Capacitor Android packaging.
Keeps root directory zero-build and leaves node_modules/, android/, .git/, tools/ out of APK.
"""
import os
import shutil
import glob
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WWW = os.path.join(ROOT, "www")


def optimize_www_webp(path, max_dim=540, quality=64):
    """Downsize/re-encode WebP copies inside www/ only so APK stays under GitHub's 100 MB limit."""
    from PIL import Image
    try:
        orig_sz = os.path.getsize(path)
        with Image.open(path) as im:
            w, h = im.size
            if max(w, h) > max_dim:
                scale = max_dim / float(max(w, h))
                im = im.resize((max(1, int(round(w * scale))), max(1, int(round(h * scale)))), Image.LANCZOS)
            tmp_path = path + ".tmp"
            im.save(tmp_path, format="WEBP", quality=quality, method=4)
        new_sz = os.path.getsize(tmp_path)
        if new_sz < orig_sz:
            os.replace(tmp_path, path)
            return orig_sz - new_sz
        os.remove(tmp_path)
        return 0
    except Exception:
        tmp_path = path + ".tmp"
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
        return 0


if os.path.exists(WWW):
    shutil.rmtree(WWW)
os.makedirs(WWW, exist_ok=True)

for fname in ("index.html", "sw.js"):
    src = os.path.join(ROOT, fname)
    if os.path.exists(src):
        shutil.copy2(src, os.path.join(WWW, fname))

for dname in ("css", "js", "assets"):
    src_dir = os.path.join(ROOT, dname)
    dst_dir = os.path.join(WWW, dname)
    if os.path.exists(src_dir):
        shutil.copytree(
            src_dir,
            dst_dir,
            ignore=shutil.ignore_patterns("raw_drop", "*.py", "__pycache__")
        )

webps = glob.glob(os.path.join(WWW, "assets", "images", "**", "*.webp"), recursive=True)
if webps:
    try:
        import PIL  # noqa: F401
        with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as ex:
            saved = sum(ex.map(optimize_www_webp, webps))
        print(f"Optimized {len(webps)} WebP copies inside www/ (saved {saved / (1024 * 1024):.1f} MB; root assets untouched)")
    except ImportError:
        print("Pillow not installed; skipped www/ WebP optimization")

print(f"Synced clean static runtime bundle to {WWW}")
