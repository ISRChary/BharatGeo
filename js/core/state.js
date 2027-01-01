// =========================================================================
// CORE STATE, PERSISTENCE, WEAK SPOTS & LOCAL-FIRST IMAGE RESOLVER
// =========================================================================
let userProgress = {
  xp: 0,
  mastered: {},
  weakSpots: {},
  dailyStreak: 1,
  lastActiveDate: ""
};

let currentSession = {
  moduleId: "states",
  mode: "quiz",              // "study" | "quiz" | "list"
  subMode: "locate",         // module-specific quiz mode
  scope: "all",              // module-specific scope filter
  runLength: 10,             // 10 | 999 | -1 (weak spots)
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  answeredCurrent: false,
  orderSelected: []          // used for N-S / W-E ordering drills
};

let activeDistrictState = STATES_META.find((s) => s.id === "TS") || STATES_META[0];
let activeDistrictStatesList = [activeDistrictState];
let selectedDistrictStateIds = new Set([activeDistrictState.id]);
let currentDistrictsData = [];
const districtsTopoCache = {};
const districtNamesIndexCache = {};

// Full Atlas Explorer per-module layer toggle state
let atlasLayerState = {
  states: true,
  capitals_quiz: true,
  emblems: false,
  districts: false,
  rivers: true,
  mountains: true,
  lakes: true,
  reserves: true,
  tribes_pvtg: true
};

function getAtlasLayerEnabled(modId) {
  if (Object.prototype.hasOwnProperty.call(atlasLayerState, modId)) {
    return !!atlasLayerState[modId];
  }
  return true; // New/generic active map modules default to visible in Explore Full Atlas
}

let homeDivisionFilter = "all";
let statesListFilter = "all";
let emblemsListFilter = "all";
let capitalsListFilter = "all";
let tribesListFilter = "all";
let districtsListFilter = "all";
let expandedStateIds = new Set();
let expandedEmblemIds = new Set();
let expandedCapitalIds = new Set();
let expandedTribeIds = new Set();
let expandedDistrictStateIds = new Set();
let genericQuizTargetByModule = { maritime_channels: "points", glaciers: "points", physiographic: "points", plateaus: "points", cities: "points", dams: "points", sea_ports: "points", river_confluences: "points", ramsar: "points", rivers: "points", mountains: "points", lakes: "points", reserves: "points", heritage_sites: "points", passes: "points", waterfalls: "points", coastal_plains: "points", soils: "points", monsoon_climate: "points", biosphere: "points", elephant_reserves: "points", national_parks: "points", bird_sanctuaries: "points", mangroves: "points", coral_reefs: "points", species_news: "points", nuclear_plants: "points", renewable_parks: "points", waterways: "points", airports: "points", industrial_corridors: "points", national_highways: "points", critical_minerals: "points", coal_mines: "points", iron_mines: "points", bauxite_mines: "points", manganese_mines: "points", oil_refineries: "points", dances: "points", gi_tags: "points", mahajanapadas: "points", ashoka_edicts: "points", temple_arch: "points", stone_age: "points", geological: "points", schedules_371: "points", seismic_hazards: "points", forest_types: "points", wildlife_sanctuaries: "points", science_defence: "points", railway_zones: "points", inc_sessions: "points", ancient_ports: "points", agro_climatic: "points", pipelines_power: "points", water_disputes: "points", history_maps: "points", culture_heritage: "points" };
let masterQuizModules = null;
let masterQuizMode = "mix";
let masterQuizLength = 25;
let masterQuizUpscMarking = true;
let currentSheetEmblem = null;

let emblemImgUrlCache = {};
try {
  emblemImgUrlCache = JSON.parse(localStorage.getItem("bharatgeo_emblem_img_cache_v3") || "{}");
} catch (e) { emblemImgUrlCache = {}; }

let geoProjection = null;
let geoPathGenerator = null;
let d3ZoomBehavior = null;
let cachedTopoJsonRaw = null;
let cachedWorldNeighborsRaw = null;
let mapReady = false;
let dragMoved = false;
let deferredInstallPrompt = null;
let hapticsEnabled = true;

