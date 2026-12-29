# BharatGeo PRO — Modular AI Architecture & Dual-Account Handoff Spec

> **HOW TO USE ACROSS TWO PRO AI ACCOUNTS:**
> When switching accounts, start a fresh chat and upload **ONLY this `PROJECT_SPEC.md` + the single file you want to create/edit** (e.g., `js/modules/dams.js` or `js/core/quizEngine.js`). Never paste the whole app!

## 1. Folder Structure
- `index.html` — Lightweight UI shell (~310 lines). Only edit to add `<script src="js/modules/<id>.js"></script>` before `registry.js` or add a new SVG `<g id="<id>Layer" class="hidden"></g>`.
- `css/styles.css` — Custom animations, frosted glass & scrollbars.
- `js/core/state.js` — `userProgress` (`xp`, `mastered`, `weakSpots`, `dailyStreak`), `currentSession`, `applyEmblemImage()` (local-first `assets/images/` -> Wiki -> fallback).
- `js/core/mapEngine.js` — D3 v7 Mercator + TopoJSON loader (local `assets/maps/` first -> `localStorage` -> CDN), bathymetry, Tropic of Cancer (`#tropicCancerPath`), IST 82°30'E (`#istMeridianPath`), isolated SVG layers, `highlightFeatureOnMap()`, `resetAllMapHighlights()`.
- `js/core/ui.js` — Home dashboard (53 modules, UPSC Readiness Stats, Division filters), Launch Modal (`LAUNCH_MODES_MAP`, `LAUNCH_SCOPES_MAP`), Directories (Emblems, Capitals, Tribes), Study Overlay Filters, Bottom Sheet, Lightbox, Smart Back Navigation.
- `js/core/quizEngine.js` — Unified Study & Quiz Engine (`getScopedDataset()`, `loadQuestion()`, `handleFeatureTap()`, `evaluateAnswer()`, Weak Spots tracking).
- `js/modules/registry.js` — `MODULE_DIVISIONS` (5 divisions) & `MODULES_CONFIG` (53 modules).
- `js/modules/*.js` — 1 isolated data file per UPSC module.
- `tools/download_offline_assets.py` — Downloads D3, TopoJSON, India map, World 50m, 36 District maps & 27 Emblem SVGs locally.
- `tools/optimize_images.py` — Batch converts raw images in `assets/images/raw_drop/` to 600px WebP.

## 2. Standard Module Data Schema (`js/modules/<module_id>.js`)
```js
const DAMS_DATA = [
  {
    id: "DAM_BHAKRA",
    name: "Bhakra Nangal Dam",
    stateId: "HP",           // Matches STATES_META.id
    state: "Himachal Pradesh / Punjab",
    region: "Northern",
    river: "Sutlej River",
    coords: [76.43, 31.41],  // [longitude, latitude]
    localImg: "assets/images/dams/DAM_BHAKRA.webp",
    fact: "Concise 1-line geographic summary.",
    upscNote: "High-yield UPSC Prelims trap / PYQ note."
  }
];
```

