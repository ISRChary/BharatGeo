// =========================================================================
// MASTER QUIZ ARENA — Cross-Module Multi-Mode UPSC Challenge Engine
// Pulls live across all 19+ active modules (240+ Prelims MCQs, 700+ items)
// Modes: Grand Mix | Prelims Marathon | Tap-the-Map | Rapid Fire (15s) |
//        N-S / W-E Order (Single-Module) | Sudden Death (3 Lives)
// =========================================================================

const MASTER_QUIZ_MODES = [
  { id: "mix", icon: "⚡", title: "Grand Mix", desc: "All formats blended" },
  { id: "prelims", icon: "🎯", title: "Prelims Marathon", desc: "350+ curated UPSC MCQs" },
  { id: "map_hunt", icon: "🗺️", title: "Tap-the-Map", desc: "Locate States on map" },
  { id: "rapid", icon: "⏱️", title: "Rapid Fire 15s", desc: "Beat the clock (+5 XP)" },
  { id: "order", icon: "🧭", title: "N-S / W-E Order", desc: "Rank 4 from 1 module" },
  { id: "sudden_death", icon: "💀", title: "Sudden Death", desc: "3 lives survival run" }
];

const MASTER_LENGTH_OPTIONS = [
  { val: 15, label: "15 Qs" },
  { val: 25, label: "25 Qs" },
  { val: 50, label: "50 Qs" },
  { val: 100, label: "100 Qs" },
  { val: 999, label: "All" },
  { val: -1, label: "🔁 Weak" }
];

let _masterTimerId = null;
let _masterQuestionStartedAt = 0;
let _masterLastWeakestModId = null;
let _masterSavedPrefModules = null;

function getMasterActiveModules() {
  if (typeof MODULES_CONFIG === "undefined") return [];
  return MODULES_CONFIG.filter((m) => m.active);
}

function getMasterSelectedModuleIds() {
  const activeIds = new Set(getMasterActiveModules().map((m) => m.id));
  if (!(typeof masterQuizModules !== "undefined" && masterQuizModules instanceof Set)) {
    masterQuizModules = new Set(activeIds);
  }
  const filtered = [...masterQuizModules].filter((id) => activeIds.has(id));
  return filtered;
}

function getMasterModulePrelims(modId) {
  if (modId === "states") return typeof STATES_PRELIMS_QS !== "undefined" ? STATES_PRELIMS_QS : [];
  if (modId === "capitals_quiz") return typeof CAPITALS_PRELIMS_QS !== "undefined" ? CAPITALS_PRELIMS_QS : [];
  if (modId === "emblems") return typeof EMBLEMS_PRELIMS_QS !== "undefined" ? EMBLEMS_PRELIMS_QS : [];
  if (modId === "tribes_pvtg") return typeof TRIBES_PRELIMS_QS !== "undefined" ? TRIBES_PRELIMS_QS : [];
  if (modId === "districts") return typeof DISTRICTS_PRELIMS_QS !== "undefined" ? DISTRICTS_PRELIMS_QS : [];
  if (typeof isGenericModule === "function" && isGenericModule(modId)) {
    return typeof getGenericModulePrelims === "function" ? getGenericModulePrelims(modId) : [];
  }
  return [];
}

function getMasterModuleItems(modId) {
  if (modId === "states") return typeof STATES_META !== "undefined" ? STATES_META : [];
  if (modId === "capitals_quiz") return typeof CAPITALS_DATA !== "undefined" ? CAPITALS_DATA : [];
  if (modId === "emblems") return typeof EMBLEMS_DATA !== "undefined" ? EMBLEMS_DATA.filter((e) => e.distinctSeal) : [];
  if (modId === "tribes_pvtg") return typeof TRIBES_DATA !== "undefined" ? TRIBES_DATA : [];
  if (modId === "rivers") return typeof RIVERS_DATA !== "undefined" ? RIVERS_DATA : [];
  if (modId === "mountains") return typeof MOUNTAINS_DATA !== "undefined" ? MOUNTAINS_DATA : [];
  if (modId === "lakes") return typeof LAKES_DATA !== "undefined" ? LAKES_DATA : [];
  if (modId === "reserves") return typeof RESERVES_DATA !== "undefined" ? RESERVES_DATA : [];
  if (modId === "districts") {
    if (typeof DISTRICTS_NOTABLE_FACTS === "undefined") return [];
    const distQs = typeof DISTRICTS_PRELIMS_QS !== "undefined" ? DISTRICTS_PRELIMS_QS : [];
    const byName = {};
    distQs.forEach((dq) => {
      if (dq.districtName) byName[String(dq.districtName).toLowerCase()] = dq;
    });
    return Object.entries(DISTRICTS_NOTABLE_FACTS).map(([slug, fact]) => {
      const pretty = slug.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const dq = byName[slug.toLowerCase()] || byName[pretty.toLowerCase()] || null;
      const st = dq && dq.stateId && typeof STATES_META !== "undefined"
        ? STATES_META.find((s) => s.id === dq.stateId)
        : null;
      return {
        id: `DIST_N_${slug}`,
        name: dq && dq.districtName ? dq.districtName : pretty,
        stateId: st ? st.id : "",
        state: st ? st.name : "",
        region: (dq && dq.region) || (st ? st.region : ""),
        fact,
        upscNote: fact
      };
    });
  }
  const mod = typeof getModuleConfig === "function" ? getModuleConfig(modId) : null;
  if (mod && typeof isGenericModule === "function" && isGenericModule(mod)) {
    return typeof getGenericModuleData === "function" ? getGenericModuleData(mod) : [];
  }
  return [];
}

function getMasterItemLatLon(item) {
  if (!item) return null;
  if (typeof item.lat === "number" && typeof item.lon === "number") {
    return { lat: item.lat, lon: item.lon };
  }
  if (typeof item.capLat === "number" && typeof item.capLon === "number") {
    return { lat: item.capLat, lon: item.capLon };
  }
  if (Array.isArray(item.coords) && item.coords.length > 0) {
    if (typeof item.coords[0] === "number" && typeof item.coords[1] === "number") {
      return { lon: item.coords[0], lat: item.coords[1] };
    }
    if (Array.isArray(item.coords[0]) && typeof item.coords[0][0] === "number") {
      const mid = item.coords[Math.floor(item.coords.length / 2)];
      return { lon: mid[0], lat: mid[1] };
    }
  }
  if (typeof getItemLatLon === "function") return getItemLatLon(item);
  return null;
}

