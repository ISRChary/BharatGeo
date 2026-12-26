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

## 3. Curriculum Progress Checklist (21 / 51 Active — Political 100% Complete!)
- **Political (8/8 ✅):** `[x] states (36 • merged State Details, Tropic & IST, 20 MCQs)` `[x] capitals_quiz (36 • 25 High Court photos, 16 MCQs)` `[x] emblems (36 • real seals, 16 MCQs)` `[x] districts (723, 720 facts)` `[x] cities (54, 108 photos)` `[x] intl_borders (30, 97 photos)` `[x] maritime_channels (38, 38 photos)` `[x] tribes_pvtg (69 entries • all 75 notified PVTGs, 69 photos, 18 MCQs)` *(note: `state_details` & `tropic_cancer` folded into `states`)*
- **Physical (7/12):** `[x] rivers (70 w/ Natural Earth curves, 70 photos, 18 MCQs)` `[x] river_confluences (36, 36 photos)` `[x] glaciers (36, 36 photos)` `[x] physiographic (26 WII + 20 NBSS, 26 photos)` `[x] mountains (61 ranges & peaks, 61 photos, 18 MCQs)` `[x] plateaus (47 smooth contours, 47 photos)` `[x] lakes (58, 58 photos, 18 MCQs)` | `[ ] passes` `[ ] waterfalls` `[ ] coastal_plains` `[ ] soils` `[ ] monsoon_climate`
- **Ecology (2/9):** `[x] reserves (All 58 NTCA Tiger Reserves, 58 photos, 18 MCQs)` `[x] ramsar (103 in Oct 2026, 103 photos)` | `[ ] elephant_reserves` `[ ] national_parks` `[ ] biosphere` `[ ] bird_sanctuaries` `[ ] mangroves` `[ ] coral_reefs` `[ ] species_news`
- **Resources (2/13):** `[x] dams (95, 95 photos)` `[x] sea_ports (72, 72 photos)` | `[ ] nuclear_plants` `[ ] renewable_parks` `[ ] waterways` `[ ] airports` `[ ] industrial_corridors` `[ ] critical_minerals` `[ ] coal_mines` `[ ] iron_mines` `[ ] bauxite_mines` `[ ] manganese_mines` `[ ] oil_refineries`
- **History (2/9):** `[x] heritage_sites (All 45 in July 2026, 45 photos, 16 MCQs)` `[x] indus_valley (34, 34 photos)` | `[ ] dances` `[ ] gi_tags` `[ ] mahajanapadas` `[ ] ashoka_edicts` `[ ] temple_arch` `[ ] stone_age` `[ ] geological`

## 4. Prompt Template for Adding Any New Module
> "Attached is `PROJECT_SPEC.md`. Generate ONLY `js/modules/ramsar.js` matching the standard schema with verified 2026 UPSC facts (all 103 Ramsar sites or curated high-yield set) + 15 Prelims MCQs, and give me the exact 3 lines to register it in `registry.js`, `mapEngine.js`, and `quizEngine.js`."
