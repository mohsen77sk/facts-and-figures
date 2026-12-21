/* =====================================================================
 7. MAIN RENDER ROUTER & UNIT SWITCHING
 ====================================================================== */
function syncUnitChrome() {
  const unit = getCurrentUnit();
  if (!unit) return;
  const select = document.getElementById("unitSelect");
  const units = getUnitList();
  if (select) {
    select.innerHTML = units
      .map(
        (u) =>
          `<option value="${escapeHtml(u.id)}" ${u.id === unit.id ? "selected" : ""}>Unit ${u.num}: ${escapeHtml(u.title)}</option>`,
      )
      .join("");
  }
  const titleText = `Facts & Figures · Unit ${unit.num}: ${unit.title}`;
  document.title = `${titleText} — Study Studio`;
  const brandTitle = document.querySelector(".brand-title");
  if (brandTitle) brandTitle.textContent = titleText;
}

function switchUnit(unitId) {
  if (!window.UNITS || !window.UNITS[unitId]) return;
  stopAllAudio();
  audioSrcLessonKey = null;
  state.activeUnit = unitId;
  selectedBankWord = null;
  activeBlankSlot = null;
  activeCwWordId = null;
  ensureValidUnitSelection();
  saveState();
  renderAll();
}

function renderMain() {
  const main = document.getElementById("mainContent");
  main.innerHTML = "";
  hidePopover();

  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);

  if (us.activeLesson === "bonus") {
    renderBonus(main);
    return;
  }

  const lesson = unit.lessons.find((l) => l.id === us.activeLesson);
  if (!lesson) return;
  if (us.activeTab === "read") renderReadTab(main, lesson);
  else if (us.activeTab === "vocab") renderVocabTab(main, lesson);
  else if (us.activeTab === "comp") renderCompTab(main, lesson);
  else if (us.activeTab === "questions") renderQuestionsTab(main, lesson);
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

// Unit selector
const unitSelectEl = document.getElementById("unitSelect");
if (unitSelectEl) {
  unitSelectEl.addEventListener("change", (e) => {
    switchUnit(e.target.value);
  });
}

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
});

// Custom Reset Modal (resets active unit only, preserves theme & other units)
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
    audioSrcLessonKey = null;
    const unit = getCurrentUnit();
    if (unit) {
      state.units[unit.id] = defaultUnitState();
      ensureValidUnitSelection();
    }
    saveState();
    resetModal.classList.remove("show");
    renderAll();
    showToast(
      unit
        ? `پیشرفت Unit ${unit.num} با موفقیت پاک شد`
        : "تمام پیشرفت با موفقیت پاک شد",
    );
  });

/* =====================================================================
 9. INIT
 ===================================================================== */
function renderAll() {
  ensureValidUnitSelection();
  applyTheme();
  syncUnitChrome();
  renderLessonRail();
  renderHeroBanner();
  renderSegTabs();
  renderMain();
  renderBottomNav();
  updateProgressUI();
}

renderAll();