function resolveMasterStateMeta(item) {
  if (!item || typeof STATES_META === "undefined") return null;
  const rawState = String(item.state || "");
  if (/\b(pakistan|bangladesh|pok|tibet|china|nepal|bhutan|myanmar)\b/i.test(rawState) && !/\b(border|claim)\b/i.test(rawState)) {
    return null;
  }
  if (/\b(pok|pakistan province|sindh\/punjab|rangpur div)/i.test(rawState)) return null;
  if (item.stateId) {
    const byId = STATES_META.find((s) => s.id === item.stateId);
    if (byId) return byId;
  }
  if (rawState) {
    const first = rawState.split(/[\/,(]/)[0].trim().toLowerCase();
    const byName = STATES_META.find((s) => s.name.toLowerCase() === first || s.name.toLowerCase() === rawState.toLowerCase());
    if (byName) return byName;
  }
  return null;
}

function getMasterShortLabel(mod) {
  if (!mod) return "Module";
  const map = {
    states: "States & UTs",
    capitals_quiz: "Capitals",
    emblems: "Emblems",
    districts: "Districts",
    intl_borders: "Intl Borders",
    maritime_channels: "Channels & Bays",
    tribes_pvtg: "Tribes & PVTGs",
    rivers: "Rivers",
    river_confluences: "Prayags & Sangams",
    glaciers: "Glaciers",
    physiographic: "Physiographic",
    mountains: "Mountains",
    plateaus: "Plateaus & Hills",
    lakes: "Lakes",
    reserves: "Reserves",
    cities: "Cities",
    dams: "Dams & Projects",
    sea_ports: "Sea Ports",
    ramsar: "Ramsar Wetlands",
    heritage_sites: "UNESCO Sites",
    passes: "Mountain Passes",
    waterfalls: "Waterfalls",
    coastal_plains: "Coasts & Islands",
    soils: "Soils",
    monsoon_climate: "Climate Zones",
    biosphere: "Biosphere Res.",
    elephant_reserves: "Elephant Res.",
    national_parks: "National Parks",
    bird_sanctuaries: "Bird Sanctuaries",
    mangroves: "Mangroves",
    coral_reefs: "Coral Reefs",
    species_news: "Species & Habitats",
    nuclear_plants: "Nuclear Plants",
    renewable_parks: "Renewable Parks",
    waterways: "Waterways",
    airports: "Airports",
    industrial_corridors: "Ind. Corridors",
    national_highways: "Nat. Highways",
    critical_minerals: "Critical Minerals",
    coal_mines: "Coalfields",
    iron_mines: "Iron Ore",
    bauxite_mines: "Bauxite & Copper",
    manganese_mines: "Manganese & Mica",
    oil_refineries: "Oil & Refineries",
    dances: "Dances",
    gi_tags: "GI Tags",
    mahajanapadas: "Mahajanapadas",
    ashoka_edicts: "Ashoka Edicts",
    temple_arch: "Temple Arch.",
    stone_age: "Stone Age",
    geological: "Geo Monuments",
    indus_valley: "Indus Valley",
    schedules_371: "5th/6th & 371",
    seismic_hazards: "Seismic & Hazards",
    forest_types: "Forest Types",
    wildlife_sanctuaries: "Wildlife Sanct.",
    science_defence: "ISRO & Defence",
    railway_zones: "Railways",
    inc_sessions: "INC & Freedom",
    ancient_ports: "Ancient Ports"
  };
  return map[mod.id] || mod.title;
}

function maskAnswerInClue(clue, answerName) {
  if (!clue || !answerName) return clue || "";
  let out = String(clue);
  const parts = String(answerName)
    .replace(/[()]/g, " ")
    .split(/[\/,\-–]+|\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 4 && !/^(river|lake|peak|range|pass|port|dam|project|state|india|island|islands|minor|major|temple|city|site|gulf|bay|strait|channel|creek|plateau|hills|glacier|sangam|prayag|wildlife|national|park|reserve|tiger|basin|border|line|north|south|east|west|upper|lower|great|little)$/i.test(w));
  const fullClean = String(answerName).split("(")[0].trim();
  if (fullClean.length >= 3) {
    out = out.replace(new RegExp(fullClean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "_____");
  }
  parts.forEach((p) => {
    out = out.replace(new RegExp("\\b" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), "_____");
  });
  return out;
}

function buildMasterClue(modId, item) {
  if (!item) return "";
  if (modId === "states") return `Capital: ${item.capLabel || item.capital} • Region: ${item.region} India • Formed: ${item.formed}`;
  if (modId === "capitals_quiz") return ""; // handled as state_to_cap directly
  if (modId === "rivers") return `Origin: ${item.origin} • Region: ${item.region}. ${item.fact || ""}`;
  if (modId === "mountains") return `Type: ${item.type} • Elevation: ${item.elevation} • ${item.fact || ""}`;
  if (modId === "lakes") return `${item.type} • ${item.fact || ""}`;
  if (modId === "reserves") return `Flagship fauna: ${item.species} • ${item.fact || ""}`;
  if (modId === "ramsar") return `${item.wetlandType || item.category} • Basin: ${item.basin || "—"} • Famous Fauna: ${item.species || "—"} • Designated: ${item.designated || "—"}`;
  if (modId === "tribes_pvtg") return `${item.isPVTG ? "PVTG" : "Scheduled Tribe"} • Language: ${item.language || "—"} • ${item.fact || ""}`;
  if (modId === "river_confluences") return `Rivers meeting: ${item.riversMeeting}${item.resultingRiver ? ` → Forms ${item.resultingRiver}` : ""} • Basin: ${item.basin || ""}`;
  if (modId === "glaciers") return `Range: ${item.range} • Feeds: ${item.river || "—"} • Length: ${item.lengthKm || "—"}`;
  if (modId === "maritime_channels") return `${item.separates ? `Separates: ${item.separates}. ` : ""}${item.connects ? `Connects: ${item.connects}. ` : ""}${item.waterBody || ""}`;
  if (modId === "intl_borders") return `${item.drawnBy ? `Drawn/Signed: ${item.drawnBy}. ` : ""}${item.guardingForce ? `Guarded by: ${item.guardingForce}. ` : ""}${item.fact || ""}`;
  if (modId === "dams") return `River: ${item.river} • Type: ${item.damType || "—"} • ${item.heightM || item.capacity || item.fact || ""}`;
  if (modId === "sea_ports") return `${item.coast || ""} • ${item.harborType || ""} • ${item.specialty || item.fact || ""}`;
  if (modId === "cities") return `${item.nickname ? `Known as: ${item.nickname}. ` : ""}${item.river ? `On/near: ${item.river}. ` : ""}${item.unescoTag || item.fact || ""}`;
  if (modId === "plateaus") return `${item.rockType ? `Rocks: ${item.rockType}. ` : ""}${item.highestPeak ? `Highest Peak: ${item.highestPeak}. ` : ""}${item.rivers || item.fact || ""}`;
  if (modId === "physiographic") return `${item.macroDivision ? `${item.macroDivision}. ` : ""}${item.formation ? `Formation: ${item.formation}. ` : ""}${item.keyFeatures || item.fact || ""}`;
  if (modId === "heritage_sites") return `${item.category} • ${item.siteType || "—"} • Era/Dynasty: ${item.dynasty || "—"} • Inscribed: ${item.year || "—"}`;
  if (modId === "passes") return `Elevation: ${item.elevation || "—"} • Connects: ${item.connects || "—"} • ${item.fact || ""}`;
  if (modId === "waterfalls") return `River: ${item.river || "—"} • Height: ${item.heightM || "—"} • ${item.fact || ""}`;
  if (modId === "coastal_plains") return `Extent: ${item.extent || "—"} • ${item.fact || ""}`;
  if (modId === "soils") return `Extent: ${item.extent || "—"} • ${item.fact || ""}`;
  if (modId === "monsoon_climate") return `Status: ${item.status || "—"} • ${item.fact || ""}`;
  if (modId === "biosphere") return `${item.isMab ? "UNESCO MAB Reserve" : "National Biosphere Reserve"} • ${item.species || item.fact || ""}`;
  if (modId === "national_parks") return `${item.category} • ${item.species || ""} • ${item.fact || ""}`;
  if (modId === "nuclear_plants" || modId === "renewable_parks") return `${item.category} • Capacity: ${item.capacity || "—"} • ${item.status || ""}`;
  if (modId === "waterways") return `${item.category} • Length: ${item.lengthKm || "—"} • ${item.river || ""}`;
  if (modId === "indus_valley") return `River: ${item.river || "—"} • Excavator: ${item.excavator || "—"} • ${item.fact || ""}`;
  return item.fact || item.upscNote || "";
}

function getMasterWeakCountAcross(modIds) {
  let count = 0;
  modIds.forEach((id) => {
    if (typeof getWeakSpots === "function") count += getWeakSpots(id).length;
  });
  return count;
}

function countMasterResources(modIds) {
  let totalItems = 0;
  let totalPrelims = 0;
  modIds.forEach((id) => {
    totalItems += getMasterModuleItems(id).length;
    totalPrelims += getMasterModulePrelims(id).length;
  });
  return { totalItems, totalPrelims };
}

function openMasterQuizModal(fromActiveQuiz = false) {
  stopMasterTimer();
  const modal = document.getElementById("masterQuizModal");
  if (!modal) return;
  if (typeof masterQuizModules === "undefined" || !(masterQuizModules instanceof Set) || masterQuizModules.size === 0) {
    masterQuizModules = new Set(getMasterActiveModules().map((m) => m.id));
  }
  renderMasterQuizModal();
  modal.classList.remove("hidden");
  if (typeof armBackGuard === "function") armBackGuard();
  if (fromActiveQuiz) {
    const lbl = document.getElementById("masterStartBtnLabel");
    if (lbl) lbl.textContent = "Restart with New Selection";
  }
}

function closeMasterQuizModal() {
  const modal = document.getElementById("masterQuizModal");
  if (modal) modal.classList.add("hidden");
  if (typeof currentSession !== "undefined" && currentSession.moduleId === "master_quiz" && currentSession.mode === "quiz" && currentSession.masterMode === "rapid" && !currentSession.answeredCurrent) {
    const ws = document.getElementById("workspaceView");
    if (ws && !ws.classList.contains("hidden")) startMasterTimer();
  }
}

function toggleMasterQuizModule(modId) {
  if (!(masterQuizModules instanceof Set)) {
    masterQuizModules = new Set(getMasterActiveModules().map((m) => m.id));
  }
  if (masterQuizModules.has(modId)) masterQuizModules.delete(modId);
  else masterQuizModules.add(modId);
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderMasterQuizModal();
}

function setMasterQuizPreset(preset) {
  const active = getMasterActiveModules();
  if (preset === "all") {
    masterQuizModules = new Set(active.map((m) => m.id));
  } else if (preset === "none") {
    masterQuizModules = new Set();
  } else if (preset === "prelims") {
    masterQuizModules = new Set(active.filter((m) => getMasterModulePrelims(m.id).length > 0).map((m) => m.id));
  } else if (preset.startsWith("div_")) {
    masterQuizModules = new Set(active.filter((m) => m.division === preset).map((m) => m.id));
  }
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderMasterQuizModal();
}

function selectMasterQuizMode(modeId) {
  masterQuizMode = modeId;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderMasterQuizModal();
}

function selectMasterQuizLength(len) {
  masterQuizLength = len;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderMasterQuizModal();
}

function toggleMasterUpscMarking() {
  masterQuizUpscMarking = !masterQuizUpscMarking;
  if (typeof saveAppPrefs === "function") saveAppPrefs();
  renderMasterQuizModal();
}

function renderMasterQuizModal() {
  const activeMods = getMasterActiveModules();
  const selIds = getMasterSelectedModuleIds();
  const selSet = new Set(selIds);
  const { totalItems, totalPrelims } = countMasterResources(selIds);
  const weakCnt = getMasterWeakCountAcross(selIds);

  const subEl = document.getElementById("masterQuizLiveSubtitle");
  if (subEl) {
    subEl.textContent = `${selIds.length} / ${activeMods.length} Modules • ${totalPrelims} Prelims MCQs • ${totalItems} Atlas Items`;
  }
  const badgeEl = document.getElementById("masterModuleCountBadge");
  if (badgeEl) badgeEl.textContent = `${selIds.length} / ${activeMods.length}`;

  // Module Chips Grid (mirrors Explore Full Atlas palette!)
  const modGrid = document.getElementById("masterQuizModulesGrid");
  if (modGrid) {
    modGrid.innerHTML = "";
    activeMods.forEach((mod) => {
      const isOn = selSet.has(mod.id);
      const pLen = getMasterModulePrelims(mod.id).length;
      const dLen = getMasterModuleItems(mod.id).length;
      const activeCls = (typeof ATLAS_PILL_STYLES !== "undefined" && ATLAS_PILL_STYLES[mod.id])
        ? ATLAS_PILL_STYLES[mod.id]
        : "border-teal-400 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200";
      const offCls = "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-400 dark:text-slate-500 opacity-75 hover:opacity-100";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-master-mod", mod.id);
      btn.setAttribute("aria-pressed", String(isOn));
      btn.onclick = () => toggleMasterQuizModule(mod.id);
      btn.className = `px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition flex items-center gap-1.5 ${isOn ? activeCls : offCls}`;
      const metaBadge = pLen > 0 ? `${dLen} • ${pLen}Q` : `${dLen}`;
      btn.innerHTML = `<span>${mod.icon}</span><span>${escapeHtml(getMasterShortLabel(mod))}</span><span class="px-1.5 py-0.2 rounded-full bg-black/10 dark:bg-white/10 text-[9px] font-black">${metaBadge}</span><span class="text-[10px]">${isOn ? "✓" : ""}</span>`;
      modGrid.appendChild(btn);
    });
  }

  // 6 Mode Cards
  const modeGrid = document.getElementById("masterQuizModeGrid");
  if (modeGrid) {
    modeGrid.innerHTML = "";
    MASTER_QUIZ_MODES.forEach((m) => {
      const active = masterQuizMode === m.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-master-mode", m.id);
      btn.onclick = () => selectMasterQuizMode(m.id);
      btn.className = active
        ? "p-2.5 rounded-2xl border-2 border-amber-500 bg-amber-50 dark:bg-amber-950/45 text-left shadow-xs transition"
        : "p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-left hover:border-amber-400 transition";
      btn.innerHTML = `
        <div class="text-base leading-none">${m.icon}</div>
        <div class="text-xs font-black text-slate-900 dark:text-white mt-1.5 leading-tight">${escapeHtml(m.title)}</div>
        <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">${escapeHtml(m.desc)}</div>
      `;
      modeGrid.appendChild(btn);
    });
  }

  // Length selector
  const lenWrap = document.getElementById("masterLengthWrap");
  const lenGrid = document.getElementById("masterLengthGrid");
  if (lenWrap) {
    lenWrap.classList.toggle("opacity-45", masterQuizMode === "sudden_death");
  }
  if (lenGrid) {
    lenGrid.innerHTML = "";
    MASTER_LENGTH_OPTIONS.forEach((opt) => {
      if (opt.val === -1 && weakCnt === 0) return;
      const active = masterQuizLength === opt.val;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = masterQuizMode === "sudden_death";
      btn.onclick = () => selectMasterQuizLength(opt.val);
      btn.className = active
        ? "px-2.5 py-2 rounded-xl border-2 border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 text-[11px] font-extrabold transition"
        : "px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 text-[11px] font-bold hover:border-teal-400 transition";
      btn.textContent = opt.val === -1 ? `🔁 Weak (${weakCnt})` : opt.label;
      lenGrid.appendChild(btn);
    });
  }

  // UPSC marking button state
  const markBtn = document.getElementById("masterUpscMarkingBtn");
  const markDesc = document.getElementById("masterUpscMarkingDesc");
  const markState = document.getElementById("masterUpscMarkingState");
  if (markBtn && markDesc && markState) {
    markBtn.className = masterQuizUpscMarking
      ? "w-full px-3 py-2 rounded-xl border-2 border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-left transition flex items-center justify-between gap-2"
      : "w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-left transition flex items-center justify-between gap-2";
    markDesc.textContent = masterQuizUpscMarking
      ? "Active • Real Prelims negative marking"
      : "Off • Simple accuracy & XP only";
    markState.className = masterQuizUpscMarking
      ? "px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black"
      : "px-2 py-0.5 rounded-full bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-black";
    markState.textContent = masterQuizUpscMarking ? "ON" : "OFF";
  }

  // Personal Best Record Strip
  const recEl = document.getElementById("masterQuizRecordStrip");
  if (recEl) {
    const bestAcc = Number(userProgress.masterBestAcc || 0);
    const bestStreak = Number(userProgress.masterBestStreak || 0);
    const bestSurv = Number(userProgress.masterBestSurvival || 0);
    if (bestAcc > 0 || bestStreak > 0 || bestSurv > 0) {
      recEl.classList.remove("hidden");
      recEl.innerHTML = `<span>🏅 Personal Bests</span><span>Acc: ${bestAcc}% • Streak: ${bestStreak}🔥${bestSurv > 0 ? ` • Survival: ${bestSurv}` : ""}</span>`;
    } else {
      recEl.classList.add("hidden");
    }
  }

  // Start button label
  const startBtn = document.getElementById("masterStartBtn");
  const startLbl = document.getElementById("masterStartBtnLabel");
  if (startBtn) startBtn.disabled = selIds.length === 0;
  if (startLbl) {
    const mInfo = MASTER_QUIZ_MODES.find((m) => m.id === masterQuizMode);
    if (selIds.length === 0) startLbl.textContent = "Select at least 1 Module";
    else if (masterQuizMode === "sudden_death") startLbl.textContent = `Start Sudden Death (${selIds.length} mods)`;
    else if (masterQuizMode === "prelims") startLbl.textContent = `Launch ${mInfo.title} (${Math.min(masterQuizLength === 999 ? totalPrelims : masterQuizLength, totalPrelims)} Qs)`;
    else startLbl.textContent = `Launch ${mInfo.title} (${selIds.length} Modules)`;
  }
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildPerModuleOrderQuestions(modIds, maxCount) {
  const perModPools = [];
  modIds.forEach((modId) => {
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(modId) : null;
    if (!mod || modId === "emblems" || modId === "districts") return;
    const pts = [];
    getMasterModuleItems(modId).forEach((item) => {
      const ll = getMasterItemLatLon(item);
      if (!ll || !item.name) return;
      pts.push({
        id: `${modId}__${item.id}`,
        _origId: item.id,
        name: modId === "capitals_quiz" ? `${item.capital} (${item.stateId})` : item.name,
        icon: mod.icon || "📍",
        sourceModId: modId,
        sourceTitle: getMasterShortLabel(mod),
        lat: ll.lat,
        lon: ll.lon,
        item
      });
    });
    if (pts.length >= 4) {
      perModPools.push({ modId, mod, pts });
    }
  });

  if (!perModPools.length) return [];
  const qs = [];
  const triesCap = Math.min(maxCount, 60);
  let modCursor = Math.floor(Math.random() * perModPools.length);
  for (let i = 0; i < triesCap; i++) {
    const chosenGroup = perModPools[(modCursor + i) % perModPools.length];
    const axis = i % 2 === 0 ? "NS" : "WE";
    const pool = shuffleArr(chosenGroup.pts);
    const picks = [];
    for (const p of pool) {
      if (picks.some((x) => x.name === p.name)) continue;
      // Enforce >= 0.65 deg separation (fallback 0.35 deg for tight regional modules)
      const tooClose = picks.some((x) => Math.abs((axis === "NS" ? x.lat - p.lat : x.lon - p.lon)) < 0.65);
      if (tooClose) continue;
      picks.push(p);
      if (picks.length === 4) break;
    }
    if (picks.length < 4) {
      for (const p of pool) {
        if (picks.some((x) => x.name === p.name)) continue;
        if (picks.some((x) => Math.abs((axis === "NS" ? x.lat - p.lat : x.lon - p.lon)) < 0.25)) continue;
        picks.push(p);
        if (picks.length === 4) break;
      }
    }
    if (picks.length < 4) continue;
    const sorted = [...picks].sort((a, b) => axis === "NS" ? (b.lat - a.lat) : (a.lon - b.lon));
    const modLabel = getMasterShortLabel(chosenGroup.mod);
    qs.push({
      id: `MORD_${i}_${chosenGroup.modId}_${sorted.map((s) => s._origId).join("_").slice(0, 24)}`,
      _kind: "order",
      _sourceModId: chosenGroup.modId,
      _sourceIcon: chosenGroup.mod.icon || "🧭",
      _sourceTitle: modLabel,
      orderType: axis,
      items: picks,
      correctOrder: sorted,
      name: sorted.map((x) => `${x.name} (${axis === "NS" ? x.lat.toFixed(1) + "°N" : x.lon.toFixed(1) + "°E"})`).join(" ➔ ")
    });
  }
  return qs;
}

function generateMasterQuestions(modIds, mode, lengthChoice) {
  const weakOnly = lengthChoice === -1 && mode !== "sudden_death";
  const targetLen = mode === "sudden_death"
    ? 999
    : (lengthChoice === 999 ? 999 : (lengthChoice > 0 ? lengthChoice : 25));

  const weakIdsByMod = {};
  if (weakOnly) {
    modIds.forEach((id) => {
      weakIdsByMod[id] = new Set(typeof getWeakSpots === "function" ? getWeakSpots(id) : []);
    });
  }

  if (mode === "order") {
    const cap = targetLen === 999 ? 25 : targetLen;
    return buildPerModuleOrderQuestions(modIds, cap);
  }

  const prelimsPool = [];
  const mapHuntPool = [];
  const stateMcqPool = [];
  const clueMcqPool = [];
  const emblemPool = [];

  modIds.forEach((modId) => {
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(modId) : null;
    if (!mod) return;
    const modIcon = mod.icon || "📍";
    const modLabel = getMasterShortLabel(mod);
    const weakSet = weakIdsByMod[modId] || null;

    // 1. Prelims MCQs
    getMasterModulePrelims(modId).forEach((pq) => {
      if (weakOnly && !weakSet.has(pq.id)) return;
      prelimsPool.push(Object.assign({}, pq, {
        _kind: "prelims",
        _sourceModId: modId,
        _sourceIcon: modIcon,
        _sourceTitle: modLabel
      }));
    });

    // 2. Module Items
    const rawItems = getMasterModuleItems(modId);
    const modStateNames = Array.from(new Set(rawItems.map((x) => {
      const m = resolveMasterStateMeta(x);
      return m ? m.name : "";
    }).filter(Boolean)));
    const filteredItems = weakOnly ? rawItems.filter((it) => weakSet.has(it.id)) : rawItems;

    filteredItems.forEach((it) => {
      const stMeta = resolveMasterStateMeta(it);
      const ll = getMasterItemLatLon(it);
      const displayName = modId === "capitals_quiz" ? `${it.capital}` : (it.name || "");

      if (modId === "emblems") {
        if (stMeta) {
          emblemPool.push(Object.assign({}, it, {
            _kind: "emblem_to_map",
            _sourceModId: modId,
            _sourceIcon: modIcon,
            _sourceTitle: modLabel,
            _targetStateId: stMeta.id,
            _targetStateName: stMeta.name
          }));
        }
        return;
      }

      if (stMeta && displayName) {
        const subHint = modId === "capitals_quiz"
          ? "Capital City"
          : (it.category || it.type || it.range || it.coast || (it.isPVTG ? "PVTG" : "") || modLabel);
        mapHuntPool.push({
          id: it.id,
          name: displayName,
          stateId: stMeta.id,
          state: stMeta.name,
          lat: ll ? ll.lat : stMeta.lat,
          lon: ll ? ll.lon : stMeta.lon,
          _subHint: subHint,
          _item: it,
          _kind: "map_hunt",
          _sourceModId: modId,
          _sourceIcon: modIcon,
          _sourceTitle: modLabel,
          fact: it.fact || "",
          upscNote: it.upscNote || ""
        });

        if (modId !== "states" && modId !== "capitals_quiz") {
          stateMcqPool.push({
            id: it.id,
            name: displayName,
            stateId: stMeta.id,
            state: stMeta.name,
            _statePool: modStateNames,
            _item: it,
            _kind: "item_to_state",
            _sourceModId: modId,
            _sourceIcon: modIcon,
            _sourceTitle: modLabel,
            fact: it.fact || "",
            upscNote: it.upscNote || ""
          });
        }
      }

      if (modId === "capitals_quiz" && stMeta) {
        clueMcqPool.push({
          id: it.id,
          name: it.capital,
          stateId: stMeta.id,
          state: stMeta.name,
          _clueLabel: `Capital of ${stMeta.name}`,
          _clueText: `Which city is the official capital of ${stMeta.name}?`,
          _answerText: it.capital,
          _item: it,
          _poolItems: rawItems.map((x) => x.capital),
          _kind: "clue_to_item",
          _sourceModId: modId,
          _sourceIcon: modIcon,
          _sourceTitle: modLabel,
          upscNote: it.upscNote || it.geo || ""
        });
      } else if (displayName && rawItems.length >= 4) {
        const rawClue = buildMasterClue(modId, it);
        const safeClue = maskAnswerInClue(rawClue, displayName);
        if (safeClue && safeClue.replace(/_____/g, "").trim().length >= 16) {
          clueMcqPool.push({
            id: it.id,
            name: displayName,
            stateId: stMeta ? stMeta.id : "",
            state: stMeta ? stMeta.name : (it.state || ""),
            _clueLabel: `Identify ${modLabel}`,
            _clueText: safeClue.length > 220 ? safeClue.slice(0, 217) + "..." : safeClue,
            _answerText: displayName,
            _item: it,
            _poolItems: rawItems.map((x) => x.name).filter(Boolean),
            _kind: "clue_to_item",
            _sourceModId: modId,
            _sourceIcon: modIcon,
            _sourceTitle: modLabel,
            upscNote: it.upscNote || it.fact || ""
          });
        }
      }
    });
  });

  if (mode === "prelims") {
    const out = shuffleArr(prelimsPool);
    return targetLen === 999 ? out : out.slice(0, targetLen);
  }
  if (mode === "map_hunt") {
    const combined = shuffleArr([...mapHuntPool, ...emblemPool]);
    const cap = targetLen === 999 ? Math.min(combined.length, 150) : targetLen;
    return combined.slice(0, cap);
  }

  // Grand Mix / Rapid Fire / Sudden Death — balanced round-robin blend!
  const orderPool = mode === "rapid" ? [] : buildPerModuleOrderQuestions(modIds, 18);
  const buckets = [
    shuffleArr(prelimsPool),
    shuffleArr(clueMcqPool),
    shuffleArr(stateMcqPool),
    shuffleArr(mapHuntPool),
    shuffleArr(emblemPool),
    shuffleArr(orderPool)
  ].filter((b) => b.length > 0);

  // Rapid Fire favors snappy MCQs & map hunts (no long multi-tap ordering under 15s clock)
  const mixed = [];
  const usedKeys = new Set();
  let round = 0;
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const b of buckets) {
      const idx = b === orderPool ? Math.floor(round / 3) : round;
      if (b === orderPool && round % 3 !== 0) continue;
      if (idx < b.length) {
        const q = b[idx];
        const key = `${q._sourceModId}:${q._kind}:${q.id}`;
        if (!usedKeys.has(key)) {
          usedKeys.add(key);
          mixed.push(q);
          progressed = true;
        }
      }
    }
    round += 1;
    if (mixed.length >= (targetLen === 999 ? 250 : targetLen)) break;
  }

  return targetLen === 999 ? mixed : mixed.slice(0, targetLen);
}

async function startMasterQuiz() {
  if (!mapReady) { showToast("⏳ Please wait for the official map to finish loading..."); return; }
  const selIds = getMasterSelectedModuleIds();
  if (!selIds.length) {
    showToast("⚠️ Select at least 1 module for the Master Quiz.");
    return;
  }

  const qs = generateMasterQuestions(selIds, masterQuizMode, masterQuizLength);
  if (!qs.length) {
    showToast(masterQuizMode === "prelims"
      ? "⚠️ None of the selected modules have Prelims MCQs yet — pick Prelims (14) or Grand Mix."
      : "⚠️ Not enough questions found for this selection.");
    return;
  }

  closeMasterQuizModal();
  stopMasterTimer();

  currentSession.moduleId = "master_quiz";
  currentSession.mode = "quiz";
  currentSession.subMode = masterQuizMode;
  currentSession.masterMode = masterQuizMode;
  currentSession.masterModules = [...selIds];
  currentSession.masterUpscMarking = !!masterQuizUpscMarking;
  currentSession.masterLives = 3;
  currentSession.masterMaxLives = 3;
  currentSession.masterStats = {};
  currentSession.masterSpeedBonus = 0;
  currentSession.masterSkippedCount = 0;
  currentSession.questions = qs;
  currentSession.currentIndex = 0;
  currentSession.score = 0;
  currentSession.streak = 0;
  currentSession.answeredCurrent = false;
  currentSession.orderSelected = [];

  switchView("workspaceView");
  hideAllStudyBars();
  resetMapTransform();
  resetAllMapHighlights();
  configureVisibleLayersForModule("master_quiz");

  const modeInfo = MASTER_QUIZ_MODES.find((m) => m.id === masterQuizMode) || MASTER_QUIZ_MODES[0];
  const _subEl = document.getElementById("headerSubtitle"); if (_subEl) _subEl.textContent = `Master Quiz • ${modeInfo.title}`;
  document.getElementById("modeBadge").textContent = "MASTER QUIZ";
  document.getElementById("switchDirectoryBtn").classList.add("hidden");
  document.getElementById("masterQuizMetaBar").classList.remove("hidden");
  document.getElementById("masterModeChip").textContent = `${modeInfo.icon} ${modeInfo.title}`;
  updateMasterMetaChips();
  loadMasterQuestion();
}

function getMasterUpscScore() {
  let correct = 0;
  let wrong = 0;
  Object.values(currentSession.masterStats || {}).forEach((st) => {
    correct += st.correct || 0;
    wrong += st.wrong || 0;
  });
  return correct * 2 - wrong * 0.66;
}

function updateMasterMetaChips() {
  const livesEl = document.getElementById("masterLivesChip");
  if (livesEl) {
    if (currentSession.masterMode === "sudden_death") {
      livesEl.classList.remove("hidden");
      const left = Math.max(0, currentSession.masterLives || 0);
      livesEl.textContent = "❤️".repeat(left) + "🖤".repeat(Math.max(0, (currentSession.masterMaxLives || 3) - left));
    } else {
      livesEl.classList.add("hidden");
    }
  }
  const upscEl = document.getElementById("masterUpscScoreChip");
  if (upscEl) {
    if (currentSession.masterUpscMarking) {
      const sc = getMasterUpscScore();
      upscEl.classList.remove("hidden");
      upscEl.textContent = `UPSC: ${sc >= 0 ? "+" : ""}${sc.toFixed(2)}`;
    } else {
      upscEl.classList.add("hidden");
    }
  }
}

function stopMasterTimer() {
  if (_masterTimerId) {
    clearInterval(_masterTimerId);
    _masterTimerId = null;
  }
  const chip = document.getElementById("masterTimerChip");
  const track = document.getElementById("masterTimerTrack");
  if (currentSession.moduleId !== "master_quiz" || currentSession.masterMode !== "rapid") {
    if (chip) chip.classList.add("hidden");
    if (track) track.classList.add("hidden");
  }
}

function startMasterTimer() {
  stopMasterTimer();
  const chip = document.getElementById("masterTimerChip");
  const track = document.getElementById("masterTimerTrack");
  const fill = document.getElementById("masterTimerFill");
  if (currentSession.moduleId !== "master_quiz" || currentSession.masterMode !== "rapid") return;

  const limitSec = 15;
  _masterQuestionStartedAt = Date.now();
  if (chip) { chip.classList.remove("hidden"); chip.textContent = `⏱️ ${limitSec}s`; }
  if (track) track.classList.remove("hidden");
  if (fill) fill.style.width = "100%";

  _masterTimerId = setInterval(() => {
    if (currentSession.answeredCurrent || currentSession.moduleId !== "master_quiz") {
      stopMasterTimer();
      return;
    }
    const elapsed = (Date.now() - _masterQuestionStartedAt) / 1000;
    const left = Math.max(0, limitSec - elapsed);
    if (chip) chip.textContent = `⏱️ ${Math.ceil(left)}s`;
    if (fill) fill.style.width = `${Math.max(0, (left / limitSec) * 100)}%`;
    if (left <= 0) {
      stopMasterTimer();
      const target = currentSession.questions[currentSession.currentIndex];
      evaluateMasterAnswer(false, target, "Time's Up!", null, null, false);
    }
  }, 150);
}

function loadMasterQuestion() {
  const q = currentSession.questions[currentSession.currentIndex];
  if (!q) { finishQuizSession(); return; }

  stopMasterTimer();
  currentSession.answeredCurrent = false;
  currentSession.orderSelected = [];
  _masterQuestionStartedAt = Date.now();

  resetAllMapHighlights();
  configureVisibleLayersForModule("master_quiz");
  resetMapTransform();

  const total = currentSession.questions.length;
  document.getElementById("questionCounter").textContent = currentSession.masterMode === "sudden_death"
    ? `Q${currentSession.currentIndex + 1} • Streak ${currentSession.streak}`
    : `${currentSession.currentIndex + 1} / ${total}`;
  document.getElementById("streakDisplay").textContent = String(currentSession.streak);
  document.getElementById("hintText").classList.add("hidden");
  document.getElementById("quizEmblemFrame").classList.add("hidden");
  document.getElementById("quizFeedbackBar").classList.add("hidden");
  document.getElementById("skipQuestionBtn").classList.remove("hidden");
  document.getElementById("hintBtn").classList.remove("hidden");

  const srcBadge = document.getElementById("masterSourceBadge");
  if (srcBadge) srcBadge.textContent = `${q._sourceIcon || "📚"} ${q._sourceTitle || "Mixed"}`;
  updateMasterMetaChips();

  const mcqBox = document.getElementById("mcqOptionsContainer");
  mcqBox.innerHTML = "";
  mcqBox.classList.add("hidden");

  if (q._kind === "prelims") {
    document.getElementById("promptLabel").textContent = `🎯 UPSC Prelims MCQ • ${q._sourceTitle}`;
    document.getElementById("promptTarget").textContent = q.question;
    mcqBox.className = "grid grid-cols-1 gap-2";
    shuffleArr(q.options).forEach((optText) => {
      const isCorrect = optText === q.answer;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = optText;
      if (isCorrect) btn.dataset.isCorrect = "true";
      btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-bold text-left leading-snug hover:border-teal-500 transition";
      btn.onclick = () => {
        if (currentSession.answeredCurrent) return;
        evaluateMasterAnswer(isCorrect, q, optText, btn);
      };
      mcqBox.appendChild(btn);
    });
  } else if (q._kind === "emblem_to_map") {
    document.getElementById("promptLabel").textContent = `🦁 Emblem ➔ Tap State / UT`;
    document.getElementById("promptTarget").textContent = "Which State or UT does this official emblem belong to?";
    const frame = document.getElementById("quizEmblemFrame");
    const img = document.getElementById("quizEmblemImg");
    frame.classList.remove("hidden");
    if (typeof applyEmblemImage === "function") applyEmblemImage(img, q);
  } else if (q._kind === "map_hunt") {
    document.getElementById("promptLabel").textContent = `🗺️ Locate on Map • ${q._sourceTitle}`;
    document.getElementById("promptTarget").textContent = q._sourceModId === "states"
      ? `Tap ${q.name}`
      : `Tap the State / UT of ${q.name}${q._subHint && q._subHint !== q._sourceTitle ? ` (${q._subHint})` : ""}`;
  } else if (q._kind === "item_to_state") {
    document.getElementById("promptLabel").textContent = `${q._sourceIcon} ${q._sourceTitle} • Which State / UT?`;
    document.getElementById("promptTarget").textContent = `Which State / UT is home to ${q.name}?`;
    mcqBox.className = "grid grid-cols-2 gap-2";
    const correctState = q.state;
    const seen = new Set([correctState]);
    const opts = [correctState];
    // Strictly prefer states belonging to the SAME module first!
    for (const stName of shuffleArr(q._statePool || [])) {
      if (stName && !seen.has(stName)) {
        seen.add(stName);
        opts.push(stName);
        if (opts.length === 4) break;
      }
    }
    if (opts.length < 4 && typeof STATES_META !== "undefined") {
      for (const s of shuffleArr(STATES_META.filter((x) => x.name !== correctState))) {
        if (!seen.has(s.name)) {
          seen.add(s.name);
          opts.push(s.name);
          if (opts.length === 4) break;
        }
      }
    }
    shuffleArr(opts).forEach((optName) => {
      const isCorrect = optName === correctState;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = optName;
      if (isCorrect) btn.dataset.isCorrect = "true";
      btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left hover:border-teal-500 transition";
      btn.onclick = () => {
        if (currentSession.answeredCurrent) return;
        evaluateMasterAnswer(isCorrect, q, optName, btn);
      };
      mcqBox.appendChild(btn);
    });
  } else if (q._kind === "clue_to_item") {
    document.getElementById("promptLabel").textContent = `${q._sourceIcon} ${q._clueLabel}`;
    document.getElementById("promptTarget").textContent = q._clueText;
    mcqBox.className = "grid grid-cols-2 gap-2";
    const seen = new Set([q._answerText]);
    const distractors = [];
    for (const nm of shuffleArr(q._poolItems || [])) {
      if (nm && !seen.has(nm)) {
        seen.add(nm);
        distractors.push(nm);
        if (distractors.length === 3) break;
      }
    }
    shuffleArr([q._answerText, ...distractors]).forEach((optName) => {
      const isCorrect = optName === q._answerText;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = optName;
      if (isCorrect) btn.dataset.isCorrect = "true";
      btn.className = "p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-left leading-snug hover:border-teal-500 transition";
      btn.onclick = () => {
        if (currentSession.answeredCurrent) return;
        evaluateMasterAnswer(isCorrect, q, optName, btn);
      };
      mcqBox.appendChild(btn);
    });
  } else if (q._kind === "order") {
    const axisLabel = q.orderType === "NS" ? "NORTH ➔ SOUTH" : "WEST ➔ EAST";
    document.getElementById("promptLabel").textContent = `${q._sourceIcon} ${q._sourceTitle} • Tap ${axisLabel}`;
    document.getElementById("promptTarget").textContent = `Arrange these 4 ${q._sourceTitle} from ${axisLabel}:`;
    mcqBox.className = "grid grid-cols-2 gap-2";
    q.items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.ordId = it.id;
      btn.className = "p-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-teal-500 transition";
      btn.textContent = `${it.icon} ${it.name}`;
      btn.onclick = () => {
        if (currentSession.answeredCurrent) return;
        const idx = currentSession.orderSelected.indexOf(it.id);
        if (idx !== -1) currentSession.orderSelected.splice(idx, 1);
        else currentSession.orderSelected.push(it.id);

        mcqBox.querySelectorAll("button").forEach((b) => {
          const pos = currentSession.orderSelected.indexOf(b.dataset.ordId);
          const raw = q.items.find((x) => x.id === b.dataset.ordId);
          if (pos !== -1) {
            b.className = "p-2.5 rounded-xl border-2 border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-xs font-extrabold text-center transition";
            b.textContent = `${pos + 1}. ${raw.icon} ${raw.name}`;
          } else {
            b.className = "p-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-extrabold text-center hover:border-teal-500 transition";
            b.textContent = `${raw.icon} ${raw.name}`;
          }
        });

        if (currentSession.orderSelected.length === 4) {
          const correctIds = q.correctOrder.map((x) => x.id);
          const isCorrect = correctIds.every((id, i) => currentSession.orderSelected[i] === id);
          const readable = q.correctOrder.map((x) => `${x.name} (${q.orderType === "NS" ? x.lat.toFixed(1) + "°N" : x.lon.toFixed(1) + "°E"})`).join(" ➔ ");
          const hintEl = document.getElementById("hintText");
          hintEl.textContent = `🧭 Exact Order: ${readable}`;
          hintEl.classList.remove("hidden");
          evaluateMasterAnswer(isCorrect, q, "Your Order");
        }
      };
      mcqBox.appendChild(btn);
    });
  }

  if (typeof syncQuizBottomDock === "function") syncQuizBottomDock();
  if (currentSession.masterMode === "rapid") startMasterTimer();
}

