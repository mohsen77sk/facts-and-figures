/* =====================================================================
 2. STATE MANAGEMENT & PERSISTENCE (localStorage safely wrapped)
 ===================================================================== */
const STORAGE_KEY = "ff_u1_editorial_v2";
const defaultState = () => ({
  theme: "light",
  activeLesson: "l1",
  activeTab: "read",
  fontSize: 1.15,
  serif: true,
  speed: 1,
  answers: {
    byr: {}, // lessonId: { idx: "T"|"F"|"D" }
    vocabA: {}, // lessonId: { slotKey: word }
    vocabB: {}, // lessonId: { slotKey: word }
    vocabRev: {}, // lessonId: { idx: value }
    comp: {}, // lessonId: { idx: value }
    mainIdea: {}, // lessonId: idx
    qaNotes: {}, // lessonId: { idx: string }
    qaShown: {}, // lessonId: [idx]
    pronouns: {}, // slotKey: word
    comparisons: {}, // idx: string
    crossword: {}, // "r,c": char
    antonyms: [], // [wordA]
  },
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const p = JSON.parse(raw);
    return {
      ...defaultState(),
      ...p,
      answers: { ...defaultState().answers, ...(p.answers || {}) },
    };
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
let activeCwWordId = "a1";

/* =====================================================================
 3. PROGRESS CALCULATION
 ===================================================================== */
function getLessonProgress(lessonId) {
  if (lessonId === "bonus") {
    const proDone =
      Object.keys(state.answers.pronouns).length >= 10 ? 1 : 0;
    const cmpDone =
      Object.keys(state.answers.comparisons).length >= 10 ? 1 : 0;
    const antDone =
      state.answers.antonyms.length / BONUS_DATA.antonyms.length;
    return Math.round(((proDone + cmpDone + antDone) / 3) * 100);
  }
  const l = LESSONS.find((x) => x.id === lessonId);
  const compDone = Object.keys(state.answers.comp[lessonId] || {}).length;
  const miDone = state.answers.mainIdea[lessonId] !== undefined ? 1 : 0;
  const vaDone =
    Object.keys(state.answers.vocabA[lessonId] || {}).length > 0 ? 1 : 0;
  const vbDone =
    Object.keys(state.answers.vocabB[lessonId] || {}).length > 0 ? 1 : 0;
  const qaDone = (state.answers.qaShown[lessonId] || []).length;
  const total = l.comp.items.length + 1 + 2 + l.questions.length;
  return Math.min(
    100,
    Math.round(
      ((compDone + miDone + vaDone + vbDone + qaDone) / total) * 100,
    ),
  );
}

function updateProgressUI() {
  const ids = [...LESSONS.map((l) => l.id), "bonus"];
  const sum = ids.reduce((acc, id) => acc + getLessonProgress(id), 0);
  const overall = Math.round(sum / ids.length);
  document.getElementById("overallPctText").textContent = overall + "%";
  document.getElementById("overallPctFill").style.width = overall + "%";
  renderLessonRail();
}