// --- Full LocalStorage Preferences & Session Persistence ---
function saveAppPrefs() {
  try {
    const payload = {
      atlasLayerState,
      activeDistrictStateId: activeDistrictState ? activeDistrictState.id : "TS",
      selectedDistrictStateIds: Array.from(selectedDistrictStateIds || []),
      genericQuizTargetByModule,
      masterQuizModules: masterQuizModules instanceof Set ? Array.from(masterQuizModules) : null,
      masterQuizMode,
      masterQuizLength,
      masterQuizUpscMarking,
      homeDivisionFilter,
      statesListFilter,
      emblemsListFilter,
      capitalsListFilter,
      tribesListFilter,
      districtsListFilter,
      genericListFilter: typeof genericListFilter !== "undefined" ? genericListFilter : "all",
      hapticsEnabled,
      lastModuleId: currentSession.moduleId,
      lastSubMode: currentSession.subMode,
      lastScope: currentSession.scope,
      lastRunLength: currentSession.runLength
    };
    localStorage.setItem("bharatgeo_prefs_v1", JSON.stringify(payload));
  } catch (e) { /* ignore quota errors */ }
}

function loadAppPrefs() {
  try {
    const raw = localStorage.getItem("bharatgeo_prefs_v1");
    if (!raw) return;
    const p = JSON.parse(raw);
    if (p.atlasLayerState && typeof p.atlasLayerState === "object") {
      atlasLayerState = Object.assign(atlasLayerState, p.atlasLayerState);
    }
    if (p.activeDistrictStateId && typeof STATES_META !== "undefined") {
      const found = STATES_META.find((s) => s.id === p.activeDistrictStateId);
      if (found) activeDistrictState = found;
    }
    if (Array.isArray(p.selectedDistrictStateIds) && p.selectedDistrictStateIds.length > 0 && typeof STATES_META !== "undefined") {
      const validIds = p.selectedDistrictStateIds.filter((id) => STATES_META.some((s) => s.id === id));
      if (validIds.length > 0) selectedDistrictStateIds = new Set(validIds);
    }
    if (p.genericQuizTargetByModule && typeof p.genericQuizTargetByModule === "object") {
      genericQuizTargetByModule = Object.assign({ maritime_channels: "points", glaciers: "points", physiographic: "points", plateaus: "points", cities: "points", dams: "points", sea_ports: "points", river_confluences: "points", ramsar: "points", rivers: "points", mountains: "points", lakes: "points", reserves: "points", heritage_sites: "points", passes: "points", waterfalls: "points", coastal_plains: "points", soils: "points", monsoon_climate: "points", biosphere: "points", elephant_reserves: "points", national_parks: "points", bird_sanctuaries: "points", mangroves: "points", coral_reefs: "points", species_news: "points", nuclear_plants: "points", renewable_parks: "points", waterways: "points", airports: "points", industrial_corridors: "points", national_highways: "points", critical_minerals: "points", coal_mines: "points", iron_mines: "points", bauxite_mines: "points", manganese_mines: "points", oil_refineries: "points", dances: "points", gi_tags: "points", mahajanapadas: "points", ashoka_edicts: "points", temple_arch: "points", stone_age: "points", geological: "points", schedules_371: "points", seismic_hazards: "points", forest_types: "points", wildlife_sanctuaries: "points", science_defence: "points", railway_zones: "points", inc_sessions: "points", ancient_ports: "points", agro_climatic: "points", pipelines_power: "points", water_disputes: "points", history_maps: "points", culture_heritage: "points" }, p.genericQuizTargetByModule);
    }
    if (Array.isArray(p.masterQuizModules) && p.masterQuizModules.length > 0) {
      masterQuizModules = new Set(p.masterQuizModules);
    }
    if (typeof p.masterQuizMode === "string") masterQuizMode = p.masterQuizMode;
    if (typeof p.masterQuizLength === "number") masterQuizLength = p.masterQuizLength;
    if (typeof p.masterQuizUpscMarking === "boolean") masterQuizUpscMarking = p.masterQuizUpscMarking;
    if (typeof p.homeDivisionFilter === "string") homeDivisionFilter = p.homeDivisionFilter;
    if (typeof p.statesListFilter === "string") statesListFilter = p.statesListFilter;
    if (typeof p.emblemsListFilter === "string") emblemsListFilter = p.emblemsListFilter;
    if (typeof p.capitalsListFilter === "string") capitalsListFilter = p.capitalsListFilter;
    if (typeof p.tribesListFilter === "string") tribesListFilter = p.tribesListFilter;
    if (typeof p.districtsListFilter === "string") districtsListFilter = p.districtsListFilter;
    if (typeof p.genericListFilter === "string" && typeof genericListFilter !== "undefined") {
      genericListFilter = p.genericListFilter;
    }
    if (typeof p.hapticsEnabled === "boolean") hapticsEnabled = p.hapticsEnabled;
  } catch (e) { /* ignore */ }
}

