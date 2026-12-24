// =========================================================================
// BHARATGEO PRO — APPLICATION BOOTSTRAP
// =========================================================================
function setupPwaListener() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("pwaInstallBtn");
    if (btn) btn.classList.remove("hidden");
  });
}

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  closeApkModal();
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    loadProgress();
    renderModulesGrid();
    setupPwaListener();
    if (typeof setupBackButtonHistory === "function") setupBackButtonHistory();
    initOfficialIndiaMap().then(() => {
      // Quietly save prefs & pre-cache core offline app shell/maps in browser storage
      if (typeof saveAppPrefs === "function") saveAppPrefs();
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
      if (typeof warmOfflineBrowserStorage === "function") {
        const meta = (() => {
          try { return JSON.parse(localStorage.getItem("bharatgeo_offline_sync_v1") || "null"); } catch (e) { return null; }
        })();
        if (!meta || (Date.now() - new Date(meta.savedAt).getTime() > 86400000)) {
          setTimeout(() => { warmOfflineBrowserStorage().catch(() => {}); }, 1500);
        }
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const exitModal = document.getElementById("quizExitModal");
        if (exitModal && !exitModal.classList.contains("hidden")) {
          if (typeof cancelQuizExit === "function") cancelQuizExit();
          return;
        }
        closeEmblemLightbox();
        closeLaunchModal();
        closeApkModal();
      } else if (
        (e.key === "Enter" || e.key === "ArrowRight") &&
        typeof currentSession !== "undefined" &&
        currentSession.mode === "quiz" &&
        currentSession.answeredCurrent &&
        !document.getElementById("workspaceView")?.classList.contains("hidden") &&
        document.getElementById("quizExitModal")?.classList.contains("hidden") &&
        document.getElementById("emblemLightboxModal")?.classList.contains("hidden") &&
        document.getElementById("launchModal")?.classList.contains("hidden") &&
        document.getElementById("apkModal")?.classList.contains("hidden")
      ) {
        e.preventDefault();
        if (typeof goToNextQuestion === "function") goToNextQuestion();
      }
    });
  } catch (err) {
    console.error("BharatGeo initialization error:", err);
    showToast("⚠️ Initialization error: " + (err && err.message ? err.message : "Check console"));
  }
});
