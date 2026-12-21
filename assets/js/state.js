/* =====================================================================
 2. MULTI-UNIT REGISTRY, STATE MANAGEMENT & PERSISTENCE
 ===================================================================== */
const STORAGE_KEY = "ff_multi_editorial_v1";
const LEGACY_U1_KEY = "ff_u1_editorial_v2";

function getUnitList() {
  return Object.values(window.UNITS || {}).sort((a, b) => a.num - b.num);
}

function getCurrentUnit() {
  const units = window.UNITS || {};
  if (units[state.activeUnit]) return units[state.activeUnit];
  const first = getUnitList()[0];
  if (first) {
    state.activeUnit = first.id;
    return first;
  }
  return null;
}

function getCurrentLessons() {
  const u = getCurrentUnit();
  return u ? u.lessons : [];
}

function getCurrentBonus() {
  const u = getCurrentUnit();
  return u ? u.bonus : null;
}

function getDefaultBonusTab(bonus) {
  if (!bonus) return "pronouns";
  if (Array.isArray(bonus.tabs) && bonus.tabs.length > 0) {
    return bonus.tabs[0].id;
  }
  return "pronouns";
}

function emptyAnswers() {
  return {
    byr: {}, // lessonId: { idx: "T"|"F"|"D" }
    vocabA: {}, // lessonId: { slotKey: word }
    vocabB: {}, // lessonId: { slotKey: word }
    vocabRev: {}, // lessonId: { idx: value }
    comp: {}, // lessonId: { idx: value }
    mainIdea: {}, // lessonId: idx
    qaNotes: {}, // lessonId: { idx: string }
    qaShown: {}, // lessonId: [idx]
    pronouns: {}, // legacy U1 slotKey: word
    comparisons: {}, // legacy U1 idx: string
    crossword: {}, // "r,c": char
    antonyms: [], // legacy U1 [wordA]
    bonus: {}, // generic sectionKey: object|array
  };
}

function defaultUnitState() {
  return {
    activeLesson: "l1",
    activeTab: "read",
    answers: emptyAnswers(),
  };
}

function defaultState() {
  const firstUnit = getUnitList()[0];
  const uid = firstUnit ? firstUnit.id : "u1";
  return {
    theme: "light",
    activeUnit: uid,
    fontSize: 1.15,
    serif: true,
    speed: 1,
    units: {
      [uid]: defaultUnitState(),
    },
  };
}

function getUnitState(unitId) {
  const uid = unitId || state.activeUnit;
  if (!state.units[uid]) {
    state.units[uid] = defaultUnitState();
  }
  const us = state.units[uid];
  if (!us.answers) us.answers = emptyAnswers();
  else us.answers = { ...emptyAnswers(), ...us.answers };
  if (!us.answers.bonus) us.answers.bonus = {};
  return us;
}

function getActiveLessonId() {
  return getUnitState().activeLesson;
}

function getActiveTabId() {
  return getUnitState().activeTab;
}

function getAnswers() {
  return getUnitState().answers;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const base = defaultState();
      const merged = {
        ...base,
        ...p,
        units: { ...(p.units || {}) },
      };
      // Normalize each unit entry
      Object.keys(merged.units).forEach((uid) => {
        const u = merged.units[uid] || {};
        merged.units[uid] = {
          ...defaultUnitState(),
          ...u,
          answers: { ...emptyAnswers(), ...(u.answers || {}) },
        };
        if (!merged.units[uid].answers.bonus) {
          merged.units[uid].answers.bonus = {};
        }
      });
      return merged;
    }

    // Migrate legacy Unit 1 state cleanly if present
    const legacyRaw = localStorage.getItem(LEGACY_U1_KEY);
    if (legacyRaw) {
      const leg = JSON.parse(legacyRaw);
      const migrated = {
        theme: leg.theme || "light",
        activeUnit: "u1",
        fontSize: typeof leg.fontSize === "number" ? leg.fontSize : 1.15,
        serif: typeof leg.serif === "boolean" ? leg.serif : true,
        speed: typeof leg.speed === "number" ? leg.speed : 1,
        units: {
          u1: {
            activeLesson: leg.activeLesson || "l1",
            activeTab: leg.activeTab || "read",
            answers: { ...emptyAnswers(), ...(leg.answers || {}) },
          },
        },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      } catch (e) {}
      return migrated;
    }

    return defaultState();
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    /* Ignore storage quota errors */
  }
}

let state = loadState();
let selectedBankWord = null;
let activeBlankSlot = null;
let activeCwWordId = null;

function ensureValidUnitSelection() {
  const unit = getCurrentUnit();
  if (!unit) return;
  const us = getUnitState(unit.id);
  const validLesson =
    us.activeLesson === "bonus" ||
    unit.lessons.some((l) => l.id === us.activeLesson);
  if (!validLesson) {
    us.activeLesson = unit.lessons[0] ? unit.lessons[0].id : "bonus";
    us.activeTab =
      us.activeLesson === "bonus" ? getDefaultBonusTab(unit.bonus) : "read";
  }
  if (us.activeLesson === "bonus") {
    const bonusTabs =
      unit.bonus && Array.isArray(unit.bonus.tabs)
        ? unit.bonus.tabs.map((t) => t.id)
        : ["pronouns", "grammar", "crossword", "antonyms"];
    if (!bonusTabs.includes(us.activeTab)) {
      us.activeTab = bonusTabs[0];
    }
  } else {
    const lessonTabs = ["read", "vocab", "comp", "questions"];
    if (!lessonTabs.includes(us.activeTab)) {
      us.activeTab = "read";
    }
  }
}

