#!/usr/bin/env python3
"""
BharatGeo PRO - One-Time Offline Asset Downloader
Run on your Legion 5 Pro laptop once while online:
    python tools/download_offline_assets.py

Downloads:
  1. D3 v7 & TopoJSON client -> assets/vendor/
  2. Official India TopoJSON & World 50m Neighbors -> assets/maps/
  3. All 36 State District TopoJSON files -> assets/maps/districts/
  4. Official State & UT Emblem SVGs -> assets/images/emblems/
"""

import os
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADERS = {"User-Agent": "BharatGeo-Offline-Builder/1.0 (UPSC Personal Atlas)"}


def download(url, rel_dest):
    dest = os.path.join(ROOT, rel_dest)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if os.path.exists(dest) and os.path.getsize(dest) > 200:
        print(f"  [SKIP] Already exists: {rel_dest}")
        return True
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = resp.read()
        with open(dest, "wb") as f:
            f.write(data)
        print(f"  [OK]   {rel_dest} ({len(data) // 1024} KB)")
        return True
    except Exception as e:
        print(f"  [FAIL] {rel_dest} <- {e}")
        return False


def main():
    print("\n=== 1. Downloading Vendor JS Libraries ===")
    download("https://d3js.org/d3.v7.min.js", "assets/vendor/d3.v7.min.js")
    download(
        "https://unpkg.com/topojson-client@3/dist/topojson-client.min.js",
        "assets/vendor/topojson-client.min.js",
    )

    print("\n=== 2. Downloading Core India & World Maps ===")
    download(
        "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/topojson/india.json",
        "assets/maps/india.json",
    )
    download(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json",
        "assets/maps/countries-50m.json",
    )

    print("\n=== 3. Downloading All 36 State & UT District TopoJSON Files ===")
    slugs = [
        "jammu-and-kashmir", "ladakh", "chandigarh", "delhi", "daman-and-diu",
        "lakshadweep", "puducherry", "andaman-and-nicobar-islands", "himachal-pradesh",
        "punjab", "uttarakhand", "haryana", "rajasthan", "uttar-pradesh", "bihar",
        "sikkim", "arunachal-pradesh", "assam", "nagaland", "manipur", "mizoram",
        "tripura", "meghalaya", "west-bengal", "jharkhand", "gujarat", "madhya-pradesh",
        "chhattisgarh", "odisha", "maharashtra", "telangana", "andhra-pradesh", "goa",
        "karnataka", "kerala", "tamil-nadu",
    ]
    for slug in slugs:
        url = f"https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/topojson/states/{slug}.json"
        download(url, f"assets/maps/districts/{slug}.json")

    print("\n=== 4. Downloading Official State & UT Emblem SVGs ===")
    emblems = {
        "IN": "Emblem_of_India.svg",
        "AP": "Emblem_of_Andhra_Pradesh.svg",
        "AR": "Arunachal_Pradesh_Seal.svg",
        "BR": "Emblem_of_Bihar.svg",
        "CG": "Emblem_of_Chhattisgarh.svg",
        "GA": "Emblem_of_Goa.svg",
        "HR": "Emblem_of_Haryana.svg",
        "HP": "Emblem_of_Himachal_Pradesh.svg",
        "JH": "Emblem_of_Jharkhand.svg",
        "KA": "Emblem_of_Karnataka.svg",
        "KL": "Government_of_Kerala_Logo.svg",
        "MP": "Emblem_of_Madhya_Pradesh.svg",
        "MH": "Emblem_of_Maharashtra.svg",
        "MN": "Emblem_of_Manipur.svg",
        "ML": "Emblem_of_Meghalaya.svg",
        "NL": "Emblem_of_Nagaland.svg",
        "OD": "Emblem_of_Odisha.svg",
        "PB": "Emblem_of_Punjab_(India)_on_a_white_background.svg",
        "SK": "Emblem_of_Sikkim.svg",
        "TN": "Emblem_of_Tamil_Nadu.svg",
        "TS": "Emblem_of_Telangana.svg",
        "UP": "Emblem_of_Uttar_Pradesh.svg",
        "UK": "Emblem_of_Uttarakhand.svg",
        "WB": "Emblem_of_West_Bengal.svg",
        "CH": "Emblem_of_Chandigarh.svg",
        "LD": "Emblem_of_Lakshadweep.svg",
        "PY": "Emblem_of_Puducherry.svg",
    }
    for code, filename in emblems.items():
        url = f"https://commons.wikimedia.org/wiki/Special:FilePath/{filename}"
        download(url, f"assets/images/emblems/{code}.svg")

    print("\nDone! BharatGeo will now automatically load maps & emblems from local assets/ first.")


if __name__ == "__main__":
    main()
