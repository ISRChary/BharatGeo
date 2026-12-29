// =========================================================================
// STUDY EXTRAS: Global Cross-Module Atlas Search & JSON Progress Backup
// Zero-dependency addon using existing globals from registry/state/masterQuiz
// =========================================================================

function escapeStudyHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getGlobalSearchCacheText(item) {
  const fields = [
    item.name, item.capital, item.state, item.district, item.region,
    item.category, item.subtype, item.basin, item.river, item.riversMeeting,
    item.species, item.fauna, item.flagshipFauna, item.birds, item.wetlandType,
    item.nickname, item.range, item.separates, item.connects,
    item.officialCode, item.officialZone, item.tribeName, item.keyFeatures,
    item.formation, item.fact, item.upscNote
  ];
  return fields.filter(Boolean).join(" ").toLowerCase();
}

function getGlobalSearchSnippet(item, queryLower) {
  const parts = [];
  if (item.state) parts.push(item.state);
  else if (item.region) parts.push(item.region);
  if (item.capital) parts.push(`Capital: ${item.capital}`);
  if (item.category) parts.push(item.category);
  if (item.basin) parts.push(item.basin);
  if (item.wetlandType) parts.push(item.wetlandType);
  if (item.species || item.flagshipFauna) parts.push(item.species || item.flagshipFauna);
  if (parts.length > 0) {
    const joined = parts.slice(0, 3).join(" · ");
    if (joined.length <= 82) return joined;
    return `${joined.slice(0, 79)}…`;
  }
  const raw = String(item.upscNote || item.fact || "");
  if (!raw) return "";
  const idx = raw.toLowerCase().indexOf(queryLower);
  if (idx > 24) {
    return `…${raw.slice(idx - 20, idx + 62)}…`;
  }
  return raw.length > 82 ? `${raw.slice(0, 79)}…` : raw;
}

function updateHeaderSearchClear() {
  const input = document.getElementById("homeModuleSearch");
  const clearBtn = document.getElementById("homeSearchClearBtn");
  if (!clearBtn) return;
  const hasText = Boolean(input && input.value.trim().length > 0);
  clearBtn.classList.toggle("hidden", !hasText);
}

