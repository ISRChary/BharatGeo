// =========================================================================
// UI ENGINE: DASHBOARD, DIRECTORIES, LAUNCH MODAL, STUDY SHEET & LIGHTBOX
// =========================================================================
let genericDirectoryModuleId = null;
let genericListFilter = "all";
let expandedGenericIds = new Set();
let currentSheetGenericItem = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// --- Home Dashboard Stats & Division Filter Pills ---
function updateHomeStats() {
  const activeMods = MODULES_CONFIG.filter((m) => m.active);
  const totalItems = MODULES_CONFIG.reduce((acc, m) => acc + (m.count || 0), 0);
  const avgMastery = activeMods.length
    ? Math.round(activeMods.reduce((acc, m) => acc + Number(userProgress.mastered?.[m.id] || 0), 0) / activeMods.length)
    : 0;

  const activeEl = document.getElementById("statActiveModules");
  const itemsEl = document.getElementById("statTotalItems");
  const masteryEl = document.getElementById("statAvgMastery");
  if (activeEl) activeEl.textContent = `${activeMods.length} / ${MODULES_CONFIG.length}`;
  if (itemsEl) itemsEl.textContent = totalItems.toLocaleString();
  if (masteryEl) masteryEl.textContent = `${avgMastery}%`;
}

function setHomeDivisionFilter(filterKey) {
  homeDivisionFilter = filterKey;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderHomeDivisionFilters();
  renderModulesGrid();
}

function toggleHeaderMenu(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById("headerMenuDropdown");
  const btn = document.getElementById("headerMenuBtn");
  if (!menu) return;
  const searchBox = document.getElementById("globalAtlasSearchResults");
  const willOpen = menu.classList.contains("hidden");
  if (willOpen && searchBox) searchBox.classList.add("hidden");
  menu.classList.toggle("hidden", !willOpen);
  if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
}

function closeHeaderMenu() {
  const menu = document.getElementById("headerMenuDropdown");
  const btn = document.getElementById("headerMenuBtn");
  if (menu) menu.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("headerMenuDropdown");
  const btn = document.getElementById("headerMenuBtn");
  if (menu && !menu.classList.contains("hidden")) {
    if (!menu.contains(e.target) && (!btn || !btn.contains(e.target))) {
      closeHeaderMenu();
    }
  }
  const searchWrap = document.getElementById("headerSearchWrap");
  const searchBox = document.getElementById("globalAtlasSearchResults");
  if (searchBox && !searchBox.classList.contains("hidden") && searchWrap && !searchWrap.contains(e.target)) {
    searchBox.classList.add("hidden");
  }
});

document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
  if (e.key === "Escape") {
    closeHeaderMenu();
    const searchBox = document.getElementById("globalAtlasSearchResults");
    if (searchBox) searchBox.classList.add("hidden");
    const sheet = document.getElementById("studyBottomSheet");
    if (sheet && !sheet.classList.contains("hidden")) {
      closeBottomSheet();
      return;
    }
    if (isMapFullscreen()) {
      setMapFullscreen(false);
    }
    return;
  }
  if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey && tag !== "input" && tag !== "textarea" && tag !== "select") {
    const ws = document.getElementById("workspaceView");
    if (ws && !ws.classList.contains("hidden")) {
      toggleMapFullscreen();
    }
  }
});

function isMapFullscreen() {
  const vp = document.getElementById("mapViewport");
  return !!(vp && vp.classList.contains("is-map-fullscreen"));
}

function syncFullscreenPromptChip() {
  const chip = document.getElementById("fullscreenPromptChip");
  const active = isMapFullscreen() && typeof isQuizActiveInWorkspace === "function" && isQuizActiveInWorkspace();
  if (chip) {
    if (!active) {
      chip.classList.add("hidden");
    } else {
      const lbl = document.getElementById("fullscreenPromptLabel");
      const tgt = document.getElementById("fullscreenPromptTarget");
      if (lbl) lbl.textContent = document.getElementById("promptLabel")?.textContent || "";
      if (tgt) tgt.textContent = document.getElementById("promptTarget")?.textContent || "";
      chip.classList.remove("hidden");
    }
  }
  ["corridorLegendPanel", "nhLegendPanel"].forEach((id) => {
    const panel = document.getElementById(id);
    if (!panel) return;
    panel.classList.toggle("top-16", active);
    panel.classList.toggle("top-3", !active);
  });
}

function setMapFullscreen(expand) {
  const vp = document.getElementById("mapViewport");
  if (!vp) return;
  vp.classList.toggle("is-map-fullscreen", !!expand);
  document.body.classList.toggle("map-fullscreen-active", !!expand);
  const btn = document.getElementById("mapFullscreenBtn");
  const expandIcon = document.getElementById("mapFsExpandIcon");
  const collapseIcon = document.getElementById("mapFsCollapseIcon");
  const label = document.getElementById("mapFsBtnLabel");
  if (btn) {
    btn.setAttribute("aria-pressed", expand ? "true" : "false");
    btn.setAttribute("aria-label", expand ? "Exit full screen map" : "Expand map to full screen");
    btn.title = expand ? "Exit full screen (Esc / F)" : "Expand map to full screen (F)";
    btn.classList.toggle("bg-slate-900", !!expand);
    btn.classList.toggle("text-white", !!expand);
    btn.classList.toggle("dark:bg-white", !!expand);
    btn.classList.toggle("dark:text-slate-900", !!expand);
    btn.classList.toggle("bg-white/95", !expand);
    btn.classList.toggle("text-slate-800", !expand);
    btn.classList.toggle("dark:bg-slate-800/95", !expand);
    btn.classList.toggle("dark:text-slate-100", !expand);
  }
  if (expandIcon) expandIcon.classList.toggle("hidden", !!expand);
  if (collapseIcon) collapseIcon.classList.toggle("hidden", !expand);
  if (label) label.classList.toggle("hidden", !expand);
  syncFullscreenPromptChip();
  if (expand && typeof armBackGuard === "function") armBackGuard();
}

function toggleMapFullscreen() {
  setMapFullscreen(!isMapFullscreen());
}

function renderHomeDivisionFilters() {
  homeDivisionFilter = "all";
  const bar = document.getElementById("homeDivisionFilters");
  if (!bar) return;
  bar.innerHTML = "";
}

// In-memory only (not persisted) so all Home headings start closed on launch/refresh
const expandedHomeDivisions = new Set();

function toggleHomeDivision(divId) {
  if (expandedHomeDivisions.has(divId)) expandedHomeDivisions.delete(divId);
  else expandedHomeDivisions.add(divId);
  renderModulesGrid();
}

function renderModulesGrid() {
  const container = document.getElementById("modulesGrid");
  const headingEl = document.getElementById("totalModulesHeading");
  if (!container) return;

  updateHomeStats();
  renderHomeDivisionFilters();

  const query = (document.getElementById("homeModuleSearch")?.value || "").trim().toLowerCase();
  if (headingEl) {
    headingEl.textContent = `Curriculum Divisions (${MODULES_CONFIG.length} UPSC CSE Modules)`;
  }
  container.innerHTML = "";

  let renderedCount = 0;

  MODULE_DIVISIONS.forEach((div) => {
    const divModules = MODULES_CONFIG.filter((m) => {
      if (m.division !== div.id) return false;
      if (query) {
        const hay = `${m.title} ${m.subtitle} ${div.title}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!divModules.length) return;
    renderedCount += divModules.length;

    const readyInDiv = divModules.filter((m) => m.active === true).length;
    const isExpanded = Boolean(query) || expandedHomeDivisions.has(div.id);

    const sectionEl = document.createElement("div");
    sectionEl.className = "bg-white/80 dark:bg-slate-900/70 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden transition";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.setAttribute("aria-expanded", String(isExpanded));
    headerBtn.setAttribute("data-div-toggle", div.id);
    headerBtn.onclick = () => toggleHomeDivision(div.id);
    headerBtn.className = "w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition";
    headerBtn.innerHTML = `
      <div class="min-w-0 flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-lg shrink-0">
          ${div.icon}
        </div>
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-2 flex-wrap">
            <h4 class="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">${div.title}</h4>
            <span class="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/50 text-[10px] font-extrabold shrink-0">
              ${readyInDiv}/${divModules.length} ready
            </span>
          </div>
          <p class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">${div.subtitle}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="hidden sm:inline px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400">
          ${divModules.length} modules
        </span>
        <span class="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 text-xs font-black transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}">
          ▾
        </span>
      </div>
    `;

    const cardsGrid = document.createElement("div");
    cardsGrid.className = isExpanded
      ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 px-3.5 pb-3.5 pt-2 border-t border-slate-100 dark:border-slate-800/80"
      : "hidden";

    divModules.forEach((mod) => {
      const isReady = mod.active === true;
      const itemCount = mod.count || (isGenericModule(mod) ? getGenericModuleData(mod).length : 0);
      const pct = isReady ? Math.min(100, Number(userProgress.mastered?.[mod.id] || 0)) : 0;
      const weakCount = isReady ? getWeakSpots(mod.id).length : 0;

      const card = document.createElement("button");
      card.type = "button";
      card.onclick = () => {
        if (!isReady) {
          showToast(`🔒 "${mod.title}" is locked — copy js/modules/_template_module.js to build it next!`);
          return;
        }
        if (mod.directDirectory === "states") openStatesListView();
        else if (mod.directDirectory === "emblems") openEmblemsListView();
        else if (mod.directDirectory === "capitals") openCapitalsListView();
        else if (mod.directDirectory === "tribes") openTribesListView();
        else if (mod.directDirectory === "districts") openDistrictsListView();
        else if (mod.hasDirectory && isGenericModule(mod)) openGenericListView(mod.id);
        else openModuleModal(mod.id);
      };

      card.className = isReady
        ? "group text-left bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-teal-500/60 transition flex flex-col justify-between gap-3"
        : "group text-left bg-white/70 dark:bg-slate-900/55 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700/80 p-3.5 opacity-75 hover:opacity-95 transition flex flex-col justify-between gap-3";

      card.innerHTML = `
        <div class="flex items-start justify-between gap-2 w-full">
          <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${mod.color} ${isReady ? "" : "grayscale opacity-65"} flex items-center justify-center text-xl text-white shadow-sm shrink-0 group-hover:scale-105 transition">
            ${isReady ? mod.icon : "🔒"}
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
            isReady
              ? "bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60"
              : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
          }">
            ${itemCount} items
          </span>
        </div>
        <div class="min-w-0 w-full">
          <h5 class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-2">${mod.title}</h5>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${mod.subtitle}</p>
        </div>
        <div class="w-full space-y-1">
          <div class="flex items-center justify-between text-[10px] font-bold">
            <span class="${isReady ? "text-teal-600 dark:text-teal-400" : "text-slate-400 dark:text-slate-500"}">
              ${isReady ? `${pct}% • Ready` : "🔒 Coming Soon"}
            </span>
            ${weakCount > 0 ? `<span class="text-rose-500">${weakCount} weak</span>` : ""}
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full ${isReady ? "bg-gradient-to-r from-teal-500 to-emerald-500" : "bg-slate-300 dark:bg-slate-700"}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
      cardsGrid.appendChild(card);
    });

    sectionEl.appendChild(headerBtn);
    sectionEl.appendChild(cardsGrid);
    container.appendChild(sectionEl);
  });

  if (renderedCount === 0) {
    container.innerHTML = `<div class="p-8 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">No modules match your search filter.</div>`;
  }
}

// --- View Switching, History Guard & Smart Back Navigation ---
let _navGuardActive = false;
let _suppressNextPop = false;

function getActiveViewId() {
  const views = ["homeView", "workspaceView", "statesListView", "emblemsListView", "capitalsListView", "tribesListView", "districtsListView", "genericListView", "summaryView"];
  for (const id of views) {
    const el = document.getElementById(id);
    if (el && !el.classList.contains("hidden")) return id;
  }
  return "homeView";
}

function isQuizActiveInWorkspace() {
  const ws = document.getElementById("workspaceView");
  return !!(ws && !ws.classList.contains("hidden") && typeof currentSession !== "undefined" && currentSession.mode === "quiz");
}

function hasOpenOverlay() {
  const ids = ["quizExitModal", "emblemLightboxModal", "launchModal", "masterQuizModal", "apkModal", "studyBottomSheet"];
  return ids.some((id) => {
    const el = document.getElementById(id);
    return !!(el && !el.classList.contains("hidden"));
  });
}

function armBackGuard() {
  if (_navGuardActive || typeof window === "undefined" || !window.history || !window.history.pushState) return;
  try {
    window.history.pushState({ bharatgeo: true, guard: true }, "");
    _navGuardActive = true;
  } catch (e) {}
}

function syncBackGuardAfterNav() {
  const onHome = getActiveViewId() === "homeView";
  if (!onHome || hasOpenOverlay()) {
    armBackGuard();
  } else if (_navGuardActive && typeof window !== "undefined" && window.history && window.history.back) {
    _navGuardActive = false;
    _suppressNextPop = true;
    try { window.history.back(); } catch (e) { _suppressNextPop = false; }
  }
}

function openQuizExitModal() {
  const modal = document.getElementById("quizExitModal");
  if (!modal) { performBackNavigation(false); return; }
  const subtitle = document.getElementById("quizExitSubtitle");
  if (subtitle && typeof currentSession !== "undefined" && Array.isArray(currentSession.questions)) {
    const total = currentSession.questions.length || 0;
    const cur = Math.min(total || 1, (currentSession.currentIndex || 0) + 1);
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(currentSession.moduleId) : null;
    const modLabel = currentSession.moduleId === "master_quiz" ? "Master Quiz" : (mod ? mod.title : "this quiz");
    subtitle.textContent = currentSession.moduleId === "master_quiz" && currentSession.masterMode === "sudden_death"
      ? `You're on Question ${cur} (Streak ${currentSession.streak || 0}) in Master Quiz. Leaving now will discard this run.`
      : (total > 0
        ? `You're on Question ${cur} of ${total} in ${modLabel}. Leaving now will discard your current quiz progress.`
        : `Leaving ${modLabel} now will discard your current quiz progress.`);
  }
  modal.classList.remove("hidden");
  armBackGuard();
}

function cancelQuizExit() {
  const modal = document.getElementById("quizExitModal");
  if (modal) modal.classList.add("hidden");
  if (isQuizActiveInWorkspace() || getActiveViewId() !== "homeView") armBackGuard();
}

function confirmQuizExit() {
  const modal = document.getElementById("quizExitModal");
  if (modal) modal.classList.add("hidden");
  if (typeof stopMasterTimer === "function") stopMasterTimer();
  performBackNavigation(false);
  syncBackGuardAfterNav();
}

function performBackNavigation(fromPopState = false) {
  const inWorkspace = !document.getElementById("workspaceView").classList.contains("hidden");
  const inSummary = !document.getElementById("summaryView").classList.contains("hidden");

  if (inWorkspace || inSummary) {
    if (currentSession.moduleId === "states") { openStatesListView(); return; }
    if (currentSession.moduleId === "emblems") { openEmblemsListView(); return; }
    if (currentSession.moduleId === "capitals_quiz") { openCapitalsListView(); return; }
    if (currentSession.moduleId === "tribes_pvtg") { openTribesListView(); return; }
    if (currentSession.moduleId === "districts") { openDistrictsListView(); return; }
    const mod = getModuleConfig(currentSession.moduleId);
    if (mod && mod.hasDirectory && isGenericModule(mod)) {
      openGenericListView(mod.id);
      return;
    }
  }
  goHome(fromPopState);
}

function handleHardwareBack() {
  const isOpen = (id) => {
    const el = document.getElementById(id);
    return !!(el && !el.classList.contains("hidden"));
  };
  if (isOpen("quizExitModal")) { cancelQuizExit(); return; }
  if (isOpen("emblemLightboxModal")) { closeEmblemLightbox(); armBackGuard(); return; }
  if (isOpen("masterQuizModal")) { if (typeof closeMasterQuizModal === "function") closeMasterQuizModal(); if (getActiveViewId() !== "homeView") armBackGuard(); return; }
  if (isOpen("launchModal")) { closeLaunchModal(); if (getActiveViewId() !== "homeView") armBackGuard(); return; }
  if (isOpen("apkModal")) { closeApkModal(); if (getActiveViewId() !== "homeView") armBackGuard(); return; }
  if (isOpen("studyBottomSheet")) { closeBottomSheet(); armBackGuard(); return; }
  if (isMapFullscreen()) { setMapFullscreen(false); armBackGuard(); return; }
  if (isQuizActiveInWorkspace()) { openQuizExitModal(); return; }
  if (getActiveViewId() !== "homeView") {
    performBackNavigation(true);
    if (getActiveViewId() !== "homeView") armBackGuard();
  }
}

function setupBackButtonHistory() {
  if (typeof window === "undefined" || !window.history || !window.history.replaceState) return;
  try {
    if (!window.history.state || !window.history.state.bharatgeo) {
      window.history.replaceState({ bharatgeo: true, base: true }, "");
    }
  } catch (e) {}
  window.addEventListener("popstate", () => {
    if (_suppressNextPop) {
      _suppressNextPop = false;
      return;
    }
    _navGuardActive = false;
    handleHardwareBack();
  });
}

