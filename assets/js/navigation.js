/* =====================================================================
 5. RENDER: RAIL, HERO, TABS, BOTTOM NAV
 ===================================================================== */
function renderLessonRail() {
  const rail = document.getElementById("lessonRail");
  const items = [
    ...LESSONS.map((l) => ({
      id: l.id,
      num: `Lesson ${l.num}`,
      emoji: l.emoji,
      title: l.title,
      tag: l.tag,
    })),
    {
      id: "bonus",
      num: "Bonus",
      emoji: "🧩",
      title: "Word Study",
      tag: "Grammar · Crossword",
    },
  ];
  rail.innerHTML = items
    .map((it) => {
      const pct = getLessonProgress(it.id);
      const active = state.activeLesson === it.id ? "active" : "";
      return `
          <button type="button" class="lesson-card ${active}" data-lid="${it.id}">
            <div class="lc-top">
              <span class="lc-emoji">${it.emoji}</span>
              ${pct >= 100 ? `<span class="lc-check" title="تکمیل شد">✓</span>` : `<span class="lc-num">${it.num}</span>`}
            </div>
            <div class="lc-title">${it.title}</div>
            <div class="lc-tag">${it.tag}</div>
            <div class="lc-bar"><div class="lc-bar-fill" style="width:${pct}%"></div></div>
          </button>
        `;
    })
    .join("");

  rail.querySelectorAll(".lesson-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAllAudio();
      state.activeLesson = btn.dataset.lid;
      state.activeTab =
        state.activeLesson === "bonus" ? "pronouns" : "read";
      selectedBankWord = null;
      activeBlankSlot = null;
      saveState();
      renderAll();
    });
  });
}

function renderHeroBanner() {
  const el = document.getElementById("heroBanner");
  if (state.activeLesson === "bonus") {
    const pct = getLessonProgress("bonus");
    el.innerHTML = `
          <div>
            <div class="hero-meta-row">
              <span class="badge badge-accent">Bonus Studio</span>
              <span class="badge badge-soft">Unit 1 Review</span>
              ${pct >= 100 ? `<span class="badge badge-success">✓ تکمیل شد</span>` : `<span class="badge badge-terra">${pct}% انجام شده</span>`}
            </div>
            <h1 class="hero-title">Word Study, Crossword &amp; Antonyms</h1>
            <p class="hero-subtitle">ضمایر ملکی، زمان حال ساده، صفت تفضیلی، جدول متقاطع و بازی متضادها</p>
          </div>
          <div class="hero-emoji">🧩</div>
        `;
    return;
  }
  const l = LESSONS.find((x) => x.id === state.activeLesson);
  const pct = getLessonProgress(l.id);
  el.innerHTML = `
        <div>
          <div class="hero-meta-row">
            <span class="badge badge-accent">Lesson ${l.num} of 5</span>
            <span class="badge badge-soft">⏱ ${l.readTime}</span>
            <span class="badge badge-soft">🎧 unit1-l${l.num}.mp3</span>
            ${pct >= 100 ? `<span class="badge badge-success">✓ تکمیل شد</span>` : `<span class="badge badge-terra">${pct}% پیشرفت</span>`}
          </div>
          <h1 class="hero-title">${l.title}</h1>
          <p class="hero-subtitle">${l.faSubtitle}</p>
        </div>
        <div class="hero-emoji">${l.emoji}</div>
      `;
}

function renderSegTabs() {
  const el = document.getElementById("segTabs");
  const tabs =
    state.activeLesson === "bonus"
      ? [
          { id: "pronouns", label: "ضمایر ملکی" },
          { id: "grammar", label: "حال ساده و مقایسه" },
          { id: "crossword", label: "جدول متقاطع" },
          { id: "antonyms", label: "متضادها" },
        ]
      : [
          { id: "read", label: "متن و شنیدار" },
          { id: "vocab", label: "واژگان" },
          { id: "comp", label: "درک مطلب" },
          { id: "questions", label: "پرسش و پاسخ" },
        ];
  el.innerHTML = tabs
    .map(
      (t) =>
        `<button type="button" class="seg-tab ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`,
    )
    .join("");
  el.querySelectorAll(".seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      selectedBankWord = null;
      activeBlankSlot = null;
      saveState();
      renderSegTabs();
      renderMain();
      renderBottomNav();
    });
  });
}

function renderBottomNav() {
  const el = document.getElementById("bottomNav");
  const order =
    state.activeLesson === "bonus"
      ? ["pronouns", "grammar", "crossword", "antonyms"]
      : ["read", "vocab", "comp", "questions"];
  const idx = order.indexOf(state.activeTab);
  const lessonOrder = [...LESSONS.map((l) => l.id), "bonus"];
  const lIdx = lessonOrder.indexOf(state.activeLesson);

  let prevHtml = `<button type="button" class="btn btn-soft" id="navPrevBtn" ${idx === 0 && lIdx === 0 ? "disabled" : ""}>→ بخش قبلی</button>`;
  let nextHtml =
    idx < order.length - 1
      ? `<button type="button" class="btn btn-primary" id="navNextBtn">بخش بعدی ←</button>`
      : lIdx < lessonOrder.length - 1
        ? `<button type="button" class="btn btn-primary" id="navNextLessonBtn">درس بعدی ←</button>`
        : `<button type="button" class="btn btn-primary" disabled>پایان فصل ۱ ✓</button>`;

  el.innerHTML = prevHtml + nextHtml;

  const prevBtn = document.getElementById("navPrevBtn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (idx > 0) {
        state.activeTab = order[idx - 1];
      } else if (lIdx > 0) {
        stopAllAudio();
        state.activeLesson = lessonOrder[lIdx - 1];
        state.activeTab = "read";
      }
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  const nextBtn = document.getElementById("navNextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      state.activeTab = order[idx + 1];
      saveState();
      renderSegTabs();
      renderMain();
      renderBottomNav();
      window.scrollTo({ top: 180, behavior: "smooth" });
    });
  }
  const nlBtn = document.getElementById("navNextLessonBtn");
  if (nlBtn) {
    nlBtn.addEventListener("click", () => {
      stopAllAudio();
      state.activeLesson = lessonOrder[lIdx + 1];
      state.activeTab =
        state.activeLesson === "bonus" ? "pronouns" : "read";
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