function renderGlobalAtlasSearch() {
  const input = document.getElementById("homeModuleSearch");
  const box = document.getElementById("globalAtlasSearchResults");
  updateHeaderSearchClear();
  if (!input || !box) return;

  const q = input.value.trim().toLowerCase();
  if (q.length < 2) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  if (typeof getMasterActiveModules !== "function" || typeof getMasterModuleItems !== "function") {
    box.classList.add("hidden");
    return;
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const matches = [];
  let totalMatches = 0;

  const activeMods = getMasterActiveModules();
  for (const mod of activeMods) {
    const items = getMasterModuleItems(mod.id) || [];
    for (const item of items) {
      if (!item || !item.name) continue;
      const hay = getGlobalSearchCacheText(item);
      if (!tokens.every((t) => hay.includes(t))) continue;

      totalMatches += 1;
      const nameLow = String(item.name).toLowerCase();
      let rank = 2;
      if (nameLow === q) rank = 0;
      else if (nameLow.startsWith(q)) rank = 1;
      else if (nameLow.includes(q)) rank = 1.5;

      matches.push({ mod, item, rank });
    }
  }

  matches.sort((a, b) => a.rank - b.rank || String(a.item.name).localeCompare(String(b.item.name)));
  const top = matches.slice(0, 15);

  box.classList.remove("hidden");
  if (!top.length) {
    box.innerHTML = `
      <div class="px-3 py-3 text-xs text-[var(--atlas-ink-muted)] text-center">
        No atlas features matched <strong class="text-[var(--atlas-ink)]">"${escapeStudyHtml(input.value.trim())}"</strong> across ${activeMods.length} modules.
      </div>`;
    return;
  }

  const cards = top.map(({ mod, item }) => {
    const modLabel = typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title;
    const modIcon = mod.icon || "📍";
    const snippet = getGlobalSearchSnippet(item, q);
    const safeModId = escapeStudyHtml(mod.id);
    const safeItemId = escapeStudyHtml(item.id || item.name);
    const safeName = escapeStudyHtml(item.name);
    const safeLabel = escapeStudyHtml(modLabel);
    const safeSnippet = escapeStudyHtml(snippet);
    return `
      <div class="flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl hover:bg-[var(--atlas-bg-subtle)] transition">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-[11px] font-medium text-[var(--atlas-accent-ink)] shrink-0">${escapeStudyHtml(modIcon)} ${safeLabel}</span>
            <span class="text-[var(--atlas-ink-faint)]">·</span>
            <span class="text-[13px] font-semibold text-[var(--atlas-ink)] truncate">${safeName}</span>
          </div>
          ${safeSnippet ? `<p class="text-[11px] text-[var(--atlas-ink-muted)] truncate mt-0.5">${safeSnippet}</p>` : ""}
        </div>
        <button type="button" data-mod-id="${safeModId}" data-item-id="${safeItemId}" onclick="jumpToGlobalSearchItem(this.dataset.modId, this.dataset.itemId)" class="shrink-0 px-2.5 py-1 rounded-lg atlas-btn-subtle text-[11px] font-medium text-[var(--atlas-accent-ink)] transition">
          Map →
        </button>
      </div>`;
  }).join("");

  const overflowNote = totalMatches > top.length
    ? `<span class="text-[11px] text-[var(--atlas-ink-muted)] tabular-nums">Top ${top.length} of ${totalMatches}</span>`
    : `<span class="text-[11px] text-[var(--atlas-ink-muted)] tabular-nums">${totalMatches} match${totalMatches === 1 ? "" : "es"}</span>`;

  box.innerHTML = `
    <div class="space-y-1">
      <div class="flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b atlas-divider">
        <span class="atlas-kicker">Atlas Search</span>
        ${overflowNote}
      </div>
      <div class="divide-y atlas-divider max-h-72 overflow-y-auto">${cards}</div>
    </div>`;
}

function clearGlobalAtlasSearch() {
  const input = document.getElementById("homeModuleSearch");
  const box = document.getElementById("globalAtlasSearchResults");
  if (input) input.value = "";
  updateHeaderSearchClear();
  if (box) {
    box.classList.add("hidden");
    box.innerHTML = "";
  }
  if (typeof renderModulesGrid === "function") renderModulesGrid();
}

function jumpToGlobalSearchItem(modId, itemId) {
  if (!modId) return;
  const box = document.getElementById("globalAtlasSearchResults");
  if (box) box.classList.add("hidden");

  if (modId === "districts") {
    const items = typeof getMasterModuleItems === "function" ? getMasterModuleItems("districts") : [];
    const target = items.find((x) => String(x.id) === String(itemId) || x.name === itemId);
    if (typeof openDistrictsListView === "function") {
      if (target && target.stateId && typeof expandedDistrictStateIds !== "undefined") {
        expandedDistrictStateIds.add(target.stateId);
      }
      openDistrictsListView();
      setTimeout(() => {
        const dSearch = document.getElementById("districtsListSearch");
        if (dSearch && target && target.name) {
          dSearch.value = target.name;
          if (typeof renderDistrictsList === "function") renderDistrictsList();
        }
      }, 60);
    }
    return;
  }

  if (typeof isGenericModule === "function" && isGenericModule(modId) && typeof locateGenericItemOnMap === "function") {
    locateGenericItemOnMap(modId, itemId);
    return;
  }

  if (typeof mapReady !== "undefined" && !mapReady) {
    if (typeof showToast === "function") showToast("⏳ Wait for the map to finish loading...");
    return;
  }

  const items = typeof getMasterModuleItems === "function" ? getMasterModuleItems(modId) : [];
  const item = items.find((x) => String(x.id) === String(itemId) || x.name === itemId);
  if (!item) return;

  currentSession.moduleId = modId;
  if (typeof startModuleStudy !== "function") return;
  startModuleStudy().then(() => {
    if (typeof resetAllMapHighlights === "function") resetAllMapHighlights();
    const stObj = (modId === "states" || modId === "capitals_quiz" || modId === "emblems")
      ? (typeof STATES_META !== "undefined" ? STATES_META.find((s) => s.id === (item.stateId || item.id)) || item : item)
      : item;
    if (typeof highlightFeatureOnMap === "function") {
      highlightFeatureOnMap(modId === "emblems" || modId === "capitals_quiz" ? "states" : modId, stObj, "#10B981", true);
    }

    let cx = item.cx || stObj.cx;
    let cy = item.cy || stObj.cy;
    if ((!cx || !cy) && typeof geoProjection === "function" && typeof getMasterItemLatLon === "function") {
      const ll = getMasterItemLatLon(item);
      if (ll && typeof ll.lon === "number" && typeof ll.lat === "number") {
        const pt = geoProjection([ll.lon, ll.lat]);
        if (pt) { cx = pt[0]; cy = pt[1]; }
      }
    }
    if (cx && cy && typeof focusRegion === "function") {
      const scale = (modId === "states" || modId === "emblems") ? 1.9 : 2.5;
      focusRegion(cx, cy, scale);
    }

    if (typeof openBottomSheet === "function") {
      openBottomSheet(modId, item);
    }
  });
}

function setBackupStatusMsg(msg, isError) {
  const el = document.getElementById("backupRestoreStatus");
  if (!el) return;
  el.textContent = msg;
  el.className = isError
    ? "text-[11px] leading-snug font-semibold text-rose-600 dark:text-rose-400"
    : "text-[11px] leading-snug font-semibold text-emerald-700 dark:text-emerald-300";
}

function exportBharatGeoBackup() {
  try {
    const progressRaw = localStorage.getItem("bharatgeo_progress_v3");
    const prefsRaw = localStorage.getItem("bharatgeo_prefs_v1");
    const bookmarksRaw = localStorage.getItem("bharatgeo_bookmarks_v1");
    const notesRaw = localStorage.getItem("bharatgeo_notes_v1");
    const examDate = localStorage.getItem("bharatgeo_exam_date_v1");
    const payload = {
      app: "BharatGeoPRO",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      progress: progressRaw ? JSON.parse(progressRaw) : null,
      prefs: prefsRaw ? JSON.parse(prefsRaw) : null,
      bookmarks: bookmarksRaw ? JSON.parse(bookmarksRaw) : [],
      notes: notesRaw ? JSON.parse(notesRaw) : {},
      examDate: examDate || null
    };
    const stamp = new Date().toISOString().slice(0, 10);
    const filename = `bharatgeo-backup-${stamp}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBackupStatusMsg(`Exported ${filename} (${Math.round(blob.size / 1024 * 10) / 10} KB).`, false);
    if (typeof showToast === "function") showToast(`Backup saved: ${filename}`);
  } catch (err) {
    setBackupStatusMsg(`Export failed: ${err && err.message ? err.message : err}`, true);
  }
}

function importBharatGeoBackup(event) {
  const input = event && event.target ? event.target : null;
  const file = input && input.files && input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid JSON file");
      }
      if (parsed.app && parsed.app !== "BharatGeoPRO") {
        throw new Error("File is not a BharatGeoPRO backup");
      }
      const hasProgress = parsed.progress && typeof parsed.progress === "object";
      const hasPrefs = parsed.prefs && typeof parsed.prefs === "object";
      const hasBookmarks = Array.isArray(parsed.bookmarks);
      const hasNotes = parsed.notes && typeof parsed.notes === "object" && !Array.isArray(parsed.notes);
      const hasExamDate = typeof parsed.examDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.examDate);
      if (!hasProgress && !hasPrefs && !hasBookmarks && !hasNotes && !hasExamDate) {
        throw new Error("No progress, bookmarks, notes, or preferences found in backup");
      }
      if (hasProgress) {
        localStorage.setItem("bharatgeo_progress_v3", JSON.stringify(parsed.progress));
      }
      if (hasPrefs) {
        localStorage.setItem("bharatgeo_prefs_v1", JSON.stringify(parsed.prefs));
      }
      if (hasBookmarks) {
        localStorage.setItem("bharatgeo_bookmarks_v1", JSON.stringify(parsed.bookmarks));
      }
      if (hasNotes) {
        localStorage.setItem("bharatgeo_notes_v1", JSON.stringify(parsed.notes));
      }
      if (hasExamDate) {
        localStorage.setItem("bharatgeo_exam_date_v1", parsed.examDate);
      }
      if (typeof loadProgress === "function") loadProgress();
      if (typeof loadAppPrefs === "function") loadAppPrefs();
      if (typeof updateXpDisplay === "function") updateXpDisplay();
      if (typeof updateHomeStats === "function") updateHomeStats();
      if (typeof renderModulesGrid === "function") renderModulesGrid();
      if (typeof renderDailyAtlasSpotlight === "function") renderDailyAtlasSpotlight();
      if (typeof renderWeakSpotsQuickBar === "function") renderWeakSpotsQuickBar();
      if (typeof renderBookmarkedItemsBar === "function") renderBookmarkedItemsBar();

      const xp = hasProgress && typeof parsed.progress.xp === "number" ? parsed.progress.xp : (typeof userProgress !== "undefined" ? userProgress.xp : 0);
      const streak = hasProgress && typeof parsed.progress.dailyStreak === "number" ? parsed.progress.dailyStreak : (typeof userProgress !== "undefined" ? userProgress.dailyStreak : 1);
      setBackupStatusMsg(`Restored backup! XP: ${xp} · Streak: ${streak} day${streak === 1 ? "" : "s"}.`, false);
      if (typeof showToast === "function") showToast("Progress & preferences restored!");
    } catch (err) {
      setBackupStatusMsg(`Restore failed: ${err && err.message ? err.message : err}`, true);
      if (typeof showToast === "function") showToast("Invalid backup JSON file");
    } finally {
      if (input) input.value = "";
    }
  };
  reader.onerror = () => {
    setBackupStatusMsg("Could not read selected file.", true);
    if (input) input.value = "";
  };
  reader.readAsText(file);
}

// --- Daily UPSC Atlas Spotlight Card (Date-Seeded + Shuffle) ---
let _dailySpotlightOffset = 0;

function getAllSpotlightPool() {
  if (typeof getMasterActiveModules !== "function" || typeof getMasterModuleItems !== "function") return [];
  const pool = [];
  for (const mod of getMasterActiveModules()) {
    if (mod.id === "districts") continue; // skip synthetic district slugs without direct map pin
    const items = getMasterModuleItems(mod.id) || [];
    for (const item of items) {
      if (!item || !item.name) continue;
      if (!(item.upscNote || item.fact)) continue;
      pool.push({ mod, item });
    }
  }
  return pool;
}

function renderDailyAtlasSpotlight(stepOffset = 0) {
  const card = document.getElementById("dailyAtlasSpotlightCard");
  if (!card) return;
  const pool = getAllSpotlightPool();
  if (!pool.length) {
    card.classList.add("hidden");
    return;
  }
  if (stepOffset) {
    _dailySpotlightOffset += stepOffset;
  }
  const now = new Date();
  const daySeed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const idx = ((daySeed * 37 + _dailySpotlightOffset * 13) % pool.length + pool.length) % pool.length;
  const { mod, item } = pool[idx];

  const modLabel = typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title;
  const modIcon = mod.icon || "📍";
  const pointerRaw = String(item.upscNote || item.fact || "").trim();
  const pointer = pointerRaw.length > 170 ? `${pointerRaw.slice(0, 167)}…` : pointerRaw;
  const metaBits = [item.state, item.category || item.wetlandType || item.basin, item.species || item.flagshipFauna].filter(Boolean).slice(0, 3);
  const safeModId = escapeStudyHtml(mod.id);
  const safeItemId = escapeStudyHtml(item.id || item.name);

  const countdown = typeof getExamCountdownBadge === "function" ? getExamCountdownBadge() : "";
  card.classList.remove("hidden");
  card.innerHTML = `
    <div class="atlas-pointer-card rounded-2xl p-4 sm:p-5 space-y-3">
      <div class="flex items-center justify-between gap-2 flex-nowrap">
        <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
          <span class="atlas-kicker text-[var(--atlas-accent-ink)] shrink-0">${_dailySpotlightOffset ? "Random Pointer" : "Daily Pointer"}</span>
          <span class="text-[var(--atlas-ink-faint)]">·</span>
          <span class="text-xs font-medium text-[var(--atlas-ink-muted)] truncate">${escapeStudyHtml(modIcon)} ${escapeStudyHtml(modLabel)}</span>
          ${countdown}
        </div>
        <button type="button" onclick="renderDailyAtlasSpotlight(1)" title="Show another atlas pointer" class="text-xs font-medium text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-accent-ink)] transition shrink-0 whitespace-nowrap">
          Next →
        </button>
      </div>
      <div class="space-y-1.5">
        <div class="flex items-baseline gap-2 flex-wrap">
          <h4 class="atlas-serif text-base sm:text-lg font-semibold text-[var(--atlas-ink)] leading-snug">${escapeStudyHtml(item.name)}</h4>
          ${metaBits.length ? `<span class="text-xs text-[var(--atlas-ink-muted)]">${escapeStudyHtml(metaBits.join(" · "))}</span>` : ""}
        </div>
        <p class="atlas-prose max-w-[68ch]">${escapeStudyHtml(pointer)}</p>
      </div>
      <div class="flex items-center justify-between gap-2 flex-wrap pt-2 border-t atlas-divider">
        <div class="flex items-center gap-1.5 flex-wrap">
          <button type="button" data-mod-id="${safeModId}" data-item-id="${safeItemId}" onclick="jumpToGlobalSearchItem(this.dataset.modId, this.dataset.itemId)" class="px-3 py-1.5 rounded-lg atlas-btn-primary text-xs font-semibold transition">
            Study on Map
          </button>
          <button type="button" id="homeHubBadgeBtn" onclick="openRevisionHub()" title="Open Saved pins, Notes, Cards, Anki CSV & Print Sheet" class="px-3 py-1.5 rounded-lg atlas-btn-subtle text-xs font-medium transition">
            Revision Hub${getHubItemCountLabel()}
          </button>
        </div>
        <button type="button" onclick="launchRandomModuleQuiz()" title="Jump into a random active module quiz" class="px-3 py-1.5 rounded-lg atlas-btn-subtle text-xs font-medium text-[var(--atlas-accent-ink)] transition">
          Random Quiz
        </button>
      </div>
    </div>`;
}

// --- Weak-Spots Rescue Bar on Home ---
function renderWeakSpotsQuickBar() {
  const el = document.getElementById("weakSpotsQuickBar");
  if (!el) return;
  if (typeof userProgress === "undefined" || !userProgress.weakSpots || typeof getMasterActiveModules !== "function") {
    el.classList.add("hidden");
    return;
  }
  const activeMap = {};
  getMasterActiveModules().forEach((m) => { activeMap[m.id] = m; });

  const entries = Object.entries(userProgress.weakSpots)
    .filter(([modId, arr]) => activeMap[modId] && Array.isArray(arr) && arr.length > 0)
    .map(([modId, arr]) => ({ mod: activeMap[modId], count: arr.length }))
    .sort((a, b) => b.count - a.count);

  const total = entries.reduce((sum, e) => sum + e.count, 0);
  if (total === 0) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }

  const chips = entries.slice(0, 5).map(({ mod, count }) => {
    const label = typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title;
    return `<button type="button" data-mod-id="${escapeStudyHtml(mod.id)}" onclick="if (typeof openModuleModal === 'function') openModuleModal(this.dataset.modId)" class="px-2.5 py-1 rounded-full bg-[var(--atlas-bg-subtle)] hover:bg-[var(--atlas-bg-hover)] text-[var(--atlas-ink-body)] text-[11px] font-medium transition inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-[var(--atlas-rose)]"></span><span>${escapeStudyHtml(label)}</span><span class="text-[var(--atlas-ink-muted)] tabular-nums">${count}</span></button>`;
  }).join("");

  el.classList.remove("hidden");
  el.innerHTML = `
    <div class="atlas-surface rounded-2xl px-4 py-2.5 flex items-center gap-2 flex-wrap">
      <span class="atlas-kicker text-[var(--atlas-rose)] mr-1 tabular-nums">Review Weak (${total})</span>
      ${chips}
    </div>`;
}

// --- Laptop Quiz Keyboard Shortcuts (1-4 MCQ, H Hint, Enter/Space Next) ---
function handleQuizKeyboardShortcuts(e) {
  if (!e || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape") {
    const revModal = document.getElementById("revisionHubModal");
    if (revModal && !revModal.classList.contains("hidden")) {
      closeRevisionHub();
      return;
    }
  }
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
  if (tag === "input" || tag === "textarea" || tag === "select") return;

  const revModalOpen = document.getElementById("revisionHubModal");
  if (revModalOpen && !revModalOpen.classList.contains("hidden") && typeof _fcActive !== "undefined" && _fcActive && _fcDeck.length) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      flipRevisionFlashcard();
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navRevisionFlashcard(1);
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      navRevisionFlashcard(-1);
      return;
    }
  }

  if (e.key === "/") {
    const search = document.getElementById("homeModuleSearch");
    if (search) {
      e.preventDefault();
      search.focus();
      return;
    }
  }

  const ws = document.getElementById("workspaceView");
  if (!ws || ws.classList.contains("hidden")) return;
  if (typeof currentSession === "undefined" || currentSession.mode !== "quiz") return;

  if (e.key >= "1" && e.key <= "4") {
    const container = document.getElementById("mcqOptionsContainer");
    if (!container || container.classList.contains("hidden")) return;
    const btns = Array.from(container.querySelectorAll("button")).filter((b) => !b.disabled);
    const target = btns[Number(e.key) - 1];
    if (target) {
      e.preventDefault();
      target.click();
    }
    return;
  }

  if (e.key === "h" || e.key === "H") {
    const hintBtn = document.getElementById("hintBtn");
    if (hintBtn && !hintBtn.classList.contains("hidden") && !hintBtn.disabled) {
      e.preventDefault();
      hintBtn.click();
    }
    return;
  }

  if (e.key === "Enter" || e.key === " ") {
    if (!currentSession.answeredCurrent) return;
    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn && !nextBtn.classList.contains("hidden") && !nextBtn.disabled) {
      e.preventDefault();
      nextBtn.click();
    }
  }
}

document.addEventListener("keydown", handleQuizKeyboardShortcuts);

// --- Revise-Later Bookmarks / Starred Pins (bharatgeo_bookmarks_v1) ---
const BOOKMARKS_KEY = "bharatgeo_bookmarks_v1";
let _activeSheetBookmarkRef = null;

function loadAtlasBookmarks() {
  try {
    const arr = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveAtlasBookmarks(list) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
  } catch (e) { /* ignore quota errors */ }
}

function isAtlasBookmarked(modId, itemId) {
  return loadAtlasBookmarks().some((b) => b.modId === modId && String(b.itemId) === String(itemId));
}

function updateSheetBookmarkButton() {
  const btn = document.getElementById("sheetBookmarkBtn");
  if (!btn || !_activeSheetBookmarkRef) return;
  const saved = isAtlasBookmarked(_activeSheetBookmarkRef.modId, _activeSheetBookmarkRef.itemId);
  btn.textContent = saved ? "★ Saved" : "☆ Save";
  btn.className = saved
    ? "px-2.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/60 border border-amber-400 dark:border-amber-600 text-xs font-extrabold text-amber-800 dark:text-amber-200 transition"
    : "px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:border-amber-400 transition";
}

function toggleCurrentSheetBookmark() {
  if (!_activeSheetBookmarkRef) return;
  const { modId, itemId, name, state } = _activeSheetBookmarkRef;
  let list = loadAtlasBookmarks();
  const idx = list.findIndex((b) => b.modId === modId && String(b.itemId) === String(itemId));
  if (idx >= 0) {
    list.splice(idx, 1);
    if (typeof showToast === "function") showToast(`Removed bookmark: ${name}`);
  } else {
    list.unshift({ modId, itemId: String(itemId), name, state, savedAt: Date.now() });
    if (list.length > 60) list = list.slice(0, 60);
    if (typeof showToast === "function") showToast(`★ Saved for revision: ${name}`);
  }
  saveAtlasBookmarks(list);
  updateSheetBookmarkButton();
  renderBookmarkedItemsBar();
  if (typeof refreshHomeHubBadge === "function") refreshHomeHubBadge();
}

function removeAtlasBookmark(modId, itemId) {
  const list = loadAtlasBookmarks().filter((b) => !(b.modId === modId && String(b.itemId) === String(itemId)));
  saveAtlasBookmarks(list);
  updateSheetBookmarkButton();
  renderBookmarkedItemsBar();
  if (typeof refreshHomeHubBadge === "function") refreshHomeHubBadge();
}

function renderBookmarkedItemsBar() {
  const el = document.getElementById("bookmarkedItemsBar");
  if (!el) return;
  const list = loadAtlasBookmarks();
  if (!list.length) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  const chips = list.slice(0, 12).map((b) => {
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(b.modId) : null;
    const icon = mod && mod.icon ? mod.icon : "★";
    const sMod = escapeStudyHtml(b.modId);
    const sItem = escapeStudyHtml(b.itemId);
    const sName = escapeStudyHtml(b.name);
    return `
      <span class="inline-flex items-center rounded-full bg-[var(--atlas-bg-subtle)] overflow-hidden transition">
        <button type="button" data-mod-id="${sMod}" data-item-id="${sItem}" onclick="jumpToGlobalSearchItem(this.dataset.modId, this.dataset.itemId)" class="pl-2.5 pr-1.5 py-1 text-[11px] font-medium text-[var(--atlas-ink-body)] hover:bg-[var(--atlas-bg-hover)] transition"><span class="text-[var(--atlas-ochre)] mr-1">★</span>${sName}</button>
        <button type="button" data-mod-id="${sMod}" data-item-id="${sItem}" onclick="removeAtlasBookmark(this.dataset.modId, this.dataset.itemId)" title="Remove bookmark" class="pr-2 pl-0.5 py-1 text-[10px] text-[var(--atlas-ink-faint)] hover:text-[var(--atlas-rose)] transition">✕</button>
      </span>`;
  }).join("");

  el.classList.remove("hidden");
  el.innerHTML = `
    <div class="atlas-surface rounded-2xl px-4 py-2.5 flex items-center gap-2 flex-wrap">
      <span class="atlas-kicker text-[var(--atlas-ochre)] mr-1 tabular-nums">Saved (${list.length})</span>
      ${chips}
    </div>`;
}

// --- Personal Notes per Feature (bharatgeo_notes_v1), Copy Fact & Prelims Countdown ---
const NOTES_KEY = "bharatgeo_notes_v1";
const EXAM_DATE_KEY = "bharatgeo_exam_date_v1";
const DEFAULT_EXAM_DATE = "2027-05-23";
let _activeSheetItemObj = null;
let _noteSavedTimer = null;

function getSheetNoteStorageKey(modId, itemId) {
  return `${modId}::${itemId}`;
}

function loadAtlasNotes() {
  try {
    const obj = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  } catch (e) {
    return {};
  }
}

function loadCurrentSheetNote() {
  const ta = document.getElementById("sheetPersonalNote");
  const badge = document.getElementById("sheetNoteSavedBadge");
  if (badge) badge.classList.add("hidden");
  if (!ta || !_activeSheetBookmarkRef) return;
  const notes = loadAtlasNotes();
  const key = getSheetNoteStorageKey(_activeSheetBookmarkRef.modId, _activeSheetBookmarkRef.itemId);
  ta.value = notes[key] || "";
}

function saveCurrentSheetNote(val) {
  if (!_activeSheetBookmarkRef) return;
  const notes = loadAtlasNotes();
  const key = getSheetNoteStorageKey(_activeSheetBookmarkRef.modId, _activeSheetBookmarkRef.itemId);
  const text = String(val || "");
  if (text.trim()) {
    notes[key] = text;
  } else {
    delete notes[key];
  }
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (e) { /* ignore quota errors */ }
  if (typeof refreshHomeHubBadge === "function") refreshHomeHubBadge();
  const badge = document.getElementById("sheetNoteSavedBadge");
  if (badge) {
    badge.classList.remove("hidden");
    clearTimeout(_noteSavedTimer);
    _noteSavedTimer = setTimeout(() => badge.classList.add("hidden"), 1200);
  }
}

function copyCurrentSheetFact() {
  const title = (document.getElementById("sheetTitle")?.textContent || "").trim();
  const subtitle = (document.getElementById("sheetSubtitle")?.textContent || "").trim();
  const fact = (document.getElementById("sheetFact")?.textContent || "").trim();
  const note = (document.getElementById("sheetPersonalNote")?.value || "").trim();
  const parts = [];
  if (title) parts.push(title);
  if (subtitle) parts.push(subtitle);
  if (fact) parts.push(fact);
  if (note) parts.push(`Note: ${note}`);
  const text = parts.join("\n");
  if (!text) return;
  if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (typeof showToast === "function") showToast("📋 Copied fact for notes/Anki!");
    }).catch(() => fallbackCopyText(text));
  } else {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text) {
  try {
    const el = document.createElement("textarea");
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
    if (typeof showToast === "function") showToast("📋 Copied fact!");
  } catch (e) {
    if (typeof showToast === "function") showToast("Could not copy text");
  }
}

function getExamCountdownBadge() {
  const raw = (localStorage.getItem(EXAM_DATE_KEY) || DEFAULT_EXAM_DATE).trim();
  const target = new Date(`${raw}T00:00:00`);
  if (Number.isNaN(target.getTime())) return "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.ceil((target.getTime() - today.getTime()) / 86400000);
  const label = days > 0 ? `${days}d to Prelims` : (days === 0 ? "Prelims Today" : `Target: ${raw}`);
  return `<button type="button" onclick="editExamCountdownDate()" title="Target date: ${escapeStudyHtml(raw)} (click to change)" class="px-2 py-0.5 rounded-full bg-[var(--atlas-bg-subtle)] text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)] text-[10px] font-medium hover:bg-[var(--atlas-bg-hover)] transition shrink-0 tabular-nums">${label}</button>`;
}

function editExamCountdownDate() {
  const cur = localStorage.getItem(EXAM_DATE_KEY) || DEFAULT_EXAM_DATE;
  const next = typeof window !== "undefined" && typeof window.prompt === "function"
    ? window.prompt("Set target UPSC Prelims date (YYYY-MM-DD):", cur)
    : null;
  if (!next) return;
  const cleaned = next.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleaned) || Number.isNaN(new Date(`${cleaned}T00:00:00`).getTime())) {
    if (typeof showToast === "function") showToast("Use YYYY-MM-DD format (e.g. 2027-05-23)");
    return;
  }
  localStorage.setItem(EXAM_DATE_KEY, cleaned);
  renderDailyAtlasSpotlight(0);
  if (typeof showToast === "function") showToast(`Countdown set to ${cleaned}`);
}

if (typeof window !== "undefined" && typeof window.openBottomSheet === "function" && !window._bharatGeoSheetWrapped) {
  window._bharatGeoSheetWrapped = true;
  const _origOpenBottomSheet = window.openBottomSheet;
  window.openBottomSheet = function (category, item) {
    _origOpenBottomSheet.apply(this, arguments);
    if (item && (item.id || item.name)) {
      _activeSheetItemObj = item;
      _activeSheetBookmarkRef = {
        modId: category,
        itemId: item.id || item.name,
        name: item.name || item.district || String(item.id),
        state: item.state || item.region || ""
      };
      updateSheetBookmarkButton();
      loadCurrentSheetNote();
    }
  };
}

// --- Revision Hub (Saved + Notes + Weak Spots) + Anki CSV + Print/PDF Sheet ---
let _revisionHubTab = "all";

function resolveAtlasItem(modId, itemId) {
  if (typeof getMasterModuleItems === "function") {
    const items = getMasterModuleItems(modId) || [];
    const found = items.find((x) => String(x.id || x.name) === String(itemId) || x.name === itemId);
    if (found) return found;
  }
  if (typeof getMasterModulePrelims === "function") {
    const qs = getMasterModulePrelims(modId) || [];
    const q = qs.find((x) => String(x.id) === String(itemId));
    if (q) {
      const ansText = q.answer !== undefined ? q.answer : (Array.isArray(q.options) && typeof q.ans === "number" ? q.options[q.ans] : "");
      return {
        id: q.id,
        name: q.question || q.q || String(itemId),
        state: q.state || "",
        category: "UPSC Prelims MCQ",
        fact: [ansText ? `Answer: ${ansText}` : "", q.explanation || q.exp || ""].filter(Boolean).join(" — ")
      };
    }
  }
  return null;
}

function collectRevisionEntries(scopeMode) {
  const map = new Map();
  const addEntry = (modId, itemId, flags) => {
    const key = `${modId}::${itemId}`;
    const existing = map.get(key);
    if (existing) {
      Object.assign(existing, flags);
      return;
    }
    const mod = typeof getModuleConfig === "function" ? getModuleConfig(modId) : null;
    const item = resolveAtlasItem(modId, itemId);
    map.set(key, {
      key,
      modId,
      modTitle: mod ? (typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title) : modId,
      modIcon: (mod && mod.icon) || "📍",
      itemId: String(itemId),
      name: (item && item.name) || flags.name || String(itemId),
      state: (item && (item.state || item.region)) || flags.state || "",
      meta: item ? [item.category || item.wetlandType || item.basin, item.species || item.flagshipFauna].filter(Boolean).join(" · ") : "",
      fact: item ? String(item.upscNote || item.fact || "") : "",
      note: flags.note || "",
      saved: !!flags.saved,
      weak: !!flags.weak
    });
  };

  if (scopeMode === "all_atlas") {
    const mods = typeof getMasterActiveModules === "function" ? getMasterActiveModules() : [];
    const notes = loadAtlasNotes();
    const bookmarks = new Set(loadAtlasBookmarks().map((b) => `${b.modId}::${b.itemId}`));
    mods.forEach((mod) => {
      const items = (typeof getMasterModuleItems === "function" ? getMasterModuleItems(mod.id) : []) || [];
      items.forEach((item) => {
        if (!item || !item.name) return;
        const itemId = String(item.id || item.name);
        const key = `${mod.id}::${itemId}`;
        addEntry(mod.id, itemId, {
          name: item.name,
          state: item.state || item.region || "",
          saved: bookmarks.has(key),
          note: notes[key] || ""
        });
      });
    });
    return Array.from(map.values());
  }

  if (scopeMode === "hub" || scopeMode === "saved" || scopeMode === "all") {
    loadAtlasBookmarks().forEach((b) => {
      addEntry(b.modId, b.itemId, { name: b.name, state: b.state, saved: true });
    });
  }
  if (scopeMode === "hub" || scopeMode === "notes" || scopeMode === "all") {
    const notes = loadAtlasNotes();
    Object.entries(notes).forEach(([key, note]) => {
      const sep = key.indexOf("::");
      if (sep < 1) return;
      addEntry(key.slice(0, sep), key.slice(sep + 2), { note });
    });
  }
  if (scopeMode === "weak" || scopeMode === "all") {
    const ws = (typeof userProgress !== "undefined" && userProgress.weakSpots) || {};
    Object.entries(ws).forEach(([modId, arr]) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((itemId) => addEntry(modId, itemId, { weak: true }));
    });
  }

  const all = Array.from(map.values());
  if (scopeMode === "saved") return all.filter((e) => e.saved);
  if (scopeMode === "notes") return all.filter((e) => e.note);
  if (scopeMode === "weak") return all.filter((e) => e.weak);
  return all;
}

function openRevisionHub(defaultTab) {
  if (defaultTab) _revisionHubTab = defaultTab;
  const modal = document.getElementById("revisionHubModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  updateRevisionHubTabsUI();
  renderRevisionHubList();
}

function closeRevisionHub() {
  const modal = document.getElementById("revisionHubModal");
  if (modal) modal.classList.add("hidden");
}

function setRevisionHubTab(tab) {
  _revisionHubTab = tab || "all";
  updateRevisionHubTabsUI();
  renderRevisionHubList();
}

function updateRevisionHubTabsUI() {
  const activeCls = "px-3 py-1 rounded-full text-xs font-medium bg-[var(--atlas-accent)] text-white";
  const idleCls = "px-3 py-1 rounded-full text-xs font-medium bg-[var(--atlas-bg-subtle)] text-[var(--atlas-ink-body)]";
  const map = { all: "revTabAll", saved: "revTabSaved", notes: "revTabNotes", weak: "revTabWeak" };
  Object.entries(map).forEach(([k, id]) => {
    const el = document.getElementById(id);
    if (el) el.className = _revisionHubTab === k ? activeCls : idleCls;
  });
}

function deleteRevisionNote(modId, itemId) {
  const notes = loadAtlasNotes();
  delete notes[getSheetNoteStorageKey(modId, itemId)];
  try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); } catch (e) {}
  if (_activeSheetBookmarkRef && _activeSheetBookmarkRef.modId === modId && String(_activeSheetBookmarkRef.itemId) === String(itemId)) {
    loadCurrentSheetNote();
  }
  if (typeof refreshHomeHubBadge === "function") refreshHomeHubBadge();
  renderRevisionHubList();
}

function renderRevisionHubList() {
  _fcActive = false;
  const listEl = document.getElementById("revisionHubList");
  const subEl = document.getElementById("revisionHubSubtitle");
  if (!listEl) return;

  const q = (document.getElementById("revisionHubSearch")?.value || "").trim().toLowerCase();
  const savedCount = loadAtlasBookmarks().length;
  const noteCount = Object.keys(loadAtlasNotes()).length;
  const weakCount = (typeof userProgress !== "undefined" && userProgress.weakSpots)
    ? Object.values(userProgress.weakSpots).reduce((sum, a) => sum + (Array.isArray(a) ? a.length : 0), 0)
    : 0;
  const xpVal = (typeof userProgress !== "undefined" && typeof userProgress.xp === "number") ? userProgress.xp : 0;
  const streakVal = (typeof userProgress !== "undefined" && typeof userProgress.dailyStreak === "number") ? userProgress.dailyStreak : 1;
  if (subEl) {
    subEl.textContent = `${savedCount} saved · ${noteCount} note${noteCount === 1 ? "" : "s"} · ${weakCount} weak · ${xpVal} XP · ${streakVal}d streak`;
  }

  let rows = collectRevisionEntries(_revisionHubTab);
  if (q) {
    rows = rows.filter((r) => `${r.name} ${r.modTitle} ${r.state} ${r.fact} ${r.note}`.toLowerCase().includes(q));
  }

  if (!rows.length) {
    listEl.innerHTML = `<div class="p-5 text-center rounded-2xl bg-[var(--atlas-bg-subtle)] text-xs text-[var(--atlas-ink-muted)] leading-relaxed">Nothing here yet. Open any feature on the map to <strong>☆ Save</strong> it or add a <strong>Personal Note</strong> — or export the <em>Full Atlas</em> below.</div>`;
    return;
  }

  listEl.innerHTML = rows.slice(0, 80).map((r) => {
    const meta = [
      `${escapeStudyHtml(r.modIcon)} ${escapeStudyHtml(r.modTitle)}`,
      r.saved ? "★ Saved" : "",
      r.weak ? "Weak Spot" : ""
    ].filter(Boolean).join(" · ");
    const sMod = escapeStudyHtml(r.modId);
    const sItem = escapeStudyHtml(r.itemId);
    const snippet = r.fact.length > 130 ? `${r.fact.slice(0, 127)}…` : r.fact;
    return `
      <div class="p-3 rounded-xl bg-[var(--atlas-bg-subtle)] space-y-1.5">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-medium text-[var(--atlas-accent-ink)]">${meta}</div>
            <div class="text-[13px] font-semibold text-[var(--atlas-ink)] mt-0.5">${escapeStudyHtml(r.name)}${r.state ? ` <span class="font-normal text-xs text-[var(--atlas-ink-muted)]">· ${escapeStudyHtml(r.state)}</span>` : ""}</div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-mod-id="${sMod}" data-item-id="${sItem}" onclick="closeRevisionHub(); jumpToGlobalSearchItem(this.dataset.modId, this.dataset.itemId);" class="px-2.5 py-1 rounded-lg atlas-btn-secondary text-[11px] font-medium">Map</button>
            ${r.note ? `<button type="button" data-mod-id="${sMod}" data-item-id="${sItem}" onclick="deleteRevisionNote(this.dataset.modId, this.dataset.itemId)" title="Delete note" class="px-1.5 py-1 rounded-lg text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-rose)] text-xs">✕</button>` : ""}
          </div>
        </div>
        ${r.note ? `<p class="text-xs atlas-pointer-callout">${escapeStudyHtml(r.note)}</p>` : ""}
        ${snippet ? `<p class="text-[11.5px] text-[var(--atlas-ink-body)] leading-relaxed">${escapeStudyHtml(snippet)}</p>` : ""}
      </div>`;
  }).join("");
}

function csvEscapeCell(val) {
  return `"${String(val == null ? "" : val).replace(/"/g, '""').replace(/\r?\n/g, " | ")}"`;
}

