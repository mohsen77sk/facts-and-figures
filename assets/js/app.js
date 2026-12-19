/* =====================================================================
 7. MAIN RENDER ROUTER
 ===================================================================== */
function renderMain() {
  const main = document.getElementById("mainContent");
  main.innerHTML = "";
  hidePopover();

  if (state.activeLesson === "bonus") {
    renderBonus(main);
    return;
  }

  const lesson = LESSONS.find((l) => l.id === state.activeLesson);
  if (state.activeTab === "read") renderReadTab(main, lesson);
  else if (state.activeTab === "vocab") renderVocabTab(main, lesson);
  else if (state.activeTab === "comp") renderCompTab(main, lesson);
  else if (state.activeTab === "questions")
    renderQuestionsTab(main, lesson);
}

/* =====================================================================
 8. WORD POPOVER & MODAL CONTROLS
 ===================================================================== */
const popover = document.getElementById("wordPopover");
let currentPopWord = "";

function showPopover(kw, anchorEl) {
  currentPopWord = kw.en;
  document.getElementById("wpWord").textContent = kw.en;
  document.getElementById("wpFa").textContent = kw.fa;
  document.getElementById("wpHint").textContent = kw.hint;
  popover.classList.add("show");

  const rect = anchorEl.getBoundingClientRect();
  const top = Math.min(window.innerHeight - 130, rect.bottom + 8);
  const left = Math.min(window.innerWidth - 292, Math.max(12, rect.left));
  popover.style.top = top + "px";
  popover.style.left = left + "px";
}

function hidePopover() {
  popover.classList.remove("show");
}

document.getElementById("wpSpeakBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  speakText(currentPopWord, 0.95);
});

document.addEventListener("click", (e) => {
  if (
    !popover.contains(e.target) &&
    !e.target.classList.contains("kw-inline")
  ) {
    hidePopover();
  }
});

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
});

// Custom Reset Modal
const resetModal = document.getElementById("resetModal");
document
  .getElementById("resetTriggerBtn")
  .addEventListener("click", () => resetModal.classList.add("show"));
document
  .getElementById("cancelResetBtn")
  .addEventListener("click", () => resetModal.classList.remove("show"));
resetModal.addEventListener("click", (e) => {
  if (e.target === resetModal) resetModal.classList.remove("show");
});
document
  .getElementById("confirmResetBtn")
  .addEventListener("click", () => {
    stopAllAudio();
    const themeKeep = state.theme;
    state = defaultState();
    state.theme = themeKeep;
    saveState();
    resetModal.classList.remove("show");
    renderAll();
    showToast("تمام پیشرفت با موفقیت پاک شد");
  });

/* =====================================================================
 9. INIT
 ===================================================================== */
function renderAll() {
  applyTheme();
  renderLessonRail();
  renderHeroBanner();
  renderSegTabs();
  renderMain();
  renderBottomNav();
  updateProgressUI();
}

renderAll();