## 3. Curriculum Progress Checklist (65 / 65 Active — 100% Complete! Live: https://isrchary.github.io/BharatGeo/)
- **Total Verified Corpus:** **65 / 65 Active Modules** • **3,052 Atlas Items** • **990 Curated UPSC Prelims MCQs**
- **Political (9/9 ✅):** `[x] states (36 • merged State Details, Tropic & IST, 20 MCQs)` `[x] capitals_quiz (36 • 25 High Court photos, 16 MCQs)` `[x] emblems (36 • real seals, 16 MCQs)` `[x] districts (723, 720 facts)` `[x] cities (54, 108 photos)` `[x] intl_borders (30, 97 photos)` `[x] maritime_channels (38, 38 photos)` `[x] tribes_pvtg (69 entries • all 75 notified PVTGs, 69 photos, 18 MCQs)` `[x] schedules_371 (32: 10 6th Sch ADCs, 10 5th Sch States, 11 Art. 371–371J, Ladakh LAHDC 2026, 16 MCQs)` *(note: `state_details` & `tropic_cancer` folded into `states`)*
- **Physical (14/14 ✅):** `[x] rivers (158, 28 MCQs — NE 10m + OSM exact routes, 19 foreign origins, ordered districts)` `[x] river_confluences (36)` `[x] glaciers (36)` `[x] physiographic (26 WII + 20 NBSS)` `[x] mountains (61, 18 MCQs)` `[x] passes (36, 16 MCQs)` `[x] plateaus (47)` `[x] lakes (58, 18 MCQs)` `[x] waterfalls (25, 12 MCQs)` `[x] coastal_plains (14, 12 MCQs)` `[x] soils (8, 12 MCQs)` `[x] monsoon_climate (12, 12 MCQs)` `[x] seismic_hazards (26: IS 1893:2016 Zones II–V + Mar 2026 Zone VI rollback, 3 volcanoes, 5 faults, 5 cyclones, 5 flood/GLOF/landslide, 4 drought belts, 14 MCQs)` `[x] water_disputes (18: 8 ISRWDA tribunals incl. Cauvery Nov 2026, 5 dam frictions, 5 transboundary treaties incl. IWT 2025–26 & Farakka Dec 2026, basin polygons, 16 MCQs)`
- **Ecology (11/11 ✅):** `[x] reserves (All 58 NTCA Tiger Reserves, 18 MCQs)` `[x] elephant_reserves (All 33, 12 MCQs)` `[x] national_parks (All 106 WII, 16 MCQs)` `[x] biosphere (All 18 • 13 UNESCO MAB incl. Cold Desert Sep 2025, 14 MCQs)` `[x] ramsar (103 Oct 2026)` `[x] bird_sanctuaries (30, 12 MCQs)` `[x] mangroves (16 ISFR 2023, 12 MCQs)` `[x] coral_reefs (10, 12 MCQs)` `[x] species_news (24, 14 MCQs)` `[x] forest_types (26: 16 Champion & Seth w/ ISFR 2023, 4 Hotspots, 6 Sacred Groves, 14 MCQs)` `[x] wildlife_sanctuaries (36 non-NP/non-TR PYQ sanctuaries, 16 MCQs)`
- **Resources (18/18 ✅):** `[x] dams (95)` `[x] nuclear_plants (12, 12 MCQs)` `[x] renewable_parks (16, 12 MCQs)` `[x] sea_ports (72)` `[x] waterways (12, 12 MCQs)` `[x] airports (35, 12 MCQs)` `[x] industrial_corridors (18: 11 NICDC + 2 DFC + 2 Defence + 3 Hubs, 14 MCQs)` `[x] national_highways (30: 5 Core Trunk GQ/NS-EW + 12 Arterial + 9 Strategic/NE/Island + 4 Expressways, 508 District Waypoints, 16 MCQs)` `[x] railway_zones (28: all 19 Zones incl. SCoR Visakhapatnam Jun 2026 + 9 strategic links/bridges incl. New Pamban 2025, USBRL Chenab, Bairabi–Sairang 2025, 16 MCQs)` `[x] science_defence (32: ISRO, Kulasekarapattinam, TLP 2025, DRDO, Naval Bases, LIGO-India, Hanle, NCPOR, 16 MCQs)` `[x] critical_minerals (18, 14 MCQs)` `[x] coal_mines (21, 12 MCQs)` `[x] iron_mines (14, 12 MCQs)` `[x] bauxite_mines (37, 12 MCQs)` `[x] manganese_mines (29, 12 MCQs)` `[x] oil_refineries (33 incl. Pachpadra 2026, 12 MCQs)` `[x] agro_climatic (30: all 15 Planning Commission ACZs, 10 crop belts, 5 canals/links incl. Ken–Betwa 2026, polygons & routes, 16 MCQs)` `[x] pipelines_power (32: 9 oil/gas pipelines w/ routes incl. Urja Ganga & IGGL NE Grid 2026, 14 thermal/UMPPs, 9 hydro/PSP incl. Tehri PSP Apr 2026, 16 MCQs)`
- **History (13/13 ✅):** `[x] heritage_sites (All 45 Jul 2026, 16 MCQs)` `[x] dances (24, 14 MCQs)` `[x] gi_tags (40, 14 MCQs)` `[x] indus_valley (34)` `[x] mahajanapadas (24, 14 MCQs)` `[x] ashoka_edicts (18, 14 MCQs)` `[x] temple_arch (28, 14 MCQs)` `[x] stone_age (25, 14 MCQs)` `[x] geological (34, 12 MCQs)` `[x] inc_sessions (38: 20 INC Sessions 1885–1940, 10 Movements, 8 Revolt/Tribal, 16 MCQs)` `[x] ancient_ports (30: 14 Ancient Ports, 14 Capitals, Uttarapatha & Dakshinapatha routes, 16 MCQs)` `[x] history_maps (36: 12 Historic Battles, 8 Peasant/Tribal Uprisings, 8 Bhakti–Sufi Centers, 8 European Factories, 16 MCQs)` `[x] culture_heritage (37: all 17 UNESCO ICH incl. Deepavali 2025 & Henna Dec 2026, 12 Paintings, 8 Martial Arts, 16 MCQs)`

## 4. Prompt Template for Adding Any New Module
> "Attached is `PROJECT_SPEC.md`. Generate ONLY `js/modules/ramsar.js` matching the standard schema with verified 2026 UPSC facts (all 103 Ramsar sites or curated high-yield set) + 15 Prelims MCQs, and give me the exact 3 lines to register it in `registry.js`, `mapEngine.js`, and `quizEngine.js`."
