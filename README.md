# BharatGeo PRO — Personal UPSC CSE India Atlas & Quiz

## Quick Start on Windows (Legion 5 Pro)
1. **Unzip** `bharatgeo_modular_v1.zip` anywhere (e.g., `D:\Projects\BharatGeo`).
2. **Double-click `start_bharatgeo.bat`** — this starts Python's local HTTP server on `http://localhost:8000` and opens BharatGeo in your browser immediately.
   *(Or open the folder in VS Code and click **Go Live** with the Live Server extension.)*

## Make It 100% Offline (Maps + Emblems + Districts)
Run this once in PowerShell inside the folder:
```powershell
python tools/download_offline_assets.py
```
BharatGeo automatically loads local `assets/maps/*.json` and `assets/images/emblems/*.svg` first, falling back to CDN only if a file isn't downloaded yet.

## Adding Hundreds of Images (Zero Bloat)
1. Install Pillow once: `pip install pillow`
2. Drop raw `.jpg`/`.png` photos named by Item ID into `assets/images/raw_drop/`.
3. Run: `python tools/optimize_images.py heritage`
4. All photos auto-resize to 600px `.webp` (~25–35 KB each) inside `assets/images/heritage/`.

## Checkpoint Your Progress with Git
```powershell
git init
git add .
git commit -m "Initial Modular BharatGeo v1 (9/53 UPSC modules active)"
```
Commit after every new module so you can never lose working code.

## Packaging into an Offline Android APK (When Ready)
```powershell
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init BharatGeo com.bharatgeo.upsc --web-dir .
npx cap add android
npx cap open android
```
