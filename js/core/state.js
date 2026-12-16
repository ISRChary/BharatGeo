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
let currentDistrictsData = [];
const districtsTopoCache = {};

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
let emblemsListFilter = "all";
let capitalsListFilter = "all";
let tribesListFilter = "all";
let expandedEmblemIds = new Set();
let expandedCapitalIds = new Set();
let expandedTribeIds = new Set();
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

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  const iconEl = document.getElementById("themeIcon");
  if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
  try { localStorage.setItem("bharatgeo_theme", isDark ? "dark" : "light"); } catch (e) {}
  if (typeof resetAllMapHighlights === "function") resetAllMapHighlights();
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