function collectOfflineAssetUrls() {
  const urls = new Set([
    "./",
    "index.html",
    "sw.js",
    "assets/vendor/tailwindcss.js",
    "assets/vendor/d3.v7.min.js",
    "assets/vendor/topojson-client.min.js",
    "assets/maps/india.json",
    "assets/maps/countries-50m.json",
    "assets/maps/physiographic_wii.json",
    "assets/maps/physiographic_nbss.json"
  ]);
  if (typeof document !== "undefined") {
    document.querySelectorAll("script[src], link[rel='stylesheet'][href]").forEach((el) => {
      const ref = el.getAttribute("src") || el.getAttribute("href");
      if (ref && !/^https?:\/\//i.test(ref)) {
        urls.add(ref);
      }
    });
  }
  if (typeof STATE_DISTRICT_SLUGS !== "undefined") {
    Object.values(STATE_DISTRICT_SLUGS).forEach((slug) => {
      urls.add(`assets/maps/districts/${slug}.json`);
    });
  }
  if (typeof EMBLEMS_DATA !== "undefined") {
    EMBLEMS_DATA.forEach((e) => { if (e.localImg) urls.add(e.localImg); });
  }
  if (typeof MODULES_CONFIG !== "undefined") {
    MODULES_CONFIG.filter((m) => m.active).forEach((m) => {
      const items = typeof getGenericModuleData === "function"
        ? getGenericModuleData(m)
        : (m.dataVar && typeof window !== "undefined" && Array.isArray(window[m.dataVar]) ? window[m.dataVar] : []);
      items.forEach((item) => {
        if (item.localImg) urls.add(item.localImg);
        if (Array.isArray(item.gallery)) {
          item.gallery.forEach((g) => { if (g && g.img) urls.add(g.img); });
        }
      });
    });
  }
  return Array.from(urls);
}

async function warmOfflineBrowserStorage(onProgress) {
  saveAppPrefs();
  saveProgress();

  // Persist core TopoJSONs in localStorage if not already stored
  try {
    if (!localStorage.getItem("bharatgeo_india_topo_v1") && cachedTopoJsonRaw) {
      localStorage.setItem("bharatgeo_india_topo_v1", JSON.stringify(cachedTopoJsonRaw));
    }
    if (!localStorage.getItem("bharatgeo_world_50m_v1") && cachedWorldNeighborsRaw) {
      localStorage.setItem("bharatgeo_world_50m_v1", JSON.stringify(cachedWorldNeighborsRaw));
    }
  } catch (e) { /* localStorage size limit safe guard */ }

  const urls = collectOfflineAssetUrls();
  let savedCount = 0;
  if ("caches" in window) {
    const cache = await caches.open("bharatgeo-pro-cache-v3");
    const batchSize = 2;
    for (let i = 0; i < urls.length; i += batchSize) {
      const batch = urls.slice(i, i + batchSize);
      await Promise.all(batch.map(async (u) => {
        try {
          const hit = await cache.match(u);
          if (hit) {
            savedCount += 1;
            return;
          }
          const res = await fetch(u, { cache: "default" });
          if (res && res.ok) {
            await cache.put(u, res.clone());
            savedCount += 1;
          }
        } catch (e) { /* skip unreachable optional file */ }
      }));
      if (typeof onProgress === "function") {
        onProgress(Math.min(i + batch.length, urls.length), urls.length, savedCount);
      }
      if (i + batchSize < urls.length) {
        await new Promise((r) => setTimeout(r, 150));
      }
    }
  }

  const meta = { savedAt: new Date().toISOString(), cachedFiles: savedCount, totalUrls: urls.length };
  try { localStorage.setItem("bharatgeo_offline_sync_v1", JSON.stringify(meta)); } catch (e) {}
  return meta;
}

