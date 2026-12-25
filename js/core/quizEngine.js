// =========================================================================
// UNIFIED STUDY ATLAS & MULTI-MODE UPSC QUIZ ENGINE
// =========================================================================
function hideAllStudyBars() {
  ["statesStudyFilterBar", "capitalsStudyFilterBar", "tribesStudyFilterBar", "districtsStudyFilterBar", "atlasLayerBar", "genericStudyFilterBar", "masterQuizMetaBar", "quizFeedbackBar", "quizBottomDock"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
}

function syncQuizBottomDock() {
  const dock = document.getElementById("quizBottomDock");
  if (!dock) return;
  const mcqBox = document.getElementById("mcqOptionsContainer");
  const fbBar = document.getElementById("quizFeedbackBar");
  const hasMcq = mcqBox && !mcqBox.classList.contains("hidden");
  const hasFb = fbBar && !fbBar.classList.contains("hidden");
  dock.classList.toggle("hidden", !(hasMcq || hasFb));
}

const ATLAS_PILL_STYLES = {
  states: "border-teal-400 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200",
  capitals_quiz: "border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200",
  emblems: "border-orange-400 dark:border-orange-700 bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-200",
  districts: "border-indigo-400 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200",
  intl_borders: "border-rose-400 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200",
  maritime_channels: "border-cyan-400 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200",
  tribes_pvtg: "border-pink-400 dark:border-pink-700 bg-pink-50 dark:bg-pink-950/60 text-pink-800 dark:text-pink-200",
  rivers: "border-blue-400 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200",
  glaciers: "border-cyan-500 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200",
  physiographic: "border-teal-500 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200",
  mountains: "border-amber-500 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200",
  plateaus: "border-stone-500 dark:border-stone-700 bg-stone-100 dark:bg-stone-900/70 text-stone-800 dark:text-stone-200",
  lakes: "border-cyan-400 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200",
  reserves: "border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200",
  indus_valley: "border-yellow-500 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-950/60 text-yellow-800 dark:text-yellow-200",
  cities: "border-indigo-500 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200",
  dams: "border-sky-500 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200",
  sea_ports: "border-blue-600 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200",
  river_confluences: "border-sky-600 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200",
  ramsar: "border-emerald-600 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200"
};

function renderAtlasLayerBar() {
  const bar = document.getElementById("atlasLayerBar");
  if (!bar || typeof MODULES_CONFIG === "undefined") return;
  const activeMods = MODULES_CONFIG.filter((m) => m.active);
  const enabledCount = activeMods.filter((m) => getAtlasLayerEnabled(m.id)).length;

  bar.innerHTML = "";
  activeMods.forEach((mod) => {
    const isOn = getAtlasLayerEnabled(mod.id);
    const shortLabel = mod.id === "states" ? "States & UTs"
      : mod.id === "capitals_quiz" ? "Capitals"
      : mod.id === "tribes_pvtg" ? "Tribes & PVTGs"
      : mod.id === "intl_borders" ? "Intl Borders"
      : mod.id === "indus_valley" ? "Indus Valley"
      : mod.id === "mountains" ? "Mountains"
      : mod.id === "dams" ? "Dams & Projects"
      : mod.id === "sea_ports" ? "Sea Ports"
      : mod.id === "river_confluences" ? "Prayags & Sangams"
      : mod.id === "ramsar" ? "Ramsar"
      : mod.title;

    const activeCls = ATLAS_PILL_STYLES[mod.id] || "border-teal-400 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200";
    const offCls = "border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 opacity-70";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `atlasBtn_${mod.id}`;
    btn.setAttribute("aria-pressed", String(isOn));
    btn.className = `px-2.5 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1 ${isOn ? activeCls : offCls}`;
    btn.innerHTML = `<span>${mod.icon}</span><span>${escapeHtml(shortLabel)}</span><span class="text-[10px] opacity-80">${isOn ? "✓" : "✕"}</span>`;
    btn.onclick = () => toggleAtlasLayer(mod.id);
    bar.appendChild(btn);
  });

  if (getAtlasLayerEnabled("districts") && typeof STATES_META !== "undefined") {
    const select = document.createElement("select");
    select.id = "atlasDistrictStateSelect";
    select.className = "px-2.5 py-1 rounded-full text-xs font-bold border border-indigo-400 dark:border-indigo-700 bg-white dark:bg-slate-900 text-indigo-800 dark:text-indigo-200 outline-none";
    [...STATES_META].sort((a, b) => a.name.localeCompare(b.name)).forEach((st) => {
      const opt = document.createElement("option");
      opt.value = st.id;
      opt.textContent = `Districts: ${st.name}`;
      if (activeDistrictState && st.id === activeDistrictState.id) opt.selected = true;
      select.appendChild(opt);
    });
    select.onchange = (e) => changeAtlasDistrictState(e.target.value);
    bar.appendChild(select);
  }

  const allOnBtn = document.createElement("button");
  allOnBtn.type = "button";
  allOnBtn.id = "atlasBtn_allOn";
  allOnBtn.className = "px-2 py-1 rounded-full text-[11px] font-extrabold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-500 transition";
  allOnBtn.textContent = enabledCount === activeMods.length ? "Disable All" : "Enable All";
  allOnBtn.onclick = () => setAllAtlasLayers(enabledCount !== activeMods.length);
  bar.appendChild(allOnBtn);

  const counterEl = document.getElementById("questionCounter");
  if (counterEl && currentSession.moduleId === "atlas") {
    counterEl.textContent = `${enabledCount}/${activeMods.length} Layers`;
  }
}

function openAtlasExplorer() {
  if (!mapReady) { showToast("⏳ Please wait for the map to finish loading..."); return; }
  currentSession.moduleId = "atlas";
  currentSession.mode = "study";
  switchView("workspaceView");
  resetMapTransform();
  resetAllMapHighlights();
  configureVisibleLayersForModule("atlas");
  hideAllStudyBars();

  document.getElementById("headerSubtitle").textContent = "Full Interactive India Atlas";
  document.getElementById("modeBadge").textContent = "ATLAS EXPLORER";
  document.getElementById("promptLabel").textContent = "Explore India";
  document.getElementById("promptTarget").textContent = "Toggle any module below & tap any feature on the map";
  document.getElementById("quizEmblemFrame").classList.add("hidden");
  document.getElementById("switchDirectoryBtn").classList.add("hidden");
  document.getElementById("hintText").classList.add("hidden");
  document.getElementById("skipQuestionBtn").classList.add("hidden");
  document.getElementById("hintBtn").classList.add("hidden");
  document.getElementById("mcqOptionsContainer").classList.add("hidden");
  document.getElementById("atlasLayerBar").classList.remove("hidden");
  renderAtlasLayerBar();
}

async function toggleAtlasLayer(layerName) {
  const nextState = !getAtlasLayerEnabled(layerName);
  atlasLayerState[layerName] = nextState;

  if (layerName === "districts" && nextState) {
    const loadedForActive = currentDistrictsData.length > 0 && currentDistrictsData[0].state === activeDistrictState.name;
    if (!loadedForActive) {
      try {
        showToast(`⏳ Loading ${activeDistrictState.name} districts...`);
        await loadStateDistrictsMap(activeDistrictState);
      } catch (err) {
        atlasLayerState.districts = false;
        showToast(`⚠️ Could not load districts for ${activeDistrictState.name}.`);
      }
    }
  }

  if (typeof saveAppPrefs === "function") saveAppPrefs();
  resetAllMapHighlights();
  configureVisibleLayersForModule("atlas");
  renderAtlasLayerBar();
}

async function changeAtlasDistrictState(stateId) {
  const targetState = STATES_META.find((s) => s.id === stateId);
  if (!targetState) return;
  activeDistrictState = targetState;
  atlasLayerState.districts = true;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  try {
    showToast(`⏳ Loading ${targetState.name} districts...`);
    await loadStateDistrictsMap(targetState);
  } catch (err) {
    showToast(`⚠️ Could not load districts for ${targetState.name}.`);
  }
  resetAllMapHighlights();
  configureVisibleLayersForModule("atlas");
  renderAtlasLayerBar();
}

async function setAllAtlasLayers(enableAll) {
  if (typeof MODULES_CONFIG === "undefined") return;
  MODULES_CONFIG.filter((m) => m.active).forEach((m) => {
    atlasLayerState[m.id] = !!enableAll;
  });
  if (enableAll) {
    const loadedForActive = currentDistrictsData.length > 0 && currentDistrictsData[0].state === activeDistrictState.name;
    if (!loadedForActive) {
      try {
        await loadStateDistrictsMap(activeDistrictState);
      } catch (err) {
        atlasLayerState.districts = false;
      }
    }
  }
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  resetAllMapHighlights();
  configureVisibleLayersForModule("atlas");
  renderAtlasLayerBar();
}

async function startModuleStudy() {
  if (!mapReady) { showToast("⏳ Please wait for the official map to finish loading..."); return; }
  closeLaunchModal();
  currentSession.mode = "study";
  switchView("workspaceView");
  resetMapTransform();
  resetAllMapHighlights();
  hideAllStudyBars();

  if (currentSession.moduleId === "districts") {
    const targetStates = typeof getDistrictStatesForScope === "function"
      ? getDistrictStatesForScope(currentSession.scope)
      : [activeDistrictState];
    if (!targetStates.length) {
      showToast("⚠️ Select at least 1 State / UT to study districts.");
      openModuleModal("districts");
      return;
    }
    const scopeLabel = typeof getDistrictQuizScopeLabel === "function" ? getDistrictQuizScopeLabel() : activeDistrictState.name;
    try {
      showToast(`⏳ Loading ${scopeLabel} districts map...`);
      await loadMultipleStateDistrictsMap(targetStates);
    } catch (err) {
      showToast(`⚠️ Could not load districts for ${scopeLabel}.`);
      return;
    }
  }

  const mod = MODULES_CONFIG.find((m) => m.id === currentSession.moduleId);
  const distScopeLabel = (currentSession.moduleId === "districts" && typeof getDistrictQuizScopeLabel === "function")
    ? getDistrictQuizScopeLabel()
    : activeDistrictState.name;
  const headerTitle = currentSession.moduleId === "districts"
    ? `${distScopeLabel} Districts • Study`
    : `${mod ? mod.title : "Atlas"} • Study`;
  const itemCount = currentSession.moduleId === "districts"
    ? currentDistrictsData.length
    : (mod ? (mod.count || (isGenericModule(mod) ? getGenericModuleData(mod).length : 0)) : 0);

  document.getElementById("headerSubtitle").textContent = headerTitle;
  document.getElementById("modeBadge").textContent = "STUDY MODE";
  document.getElementById("questionCounter").textContent = `${itemCount} Items`;
  document.getElementById("promptLabel").textContent = currentSession.moduleId === "districts" ? distScopeLabel : (mod ? mod.title : "Atlas");
  document.getElementById("promptTarget").textContent =
    currentSession.moduleId === "emblems" ? "Tap any State or UT to inspect its official seal"
    : currentSession.moduleId === "capitals_quiz" ? "Tap any State/UT or toggle UPSC capital overlays"
    : currentSession.moduleId === "tribes_pvtg" ? "Tap any crimson (PVTG) or amber (ST) community pin"
    : currentSession.moduleId === "districts" ? "Tap any district polygon to inspect UPSC facts"
    : (mod && isGenericModule(mod)) ? "Tap any highlighted pin to inspect UPSC facts"
    : "Tap any highlighted feature to inspect UPSC facts";

  document.getElementById("quizEmblemFrame").classList.add("hidden");
  const dirBtn = document.getElementById("switchDirectoryBtn");
  const isGenericDir = !!(mod && mod.hasDirectory && isGenericModule(mod));
  const hasDir = ["emblems", "capitals_quiz", "tribes_pvtg", "districts"].includes(currentSession.moduleId) || isGenericDir;
  dirBtn.classList.toggle("hidden", !hasDir);
  if (hasDir) {
    dirBtn.textContent = currentSession.moduleId === "emblems" ? "📋 Emblems List"
      : currentSession.moduleId === "capitals_quiz" ? "📋 Capitals Directory"
      : currentSession.moduleId === "tribes_pvtg" ? "📋 Tribes Directory"
      : currentSession.moduleId === "districts" ? "📋 Districts Directory"
      : `📋 ${mod ? mod.title : "Directory"}`;
  }

  document.getElementById("hintText").classList.add("hidden");
  document.getElementById("skipQuestionBtn").classList.add("hidden");
  document.getElementById("hintBtn").classList.add("hidden");
  document.getElementById("mcqOptionsContainer").classList.add("hidden");

  if (currentSession.moduleId === "states") document.getElementById("statesStudyFilterBar").classList.remove("hidden");
  if (currentSession.moduleId === "capitals_quiz") document.getElementById("capitalsStudyFilterBar").classList.remove("hidden");
  if (currentSession.moduleId === "tribes_pvtg") document.getElementById("tribesStudyFilterBar").classList.remove("hidden");
  if (currentSession.moduleId === "districts" && typeof renderDistrictsStudyFilterBar === "function") {
    renderDistrictsStudyFilterBar();
  }
  if (mod && isGenericModule(mod) && Array.isArray(mod.studyFilters) && mod.studyFilters.length > 0) {
    renderGenericStudyFilterBar(mod);
  }

  configureVisibleLayersForModule(currentSession.moduleId);
}

// --- Build Scoped Pool & Questions ---
function getScopedDataset(moduleId, scope) {
  if (moduleId === "states") {
    return STATES_META.filter((s) => {
      if (scope === "State") return s.type === "State";
      if (scope === "UT") return s.type === "UT";
      if (scope === "North-Eastern") return s.region === "North-Eastern";
      if (scope === "coastal") return s.coastal && s.type === "State";
      if (scope === "tropic_ist") return s.tropic || s.ist;
      return true;
    });
  }
  if (moduleId === "capitals_quiz") {
    return CAPITALS_DATA.filter((c) => {
      if (scope === "State") return c.type === "State";
      if (scope === "UT") return c.type === "UT";
      if (scope === "diff_hc") return c.diffJudicial;
      if (scope === "recent") return c.recentChange;
      return true;
    });
  }
  if (moduleId === "emblems") {
    return EMBLEMS_DATA.filter((e) => e.distinctSeal);
  }
  if (moduleId === "tribes_pvtg") {
    return TRIBES_DATA.filter((t) => {
      if (scope === "pvtg") return t.isPVTG;
      if (scope === "news") return t.inNews;
      if (scope === "North-Eastern") return t.region === "North-Eastern";
      if (scope === "Peninsular") return t.region === "Peninsular" || t.region === "Islands";
      if (scope === "Central") return t.region === "Central" || t.region === "Eastern";
      return true;
    });
  }
  if (moduleId === "districts") return currentDistrictsData;
  if (moduleId === "rivers") return RIVERS_DATA;
  if (moduleId === "mountains") return MOUNTAINS_DATA;
  if (moduleId === "lakes") return LAKES_DATA;
  if (moduleId === "reserves") return RESERVES_DATA;

  const mod = getModuleConfig(moduleId);
  if (mod && isGenericModule(mod)) {
    const data = getGenericModuleData(mod);
    if (!scope || scope === "all") return data;
    if (scope.startsWith("filter:") && Array.isArray(mod.studyFilters)) {
      const key = scope.slice("filter:".length);
      const filterObj = mod.studyFilters.find((f) => f.key === key);
      if (filterObj) return data.filter((item) => matchesGenericFilter(item, filterObj));
    }
    return data.filter((item) => item.region === scope || item.category === scope);
  }
  return STATES_META;
}

function buildOrderQuestions(items, count, isCapital = false) {
  const qs = [];
  const valid = items
    .map((x) => {
      if (typeof x.lat === "number" && typeof x.lon === "number") return x;
      const ll = getItemLatLon(x);
      return ll ? Object.assign({}, x, { lat: ll.lat, lon: ll.lon }) : null;
    })
    .filter(Boolean);
  if (valid.length < 4) return [];
  const total = Math.min(count, 10);
  for (let i = 0; i < total; i++) {
    const axis = i % 2 === 0 ? "NS" : "WE";
    const picks = [...valid].sort(() => Math.random() - 0.5).slice(0, 4);
    const sorted = [...picks].sort((a, b) => axis === "NS" ? (b.lat - a.lat) : (a.lon - b.lon));
    qs.push({
      id: `ORD_${i}_${sorted.map((p) => p.id).join("_")}`,
      orderType: axis,
      isCapital,
      items: picks,
      correctOrder: sorted
    });
  }
  return qs;
}

async function startModuleQuiz() {
  if (!mapReady) { showToast("⏳ Please wait for the official map to finish loading..."); return; }

  const modId = currentSession.moduleId;
  const sub = currentSession.subMode;

  if (modId === "districts") {
    const targetStates = typeof getDistrictStatesForScope === "function"
      ? getDistrictStatesForScope(currentSession.scope)
      : [activeDistrictState];
    if (!targetStates.length) {
      showToast("⚠️ Select at least 1 State / UT for the Districts quiz.");
      return;
    }
    if (sub === "dist_order") {
      const estTotal = targetStates.reduce((acc, s) => acc + (typeof DISTRICT_MAPPED_COUNTS !== "undefined" ? (DISTRICT_MAPPED_COUNTS[s.id] || 0) : 0), 0);
      if (estTotal < 4) {
        showToast("⚠️ Select states with at least 4 districts total for N-S / W-E ordering.");
        return;
      }
    }
    closeLaunchModal();
    const scopeLabel = typeof getDistrictQuizScopeLabel === "function" ? getDistrictQuizScopeLabel() : activeDistrictState.name;
    try {
      showToast(`⏳ Loading ${scopeLabel} districts map...`);
      await loadMultipleStateDistrictsMap(targetStates);
    } catch (err) {
      showToast(`⚠️ Could not load districts for ${scopeLabel}.`);
      return;
    }
  } else {
    closeLaunchModal();
  }

  currentSession.mode = "quiz";
  currentSession.currentIndex = 0;
  currentSession.score = 0;
  currentSession.streak = 0;
  currentSession.orderSelected = [];

  let questions = [];

  if (modId === "states" && sub === "prelims") {
    questions = [...STATES_PRELIMS_QS].sort(() => Math.random() - 0.5);
  } else if (modId === "capitals_quiz" && sub === "cap_prelims") {
    questions = [...CAPITALS_PRELIMS_QS].sort(() => Math.random() - 0.5);
  } else if (modId === "tribes_pvtg" && sub === "tribe_prelims") {
    questions = [...TRIBES_PRELIMS_QS].sort(() => Math.random() - 0.5);
  } else if (modId === "districts" && sub === "dist_prelims") {
    const scopeIds = new Set(activeDistrictStatesList.map((s) => s.id));
    const scopedQs = (typeof DISTRICTS_PRELIMS_QS !== "undefined" ? DISTRICTS_PRELIMS_QS : []).filter((q) => scopeIds.has(q.stateId));
    const qPool = scopedQs.length >= 4 ? scopedQs : (typeof DISTRICTS_PRELIMS_QS !== "undefined" ? DISTRICTS_PRELIMS_QS : []);
    questions = [...qPool].sort(() => Math.random() - 0.5);
  } else if (isGenericModule(modId) && sub === "item_prelims") {
    questions = [...getGenericModulePrelims(modId)].sort(() => Math.random() - 0.5);
  } else if (modId === "states" && sub === "order") {
    questions = buildOrderQuestions(getScopedDataset("states", currentSession.scope), currentSession.runLength === 999 ? 10 : currentSession.runLength, false);
  } else if (modId === "capitals_quiz" && sub === "cap_order") {
    questions = buildOrderQuestions(getScopedDataset("capitals_quiz", currentSession.scope), currentSession.runLength === 999 ? 10 : currentSession.runLength, true);
  } else if (modId === "districts" && sub === "dist_order") {
    questions = buildOrderQuestions(currentDistrictsData, currentSession.runLength === 999 ? 10 : currentSession.runLength, false);
  } else if (isGenericModule(modId) && (sub === "item_order" || sub === "point_order")) {
    questions = buildOrderQuestions(getScopedDataset(modId, currentSession.scope), currentSession.runLength === 999 ? 10 : currentSession.runLength, false);
  } else {
    let pool = getScopedDataset(modId, currentSession.scope);
    if (modId === "capitals_quiz" && sub === "courts_dual") {
      const special = pool.filter((c) => c.diffJudicial || c.dual);
      if (special.length >= 4) pool = special;
    }
    if (currentSession.runLength === -1) {
      const weakIds = getWeakSpots(modId);
      const weakPool = pool.filter((item) => weakIds.includes(item.id));
      if (weakPool.length > 0) pool = weakPool;
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const limit = currentSession.runLength === -1 ? shuffled.length : Math.min(currentSession.runLength, shuffled.length);
    questions = shuffled.slice(0, limit);
  }

  if (!questions.length) {
    showToast("⚠️ Not enough items for this filter — try 'All' scope.");
    return;
  }

  currentSession.questions = questions;
  if (modId === "physiographic" && typeof activePhysioSource !== "undefined" && activePhysioSource !== "wii") {
    activePhysioSource = "wii";
    const phLayer = document.getElementById("physiographicLayer");
    if (phLayer) phLayer.innerHTML = "";
  }
  switchView("workspaceView");
  hideAllStudyBars();
  if (modId !== "districts") resetMapTransform();
  resetAllMapHighlights();
  configureVisibleLayersForModule(modId);

  const mod = MODULES_CONFIG.find((m) => m.id === modId);
  const distQuizTitle = (modId === "districts" && typeof getDistrictQuizScopeLabel === "function")
    ? `${getDistrictQuizScopeLabel()} Districts`
    : `${activeDistrictState.name} Districts`;
  document.getElementById("headerSubtitle").textContent = modId === "districts" ? distQuizTitle : (mod ? mod.title : "Quiz");
  document.getElementById("modeBadge").textContent = "QUIZ MODE";
  document.getElementById("switchDirectoryBtn").classList.add("hidden");
  document.getElementById("skipQuestionBtn").classList.remove("hidden");
  document.getElementById("hintBtn").classList.remove("hidden");
  document.getElementById("streakDisplay").textContent = "0";

  loadQuestion();
}

function retryCurrentQuiz() {
  if (currentSession.moduleId === "master_quiz" && typeof startMasterQuiz === "function") {
    startMasterQuiz();
    return;
  }
  startModuleQuiz();
}

function loadQuestion() {
  currentSession.answeredCurrent = false;
  currentSession.orderSelected = [];
  resetAllMapHighlights();
  document.getElementById("hintText").classList.add("hidden");
  document.getElementById("quizEmblemFrame").classList.add("hidden");
  const fbBar = document.getElementById("quizFeedbackBar");
  if (fbBar) fbBar.classList.add("hidden");
  const dock = document.getElementById("quizBottomDock");
  if (dock) dock.scrollTop = 0;
  const skipBtn = document.getElementById("skipQuestionBtn");
  if (skipBtn) skipBtn.classList.remove("hidden");

  const q = currentSession.questions[currentSession.currentIndex];
  const total = currentSession.questions.length;
  document.getElementById("questionCounter").textContent = `${currentSession.currentIndex + 1} / ${total}`;

  const mcqBox = document.getElementById("mcqOptionsContainer");
  const modId = currentSession.moduleId;
  const sub = currentSession.subMode;

  if (modId === "districts") {
    configureVisibleLayersForModule("districts");
  } else if (isGenericModule(modId)) {
    configureVisibleLayersForModule(modId);
  }

  // 1. UPSC PRELIMS CURATED MCQ
  if (sub === "prelims" || sub === "cap_prelims" || sub === "tribe_prelims" || sub === "dist_prelims" || sub === "item_prelims") {
    mcqBox.className = "grid grid-cols-1 sm:grid-cols-2 gap-2";
    document.getElementById("promptLabel").textContent = "🎯 UPSC Prelims MCQ";
    document.getElementById("promptTarget").textContent = q.question;
    renderPrelimsMcq(q);
    syncQuizBottomDock();
    return;
  }

  // 2. NORTH-TO-SOUTH / WEST-TO-EAST ORDERING DRILL
  if (sub === "order" || sub === "cap_order" || sub === "dist_order" || sub === "item_order" || sub === "point_order") {
    mcqBox.className = "grid grid-cols-2 sm:grid-cols-4 gap-2";
    const dirText = q.orderType === "NS" ? "NORTH ➔ SOUTH" : "WEST ➔ EAST";
    const itemWord = q.isCapital ? "capitals" : (modId === "districts" ? "districts" : (isGenericModule(modId) ? (sub === "point_order" ? "points" : "items") : "states"));
    document.getElementById("promptLabel").textContent = `🧭 UPSC Ordering (${dirText})`;
    document.getElementById("promptTarget").textContent = `Tap all 4 ${itemWord} in order from ${dirText}`;
    if (sub === "point_order" && isGenericModule(modId)) {
      const targetIds = new Set(q.items.map((it) => it.id));
      getGenericModuleData(modId).forEach((it) => {
        const keep = targetIds.has(it.id);
        const el = document.getElementById(`shape_${it.id}`);
        if (el) el.style.opacity = keep ? "1" : "0.18";
        document.querySelectorAll(`.generic-boundary-line[data-item-id="${it.id}"]`).forEach((ln) => {
          ln.style.opacity = keep ? "1" : "0.12";
        });
        document.querySelectorAll(`.generic-region-poly[data-item-id="${it.id}"]`).forEach((poly) => {
          poly.style.opacity = keep ? "1" : "0.08";
        });
      });
      q.items.forEach((it) => highlightFeatureOnMap(modId, it, "#F59E0B", false));
    } else {
      q.items.forEach((it) => {
        if (modId === "districts") {
          highlightFeatureOnMap("districts", it, "#F59E0B", false);
        } else {
          const st = q.isCapital
            ? STATES_META.find((s) => s.id === it.stateId)
            : (isGenericModule(modId) ? resolveItemStateMeta(it) : STATES_META.find((s) => s.id === it.id));
          if (st) highlightFeatureOnMap("states", st, "#F59E0B", false);
        }
      });
    }
    renderOrderDrill(q);
    syncQuizBottomDock();
    return;
  }

  // 3. EMBLEMS QUIZ MODES
  if (modId === "emblems") {
    const stMeta = STATES_META.find((s) => s.id === q.stateId);
    if (sub === "emblem_to_map") {
      mcqBox.classList.add("hidden");
      document.getElementById("quizEmblemFrame").classList.remove("hidden");
      applyEmblemImage(document.getElementById("quizEmblemImg"), q);
      document.getElementById("promptLabel").textContent = "Emblem ➔ Locate on Map";
      document.getElementById("promptTarget").textContent = "Tap the State / UT that uses this official emblem";
      resetMapTransform();
    } else {
      mcqBox.className = "grid grid-cols-2 sm:grid-cols-4 gap-2.5";
      document.getElementById("promptLabel").textContent = "State ➔ Choose Emblem";
      document.getElementById("promptTarget").textContent = `Select the official emblem of ${q.name}`;
      if (stMeta) {
        highlightFeatureOnMap("states", stMeta, "#F59E0B", true);
        focusRegion(stMeta.cx, stMeta.cy, stMeta.isSmall ? 2.6 : 1.5);
      }
      renderEmblemImageMcqChoices(q);
    }
    syncQuizBottomDock();
    return;
  }

  // 4. CAPITALS QUIZ MODES
  if (modId === "capitals_quiz") {
    const stMeta = STATES_META.find((s) => s.id === q.stateId);
    if (sub === "cap_to_map") {
      mcqBox.classList.add("hidden");
      document.getElementById("promptLabel").textContent = "Capital ➔ Locate on Map";
      document.getElementById("promptTarget").textContent = `Tap the State / UT whose capital is ${q.capital}`;
      resetMapTransform();
    } else if (sub === "courts_dual") {
      mcqBox.className = "grid grid-cols-2 gap-2";
      document.getElementById("promptLabel").textContent = "⚖️ High Court Principal Seat";
      document.getElementById("promptTarget").textContent = `Which High Court exercises jurisdiction over ${q.stateName}?`;
      if (stMeta) { highlightFeatureOnMap("states", stMeta, "#F59E0B", false); focusRegion(stMeta.cx, stMeta.cy, 1.5); }
      renderFieldMcq(q, "highCourt", CAPITALS_DATA);
    } else {
      mcqBox.className = "grid grid-cols-2 gap-2";
      document.getElementById("promptLabel").textContent = "🏛️ State ➔ Capital Match";
      document.getElementById("promptTarget").textContent = `What is the official capital of ${q.stateName}?`;
      if (stMeta) { highlightFeatureOnMap("states", stMeta, "#F59E0B", false); focusRegion(stMeta.cx, stMeta.cy, 1.5); }
      renderFieldMcq(q, "capital", CAPITALS_DATA);
    }
    syncQuizBottomDock();
    return;
  }

  // 5. TRIBES & PVTGs QUIZ MODES
  if (modId === "tribes_pvtg") {
    if (sub === "tribe_to_map") {
      mcqBox.classList.add("hidden");
      document.getElementById("promptLabel").textContent = "🪶 Tribe ➔ Locate State on Map";
      document.getElementById("promptTarget").textContent = `Tap the primary State / UT of the ${q.name} community`;
      resetMapTransform();
    } else if (sub === "pvtg_check") {
      mcqBox.className = "grid grid-cols-2 gap-2";
      document.getElementById("promptLabel").textContent = "🔴 Official PVTG Trap Check";
      document.getElementById("promptTarget").textContent = `Is "${q.name}" (${q.state}) one of India's 75 notified PVTGs?`;
      const stMeta = STATES_META.find((s) => s.id === q.stateId);
      if (stMeta) { highlightFeatureOnMap("states", stMeta, "#F59E0B", false); focusRegion(stMeta.cx, stMeta.cy, 1.5); }
      renderPvtgCheckMcq(q);
    } else {
      mcqBox.className = "grid grid-cols-2 gap-2";
      document.getElementById("promptLabel").textContent = "🏷️ Identify Tribe's State / UT";
      document.getElementById("promptTarget").textContent = `Which State / UT is home to the ${q.name} tribe?`;
      highlightFeatureOnMap("tribes_pvtg", q, "#F59E0B", true);
      focusRegion(q.cx, q.cy, q.stateId === "AN" ? 2.8 : 1.75);
      renderFieldMcq(q, "state", TRIBES_DATA);
    }
    syncQuizBottomDock();
    return;
  }

  // 5B. GENERIC POINT / DIRECTORY MODULE QUIZ MODES
  if (isGenericModule(modId)) {
    const mod = getModuleConfig(modId);
    const scopedPool = getScopedDataset(modId, currentSession.scope);
    const scopedIds = new Set(scopedPool.map((it) => it.id));

    if (sub === "point_to_map") {
      mcqBox.classList.add("hidden");
      document.getElementById("promptLabel").textContent = `${mod.icon || "📍"} Locate Point / Line on Map`;
      document.getElementById("promptTarget").textContent = `Tap ${q.name}`;
      getGenericModuleData(mod).forEach((it) => {
        const show = currentSession.scope === "all" || scopedIds.has(it.id);
        const el = document.getElementById(`shape_${it.id}`);
        if (el) {
          el.style.opacity = show ? "1" : "0.14";
          el.style.pointerEvents = show ? "auto" : "none";
        }
        document.querySelectorAll(`.generic-pin-hit[data-item-id="${it.id}"]`).forEach((hc) => {
          hc.style.pointerEvents = show ? "all" : "none";
        });
        document.querySelectorAll(`.generic-boundary-line[data-item-id="${it.id}"]`).forEach((ln) => {
          ln.style.opacity = show ? "0.9" : "0.10";
          ln.style.pointerEvents = show ? "auto" : "none";
        });
        document.querySelectorAll(`.generic-region-poly[data-item-id="${it.id}"]`).forEach((poly) => {
          poly.style.opacity = show ? "0.9" : "0.08";
          poly.style.pointerEvents = show ? "auto" : "none";
        });
      });
      if ((q.stateId === "AN" || q.stateId === "LD") && currentSession.scope !== "all" && scopedPool.every((p) => p.stateId === q.stateId)) {
        focusRegion(q.cx, q.cy, 2.3);
      } else {
        resetMapTransform();
      }
    } else if (sub === "point_identify") {
      mcqBox.className = "grid grid-cols-2 gap-2";
      const featureNoun = mod.id === "glaciers" ? "Glacier" : mod.id === "physiographic" ? "Division" : mod.id === "plateaus" ? (q.isPlateau ? "Plateau" : "Hill Range") : mod.id === "cities" ? "City" : mod.id === "dams" ? "Dam / Project" : mod.id === "sea_ports" ? "Sea Port" : mod.id === "river_confluences" ? (q.isPanchPrayag ? "Panch Prayag" : "Confluence / Sangam") : mod.id === "ramsar" ? "Ramsar Wetland" : (q.category || "Point");
      document.getElementById("promptLabel").textContent = `${mod.icon || "🔍"} Identify Highlighted ${featureNoun}`;
      document.getElementById("promptTarget").textContent = `Which ${featureNoun.toLowerCase()} is highlighted in amber?`;
      getGenericModuleData(mod).forEach((it) => {
        const isTarget = it.id === q.id;
        const inScope = currentSession.scope === "all" || scopedIds.has(it.id);
        const el = document.getElementById(`shape_${it.id}`);
        if (el) el.style.opacity = isTarget ? "1" : (inScope ? "0.35" : "0.12");
        document.querySelectorAll(`.generic-boundary-line[data-item-id="${it.id}"]`).forEach((ln) => {
          ln.style.opacity = isTarget ? "1" : (inScope ? "0.28" : "0.08");
        });
        document.querySelectorAll(`.generic-region-poly[data-item-id="${it.id}"]`).forEach((poly) => {
          poly.style.opacity = isTarget ? "1" : (inScope ? "0.20" : "0.06");
        });
      });
      highlightFeatureOnMap(modId, q, "#F59E0B", true);
      if (q.cx && q.cy) {
        const z = q.topoKey ? (q.isIsland ? 2.4 : 1.45) : (Array.isArray(q.polyCoords) ? (q.noClip ? 2.2 : 1.45) : (q.isPanchPrayag ? 4.4 : ((q.stateId === "AN" || q.stateId === "LD") ? 2.6 : 1.9)));
        focusRegion(q.cx, q.cy, z);
      }
      const sameCatPool = scopedPool.filter((it) => q.category && it.category === q.category);
      const mcqPool = sameCatPool.length >= 4 ? sameCatPool : (scopedPool.length >= 4 ? scopedPool : getGenericModuleData(mod));
      renderFieldMcq(q, "name", mcqPool);
    } else if (sub === "item_to_map") {
      mcqBox.classList.add("hidden");
      document.getElementById("promptLabel").textContent = `${mod.icon || "📍"} ${mod.title} ➔ Locate State on Map`;
      document.getElementById("promptTarget").textContent = `Tap the primary State / UT of ${q.name}`;
      resetMapTransform();
    } else {
      mcqBox.className = "grid grid-cols-2 gap-2";
      document.getElementById("promptLabel").textContent = `${mod.icon || "🏷️"} Identify State / UT`;
      document.getElementById("promptTarget").textContent = `Which State / UT is home to ${q.name}?`;
      resetMapTransform();
      renderGenericStateMcq(q, getGenericModuleData(mod));
    }
    syncQuizBottomDock();
    return;
  }

  // 6. STATES BORDER INTEL MODE
  if (modId === "states" && sub === "borders") {
    mcqBox.className = "grid grid-cols-2 gap-2";
    highlightFeatureOnMap("states", q, "#F59E0B", true);
    focusRegion(q.cx, q.cy, 1.5);
    const hasIntl = q.intlBorders && q.intlBorders.length > 0;
    document.getElementById("promptLabel").textContent = "🚧 Border Intelligence";
    if (hasIntl) {
      document.getElementById("promptTarget").textContent = `Which country does ${q.name} share an international border with?`;
      renderBorderIntlMcq(q);
    } else {
      document.getElementById("promptTarget").textContent = `How many Indian States/UTs share a land border with ${q.name}?`;
      renderNeighborCountMcq(q);
    }
    syncQuizBottomDock();
    return;
  }

  // 6B. DISTRICTS -> STATE MCQ MODE (spoiler-free until answered)
  if (modId === "districts" && sub === "dist_to_state") {
    mcqBox.className = "grid grid-cols-2 gap-2";
    document.getElementById("promptLabel").textContent = "🏷️ Identify District's State / UT";
    document.getElementById("promptTarget").textContent = `Which State / UT is the district "${q.name}" located in?`;
    resetMapTransform();
    renderGenericStateMcq(q, currentDistrictsData);
    syncQuizBottomDock();
    return;
  }

  // 7. STANDARD IDENTIFY / CAPITAL / TAP MAP MODES
  if ((modId === "states" || modId === "districts") && sub === "identify") {
    const scopeLabel = modId === "districts" && typeof getDistrictQuizScopeLabel === "function"
      ? getDistrictQuizScopeLabel()
      : activeDistrictState.name;
    mcqBox.className = "grid grid-cols-2 gap-2";
    document.getElementById("promptLabel").textContent = modId === "districts" ? `Identify District in ${scopeLabel}` : "Identify Highlighted Region";
    document.getElementById("promptTarget").textContent = modId === "districts" ? "Which District is highlighted in amber?" : "Which State or UT is highlighted in amber?";
    highlightFeatureOnMap(modId, q, "#F59E0B", true);
    if (modId === "states") focusRegion(q.cx, q.cy, 1.45);
    if (modId === "districts") {
      if (activeDistrictStatesList.length > 9 && q.cx && q.cy) {
        focusRegion(q.cx, q.cy, Math.max(currentMapZoomK || 1.4, 2.2));
      } else if (typeof lastDistrictRegionView !== "undefined" && lastDistrictRegionView) {
        focusRegion(lastDistrictRegionView.x, lastDistrictRegionView.y, lastDistrictRegionView.scale);
      }
    }
    const sameStatePool = modId === "districts"
      ? currentDistrictsData.filter((d) => d.stateId === q.stateId)
      : [];
    const mcqPool = (modId === "districts" && sameStatePool.length >= 4) ? sameStatePool : getScopedDataset(modId, "all");
    renderFieldMcq(q, "name", mcqPool);
  } else if (modId === "states" && sub === "capital") {
    mcqBox.className = "grid grid-cols-2 gap-2";
    document.getElementById("promptLabel").textContent = "Capital Match";
    document.getElementById("promptTarget").textContent = `What is the capital of ${q.name}?`;
    highlightFeatureOnMap("states", q, "#F59E0B", false);
    focusRegion(q.cx, q.cy, 1.45);
    renderFieldMcq(q, "capital", STATES_META);
  } else {
    mcqBox.classList.add("hidden");
    const scopeLabel = modId === "districts" && typeof getDistrictQuizScopeLabel === "function"
      ? getDistrictQuizScopeLabel()
      : activeDistrictState.name;
    const labelMap = {
      states: `Locate ${q.type} on Map`,
      districts: `Locate District in ${scopeLabel}`,
      rivers: "Locate River Basin",
      mountains: "Locate Peak / Range",
      lakes: "Locate Famous Lake",
      reserves: "Locate Tiger Reserve / Park"
    };
    document.getElementById("promptLabel").textContent = labelMap[modId] || "Locate on Map";
    document.getElementById("promptTarget").textContent = `Tap ${q.name}`;
  }
  syncQuizBottomDock();
}

// --- Specialized MCQ Renderers ---
function renderFieldMcq(correctItem, field, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const seen = new Set([correctItem[field]]);
  const distractors = [];
  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    if (s.id !== correctItem.id && s[field] && !seen.has(s[field])) {
      seen.add(s[field]);
      distractors.push(s);
      if (distractors.length === 3) break;
    }
  }
  const options = [correctItem, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((opt) => {
    const isRightOpt = opt.id === correctItem.id || opt[field] === correctItem[field];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = opt[field];
    if (isRightOpt) btn.dataset.isCorrect = "true";
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(isRightOpt, correctItem, opt[field], btn, opt);
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderPrelimsMcq(q) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  q.options.forEach((optText) => {
    const isCorrect = optText === q.answer;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optText;
    if (isCorrect) btn.dataset.isCorrect = "true";
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      const hintEl = document.getElementById("hintText");
      hintEl.textContent = `📘 ${q.explanation}`;
      hintEl.classList.remove("hidden");
      evaluateAnswer(isCorrect, { id: q.id, name: q.answer, stateId: q.stateId }, optText, btn);
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderPvtgCheckMcq(tr) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  [
    { label: "🔴 YES — Official PVTG", val: true },
    { label: "🟡 NO — Non-PVTG Scheduled Tribe", val: false }
  ].forEach((choice) => {
    const isCorrect = choice.val === tr.isPVTG;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = choice.label;
    if (isCorrect) btn.dataset.isCorrect = "true";
    btn.className = "p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-rose-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      const hintEl = document.getElementById("hintText");
      hintEl.textContent = `📘 ${tr.upscNote}`;
      hintEl.classList.remove("hidden");
      evaluateAnswer(isCorrect, tr, choice.label, btn);
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderBorderIntlMcq(st) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const allCountries = ["Pakistan", "China", "Nepal", "Bhutan", "Bangladesh", "Myanmar", "Afghanistan"];
  const correct = st.intlBorders[Math.floor(Math.random() * st.intlBorders.length)];
  const distractors = allCountries.filter((c) => !st.intlBorders.includes(c)).sort(() => Math.random() - 0.5).slice(0, 3);
  [correct, ...distractors].sort(() => Math.random() - 0.5).forEach((cName) => {
    const isCorrect = st.intlBorders.includes(cName);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = cName;
    if (isCorrect) btn.dataset.isCorrect = "true";
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(isCorrect, { id: st.id, name: `${st.name} (${st.intlBorders.join(", ")})`, cx: st.cx, cy: st.cy }, cName, btn);
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderNeighborCountMcq(st) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const correctCount = (st.neighbors || []).length;
  const set = new Set([correctCount]);
  [correctCount - 2, correctCount - 1, correctCount + 1, correctCount + 2, 0, 3, 5].forEach((n) => {
    if (n >= 0 && set.size < 4) set.add(n);
  });
  [...set].sort((a, b) => a - b).forEach((n) => {
    const isCorrect = n === correctCount;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `${n} ${n === 1 ? "State/UT" : "States/UTs"}`;
    if (isCorrect) btn.dataset.isCorrect = "true";
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      const hintEl = document.getElementById("hintText");
      hintEl.textContent = `Neighbors: ${st.neighbors.length ? st.neighbors.join(", ") : "None (Island UT)"}`;
      hintEl.classList.remove("hidden");
      evaluateAnswer(isCorrect, { id: st.id, name: `${st.name} (${correctCount})`, cx: st.cx, cy: st.cy }, String(n), btn);
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderOrderDrill(q) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  q.items.forEach((it) => {
    const label = q.isCapital ? `${it.capital} (${it.stateId})` : it.name;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.ordId = it.id;
    btn.className = "p-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-teal-500 transition flex items-center justify-center gap-1.5";
    btn.textContent = label;
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      const idx = currentSession.orderSelected.indexOf(it.id);
      if (idx !== -1) currentSession.orderSelected.splice(idx, 1);
      else currentSession.orderSelected.push(it.id);

      mcqBox.querySelectorAll("button").forEach((b) => {
        const pos = currentSession.orderSelected.indexOf(b.dataset.ordId);
        const rawItem = q.items.find((x) => x.id === b.dataset.ordId);
        const rawLbl = q.isCapital ? `${rawItem.capital} (${rawItem.stateId})` : rawItem.name;
        if (pos !== -1) {
          b.className = "p-2.5 rounded-xl border-2 border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-xs font-extrabold text-center transition";
          b.textContent = `${pos + 1}. ${rawLbl}`;
        } else {
          b.className = "p-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-teal-500 transition";
          b.textContent = rawLbl;
        }
      });

      if (currentSession.orderSelected.length === 4) {
        const correctIds = q.correctOrder.map((x) => x.id);
        const isCorrect = correctIds.every((id, i) => currentSession.orderSelected[i] === id);
        const orderReadable = q.correctOrder.map((x) => {
          const nm = q.isCapital ? x.capital : x.name;
          const coord = q.orderType === "NS" ? `${x.lat.toFixed(1)}°N` : `${x.lon.toFixed(1)}°E`;
          return `${nm} (${coord})`;
        }).join(" ➔ ");
        const hintEl = document.getElementById("hintText");
        hintEl.textContent = `🧭 Exact Order: ${orderReadable}`;
        hintEl.classList.remove("hidden");
        evaluateAnswer(isCorrect, { id: q.id, name: orderReadable }, "Your Order", null);
      }
    };
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(optLabel === correctState, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

function renderEmblemImageMcqChoices(correctEmb) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const pool = EMBLEMS_DATA.filter((e) => e.distinctSeal && e.id !== correctEmb.id);
  const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [correctEmb, ...distractors].sort(() => Math.random() - 0.5);

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "relative p-2 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:border-teal-500 transition flex flex-col items-center justify-center gap-1";

    const inspectBtn = document.createElement("span");
    inspectBtn.setAttribute("role", "button");
    inspectBtn.setAttribute("aria-label", "Enlarge emblem");
    inspectBtn.title = "Inspect emblem full-size";
    inspectBtn.className = "absolute top-1.5 right-1.5 z-10 w-7 h-7 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white text-xs flex items-center justify-center shadow transition cursor-zoom-in";
    inspectBtn.textContent = "🔍";
    inspectBtn.onclick = (e) => { e.stopPropagation(); openEmblemLightbox(opt, true); };

    const imgBox = document.createElement("div");
    imgBox.className = "w-28 h-28 sm:w-36 sm:h-36 rounded-xl bg-white p-1.5 flex items-center justify-center";
    const img = document.createElement("img");
    img.className = "w-full h-full object-contain";
    applyEmblemImage(img, opt);
    imgBox.appendChild(img);

    const caption = document.createElement("span");
    caption.className = "emblem-opt-label hidden text-[10px] font-extrabold text-slate-700 dark:text-slate-200 truncate max-w-full";
    caption.textContent = opt.name;

    btn.appendChild(inspectBtn);
    btn.appendChild(imgBox);
    btn.appendChild(caption);

    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      mcqBox.querySelectorAll(".emblem-opt-label").forEach((el) => el.classList.remove("hidden"));
      evaluateAnswer(opt.id === correctEmb.id, correctEmb, opt.name, btn, opt);
    };
    if (opt.id === correctEmb.id) btn.dataset.isCorrect = "true";
    mcqBox.appendChild(btn);
  });
}

function renderGenericStateMcq(correctItem, sourcePool) {
  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  const resolvedSt = resolveItemStateMeta(correctItem);
  const correctState = correctItem.state || (resolvedSt ? resolvedSt.name : "");
  const seen = new Set([correctState]);
  const distractors = [];

  for (const s of [...sourcePool].sort(() => Math.random() - 0.5)) {
    const stName = s.state || (resolveItemStateMeta(s) ? resolveItemStateMeta(s).name : "");
    if (s.id !== correctItem.id && stName && !seen.has(stName)) {
      seen.add(stName);
      distractors.push(stName);
      if (distractors.length === 3) break;
    }
  }
  if (distractors.length < 3 && typeof STATES_META !== "undefined") {
    for (const st of [...STATES_META].sort(() => Math.random() - 0.5)) {
      if (!seen.has(st.name)) {
        seen.add(st.name);
        distractors.push(st.name);
        if (distractors.length === 3) break;
      }
    }
  }

  const options = [correctState, ...distractors].sort(() => Math.random() - 0.5);
  options.forEach((optLabel) => {
    const isCorrect = optLabel === correctState;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = optLabel;
    if (isCorrect) btn.dataset.isCorrect = "true";
    btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
    btn.onclick = () => {
      if (currentSession.answeredCurrent) return;
      evaluateAnswer(isCorrect, correctItem, optLabel, btn, null);
    };
    mcqBox.appendChild(btn);
  });
}

// --- Map Tap Dispatcher ---
function handleFeatureTap(layerCategory, item) {
  if (layerCategory === "states") {
    const statesLayerEl = document.getElementById("statesLayer");
    if (statesLayerEl && statesLayerEl.classList.contains("states-non-interactive")) return;
  }
  if (currentSession.moduleId === "master_quiz" && currentSession.mode === "quiz") {
    if (typeof handleMasterMapTap === "function") handleMasterMapTap(layerCategory, item);
    return;
  }
  if (currentSession.mode === "study") {
    if ((currentSession.moduleId === "emblems" && layerCategory === "states") || layerCategory === "emblems") {
      const emb = layerCategory === "emblems" ? item : getEmblemByStateId(item.id);
      const st = STATES_META.find((s) => s.id === (emb ? emb.stateId : item.id));
      if (emb) {
        resetAllMapHighlights();
        if (st) highlightFeatureOnMap("states", st, "#F59E0B", false);
        if (layerCategory === "emblems") highlightFeatureOnMap("emblems", emb, "#F59E0B", false);
        openBottomSheet("emblems", emb);
      }
      return;
    }
    if ((currentSession.moduleId === "capitals_quiz" && layerCategory === "states") || layerCategory === "capitals_quiz") {
      const cap = layerCategory === "capitals_quiz" ? item : getCapitalByStateId(item.id);
      const st = STATES_META.find((s) => s.id === (cap ? cap.stateId : item.id));
      if (cap) {
        resetAllMapHighlights();
        if (st) highlightFeatureOnMap("states", st, "#F59E0B", false);
        openBottomSheet("capitals_quiz", cap);
      }
      return;
    }
    resetAllMapHighlights();
    if (
      typeof activeGenericStudyFilterByModule === "object" &&
      activeGenericStudyFilterByModule[currentSession.moduleId] &&
      activeGenericStudyFilterByModule[currentSession.moduleId] !== "all" &&
      typeof applyGenericStudyFilter === "function"
    ) {
      applyGenericStudyFilter(currentSession.moduleId, activeGenericStudyFilterByModule[currentSession.moduleId]);
    }
    highlightFeatureOnMap(layerCategory, item, "#F59E0B", false);
    openBottomSheet(layerCategory, item);
    return;
  }

  if (currentSession.answeredCurrent) return;

  const modId = currentSession.moduleId;
  const sub = currentSession.subMode;
  const target = currentSession.questions[currentSession.currentIndex];

  if (modId === "emblems" && sub === "emblem_to_map" && layerCategory === "states") {
    evaluateAnswer(item.id === target.stateId, target, item.name, null, item);
    return;
  }
  if (modId === "capitals_quiz" && sub === "cap_to_map" && layerCategory === "states") {
    evaluateAnswer(item.id === target.stateId, { id: target.id, name: `${target.capital} (${target.stateName})`, stateId: target.stateId }, item.name, null, item);
    return;
  }
  if (modId === "tribes_pvtg" && sub === "tribe_to_map" && layerCategory === "states") {
    evaluateAnswer(item.id === target.stateId, target, item.name, null, item);
    return;
  }
  if (isGenericModule(modId) && sub === "item_to_map" && layerCategory === "states") {
    const expectedSt = resolveItemStateMeta(target);
    const isMatch = expectedSt
      ? item.id === expectedSt.id
      : normalizeName(item.name) === normalizeName(target.state);
    const evalTarget = expectedSt && !target.stateId
      ? Object.assign({}, target, { stateId: expectedSt.id })
      : target;
    evaluateAnswer(isMatch, evalTarget, item.name, null, item);
    return;
  }

  if (layerCategory !== modId) return;
  if ((modId === "states" || modId === "districts") && sub !== "locate") return;
  if (isGenericModule(modId) && sub !== "point_to_map") return;

  evaluateAnswer(item.id === target.id, target, item.name, null, item);
}

function revealSingleGenericPin(modId, target, hexColor) {
  const layerEl = document.getElementById(`${modId}Layer`);
  if (!layerEl || !target || !target.id) return;
  getGenericModuleData(modId).forEach((item) => {
    const el = document.getElementById(`shape_${item.id}`);
    if (el) el.style.display = item.id === target.id ? "" : "none";
    document.querySelectorAll(`.generic-boundary-line[data-item-id="${item.id}"]`).forEach((ln) => {
      ln.style.display = item.id === target.id ? "" : "none";
    });
    document.querySelectorAll(`.generic-hit-line[data-item-id="${item.id}"]`).forEach((hl) => {
      hl.style.display = item.id === target.id ? "" : "none";
    });
    document.querySelectorAll(`.generic-pin-hit[data-item-id="${item.id}"]`).forEach((hc) => {
      hc.style.display = item.id === target.id ? "" : "none";
    });
    document.querySelectorAll(`.generic-region-poly[data-item-id="${item.id}"]`).forEach((poly) => {
      poly.style.display = item.id === target.id ? "" : "none";
    });
  });
  layerEl.classList.remove("hidden");
  highlightFeatureOnMap(modId, target, hexColor, true);
}

// --- Answer Evaluation, Weak Spots & Summary ---
function evaluateAnswer(isCorrect, target, userChoiceLabel, clickedBtn = null, tappedItem = null) {
  currentSession.answeredCurrent = true;
  const modId = currentSession.moduleId;
  const mod = MODULES_CONFIG.find((m) => m.id === modId);

  if (target && target.id && !String(target.id).startsWith("ORD_")) {
    recordWeakSpot(modId, target.id, isCorrect);
  }

  const stateLinkedModules = ["emblems", "capitals_quiz", "tribes_pvtg"];
  const isGeneric = isGenericModule(modId);
  const isPointQuiz = isGeneric && isGenericPointQuizMode(currentSession.subMode);
  const isStateLinked = stateLinkedModules.includes(modId) || (isGeneric && !isPointQuiz);
  const targetStateMeta = target
    ? (target.stateId ? STATES_META.find((s) => s.id === target.stateId) : (isGeneric ? resolveItemStateMeta(target) : null))
    : null;

  if (isCorrect) {
    currentSession.score += 1;
    currentSession.streak += 1;
    userProgress.xp += mod ? mod.xpReward : 15;
    saveProgress();

    document.getElementById("streakDisplay").textContent = String(currentSession.streak);
    if (isStateLinked && targetStateMeta) {
      highlightFeatureOnMap("states", targetStateMeta, "#10B981", true);
    }
    if (isGeneric && (currentSession.subMode === "item_to_state" || currentSession.subMode === "item_to_map") && target && target.id) {
      revealSingleGenericPin(modId, target, "#10B981");
    } else if (modId === "districts" && currentSession.subMode === "dist_to_state" && target && target.id) {
      const dl = document.getElementById("districtsLayer");
      const dbl = document.getElementById("districtsStateBordersLayer");
      if (dl) dl.classList.remove("hidden");
      if (dbl) dbl.classList.remove("hidden");
      highlightFeatureOnMap("districts", target, "#10B981", true);
      if (target.cx && target.cy) focusRegion(target.cx, target.cy, Math.max(currentMapZoomK || 1.8, 3.0));
    } else if (!isStateLinked && target && target.id && !String(target.id).startsWith("ORD_") && !String(target.id).startsWith("STQ_") && !String(target.id).startsWith("DISTQ_") && !String(target.id).startsWith("MCQ_")) {
      highlightFeatureOnMap(modId, target, "#10B981", true);
    }
    if (clickedBtn) {
      clickedBtn.classList.remove("bg-slate-50", "dark:bg-slate-800/80", "bg-white", "dark:bg-slate-800/90", "border-slate-200", "dark:border-slate-700", "hover:border-teal-500", "hover:border-rose-500");
      clickedBtn.classList.add("bg-emerald-600", "text-white", "border-emerald-600");
    }
  } else {
    currentSession.streak = 0;
    document.getElementById("streakDisplay").textContent = "0";
    if (clickedBtn) {
      clickedBtn.classList.remove("bg-slate-50", "dark:bg-slate-800/80", "bg-white", "dark:bg-slate-800/90", "border-slate-200", "dark:border-slate-700", "hover:border-teal-500", "hover:border-rose-500");
      clickedBtn.classList.add("bg-rose-600", "text-white", "border-rose-600");
    }

    if (isStateLinked) {
      if (tappedItem && tappedItem.lon) highlightFeatureOnMap("states", tappedItem, "#EF4444", false);
      if (targetStateMeta) {
        highlightFeatureOnMap("states", targetStateMeta, "#10B981", true);
        focusRegion(targetStateMeta.cx, targetStateMeta.cy, targetStateMeta.isSmall ? 2.8 : 1.65);
      }
      if (isGeneric && (currentSession.subMode === "item_to_state" || currentSession.subMode === "item_to_map") && target && target.id) {
        revealSingleGenericPin(modId, target, "#10B981");
      }
    } else {
      if (tappedItem) highlightFeatureOnMap(modId, tappedItem, "#EF4444", false);
      if (modId === "districts" && currentSession.subMode === "dist_to_state" && target && target.id) {
        const dl = document.getElementById("districtsLayer");
        const dbl = document.getElementById("districtsStateBordersLayer");
        if (dl) dl.classList.remove("hidden");
        if (dbl) dbl.classList.remove("hidden");
      }
      if (target && target.id && !String(target.id).startsWith("ORD_") && !String(target.id).startsWith("STQ_") && !String(target.id).startsWith("DISTQ_") && !String(target.id).startsWith("MCQ_")) {
        highlightFeatureOnMap(modId, target, "#10B981", true);
        if (modId === "districts" && target.cx && target.cy && (activeDistrictStatesList.length > 1 || currentSession.subMode === "dist_to_state")) {
          focusRegion(target.cx, target.cy, Math.max(currentMapZoomK || 1.8, 3.0));
        } else if (isPointQuiz && target.cx && target.cy) {
          focusRegion(target.cx, target.cy, (target.stateId === "AN" || target.stateId === "LD") ? 2.6 : 1.8);
        } else if (modId !== "districts" && target.cx) {
          focusRegion(target.cx, target.cy, 1.65);
        }
      }
    }
  }

  // Reveal all emblem option names & highlight the right MCQ choice in green
  const mcqBox = document.getElementById("mcqOptionsContainer");
  if (mcqBox && !mcqBox.classList.contains("hidden")) {
    mcqBox.querySelectorAll(".emblem-opt-label").forEach((el) => el.classList.remove("hidden"));
    mcqBox.querySelectorAll("button").forEach((b) => {
      b.disabled = true;
      if (b.dataset.isCorrect === "true") {
        b.classList.remove("bg-slate-50", "dark:bg-slate-800/80", "bg-white", "dark:bg-slate-800/90", "border-slate-200", "dark:border-slate-700");
        b.classList.add("bg-emerald-600", "text-white", "border-emerald-600", "ring-2", "ring-emerald-400");
      } else if (b !== clickedBtn) {
        b.classList.add("opacity-60");
      }
    });
  }

  // Show inline feedback banner with manual Next Question / Finish Quiz button
  const answerText = target ? (target.name || target.stateName || target.answer || "") : "";
  const skipBtn = document.getElementById("skipQuestionBtn");
  if (skipBtn) skipBtn.classList.add("hidden");

  const fbBar = document.getElementById("quizFeedbackBar");
  const fbTitle = document.getElementById("quizFeedbackTitle");
  const fbNote = document.getElementById("quizFeedbackNote");
  const nextBtn = document.getElementById("nextQuestionBtn");

  if (fbBar && fbTitle && nextBtn) {
    const isLast = currentSession.currentIndex + 1 >= currentSession.questions.length;
    fbBar.className = isCorrect
      ? "rounded-2xl border p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 transition"
      : "rounded-2xl border p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 transition";
    fbTitle.textContent = isCorrect
      ? `✅ Correct! ${answerText}`
      : `❌ ${userChoiceLabel} — Correct Answer: ${answerText}`;

    const qObj = currentSession.questions[currentSession.currentIndex] || {};
    let extraNote = "";
    if (qObj.separates) {
      extraNote = `Separates: ${qObj.separates}`;
    } else if (currentSession.moduleId === "districts" && !qObj.explanation) {
      const coordText = (typeof qObj.lat === "number" && typeof qObj.lon === "number")
        ? ` (${qObj.lat.toFixed(2)}°N, ${qObj.lon.toFixed(2)}°E)`
        : "";
      extraNote = qObj.upscNote
        ? qObj.upscNote
        : (qObj.fact ? `${qObj.fact}${coordText}` : "");
    } else {
      extraNote = qObj.explanation || qObj.upscNote || "";
    }
    if (fbNote) {
      const hintAlreadyVisible = !document.getElementById("hintText")?.classList.contains("hidden");
      if (extraNote && !hintAlreadyVisible) {
        fbNote.textContent = extraNote;
        fbNote.classList.remove("hidden");
      } else {
        fbNote.textContent = "";
        fbNote.classList.add("hidden");
      }
    }

    nextBtn.className = isCorrect
      ? "px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm shrink-0 transition flex items-center justify-center gap-1.5"
      : "px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-extrabold shadow-sm shrink-0 transition flex items-center justify-center gap-1.5";
    nextBtn.innerHTML = isLast
      ? `<span>Finish Quiz</span><span>🏆</span>`
      : `<span>Next Question</span><span>➔</span>`;
    fbBar.classList.remove("hidden");
    syncQuizBottomDock();
    fbBar.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    showToast(isCorrect ? `✅ Correct! ${answerText}` : `❌ ${userChoiceLabel} — Answer: ${answerText}`);
  }
}

function goToNextQuestion() {
  if (!currentSession.answeredCurrent) return;
  if (currentSession.moduleId === "master_quiz") {
    const outOfLives = currentSession.masterMode === "sudden_death" && currentSession.masterLives <= 0;
    currentSession.currentIndex += 1;
    if (!outOfLives && currentSession.currentIndex < currentSession.questions.length) {
      loadMasterQuestion();
    } else {
      finishMasterQuizSession();
    }
    return;
  }
  currentSession.currentIndex += 1;
  if (currentSession.currentIndex < currentSession.questions.length) {
    loadQuestion();
  } else {
    finishQuizSession();
  }
}

function skipCurrentQuestion() {
  if (currentSession.answeredCurrent) return;
  const target = currentSession.questions[currentSession.currentIndex];
  if (currentSession.moduleId === "master_quiz" && typeof evaluateMasterAnswer === "function") {
    evaluateMasterAnswer(false, target, "Skipped", null, null, true);
    return;
  }
  evaluateAnswer(false, target, "Skipped");
}

function showQuestionHint() {
  if (currentSession.moduleId === "master_quiz" && typeof showMasterQuestionHint === "function") {
    showMasterQuestionHint();
    return;
  }
  const q = currentSession.questions[currentSession.currentIndex];
  if (!q) return;
  const hintEl = document.getElementById("hintText");
  if (currentSession.moduleId === "emblems") {
    hintEl.textContent = `💡 Adopted ${q.year} • Symbols: ${q.keySymbols}`;
  } else if (currentSession.moduleId === "capitals_quiz") {
    hintEl.textContent = `💡 ${q.geo || q.explanation || q.upscNote}`;
  } else if (currentSession.moduleId === "tribes_pvtg") {
    hintEl.textContent = `💡 ${q.region ? `Region: ${q.region}. ` : ""}${q.fact || q.explanation || ""}`;
  } else if (currentSession.moduleId === "districts") {
    const coordStr = (typeof q.lat === "number" && typeof q.lon === "number")
      ? ` • ${q.lat.toFixed(2)}°N, ${q.lon.toFixed(2)}°E`
      : "";
    if (currentSession.subMode === "dist_to_state") {
      hintEl.textContent = `💡 Region: ${q.stateRegion || q.region || "India"}${coordStr}${q.upscNote ? ` • ${q.upscNote}` : ""}`;
    } else {
      hintEl.textContent = `💡 ${q.state ? `State: ${q.state}` : ""}${q.stateRegion ? ` (${q.stateRegion} India)` : ""}${coordStr}${q.upscNote ? ` • ${q.upscNote}` : ""}`;
    }
  } else if (q.wetlandType) {
    const isStateMcq = currentSession.subMode === "item_to_state";
    const parts = [
      `Type: ${q.wetlandType}`,
      q.basin ? `Basin: ${q.basin}` : "",
      q.areaLabel ? `Area: ${q.areaLabel}` : "",
      q.designated ? `Designated: ${q.designated}` : "",
      q.species ? `Fauna: ${q.species}` : "",
      q.montreuxRecord === "current" ? "ON MONTREUX RECORD" : (q.montreuxRecord === "removed" ? "Removed from Montreux Record (2002)" : ""),
      !isStateMcq && q.district ? `District: ${q.district}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.riversMeeting) {
    const isStateMcq = currentSession.subMode === "item_to_state";
    const parts = [
      `Rivers: ${q.riversMeeting}`,
      q.resultingRiver ? `Forms: ${q.resultingRiver}` : "",
      q.basin ? `Basin: ${q.basin}` : "",
      q.elevation ? `Elev: ${q.elevation}` : "",
      !isStateMcq && q.district ? `District: ${q.district}` : "",
      q.prayagOrder ? `Panch Prayag #${q.prayagOrder} (N→S)` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.separates || q.connects) {
    const parts = [
      q.separates ? `Separates: ${q.separates}` : "",
      q.connects ? `Connects: ${q.connects}` : "",
      q.width ? `Width: ${q.width}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.range && q.district) {
    const isStateMcq = currentSession.subMode === "item_to_state";
    const parts = [
      `Range: ${q.range}`,
      q.lengthKm ? `Length: ${q.lengthKm}` : "",
      q.river ? `Feeds: ${q.river}` : "",
      !isStateMcq ? `District: ${q.district}` : "",
      q.elevation ? `Elev: ${q.elevation}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.macroDivision && q.keyFeatures) {
    const parts = [
      q.formation ? `Formation: ${q.formation}` : "",
      q.elevation ? `Elev: ${q.elevation}` : "",
      q.extent ? `Extent: ${q.extent}` : "",
      q.keyFeatures ? `Features: ${q.keyFeatures}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.rockType && q.highestPeak) {
    const parts = [
      `Rocks: ${q.rockType}`,
      q.elevation ? `Elev: ${q.elevation}` : "",
      q.rivers ? `Rivers: ${q.rivers}` : "",
      q.highestPeak ? `Peak: ${q.highestPeak}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.nickname || q.swachhTag || q.unescoTag) {
    const parts = [
      q.nickname ? `Known as: ${q.nickname}` : "",
      q.river ? `River/Coast: ${q.river}` : "",
      q.unescoTag ? `UNESCO: ${q.unescoTag}` : "",
      q.swachhTag ? `Swachh: ${q.swachhTag}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.damType) {
    const isStateMcq = currentSession.subMode === "item_to_state";
    const parts = [
      q.river ? `River: ${q.river}` : "",
      q.basin ? `Basin: ${q.basin}` : "",
      `Type: ${q.damType}`,
      q.heightM ? `Height/Spec: ${q.heightM}` : "",
      q.capacity ? `Cap: ${q.capacity}` : "",
      !isStateMcq && q.district ? `District: ${q.district}` : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else if (q.harborType) {
    const parts = [
      q.coast ? `${q.coast}` : "",
      `Type: ${q.harborType}`,
      q.draftM ? `Draft: ${q.draftM}` : "",
      q.specialty ? `Focus: ${q.specialty}` : "",
      q.greenH2Hub ? "Green H2 Hub" : "",
      q.transshipment ? "Transshipment Hub" : ""
    ].filter(Boolean);
    hintEl.textContent = `💡 ${parts.join(" • ")}`;
  } else {
    hintEl.textContent = `💡 ${q.region ? `Region: ${q.region}. ` : ""}${q.upscNote || q.fact || q.explanation || "Check geographic coordinates!"}`;
  }
  hintEl.classList.remove("hidden");
}

function finishQuizSession() {
  if (currentSession.moduleId === "master_quiz" && typeof finishMasterQuizSession === "function") {
    finishMasterQuizSession();
    return;
  }
  const masterPanel = document.getElementById("masterSummaryPanel");
  if (masterPanel) masterPanel.classList.add("hidden");
  const total = currentSession.questions.length;
  const acc = Math.round((currentSession.score / Math.max(total, 1)) * 100);
  const mod = MODULES_CONFIG.find((m) => m.id === currentSession.moduleId);
  const earned = currentSession.score * (mod ? mod.xpReward : 15);

  if (mod) {
    userProgress.mastered = userProgress.mastered || {};
    userProgress.mastered[mod.id] = Math.max(Number(userProgress.mastered[mod.id] || 0), acc);
    saveProgress();
  }

  document.getElementById("summarySubtitle").textContent = currentSession.moduleId === "districts"
    ? `${typeof getDistrictQuizScopeLabel === "function" ? getDistrictQuizScopeLabel() : activeDistrictState.name} Districts`
    : (mod ? mod.title : "Quiz Complete");
  document.getElementById("summaryScore").textContent = `${currentSession.score}/${total}`;
  document.getElementById("summaryAccuracy").textContent = `${acc}%`;
  document.getElementById("summaryXp").textContent = `+${earned}`;

  const backBtn = document.getElementById("summaryBackBtn");
  if (backBtn) {
    backBtn.textContent =
      currentSession.moduleId === "emblems" ? "All Emblems"
      : currentSession.moduleId === "capitals_quiz" ? "All Capitals"
      : currentSession.moduleId === "tribes_pvtg" ? "All Tribes"
      : currentSession.moduleId === "districts" ? "All Districts"
      : (mod && mod.hasDirectory && isGenericModule(mod)) ? `All ${mod.title}`
      : "All Modules";
  }

  switchView("summaryView");
}