function switchView(viewId, fromPopState = false) {
  ["homeView", "workspaceView", "statesListView", "emblemsListView", "capitalsListView", "tribesListView", "districtsListView", "genericListView", "summaryView"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
  document.getElementById("backHomeBtn").classList.toggle("hidden", viewId === "homeView");
  if (viewId !== "workspaceView") {
    setMapFullscreen(false);
    closeBottomSheet();
    if (typeof stopMasterTimer === "function") stopMasterTimer();
  }
  if (viewId === "homeView") {
    (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "Personal UPSC CSE India Atlas & Quiz"; })();
    if (!fromPopState && _navGuardActive && !hasOpenOverlay() && typeof window !== "undefined" && window.history && window.history.back) {
      _navGuardActive = false;
      _suppressNextPop = true;
      try { window.history.back(); } catch (e) { _suppressNextPop = false; }
    }
  } else {
    armBackGuard();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goHome(fromPopState = false) {
  switchView("homeView", fromPopState);
  renderModulesGrid();
}

function handleBackNavigation() {
  if (isQuizActiveInWorkspace()) {
    openQuizExitModal();
    return;
  }
  performBackNavigation(false);
}

function openActiveModuleDirectory() {
  if (currentSession.moduleId === "states") openStatesListView();
  else if (currentSession.moduleId === "emblems") openEmblemsListView();
  else if (currentSession.moduleId === "capitals_quiz") openCapitalsListView();
  else if (currentSession.moduleId === "tribes_pvtg") openTribesListView();
  else if (currentSession.moduleId === "districts") openDistrictsListView();
  else {
    const mod = getModuleConfig(currentSession.moduleId);
    if (mod && mod.hasDirectory && isGenericModule(mod)) {
      openGenericListView(mod.id);
    }
  }
}

// --- Luxury Module Launch Modal ---
const LAUNCH_MODES_MAP = {
  states: [
    { id: "locate", icon: "📍", title: "Tap Map", desc: "Find State / UT" },
    { id: "identify", icon: "🔍", title: "Identify", desc: "Name region" },
    { id: "capital", icon: "🏛️", title: "Capitals", desc: "Match capital" },
    { id: "borders", icon: "🚧", title: "Border Intel", desc: "Neighbors & Intl" },
    { id: "order", icon: "🧭", title: "N-S / W-E", desc: "Arrange 4 states" },
    { id: "prelims", icon: "🎯", title: "UPSC Prelims", desc: "20 curated MCQs" }
  ],
  capitals_quiz: [
    { id: "state_to_cap", icon: "🏛️", title: "State ➔ Capital", desc: "Classic MCQ" },
    { id: "cap_to_map", icon: "📍", title: "Capital ➔ Map", desc: "Tap State on map" },
    { id: "courts_dual", icon: "⚖️", title: "Courts & Dual", desc: "High Courts / Dual" },
    { id: "cap_order", icon: "🧭", title: "N-S / W-E Order", desc: "Lat/Lon ranking" },
    { id: "cap_prelims", icon: "🎯", title: "UPSC Prelims", desc: "16 curated MCQs" }
  ],
  emblems: [
    { id: "emblem_to_map", icon: "🦁 ➔ 🗺️", title: "Emblem to Map", desc: "See seal, tap State" },
    { id: "state_to_emblem", icon: "🗺️ ➔ 🦁", title: "State to Emblem", desc: "See State, pick seal" },
    { id: "emblem_prelims", icon: "🎯", title: "UPSC Prelims", desc: "16 curated MCQs" }
  ],
  tribes_pvtg: [
    { id: "tribe_to_map", icon: "📍", title: "Tribe ➔ Map", desc: "Tap primary State" },
    { id: "tribe_to_state", icon: "🏷️", title: "Tribe ➔ State", desc: "Pin + State MCQ" },
    { id: "pvtg_check", icon: "🔴", title: "PVTG Check", desc: "Official PVTG?" },
    { id: "tribe_prelims", icon: "🎯", title: "UPSC Prelims", desc: "18 curated MCQs" }
  ],
  districts: [
    { id: "locate", icon: "📍", title: "District ➔ Map", desc: "Tap district on map" },
    { id: "identify", icon: "🔍", title: "Identify", desc: "Name highlighted" },
    { id: "dist_to_state", icon: "🏷️", title: "District ➔ State", desc: "4 State/UT options" },
    { id: "dist_order", icon: "🧭", title: "N-S / W-E Order", desc: "Arrange 4 by lat/lon" },
    { id: "dist_prelims", icon: "🎯", title: "UPSC Prelims", desc: "16 curated MCQs" }
  ]
};

const LAUNCH_SCOPES_MAP = {
  states: [
    { id: "all", label: "All India (36)" },
    { id: "State", label: "States (28)" },
    { id: "UT", label: "UTs (8)" },
    { id: "North-Eastern", label: "North-East (8)" },
    { id: "coastal", label: "Coastal (9)" },
    { id: "tropic_ist", label: "Tropic & IST" }
  ],
  capitals_quiz: [
    { id: "all", label: "All (36)" },
    { id: "State", label: "States (28)" },
    { id: "UT", label: "UTs (8)" },
    { id: "diff_hc", label: "Diff. High Court" },
    { id: "recent", label: "2019–2026 Changes" }
  ],
  tribes_pvtg: [
    { id: "all", label: "All Entries (69)" },
    { id: "pvtg", label: "PVTGs (63 • 75 Notified)" },
    { id: "news", label: "Tribes in News" },
    { id: "North-Eastern", label: "North-East" },
    { id: "Peninsular", label: "Peninsular & Islands" },
    { id: "Central", label: "Central & East" }
  ],
  districts: [
    { id: "custom", label: "🎯 Select States" },
    { id: "north", label: "🧭 North India (9)" },
    { id: "south", label: "🌴 South India (8)" },
    { id: "north_east", label: "🏔️ North-East India (8)" },
    { id: "west", label: "🏜️ West India (5)" },
    { id: "east", label: "🌅 East India (4)" },
    { id: "central", label: "🌳 Central India (2)" },
    { id: "all", label: "🇮🇳 All India (36)" }
  ]
};

function getDistrictStatesForScope(scopeId) {
  if (!scopeId || scopeId === "all") return [...STATES_META];
  if (scopeId === "custom") {
    const ids = selectedDistrictStateIds || new Set([activeDistrictState.id]);
    return STATES_META.filter((st) => ids.has(st.id));
  }
  const reg = typeof getDistrictRegionById === "function" ? getDistrictRegionById(scopeId) : null;
  if (reg) {
    return STATES_META.filter((st) => reg.stateIds.includes(st.id));
  }
  return STATES_META.filter((st) => st.id === activeDistrictState.id);
}

function getDistrictQuizScopeLabel() {
  const scopeId = currentSession.scope || "custom";
  if (scopeId === "all") return "All India (36 States/UTs)";
  const reg = typeof getDistrictRegionById === "function" ? getDistrictRegionById(scopeId) : null;
  if (reg) return `${reg.label} (${reg.stateIds.length})`;
  const picked = getDistrictStatesForScope("custom");
  if (picked.length === 1) return picked[0].name;
  if (picked.length <= 3) return picked.map((s) => s.id).join(", ");
  return `${picked.length} Selected States`;
}

function updateDistrictSelectedSummary() {
  const sumEl = document.getElementById("districtSelectedSummary");
  if (!sumEl) return;
  const ids = Array.from(selectedDistrictStateIds || []);
  const distTotal = ids.reduce((acc, id) => acc + (typeof DISTRICT_MAPPED_COUNTS !== "undefined" ? (DISTRICT_MAPPED_COUNTS[id] || 0) : 0), 0);
  const stWord = ids.length === 1 ? "state" : "states";
  sumEl.textContent = `${ids.length} ${stWord} • ${distTotal} dist.`;
}

function openModuleModal(moduleId, opts = {}) {
  const mod = MODULES_CONFIG.find((m) => m.id === moduleId);
  if (!mod) return;
  if (!mod.active) {
    showToast(`🔒 "${mod.title}" is locked.`);
    return;
  }

  currentSession.moduleId = moduleId;
  const initialScope = (moduleId === "districts")
    ? (opts.districtScope || (selectedDistrictStateIds.size > 0 ? (detectMatchingDistrictRegion(selectedDistrictStateIds) || "custom") : "custom"))
    : "all";
  currentSession.scope = initialScope;

  const pct = Math.min(100, Number(userProgress.mastered?.[mod.id] || 0));
  const weakCount = getWeakSpots(mod.id).length;

  document.getElementById("launchModalMastery").textContent = `${pct}% MASTERY`;
  const weakBadge = document.getElementById("launchModalWeakBadge");
  weakBadge.textContent = `${weakCount} WEAK SPOTS`;
  weakBadge.classList.toggle("hidden", weakCount === 0);

  document.getElementById("launchModalTitle").textContent = mod.title;
  document.getElementById("launchModalDesc").textContent = mod.subtitle;

  const scopeTitleEl = document.getElementById("launchScopeTitle");
  if (scopeTitleEl) {
    scopeTitleEl.textContent = moduleId === "districts" ? "Region / State Quiz Selection" : "UPSC Scope Filter";
  }

  // Scope filters
  let scopes = LAUNCH_SCOPES_MAP[moduleId] || null;
  if (!scopes && isGenericModule(mod) && Array.isArray(mod.studyFilters) && mod.studyFilters.length > 0) {
    const totalItems = getGenericModuleData(mod).length;
    scopes = [
      { id: "all", label: `All (${totalItems})` },
      ...mod.studyFilters.map((f) => ({ id: `filter:${f.key}`, label: f.label }))
    ];
  }
  const scopeWrap = document.getElementById("launchScopeWrap");
  const scopePills = document.getElementById("launchScopePills");
  if (scopes) {
    scopeWrap.classList.remove("hidden");
    scopePills.innerHTML = "";
    scopes.forEach((sc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-scope", sc.id);
      btn.onclick = () => selectLaunchScope(sc.id);
      btn.textContent = sc.label;
      scopePills.appendChild(btn);
    });
    selectLaunchScope(initialScope);
  } else {
    scopeWrap.classList.add("hidden");
  }

  // Districts multi-state picker
  const distSel = document.getElementById("districtStateSelector");
  if (moduleId === "districts") {
    distSel.classList.remove("hidden");
    if (!selectedDistrictStateIds || selectedDistrictStateIds.size === 0) {
      selectedDistrictStateIds = new Set([activeDistrictState ? activeDistrictState.id : "TS"]);
    }
    document.getElementById("districtStateSearch").value = "";
    renderDistrictStatesGrid("");
  } else {
    distSel.classList.add("hidden");
  }

  // Generic Quiz Focus Toggle (By Points/Lines vs By State/UT)
  const targetWrap = document.getElementById("launchTargetToggleWrap");
  const showGenericToggle = !LAUNCH_MODES_MAP[moduleId] && isGenericModule(mod);
  if (targetWrap) targetWrap.classList.toggle("hidden", !showGenericToggle);

  // Quiz modes
  if (showGenericToggle) {
    const activeTarget = getGenericQuizTarget(moduleId);
    updateGenericTargetToggleButtons(activeTarget);
    renderGenericLaunchModes(mod, activeTarget, opts.subMode);
  } else {
    const modes = LAUNCH_MODES_MAP[moduleId] || null;
    const modeWrap = document.getElementById("launchModeWrap");
    const modeGrid = document.getElementById("launchModeGrid");
    if (modes) {
      modeWrap.classList.remove("hidden");
      modeGrid.className = (modes.length === 2 || modes.length === 4) ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 sm:grid-cols-3 gap-2";
      modeGrid.innerHTML = "";
      modes.forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-sub", m.id);
        btn.onclick = () => selectSubMode(m.id);
        btn.innerHTML = `
          <div class="text-base mb-0.5">${m.icon}</div>
          <div class="text-xs font-extrabold">${m.title}</div>
          <div class="text-[10px] text-slate-500 dark:text-slate-400">${m.desc}</div>
        `;
        modeGrid.appendChild(btn);
      });
      selectSubMode(opts.subMode || modes[0].id);
    } else {
      modeWrap.classList.add("hidden");
      currentSession.subMode = "locate";
    }
  }

  // Weak Spots run button
  const weakBtn = document.getElementById("weakSpotsRunBtn");
  if (weakBtn) {
    weakBtn.classList.toggle("hidden", weakCount === 0);
    weakBtn.textContent = `🔁 Weak (${weakCount})`;
  }
  selectRunLength(10);

  document.getElementById("launchStudyBtn").textContent =
    moduleId === "emblems" ? "🗺️ Emblems Map"
    : moduleId === "districts" ? "🗺️ Study Selected"
    : "📖 Study Map";

  document.getElementById("launchModal").classList.remove("hidden");
  armBackGuard();
}

function getGenericQuizTarget(modId) {
  if (typeof genericQuizTargetByModule === "object" && genericQuizTargetByModule && genericQuizTargetByModule[modId]) {
    return genericQuizTargetByModule[modId];
  }
  return (modId === "maritime_channels" || modId === "glaciers" || modId === "physiographic" || modId === "plateaus" || modId === "cities" || modId === "dams" || modId === "sea_ports" || modId === "river_confluences" || modId === "ramsar") ? "points" : "state";
}

function updateGenericTargetToggleButtons(target) {
  const ptsBtn = document.getElementById("targetPointsBtn");
  const stBtn = document.getElementById("targetStateBtn");
  if (ptsBtn) {
    ptsBtn.className = target === "points"
      ? "py-2 px-2.5 rounded-xl border-2 border-cyan-600 bg-cyan-50/80 dark:bg-cyan-950/50 text-xs font-extrabold text-cyan-800 dark:text-cyan-200 transition"
      : "py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-700 dark:text-slate-300 hover:border-cyan-400 transition";
  }
  if (stBtn) {
    stBtn.className = target === "state"
      ? "py-2 px-2.5 rounded-xl border-2 border-teal-600 bg-teal-50/80 dark:bg-teal-950/50 text-xs font-extrabold text-teal-800 dark:text-teal-200 transition"
      : "py-2 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-700 dark:text-slate-300 hover:border-teal-400 transition";
  }
}

function selectGenericQuizTarget(target) {
  const mod = getModuleConfig(currentSession.moduleId);
  if (!mod || !isGenericModule(mod)) return;
  if (typeof genericQuizTargetByModule !== "object" || !genericQuizTargetByModule) {
    genericQuizTargetByModule = {};
  }
  genericQuizTargetByModule[mod.id] = target;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  updateGenericTargetToggleButtons(target);
  renderGenericLaunchModes(mod, target);
}

function renderGenericLaunchModes(mod, target, preferredSub = null) {
  const prelimsQs = getGenericModulePrelims(mod);
  const modes = target === "points"
    ? [
        { id: "point_to_map", icon: "📍", title: "Locate Point", desc: "Tap pin / line on map" },
        { id: "point_identify", icon: "🔍", title: "Identify Point", desc: "Name highlighted pin" },
        { id: "point_order", icon: "🧭", title: "N-S / W-E Order", desc: "Arrange 4 pins by lat/lon" }
      ]
    : [
        { id: "item_to_map", icon: "📍", title: "Item ➔ Map", desc: "Tap primary State/UT" },
        { id: "item_to_state", icon: "🏷️", title: "Item ➔ State MCQ", desc: "4 State/UT options" },
        { id: "item_order", icon: "🧭", title: "N-S / W-E Order", desc: "Arrange 4 by lat/lon" }
      ];
  if (prelimsQs.length > 0) {
    modes.push({ id: "item_prelims", icon: "🎯", title: "UPSC Prelims", desc: `${prelimsQs.length} curated MCQs` });
  }
  const modeWrap = document.getElementById("launchModeWrap");
  const modeGrid = document.getElementById("launchModeGrid");
  if (!modeWrap || !modeGrid) return;
  modeWrap.classList.remove("hidden");
  modeGrid.className = (modes.length === 2 || modes.length === 4) ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 sm:grid-cols-3 gap-2";
  modeGrid.innerHTML = "";
  modes.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-sub", m.id);
    btn.onclick = () => selectSubMode(m.id);
    btn.innerHTML = `
      <div class="text-base mb-0.5">${m.icon}</div>
      <div class="text-xs font-extrabold">${m.title}</div>
      <div class="text-[10px] text-slate-500 dark:text-slate-400">${m.desc}</div>
    `;
    modeGrid.appendChild(btn);
  });
  const fallbackSub = (preferredSub && modes.some((m) => m.id === preferredSub)) ? preferredSub : modes[0].id;
  selectSubMode(fallbackSub);
}

function detectMatchingDistrictRegion(idSet) {
  if (!idSet || idSet.size === 0) return null;
  if (idSet.size === STATES_META.length) return "all";
  if (typeof DISTRICT_REGIONS !== "undefined") {
    for (const r of DISTRICT_REGIONS) {
      if (r.stateIds.length === idSet.size && r.stateIds.every((id) => idSet.has(id))) {
        return r.id;
      }
    }
  }
  return null;
}

function closeLaunchModal() {
  document.getElementById("launchModal").classList.add("hidden");
}

function selectLaunchScope(scopeId) {
  currentSession.scope = scopeId;
  if (currentSession.moduleId === "districts") {
    if (scopeId === "all") {
      selectedDistrictStateIds = new Set(STATES_META.map((s) => s.id));
    } else if (scopeId !== "custom") {
      const reg = typeof getDistrictRegionById === "function" ? getDistrictRegionById(scopeId) : null;
      if (reg) {
        selectedDistrictStateIds = new Set(reg.stateIds);
      }
    }
    if (selectedDistrictStateIds.size > 0) {
      const firstId = Array.from(selectedDistrictStateIds)[0];
      const firstSt = STATES_META.find((s) => s.id === firstId);
      if (firstSt) activeDistrictState = firstSt;
    }
    if (typeof saveAppPrefs === "function") saveAppPrefs();
    renderDistrictStatesGrid(document.getElementById("districtStateSearch")?.value || "");
  }
  document.querySelectorAll("#launchScopePills button").forEach((btn) => {
    const active = btn.getAttribute("data-scope") === scopeId;
    btn.className = active
      ? (currentSession.moduleId === "districts"
          ? "px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold transition shadow-xs"
          : "px-2.5 py-1 rounded-full bg-teal-600 text-white text-[11px] font-extrabold transition")
      : "px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition";
  });
}

function selectSubMode(sub) {
  currentSession.subMode = sub;
  document.querySelectorAll("#launchModeGrid button").forEach((btn) => {
    const active = btn.getAttribute("data-sub") === sub;
    btn.className = active
      ? "p-2.5 rounded-2xl border-2 border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 text-left transition"
      : "p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-left hover:border-teal-400 transition";
  });
}

function selectRunLength(len) {
  currentSession.runLength = len;
  document.querySelectorAll(".runlen-btn").forEach((btn) => {
    const active = Number(btn.getAttribute("data-len")) === len;
    btn.className = active
      ? "runlen-btn py-2 px-2 rounded-xl border-2 border-teal-600 bg-teal-50/60 dark:bg-teal-950/40 text-xs font-extrabold"
      : "runlen-btn py-2 px-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-extrabold";
  });
}

function selectAllDistrictStatesInQuiz() {
  selectedDistrictStateIds = new Set(STATES_META.map((s) => s.id));
  selectLaunchScope("all");
}

function clearDistrictStatesInQuiz() {
  selectedDistrictStateIds = new Set();
  currentSession.scope = "custom";
  document.querySelectorAll("#launchScopePills button").forEach((btn) => {
    const active = btn.getAttribute("data-scope") === "custom";
    btn.className = active
      ? "px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold transition shadow-xs"
      : "px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold transition";
  });
  renderDistrictStatesGrid(document.getElementById("districtStateSearch")?.value || "");
}

function renderDistrictStatesGrid(filterText = "") {
  const container = document.getElementById("districtStatesGrid");
  if (!container) return;
  container.innerHTML = "";
  const q = filterText.trim().toLowerCase();

  STATES_META
    .filter((st) => !q || st.name.toLowerCase().includes(q) || st.region.toLowerCase().includes(q) || st.id.toLowerCase() === q)
    .forEach((st) => {
      const isSelected = selectedDistrictStateIds.has(st.id);
      const distCount = typeof DISTRICT_MAPPED_COUNTS !== "undefined" ? (DISTRICT_MAPPED_COUNTS[st.id] || 0) : 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isSelected
        ? "p-2 rounded-xl border-2 border-indigo-600 bg-indigo-50/90 dark:bg-indigo-950/60 text-left flex items-center justify-between gap-1.5 transition"
        : "p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 text-left flex items-center justify-between gap-1.5 transition";
      btn.innerHTML = `
        <div class="min-w-0">
          <div class="text-xs font-extrabold truncate text-slate-900 dark:text-white">${escapeHtml(st.name)}</div>
          <div class="text-[10px] text-slate-500 dark:text-slate-400">${escapeHtml(st.region)} • ${distCount} dist.</div>
        </div>
        <span class="w-4 h-4 rounded-md border flex items-center justify-center text-[10px] font-black shrink-0 ${
          isSelected
            ? "bg-indigo-600 border-indigo-600 text-white"
            : "border-slate-300 dark:border-slate-600 text-transparent"
        }">✓</span>
      `;
      btn.onclick = () => {
        if (selectedDistrictStateIds.has(st.id)) {
          selectedDistrictStateIds.delete(st.id);
        } else {
          selectedDistrictStateIds.add(st.id);
          activeDistrictState = st;
        }
        const matched = detectMatchingDistrictRegion(selectedDistrictStateIds);
        currentSession.scope = matched || "custom";
        document.querySelectorAll("#launchScopePills button").forEach((pb) => {
          const active = pb.getAttribute("data-scope") === currentSession.scope;
          pb.className = active
            ? "px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold transition shadow-xs"
            : "px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold transition";
        });
        if (typeof saveAppPrefs === "function") saveAppPrefs();
        renderDistrictStatesGrid(document.getElementById("districtStateSearch")?.value || "");
      };
      container.appendChild(btn);
    });

  updateDistrictSelectedSummary();
}

function filterDistrictStates(val) {
  renderDistrictStatesGrid(val);
}

// =========================================================================
// DIRECTORY 0: STATES & UNION TERRITORIES (MERGED STATE DETAILS)
// =========================================================================
function openStatesListView() {
  closeLaunchModal();
  currentSession.moduleId = "states";
  currentSession.mode = "list";
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "States & Union Territories Directory"; })();
  switchView("statesListView");
  setStatesListFilter(statesListFilter || "all");
}

function setStatesListFilter(filterType) {
  statesListFilter = filterType || "all";
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  document.querySelectorAll(".stlist-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-stlistfilter") === statesListFilter;
    btn.className = active
      ? "stlist-filter-btn px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold shrink-0 transition"
      : "stlist-filter-btn px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0 hover:bg-slate-200 dark:hover:bg-slate-700 transition";
  });
  renderStatesList();
}

function toggleStateCardExpand(stId) {
  if (expandedStateIds.has(stId)) expandedStateIds.delete(stId);
  else expandedStateIds.add(stId);
  renderStatesList();
}

function locateStateOnMap(stId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  currentSession.moduleId = "states";
  startModuleStudy().then(() => {
    const st = STATES_META.find((s) => s.id === stId);
    if (st) {
      resetAllMapHighlights();
      highlightFeatureOnMap("states", st, "#0D9488", false);
      focusRegion(st.cx, st.cy, st.isSmall ? 3.2 : 1.9);
      openBottomSheet("states", st);
    }
  });
}