function revealMasterOnlyModuleFeatures(srcId, itemsToShow, hexColor = "#10B981") {
  if (!srcId || !Array.isArray(itemsToShow) || !itemsToShow.length) return;
  const keepIds = new Set(itemsToShow.map((x) => x && x.id).filter(Boolean));
  if (!keepIds.size) return;

  // First guarantee ALL non-state layers are hidden (single-module isolation!)
  if (typeof configureVisibleLayersForModule === "function") {
    configureVisibleLayersForModule("master_quiz");
  }

  if (typeof isGenericModule === "function" && isGenericModule(srcId)) {
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(srcId) : null;
    if (!mod) return;
    if (typeof ensureGenericLayerElement === "function") {
      const layerEl = ensureGenericLayerElement(srcId);
      if (layerEl && layerEl.children.length === 0 && typeof renderGenericModuleLayer === "function") {
        renderGenericModuleLayer(mod);
      }
      if (layerEl) {
        getGenericModuleData(mod).forEach((it) => {
          const show = keepIds.has(it.id);
          const el = document.getElementById(`shape_${it.id}`);
          if (el) el.style.display = show ? "" : "none";
          document.querySelectorAll(`.generic-boundary-line[data-item-id="${it.id}"]`).forEach((ln) => {
            ln.style.display = show ? "" : "none";
          });
          document.querySelectorAll(`.generic-hit-line[data-item-id="${it.id}"]`).forEach((hl) => {
            hl.style.display = show ? "" : "none";
          });
          document.querySelectorAll(`.generic-pin-hit[data-item-id="${it.id}"]`).forEach((hc) => {
            hc.style.display = show ? "" : "none";
          });
          document.querySelectorAll(`.generic-region-poly[data-item-id="${it.id}"]`).forEach((poly) => {
            poly.style.display = show ? "" : "none";
          });
        });
        layerEl.classList.remove("hidden");
        itemsToShow.forEach((it) => {
          if (it && it.id) highlightFeatureOnMap(srcId, it, hexColor, true);
        });
      }
    }
    return;
  }

  const legacyLayerMap = {
    rivers: { domId: "riversLayer", getList: () => (typeof RIVERS_DATA !== "undefined" ? RIVERS_DATA : []) },
    mountains: { domId: "mountainsLayer", getList: () => (typeof MOUNTAINS_DATA !== "undefined" ? MOUNTAINS_DATA : []) },
    lakes: { domId: "lakesLayer", getList: () => (typeof LAKES_DATA !== "undefined" ? LAKES_DATA : []) },
    reserves: { domId: "reservesLayer", getList: () => (typeof RESERVES_DATA !== "undefined" ? RESERVES_DATA : []) },
    tribes_pvtg: { domId: "tribesLayer", getList: () => (typeof TRIBES_DATA !== "undefined" ? TRIBES_DATA : []) }
  };
  const cfg = legacyLayerMap[srcId];
  if (cfg) {
    const layerEl = document.getElementById(cfg.domId);
    if (layerEl) {
      cfg.getList().forEach((it) => {
        const el = document.getElementById(`shape_${it.id}`);
        if (el) el.style.display = keepIds.has(it.id) ? "" : "none";
      });
      layerEl.classList.remove("hidden");
      itemsToShow.forEach((it) => {
        if (it && it.id) highlightFeatureOnMap(srcId, it, hexColor, true);
      });
    }
  }
}

