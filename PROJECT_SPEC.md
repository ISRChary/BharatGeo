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

## 3. Curriculum Progress Checklist (17 / 53 Active)
- **Political (8/10):** `[x] states` `[x] capitals_quiz` `[x] emblems` `[x] districts` `[x] cities` `[x] intl_borders` `[x] maritime_channels` `[x] tribes_pvtg` | `[ ] state_details` `[ ] tropic_cancer`
- **Physical (6/12):** `[x] rivers` `[x] glaciers` `[x] physiographic` `[x] mountains` `[x] plateaus` `[x] lakes` | `[ ] river_confluences` `[ ] passes` `[ ] waterfalls` `[ ] coastal_plains` `[ ] soils` `[ ] monsoon_climate`
- **Ecology (1/9):** `[x] reserves` | `[ ] elephant_reserves` `[ ] national_parks` `[ ] biosphere` `[ ] ramsar (103 in Oct 2026)` `[ ] bird_sanctuaries` `[ ] mangroves` `[ ] coral_reefs` `[ ] species_news`
- **Resources (1/13):** `[x] dams` | `[ ] nuclear_plants` `[ ] renewable_parks` `[ ] sea_ports` `[ ] waterways` `[ ] airports` `[ ] industrial_corridors` `[ ] critical_minerals` `[ ] coal_mines` `[ ] iron_mines` `[ ] bauxite_mines` `[ ] manganese_mines` `[ ] oil_refineries`
- **History (1/9):** `[x] indus_valley` | `[ ] heritage_sites` `[ ] dances` `[ ] gi_tags` `[ ] mahajanapadas` `[ ] ashoka_edicts` `[ ] temple_arch` `[ ] stone_age` `[ ] geological`

## 4. Prompt Template for Adding Any New Module
> "Attached is `PROJECT_SPEC.md`. Generate ONLY `js/modules/ramsar.js` matching the standard schema with verified 2026 UPSC facts (all 103 Ramsar sites or curated high-yield set) + 15 Prelims MCQs, and give me the exact 3 lines to register it in `registry.js`, `mapEngine.js`, and `quizEngine.js`."