function getOfflineStorageStatus() {
  const keys = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("bharatgeo_")) keys.push(k);
    }
  } catch (e) {}
  let syncMeta = null;
  try { syncMeta = JSON.parse(localStorage.getItem("bharatgeo_offline_sync_v1") || "null"); } catch (e) {}
  return { localStorageKeys: keys.length, syncMeta };
}

// --- Progress & Daily Streak ---
function loadProgress() {
  try {
    const saved = localStorage.getItem("bharatgeo_progress_v3") || localStorage.getItem("bharatgeo_progress_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      userProgress = Object.assign({ xp: 0, mastered: {}, weakSpots: {}, dailyStreak: 1, lastActiveDate: "" }, parsed);
    }
    const today = new Date().toISOString().slice(0, 10);
    if (userProgress.lastActiveDate !== today) {
      if (userProgress.lastActiveDate) {
        const diffDays = Math.round((new Date(today) - new Date(userProgress.lastActiveDate)) / 86400000);
        userProgress.dailyStreak = diffDays === 1 ? (userProgress.dailyStreak || 1) + 1 : 1;
      } else {
        userProgress.dailyStreak = 1;
      }
      userProgress.lastActiveDate = today;
      saveProgress();
    }
    const theme = localStorage.getItem("bharatgeo_theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      const iconEl = document.getElementById("themeIcon");
      if (iconEl) iconEl.textContent = "☀️";
    }
    const savedScale = parseFloat(localStorage.getItem("bharatgeo_font_scale"));
    applyAppFontSize(isNaN(savedScale) ? 1 : savedScale, false);
    loadAppPrefs();
    applyThemeChrome();
    updateHapticsUI();
  } catch (e) { /* ignore */ }
  updateXpDisplay();
}

function saveProgress() {
  try {
    localStorage.setItem("bharatgeo_progress_v3", JSON.stringify(userProgress));
  } catch (e) { /* ignore */ }
  updateXpDisplay();
}

function updateXpDisplay() {
  const xpEl = document.getElementById("xpCounter");
  if (xpEl) xpEl.textContent = `${userProgress.xp || 0} XP`;
  const streakEl = document.getElementById("dailyStreakCounter");
  if (streakEl) streakEl.textContent = `${userProgress.dailyStreak || 1}d`;
}

function recordWeakSpot(moduleId, itemId, isCorrect) {
  if (!moduleId || !itemId) return;
  userProgress.weakSpots = userProgress.weakSpots || {};
  const list = Array.isArray(userProgress.weakSpots[moduleId]) ? userProgress.weakSpots[moduleId] : [];
  const idx = list.indexOf(itemId);
  if (!isCorrect && idx === -1) {
    list.push(itemId);
  } else if (isCorrect && idx !== -1) {
    list.splice(idx, 1);
  }
  userProgress.weakSpots[moduleId] = list;
  saveProgress();
}

function getWeakSpots(moduleId) {
  return (userProgress.weakSpots && Array.isArray(userProgress.weakSpots[moduleId]))
    ? userProgress.weakSpots[moduleId]
    : [];
}

