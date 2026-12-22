# BharatGeo PRO — Antigravity Workspace Rules

## Project Identity
- **App:** BharatGeo PRO — Personal UPSC CSE India Atlas & Quiz (Zero-build, offline-capable static web app).
- **Stack:** Vanilla HTML5, Tailwind CSS, D3.js (v7), TopoJSON (`topojson-client@3`), vanilla ES6 browser JS (NO bundlers, NO `import`/`export` ES modules, NO npm build step required for runtime).
- **Target:** Local Windows laptop development (`http://localhost:8000` via `start_bharatgeo.bat`) + future offline Android APK packaging via Capacitor.
- **Reference Spec:** Always consult `@PROJECT_SPEC.md` for architecture, schema, and module checklist.

## Non-Negotiable Invariants (NEVER Break)
1. **Preserve All 11 Active Modules:** `states`, `capitals_quiz`, `emblems`, `districts`, `intl_borders`, `tribes_pvtg`, `rivers`, `mountains`, `lakes`, `reserves`, `indus_valley` must remain 100% functional.
2. **Preserve Official Map Integrity:** Keep the South Asia bathymetric ocean gradient, graticule, Tropic of Cancer (`#tropicCancerPath`), IST 82°30'E (`#istMeridianPath`), Natural Earth neighbors (excluding ISO `356` India), deduplicated Survey of India State/UT polygons (`topojson.merge`), small-UT leader lines, and State Capital pins (auto-hidden during Quiz Mode).
3. **Preserve Global UX:**
   - Directory-first entry (`directDirectory` or `hasDirectory: true`) for `emblems`, `capitals_quiz`, `tribes_pvtg`, `districts`, `intl_borders`, `indus_valley`, and **every new module going forward**.
   - Smart Back Navigation (`handleBackNavigation()` returns to module Directory before Home).
   - Enlarged clickable images + spoiler-free in-app Lightbox (`#emblemLightboxModal` / reusable media lightbox).
   - Persistent `localStorage` (`bharatgeo_progress_v3` for progress, `bharatgeo_prefs_v1` for filters/selections/state preferences) for XP, Mastery %, Daily Streak, and Weak Spots (`recordWeakSpot()`).
   - Premium "UPSC PRO" aesthetic (frosted glass header, obsidian-teal banners, dark/light theme parity, mobile-first layout fitting within `100dvh` in `#workspaceView`).
4. **Local-First Offline Assets:** Always reference deterministic local image paths (`assets/images/<module>/<ITEM_ID>.webp` or `.svg`) with graceful fallback to online/placeholder SVG so hundreds of photos work 100% offline via `tools/optimize_images.py`.

## Gold-Standard Module Approach (Mandatory for Every New Module)
Follow the **International Borders (`intl_borders`) + Districts (`districts`)** blueprint for every future module (and when upgrading older modules):
1. **Directory-First Entry (`directDirectory` or `hasDirectory: true`):**
   - Header badge (`<icon> <DIVISION> DIRECTORY`), title, subtitle with exact item count, top-right `🗺️ Study Map` and `🚀 Quiz` buttons.
   - Full-width search bar + **wrapped** filter pills (`flex-wrap`, never clipped offscreen on desktop) covering categories/subtypes and regional groupings (e.g., North India, South India, North-East, West, East, Central, UTs where applicable).
   - Quick regional quiz launcher cards when the module spans India's regions (e.g., **North India**, **South India**, **North-East**).
   - Alphabetical expandable accordion cards showing clean thumbnail/emblem (only using real local assets with `loading="lazy"` or graceful SVG fallback), count/category badges, key tags row, highlighted UPSC Pointer box (`🎯 UPSC Pointer`), interactive jump chips/locate button, and **`Quiz`** + **`Study on Map`** actions.
   - Lazy/batched data loading (never fire 30+ parallel `fetch()` requests on directory open; load on demand or debounce in batches of 3–4).
2. **Interactive Study Map & Bottom Sheet:**
   - Study Filter Bar inside `#workspaceView` for instant region/category filtering or quick jump while studying.
   - `📋 <Module> Directory` button in HUD + Smart Back Navigation (`Study/Quiz/Summary -> Directory -> Home`).
   - Rich Study Bottom Sheet with quick tags (state, region, coords, subtype/year/status), thumbnail/emblem/gallery lightbox if applicable, concise fact, and UPSC Pointer.
   - Clean map framing via saved bounding-box view (`focusRegion`), crisp boundaries/overlays, and theme parity (light & dark).