/* =====================================================================
 3. PROGRESS CALCULATION
 ===================================================================== */
function getBonusSectionProgress(sec, answers) {
  if (!sec) return 0;
  if (sec.type === "fillBank") {
    const store = answers.bonus[sec.key] || {};
    const total = sec.items.reduce((a, it) => a + it.answers.length, 0);
    if (!total) return 0;
    return Math.min(1, Object.keys(store).length / total);
  }
  if (sec.type === "fillInput") {
    const store = answers.bonus[sec.key] || {};
    const total = sec.items.length;
    if (!total) return 0;
    const filled = Object.values(store).filter(
      (v) => String(v || "").trim().length > 0,
    ).length;
    return Math.min(1, filled / total);
  }
  if (sec.type === "mc" || sec.type === "classify" || sec.type === "tf") {
    const store = answers.bonus[sec.key] || {};
    if (!sec.items.length) return 0;
    return Math.min(1, Object.keys(store).length / sec.items.length);
  }
  if (sec.type === "match") {
    const store = answers.bonus[sec.key] || [];
    if (!sec.pairs.length) return 0;
    return Math.min(1, store.length / sec.pairs.length);
  }
  if (sec.type === "crossword") {
    const store = answers.crossword || {};
    const solCells = new Set();
    sec.words.forEach((w) => {
      for (let i = 0; i < w.word.length; i++) {
        const r = w.dir === "across" ? w.r : w.r + i;
        const c = w.dir === "across" ? w.c + i : w.c;
        solCells.add(`${r},${c}`);
      }
    });
    if (!solCells.size) return 0;
    const filled = [...solCells].filter((k) => Boolean(store[k])).length;
    return Math.min(1, filled / solCells.size);
  }
  return null; // revealList / notes don't count against completion
}

function getLessonProgress(lessonId, unitId) {
  const unit = unitId ? window.UNITS[unitId] : getCurrentUnit();
  if (!unit) return 0;
  const answers = getUnitState(unit.id).answers;

  if (lessonId === "bonus") {
    const bonus = unit.bonus;
    if (!bonus) return 0;

    // Generic multi-unit bonus tabs
    if (Array.isArray(bonus.tabs)) {
      const scores = [];
      bonus.tabs.forEach((tab) => {
        (tab.sections || []).forEach((sec) => {
          const p = getBonusSectionProgress(sec, answers);
          if (p !== null) scores.push(p);
        });
      });
      if (!scores.length) return 0;
      const sum = scores.reduce((a, b) => a + b, 0);
      return Math.round((sum / scores.length) * 100);
    }

    // Legacy Unit 1 BONUS_DATA shape
    const proDone =
      Object.keys(answers.pronouns || {}).length >=
      (bonus.pronouns ? bonus.pronouns.items.length : 10)
        ? 1
        : 0;
    const cmpDone =
      Object.keys(answers.comparisons || {}).length >=
      (bonus.comparisons ? bonus.comparisons.length : 10)
        ? 1
        : 0;
    const antTotal =
      bonus.antonyms && bonus.antonyms.length ? bonus.antonyms.length : 1;
    const antDone = (answers.antonyms || []).length / antTotal;
    return Math.round(((proDone + cmpDone + antDone) / 3) * 100);
  }

  const l = unit.lessons.find((x) => x.id === lessonId);
  if (!l) return 0;
  const compDone = Object.keys(answers.comp[lessonId] || {}).length;
  const miDone = answers.mainIdea[lessonId] !== undefined ? 1 : 0;
  const vaDone = Object.keys(answers.vocabA[lessonId] || {}).length > 0 ? 1 : 0;
  const vbDone = Object.keys(answers.vocabB[lessonId] || {}).length > 0 ? 1 : 0;
  const qaDone = (answers.qaShown[lessonId] || []).length;
  const total = l.comp.items.length + 1 + 2 + l.questions.length;
  if (!total) return 0;
  return Math.min(
    100,
    Math.round(((compDone + miDone + vaDone + vbDone + qaDone) / total) * 100),
  );
}

function updateProgressUI() {
  const unit = getCurrentUnit();
  if (!unit) return;
  const ids = unit.lessons.map((l) => l.id);
  if (unit.bonus) ids.push("bonus");
  const sum = ids.reduce((acc, id) => acc + getLessonProgress(id, unit.id), 0);
  const overall = ids.length ? Math.round(sum / ids.length) : 0;
  document.getElementById("overallPctText").textContent = overall + "%";
  document.getElementById("overallPctFill").style.width = overall + "%";
  renderLessonRail();
}