function renderStatesList() {
  const container = document.getElementById("statesListContainer");
  if (!container) return;
  const query = (document.getElementById("statesListSearch")?.value || "").trim().toLowerCase();

  container.innerHTML = "";

  // Obsidian-Teal Spotlight Card (India 2026 Overview)
  if (!query) {
    const spot = document.createElement("div");
    spot.className = "bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-950 text-white rounded-3xl p-3.5 shadow-sm border border-teal-700/40 space-y-2.5";
    spot.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-teal-300">🇮🇳 REPUBLIC OF INDIA • 32,87,263 KM² (RANK #7)</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">28 States &amp; 8 UTs • Merged Atlas &amp; Polity Details</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">ISFR 2023 • 25.17%</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setStatesListFilter('tropic')" class="rounded-2xl p-2.5 text-left border transition ${statesListFilter === "tropic" ? "bg-amber-600 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">☀️ Tropic of Cancer (8)</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">GJ → RJ → MP → CG → JH → WB → TR → MZ</div>
        </button>
        <button type="button" onclick="setStatesListFilter('ist')" class="rounded-2xl p-2.5 text-left border transition ${statesListFilter === "ist" ? "bg-cyan-600 border-cyan-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🧭 IST 82°30'E (5)</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">UP → MP → CG → OD → AP (× in CG)</div>
        </button>
        <button type="button" onclick="setStatesListFilter('bicameral')" class="rounded-2xl p-2.5 text-left border transition ${statesListFilter === "bicameral" ? "bg-indigo-600 border-indigo-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🏛️ Bicameral States (6)</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">UP, BR, MH, KA, AP, TS • 543 LS</div>
        </button>
      </div>
      <p class="text-[10px] text-teal-100/90 leading-snug">Tropic shortest: <strong>RJ</strong> (~26 km) • longest: <strong>MP</strong> (14 dist.) • closest capital: <strong>Ranchi</strong> • <strong>Mahi River</strong> cuts Tropic twice • IST × Tropic: <strong>Koriya/Surajpur (CG)</strong> • ~2 hr lag (Guhar Moti ↔ Kibithu).</p>
    `;
    container.appendChild(spot);
  }

  const filtered = STATES_META.filter((st) => {
    if (statesListFilter === "State" && st.type !== "State") return false;
    if (statesListFilter === "UT" && st.type !== "UT") return false;
    if (statesListFilter === "tropic" && !st.tropic) return false;
    if (statesListFilter === "ist" && !st.ist) return false;
    if (statesListFilter === "coastal" && !st.coastal) return false;
    if (statesListFilter === "intl" && (!st.intlBorders || !st.intlBorders.length)) return false;
    if (statesListFilter === "bicameral" && !st.bicameral) return false;
    if (statesListFilter === "schedule" && !(st.scheduleArea && st.scheduleArea.includes("Schedule"))) return false;
    if (statesListFilter === "art371" && !(st.specialProvision && st.specialProvision.includes("371"))) return false;
    if (query) {
      const hay = `${st.name} ${st.capital} ${st.region} ${st.officialLanguages || ""} ${st.specialProvision || ""} ${st.stateAnimal || ""} ${st.stateBird || ""} ${st.stateFlower || ""} ${st.stateTree || ""} ${(st.intlBorders || []).join(" ")} ${(st.neighbors || []).join(" ")} ${st.fact} ${st.upscNote}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => a.name.localeCompare(b.name));

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800";
    empty.textContent = "No matching States or Union Territories found.";
    container.appendChild(empty);
    return;
  }

  filtered.forEach((st) => {
    const isExpanded = expandedStateIds.has(st.id);
    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "w-full p-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
    headerBtn.onclick = () => toggleStateCardExpand(st.id);

    const embSrc = st.localImg || `assets/images/emblems/IN.svg`;
    headerBtn.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-11 h-11 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-1 flex items-center justify-center shrink-0 overflow-hidden">
          <img src="${embSrc}" alt="${escapeHtml(st.name)} seal" loading="lazy" class="w-full h-full object-contain" onerror="this.onerror=null;this.src='assets/images/emblems/IN.svg';" />
        </div>
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(st.name)}</h4>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${st.type === "UT" ? "bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300" : "bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300"}">${st.type === "UT" ? "UT" : "State"}</span>
            ${st.areaRank ? `<span class="px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">Area #${st.areaRank}</span>` : ""}
            ${st.tropic ? `<span class="px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">☀️ Tropic</span>` : ""}
            ${st.ist ? `<span class="px-1.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">🧭 IST</span>` : ""}
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(st.capital)} • ${st.region} • Pop: ${st.pop2011 || "—"} • ${st.areaKm2.toLocaleString()} km²</p>
        </div>
      </div>
      <span class="text-xs font-black text-slate-400 shrink-0">${isExpanded ? "▲" : "▼"}</span>
    `;
    card.appendChild(headerBtn);

    if (isExpanded) {
      const body = document.createElement("div");
      body.className = "px-4 pb-4 pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs";
      body.innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
          <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80"><div class="text-[9px] uppercase font-bold text-slate-400">Pop / Rank</div><div class="font-extrabold">${escapeHtml(st.pop2011 || "—")} (${st.popRank || "—"})</div></div>
          <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80"><div class="text-[9px] uppercase font-bold text-slate-400">Density / km²</div><div class="font-extrabold">${st.density || "—"}</div></div>
          <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80"><div class="text-[9px] uppercase font-bold text-slate-400">Sex Ratio</div><div class="font-extrabold">${st.sexRatio || "—"} / 1000</div></div>
          <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80"><div class="text-[9px] uppercase font-bold text-slate-400">Literacy (2011)</div><div class="font-extrabold">${st.literacy ? st.literacy + "%" : "—"}</div></div>
        </div>
        <div class="flex flex-wrap gap-1.5 text-[10px]">
          <span class="px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 font-bold">📅 Formed: ${escapeHtml(st.formed)}</span>
          <span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">🗳️ LS ${st.lokSabha} • RS ${st.rajyaSabha} • MLA ${escapeHtml(String(st.assemblySeats))}</span>
          <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">🏘️ ${st.districtCount || "—"} Districts</span>
          <span class="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold">🌾 ${st.ramsarCount || 0} Ramsar • 🐅 ${st.tigerReserveCount || 0} TR</span>
          ${st.coastlineKm > 0 ? `<span class="px-2 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 font-bold">🌊 Coast: ${st.coastlineKm} km</span>` : ""}
        </div>
        <p class="text-[11px] text-slate-600 dark:text-slate-300"><strong>Languages:</strong> ${escapeHtml(st.officialLanguages || "—")} • <strong>Special Status:</strong> ${escapeHtml(st.specialProvision || "None")}</p>
        <p class="text-[11px] text-slate-600 dark:text-slate-300"><strong>Symbols:</strong> 🐾 ${escapeHtml(st.stateAnimal || "—")} • 🐦 ${escapeHtml(st.stateBird || "—")} • 🌸 ${escapeHtml(st.stateFlower || "—")} • 🌳 ${escapeHtml(st.stateTree || "—")}</p>
        <p class="text-[11px] text-slate-600 dark:text-slate-300"><strong>Borders:</strong> ${st.neighbors && st.neighbors.length ? st.neighbors.join(", ") : "Island territory"}${st.intlBorders && st.intlBorders.length ? ` • <span class="text-rose-600 dark:text-rose-400 font-bold">Intl: ${st.intlBorders.join(", ")}</span>` : ""}</p>
        <p class="text-slate-700 dark:text-slate-200 bg-teal-50/70 dark:bg-teal-950/30 p-2.5 rounded-xl border border-teal-200/70 dark:border-teal-800/60"><strong>🎯 UPSC Pointer:</strong> ${escapeHtml(st.upscNote || st.fact)}</p>
        <div class="flex justify-end gap-2 pt-1">
          <button type="button" onclick="openModuleModal('states')" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-extrabold hover:opacity-90 transition">🚀 Quiz</button>
          <button type="button" onclick="locateStateOnMap('${st.id}')" class="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 transition">🗺️ Study on Map</button>
        </div>
      `;
      card.appendChild(body);
    }
    container.appendChild(card);
  });
}

// =========================================================================
// DIRECTORY 1: ALL EMBLEMS LIST
// =========================================================================
function openEmblemsListView() {
  closeLaunchModal();
  currentSession.moduleId = "emblems";
  currentSession.mode = "list";
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "All Emblems List (Sorted)"; })();
  switchView("emblemsListView");
  renderEmblemsList();
}

function setEmblemsListFilter(filterType) {
  emblemsListFilter = filterType;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  document.querySelectorAll(".emb-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-embfilter") === filterType;
    btn.className = active
      ? "emb-filter-btn px-3 py-1.5 rounded-xl bg-orange-600 text-white text-xs font-extrabold shrink-0"
      : "emb-filter-btn px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0";
  });
  renderEmblemsList();
}

function toggleEmblemCardExpand(embId) {
  if (expandedEmblemIds.has(embId)) expandedEmblemIds.delete(embId);
  else expandedEmblemIds.add(embId);
  renderEmblemsList();
}

function locateEmblemOnMap(stateId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  currentSession.moduleId = "emblems";
  startModuleStudy().then(() => {
    const st = STATES_META.find((s) => s.id === stateId);
    const emb = getEmblemByStateId(stateId);
    if (st && emb) {
      resetAllMapHighlights();
      highlightFeatureOnMap("states", st, "#F59E0B", false);
      focusRegion(st.cx, st.cy, st.isSmall ? 3.2 : 1.9);
      openBottomSheet("emblems", emb);
    }
  });
}