function handleMasterMapTap(layerCategory, item) {
  if (layerCategory !== "states" || currentSession.answeredCurrent) return;
  const q = currentSession.questions[currentSession.currentIndex];
  if (!q) return;
  if (q._kind === "map_hunt" || q._kind === "emblem_to_map") {
    const expectedId = q._kind === "emblem_to_map" ? q._targetStateId : q.stateId;
    evaluateMasterAnswer(item.id === expectedId, q, item.name, null, item);
  }
}

function evaluateMasterAnswer(isCorrect, q, userChoiceLabel, clickedBtn = null, tappedState = null, isSkipped = false) {
  stopMasterTimer();
  currentSession.answeredCurrent = true;
  if (!q) return;

  const srcId = q._sourceModId || "states";
  currentSession.masterStats[srcId] = currentSession.masterStats[srcId] || { correct: 0, wrong: 0, skipped: 0 };

  if (q.id && !String(q.id).startsWith("MORD_") && typeof recordWeakSpot === "function") {
    recordWeakSpot(srcId, q.id, isCorrect);
  }

  let speedBonus = 0;
  if (isCorrect) {
    currentSession.score += 1;
    currentSession.streak += 1;
    currentSession.masterStats[srcId].correct += 1;
    if (currentSession.masterMode === "rapid") {
      const elapsedSec = (Date.now() - _masterQuestionStartedAt) / 1000;
      if (elapsedSec <= 6.0) {
        speedBonus = 5;
        currentSession.masterSpeedBonus = (currentSession.masterSpeedBonus || 0) + speedBonus;
      }
    }
    userProgress.xp += 15 + speedBonus;
    if (currentSession.streak > Number(userProgress.masterBestStreak || 0)) {
      userProgress.masterBestStreak = currentSession.streak;
    }
    saveProgress();
  } else {
    currentSession.streak = 0;
    if (isSkipped) {
      currentSession.masterStats[srcId].skipped += 1;
      currentSession.masterSkippedCount = (currentSession.masterSkippedCount || 0) + 1;
    } else {
      currentSession.masterStats[srcId].wrong += 1;
      if (currentSession.masterMode === "sudden_death") {
        currentSession.masterLives = Math.max(0, (currentSession.masterLives || 0) - 1);
      }
    }
  }

  document.getElementById("streakDisplay").textContent = String(currentSession.streak);
  updateMasterMetaChips();

  // Single-module-only map reveals (never show all modules together!)
  const expectedStId = q._kind === "emblem_to_map" ? q._targetStateId : q.stateId;
  const targetSt = expectedStId && typeof STATES_META !== "undefined" ? STATES_META.find((s) => s.id === expectedStId) : null;
  if (tappedState && !isCorrect) {
    highlightFeatureOnMap("states", tappedState, "#EF4444", false);
  }
  if (q._kind === "order" && Array.isArray(q.correctOrder)) {
    if (srcId === "states" || srcId === "capitals_quiz") {
      q.correctOrder.forEach((entry) => {
        const stId = entry.item ? (srcId === "states" ? entry.item.id : entry.item.stateId) : "";
        const stObj = stId && typeof STATES_META !== "undefined" ? STATES_META.find((s) => s.id === stId) : null;
        if (stObj) highlightFeatureOnMap("states", stObj, "#10B981", true);
      });
    } else {
      revealMasterOnlyModuleFeatures(srcId, q.correctOrder.map((x) => x.item).filter(Boolean), "#10B981");
    }
  } else {
    if (q._item && q._item.id && srcId !== "states" && srcId !== "capitals_quiz" && srcId !== "districts" && srcId !== "emblems") {
      revealMasterOnlyModuleFeatures(srcId, [q._item], "#10B981");
    }
    if (targetSt && q._kind !== "prelims") {
      highlightFeatureOnMap("states", targetSt, "#10B981", true);
      if (q._item && q._item.cx && q._item.cy) {
        focusRegion(q._item.cx, q._item.cy, q._item.isPanchPrayag ? 4.2 : 1.9);
      } else if (targetSt.cx && targetSt.cy) {
        focusRegion(targetSt.cx, targetSt.cy, targetSt.isSmall ? 2.6 : 1.6);
      }
    } else if (targetSt && q._kind === "prelims") {
      highlightFeatureOnMap("states", targetSt, "#10B981", false);
    }
  }

  // Color buttons
  if (clickedBtn) {
    clickedBtn.classList.remove("bg-slate-50", "dark:bg-slate-800/80", "border-slate-200", "dark:border-slate-700", "hover:border-teal-500");
    clickedBtn.classList.add(isCorrect ? "bg-emerald-600" : "bg-rose-600", "text-white", isCorrect ? "border-emerald-600" : "border-rose-600");
  }
  const mcqBox = document.getElementById("mcqOptionsContainer");
  if (mcqBox && !mcqBox.classList.contains("hidden")) {
    mcqBox.querySelectorAll("button").forEach((b) => {
      b.disabled = true;
      if (b.dataset.isCorrect === "true") {
        b.classList.remove("bg-slate-50", "dark:bg-slate-800/80", "border-slate-200", "dark:border-slate-700");
        b.classList.add("bg-emerald-600", "text-white", "border-emerald-600", "ring-2", "ring-emerald-400");
      } else if (b !== clickedBtn) {
        b.classList.add("opacity-60");
      }
    });
  }

  const answerText = q._kind === "prelims"
    ? q.answer
    : (q._kind === "item_to_state" ? q.state : (q._kind === "emblem_to_map" ? `${q._targetStateName} (${q.name})` : (q.state && q._kind === "map_hunt" ? `${q.name} — ${q.state}` : (q._answerText || q.name || ""))));

  document.getElementById("skipQuestionBtn").classList.add("hidden");
  const fbBar = document.getElementById("quizFeedbackBar");
  const fbTitle = document.getElementById("quizFeedbackTitle");
  const fbNote = document.getElementById("quizFeedbackNote");
  const nextBtn = document.getElementById("nextQuestionBtn");

  const outOfLives = currentSession.masterMode === "sudden_death" && currentSession.masterLives <= 0;
  const isLast = outOfLives || currentSession.currentIndex + 1 >= currentSession.questions.length;

  fbBar.className = isCorrect
    ? "rounded-2xl border p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 transition"
    : "rounded-2xl border p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 transition";
  fbTitle.textContent = isCorrect
    ? `✅ Correct!${speedBonus ? ` (+${speedBonus} speed XP ⚡)` : ""} ${answerText}`
    : (isSkipped ? `⏭️ Skipped — Answer: ${answerText}` : `❌ ${userChoiceLabel} — Answer: ${answerText}`);

  const noteText = q.explanation || q.upscNote || q.fact || "";
  if (fbNote) {
    if (noteText && q._kind !== "order") {
      fbNote.textContent = noteText;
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
    ? `<span>${outOfLives ? "Game Over • View Results" : "Finish Master Quiz"}</span><span>🏆</span>`
    : `<span>Next Question</span><span>➔</span>`;
  fbBar.classList.remove("hidden");
  if (typeof syncQuizBottomDock === "function") syncQuizBottomDock();
  fbBar.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showMasterQuestionHint() {
  const q = currentSession.questions[currentSession.currentIndex];
  if (!q) return;
  const hintEl = document.getElementById("hintText");
  let txt = `Source: ${q._sourceTitle}`;
  if (q._kind === "prelims") txt = `💡 Module: ${q._sourceTitle}${q.stateId ? ` • Related State Code: ${q.stateId}` : ""}`;
  else if (q._kind === "emblem_to_map") txt = `💡 Adopted ${q.year || "—"} • Symbols: ${q.keySymbols || "—"}`;
  else if (q._kind === "map_hunt") {
    const st = STATES_META.find((s) => s.id === q.stateId);
    txt = `💡 ${st ? `${st.region} India` : ""} • ${q._subHint || q._sourceTitle}`;
  } else if (q._kind === "item_to_state") txt = `💡 ${q._sourceTitle}${q.fact ? ` • ${q.fact.slice(0, 110)}` : ""}`;
  else if (q._kind === "clue_to_item") txt = `💡 ${q.state ? `State/UT: ${q.state}` : q._sourceTitle}`;
  else if (q._kind === "order") txt = `💡 Compare ${q.orderType === "NS" ? "latitudes (North highest °N)" : "longitudes (West lowest °E)"} across India.`;
  hintEl.textContent = txt;
  hintEl.classList.remove("hidden");
}

function finishMasterQuizSession() {
  stopMasterTimer();
  const attempted = Object.values(currentSession.masterStats || {}).reduce((acc, s) => acc + (s.correct || 0) + (s.wrong || 0) + (s.skipped || 0), 0);
  const total = Math.max(attempted, currentSession.questions.length, 1);
  const displayTotal = currentSession.masterMode === "sudden_death" ? Math.max(attempted, 1) : total;
  const acc = Math.round((currentSession.score / displayTotal) * 100);
  const speedBonus = currentSession.masterSpeedBonus || 0;
  const earnedXp = currentSession.score * 15 + speedBonus;

  if (acc > Number(userProgress.masterBestAcc || 0) && displayTotal >= 5) userProgress.masterBestAcc = acc;
  if (currentSession.masterMode === "sudden_death" && currentSession.score > Number(userProgress.masterBestSurvival || 0)) {
    userProgress.masterBestSurvival = currentSession.score;
  }
  saveProgress();

  const modeInfo = MASTER_QUIZ_MODES.find((m) => m.id === currentSession.masterMode) || MASTER_QUIZ_MODES[0];
  document.getElementById("summarySubtitle").textContent = `Master Quiz • ${modeInfo.title} (${(currentSession.masterModules || []).length} Modules)`;
  document.getElementById("summaryScore").textContent = `${currentSession.score}/${displayTotal}`;
  document.getElementById("summaryAccuracy").textContent = `${acc}%`;
  document.getElementById("summaryXp").textContent = `+${earnedXp}`;

  const panel = document.getElementById("masterSummaryPanel");
  const extras = document.getElementById("masterSummaryExtras");
  const breakdown = document.getElementById("masterSummaryBreakdown");
  const weakBtn = document.getElementById("masterPracticeWeakestBtn");

  if (panel && extras && breakdown) {
    panel.classList.remove("hidden");
    const extraCards = [];
    if (currentSession.masterUpscMarking) {
      const upsc = getMasterUpscScore();
      const maxSc = displayTotal * 2;
      extraCards.push(`<div class="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/50 text-center"><div class="text-sm font-black text-indigo-700 dark:text-indigo-300">${upsc >= 0 ? "+" : ""}${upsc.toFixed(2)}</div><div class="text-[9px] font-bold uppercase text-slate-500">UPSC / ${maxSc}</div></div>`);
    }
    if (currentSession.masterMode === "rapid") {
      extraCards.push(`<div class="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 text-center"><div class="text-sm font-black text-amber-700 dark:text-amber-300">+${speedBonus} XP</div><div class="text-[9px] font-bold uppercase text-slate-500">Speed Bonus</div></div>`);
    }
    if (currentSession.masterMode === "sudden_death") {
      extraCards.push(`<div class="p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800/50 text-center"><div class="text-sm font-black text-rose-600 dark:text-rose-300">${"❤️".repeat(Math.max(0, currentSession.masterLives || 0)) || "0 Lives"}</div><div class="text-[9px] font-bold uppercase text-slate-500">Lives Left</div></div>`);
    }
    const modCount = Object.keys(currentSession.masterStats || {}).length;
    extraCards.push(`<div class="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center"><div class="text-sm font-black text-slate-800 dark:text-white">${modCount}</div><div class="text-[9px] font-bold uppercase text-slate-500">Modules Tested</div></div>`);
    extras.innerHTML = extraCards.join("");

    const rows = Object.entries(currentSession.masterStats || {}).map(([mId, st]) => {
      const mTotal = (st.correct || 0) + (st.wrong || 0) + (st.skipped || 0);
      const mAcc = mTotal ? Math.round(((st.correct || 0) / mTotal) * 100) : 0;
      const mod = typeof getModuleConfig === "function" ? getModuleConfig(mId) : null;
      return { mId, icon: mod ? mod.icon : "📚", label: mod ? getMasterShortLabel(mod) : mId, correct: st.correct || 0, total: mTotal, acc: mAcc };
    }).sort((a, b) => a.acc - b.acc || b.total - a.total);

    breakdown.innerHTML = rows.map((r) => {
      const barCol = r.acc >= 75 ? "bg-emerald-500" : (r.acc >= 40 ? "bg-amber-500" : "bg-rose-500");
      return `
        <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/65 border border-slate-200/70 dark:border-slate-700/70 space-y-1">
          <div class="flex items-center justify-between text-[11px] font-bold">
            <span class="truncate">${r.icon} ${escapeHtml(r.label)}</span>
            <span class="shrink-0 font-black tabular-nums">${r.correct}/${r.total} (${r.acc}%)</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div class="h-full rounded-full ${barCol}" style="width: ${r.acc}%"></div>
          </div>
        </div>
      `;
    }).join("");

    _masterLastWeakestModId = rows.length && rows[0].acc < 100 ? rows[0].mId : null;
    if (weakBtn) {
      if (_masterLastWeakestModId) {
        const wMod = typeof getModuleConfig === "function" ? getModuleConfig(_masterLastWeakestModId) : null;
        weakBtn.textContent = `🎯 Practice Weakest: ${wMod ? wMod.icon + " " + getMasterShortLabel(wMod) : _masterLastWeakestModId}`;
        weakBtn.classList.remove("hidden");
      } else {
        weakBtn.classList.add("hidden");
      }
    }
  }

  const backBtn = document.getElementById("summaryBackBtn");
  if (backBtn) backBtn.textContent = "All Modules";
  switchView("summaryView");
}

function practiceWeakestMasterModule() {
  if (!_masterLastWeakestModId) { goHome(); return; }
  const mod = typeof getModuleConfig === "function" ? getModuleConfig(_masterLastWeakestModId) : null;
  if (!mod) { goHome(); return; }
  if (mod.directDirectory === "emblems") openEmblemsListView();
  else if (mod.directDirectory === "capitals") openCapitalsListView();
  else if (mod.directDirectory === "tribes") openTribesListView();
  else if (mod.directDirectory === "districts") openDistrictsListView();
  else if (mod.hasDirectory && typeof isGenericModule === "function" && isGenericModule(mod)) openGenericListView(mod.id);
  else openModuleModal(mod.id);
}