function exportAnkiCsv() {
  const scope = document.getElementById("revisionExportScope")?.value || "hub";
  const rows = collectRevisionEntries(scope);
  if (!rows.length) {
    if (typeof showToast === "function") showToast("No items to export for this scope");
    return;
  }
  const lines = ["Front,Back,Tags"];
  rows.forEach((r) => {
    const front = `[${r.modTitle}] ${r.name}${r.state ? ` (${r.state})` : ""}`;
    const backParts = [];
    if (r.meta) backParts.push(r.meta);
    if (r.fact) backParts.push(r.fact);
    if (r.note) backParts.push(`Personal Note: ${r.note}`);
    const back = backParts.join(" — ") || r.state || r.modTitle;
    const tag = `BharatGeo ${r.modId.replace(/\s+/g, "_")}${r.saved ? " saved" : ""}${r.weak ? " weak" : ""}`;
    lines.push([csvEscapeCell(front), csvEscapeCell(back), csvEscapeCell(tag)].join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = `bharatgeo-anki-${scope}-${stamp}.csv`;
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (typeof showToast === "function") showToast(`Exported ${rows.length} Anki cards!`);
}

function openPrintableRevisionSheet() {
  const scope = document.getElementById("revisionExportScope")?.value || "hub";
  const rows = collectRevisionEntries(scope);
  if (!rows.length) {
    if (typeof showToast === "function") showToast("No items to print for this scope");
    return;
  }
  const grouped = {};
  rows.forEach((r) => {
    if (!grouped[r.modTitle]) grouped[r.modTitle] = [];
    grouped[r.modTitle].push(r);
  });
  const sections = Object.entries(grouped).map(([title, list]) => {
    const trs = list.map((r) => `
      <tr>
        <td><strong>${escapeStudyHtml(r.name)}</strong>${r.saved ? " ★" : ""}${r.weak ? " 🔁" : ""}</td>
        <td>${escapeStudyHtml(r.state || "—")}</td>
        <td>${escapeStudyHtml(r.fact || r.meta || "—")}${r.note ? `<div class="note">Note: ${escapeStudyHtml(r.note)}</div>` : ""}</td>
      </tr>`).join("");
    return `<h2>${escapeStudyHtml(title)} (${list.length})</h2><table><thead><tr><th style="width:22%">Feature</th><th style="width:18%">State / Region</th><th>UPSC Pointer &amp; Notes</th></tr></thead><tbody>${trs}</tbody></table>`;
  }).join("");
  const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"><title>BharatGeo PRO Revision Sheet</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;max-width:960px;margin:20px auto;padding:0 16px;color:#0f172a;font-size:12px}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px;color:#0f766e;border-bottom:2px solid #99f6e4;padding-bottom:2px}table{width:100%;border-collapse:collapse;margin-bottom:10px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f1f5f9}.note{margin-top:3px;color:#3730a3;font-weight:600}.meta{color:#475569;margin-bottom:12px}@media print{button{display:none}}</style>
</head><body><h1>BharatGeo PRO — UPSC Revision Sheet</h1><p class="meta">Scope: ${escapeStudyHtml(scope)} · ${rows.length} items · Generated ${new Date().toISOString().slice(0, 10)} <button onclick="window.print()" style="margin-left:12px;padding:4px 10px;cursor:pointer">🖨️ Print / Save PDF</button></p>${sections}</body></html>`;
  const w = typeof window !== "undefined" && typeof window.open === "function" ? window.open("", "_blank") : null;
  if (w && w.document) {
    w.document.open();
    w.document.write(htmlDoc);
    w.document.close();
  } else {
    const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bharatgeo-revision-${scope}-${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (typeof showToast === "function") showToast("Downloaded printable HTML sheet!");
  }
}

// --- In-Modal Interactive Flashcards (Saved+Notes / Weak / Full Atlas) ---
let _fcDeck = [];
let _fcIdx = 0;
let _fcFlipped = false;
let _fcActive = false;

function startRevisionFlashcards() {
  const scope = document.getElementById("revisionExportScope")?.value || "hub";
  const rows = collectRevisionEntries(scope);
  if (!rows.length) {
    if (typeof showToast === "function") showToast("No items yet — switch scope to Full Atlas or save a feature!");
    return;
  }
  _fcDeck = rows.slice();
  _fcIdx = 0;
  _fcFlipped = false;
  _fcActive = true;
  renderRevisionFlashcard();
}

function flipRevisionFlashcard() {
  if (!_fcDeck.length) return;
  _fcFlipped = !_fcFlipped;
  renderRevisionFlashcard();
}

function navRevisionFlashcard(delta) {
  if (!_fcDeck.length) return;
  _fcIdx = ((_fcIdx + delta) % _fcDeck.length + _fcDeck.length) % _fcDeck.length;
  _fcFlipped = false;
  renderRevisionFlashcard();
}

function shuffleRevisionFlashcards() {
  for (let i = _fcDeck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = _fcDeck[i];
    _fcDeck[i] = _fcDeck[j];
    _fcDeck[j] = tmp;
  }
  _fcIdx = 0;
  _fcFlipped = false;
  renderRevisionFlashcard();
}

function renderRevisionFlashcard() {
  const listEl = document.getElementById("revisionHubList");
  if (!listEl || !_fcDeck.length) return;
  const r = _fcDeck[_fcIdx];
  const sMod = escapeStudyHtml(r.modId);
  const sItem = escapeStudyHtml(r.itemId);
  listEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
        <span>Card ${_fcIdx + 1} / ${_fcDeck.length} · ${escapeStudyHtml(r.modIcon)} ${escapeStudyHtml(r.modTitle)}</span>
        <button type="button" onclick="renderRevisionHubList()" class="text-teal-700 dark:text-teal-300 font-extrabold hover:underline">← Back to List</button>
      </div>
      <div onclick="flipRevisionFlashcard()" class="cursor-pointer select-none min-h-[175px] p-4 rounded-2xl border-2 ${_fcFlipped ? "border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30" : "border-amber-300 bg-amber-50/70 dark:bg-amber-950/25"} flex flex-col items-center justify-center text-center gap-2 transition">
        ${!_fcFlipped
          ? `<span class="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">Front · Tap to reveal</span>
             <div class="text-lg font-black text-slate-900 dark:text-white">${escapeStudyHtml(r.name)}</div>
             <div class="text-[11px] text-slate-500 dark:text-slate-400">Recall state, category, basin/species &amp; UPSC facts</div>`
          : `<span class="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">Back · ${escapeStudyHtml(r.name)}</span>
             ${r.state ? `<div class="text-xs font-extrabold text-teal-700 dark:text-teal-300">${escapeStudyHtml(r.state)}${r.meta ? ` · ${escapeStudyHtml(r.meta)}` : ""}</div>` : ""}
             <p class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">${escapeStudyHtml(r.fact || r.meta || "No extra note.")}</p>
             ${r.note ? `<p class="text-[11px] font-semibold text-indigo-800 dark:text-indigo-200 bg-indigo-100/70 dark:bg-indigo-950/50 px-2.5 py-1 rounded-lg">📝 ${escapeStudyHtml(r.note)}</p>` : ""}`}
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        <button type="button" onclick="navRevisionFlashcard(-1)" class="py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">◀ Prev</button>
        <button type="button" onclick="shuffleRevisionFlashcards()" class="py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">🎲 Mix</button>
        <button type="button" data-mod-id="${sMod}" data-item-id="${sItem}" onclick="closeRevisionHub(); jumpToGlobalSearchItem(this.dataset.modId, this.dataset.itemId);" class="py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold">🗺️ Map</button>
        <button type="button" onclick="navRevisionFlashcard(1)" class="py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">Next ▶</button>
      </div>
    </div>`;
}

function getHubItemCountLabel() {
  const saved = typeof loadAtlasBookmarks === "function" ? loadAtlasBookmarks().length : 0;
  const notes = typeof loadAtlasNotes === "function" ? Object.keys(loadAtlasNotes()).length : 0;
  const total = saved + notes;
  return total > 0 ? ` (${total})` : "";
}

function refreshHomeHubBadge() {
  const btn = document.getElementById("homeHubBadgeBtn");
  if (btn) btn.textContent = `📚 Hub${getHubItemCountLabel()}`;
}

function launchRandomModuleQuiz() {
  if (typeof getMasterActiveModules !== "function" || typeof openModuleModal !== "function") return;
  const mods = getMasterActiveModules();
  if (!mods.length) return;
  const pick = mods[Math.floor(Math.random() * mods.length)];
  openModuleModal(pick.id);
}

function updateDynamicHomeCounts() {
  if (typeof getMasterActiveModules !== "function" || typeof getMasterModuleItems !== "function") return;
  const mods = getMasterActiveModules();
  const totalItems = mods.reduce((sum, m) => sum + (m.id === "districts" ? (typeof DISTRICT_TOTAL_MAPPED !== "undefined" ? DISTRICT_TOTAL_MAPPED : 723) : (getMasterModuleItems(m.id) || []).length), 0);
  const totalMcqs = typeof getMasterModulePrelims === "function"
    ? mods.reduce((sum, m) => sum + (getMasterModulePrelims(m.id) || []).length, 0)
    : 0;
  const searchEl = document.getElementById("homeModuleSearch");
  if (searchEl) {
    searchEl.placeholder = `Search ${mods.length} modules...`;
  }
}

function getStateCrossModuleSummary(stateId) {
  if (!stateId || typeof getMasterActiveModules !== "function" || typeof getMasterModuleItems !== "function") return [];
  const skip = new Set(["states", "capitals_quiz", "emblems", "districts", "physiographic", "plateaus"]);
  const out = [];
  getMasterActiveModules().forEach((mod) => {
    if (skip.has(mod.id)) return;
    const items = getMasterModuleItems(mod.id) || [];
    const matched = items.filter((it) => {
      if (!it) return false;
      if (it.stateId === stateId) return true;
      if (typeof it.stateId === "string" && it.stateId.includes(",")) {
        return it.stateId.split(",").map((s) => s.trim()).includes(stateId);
      }
      if (Array.isArray(it.statesIds) && it.statesIds.includes(stateId)) return true;
      return false;
    });
    if (matched.length > 0) {
      const label = typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title;
      out.push({ id: mod.id, icon: mod.icon || "📍", label, count: matched.length });
    }
  });
  return out.sort((a, b) => b.count - a.count);
}

function jumpToModuleDirectory(modId) {
  if (typeof closeBottomSheet === "function") closeBottomSheet();
  if (modId === "emblems" && typeof openEmblemsListView === "function") return openEmblemsListView();
  if (modId === "capitals_quiz" && typeof openCapitalsListView === "function") return openCapitalsListView();
  if (modId === "tribes_pvtg" && typeof openTribesListView === "function") return openTribesListView();
  if (modId === "districts" && typeof openDistrictsListView === "function") return openDistrictsListView();
  if (typeof openGenericListView === "function") return openGenericListView(modId);
  if (typeof openModuleModal === "function") return openModuleModal(modId);
}

// --- Daily Prelims MCQ Warm-Up (Seeded from all active module MCQs) ---
const DAILY_MCQ_KEY = "bharatgeo_daily_mcq_v1";
let _dailyMcqOffset = 0;

function getTodayIsoKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getAllDailyPrelimsPool() {
  if (typeof getMasterActiveModules !== "function" || typeof getMasterModulePrelims !== "function") return [];
  const pool = [];
  getMasterActiveModules().forEach((mod) => {
    const qs = getMasterModulePrelims(mod.id) || [];
    qs.forEach((q) => {
      if (q && q.question && Array.isArray(q.options) && q.options.length >= 2 && q.answer) {
        pool.push({ mod, q });
      }
    });
  });
  return pool;
}

function loadDailyMcqState() {
  try { return JSON.parse(localStorage.getItem(DAILY_MCQ_KEY) || "{}"); } catch { return {}; }
}

function answerDailyPrelimsMcq(optIdx) {
  const card = document.getElementById("dailyPrelimsMcqCard");
  if (!card) return;
  const pool = getAllDailyPrelimsPool();
  const idx = Number(card.dataset.poolIdx);
  const entry = pool[idx];
  if (!entry) return;
  const chosen = entry.q.options[optIdx];
  const isCorrect = chosen === entry.q.answer;
  const today = getTodayIsoKey();
  const isTodayMain = _dailyMcqOffset === 0;
  if (isTodayMain) {
    const st = loadDailyMcqState();
    if (st.date !== today) {
      try { localStorage.setItem(DAILY_MCQ_KEY, JSON.stringify({ date: today, chosen, isCorrect })); } catch {}
      if (isCorrect && typeof userProgress !== "undefined" && typeof saveProgress === "function") {
        userProgress.xp = (userProgress.xp || 0) + 5;
        saveProgress();
        if (typeof updateHeaderStats === "function") updateHeaderStats();
        if (typeof showToast === "function") showToast("🎯 Daily MCQ Correct! +5 XP");
      }
    }
  }
  renderDailyPrelimsMcq(0, chosen);
}

function renderDailyPrelimsMcq(stepOffset = 0, overrideChosen = null) {
  const card = document.getElementById("dailyPrelimsMcqCard");
  if (!card) return;
  const pool = getAllDailyPrelimsPool();
  if (!pool.length) {
    card.classList.add("hidden");
    return;
  }
  if (stepOffset) _dailyMcqOffset += stepOffset;
  const now = new Date();
  const daySeed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const idx = ((daySeed * 53 + _dailyMcqOffset * 29) % pool.length + pool.length) % pool.length;
  const { mod, q } = pool[idx];
  card.dataset.poolIdx = String(idx);

  const saved = loadDailyMcqState();
  const today = getTodayIsoKey();
  const answeredChoice = overrideChosen !== null
    ? overrideChosen
    : (_dailyMcqOffset === 0 && saved.date === today ? saved.chosen : null);
  const modLabel = typeof getMasterShortLabel === "function" ? getMasterShortLabel(mod) : mod.title;
  const isRight = answeredChoice === q.answer;

  card.classList.remove("hidden");
  card.innerHTML = `
    <div class="atlas-mcq-card rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div class="flex items-center justify-between gap-2 flex-nowrap">
        <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
          <span class="atlas-kicker text-[var(--atlas-ink-muted)] shrink-0">${_dailyMcqOffset ? "Practice" : "Daily MCQ"}</span>
          <span class="text-[var(--atlas-ink-faint)]">·</span>
          <span class="text-xs font-medium text-[var(--atlas-accent-ink)] truncate">${escapeStudyHtml(mod.icon || "📍")} ${escapeStudyHtml(modLabel)}</span>
          ${answeredChoice ? `<span class="px-2 py-0.5 rounded-full ${isRight ? "bg-[var(--atlas-accent-soft)] text-[var(--atlas-accent-ink)]" : "bg-[var(--atlas-rose-soft)] text-[var(--atlas-rose)]"} text-[10.5px] font-semibold">${isRight ? "Correct" : "Review"}</span>` : `<span class="text-[11px] text-[var(--atlas-ink-faint)]">+5 XP</span>`}
        </div>
        <button type="button" onclick="renderDailyPrelimsMcq(1)" class="text-xs font-medium text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-accent-ink)] transition shrink-0 whitespace-nowrap">Another →</button>
      </div>
      <p class="atlas-serif text-[14.5px] sm:text-[15.5px] font-medium text-[var(--atlas-ink)] leading-relaxed max-w-[68ch]">${escapeStudyHtml(q.question)}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${q.options.map((opt, i) => {
          let cls = "bg-[var(--atlas-bg-subtle)] border-transparent text-[var(--atlas-ink-body)] hover:bg-[var(--atlas-bg-hover)] hover:text-[var(--atlas-ink)]";
          if (answeredChoice) {
            if (opt === q.answer) cls = "bg-[var(--atlas-accent-soft)] border-[var(--atlas-accent)] text-[var(--atlas-ink)] font-medium";
            else if (opt === answeredChoice) cls = "bg-[var(--atlas-rose-soft)] border-[var(--atlas-rose)] text-[var(--atlas-ink)]";
            else cls = "bg-[var(--atlas-bg-subtle)]/50 border-transparent text-[var(--atlas-ink-faint)]";
          }
          return `<button type="button" ${answeredChoice ? "disabled" : ""} onclick="answerDailyPrelimsMcq(${i})" class="text-left px-3.5 py-2.5 rounded-xl border text-[12.5px] leading-snug transition flex gap-2 ${cls}"><span class="text-[var(--atlas-ink-muted)] font-medium shrink-0">${String.fromCharCode(65 + i)}.</span><span>${escapeStudyHtml(opt)}</span></button>`;
        }).join("")}
      </div>
      ${answeredChoice && q.explanation ? `<div class="atlas-pointer-callout"><strong>Explanation:</strong> ${escapeStudyHtml(q.explanation)}</div>` : ""}
    </div>`;
}

function initStudyExtras() {
  updateDynamicHomeCounts();
  renderDailyAtlasSpotlight(0);
  renderDailyPrelimsMcq(0);
  renderWeakSpotsQuickBar();
  renderBookmarkedItemsBar();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => setTimeout(initStudyExtras, 80));
} else {
  setTimeout(initStudyExtras, 80);
}


