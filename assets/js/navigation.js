/* =====================================================================
 5. RENDER: RAIL, HERO, TABS, BOTTOM NAV
 ===================================================================== */
function getBonusTabsMeta(bonus) {
  if (bonus && Array.isArray(bonus.tabs) && bonus.tabs.length > 0) {
    return bonus.tabs.map((t) => ({ id: t.id, label: t.label }));
  }
  return [
    { id: "pronouns", label: "ضمایر ملکی" },
    { id: "grammar", label: "حال ساده و مقایسه" },
    { id: "crossword", label: "جدول متقاطع" },
    { id: "antonyms", label: "متضادها" },
  ];
}

function renderLessonRail() {
  const rail = document.getElementById("lessonRail");
  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);
  const items = unit.lessons.map((l) => ({
    id: l.id,
    num: `Lesson ${l.num}`,
    emoji: l.emoji,
    title: l.title,
    tag: l.tag,
  }));
  if (unit.bonus) {
    items.push({
      id: "bonus",
      num: "Bonus",
      emoji: "🧩",
      title: unit.bonus.railTitle || "Word Study",
      tag: unit.bonus.railTag || "Grammar · Review",
    });
  }
  rail.style.gridTemplateColumns = `repeat(${items.length}, minmax(136px, 1fr))`;

  rail.innerHTML = items
    .map((it) => {
      const pct = getLessonProgress(it.id, unit.id);
      const active = us.activeLesson === it.id ? "active" : "";
      return `
          <button type="button" class="lesson-card ${active}" data-lid="${it.id}">
            <div class="lc-top">
              <span class="lc-emoji">${it.emoji}</span>
              ${pct >= 100 ? `<span class="lc-check" title="تکمیل شد">✓</span>` : `<span class="lc-num">${it.num}</span>`}
            </div>
            <div class="lc-title">${escapeHtml(it.title)}</div>
            <div class="lc-tag">${escapeHtml(it.tag)}</div>
            <div class="lc-bar"><div class="lc-bar-fill" style="width:${pct}%"></div></div>
          </button>
        `;
    })
    .join("");

  rail.querySelectorAll(".lesson-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAllAudio();
      us.activeLesson = btn.dataset.lid;
      us.activeTab =
        us.activeLesson === "bonus" ? getDefaultBonusTab(unit.bonus) : "read";
      selectedBankWord = null;
      activeBlankSlot = null;
      saveState();
      renderAll();
    });
  });
}

function renderHeroBanner() {
  const el = document.getElementById("heroBanner");
  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);

  if (us.activeLesson === "bonus") {
    const pct = getLessonProgress("bonus", unit.id);
    const title =
      (unit.bonus && unit.bonus.heroTitle) ||
      "Word Study, Crossword & Antonyms";
    const sub =
      (unit.bonus && unit.bonus.heroSubtitle) ||
      "ضمایر ملکی، زمان حال ساده، صفت تفضیلی، جدول متقاطع و بازی متضادها";
    el.innerHTML = `
          <div>
            <div class="hero-meta-row">
              <span class="badge badge-accent">Bonus Studio</span>
              <span class="badge badge-soft">Unit ${unit.num} Review</span>
              ${pct >= 100 ? `<span class="badge badge-success">✓ تکمیل شد</span>` : `<span class="badge badge-terra">${pct}% انجام شده</span>`}
            </div>
            <h1 class="hero-title">${escapeHtml(title)}</h1>
            <p class="hero-subtitle">${escapeHtml(sub)}</p>
          </div>
          <div class="hero-emoji">🧩</div>
        `;
    return;
  }

  const l = unit.lessons.find((x) => x.id === us.activeLesson);
  if (!l) return;
  const pct = getLessonProgress(l.id, unit.id);
  const audioName = l.audioFile
    ? l.audioFile.split("/").pop()
    : `unit${unit.num}-l${l.num}.mp3`;
  el.innerHTML = `
        <div>
          <div class="hero-meta-row">
            <span class="badge badge-accent">Lesson ${l.num} of ${unit.lessons.length}</span>
            <span class="badge badge-soft">⏱ ${escapeHtml(l.readTime || "3 دقیقه")}</span>
            <span class="badge badge-soft">🎧 ${escapeHtml(audioName)}</span>
            ${pct >= 100 ? `<span class="badge badge-success">✓ تکمیل شد</span>` : `<span class="badge badge-terra">${pct}% پیشرفت</span>`}
          </div>
          <h1 class="hero-title">${escapeHtml(l.title)}</h1>
          <p class="hero-subtitle">${escapeHtml(l.faSubtitle)}</p>
        </div>
        <div class="hero-emoji">${l.emoji}</div>
      `;
}

function renderSegTabs() {
  const el = document.getElementById("segTabs");
  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);
  const tabs =
    us.activeLesson === "bonus"
      ? getBonusTabsMeta(unit.bonus)
      : [
          { id: "read", label: "متن و شنیدار" },
          { id: "vocab", label: "واژگان" },
          { id: "comp", label: "درک مطلب" },
          { id: "questions", label: "پرسش و پاسخ" },
        ];
  el.innerHTML = tabs
    .map(
      (t) =>
        `<button type="button" class="seg-tab ${us.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`,
    )
    .join("");
  el.querySelectorAll(".seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      us.activeTab = btn.dataset.tab;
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
  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);
  const order =
    us.activeLesson === "bonus"
      ? getBonusTabsMeta(unit.bonus).map((t) => t.id)
      : ["read", "vocab", "comp", "questions"];
  const idx = order.indexOf(us.activeTab);
  const lessonOrder = unit.lessons.map((l) => l.id);
  if (unit.bonus) lessonOrder.push("bonus");
  const lIdx = lessonOrder.indexOf(us.activeLesson);

  const unitList = getUnitList();
  const uIdx = unitList.findIndex((u) => u.id === unit.id);

  let prevHtml = `<button type="button" class="btn btn-soft" id="navPrevBtn" ${idx <= 0 && lIdx <= 0 ? "disabled" : ""}>→ بخش قبلی</button>`;
  let nextHtml =
    idx < order.length - 1
      ? `<button type="button" class="btn btn-primary" id="navNextBtn">بخش بعدی ←</button>`
      : lIdx < lessonOrder.length - 1
        ? `<button type="button" class="btn btn-primary" id="navNextLessonBtn">درس بعدی ←</button>`
        : uIdx < unitList.length - 1
          ? `<button type="button" class="btn btn-primary" id="navNextUnitBtn">فصل بعدی (Unit ${unitList[uIdx + 1].num}) ←</button>`
          : `<button type="button" class="btn btn-primary" disabled>پایان فصل ${unit.num} ✓</button>`;

  el.innerHTML = prevHtml + nextHtml;

  const prevBtn = document.getElementById("navPrevBtn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (idx > 0) {
        us.activeTab = order[idx - 1];
      } else if (lIdx > 0) {
        stopAllAudio();
        us.activeLesson = lessonOrder[lIdx - 1];
        us.activeTab = "read";
      }
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  const nextBtn = document.getElementById("navNextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      us.activeTab = order[idx + 1];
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
      us.activeLesson = lessonOrder[lIdx + 1];
      us.activeTab =
        us.activeLesson === "bonus" ? getDefaultBonusTab(unit.bonus) : "read";
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  const nuBtn = document.getElementById("navNextUnitBtn");
  if (nuBtn && uIdx < unitList.length - 1) {
    nuBtn.addEventListener("click", () => {
      switchUnit(unitList[uIdx + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
