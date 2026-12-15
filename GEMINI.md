# BharatGeo PRO — Antigravity Workspace Rules

## Project Identity
- **App:** BharatGeo PRO — Personal UPSC CSE India Atlas & Quiz (Zero-build, offline-capable static web app).
- **Stack:** Vanilla HTML5, Tailwind CSS, D3.js (v7), TopoJSON (`topojson-client@3`), vanilla ES6 browser JS (NO bundlers, NO `import`/`export` ES modules, NO npm build step required for runtime).
- **Target:** Local Windows laptop development (`http://localhost:8000` via `start_bharatgeo.bat`) + future offline Android APK packaging via Capacitor.
- **Reference Spec:** Always consult `@PROJECT_SPEC.md` for architecture, schema, and module checklist.

## Non-Negotiable Invariants (NEVER Break)
1. **Preserve All 9 Locked Modules:** `states`, `capitals_quiz`, `emblems`, `districts`, `tribes_pvtg`, `rivers`, `mountains`, `lakes`, `reserves` must remain 100% functional.
2. **Preserve Official Map Integrity:** Keep the South Asia bathymetric ocean gradient, graticule, Tropic of Cancer (`#tropicCancerPath`), IST 82°30'E (`#istMeridianPath`), Natural Earth neighbors (excluding ISO `356` India), deduplicated Survey of India State/UT polygons (`topojson.merge`), small-UT leader lines, and State Capital pins (auto-hidden during Quiz Mode).
3. **Preserve Global UX:**
   - Directory-first entry (`directDirectory`) for `emblems`, `capitals_quiz`, `tribes_pvtg` (and any new directory-based modules).
   - Smart Back Navigation (`handleBackNavigation()` returns to module Directory before Home).
   - Enlarged clickable images + spoiler-free in-app Lightbox (`#emblemLightboxModal` / reusable media lightbox).
   - Persistent `localStorage` (`bharatgeo_progress_v3`) for XP, Mastery %, Daily Streak, and Weak Spots (`recordWeakSpot()`).
   - Premium "UPSC PRO" aesthetic (frosted glass header, obsidian-teal banners, dark/light theme parity, mobile-first layout fitting within `100dvh` in `#workspaceView`).
4. **Local-First Offline Assets:** Always reference deterministic local image paths (`assets/images/<module>/<ITEM_ID>.webp` or `.svg`) with graceful fallback to online/placeholder SVG so hundreds of photos work 100% offline via `tools/optimize_images.py`.

## Standard 5-Step Workflow When Adding Any New Module (#10–#53)
1. **Create `js/modules/<id>.js`** following `js/modules/_template_module.js` (`id`, `name`, `stateId`, `state`, `region`, `coords: [lon, lat]`, `localImg`, `fact`, `upscNote`, plus a `*_PRELIMS_QS` array of 12–16 UPSC Prelims MCQs).
2. **Update `index.html`:** Add `<script src="js/modules/<id>.js"></script>` strictly **before** `js/modules/registry.js`, add isolated `<g id="<id>Layer" class="hidden"></g>` inside `#mapZoomGroup`, and add any Study Filter bar or Directory `<section>`.
3. **Update `js/modules/registry.js`:** Flip `active: true`, set exact `count`, and configure `directDirectory` if applicable.
4. **Update `js/core/mapEngine.js`:** Wire rendering in `renderOverlayLayers()`, reset styling in `resetAllMapHighlights()`, and layer visibility in `configureVisibleLayersForModule()`.
5. **Update `js/core/ui.js` & `js/core/quizEngine.js`:** Wire `LAUNCH_MODES_MAP`, `LAUNCH_SCOPES_MAP`, `openBottomSheet()`, `handleBackNavigation()`, `getScopedDataset()`, `loadQuestion()`, `handleFeatureTap()`, and `showQuestionHint()`.

## UPSC CSE 2026 Factual Baselines
- Verify late-2026 facts before writing datasets: **103 Ramsar Wetlands** (Oct 2026, incl. Sukhna Wetland & Sauj Jheel), **45 UNESCO World Heritage Sites** (July 2026, incl. Ancient Buddhist Site of Sarnath — update `heritage_sites` count to 45 when building), **58 Tiger Reserves**, **75 PVTGs** (18 States + 1 UT; Odisha highest with 13; PM-JANMAN ₹24,104 Cr), **Sri Vijaya Puram** (formerly Port Blair), **Amaravati** sole capital of AP.

## Agent Execution & Verification Protocol
- **Read Before Editing:** Inspect only the specific files required for the current task (do not unnecessarily rewrite untouched files).
- **Zero Placeholders:** Never truncate arrays or write `// ... rest of items`.
- **Mandatory Post-Edit Verification:** After any edit, run a syntax check (`node --check` on every modified `.js` file if Node is installed, or Python bracket/DOM-ID check) and verify that every `getElementById()` and `onclick` handler matches `index.html`.
- **Update Tracking:** After completing a module, check off its box in `PROJECT_SPEC.md` so the next session/account has accurate state.
- **Git Safety:** Do not run destructive Git commands (`reset --hard`, `push --force`) or auto-commit without asking me first.