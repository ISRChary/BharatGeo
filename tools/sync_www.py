#!/usr/bin/env python3
"""
Sync BharatGeo PRO static runtime files into www/ for Capacitor Android packaging.
Keeps root directory zero-build and leaves node_modules/, android/, .git/, tools/ out of APK.
"""
import os
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WWW = os.path.join(ROOT, "www")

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

print(f"Synced clean static runtime bundle to {WWW}")