function renderEmblemsList() {
  const container = document.getElementById("emblemsListContainer");
  if (!container) return;
  const query = (document.getElementById("emblemsListSearch")?.value || "").trim().toLowerCase();

  const filtered = EMBLEMS_DATA.filter((emb) => {
    if (emblemsListFilter === "State" && emb.type !== "State") return false;
    if (emblemsListFilter === "UT" && emb.type !== "UT") return false;
    if (emblemsListFilter === "distinct" && !emb.distinctSeal) return false;
    if (query) {
      const hay = `${emb.name} ${emb.year} ${emb.keySymbols} ${emb.designer} ${emb.motto} ${emb.fullDetails}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const statesSorted = filtered.filter((e) => e.type === "State").sort((a, b) => a.name.localeCompare(b.name));
  const utsSorted = filtered.filter((e) => e.type === "UT").sort((a, b) => a.name.localeCompare(b.name));
  container.innerHTML = "";

  if (!statesSorted.length && !utsSorted.length) {
    container.innerHTML = `<div class="p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">No matching emblems found.</div>`;
    return;
  }

  const renderGroup = (title, badgeText, items) => {
    if (!items.length) return;
    const groupEl = document.createElement("div");
    groupEl.className = "space-y-2.5";
    groupEl.innerHTML = `
      <div class="flex items-center justify-between px-1">
        <h3 class="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">${title}</h3>
        <span class="px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-[10px] font-extrabold text-slate-600 dark:text-slate-300">${badgeText}</span>
      </div>
    `;
    const listEl = document.createElement("div");
    listEl.className = "space-y-2";

    items.forEach((emb) => {
      const isExpanded = expandedEmblemIds.has(emb.id);
      const card = document.createElement("div");
      card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden transition";

      const headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.className = "w-full p-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
      headerBtn.onclick = () => toggleEmblemCardExpand(emb.id);

      const leftWrap = document.createElement("div");
      leftWrap.className = "flex items-center gap-3 min-w-0";

      const imgWrap = document.createElement("div");
      imgWrap.className = "w-14 h-14 rounded-xl bg-white border border-slate-200 dark:border-slate-700 p-1 flex items-center justify-center shrink-0";
      const img = document.createElement("img");
      img.className = "w-full h-full object-contain";
      applyEmblemImage(img, emb);
      imgWrap.appendChild(img);

      const textWrap = document.createElement("div");
      textWrap.className = "min-w-0";
      textWrap.innerHTML = `
        <div class="flex items-center gap-1.5 flex-wrap">
          <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${emb.name}</h4>
          <span class="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">📅 ${emb.year}</span>
        </div>
        <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${emb.keySymbols}</p>
      `;

      leftWrap.appendChild(imgWrap);
      leftWrap.appendChild(textWrap);

      const chevron = document.createElement("span");
      chevron.className = "text-xs font-black text-slate-400 shrink-0 px-1";
      chevron.textContent = isExpanded ? "▲" : "▼";

      headerBtn.appendChild(leftWrap);
      headerBtn.appendChild(chevron);
      card.appendChild(headerBtn);

      if (isExpanded) {
        const body = document.createElement("div");
        body.className = "px-4 pb-4 pt-1 border-t border-slate-100 dark:border-slate-800 space-y-3";
        const topRow = document.createElement("div");
        topRow.className = "flex flex-col sm:flex-row items-center sm:items-start gap-4 pt-2";

        const bigImgBox = document.createElement("div");
        bigImgBox.className = "w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-white border border-slate-200 dark:border-slate-700 p-3 relative cursor-zoom-in flex items-center justify-center shrink-0 shadow-sm hover:border-orange-400 transition";
        bigImgBox.title = "Tap to enlarge emblem";
        bigImgBox.onclick = (e) => { e.stopPropagation(); openEmblemLightbox(emb, false); };

        const bigImg = document.createElement("img");
        bigImg.className = "w-full h-full object-contain";
        applyEmblemImage(bigImg, emb);
        bigImgBox.appendChild(bigImg);

        const zoomHint = document.createElement("span");
        zoomHint.className = "absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-bold shadow pointer-events-none";
        zoomHint.textContent = "🔍 Tap to enlarge";
        bigImgBox.appendChild(zoomHint);

        const metaCol = document.createElement("div");
        metaCol.className = "flex-1 space-y-2 w-full";
        metaCol.innerHTML = `
          <div class="flex flex-wrap gap-1.5">
            <span class="px-2.5 py-1 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-[11px] font-bold">📅 ${emb.year}</span>
            <span class="px-2.5 py-1 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 text-[11px] font-bold">🎨 ${emb.designer}</span>
            <span class="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">📜 ${emb.motto}</span>
          </div>
          <p class="text-xs font-semibold text-slate-800 dark:text-slate-200"><strong>Key Symbols:</strong> ${emb.keySymbols}</p>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${emb.fullDetails}</p>
          <div class="flex items-center justify-between pt-1">
            <span class="text-[10px] text-slate-400">Source: NLC Bharat Official Emblems</span>
            <button type="button" onclick="locateEmblemOnMap('${emb.stateId}')" class="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 transition">🗺️ Locate on Map</button>
          </div>
        `;
        topRow.appendChild(bigImgBox);
        topRow.appendChild(metaCol);
        body.appendChild(topRow);
        card.appendChild(body);
      }
      listEl.appendChild(card);
    });
    groupEl.appendChild(listEl);
    container.appendChild(groupEl);
  };

  renderGroup("Indian States (A–Z)", `${statesSorted.length} States`, statesSorted);
  renderGroup("Union Territories (A–Z)", `${utsSorted.length} UTs`, utsSorted);
}

// =========================================================================
// DIRECTORY 2: CAPITALS & HIGH COURTS DIRECTORY
// =========================================================================
function openCapitalsListView() {
  closeLaunchModal();
  currentSession.moduleId = "capitals_quiz";
  currentSession.mode = "list";
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "Capitals & High Courts Directory"; })();
  switchView("capitalsListView");
  renderCapitalsList();
}

function setCapitalsListFilter(filterType) {
  capitalsListFilter = filterType;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  document.querySelectorAll(".caplist-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-caplistfilter") === filterType;
    btn.className = active
      ? "caplist-filter-btn px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-extrabold shrink-0"
      : "caplist-filter-btn px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0";
  });
  renderCapitalsList();
}

function toggleCapitalCardExpand(capId) {
  if (expandedCapitalIds.has(capId)) expandedCapitalIds.delete(capId);
  else expandedCapitalIds.add(capId);
  renderCapitalsList();
}

function locateCapitalOnMap(stateId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  currentSession.moduleId = "capitals_quiz";
  startModuleStudy().then(() => {
    const st = STATES_META.find((s) => s.id === stateId);
    const cap = getCapitalByStateId(stateId);
    if (st && cap) {
      resetAllMapHighlights();
      highlightFeatureOnMap("states", st, "#F59E0B", false);
      focusRegion(st.cx, st.cy, st.isSmall ? 3.2 : 1.9);
      openBottomSheet("capitals_quiz", cap);
    }
  });
}

function renderCapitalsList() {
  const container = document.getElementById("capitalsListContainer");
  if (!container) return;
  const query = (document.getElementById("capitalsListSearch")?.value || "").trim().toLowerCase();

  const filtered = CAPITALS_DATA.filter((c) => {
    if (capitalsListFilter === "dual" && !c.dual) return false;
    if (capitalsListFilter === "diff_hc" && !c.diffJudicial) return false;
    if (capitalsListFilter === "recent" && !c.recentChange) return false;
    if (query) {
      const hay = `${c.stateName} ${c.capital} ${c.secondaryCapital} ${c.highCourt} ${c.geo} ${c.upscNote}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => a.stateName.localeCompare(b.stateName));

  container.innerHTML = "";
  if (!filtered.length) {
    container.innerHTML = `<div class="p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">No matching capitals found.</div>`;
    return;
  }

  filtered.forEach((cap) => {
    const isExpanded = expandedCapitalIds.has(cap.id);
    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
    headerBtn.onclick = () => toggleCapitalCardExpand(cap.id);
    headerBtn.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        ${cap.localImg ? `<div class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" onclick="event.stopPropagation(); openGenericItemLightbox({name:'${escapeHtml(cap.hcCaption || cap.highCourt).replace(/'/g, "\\'")}',state:'${escapeHtml(cap.stateName).replace(/'/g, "\\'")}',localImg:'${cap.localImg}',fact:'${escapeHtml(cap.upscNote).replace(/'/g, "\\'")}'}, {title:'Capitals & High Courts',pinColor:'#D97706'});"><img src="${cap.localImg}" alt="${escapeHtml(cap.highCourt)}" loading="lazy" class="w-full h-full object-cover" onerror="this.parentElement.style.display='none';" /></div>` : ""}
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${cap.stateName}</h4>
            <span class="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-black">🏛️ ${cap.capital}</span>
            ${cap.diffJudicial ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-[10px] font-bold">⚖️ Diff. HC</span>` : ""}
            ${cap.recentChange ? `<span class="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 text-[10px] font-bold">🆕 Updated</span>` : ""}
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">High Court: ${cap.highCourt}</p>
        </div>
      </div>
      <span class="text-xs font-black text-slate-400 shrink-0">${isExpanded ? "▲" : "▼"}</span>
    `;
    card.appendChild(headerBtn);

    if (isExpanded) {
      const body = document.createElement("div");
      body.className = "px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs";
      body.innerHTML = `
        ${cap.localImg ? `<div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 max-h-48 cursor-zoom-in" onclick="openGenericItemLightbox({name:'${escapeHtml(cap.hcCaption || cap.highCourt).replace(/'/g, "\\'")}',state:'${escapeHtml(cap.stateName).replace(/'/g, "\\'")}',localImg:'${cap.localImg}',fact:'${escapeHtml(cap.upscNote).replace(/'/g, "\\'")}'}, {title:'Capitals & High Courts',pinColor:'#D97706'});"><img src="${cap.localImg}" alt="${escapeHtml(cap.highCourt)}" loading="lazy" class="w-full h-44 object-cover" onerror="this.parentElement.style.display='none';" /></div>` : ""}
        <div class="flex flex-wrap gap-1.5">
          <span class="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold">Secondary: ${cap.secondaryCapital}</span>
          <span class="px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">📍 ${cap.lat.toFixed(2)}°N, ${cap.lon.toFixed(2)}°E</span>
        </div>
        <p class="text-slate-600 dark:text-slate-300"><strong>Geography:</strong> ${cap.geo}</p>
        <p class="text-slate-700 dark:text-slate-200 bg-amber-50/70 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200/70 dark:border-amber-800/60"><strong>🎯 UPSC Pointer:</strong> ${cap.upscNote}</p>
        <div class="flex justify-end pt-1">
          <button type="button" onclick="locateCapitalOnMap('${cap.stateId}')" class="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 transition">🗺️ Locate on Map</button>
        </div>
      `;
      card.appendChild(body);
    }
    container.appendChild(card);
  });
}

// =========================================================================
// DIRECTORY 3: TRIBES & PVTGs DIRECTORY
// =========================================================================
function openTribesListView() {
  closeLaunchModal();
  currentSession.moduleId = "tribes_pvtg";
  currentSession.mode = "list";
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "Tribes & PVTGs Directory"; })();
  switchView("tribesListView");
  renderTribesList();
}

function setTribesListFilter(filterType) {
  tribesListFilter = filterType;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  document.querySelectorAll(".trlist-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-trlistfilter") === filterType;
    btn.className = active
      ? "trlist-filter-btn px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold shrink-0"
      : "trlist-filter-btn px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0";
  });
  renderTribesList();
}

function toggleTribeCardExpand(trId) {
  if (expandedTribeIds.has(trId)) expandedTribeIds.delete(trId);
  else expandedTribeIds.add(trId);
  renderTribesList();
}

function locateTribeOnMap(trId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  currentSession.moduleId = "tribes_pvtg";
  startModuleStudy().then(() => {
    const tr = TRIBES_DATA.find((t) => t.id === trId);
    if (tr) {
      resetAllMapHighlights();
      highlightFeatureOnMap("tribes_pvtg", tr, "#10B981", true);
      focusRegion(tr.cx, tr.cy, tr.stateId === "AN" ? 3.2 : 2.3);
      openBottomSheet("tribes_pvtg", tr);
    }
  });
}

function renderTribesList() {
  const container = document.getElementById("tribesListContainer");
  if (!container) return;
  const query = (document.getElementById("tribesListSearch")?.value || "").trim().toLowerCase();

  const filtered = TRIBES_DATA.filter((tr) => {
    if (tribesListFilter === "pvtg" && !tr.isPVTG) return false;
    if (tribesListFilter === "news" && !tr.inNews) return false;
    if (tribesListFilter === "an" && tr.stateId !== "AN") return false;
    if (tribesListFilter === "fra" && !tr.fraHabitat) return false;
    if (query) {
      const hay = `${tr.name} ${tr.state} ${tr.region} ${tr.language} ${tr.fact} ${tr.upscNote}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => a.name.localeCompare(b.name));

  container.innerHTML = "";
  if (!filtered.length) {
    container.innerHTML = `<div class="p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">No matching communities found.</div>`;
    return;
  }

  filtered.forEach((tr) => {
    const isExpanded = expandedTribeIds.has(tr.id);
    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "w-full p-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
    headerBtn.onclick = () => toggleTribeCardExpand(tr.id);
    headerBtn.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        ${tr.localImg ? `<div class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" onclick="event.stopPropagation(); openGenericItemLightbox(TRIBES_DATA.find(x=>x.id==='${tr.id}'), {title:'Tribes & PVTGs',pinColor:'#E11D48'});"><img src="${tr.localImg}" alt="${escapeHtml(tr.name)}" loading="lazy" class="w-full h-full object-cover" onerror="this.parentElement.style.display='none';" /></div>` : ""}
        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${tr.name}</h4>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${
              tr.isPVTG
                ? "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300"
                : "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300"
            }">${tr.isPVTG ? "🔴 Official PVTG" : "🟡 Scheduled Tribe (Non-PVTG)"}</span>
            ${tr.fraHabitat ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">🌳 FRA Habitat</span>` : ""}
            ${tr.inNews ? `<span class="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 text-[10px] font-bold">📰 In News</span>` : ""}
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${tr.state} • ${tr.language}</p>
        </div>
      </div>
      <span class="text-xs font-black text-slate-400 shrink-0">${isExpanded ? "▲" : "▼"}</span>
    `;
    card.appendChild(headerBtn);

    if (isExpanded) {
      const body = document.createElement("div");
      body.className = "px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs";
      body.innerHTML = `
        ${tr.localImg ? `<div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 max-h-48 cursor-zoom-in" onclick="openGenericItemLightbox(TRIBES_DATA.find(x=>x.id==='${tr.id}'), {title:'Tribes & PVTGs',pinColor:'#E11D48'});"><img src="${tr.localImg}" alt="${escapeHtml(tr.name)}" loading="lazy" class="w-full h-44 object-cover" onerror="this.parentElement.style.display='none';" /></div>` : ""}
        <p class="text-slate-600 dark:text-slate-300 leading-relaxed">${tr.fact}</p>
        <p class="text-slate-700 dark:text-slate-200 bg-rose-50/70 dark:bg-rose-950/30 p-2.5 rounded-xl border border-rose-200/70 dark:border-rose-800/60"><strong>🎯 UPSC Pointer:</strong> ${tr.upscNote}</p>
        <div class="flex justify-end pt-1">
          <button type="button" onclick="locateTribeOnMap('${tr.id}')" class="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-700 transition">🗺️ Locate on Map</button>
        </div>
      `;
      card.appendChild(body);
    }
    container.appendChild(card);
  });
}

// =========================================================================
// DIRECTORY 3B: DISTRICTS OF INDIA DIRECTORY (#districtsListView)
// Inspired by International Borders directory UX & expandable cards
// =========================================================================
let districtSearchTimer = null;
let districtIndexWarmRunning = false;

function getDistrictDirectoryFilters() {
  return [
    { key: "all", label: `All (${STATES_META.length})` },
    { key: "north", label: "🧭 North India (9)" },
    { key: "south", label: "🌴 South India (8)" },
    { key: "north_east", label: "🏔️ North-East (8)" },
    { key: "west", label: "🏜️ West (5)" },
    { key: "east", label: "🌅 East (4)" },
    { key: "central", label: "🌳 Central (2)" },
    { key: "UT", label: "🏛️ UTs (8)" }
  ];
}

function openDistrictsListView() {
  closeLaunchModal();
  currentSession.moduleId = "districts";
  currentSession.mode = "list";
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = "Districts Directory (36 States & UTs)"; })();
  switchView("districtsListView");
  renderDistrictsListFilters();
  renderDistrictsList();
}

function onDistrictsListSearchInput() {
  renderDistrictsList();
  clearTimeout(districtSearchTimer);
  const query = (document.getElementById("districtsListSearch")?.value || "").trim();
  if (query.length < 2 || districtIndexWarmRunning || typeof ensureDistrictNamesIndex !== "function") return;
  const missing = STATES_META.filter((st) => !districtNamesIndexCache[st.id]);
  if (!missing.length) return;
  districtSearchTimer = setTimeout(async () => {
    districtIndexWarmRunning = true;
    try {
      const batchSize = 3;
      for (let i = 0; i < missing.length; i += batchSize) {
        const batch = missing.slice(i, i + batchSize);
        await Promise.allSettled(batch.map((st) => ensureDistrictNamesIndex(st)));
      }
      renderDistrictsList();
    } finally {
      districtIndexWarmRunning = false;
    }
  }, 300);
}

function setDistrictsListFilter(filterKey) {
  districtsListFilter = filterKey;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderDistrictsListFilters();
  renderDistrictsList();
}

function renderDistrictsListFilters() {
  const pillsWrap = document.getElementById("districtsListFilterPills");
  if (!pillsWrap) return;
  pillsWrap.innerHTML = "";
  getDistrictDirectoryFilters().forEach((f) => {
    const active = districtsListFilter === f.key;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-distlistfilter", f.key);
    btn.onclick = () => setDistrictsListFilter(f.key);
    btn.className = active
      ? "px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shrink-0 transition"
      : "px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0 hover:bg-slate-200 dark:hover:bg-slate-700 transition";
    btn.textContent = f.label;
    pillsWrap.appendChild(btn);
  });
}

function toggleDistrictStateExpand(stateId) {
  if (expandedDistrictStateIds.has(stateId)) {
    expandedDistrictStateIds.delete(stateId);
    renderDistrictsList();
    return;
  }
  expandedDistrictStateIds.add(stateId);
  renderDistrictsList();
  const st = STATES_META.find((s) => s.id === stateId);
  if (st && typeof ensureDistrictNamesIndex === "function" && !districtNamesIndexCache[stateId]) {
    ensureDistrictNamesIndex(st).then(() => renderDistrictsList()).catch(() => {});
  }
}

function studyStateDistrictsOnMap(stateId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  const st = STATES_META.find((s) => s.id === stateId);
  if (!st) return;
  activeDistrictState = st;
  selectedDistrictStateIds = new Set([st.id]);
  currentSession.moduleId = "districts";
  currentSession.scope = "custom";
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  startModuleStudy();
}

function quizSingleStateDistricts(stateId) {
  const st = STATES_META.find((s) => s.id === stateId);
  if (!st) return;
  activeDistrictState = st;
  selectedDistrictStateIds = new Set([st.id]);
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  openModuleModal("districts", { districtScope: "custom" });
}

function quizRegionDistricts(regionId) {
  const reg = typeof getDistrictRegionById === "function" ? getDistrictRegionById(regionId) : null;
  if (reg) {
    selectedDistrictStateIds = new Set(reg.stateIds);
    const first = STATES_META.find((s) => s.id === reg.stateIds[0]);
    if (first) activeDistrictState = first;
    if (typeof saveAppPrefs === "function") saveAppPrefs();
  }
  openModuleModal("districts", { districtScope: regionId });
}

function locateDistrictOnMap(stateId, distName) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  const st = STATES_META.find((s) => s.id === stateId);
  if (!st) return;
  activeDistrictState = st;
  selectedDistrictStateIds = new Set([st.id]);
  currentSession.moduleId = "districts";
  currentSession.scope = "custom";
  startModuleStudy().then(() => {
    const target = currentDistrictsData.find((d) =>
      d.stateId === stateId && String(d.name).toLowerCase() === String(distName).toLowerCase()
    );
    if (target) {
      resetAllMapHighlights();
      highlightFeatureOnMap("districts", target, "#10B981", true);
      if (target.cx && target.cy) focusRegion(target.cx, target.cy, Math.max(currentMapZoomK || 2.5, 4.2));
      openBottomSheet("districts", target);
    }
  });
}

function renderDistrictsList() {
  const container = document.getElementById("districtsListContainer");
  if (!container) return;

  const query = (document.getElementById("districtsListSearch")?.value || "").trim().toLowerCase();
  const regFilter = typeof getDistrictRegionById === "function" ? getDistrictRegionById(districtsListFilter) : null;

  const filtered = STATES_META.filter((st) => {
    if (districtsListFilter === "UT" && st.type !== "UT") return false;
    if (regFilter && !regFilter.stateIds.includes(st.id)) return false;
    if (query) {
      const noteObj = typeof DISTRICT_STATE_NOTES !== "undefined" ? DISTRICT_STATE_NOTES[st.id] : null;
      const distNames = districtNamesIndexCache[st.id] || [];
      const hay = [
        st.name, st.id, st.capital, st.region, st.type, st.fact, st.upscNote,
        noteObj ? noteObj.highlight : "", noteObj ? noteObj.upscNote : "",
        distNames.join(" ")
      ].filter(Boolean).join(" ").toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => a.name.localeCompare(b.name));

  container.innerHTML = "";

  // Quick Regional Quiz Strip (matches user request: North, South & North-East separate quiz launchers)
  if (!query) {
    const strip = document.createElement("div");
    strip.className = "grid grid-cols-3 gap-2 pb-1";
    [
      { id: "north", label: "North India", icon: "🧭", meta: "9 States/UTs • 170", cls: "from-sky-600 to-indigo-700" },
      { id: "south", label: "South India", icon: "🌴", meta: "8 States/UTs • 135", cls: "from-emerald-600 to-teal-700" },
      { id: "north_east", label: "North-East", icon: "🏔️", meta: "8 States • 118", cls: "from-violet-600 to-purple-700" }
    ].forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.onclick = () => quizRegionDistricts(r.id);
      btn.className = `rounded-2xl bg-gradient-to-br ${r.cls} text-white p-2.5 sm:p-3 text-left shadow-sm hover:shadow-md hover:-translate-y-0.5 transition`;
      btn.innerHTML = `
        <div class="flex items-center justify-between gap-1">
          <span class="text-sm sm:text-base">${r.icon}</span>
          <span class="px-1.5 py-0.5 rounded-full bg-white/20 text-[9px] font-black tracking-wide">QUIZ</span>
        </div>
        <div class="text-[11px] sm:text-xs font-black mt-1 leading-tight">${r.label}</div>
        <div class="text-[9px] sm:text-[10px] text-white/85 font-semibold">${r.meta}</div>
      `;
      strip.appendChild(btn);
    });
    container.appendChild(strip);
  }

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800";
    empty.textContent = "No matching states, UTs, or districts found.";
    container.appendChild(empty);
    return;
  }

  filtered.forEach((st) => {
    const isExpanded = expandedDistrictStateIds.has(st.id) || (query.length >= 2 && (districtNamesIndexCache[st.id] || []).some((dn) => dn.toLowerCase().includes(query)));
    const mappedCount = typeof DISTRICT_MAPPED_COUNTS !== "undefined" ? (DISTRICT_MAPPED_COUNTS[st.id] || 0) : 0;
    const noteObj = typeof DISTRICT_STATE_NOTES !== "undefined" ? DISTRICT_STATE_NOTES[st.id] : null;
    const emb = typeof getEmblemByStateId === "function" ? getEmblemByStateId(st.id) : null;
    const distNames = districtNamesIndexCache[st.id] || null;

    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden transition";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
    headerBtn.onclick = () => toggleDistrictStateExpand(st.id);

    const leftWrap = document.createElement("div");
    leftWrap.className = "flex items-center gap-3 min-w-0";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "w-12 h-12 rounded-xl bg-white border border-slate-200 dark:border-slate-700 p-1 flex items-center justify-center shrink-0 overflow-hidden";
    if (emb) {
      const thumbImg = document.createElement("img");
      thumbImg.loading = "lazy";
      thumbImg.className = "w-full h-full object-contain";
      applyEmblemImage(thumbImg, emb);
      thumbWrap.appendChild(thumbImg);
    } else {
      thumbWrap.innerHTML = `<span class="text-xs font-black text-indigo-700">${escapeHtml(st.id)}</span>`;
    }
    leftWrap.appendChild(thumbWrap);

    const textWrap = document.createElement("div");
    textWrap.className = "min-w-0 space-y-0.5";
    textWrap.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">
        <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(st.name)}</h4>
        <span class="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">${mappedCount} ${mappedCount === 1 ? "district" : "districts"}</span>
        <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">${escapeHtml(st.type)}</span>
      </div>
      <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">Capital: ${escapeHtml(st.capital)} • ${escapeHtml(st.region)} India</p>
    `;
    leftWrap.appendChild(textWrap);

    const chevron = document.createElement("span");
    chevron.className = "text-xs font-black text-slate-400 shrink-0 px-1";
    chevron.textContent = isExpanded ? "▲" : "▼";

    headerBtn.appendChild(leftWrap);
    headerBtn.appendChild(chevron);
    card.appendChild(headerBtn);

    if (isExpanded) {
      const body = document.createElement("div");
      body.className = "px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs";

      const tagsHtml = [
        `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">🏘️ ${mappedCount} mapped</span>`,
        `<span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold">🗺️ ${escapeHtml(st.region)}</span>`,
        st.formed ? `<span class="px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 font-bold">📅 ${escapeHtml(st.formed)}</span>` : "",
        st.areaKm2 ? `<span class="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">📐 ${st.areaKm2.toLocaleString()} km²</span>` : "",
        st.tropic ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100/70 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold">☀️ Tropic</span>` : "",
        st.ist ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">🧭 IST</span>` : "",
        (st.intlBorders && st.intlBorders.length) ? `<span class="px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 font-bold">🚧 ${escapeHtml(st.intlBorders.join(", "))}</span>` : ""
      ].filter(Boolean).join("");

      const chipsSection = document.createElement("div");
      chipsSection.className = "space-y-1.5";
      if (!distNames) {
        chipsSection.innerHTML = `<p class="text-[11px] font-semibold text-slate-400">⏳ Loading district chips from offline vector map...</p>`;
      } else {
        const sortedNames = [...distNames].sort((a, b) => a.localeCompare(b));
        const label = document.createElement("p");
        label.className = "text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400";
        label.textContent = `Tap any district to locate on map (${sortedNames.length}):`;
        chipsSection.appendChild(label);

        const chipsWrap = document.createElement("div");
        chipsWrap.className = "flex flex-wrap gap-1.5";
        sortedNames.forEach((dName) => {
          const isHit = query.length >= 2 && dName.toLowerCase().includes(query);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.onclick = () => locateDistrictOnMap(st.id, dName);
          chip.className = isHit
            ? "px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/60 border border-amber-400 text-amber-900 dark:text-amber-100 text-[11px] font-extrabold hover:opacity-90 transition"
            : "px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition";
          chip.textContent = dName;
          chipsWrap.appendChild(chip);
        });
        chipsSection.appendChild(chipsWrap);
      }

      const infoWrap = document.createElement("div");
      infoWrap.className = "space-y-2";
      infoWrap.innerHTML = `
        <div class="flex flex-wrap gap-1.5">${tagsHtml}</div>
        ${noteObj && noteObj.highlight ? `<p class="text-slate-700 dark:text-slate-200 font-semibold">${escapeHtml(noteObj.highlight)}</p>` : ""}
        <p class="text-slate-700 dark:text-slate-200 bg-indigo-50/70 dark:bg-indigo-950/30 p-2.5 rounded-xl border border-indigo-200/70 dark:border-indigo-800/60"><strong>🎯 UPSC Pointer:</strong> ${escapeHtml((noteObj && noteObj.upscNote) || st.upscNote || st.fact)}</p>
      `;

      const actionRow = document.createElement("div");
      actionRow.className = "flex items-center justify-end gap-2 pt-1";
      actionRow.innerHTML = `
        <button type="button" onclick="quizSingleStateDistricts('${st.id}')" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-extrabold hover:opacity-90 transition">🎯 Quiz ${escapeHtml(st.id)}</button>
        <button type="button" onclick="studyStateDistrictsOnMap('${st.id}')" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 transition">🗺️ Study on Map</button>
      `;

      body.appendChild(infoWrap);
      body.appendChild(chipsSection);
      body.appendChild(actionRow);
      card.appendChild(body);
    }

    container.appendChild(card);
  });
}

// =========================================================================
// DIRECTORY 4: GENERIC POINT / DIRECTORY VIEW (#genericListView)
// =========================================================================
function hasItemImage(item) {
  return Boolean(item && (item.localImg || item.img || item.fallbackImg));
}

function makeGenericPlaceholderSvg(item, mod) {
  const code = escapeHtml((item && item.stateId ? item.stateId : "IN").toUpperCase());
  const color = (mod && mod.pinColor) || "#0D9488";
  const label = escapeHtml((mod && mod.title ? mod.title : "ATLAS ITEM").slice(0, 20).toUpperCase());
  const rawLen = (mod && mod.title ? mod.title : "ATLAS ITEM").slice(0, 20).length;
  const fontSize = rawLen > 14 ? "6.4" : "7.6";
  const fitAttrs = rawLen > 15 ? ` textLength="74" lengthAdjust="spacingAndGlyphs"` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="22" fill="#F8FAFC"/><circle cx="60" cy="60" r="46" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="6 4"/><text x="60" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="28" fill="${color}">${code}</text><text x="60" y="75" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="${fontSize}" fill="#475569"${fitAttrs}>${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

let lightboxGalleryState = null;
const _loadedGenericImgUrls = new Set();
const _genericImgQueue = [];
let _genericImgActive = 0;
let _genericImgReqSeq = 0;
let _genericImgObserver = null;
const MAX_CONCURRENT_GENERIC_IMGS = 3;

function clearDetachedGenericImgJobs() {
  for (let i = _genericImgQueue.length - 1; i >= 0; i--) {
    const j = _genericImgQueue[i];
    if (!j || !j.imgEl || (!j.priority && !j.imgEl.isConnected)) {
      _genericImgQueue.splice(i, 1);
    }
  }
}

function observeGenericCardImage(imgEl, item, mod) {
  if (!imgEl || !item) return;
  const primaryUrl = item.localImg || item.img || item.fallbackImg || "";
  if (primaryUrl && _loadedGenericImgUrls.has(primaryUrl)) {
    applyGenericItemImage(imgEl, item, mod, 0, false);
    return;
  }
  imgEl.alt = item.name || "Atlas Item";
  imgEl.src = makeGenericPlaceholderSvg(item, mod);
  if (typeof IntersectionObserver === "undefined") {
    applyGenericItemImage(imgEl, item, mod, 0, false);
    return;
  }
  if (!_genericImgObserver) {
    _genericImgObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        _genericImgObserver.unobserve(el);
        if (el._genImgMeta && el.isConnected) {
          applyGenericItemImage(el, el._genImgMeta.item, el._genImgMeta.mod, 0, false);
          el._genImgMeta = null;
        }
      });
    }, { rootMargin: "160px 0px" });
  }
  imgEl._genImgMeta = { item, mod };
  _genericImgObserver.observe(imgEl);
}

function _drainGenericImgQueue() {
  while (_genericImgActive < MAX_CONCURRENT_GENERIC_IMGS && _genericImgQueue.length > 0) {
    const job = _genericImgQueue.shift();
    if (!job || !job.imgEl) continue;
    // Skip stale or detached jobs so switching directories loads the visible module immediately
    if (job.imgEl.getAttribute("data-img-req-id") !== job.reqId) continue;
    if (!job.priority && !job.imgEl.isConnected) continue;

    if (job.step >= job.chain.length) {
      job.imgEl.src = job.placeholder;
      continue;
    }

    const url = job.chain[job.step];
    if (_loadedGenericImgUrls.has(url)) {
      job.imgEl.src = url;
      continue;
    }

    _genericImgActive += 1;
    const loader = new Image();
    loader.onload = () => {
      _genericImgActive = Math.max(0, _genericImgActive - 1);
      _loadedGenericImgUrls.add(url);
      if (job.imgEl.getAttribute("data-img-req-id") === job.reqId) {
        job.imgEl.src = url;
      }
      setTimeout(_drainGenericImgQueue, 30);
    };
    loader.onerror = () => {
      _genericImgActive = Math.max(0, _genericImgActive - 1);
      const stillValid = job.imgEl.getAttribute("data-img-req-id") === job.reqId && (job.priority || job.imgEl.isConnected);
      if (stillValid) {
        if (job.retries < 3) {
          job.retries += 1;
          const delayMs = job.retries * 500;
          setTimeout(() => {
            if (job.imgEl.getAttribute("data-img-req-id") !== job.reqId) return;
            if (!job.priority && !job.imgEl.isConnected) return;
            if (job.priority) _genericImgQueue.unshift(job);
            else _genericImgQueue.push(job);
            _drainGenericImgQueue();
          }, delayMs);
        } else {
          job.step += 1;
          job.retries = 0;
          if (job.step < job.chain.length) {
            if (job.priority) _genericImgQueue.unshift(job);
            else _genericImgQueue.push(job);
          } else {
            job.imgEl.src = job.placeholder;
          }
        }
      }
      setTimeout(_drainGenericImgQueue, 80);
    };
    loader.src = url;
  }
}

function applyGenericItemImage(imgEl, item, mod, slideIdx = 0, priority = false) {
  if (!imgEl || !item) return;
  const gallery = Array.isArray(item.gallery) && item.gallery.length ? item.gallery : null;
  const slide = gallery ? gallery[Math.max(0, Math.min(slideIdx, gallery.length - 1))] : null;
  imgEl.alt = (slide && slide.caption) || item.name || "Atlas Item";

  const chain = [];
  if (slide && slide.img) chain.push(slide.img);
  if (item.localImg && (!slide || slide.img !== item.localImg)) chain.push(item.localImg);
  if (item.img) chain.push(item.img);
  if (item.fallbackImg) chain.push(item.fallbackImg);
  const placeholder = makeGenericPlaceholderSvg(item, mod);

  const reqId = String(++_genericImgReqSeq);
  imgEl.setAttribute("data-img-req-id", reqId);
  imgEl.onerror = null;

  // Instant fast-path only if the requested primary image (chain[0]) is already loaded
  if (chain.length && _loadedGenericImgUrls.has(chain[0])) {
    imgEl.src = chain[0];
    return;
  }

  // Show clean placeholder while queued so cards never display broken-image icons
  imgEl.src = placeholder;
  if (!chain.length) return;

  const job = { imgEl, reqId, chain, placeholder, step: 0, retries: 0, priority: !!priority };
  if (priority) _genericImgQueue.unshift(job);
  else _genericImgQueue.push(job);
  _drainGenericImgQueue();
}

function renderLightboxGallerySlide() {
  if (!lightboxGalleryState) return;
  const { item, mod, idx } = lightboxGalleryState;
  const gallery = Array.isArray(item.gallery) && item.gallery.length ? item.gallery : [{ img: item.localImg || item.img, caption: "" }];
  const safeIdx = ((idx % gallery.length) + gallery.length) % gallery.length;
  lightboxGalleryState.idx = safeIdx;

  applyGenericItemImage(document.getElementById("lightboxEmblemImg"), item, mod, safeIdx, true);
  document.getElementById("lightboxEmblemTitle").textContent = item.name || "Atlas Feature";
  const slideCaption = gallery[safeIdx] && gallery[safeIdx].caption ? gallery[safeIdx].caption : "";
  const baseSub = [item.state, item.category, item.region].filter(Boolean).join(" • ");
  document.getElementById("lightboxEmblemSubtitle").textContent = slideCaption || baseSub;
  document.getElementById("lightboxEmblemSymbols").textContent = item.fact || item.upscNote || "";

  const nav = document.getElementById("lightboxGalleryNav");
  const counter = document.getElementById("lightboxGalleryCounter");
  if (nav) nav.classList.toggle("hidden", gallery.length <= 1);
  if (counter) counter.textContent = `${safeIdx + 1} / ${gallery.length}`;
}

function stepLightboxGallery(delta) {
  if (!lightboxGalleryState) return;
  lightboxGalleryState.idx += delta;
  renderLightboxGallerySlide();
}

function openGenericItemLightbox(item, mod, startIdx = 0) {
  if (!item) return;
  const modal = document.getElementById("emblemLightboxModal");
  if (!modal) return;
  lightboxGalleryState = { item, mod, idx: startIdx };
  renderLightboxGallerySlide();
  modal.classList.remove("hidden");
}

function ensureGenericListView() {
  let sec = document.getElementById("genericListView");
  if (sec) return sec;
  sec = document.createElement("section");
  sec.id = "genericListView";
  sec.className = "hidden flex-1 max-w-3xl w-full mx-auto px-3 sm:px-5 py-4 space-y-4";
  sec.innerHTML = `
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span id="genericListBadge" class="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-[10px] font-black tracking-wider">UPSC CSE DIRECTORY</span>
          <h2 id="genericListTitle" class="text-lg sm:text-xl font-black mt-1">Module Directory</h2>
          <p id="genericListSubtitle" class="text-xs text-slate-500 dark:text-slate-400">Sorted alphabetically • Tap any card to expand UPSC facts</p>
        </div>
        <div class="flex gap-2 shrink-0">
          <button id="genericListStudyBtn" type="button" class="px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold hover:opacity-90 transition">🗺️ Study Map</button>
          <button id="genericListQuizBtn" type="button" class="px-3 py-2 rounded-2xl bg-teal-600 text-white text-xs font-extrabold shadow hover:bg-teal-700 transition">🚀 Quiz</button>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <input id="genericListSearch" type="text" oninput="renderGenericList()" placeholder="Search name, state, category, separates, connects, fact or UPSC note..." class="w-full px-3 py-2 text-xs rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-teal-500" />
        <div id="genericListFilterPills" class="flex flex-wrap gap-1.5 pb-0.5"></div>
      </div>
    </div>
    <div id="genericListContainer" class="space-y-2.5 pb-8"></div>
  `;
  const summaryView = document.getElementById("summaryView");
  if (summaryView && summaryView.parentNode) {
    summaryView.parentNode.insertBefore(sec, summaryView);
  } else {
    document.body.appendChild(sec);
  }
  return sec;
}

function getGenericDirectoryFilters(mod, items) {
  const filters = [{ key: "all", label: `All (${items.length})`, filterObj: null }];
  if (Array.isArray(mod.studyFilters) && mod.studyFilters.length > 0) {
    mod.studyFilters.forEach((f) => {
      filters.push({ key: f.key, label: f.label, filterObj: f });
    });
    return filters;
  }
  const categories = [...new Set(items.map((it) => it.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  if (categories.length > 0) {
    categories.forEach((cat) => {
      filters.push({ key: `cat:${cat}`, label: cat, filterObj: { field: "category", value: cat } });
    });
    return filters;
  }
  const regions = [...new Set(items.map((it) => it.region).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  regions.forEach((reg) => {
    filters.push({ key: `reg:${reg}`, label: reg, filterObj: { field: "region", value: reg } });
  });
  return filters;
}

function openGenericListView(moduleId) {
  const mod = getModuleConfig(moduleId);
  if (!mod || !isGenericModule(mod)) return;
  closeLaunchModal();
  ensureGenericListView();

  genericDirectoryModuleId = moduleId;
  genericListFilter = "all";
  expandedGenericIds = new Set();
  currentSession.moduleId = moduleId;
  currentSession.mode = "list";

  const div = (typeof MODULE_DIVISIONS !== "undefined")
    ? MODULE_DIVISIONS.find((d) => d.id === mod.division)
    : null;
  (() => { const _s = document.getElementById("headerSubtitle"); if (_s) _s.textContent = `${mod.title} Directory`; })();
  document.getElementById("genericListBadge").textContent = `${mod.icon || "📍"} ${(div ? div.shortTitle : "UPSC CSE").toUpperCase()} DIRECTORY`;
  document.getElementById("genericListTitle").textContent = mod.title;
  document.getElementById("genericListSubtitle").textContent = `${mod.subtitle} • Tap any card to expand`;

  document.getElementById("genericListStudyBtn").onclick = () => {
    currentSession.moduleId = moduleId;
    startModuleStudy();
  };
  document.getElementById("genericListQuizBtn").onclick = () => openModuleModal(moduleId);

  const searchEl = document.getElementById("genericListSearch");
  if (searchEl) {
    searchEl.value = "";
    searchEl.placeholder = moduleId === "dams"
      ? "Search dam, river, basin, state, Telangana, minor, Kaleshwaram, IWT, DRIP..."
      : moduleId === "sea_ports"
      ? "Search port, state, UT, West/East coast, Mundra, Vizhinjam, Vadhavan, Green H2, LNG..."
      : moduleId === "river_confluences"
      ? "Search prayag, sangam, river (Alaknanda, Bhagirathi, Yamuna, Krishna...), Maha Kumbh, district..."
      : moduleId === "ramsar"
      ? "Search wetland, state (Tamil Nadu, UP, Bihar...), animal/bird (flamingos, dolphin, crane...), Montreux, Sukhna, Sauj..."
      : moduleId === "heritage_sites"
      ? "Search UNESCO site, state, dynasty, year, Sarnath, Maratha, Moidams, Hoysala, Cultural, Natural, Mixed..."
      : "Search name, state, category, separates, connects, fact or UPSC note...";
  }

  switchView("genericListView");
  renderGenericListFilters();
  renderGenericList();
}

function setGenericListFilter(filterKey) {
  genericListFilter = filterKey;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderGenericListFilters();
  renderGenericList();
}

function renderGenericListFilters() {
  const mod = getModuleConfig(genericDirectoryModuleId);
  const pillsWrap = document.getElementById("genericListFilterPills");
  if (!mod || !pillsWrap) return;
  const items = getGenericModuleData(mod);
  const filters = getGenericDirectoryFilters(mod, items);

  pillsWrap.innerHTML = "";
  filters.forEach((f) => {
    const active = genericListFilter === f.key;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-genlistfilter", f.key);
    btn.onclick = () => setGenericListFilter(f.key);
    btn.className = active
      ? "px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold shrink-0 transition"
      : "px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-extrabold shrink-0 hover:bg-slate-200 dark:hover:bg-slate-700 transition";
    btn.textContent = f.label;
    pillsWrap.appendChild(btn);
  });
}

function toggleGenericCardExpand(itemId) {
  if (expandedGenericIds.has(itemId)) expandedGenericIds.delete(itemId);
  else expandedGenericIds.add(itemId);
  renderGenericList();
}

function locateGenericItemOnMap(moduleId, itemId) {
  if (!mapReady) { showToast("⏳ Wait for the map to finish loading..."); return; }
  const mod = getModuleConfig(moduleId);
  if (!mod) return;
  currentSession.moduleId = moduleId;
  startModuleStudy().then(() => {
    const item = getGenericModuleData(mod).find((x) => x.id === itemId);
    if (item) {
      resetAllMapHighlights();
      highlightFeatureOnMap(mod.id, item, "#10B981", true);
      if (item.cx && item.cy) {
        const z = item.topoKey
          ? (item.isIsland ? 2.4 : 1.5)
          : (Array.isArray(item.polyCoords) ? (item.noClip ? 2.2 : 1.55) : (item.isPanchPrayag ? 4.6 : (item.category === "Panch Prayag & Headstreams" ? 4.0 : (item.stateId === "AN" ? 3.2 : 2.3))));
        focusRegion(item.cx, item.cy, z);
      }
      openBottomSheet(mod.id, item);
    }
  });
}

function renderGenericList() {
  const mod = getModuleConfig(genericDirectoryModuleId);
  const container = document.getElementById("genericListContainer");
  if (!mod || !container) return;

  const items = getGenericModuleData(mod);
  const filters = getGenericDirectoryFilters(mod, items);
  const activeFilter = filters.find((f) => f.key === genericListFilter);
  const query = (document.getElementById("genericListSearch")?.value || "").trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (activeFilter && activeFilter.filterObj && !matchesGenericFilter(item, activeFilter.filterObj)) {
      return false;
    }
    if (query) {
      const hay = [
        item.name, item.officialCode, item.officialZone, item.state, item.region, item.category,
        item.macroDivision, item.formation, item.extent, item.keyFeatures,
        item.highestPeak, item.rockType, item.rivers,
        item.wetlandType, item.designated, item.areaLabel, item.montreuxRecord === "current" ? "montreux record" : (item.montreuxRecord === "removed" ? "montreux removed restored" : ""),
        item.riversMeeting, item.resultingRiver, item.prayagOrder ? `prayag ${item.prayagOrder}` : "",
        item.nickname, item.unescoTag, item.swachhTag, item.corridorTag, item.metroPop,
        item.river, item.species, item.type, item.drawnBy,
        item.damType, item.heightM, item.capacity, item.statesBenefited,
        item.harborType, item.authority, item.coast, item.cargoFY26, item.draftM, item.specialty,
        item.year, item.guardingForce, item.statesCrossed,
        item.separates, item.connects, item.waterBody, item.width,
        item.status, item.lengthKm, item.district, item.range,
        item.elevation, item.basin, item.fact, item.upscNote
      ].filter(Boolean).join(" ").toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (mod.id === "river_confluences" && (genericListFilter === "only_panch" || genericListFilter === "panch_prayag_cat")) {
      const ao = a.prayagOrder || 99;
      const bo = b.prayagOrder || 99;
      if (ao !== bo) return ao - bo;
    }
    return String(a.name || "").localeCompare(String(b.name || ""));
  });

  container.innerHTML = "";
  if (_genericImgObserver) _genericImgObserver.disconnect();
  clearDetachedGenericImgJobs();

  // Dedicated Minor Dams & Projects spotlight strip (mainly Telangana) inside Dams directory
  if (mod.id === "dams" && !query) {
    const tsMinorCnt = items.filter((it) => it.category === "Telangana Minor & Medium").length;
    const allMinorCnt = items.filter((it) => it.isMinorProject).length;
    const disputeCnt = items.filter((it) => it.disputedOrIwt).length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-950 text-white rounded-3xl p-3.5 shadow-sm border border-emerald-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-emerald-300">💧 Dedicated Minor & Medium Section</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">Minor Dams & Projects — Telangana & All States</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">${allMinorCnt} Projects</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('ts_minor')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "ts_minor" ? "bg-emerald-500 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🏛️ Telangana Minor & Med</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${tsMinorCnt} dams • Kakatiya, Manair, Nizam</div>
        </button>
        <button type="button" onclick="setGenericListFilter('all_minor')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "all_minor" ? "bg-amber-500 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🔧 All-State Minor & Med</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${allMinorCnt} dams • TS, AP, KA, KL, TN, MH, MP, OD…</div>
        </button>
        <button type="button" onclick="setGenericListFilter('disputes')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "disputes" ? "bg-rose-500 border-rose-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">⚠️ Disputes, IWT & NDSA</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${disputeCnt} flashpoints • IWT 2025, Medigadda</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Major vs Minor Sea Ports spotlight strip (MoPSW Dec 2026 stats)
  if (mod.id === "sea_ports" && !query) {
    const majorCnt = items.filter((it) => it.isMajor).length;
    const minorCnt = items.filter((it) => it.isMinorPort).length;
    const h2Cnt = items.filter((it) => it.greenH2Hub).length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-blue-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-cyan-300">⚓ MoPSW FY 2025–26 • ~11,098 km Coastline</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">Major (915.17 MT) & Non-Major Ports (1,668 MT Total)</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">9 States • 4 UTs</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('major')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "major" ? "bg-blue-600 border-blue-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">⚓ Major & Mega Ports</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${majorCnt} ports • 12 Op + Haldia + Vadhavan + Galathea</div>
        </button>
        <button type="button" onclick="setGenericListFilter('all_minor')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "all_minor" ? "bg-cyan-600 border-cyan-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🔧 Minor / Non-Major Ports</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${minorCnt} ports • West, East & Island UTs</div>
        </button>
        <button type="button" onclick="setGenericListFilter('green_h2')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "green_h2" ? "bg-emerald-600 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">⚡ Green Hydrogen Hubs</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${h2Cnt} hubs • Kandla, Paradip, VOC</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Panch Prayag N->S Order & Detailed Routes Spotlight Card
  if (mod.id === "river_confluences" && !query) {
    const ppCnt = items.filter((it) => it.category === "Panch Prayag & Headstreams").length;
    const trivCnt = items.filter((it) => it.isTriveni).length;
    const penCnt = items.filter((it) => it.category === "Peninsular Sacred Sangams").length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-sky-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-sky-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-sky-300">🔱 Real OSM Garhwal + Natural Earth 10m River Routes</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">Panch Prayag N→S: Vishnu → Nanda → Karna → Rudra → Devprayag</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">36 Confluences</span>
      </div>
      <p class="text-[10px] text-sky-100/90 leading-snug">Memory trick: <strong>V-N-K-R-D</strong> along Alaknanda — Dhauliganga • Nandakini • Pindar • Mandakini • Bhagirathi (= Ganga). Zoom into Uttarakhand on Study Map for crisp river valleys!</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('panch_prayag_cat')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "panch_prayag_cat" || genericListFilter === "only_panch" ? "bg-sky-500 border-sky-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🔱 Panch Prayag & Headstreams</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${ppCnt} sites • Real OSM valleys</div>
        </button>
        <button type="button" onclick="setGenericListFilter('triveni')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "triveni" ? "bg-amber-500 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">✨ Triveni & 5-River Sangams</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${trivCnt} sites • Maha Kumbh 2025, Pachnada</div>
        </button>
        <button type="button" onclick="setGenericListFilter('peninsular')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "peninsular" ? "bg-emerald-600 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🌴 Peninsular Sacred Sangams</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${penCnt} sites • Kaleshwaram, Sangameshwaram</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Ramsar Wetlands Oct 2026 Spotlight Card
  if (mod.id === "ramsar" && !query) {
    const newCnt = items.filter((it) => it.isNew2025_2026).length;
    const mrCnt = items.filter((it) => it.isMontreuxCurrent).length;
    const tnCnt = items.filter((it) => it.stateId === "TN").length;
    const upCnt = items.filter((it) => it.stateId === "UP").length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-emerald-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-emerald-300">🌾 PIB / Ramsar.org • 15 Oct 2026 • ~13.88 Lakh ha</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">103 Ramsar Sites across 28 States &amp; UTs</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">Largest: Sundarban</span>
      </div>
      <p class="text-[10px] text-emerald-100/90 leading-snug">Latest (15 Oct 2026): <strong>Sauj Jheel (UP)</strong> &amp; <strong>Sukhna Lake (Chandigarh)</strong>. Zero sites yet in TS, NL, ML, DL, PY, D&amp;D, A&amp;N, LD. Montreux: Keoladeo &amp; Loktak (Chilika removed 2002).</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('new_25_26')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "new_25_26" ? "bg-amber-500 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🆕 2025–26 Additions</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${newCnt} sites • Glaw, Kopra, Sukhna, Sauj</div>
        </button>
        <button type="button" onclick="setGenericListFilter('montreux')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "montreux" ? "bg-rose-600 border-rose-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🚨 Montreux Record</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${mrCnt} current • Keoladeo &amp; Loktak</div>
        </button>
        <button type="button" onclick="setGenericListFilter('tn')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "tn" ? "bg-emerald-600 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🏆 Top States: TN #1, UP #2</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">Tamil Nadu (${tnCnt}) • Uttar Pradesh (${upCnt})</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Tiger Reserves (NTCA 2026) Spotlight Card
  if (mod.id === "reserves" && !query) {
    const f9 = items.filter((it) => it.isFirst9).length;
    const nw = items.filter((it) => it.isNewRecent).length;
    const mp = items.filter((it) => it.stateId === "MP").length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-emerald-950 via-green-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-emerald-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-emerald-300">🐅 NTCA Dec 2026 • 84,487.83 km² (2.56% of India)</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">All 58 Official Tiger Reserves across 18 States</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">AITE 2022: 3,682</span>
      </div>
      <p class="text-[10px] text-emerald-100/90 leading-snug">Newest (58th): <strong>Madhav TR (MP, Mar 2025)</strong>. Largest total &amp; core: Nagarjunsagar–Srisailam. Smallest total: Nameri; Smallest core: Orang. Trap: Gir, Dachigam, Hemis &amp; Bhitarkanika are NOT Tiger Reserves.</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('first9')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "first9" ? "bg-emerald-600 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🏆 Original 1973 Project Tiger</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${f9} founding reserves • Corbett to Bandipur</div>
        </button>
        <button type="button" onclick="setGenericListFilter('new21_25')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "new21_25" ? "bg-amber-500 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🆕 2021–2025 Additions</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${nw} newest (#51–#58) • Ratapani, Madhav</div>
        </button>
        <button type="button" onclick="setGenericListFilter('mp')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "mp" ? "bg-teal-600 border-teal-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🥇 Top State: MP (785 Tigers)</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${mp} reserves • MH (6) • KA/RJ/TN (5 each)</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Rivers Spotlight Card (Dynamic counts across all basins + Transboundary + Small Rivers)
  if (mod.id === "rivers" && !query) {
    const gangaCnt = items.filter((it) => it.category === "Ganga System").length;
    const indusCnt = items.filter((it) => it.category === "Indus System").length;
    const brahmaCnt = items.filter((it) => it.category === "Brahmaputra & NE").length;
    const westCnt = items.filter((it) => it.category === "West-Flowing").length;
    const eastCnt = items.filter((it) => it.category === "East-Flowing Peninsular").length;
    const extCnt = items.filter((it) => it.originCountry && it.originCountry !== "India").length;
    const smallCnt = items.filter((it) => it.isSmallRiver).length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-blue-950 via-cyan-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-cyan-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-cyan-300">🌊 Exact GIS Routes (NE 10m + OSM) • Full Source→Mouth • Districts</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">${items.length} Major &amp; Small Rivers of India</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-extrabold shrink-0">🟡 ${extCnt} Outside-India Origins</span>
      </div>
      <p class="text-[10px] text-cyan-100/90 leading-snug">Amber rings mark starting points in <strong>Tibet, Nepal, Bhutan, Pakistan &amp; Myanmar</strong>; dashed lines trace transboundary stretches outside India. Tap any river for ordered districts, Rigvedic name, dams &amp; disputes.</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button type="button" onclick="setGenericListFilter('ganga')" class="rounded-2xl p-2 text-left border transition ${genericListFilter === "ganga" ? "bg-blue-600 border-blue-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🕉️ Ganga–Yamuna</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${gangaCnt} rivers • Panch Prayag</div>
        </button>
        <button type="button" onclick="setGenericListFilter('indus')" class="rounded-2xl p-2 text-left border transition ${genericListFilter === "indus" ? "bg-sky-600 border-sky-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">❄️ Indus &amp; NE</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${indusCnt} Indus • ${brahmaCnt} NE</div>
        </button>
        <button type="button" onclick="setGenericListFilter('ext_origin')" class="rounded-2xl p-2 text-left border transition ${genericListFilter === "ext_origin" ? "bg-amber-600 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🌐 Foreign Origins</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${extCnt} start outside India</div>
        </button>
        <button type="button" onclick="setGenericListFilter('small')" class="rounded-2xl p-2 text-left border transition ${genericListFilter === "small" ? "bg-teal-600 border-teal-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">💧 Small &amp; Coastal</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${smallCnt} rivers • ${westCnt}W / ${eastCnt}E</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Mountains Spotlight Card
  if (mod.id === "mountains" && !query) {
    const pkCnt = items.filter((it) => it.type === "peak").length;
    const rgCnt = items.filter((it) => it.type === "range").length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-amber-950 via-stone-900 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-amber-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-amber-300">⛰️ N→S &amp; W→E UPSC Ordering • Curved Ridges</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">61 Mountain Ranges &amp; Iconic Peaks</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">${rgCnt} Ranges • ${pkCnt} Peaks</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('trans')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "trans" ? "bg-cyan-600 border-cyan-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">❄️ Trans-Himalaya</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">Karakoram → Ladakh → Zanskar (K2)</div>
        </button>
        <button type="button" onclick="setGenericListFilter('ne')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "ne" ? "bg-amber-600 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🌄 NE &amp; Purvanchal</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">Dafla–Miri–Abor–Mishmi • Patkai–Mizo</div>
        </button>
        <button type="button" onclick="setGenericListFilter('peaks')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "peaks" ? "bg-orange-600 border-orange-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🔺 Iconic Summits</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">Nanda Devi, Anamudi, Jindhagada, Saddle</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated Lakes Spotlight Card
  if (mod.id === "lakes" && !query) {
    const rsCnt = items.filter((it) => it.isRamsar).length;
    const glCnt = items.filter((it) => it.category === "Glacial & High-Altitude").length;
    const lgCnt = items.filter((it) => it.category === "Brackish & Lagoon").length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-cyan-950 via-sky-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-cyan-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-sky-300">💧 Color-Coded Pins: Teal = Ramsar • Violet = Saline • Cyan = Fresh</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">58 Major Lakes of India</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">${rsCnt} Ramsar Lakes</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('ramsar')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "ramsar" ? "bg-teal-600 border-teal-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🌾 Ramsar Lakes</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${rsCnt} sites • Loktak, Chilika, Renuka, Sukhna</div>
        </button>
        <button type="button" onclick="setGenericListFilter('glacial')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "glacial" ? "bg-sky-600 border-sky-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🧊 Glacial &amp; High-Alt</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${glCnt} lakes • Pangong, Tso Moriri, Gurudongmar</div>
        </button>
        <button type="button" onclick="setGenericListFilter('lagoon')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "lagoon" ? "bg-indigo-600 border-indigo-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🏖️ Lagoons &amp; Backwaters</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${lgCnt} coastal • Vembanad, Chilika, Pulicat</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  // Dedicated UNESCO World Heritage Sites (Dec 2026) Spotlight Card
  if (mod.id === "heritage_sites" && !query) {
    const cultCnt = items.filter((it) => it.category === "Cultural").length;
    const natCnt = items.filter((it) => it.category === "Natural").length;
    const mixCnt = items.filter((it) => it.category === "Mixed").length;
    const recCnt = items.filter((it) => it.isRecent2021_26).length;
    const strip = document.createElement("div");
    strip.className = "bg-gradient-to-br from-rose-950 via-amber-950 to-slate-900 text-white rounded-3xl p-3.5 shadow-sm border border-rose-700/40 space-y-2.5";
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-rose-300">🏛️ Official UNESCO List (Dec 2026) • #6 Globally • #2 Asia-Pacific</span>
          <h3 class="text-sm font-black leading-tight mt-0.5">${items.length} Official Sites: ${cultCnt} Cultural • ${natCnt} Natural • ${mixCnt} Mixed</h3>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold shrink-0">MH Leads: 6</span>
      </div>
      <p class="text-[10px] text-rose-100/90 leading-snug">Latest inscriptions: <strong>#45 Sarnath</strong> (Jul 2026, Busan 48th WHC) • <strong>#44 Maratha Military Landscapes</strong> (Jul 2025, 11 MH + Gingee TN) • <strong>#43 Moidams</strong> (Jul 2024, New Delhi 46th WHC).</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button type="button" onclick="setGenericListFilter('recent')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "recent" ? "bg-rose-600 border-rose-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🆕 2021–2026 Inscriptions</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${recCnt} sites • Sarnath, Maratha, Moidams</div>
        </button>
        <button type="button" onclick="setGenericListFilter('natural')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "natural" ? "bg-emerald-600 border-emerald-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">🌿 Natural Heritage</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${natCnt} sites • Kaziranga, Manas, Western Ghats</div>
        </button>
        <button type="button" onclick="setGenericListFilter('mixed')" class="rounded-2xl p-2.5 text-left border transition ${genericListFilter === "mixed" ? "bg-amber-600 border-amber-300 text-white shadow" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"}">
          <div class="text-xs font-black">✨ Sole Mixed Site</div>
          <div class="text-[10px] text-white/85 font-semibold mt-0.5">${mixCnt} site • Khangchendzonga NP (2016)</div>
        </button>
      </div>
    `;
    container.appendChild(strip);
  }

  if (!filtered.length) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "p-6 text-center text-xs font-bold text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800";
    emptyEl.textContent = "No matching items found.";
    container.appendChild(emptyEl);
    return;
  }

  const renderGenericCard = (item) => {
    const isExpanded = expandedGenericIds.has(item.id);
    const hasImg = hasItemImage(item);
    const card = document.createElement("div");
    card.className = "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden transition";

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition";
    headerBtn.onclick = () => toggleGenericCardExpand(item.id);

    const leftWrap = document.createElement("div");
    leftWrap.className = "flex items-center gap-3 min-w-0";

    if (hasImg) {
      const thumbWrap = document.createElement("div");
      thumbWrap.className = "w-12 h-12 rounded-xl bg-white border border-slate-200 dark:border-slate-700 p-0.5 flex items-center justify-center shrink-0 overflow-hidden";
      const thumbImg = document.createElement("img");
      thumbImg.className = "w-full h-full object-cover rounded-lg";
      observeGenericCardImage(thumbImg, item, mod);
      thumbWrap.appendChild(thumbImg);
      leftWrap.appendChild(thumbWrap);
    } else if (item.fillColor || item.lineColor) {
      const swatch = document.createElement("span");
      swatch.className = "w-4 h-4 rounded-md shrink-0 border border-white/80 dark:border-slate-700 shadow-xs";
      swatch.style.backgroundColor = item.fillColor || item.lineColor;
      leftWrap.appendChild(swatch);
    }

    const textWrap = document.createElement("div");
    textWrap.className = "min-w-0 space-y-0.5";
    const subParts = [item.wetlandType ? item.species?.split(",").slice(0, 2).join(", ").trim() : "", item.riversMeeting || "", item.coast || "", item.river ? item.river.split("(")[0].trim() : "", item.district ? item.district.split("(")[0].trim() : "", item.state, item.lengthKm || item.region].filter(Boolean).join(" • ");
    textWrap.innerHTML = `
      <div class="flex items-center gap-1.5 flex-wrap">
        <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(item.name)}</h4>
        ${item.ramsarNo ? `<span class="px-1.5 py-0.5 rounded-full bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black">#${escapeHtml(String(item.ramsarNo))}</span>` : ""}
        ${item.montreuxRecord === "current" ? `<span class="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black">🚨 Montreux Record</span>` : ""}
        ${item.montreuxRecord === "removed" ? `<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">✅ Ex-Montreux (2002)</span>` : ""}
        ${item.prayagOrder ? `<span class="px-2 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-black">🔱 Prayag #${escapeHtml(String(item.prayagOrder))}</span>` : ""}
        ${item.isTriveni ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">✨ Triveni / Multi-River</span>` : ""}
        ${item.officialCode ? `<span class="px-2 py-0.5 rounded-full bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black">${escapeHtml(item.officialCode)}</span>` : ""}
        ${item.category ? `<span class="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-bold">${escapeHtml(item.category)}</span>` : ""}
        ${item.isMajor ? `<span class="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-extrabold">⚓ Major</span>` : ""}
        ${item.isMinorPort ? `<span class="px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">🔧 Minor/Non-Major</span>` : ""}
        ${item.greenH2Hub ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">⚡ Green H2 Hub</span>` : ""}
        ${item.transshipment ? `<span class="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-[10px] font-extrabold">🔄 Transshipment</span>` : ""}
        ${item.glofRisk ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">⚠️ GLOF Watch</span>` : ""}
        ${item.disputedOrIwt ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">⚠️ Dispute/IWT</span>` : ""}
        ${item.recentUpdate ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">🆕 2024–26</span>` : ""}
        ${item.dripProject ? `<span class="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-extrabold">🛡️ DRIP</span>` : ""}
        ${item.isMinorProject ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">🔧 Minor/Med</span>` : ""}
        ${item.isFirst1983 ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">🏆 1983 First 4</span>` : ""}
        ${item.isRecent2021_26 ? `<span class="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black">🆕 ${escapeHtml(String(item.year || "2021–26"))}</span>` : ""}
        ${!item.isRecent2021_26 && item.siteType && item.year ? `<span class="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">📅 ${escapeHtml(String(item.year))}</span>` : ""}
      </div>
      <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(subParts || mod.title)}</p>
    `;
    leftWrap.appendChild(textWrap);

    const chevron = document.createElement("span");
    chevron.className = "text-xs font-black text-slate-400 shrink-0 px-1";
    chevron.textContent = isExpanded ? "▲" : "▼";

    headerBtn.appendChild(leftWrap);
    headerBtn.appendChild(chevron);
    card.appendChild(headerBtn);

    if (isExpanded) {
      const body = document.createElement("div");
      body.className = "px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs";

      const contentRow = document.createElement("div");
      contentRow.className = hasImg ? "flex flex-col sm:flex-row items-center sm:items-start gap-3.5" : "space-y-2";

      if (hasImg) {
        let activeSlideIdx = 0;
        const imgCol = document.createElement("div");
        imgCol.className = "flex flex-col items-center gap-1.5 shrink-0";

        const imgBox = document.createElement("div");
        imgBox.className = "w-36 h-36 sm:w-40 sm:h-40 rounded-2xl bg-white border border-slate-200 dark:border-slate-700 p-1.5 relative cursor-zoom-in flex items-center justify-center shadow-xs hover:border-teal-500 transition overflow-hidden";
        imgBox.title = "Tap to enlarge image";
        imgBox.onclick = (e) => { e.stopPropagation(); openGenericItemLightbox(item, mod, activeSlideIdx); };
        const bigImg = document.createElement("img");
        bigImg.className = "w-full h-full object-cover rounded-xl";
        applyGenericItemImage(bigImg, item, mod, 0, true);
        imgBox.appendChild(bigImg);

        const zoomHint = document.createElement("span");
        zoomHint.className = "absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-bold shadow pointer-events-none";
        const gList = Array.isArray(item.gallery) && item.gallery.length > 1 ? item.gallery : null;
        zoomHint.textContent = gList ? `🔍 1/${gList.length}` : "🔍 Enlarge";
        imgBox.appendChild(zoomHint);
        imgCol.appendChild(imgBox);

        if (gList) {
          const thumbStrip = document.createElement("div");
          thumbStrip.className = "flex items-center justify-center gap-1.5 flex-wrap max-w-[164px]";
          const thumbBtns = [];
          gList.forEach((gSlide, gIdx) => {
            const tBtn = document.createElement("button");
            tBtn.type = "button";
            tBtn.title = gSlide.caption || `Image ${gIdx + 1}`;
            tBtn.className = `w-10 h-10 rounded-lg overflow-hidden border-2 transition p-0.5 bg-white ${gIdx === 0 ? "border-teal-500 ring-1 ring-teal-400" : "border-slate-200 dark:border-slate-700 opacity-75 hover:opacity-100"}`;
            const tImg = document.createElement("img");
            tImg.className = "w-full h-full object-cover rounded";
            applyGenericItemImage(tImg, item, mod, gIdx, true);
            tBtn.appendChild(tImg);
            tBtn.onclick = (e) => {
              e.stopPropagation();
              activeSlideIdx = gIdx;
              applyGenericItemImage(bigImg, item, mod, gIdx, true);
              zoomHint.textContent = `🔍 ${gIdx + 1}/${gList.length}`;
              thumbBtns.forEach((b, bIdx) => {
                b.className = `w-10 h-10 rounded-lg overflow-hidden border-2 transition p-0.5 bg-white ${bIdx === gIdx ? "border-teal-500 ring-1 ring-teal-400" : "border-slate-200 dark:border-slate-700 opacity-75 hover:opacity-100"}`;
              });
            };
            thumbBtns.push(tBtn);
            thumbStrip.appendChild(tBtn);
          });
          imgCol.appendChild(thumbStrip);
        }

        contentRow.appendChild(imgCol);
      }

      const infoCol = document.createElement("div");
      infoCol.className = "flex-1 space-y-2 w-full";
      const ll = getItemLatLon(item);
      const tagsHtml = [
        item.designated ? `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 font-bold">📅 ${escapeHtml(item.designated)}</span>` : "",
        item.areaLabel ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 font-bold">📐 ${escapeHtml(item.areaLabel)}</span>` : "",
        item.macroDivision ? `<span class="px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-bold">🗾 ${escapeHtml(item.macroDivision)}</span>` : "",
        item.coast ? `<span class="px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-bold">🧭 ${escapeHtml(item.coast)}</span>` : "",
        item.draftM ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 font-bold">📐 Draft: ${escapeHtml(item.draftM)}</span>` : "",
        item.cargoFY26 ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold">📦 ${escapeHtml(item.cargoFY26)}</span>` : "",
        !item.designated && item.year ? `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">📅 ${escapeHtml(String(item.year))}</span>` : "",
        item.siteType ? `<span class="px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-bold">🏛️ ${escapeHtml(item.siteType)}</span>` : "",
        item.dynasty ? `<span class="px-2 py-0.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 font-bold">👑 ${escapeHtml(item.dynasty)}</span>` : "",
        item.heightM ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">📏 ${escapeHtml(item.heightM)}</span>` : "",
        item.capacity ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold">⚡ ${escapeHtml(item.capacity)}</span>` : "",
        item.origin ? `<span class="px-2 py-0.5 rounded-lg ${item.originCountry && item.originCountry !== "India" ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300" : "bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300"} font-bold">⛲ ${escapeHtml(item.originCountry && item.originCountry !== "India" ? item.originCountry : "India Origin")}</span>` : "",
        item.drainageType ? `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">➔ ${escapeHtml(item.drainageType)}</span>` : "",
        item.rigvedicName ? `<span class="px-2 py-0.5 rounded-lg bg-orange-50 dark:bg-orange-950/50 text-orange-800 dark:text-orange-300 font-bold">📜 Rigvedic: ${escapeHtml(item.rigvedicName)}</span>` : "",
        item.nationalWaterway ? `<span class="px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 font-bold">🚢 ${escapeHtml(item.nationalWaterway)}</span>` : "",
        item.sizeClass === "small" ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">💧 Small / Minor River</span>` : "",
        item.lengthKm ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">📏 ${escapeHtml(typeof item.lengthKm === "number" ? `${item.lengthKm} km` : item.lengthKm)}</span>` : "",
        item.elevation ? `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">⛰️ ${escapeHtml(item.elevation)}</span>` : "",
        item.extent ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">📐 ${escapeHtml(item.extent)}</span>` : "",
        item.width ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-bold">📏 ${escapeHtml(item.width)}</span>` : "",
        item.waterBody ? `<span class="px-2 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 font-bold">🌊 ${escapeHtml(item.waterBody)}</span>` : "",
        item.basin ? `<span class="px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 font-bold">💧 ${escapeHtml(item.basin)}</span>` : "",
        item.guardingForce ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold">🛡️ ${escapeHtml(item.guardingForce)}</span>` : "",
        item.swachhTag ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold">✨ ${escapeHtml(item.swachhTag)}</span>` : "",
        item.unescoTag ? `<span class="px-2 py-0.5 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-300 font-bold">🏛️ ${escapeHtml(item.unescoTag)}</span>` : "",
        item.metroPop ? `<span class="px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 font-bold">👥 ${escapeHtml(item.metroPop)}</span>` : "",
        item.status ? `<span class="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">⚖️ ${escapeHtml(item.status)}</span>` : "",
        item.region ? `<span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold">🗺️ ${escapeHtml(item.region)}</span>` : "",
        item.river ? `<span class="px-2 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 font-bold">🌊 ${escapeHtml(item.river)}</span>` : "",
        ll ? `<span class="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold">📍 ${ll.lat.toFixed(2)}°N, ${ll.lon.toFixed(2)}°E</span>` : ""
      ].filter(Boolean).join("");

      const routeLegendHtml = Array.isArray(item.routePaths) && item.routePaths.length
        ? `<div class="flex flex-wrap items-center gap-1.5 pt-0.5"><span class="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Map Routes:</span>${item.routePaths.map((rp) => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-200"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${escapeHtml(rp.color || "#0284C7")}"></span>${escapeHtml(rp.name || "Branch")}</span>`).join("")}</div>`
        : "";

      const extraDetailsHtml = [
        item.species ? `<p class="text-emerald-900 dark:text-emerald-200 bg-emerald-50/75 dark:bg-emerald-950/30 px-2.5 py-1.5 rounded-xl border border-emerald-200/70 dark:border-emerald-800/50"><strong>🐾 Famous Fauna / Birds:</strong> ${escapeHtml(item.species)}</p>` : "",
        item.riversMeeting ? `<p class="text-slate-700 dark:text-slate-200"><strong>🔱 Rivers Meeting:</strong> ${escapeHtml(item.riversMeeting)}${item.resultingRiver ? ` <span class="text-teal-700 dark:text-teal-300 font-bold">➔ ${escapeHtml(item.resultingRiver)}</span>` : ""}</p>` : "",
        item.recentUpdate ? `<p class="text-amber-800 dark:text-amber-200 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-1.5 rounded-xl border border-amber-200/70 dark:border-amber-800/50"><strong>🆕 2024–26 Update:</strong> ${escapeHtml(item.recentUpdate)}</p>` : "",
        routeLegendHtml,
        item.harborType ? `<p class="text-slate-700 dark:text-slate-200"><strong>⚓ Harbour Type:</strong> ${escapeHtml(item.harborType)}</p>` : "",
        item.authority ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏛️ Port Authority / Board:</strong> ${escapeHtml(item.authority)}</p>` : "",
        item.specialty ? `<p class="text-slate-700 dark:text-slate-200"><strong>🚢 Specialty Cargo / Role:</strong> ${escapeHtml(item.specialty)}</p>` : "",
        item.damType ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏗️ Structure Type:</strong> ${escapeHtml(item.damType)}</p>` : "",
        item.statesBenefited ? `<p class="text-slate-700 dark:text-slate-200"><strong>🗺️ States Benefited:</strong> ${escapeHtml(item.statesBenefited)}</p>` : "",
        item.nickname ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏷️ Epithet / Known As:</strong> ${escapeHtml(item.nickname)}</p>` : "",
        item.corridorTag ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏭 Strategic / Corridor Hub:</strong> ${escapeHtml(item.corridorTag)}</p>` : "",
        item.highestPeak ? `<p class="text-slate-700 dark:text-slate-200"><strong>⛰️ Highest Peak:</strong> ${escapeHtml(item.highestPeak)}</p>` : "",
        item.rockType ? `<p class="text-slate-700 dark:text-slate-200"><strong>🪨 Geology / Rocks:</strong> ${escapeHtml(item.rockType)}</p>` : "",
        item.rivers ? `<p class="text-slate-700 dark:text-slate-200"><strong>🌊 Key Rivers:</strong> ${escapeHtml(item.rivers)}</p>` : "",
        item.formation ? `<p class="text-slate-700 dark:text-slate-200"><strong>🪨 Formation:</strong> ${escapeHtml(item.formation)}</p>` : "",
        item.keyFeatures ? `<p class="text-slate-700 dark:text-slate-200"><strong>✨ Key Features:</strong> ${escapeHtml(item.keyFeatures)}</p>` : "",
        item.district ? `<p class="text-slate-700 dark:text-slate-200"><strong>📍 District:</strong> ${escapeHtml(item.district)}</p>` : "",
        item.range ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏔️ Mountain Range:</strong> ${escapeHtml(item.range)}</p>` : "",
        item.oldNumber ? `<p class="text-slate-700 dark:text-slate-200"><strong>🪧 Former / Designation:</strong> ${escapeHtml(item.oldNumber)}</p>` : "",
        item.status && Array.isArray(item.districts) ? `<p class="text-slate-700 dark:text-slate-200"><strong>🚧 Status:</strong> ${escapeHtml(item.status)}</p>` : "",
        item.origin ? `<p class="text-slate-700 dark:text-slate-200"><strong>⛲ Starting Point (Origin):</strong> ${escapeHtml(item.origin)}${Array.isArray(item.originCoords) ? ` <span class="text-slate-500">(${item.originCoords[1].toFixed(2)}°N, ${item.originCoords[0].toFixed(2)}°E)</span>` : ""}</p>` : "",
        item.mouth ? `<p class="text-slate-700 dark:text-slate-200"><strong>➔ Mouth / Confluence:</strong> ${escapeHtml(item.mouth)}</p>` : "",
        item.tributariesLeft ? `<p class="text-slate-700 dark:text-slate-200"><strong>⬅️ Left-Bank Tributaries:</strong> ${escapeHtml(item.tributariesLeft)}</p>` : "",
        item.tributariesRight ? `<p class="text-slate-700 dark:text-slate-200"><strong>➡️ Right-Bank Tributaries:</strong> ${escapeHtml(item.tributariesRight)}</p>` : "",
        item.majorDams ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏗️ Major Dams / Projects:</strong> ${escapeHtml(item.majorDams)}</p>` : "",
        item.protectedAreas ? `<p class="text-emerald-800 dark:text-emerald-200"><strong>🌿 NPs / TRs / Ramsar:</strong> ${escapeHtml(item.protectedAreas)}</p>` : "",
        item.citiesOnBank ? `<p class="text-slate-700 dark:text-slate-200"><strong>🏙️ Key Cities / Sites on Bank:</strong> ${escapeHtml(item.citiesOnBank)}</p>` : "",
        item.waterDispute ? `<p class="text-rose-700 dark:text-rose-300 bg-rose-50/75 dark:bg-rose-950/30 px-2.5 py-1.5 rounded-xl border border-rose-200/70 dark:border-rose-800/50"><strong>⚖️ Treaty / Dispute:</strong> ${escapeHtml(item.waterDispute)}</p>` : "",
        Array.isArray(item.districts) && item.districts.length
          ? `<div class="space-y-1 pt-0.5"><p class="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">📍 Exact Districts Passed Through (${item.districts.length} • Ordered):</p><div class="flex flex-wrap gap-1">${item.districts.map((d, i) => `<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200">${i + 1}. ${escapeHtml(d)}</span>`).join("")}</div></div>`
          : "",
        item.drawnBy ? `<p class="text-slate-700 dark:text-slate-200"><strong>✍️ Drawn / Signed By:</strong> ${escapeHtml(item.drawnBy)}</p>` : "",
        item.statesCrossed ? `<p class="text-slate-700 dark:text-slate-200"><strong>🗺️ States / UTs:</strong> ${escapeHtml(item.statesCrossed)}</p>` : "",
        item.separates ? `<p class="text-slate-700 dark:text-slate-200"><strong>🧭 Separates:</strong> ${escapeHtml(item.separates)}</p>` : "",
        item.connects ? `<p class="text-slate-700 dark:text-slate-200"><strong>🔗 Connects:</strong> ${escapeHtml(item.connects)}</p>` : ""
      ].filter(Boolean).join("");

      infoCol.innerHTML = `
        ${tagsHtml ? `<div class="flex flex-wrap gap-1.5">${tagsHtml}</div>` : ""}
        ${extraDetailsHtml}
        ${item.fact ? `<p class="text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(item.fact)}</p>` : ""}
        ${item.upscNote ? `<p class="text-slate-700 dark:text-slate-200 bg-teal-50/70 dark:bg-teal-950/30 p-2.5 rounded-xl border border-teal-200/70 dark:border-teal-800/60"><strong>🎯 UPSC Pointer:</strong> ${escapeHtml(item.upscNote)}</p>` : ""}
      `;

      const actionRow = document.createElement("div");
      actionRow.className = "flex justify-end pt-1";
      const locateBtn = document.createElement("button");
      locateBtn.type = "button";
      locateBtn.className = "px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 transition";
      locateBtn.textContent = "🗺️ Locate on Map";
      locateBtn.onclick = () => locateGenericItemOnMap(mod.id, item.id);
      actionRow.appendChild(locateBtn);
      infoCol.appendChild(actionRow);

      contentRow.appendChild(infoCol);
      body.appendChild(contentRow);
      card.appendChild(body);
    }

    return card;
  };

  if (mod.id === "dams" && genericListFilter === "all_minor" && !query) {
    const groups = [
      { title: "🏛️ Telangana Minor & Medium Projects", badge: "Priority Focus", list: filtered.filter((x) => x.category === "Telangana Minor & Medium") },
      { title: "🌴 Minor & Medium — South & West States", badge: "AP • KA • KL • TN • MH • RJ", list: filtered.filter((x) => x.category === "Minor & Medium (South & West)") },
      { title: "🌳 Minor & Medium — Central, East, North & NE", badge: "MP • CG • OD • JH • UP • NL", list: filtered.filter((x) => x.category === "Minor & Medium (Central, East & NE)") }
    ];
    groups.forEach((g) => {
      if (!g.list.length) return;
      const gWrap = document.createElement("div");
      gWrap.className = "space-y-2";
      gWrap.innerHTML = `
        <div class="flex items-center justify-between px-1 pt-1">
          <h3 class="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">${g.title} (${g.list.length})</h3>
          <span class="px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-[10px] font-extrabold text-slate-600 dark:text-slate-300">${g.badge}</span>
        </div>
      `;
      g.list.forEach((item) => gWrap.appendChild(renderGenericCard(item)));
      container.appendChild(gWrap);
    });
    return;
  }

  if (mod.id === "sea_ports" && genericListFilter === "all_minor" && !query) {
    const groups = [
      { title: "⛵ Minor & Non-Major — West Coast States", badge: "GJ • MH • GA • KA • KL", list: filtered.filter((x) => x.category === "Minor Ports — West Coast") },
      { title: "🚢 Minor & Non-Major — East Coast States", badge: "TN • AP • OD • WB", list: filtered.filter((x) => x.category === "Minor Ports — East Coast") },
      { title: "🏛️ Minor & Non-Major — Coastal & Island UTs", badge: "PY • DD • LD • A&N", list: filtered.filter((x) => x.category === "Minor Ports — Islands & UTs") }
    ];
    groups.forEach((g) => {
      if (!g.list.length) return;
      const gWrap = document.createElement("div");
      gWrap.className = "space-y-2";
      gWrap.innerHTML = `
        <div class="flex items-center justify-between px-1 pt-1">
          <h3 class="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">${g.title} (${g.list.length})</h3>
          <span class="px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-[10px] font-extrabold text-slate-600 dark:text-slate-300">${g.badge}</span>
        </div>
      `;
      g.list.forEach((item) => gWrap.appendChild(renderGenericCard(item)));
      container.appendChild(gWrap);
    });
    return;
  }

  filtered.forEach((item) => container.appendChild(renderGenericCard(item)));
}

// =========================================================================
// STUDY MODE OVERLAY FILTERS (STATES, CAPITALS, TRIBES)
// =========================================================================
let activeStatesStudyFilter = "all";
let activeCapitalsStudyFilter = "all";
let activeTribesStudyFilter = "all";

function applyStatesStudyFilter(filterKey, skipReset = false) {
  activeStatesStudyFilter = filterKey || "all";
  document.querySelectorAll(".st-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-stfilter") === filterKey;
    btn.className = active
      ? "st-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-teal-600 text-white"
      : "st-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
  });

  if (!skipReset) resetAllMapHighlights();
  if (filterKey === "all") return;

  const tropicEl = document.getElementById("tropicCancerPath");
  const istEl = document.getElementById("istMeridianPath");

  if (filterKey === "tropic" && tropicEl) {
    tropicEl.setAttribute("stroke", "#F59E0B");
    tropicEl.setAttribute("stroke-width", "2.4");
  }
  if (filterKey === "ist" && istEl) {
    istEl.setAttribute("stroke", "#0D9488");
    istEl.setAttribute("stroke-width", "2.4");
  }

  STATES_META.forEach((st) => {
    let match = false;
    let color = "#0D9488";
    if (filterKey === "tropic" && st.tropic) { match = true; color = "#F59E0B"; }
    if (filterKey === "ist" && st.ist) { match = true; color = "#0D9488"; }
    if (filterKey === "coastal" && st.coastal && st.type === "State") { match = true; color = "#0284C7"; }
    if (filterKey === "intl" && st.intlBorders && st.intlBorders.length > 0) { match = true; color = "#E11D48"; }
    if (filterKey === "ut_leg" && st.utLegislature) { match = true; color = "#7C3AED"; }
    if (match) highlightFeatureOnMap("states", st, color, false);
  });
}

function applyCapitalsStudyFilter(filterKey, skipReset = false) {
  activeCapitalsStudyFilter = filterKey || "all";
  document.querySelectorAll(".cap-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-capfilter") === filterKey;
    btn.className = active
      ? "cap-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-amber-600 text-white"
      : "cap-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
  });

  if (!skipReset) resetAllMapHighlights();
  if (filterKey === "all") return;

  if (filterKey === "tropic") {
    const tropicEl = document.getElementById("tropicCancerPath");
    if (tropicEl) { tropicEl.setAttribute("stroke", "#F59E0B"); tropicEl.setAttribute("stroke-width", "2.4"); }
  }

  CAPITALS_DATA.forEach((cap) => {
    let match = false;
    if (filterKey === "dual" && cap.dual) match = true;
    if (filterKey === "diff_hc" && cap.diffJudicial) match = true;
    if (filterKey === "recent" && cap.recentChange) match = true;
    if (filterKey === "tropic" && cap.nearTropic) match = true;
    if (filterKey === "shared" && cap.sharedCapital) match = true;
    if (match) {
      const st = STATES_META.find((s) => s.id === cap.stateId);
      if (st) highlightFeatureOnMap("states", st, "#F59E0B", false);
    }
  });
}

function applyTribesStudyFilter(filterKey) {
  activeTribesStudyFilter = filterKey || "all";
  document.querySelectorAll(".tr-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-trfilter") === filterKey;
    btn.className = active
      ? "tr-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-rose-600 text-white"
      : "tr-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
  });

  TRIBES_DATA.forEach((tr) => {
    const el = document.getElementById(`shape_${tr.id}`);
    if (!el) return;
    let show = true;
    if (filterKey === "pvtg") show = tr.isPVTG;
    if (filterKey === "news") show = tr.inNews;
    if (filterKey === "an") show = tr.stateId === "AN";
    if (filterKey === "fra") show = tr.fraHabitat;
    if (filterKey === "sixth") show = tr.sixthSchedule;
    el.style.display = show ? "" : "none";
    el.style.opacity = show ? "1" : "0";
    el.style.pointerEvents = show ? "auto" : "none";
  });
}

function renderDistrictsStudyFilterBar() {
  const bar = document.getElementById("districtsStudyFilterBar");
  if (!bar) return;
  bar.innerHTML = "";

  // Quick Region Pills
  const quickRegs = [
    { id: "north", label: "🧭 North" },
    { id: "south", label: "🌴 South" },
    { id: "north_east", label: "🏔️ North-East" },
    { id: "west", label: "🏜️ West" },
    { id: "east", label: "🌅 East" },
    { id: "central", label: "🌳 Central" }
  ];
  const activeRegionId = detectMatchingDistrictRegion(selectedDistrictStateIds);

  quickRegs.forEach((r) => {
    const active = activeRegionId === r.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = active
      ? "px-2.5 py-1 rounded-full text-xs font-extrabold bg-indigo-600 text-white shadow-xs transition"
      : "px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition";
    btn.textContent = r.label;
    btn.onclick = () => switchDistrictsStudyRegion(r.id);
    bar.appendChild(btn);
  });

  // Compact State Jump Select
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Select state or UT");
  select.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-slate-800 dark:text-slate-100 focus:outline-none";
  const multiOpt = document.createElement("option");
  multiOpt.value = "__multi__";
  multiOpt.textContent = selectedDistrictStateIds.size > 1 ? `Showing: ${getDistrictQuizScopeLabel()}` : "Jump to State...";
  select.appendChild(multiOpt);

  [...STATES_META].sort((a, b) => a.name.localeCompare(b.name)).forEach((st) => {
    const opt = document.createElement("option");
    opt.value = st.id;
    opt.textContent = `${st.name} (${DISTRICT_MAPPED_COUNTS[st.id] || 0})`;
    if (selectedDistrictStateIds.size === 1 && selectedDistrictStateIds.has(st.id)) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });
  select.onchange = () => {
    if (select.value && select.value !== "__multi__") {
      switchDistrictsStudyState(select.value);
    }
  };
  bar.appendChild(select);
  bar.classList.remove("hidden");
}

async function switchDistrictsStudyState(stateId) {
  const st = STATES_META.find((s) => s.id === stateId);
  if (!st) return;
  activeDistrictState = st;
  selectedDistrictStateIds = new Set([st.id]);
  currentSession.scope = "custom";
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  await startModuleStudy();
}

async function switchDistrictsStudyRegion(regionId) {
  const reg = typeof getDistrictRegionById === "function" ? getDistrictRegionById(regionId) : null;
  if (!reg) return;
  selectedDistrictStateIds = new Set(reg.stateIds);
  const first = STATES_META.find((s) => s.id === reg.stateIds[0]);
  if (first) activeDistrictState = first;
  currentSession.scope = regionId;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  await startModuleStudy();
}

function ensureGenericStudyFilterBar() {
  let bar = document.getElementById("genericStudyFilterBar");
  if (bar) return bar;
  bar = document.createElement("div");
  bar.id = "genericStudyFilterBar";
  bar.className = "hidden flex flex-wrap gap-1.5 pt-1";
  const anchor = document.getElementById("atlasLayerBar") || document.getElementById("tribesStudyFilterBar");
  if (anchor && anchor.parentNode) {
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
  }
  return bar;
}

function updatePhysioSourceToggleUI(source) {
  const src = source === "nbss" ? "nbss" : "wii";
  document.querySelectorAll(".physio-src-btn").forEach((btn) => {
    const active = btn.getAttribute("data-physiosrc") === src;
    btn.className = active
      ? "physio-src-btn px-2.5 py-1 rounded-full text-xs font-extrabold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs"
      : "physio-src-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
  });
  document.querySelectorAll(".gen-filter-btn").forEach((btn) => {
    btn.classList.toggle("hidden", src === "nbss");
  });
  const noteEl = document.getElementById("physioSourceNote");
  if (noteEl) {
    noteEl.textContent = src === "nbss"
      ? "Showing ICAR-NBSS&LUP 20 Agro-Ecological / Physiographic Regions (CC-BY-4.0) — tap any region"
      : "Showing WII / MoEFCC 26 Official Provinces (CC-BY-4.0) — tap any region or pin";
  }
}

function renderGenericStudyFilterBar(mod) {
  if (!mod || !Array.isArray(mod.studyFilters) || !mod.studyFilters.length) return;
  const bar = ensureGenericStudyFilterBar();
  const items = getGenericModuleData(mod);
  bar.innerHTML = "";

  if (mod.id === "physiographic") {
    const srcWrap = document.createElement("div");
    srcWrap.className = "flex flex-wrap items-center gap-1.5 w-full pb-1";
    [
      { key: "wii", label: "🗺️ WII Official (26)" },
      { key: "nbss", label: "🌾 ICAR-NBSS (20)" }
    ].forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "physio-src-btn";
      btn.setAttribute("data-physiosrc", s.key);
      btn.textContent = s.label;
      btn.onclick = () => {
        if (typeof switchPhysiographicSource === "function") switchPhysiographicSource(s.key);
      };
      srcWrap.appendChild(btn);
    });
    const note = document.createElement("span");
    note.id = "physioSourceNote";
    note.className = "text-[11px] font-semibold text-slate-500 dark:text-slate-400 pl-1";
    srcWrap.appendChild(note);
    bar.appendChild(srcWrap);
  }

  const pills = [{ key: "all", label: `All (${items.length})` }, ...mod.studyFilters];
  pills.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-genfilter", p.key);
    btn.className = "gen-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
    btn.textContent = p.label;
    btn.onclick = () => applyGenericStudyFilter(mod.id, p.key);
    bar.appendChild(btn);
  });

  bar.classList.remove("hidden");
  if (mod.id === "physiographic") {
    const curSrc = typeof activePhysioSource !== "undefined" ? activePhysioSource : "wii";
    updatePhysioSourceToggleUI(curSrc);
    if (curSrc === "wii") applyGenericStudyFilter(mod.id, "all");
  } else {
    applyGenericStudyFilter(mod.id, "all");
  }
}

const activeGenericStudyFilterByModule = {};

function applyGenericStudyFilter(moduleId, filterKey) {
  const mod = getModuleConfig(moduleId);
  if (!mod) return;
  activeGenericStudyFilterByModule[moduleId] = filterKey || "all";
  document.querySelectorAll(".gen-filter-btn").forEach((btn) => {
    const active = btn.getAttribute("data-genfilter") === filterKey;
    btn.className = active
      ? "gen-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-teal-600 text-white"
      : "gen-filter-btn px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
  });

  const filterObj = filterKey === "all"
    ? null
    : (mod.studyFilters || []).find((f) => f.key === filterKey);

  getGenericModuleData(mod).forEach((item) => {
    const show = !filterObj || matchesGenericFilter(item, filterObj);
    const isLinearCorridor = (moduleId === "industrial_corridors" || moduleId === "national_highways") && !item.isFlagshipHub;
    const el = document.getElementById(`shape_${item.id}`);
    if (el) {
      el.style.display = (show && !isLinearCorridor) ? "" : "none";
      el.style.opacity = (show && !isLinearCorridor) ? "1" : "0";
      el.style.pointerEvents = (show && !isLinearCorridor) ? "auto" : "none";
    }
    document.querySelectorAll(`.generic-pin-hit[data-item-id="${item.id}"]`).forEach((hc) => {
      hc.style.display = (show && !isLinearCorridor) ? "" : "none";
      hc.style.pointerEvents = (show && !isLinearCorridor) ? "all" : "none";
    });
    document.querySelectorAll(`.generic-boundary-line[data-item-id="${item.id}"]`).forEach((ln) => {
      const hasOwnPoly = Array.isArray(item.polyCoords) && item.polyCoords.length > 0;
      ln.style.display = show ? "" : "none";
      ln.style.opacity = show ? (ln.getAttribute("data-default-opacity") || (hasOwnPoly ? "0.62" : "0.85")) : "0";
      ln.style.pointerEvents = "none";
    });
    document.querySelectorAll(`.generic-route-halo[data-item-id="${item.id}"], .generic-route-node[data-item-id="${item.id}"]`).forEach((el2) => {
      el2.style.display = show ? "" : "none";
      const defOp = el2.getAttribute("data-default-opacity");
      el2.style.opacity = show ? (defOp !== null ? defOp : "") : "0";
      if (el2.classList.contains("river-mouth-dot")) el2.style.pointerEvents = "none";
    });
    document.querySelectorAll(`.generic-hit-line[data-item-id="${item.id}"]`).forEach((hl) => {
      hl.style.display = show ? "" : "none";
      hl.style.pointerEvents = show ? "stroke" : "none";
    });
    document.querySelectorAll(`.generic-region-poly[data-item-id="${item.id}"]`).forEach((poly) => {
      poly.style.display = show ? "" : "none";
      poly.style.opacity = show ? "1" : "0";
      poly.style.pointerEvents = show ? "auto" : "none";
    });
  });
}

// =========================================================================
// STUDY BOTTOM SHEET & LIGHTBOX
// =========================================================================
function openBottomSheet(category, item) {
  const badgeMap = {
    states: item.type === "UT" ? "UNION TERRITORY" : "INDIAN STATE",
    capitals_quiz: "CAPITAL & HIGH COURT",
    emblems: item.type === "UT" ? "UT OFFICIAL EMBLEM" : "STATE OFFICIAL EMBLEM",
    tribes_pvtg: item.isPVTG ? "🔴 OFFICIAL PVTG" : "🟡 SCHEDULED TRIBE (NON-PVTG)",
    districts: "ADMINISTRATIVE DISTRICT",
    rivers: "RIVER & TRIBUTARY",
    mountains: item.type === "peak" ? "MOUNTAIN PEAK" : "MOUNTAIN RANGE",
    lakes: item.isRamsar ? "RAMSAR LAKE / WETLAND" : "LAKE / WETLAND",
    reserves: item.ntcaNo ? `NTCA TIGER RESERVE #${item.ntcaNo}` : "TIGER RESERVE"
  };

  const emblemBox = document.getElementById("sheetEmblemBox");
  const quickTags = document.getElementById("sheetQuickTags");
  const viewMoreWrap = document.getElementById("sheetViewMoreWrap");
  const fullDetailsEl = document.getElementById("sheetFullDetails");
  const viewMoreBtn = document.getElementById("sheetViewMoreBtn");

  const sheetGalleryBadge = document.getElementById("sheetGalleryBadge");
  if (sheetGalleryBadge) sheetGalleryBadge.classList.add("hidden");
  emblemBox.classList.add("hidden");
  quickTags.classList.add("hidden");
  viewMoreWrap.classList.add("hidden");
  fullDetailsEl.classList.add("hidden");
  currentSheetEmblem = null;
  currentSheetGenericItem = null;

  let title = item.name || item.stateName || "";
  let subtitle = "";
  let resolvedBadge = badgeMap[category] || "ATLAS FEATURE";

  if (category === "states") {
    subtitle = `Capital: ${item.capital} • ${item.region} India`;
    const emb = typeof getEmblemByStateId === "function" ? getEmblemByStateId(item.id) : null;
    if (emb) {
      currentSheetEmblem = emb;
      emblemBox.classList.remove("hidden");
      applyEmblemImage(document.getElementById("sheetEmblemImg"), emb);
    }
    quickTags.innerHTML = `
      <span class="px-2 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-extrabold">📅 ${escapeHtml(item.formed)}</span>
      <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">📐 ${item.areaKm2.toLocaleString()} km² (#${item.areaRank || "—"})</span>
      ${item.pop2011 ? `<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-bold">👥 ${escapeHtml(item.pop2011)} • Lit ${item.literacy}%</span>` : ""}
      <span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">🗳️ LS ${item.lokSabha} • RS ${item.rajyaSabha}</span>
      <span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">🌾 ${item.ramsarCount || 0} Ramsar • 🐅 ${item.tigerReserveCount || 0} TR</span>
      ${item.tropic ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">☀️ Tropic</span>` : ""}
      ${item.ist ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">🧭 IST 82°30'E</span>` : ""}
      ${item.intlBorders && item.intlBorders.length ? `<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold">🚧 ${item.intlBorders.join(", ")}</span>` : ""}
    `;
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = item.upscNote || item.fact;
    const crossList = typeof getStateCrossModuleSummary === "function" ? getStateCrossModuleSummary(item.id) : [];
    const crossHtml = crossList.length
      ? `<div class="pt-1.5 space-y-1"><div class="text-[10px] font-black uppercase tracking-wider text-teal-700 dark:text-teal-300">🧭 State 360° Across Active Atlas Modules (Tap to Open)</div><div class="flex flex-wrap gap-1.5">${crossList.map((c) => `<button type="button" onclick="jumpToModuleDirectory('${escapeHtml(c.id)}')" class="px-2 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/70 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 text-[10px] font-extrabold transition">${escapeHtml(c.icon)} ${c.count} ${escapeHtml(c.label)}</button>`).join("")}</div></div>`
      : "";
    fullDetailsEl.innerHTML = `
      <p><strong>Demographics (2011):</strong> Density ${item.density}/km² • Sex Ratio ${item.sexRatio}/1000 • Literacy ${item.literacy}%</p>
      <p><strong>Languages &amp; Polity:</strong> ${escapeHtml(item.officialLanguages || "—")} • Assembly: ${escapeHtml(String(item.assemblySeats))} • ${escapeHtml(item.specialProvision || "None")}</p>
      <p><strong>State Symbols:</strong> 🐾 ${escapeHtml(item.stateAnimal || "—")} • 🐦 ${escapeHtml(item.stateBird || "—")} • 🌸 ${escapeHtml(item.stateFlower || "—")} • 🌳 ${escapeHtml(item.stateTree || "—")}</p>
      ${crossHtml}
    `;
    viewMoreBtn.innerHTML = "<span>View Merged State Details</span><span>▾</span>";
    viewMoreWrap.classList.remove("hidden");
  } else if (category === "capitals_quiz") {
    title = `${item.capital} (${item.stateName})`;
    subtitle = `High Court: ${item.highCourt}`;
    if (item.localImg) {
      const hcMod = { title: "Capitals & High Courts", pinColor: "#D97706" };
      const hcObj = { name: item.hcCaption || item.highCourt, state: item.stateName, localImg: item.localImg, fact: item.upscNote };
      currentSheetGenericItem = { item: hcObj, mod: hcMod };
      emblemBox.classList.remove("hidden");
      applyGenericItemImage(document.getElementById("sheetEmblemImg"), hcObj, hcMod, 0, true);
    }
    quickTags.innerHTML = `
      <span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">📍 ${item.lat.toFixed(2)}°N, ${item.lon.toFixed(2)}°E</span>
      <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">Secondary: ${item.secondaryCapital}</span>
    `;
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = `${item.geo}. ${item.upscNote}`;
  } else if (category === "tribes_pvtg") {
    subtitle = `${item.state} • ${item.language}`;
    if (item.localImg) {
      const trMod = { title: "Tribes & PVTGs", pinColor: "#E11D48" };
      currentSheetGenericItem = { item, mod: trMod };
      emblemBox.classList.remove("hidden");
      applyGenericItemImage(document.getElementById("sheetEmblemImg"), item, trMod, 0, true);
    }
    quickTags.innerHTML = `
      <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">🗺️ ${item.region}</span>
      ${trTag(item.fraHabitat, "🌳 FRA Habitat Rights", "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300")}
      ${trTag(item.sixthSchedule, "📜 6th Schedule", "bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300")}
      ${trTag(item.inNews, "📰 In News", "bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300")}
    `;
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = `${item.fact} — 🎯 ${item.upscNote}`;
  } else if (category === "emblems") {
    currentSheetEmblem = item;
    subtitle = `Adopted / In Use: ${item.year}`;
    emblemBox.classList.remove("hidden");
    applyEmblemImage(document.getElementById("sheetEmblemImg"), item);
    quickTags.innerHTML = `
      <span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">📅 ${item.year}</span>
      <span class="px-2 py-0.5 rounded-lg bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 text-[10px] font-extrabold">🎨 ${item.designer}</span>
      <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">🔑 ${item.keySymbols}</span>
    `;
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = item.brief;
    fullDetailsEl.innerHTML = `
      <p><strong>Official Motto:</strong> ${item.motto}</p>
      <p>${item.fullDetails}</p>
      <p class="text-[10px] text-slate-400">Reference: NLC Bharat (nlcbharat.org/emblems/)</p>
    `;
    viewMoreBtn.innerHTML = "<span>View More Details</span><span>▾</span>";
    viewMoreWrap.classList.remove("hidden");
  } else if (category === "districts") {
    subtitle = `${item.state}${item.stateRegion ? ` • ${item.stateRegion} India` : ""}`;
    const emb = typeof getEmblemByStateId === "function" && item.stateId ? getEmblemByStateId(item.stateId) : null;
    if (emb) {
      currentSheetEmblem = emb;
      emblemBox.classList.remove("hidden");
      applyEmblemImage(document.getElementById("sheetEmblemImg"), emb);
    }
    const tags = [
      `<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-extrabold">🏛️ ${escapeHtml(item.state)}</span>`,
      item.stateRegion ? `<span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">🗺️ ${escapeHtml(item.stateRegion)}</span>` : "",
      item.dtCode ? `<span class="px-2 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-bold">Code: ${escapeHtml(item.dtCode)}</span>` : "",
      item.mapYear ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">${escapeHtml(item.mapYear)}</span>` : "",
      (typeof item.lat === "number" && typeof item.lon === "number")
        ? `<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-bold">📍 ${item.lat.toFixed(2)}°N, ${item.lon.toFixed(2)}°E</span>`
        : ""
    ].filter(Boolean);
    quickTags.innerHTML = tags.join("");
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = item.fact || "";
    if (item.stateUpscNote) {
      fullDetailsEl.innerHTML = `<p><strong>${escapeHtml(item.state)} Overview:</strong> ${escapeHtml(item.stateUpscNote)}</p>`;
      viewMoreBtn.innerHTML = "<span>View State Overview</span><span>▾</span>";
      viewMoreWrap.classList.remove("hidden");
    }
  } else if (category === "nbss_region") {
    resolvedBadge = `🌾 ${item.officialCode || "ICAR-NBSS&LUP REGION"}`;
    subtitle = item.macroDivision || "ICAR-NBSS&LUP Official Physiographic Map (CC-BY-4.0)";
    const tags = [
      item.officialCode ? `<span class="px-2 py-0.5 rounded-lg bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black">${escapeHtml(item.officialCode)}</span>` : "",
      item.extent ? `<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">📐 ${escapeHtml(item.extent)}</span>` : "",
      `<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">ICAR-NBSS&LUP • CC-BY-4.0</span>`
    ].filter(Boolean);
    quickTags.innerHTML = tags.join("");
    quickTags.classList.remove("hidden");
    document.getElementById("sheetFact").textContent = [item.fact, item.upscNote ? `🎯 ${item.upscNote}` : ""].filter(Boolean).join(" — ");
  } else if (isGenericModule(category)) {
    const mod = getModuleConfig(category);
    resolvedBadge = `${mod.icon ? mod.icon + " " : ""}${item.officialCode ? item.officialCode + " • " : ""}${item.category || mod.title}`.toUpperCase();
    subtitle = [item.state, item.region].filter(Boolean).join(" • ") || mod.subtitle;

    const tags = [];
    if (item.officialCode) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black">${escapeHtml(item.officialCode)}</span>`);
    if (item.category) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-extrabold">${escapeHtml(item.category)}</span>`);
    if (item.siteType) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">🏛️ ${escapeHtml(item.siteType)}</span>`);
    if (item.isFirst1983) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">🏆 First 1983</span>`);
    if (item.isRecent2021_26) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[10px] font-black">🆕 2021–2026</span>`);
    if (item.dynasty) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-[10px] font-bold">👑 ${escapeHtml(item.dynasty)}</span>`);
    if (item.ramsarNo) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black">#${escapeHtml(String(item.ramsarNo))}</span>`);
    if (item.montreuxRecord === "current") tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[10px] font-black">🚨 Montreux Record</span>`);
    if (item.montreuxRecord === "removed") tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-[10px] font-black">✅ Ex-Montreux (2002)</span>`);
    if (item.designated) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-extrabold">📅 ${escapeHtml(item.designated)}</span>`);
    if (item.areaLabel) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">📐 ${escapeHtml(item.areaLabel)}</span>`);
    if (item.prayagOrder) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-sky-600 text-white text-[10px] font-black">🔱 Prayag #${escapeHtml(String(item.prayagOrder))} (N→S)</span>`);
    if (item.isTriveni) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">✨ Triveni / Multi-River</span>`);
    if (item.macroDivision) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-[10px] font-bold">🗾 ${escapeHtml(item.macroDivision)}</span>`);
    if (item.glofRisk) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">⚠️ GLOF Watch</span>`);
    if (item.disputedOrIwt) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">⚠️ Dispute/IWT</span>`);
    if (item.recentUpdate) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">🆕 2024–26</span>`);
    if (item.dripProject) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-extrabold">🛡️ DRIP</span>`);
    if (item.isMinorProject) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">🔧 Minor/Med</span>`);
    if (item.isMajor) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-extrabold">⚓ Major</span>`);
    if (item.isMinorPort) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">🔧 Minor/Non-Major</span>`);
    if (item.greenH2Hub) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">⚡ Green H2 Hub</span>`);
    if (item.transshipment) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-[10px] font-extrabold">🔄 Transshipment</span>`);
    if (item.coast) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 text-[10px] font-bold">🧭 ${escapeHtml(item.coast)}</span>`);
    if (item.draftM) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">📐 ${escapeHtml(item.draftM)}</span>`);
    if (item.cargoFY26) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">📦 ${escapeHtml(item.cargoFY26)}</span>`);
    if (!item.designated && item.year) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-extrabold">📅 ${escapeHtml(item.year)}</span>`);
    if (item.heightM) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">📏 ${escapeHtml(item.heightM)}</span>`);
    if (item.capacity) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">⚡ ${escapeHtml(item.capacity)}</span>`);
    if (item.ntcaNo) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">NTCA #${escapeHtml(item.ntcaNo)}</span>`);
    if (item.isFirst9) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">🏆 Original 1973</span>`);
    if (item.isNewRecent) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">🆕 2021–2025</span>`);
    if (item.areaKm2) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">📐 ${escapeHtml(item.areaKm2)} km²${item.coreKm2 ? ` (Core ${escapeHtml(item.coreKm2)})` : ""}</span>`);
    if (item.notifiedYear) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">📅 ${escapeHtml(item.notifiedYear)}</span>`);
    if (item.riverBasin) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-bold">🌊 ${escapeHtml(item.riverBasin)}</span>`);
    if (item.isRamsar) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-extrabold">🌾 Ramsar Site</span>`);
    if (item.lengthKm) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">📏 ${escapeHtml(typeof item.lengthKm === "number" ? `${item.lengthKm} km` : item.lengthKm)}</span>`);
    if (item.origin) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-bold">⛲ ${escapeHtml(item.origin)}</span>`);
    if (item.mouth) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">➔ ${escapeHtml(item.mouth)}</span>`);
    if (item.elevation) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">⛰️ ${escapeHtml(item.elevation)}</span>`);
    if (item.extent) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">📐 ${escapeHtml(item.extent)}</span>`);
    if (item.width) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 text-[10px] font-extrabold">📏 ${escapeHtml(item.width)}</span>`);
    if (item.waterBody) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-bold">🌊 ${escapeHtml(item.waterBody)}</span>`);
    if (item.basin) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-bold">💧 ${escapeHtml(item.basin)}</span>`);
    if (item.guardingForce) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">🛡️ ${escapeHtml(item.guardingForce)}</span>`);
    if (item.swachhTag) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">✨ ${escapeHtml(item.swachhTag)}</span>`);
    if (item.unescoTag) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-[10px] font-extrabold">🏛️ ${escapeHtml(item.unescoTag)}</span>`);
    if (item.metroPop) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">👥 ${escapeHtml(item.metroPop)}</span>`);
    if (item.region) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">🗺️ ${escapeHtml(item.region)}</span>`);
    if (item.river) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[10px] font-bold">🌊 ${escapeHtml(item.river)}</span>`);
    if (item.species) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">🐾 ${escapeHtml(item.species)}</span>`);
    if (item.oldNumber) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">🪧 ${escapeHtml(item.oldNumber)}</span>`);
    if (Array.isArray(item.districts) && item.districts.length) tags.push(`<span class="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-extrabold">📍 ${item.districts.length} Districts</span>`);
    if (Array.isArray(item.routePaths) && item.routePaths.length) {
      item.routePaths.forEach((rp) => {
        tags.push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[10px] font-bold"><span class="w-2 h-2 rounded-full inline-block" style="background:${escapeHtml(rp.color || "#0284C7")}"></span>${escapeHtml(rp.name || "Branch")}</span>`);
      });
    }
    if (tags.length) {
      quickTags.innerHTML = tags.join("");
      quickTags.classList.remove("hidden");
    }

    if (hasItemImage(item)) {
      currentSheetGenericItem = { item, mod };
      emblemBox.classList.remove("hidden");
      applyGenericItemImage(document.getElementById("sheetEmblemImg"), item, mod, 0, true);
      if (sheetGalleryBadge && Array.isArray(item.gallery) && item.gallery.length > 1) {
        sheetGalleryBadge.textContent = `📷 ${item.gallery.length}`;
        sheetGalleryBadge.classList.remove("hidden");
      }
    }

    const factParts = [
      item.rigvedicName ? `📜 Rigvedic: ${item.rigvedicName}` : "",
      item.originCountry && item.originCountry !== "India" ? `🌐 Origin Country: ${item.originCountry}` : "",
      item.tributariesLeft ? `⬅️ Left-bank: ${item.tributariesLeft}` : "",
      item.tributariesRight ? `➡️ Right-bank: ${item.tributariesRight}` : "",
      item.majorDams ? `🏗️ Dams: ${item.majorDams}` : "",
      item.protectedAreas ? `🌿 Protected Areas: ${item.protectedAreas}` : "",
      item.citiesOnBank ? `🏙️ Cities: ${item.citiesOnBank}` : "",
      item.nationalWaterway ? `🚢 ${item.nationalWaterway}` : "",
      item.waterDispute ? `⚖️ ${item.waterDispute}` : "",
      item.riversMeeting ? `🔱 ${item.riversMeeting}${item.resultingRiver ? ` ➔ ${item.resultingRiver}` : ""}` : "",
      item.recentUpdate ? `🆕 ${item.recentUpdate}` : "",
      item.harborType ? `⚓ ${item.harborType}` : "",
      item.authority ? `🏛️ ${item.authority}` : "",
      item.specialty ? `🚢 ${item.specialty}` : "",
      item.damType ? `🏗️ ${item.damType}` : "",
      item.statesBenefited ? `🗺️ Beneficiaries: ${item.statesBenefited}` : "",
      item.nickname ? `🏷️ Known as: ${item.nickname}` : "",
      item.corridorTag ? `🏭 ${item.corridorTag}` : "",
      item.highestPeak ? `⛰️ Highest Peak: ${item.highestPeak}` : "",
      item.rockType ? `🪨 Rocks: ${item.rockType}` : "",
      item.rivers ? `🌊 Rivers: ${item.rivers}` : "",
      item.formation ? `🪨 Formation: ${item.formation}` : "",
      item.keyFeatures ? `✨ Key Features: ${item.keyFeatures}` : "",
      item.district ? `📍 District: ${item.district}` : "",
      item.range ? `🏔️ Range: ${item.range}` : "",
      item.drawnBy ? `✍️ ${item.drawnBy}` : "",
      item.statesCrossed ? `States/UTs: ${item.statesCrossed}` : "",
      item.separates ? `Separates: ${item.separates}` : "",
      item.connects ? `Connects: ${item.connects}` : "",
      item.fact,
      item.upscNote ? `🎯 ${item.upscNote}` : ""
    ].filter(Boolean);
    document.getElementById("sheetFact").textContent = factParts.join(" — ");

    if (Array.isArray(item.districts) && item.districts.length) {
      fullDetailsEl.innerHTML = `
        <div class="space-y-1.5">
          <p class="font-black text-[10px] uppercase tracking-wider text-teal-700 dark:text-teal-300">🛣️ Exact Districts Passed Through (${item.districts.length} • Ordered):</p>
          <div class="flex flex-wrap gap-1">${item.districts.map((d, i) => `<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200">${i + 1}. ${escapeHtml(d)}</span>`).join("")}</div>
          ${item.status ? `<p class="text-[10px] text-slate-500 dark:text-slate-400"><strong>Status:</strong> ${escapeHtml(item.status)} • <strong>Waypoints plotted:</strong> ${Array.isArray(item.nodeCoords) ? item.nodeCoords.length : 0}</p>` : ""}
        </div>
      `;
      viewMoreBtn.innerHTML = `<span>View Exact Districts Passed (${item.districts.length})</span><span>▾</span>`;
      viewMoreWrap.classList.remove("hidden");
    }
  } else {
    if (category === "districts") subtitle = `State / UT: ${item.state}`;
    if (category === "rivers") subtitle = `Origin: ${item.origin} • ${item.region}`;
    if (category === "mountains") subtitle = `Elevation: ${item.elevation} • ${item.region}`;
    if (category === "lakes") subtitle = `${item.type} • ${item.state}`;
    if (category === "reserves") subtitle = `Key Fauna: ${item.species} • ${item.state}`;
    document.getElementById("sheetFact").textContent = item.fact;
  }

  document.getElementById("sheetBadge").textContent = resolvedBadge;
  document.getElementById("sheetTitle").textContent = title;
  document.getElementById("sheetSubtitle").textContent = subtitle;
  setSheetDetailsExpanded(false);
  document.getElementById("studyBottomSheet").classList.remove("hidden");
  armBackGuard();
}

function setSheetDetailsExpanded(expanded) {
  const panel = document.getElementById("sheetDetailsPanel");
  const btn = document.getElementById("sheetDetailsToggleBtn");
  const emblemBox = document.getElementById("sheetEmblemBox");
  const badge = document.getElementById("sheetBadge");
  const title = document.getElementById("sheetTitle");
  const subtitle = document.getElementById("sheetSubtitle");
  const card = document.getElementById("studyBottomSheetCard");

  if (panel) panel.classList.toggle("hidden", !expanded);
  if (btn) {
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    btn.innerHTML = expanded
      ? "<span>Hide Details</span><span>▴</span>"
      : "<span>Show Details</span><span>▾</span>";
  }
  if (emblemBox) {
    emblemBox.classList.toggle("w-14", !expanded);
    emblemBox.classList.toggle("h-14", !expanded);
    emblemBox.classList.toggle("sm:w-16", !expanded);
    emblemBox.classList.toggle("sm:h-16", !expanded);
    emblemBox.classList.toggle("rounded-xl", !expanded);
    emblemBox.classList.toggle("p-1", !expanded);
    emblemBox.classList.toggle("w-24", expanded);
    emblemBox.classList.toggle("h-24", expanded);
    emblemBox.classList.toggle("sm:w-28", expanded);
    emblemBox.classList.toggle("sm:h-28", expanded);
    emblemBox.classList.toggle("rounded-2xl", expanded);
    emblemBox.classList.toggle("p-1.5", expanded);
  }
  if (badge) badge.classList.toggle("truncate", !expanded);
  if (title) title.classList.toggle("truncate", !expanded);
  if (subtitle) subtitle.classList.toggle("truncate", !expanded);
  if (card && !expanded) card.scrollTop = 0;
}

function toggleSheetDetails() {
  const panel = document.getElementById("sheetDetailsPanel");
  if (!panel) return;
  const willExpand = panel.classList.contains("hidden");
  setSheetDetailsExpanded(willExpand);
}

function trTag(cond, text, cls) {
  return cond ? `<span class="px-2 py-0.5 rounded-lg ${cls} text-[10px] font-extrabold">${text}</span>` : "";
}

function toggleSheetViewMore() {
  const fullDetailsEl = document.getElementById("sheetFullDetails");
  const viewMoreBtn = document.getElementById("sheetViewMoreBtn");
  const isHidden = fullDetailsEl.classList.toggle("hidden");
  viewMoreBtn.innerHTML = isHidden ? "<span>View More Details</span><span>▾</span>" : "<span>Show Less</span><span>▴</span>";
}

function closeBottomSheet() {
  setSheetDetailsExpanded(false);
  document.getElementById("studyBottomSheet").classList.add("hidden");
}

// --- Lightbox & APK Modal ---
function openEmblemLightbox(emb, hideName = false) {
  if (!emb) return;
  lightboxGalleryState = null;
  const nav = document.getElementById("lightboxGalleryNav");
  if (nav) nav.classList.add("hidden");
  const modal = document.getElementById("emblemLightboxModal");
  applyEmblemImage(document.getElementById("lightboxEmblemImg"), emb);
  if (hideName) {
    document.getElementById("lightboxEmblemTitle").textContent = "Official State / UT Emblem";
    document.getElementById("lightboxEmblemSubtitle").textContent = "Inspect details closely • Tap outside or ✕ to return to quiz";
    document.getElementById("lightboxEmblemSymbols").textContent = "";
  } else {
    document.getElementById("lightboxEmblemTitle").textContent = emb.name;
    document.getElementById("lightboxEmblemSubtitle").textContent = `Adopted / In Use: ${emb.year}`;
    document.getElementById("lightboxEmblemSymbols").textContent = emb.keySymbols || "";
  }
  modal.classList.remove("hidden");
  armBackGuard();
}

function closeEmblemLightbox() {
  const modal = document.getElementById("emblemLightboxModal");
  if (modal) modal.classList.add("hidden");
}

function openCurrentQuizEmblemLightbox() {
  if (currentSession.moduleId !== "emblems" || currentSession.mode !== "quiz") return;
  const q = currentSession.questions[currentSession.currentIndex];
  if (q) openEmblemLightbox(q, true);
}

function openSheetEmblemLightbox() {
  if (currentSheetEmblem) openEmblemLightbox(currentSheetEmblem, false);
  else if (currentSheetGenericItem) openGenericItemLightbox(currentSheetGenericItem.item, currentSheetGenericItem.mod);
}

function refreshOfflineStoragePanel() {
  if (typeof getOfflineStorageStatus !== "function") return;
  const info = getOfflineStorageStatus();
  const badge = document.getElementById("offlineStorageBadge");
  const statusEl = document.getElementById("offlineStorageStatus");
  if (badge) {
    badge.textContent = info.syncMeta
      ? `${info.syncMeta.cachedFiles} files • ${info.localStorageKeys} keys`
      : `${info.localStorageKeys} localStorage keys`;
  }
  if (statusEl && info.syncMeta) {
    const dt = new Date(info.syncMeta.savedAt).toLocaleString();
    statusEl.textContent = `Offline cache synced (${info.syncMeta.cachedFiles}/${info.syncMeta.totalUrls} assets + ${info.localStorageKeys} localStorage keys) at ${dt}.`;
  }
}

async function runOfflineStorageSync() {
  const btn = document.getElementById("saveOfflineStorageBtn");
  const statusEl = document.getElementById("offlineStorageStatus");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Saving offline assets...";
  }
  try {
    const meta = await warmOfflineBrowserStorage((done, total, saved) => {
      if (btn) btn.textContent = `⏳ Saving ${done}/${total} assets (${saved} cached)...`;
    });
    if (statusEl) {
      statusEl.textContent = `Saved ${meta.cachedFiles}/${meta.totalUrls} offline files + all app preferences & maps into browser storage!`;
    }
    showToast(`💾 Saved ${meta.cachedFiles} assets to local browser storage!`);
  } catch (err) {
    showToast("⚠️ Offline storage sync partially failed.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "💾 Re-Sync Local Browser Storage";
    }
    refreshOfflineStoragePanel();
  }
}

function openApkModal() {
  refreshOfflineStoragePanel();
  document.getElementById("apkModal").classList.remove("hidden");
}
function closeApkModal() { document.getElementById("apkModal").classList.add("hidden"); }
