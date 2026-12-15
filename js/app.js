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
    initOfficialIndiaMap();
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeEmblemLightbox();
        closeLaunchModal();
        closeApkModal();
      }
    });
  } catch (err) {
    console.error("BharatGeo initialization error:", err);
    showToast("⚠️ Initialization error: " + (err && err.message ? err.message : "Check console"));
  }
});