function applyThemeChrome() {
  const isDark = document.documentElement.classList.contains("dark");
  const iconEl = document.getElementById("themeIcon");
  if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", isDark ? "#000000" : "#F5F2EB");

  const neighborsLayer = document.getElementById("neighborsLayer");
  if (neighborsLayer) {
    neighborsLayer.querySelectorAll("path").forEach((p) => {
      p.setAttribute("fill", isDark ? "rgba(18, 22, 26, 0.92)" : "rgba(100, 116, 139, 0.34)");
      p.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(51, 65, 85, 0.35)");
    });
  }
  const gratLayer = document.getElementById("graticuleLayer");
  if (gratLayer) {
    gratLayer.querySelectorAll("path").forEach((p) => {
      p.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.09)" : "rgba(15, 23, 42, 0.14)");
    });
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("bharatgeo_theme", isDark ? "dark" : "light"); } catch (e) {}
  applyThemeChrome();
  if (typeof resetAllMapHighlights === "function") resetAllMapHighlights(true);
}

function updateHapticsUI() {
  const btn = document.getElementById("hapticsToggleBtn");
  const lbl = document.getElementById("hapticsStateLabel");
  if (btn) btn.setAttribute("aria-checked", hapticsEnabled ? "true" : "false");
  if (lbl) lbl.textContent = hapticsEnabled ? "ON" : "OFF";
}

function triggerHapticTap(force = false) {
  if (!force && !hapticsEnabled) return;
  try {
    if (typeof window !== "undefined" && window.BharatGeoAndroid && typeof window.BharatGeoAndroid.hapticTap === "function") {
      window.BharatGeoAndroid.hapticTap();
      return;
    }
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(10);
    }
  } catch (e) { /* ignore unsupported */ }
}

function toggleHaptics() {
  hapticsEnabled = !hapticsEnabled;
  updateHapticsUI();
  saveAppPrefs();
  if (hapticsEnabled) triggerHapticTap(true);
  if (typeof showToast === "function") {
    showToast(hapticsEnabled ? "Vibration feedback turned ON" : "Vibration feedback turned OFF");
  }
}

if (typeof document !== "undefined" && !window._bharatGeoHapticsWired) {
  window._bharatGeoHapticsWired = true;
  document.addEventListener("pointerdown", (e) => {
    if (!hapticsEnabled || !e.target || typeof e.target.closest !== "function") return;
    const hit = e.target.closest("button, [role='switch'], .atlas-module-tile, .atlas-keycap-opt, .atlas-dir-card");
    if (hit && !hit.disabled) {
      if (hit.id === "hapticsToggleBtn") return; // Handled cleanly inside toggleHaptics()
      triggerHapticTap();
    }
  }, { passive: true });
}

const FONT_SCALE_STEPS = [0.85, 0.92, 1, 1.08, 1.16, 1.25, 1.35];
let appFontScale = 1;