3. **Quiz Launch Modal (`#launchModal`) & 5-Mode Engine:**
   - Scope / Region selector pills (including **North India**, **South India**, **North-East India**, **All India**, and **custom multi-select State/UT picker** with search, `Select All`/`Clear`, and live count summary whenever a module benefits from state-by-state or regional drilling).
   - Persist scope/multi-select preferences in `bharatgeo_prefs_v1`.
   - Include rich multi-mode quizzes matching `intl_borders` / `districts`:
     1. **Item ➔ Map** (`locate` / `item_to_map`) — spoiler-free tap on map
     2. **Identify** — highlight on map, 4 MCQ choices (smart same-state/same-region distractors)
     3. **Item ➔ State MCQ** (`item_to_state` / `dist_to_state`) — spoiler-free until answered, then reveals & highlights on map
     4. **N–S / W–E Order** (`item_order` / `dist_order`) — arrange 4 items by latitude/longitude
     5. **UPSC Prelims** (`item_prelims` / `dist_prelims`) — 12–16 curated high-yield Prelims MCQs scoped to the selection when applicable (falling back to full curated set if fewer than 4 match)
   - Support **Quick 10**, **Full**, and **Weak Spots** run lengths + state/region-aware hints.

## Standard 5-Step Workflow When Adding Any New Module
1. **Create `js/modules/<id>.js`** following `js/modules/_template_module.js` (`id`, `name`, `stateId`, `state`, `region`, `coords: [lon, lat]`, `localImg` if local assets exist, `fact`, `upscNote`, plus a `*_PRELIMS_QS` array of 12–16 UPSC Prelims MCQs).
2. **Update `index.html`:** Add `<script src="js/modules/<id>.js?v=YYYYMMDDx"></script>` strictly **before** `js/modules/registry.js`, bump query-string `?v=` on modified core scripts, add isolated `<g id="<id>Layer" class="hidden"></g>` inside `#mapZoomGroup` (if needed), and add any Study Filter bar or Directory `<section>`.
3. **Update `js/modules/registry.js`:** Flip `active: true`, set exact `count`, and configure `directDirectory` or `hasDirectory: true` (plus `studyFilters`, `dataVar`, `prelimsVar`, `pinColor` for generic-engine modules).
4. **Update `js/core/mapEngine.js`:** Wire rendering (batched if multi-file), reset styling in `resetAllMapHighlights()`, and layer visibility in `configureVisibleLayersForModule()`.
5. **Update `js/core/ui.js` & `js/core/quizEngine.js`:** Wire Directory view, `LAUNCH_MODES_MAP`, `LAUNCH_SCOPES_MAP`, `openBottomSheet()`, `handleBackNavigation()`, `getScopedDataset()`, `loadQuestion()`, `handleFeatureTap()`, `evaluateAnswer()`, and `showQuestionHint()`.

## UPSC CSE 2026 Factual Baselines
- Verify late-2026 facts before writing datasets: **103 Ramsar Wetlands** (Oct 2026, incl. Sukhna Wetland & Sauj Jheel), **45 UNESCO World Heritage Sites** (July 2026, incl. Ancient Buddhist Site of Sarnath — update `heritage_sites` count to 45 when building), **58 Tiger Reserves**, **75 PVTGs** (18 States + 1 UT; Odisha highest with 13; PM-JANMAN ₹24,104 Cr), **Sri Vijaya Puram** (formerly Port Blair), **Amaravati** sole capital of AP.

## Agent Execution & Verification Protocol
- **Read Before Editing:** Inspect only the specific files required for the current task (do not unnecessarily rewrite untouched files).
- **Zero Placeholders:** Never truncate arrays or write `// ... rest of items`.
- **Mandatory Post-Edit Verification:** After any edit, run a syntax check (`node --check` on every modified `.js` file if Node is installed, or Python bracket/DOM-ID check) and verify that every `getElementById()` and `onclick` handler matches `index.html`.
- **Update Tracking:** After completing a module, check off its box in `PROJECT_SPEC.md` so the next session/account has accurate state.
- **Git Safety:** Do not run destructive Git commands (`reset --hard`, `push --force`) or auto-commit without asking me first.