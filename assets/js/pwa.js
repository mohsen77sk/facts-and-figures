/* =====================================================================
 10. PWA REGISTRATION & INSTALL EXPERIENCE
 ===================================================================== */
(function initPWA() {
  const installBtn = document.getElementById("installAppBtn");
  const iosModal = document.getElementById("iosInstallModal");
  const closeIosBtn = document.getElementById("closeIosInstallBtn");

  let deferredInstallPrompt = null;

  function isStandaloneMode() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIosSafari() {
    const ua = window.navigator.userAgent || "";
    const isIos =
      /iPad|iPhone|iPod/.test(ua) ||
      (window.navigator.platform === "MacIntel" &&
        window.navigator.maxTouchPoints > 1);
    const isWebKit = /WebKit/.test(ua);
    const isOtherIosBrowser = /CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
    return isIos && isWebKit && !isOtherIosBrowser;
  }

  function showInstallBtn() {
    if (installBtn && !isStandaloneMode()) installBtn.hidden = false;
  }

  function hideInstallBtn() {
    if (installBtn) installBtn.hidden = true;
  }

  function openIosModal() {
    if (iosModal) iosModal.classList.add("show");
  }

  function closeIosModal() {
    if (iosModal) iosModal.classList.remove("show");
  }

  if (closeIosBtn) closeIosBtn.addEventListener("click", closeIosModal);
  if (iosModal) {
    iosModal.addEventListener("click", (e) => {
      if (e.target === iosModal) closeIosModal();
    });
  }

  if (isIosSafari() && !isStandaloneMode()) {
    showInstallBtn();
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallBtn();
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice && choice.outcome === "accepted") {
          hideInstallBtn();
        }
        return;
      }

      if (isIosSafari() && !isStandaloneMode()) {
        openIosModal();
      }
    });
  }

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    hideInstallBtn();
    if (typeof showToast === "function") {
      showToast("اپلیکیشن با موفقیت نصب شد");
    }
  });

  // Register Service Worker over HTTP(S) only
  if (
    "serviceWorker" in navigator &&
    (window.location.protocol === "https:" ||
      window.location.protocol === "http:")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .then((registration) => {
          registration.addEventListener("updatefound", () => {
            const installing = registration.installing;
            if (!installing) return;
            installing.addEventListener("statechange", () => {
              if (
                installing.state === "installed" &&
                navigator.serviceWorker.controller &&
                typeof showToast === "function"
              ) {
                showToast("نسخه جدید آماده است — صفحه را رفرش کنید");
              }
            });
          });
        })
        .catch(() => {
          // Fail silently on restricted environments or dev proxies
        });
    });
  }
})();