function getNearestFontScaleIndex(scale) {
  let bestIdx = 2;
  let bestDiff = Infinity;
  FONT_SCALE_STEPS.forEach((step, idx) => {
    const diff = Math.abs(step - scale);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function updateFontSizeControls() {
  const idx = getNearestFontScaleIndex(appFontScale);
  const pct = Math.round(appFontScale * 100);
  const decBtn = document.getElementById("fontDecBtn");
  const incBtn = document.getElementById("fontIncBtn");
  const resetBtn = document.getElementById("fontResetBtn");
  if (decBtn) decBtn.disabled = idx <= 0;
  if (incBtn) incBtn.disabled = idx >= FONT_SCALE_STEPS.length - 1;
  if (resetBtn) {
    resetBtn.textContent = `${pct}%`;
    resetBtn.title = appFontScale === 1 ? "Font size: 100% (Default)" : "Reset font size to 100%";
  }
}

function applyAppFontSize(scale, persist = true) {
  const idx = getNearestFontScaleIndex(Number(scale) || 1);
  appFontScale = FONT_SCALE_STEPS[idx];
  document.documentElement.style.fontSize = `${Math.round(appFontScale * 100)}%`;
  if (persist) {
    try { localStorage.setItem("bharatgeo_font_scale", String(appFontScale)); } catch (e) {}
  }
  updateFontSizeControls();
  if (typeof updateLabelsForZoom === "function" && typeof currentMapZoomK === "number") {
    updateLabelsForZoom(currentMapZoomK);
  }
}

function adjustAppFontSize(delta) {
  const idx = getNearestFontScaleIndex(appFontScale);
  const nextIdx = Math.max(0, Math.min(FONT_SCALE_STEPS.length - 1, idx + delta));
  if (nextIdx === idx) return;
  applyAppFontSize(FONT_SCALE_STEPS[nextIdx], true);
  if (typeof showToast === "function") {
    showToast(`Font size: ${Math.round(appFontScale * 100)}%`);
  }
}

function resetAppFontSize() {
  if (appFontScale === 1) return;
  applyAppFontSize(1, true);
  if (typeof showToast === "function") {
    showToast("Font size reset to 100%");
  }
}

function showToast(msg) {
  const banner = document.getElementById("toastBanner");
  if (!banner) return;
  banner.textContent = msg;
  banner.classList.remove("hidden");
  clearTimeout(banner._timer);
  banner._timer = setTimeout(() => banner.classList.add("hidden"), 3200);
}

// --- Local-First Emblem Image Resolver ---
function makeEmblemPlaceholderSvg(emb) {
  const initials = (emb.stateId || "IN").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="22" fill="#FFF7ED"/><circle cx="60" cy="60" r="46" fill="none" stroke="#EA580C" stroke-width="4" stroke-dasharray="6 4"/><text x="60" y="54" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="28" fill="#9A3412">${initials}</text><text x="60" y="76" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="10" fill="#C2410C">OFFICIAL SEAL</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

async function resolveEmblemImageUrl(emb) {
  if (!emb) return "";
  if (emblemImgUrlCache[emb.id]) return emblemImgUrlCache[emb.id];
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(emb.wikiSlug)}`);
    if (res.ok) {
      const data = await res.json();
      const url = (data.originalimage && data.originalimage.source) || (data.thumbnail && data.thumbnail.source);
      if (url) {
        emblemImgUrlCache[emb.id] = url;
        try { localStorage.setItem("bharatgeo_emblem_img_cache_v3", JSON.stringify(emblemImgUrlCache)); } catch (e) {}
        return url;
      }
    }
  } catch (e) { /* offline or blocked */ }
  return emb.fallbackImg || makeEmblemPlaceholderSvg(emb);
}

function applyEmblemImage(imgEl, emb) {
  if (!imgEl || !emb) return;
  imgEl.dataset.embId = emb.id;
  imgEl.alt = `${emb.name} Official Emblem`;

  // Priority chain: 1) Local assets/images/emblems/ -> 2) Cached Wiki URL -> 3) Wikimedia fallback -> 4) Inline SVG
  const chain = [];
  if (emb.localImg) chain.push(emb.localImg);
  if (emblemImgUrlCache[emb.id]) chain.push(emblemImgUrlCache[emb.id]);
  if (emb.fallbackImg) chain.push(emb.fallbackImg);
  chain.push(makeEmblemPlaceholderSvg(emb));

  let step = 0;
  imgEl.onerror = () => {
    step += 1;
    if (step < chain.length) {
      imgEl.src = chain[step];
    } else {
      imgEl.onerror = null;
      imgEl.src = makeEmblemPlaceholderSvg(emb);
    }
  };
  imgEl.src = chain[0];

  // Quietly upgrade via Wikipedia API if online and local asset failed to load
  if (!emblemImgUrlCache[emb.id]) {
    resolveEmblemImageUrl(emb).then((url) => {
      if (url && imgEl.dataset.embId === emb.id && step >= 1 && imgEl.src !== url) {
        imgEl.src = url;
      }
    });
  }
}

function getEmblemByStateId(stateId) {
  return EMBLEMS_DATA.find((e) => e.stateId === stateId) || null;
}

function getCapitalByStateId(stateId) {
  return CAPITALS_DATA.find((c) => c.stateId === stateId) || null;
}
