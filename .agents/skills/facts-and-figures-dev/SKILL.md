---
name: facts-and-figures-dev
description: >-
  Architecture guide, data schemas, conventions, and workflows for developing
  the Facts & Figures Study Studio static web app. Use this skill whenever
  adding units or lessons, modifying study tabs (reading, vocabulary,
  comprehension, questions, bonus/crossword/antonyms), updating audio playback,
  changing localStorage state or progress tracking, adjusting RTL/LTR editorial
  styling, or debugging this repository.
---

# Facts & Figures Study Studio — Developer Skill

## 1. Project Overview & Stack

- **Purpose**: Bilingual (Persian UI chrome / English study content) interactive study and listening studio for *Facts & Figures*. Multi-unit architecture (`window.UNITS`) wires **all 7 units (`unit-1.js` … `unit-7.js`, 35 lessons + Bonus studios)** paired with 35 MP3 files in `assets/audio/`. Units 3 and 5 contain original/paraphrased study content aligned with the same topics and audio paths.
- **Architecture**: **Zero-build static site** — plain HTML, CSS, and global-scope ES6 JavaScript. No `package.json`, no bundler, no ES modules (`import`/`export`), no framework.
- **Deployment**: Static hosting (Cloudflare; `.wrangler/` cache exists locally, no `wrangler.toml` or build config committed).
- **Document direction**: `<html lang="fa" dir="rtl">` in [index.html](../../../index.html). English study widgets explicitly set `direction: ltr` in [assets/styles.css](../../../assets/styles.css).
- **Typography**: Loaded via Google Fonts — `Vazirmatn` (Persian UI), `Plus Jakarta Sans` (English UI), `Newsreader` (English reading passage serif).

## 2. File Map & Strict Script Load Order

All JS files share the **global scope**. Never reorder `<script>` tags in `index.html` without checking cross-file dependencies:

| Order | File | Responsibility & Key Globals |
| ---: | :--- | :--- |
| 1 | `assets/js/unit-*.js` | Unit data modules registering `window.UNITS.u1` … `window.UNITS.u7` (`unit-1.js` also exports legacy `LESSONS` / `BONUS_DATA`) |
| 2 | `assets/js/state.js` | Multi-unit registry helpers (`getUnitList`, `getCurrentUnit`, `getUnitState`, `getAnswers`), persistence (`STORAGE_KEY = "ff_multi_editorial_v1"` with legacy `ff_u1_editorial_v2` migration), progress (`getLessonProgress`, `updateProgressUI`) |
| 3 | `assets/js/utils.js` | `showToast`, `applyTheme`, `speakText` (Web Speech API), `formatTime`, `escapeHtml`, `highlightPassage` |
| 4 | `assets/js/navigation.js` | `renderLessonRail`, `renderHeroBanner`, `renderSegTabs`, `renderBottomNav` |
| 5 | `assets/js/audio.js` | Single shared `audioEl`, `stopAllAudio`, `setupLessonAudio`, `renderAudioBar` (MP3 + TTS fallback) |
| 6 | `assets/js/reading.js` | `renderReadTab` (Before You Read, audio bar, passage reader + toolbar, flip flashcards) |
| 7 | `assets/js/vocabulary.js` | `renderClickToFillCard` (reused by Bonus pronouns!), `renderVocabTab` (Part A, Part B, optional Part C review) |
| 8 | `assets/js/comprehension.js` | `renderCompTab` (`tf` / `tfni` / `mc` + Main Idea card) |
| 9 | `assets/js/questions.js` | `renderQuestionsTab` (free-text notes + suggested answers toggle) |
| 10 | `assets/js/bonus.js` | `renderBonus`, `renderCrossword`, `renderAntonyms` (uses `renderClickToFillCard` from `vocabulary.js`) |
| 11 | `assets/js/app.js` | `renderMain` router, floating word popover, theme/reset modal listeners, `renderAll()` bootstrap |

Other assets:
- `assets/styles.css` — "Bookish Modern" design system tokens (`:root` + `[data-theme="dark"]`), all component styles, responsive breakpoints (`780px`, `520px`).
- `assets/audio/unit<U>-l<L>.mp3` — 35 lesson audio files for **Units 1–7** (`unit1-l1.mp3` … `unit7-l5.mp3`, 5 lessons per unit, ~2.4–4.9 MB each). Only Unit 1 is currently wired in JS/HTML; Units 2–7 audio files are ready for future unit data files.

## 3. Data Schemas

Read [references/data-schemas.md](./references/data-schemas.md) before creating or editing lesson data, `vocabReview`, `comp`, or `BONUS_DATA`.

Quick summary of supported exercise types:
- **`comp.type`**: `"tf"` (True/False), `"tfni"` (True/False/No Info), `"mc"` (Multiple Choice).
- **`vocabReview.type`** (optional Part C in `vocabulary.js`): `"ck"` (hardcoded `C` / `K`), `"body"` (hardcoded `Animal` / `Person` / `Both`), `"mc"` (Multiple Choice).
- **Bonus tabs**: `pronouns` (reuses `renderClickToFillCard`), `grammar` (present tense reveal + comparison text inputs), `crossword`, `antonyms`.

## 4. State, Persistence & Progress

- **Key**: `STORAGE_KEY = "ff_u1_editorial_v2"` in `assets/js/state.js` (`localStorage`, wrapped in `try/catch`).
- **Structure**: `state = { theme, activeLesson, activeTab, fontSize, serif, speed, answers: { byr, vocabA, vocabB, vocabRev, comp, mainIdea, qaNotes, qaShown, pronouns, comparisons, crossword, antonyms } }`.
- **Progress formula** (`getLessonProgress`):
  - Regular lesson: `(compDone + miDone + vaDone + vbDone + qaDone) / (comp.items.length + 1 + 2 + questions.length)`. Note `vaDone` and `vbDone` are each `1` as soon as at least 1 slot is filled.
  - Bonus: average of `pronouns` (`>= 10` keys → `1`), `comparisons` (`>= 10` keys → `1`), and `antonyms` (`matched / total`). **Crossword is currently excluded.**
- **Reset behavior**: Keeps `state.theme`, resets everything else to `defaultState()`, stops audio, re-renders.

## 5. Styling & Bilingual Conventions

- **Use CSS custom properties** from `:root` in `assets/styles.css` (`--bg`, `--surface`, `--surface-soft`, `--text`, `--text-muted`, `--border`, `--accent`, `--accent-soft`, `--terracotta`, `--success`, `--danger`, etc.) so dark mode (`[data-theme="dark"]`) continues working automatically.
- **RTL/LTR discipline**:
  - Keep Persian UI text, buttons, instructions, toasts, and modals in RTL.
  - Add `direction: ltr; text-align: left;` (or the `.ltr` utility class) and `--font-en-ui` / `--font-en-serif` for any new English interactive block.
- **XSS safety**: Always pass dynamic/user-entered strings through `escapeHtml()` before interpolating into `innerHTML` (especially passage text, bank words, input values).
- **Audio fallback**: Keep `audioEl.onerror` and `.play().catch()` falling back to `speechSynthesis` (`audioMode = "tts"`). Call `stopAllAudio()` when switching lessons or resetting.

## 6. Known Couplings & Gotchas (Check Before Changing!)

1. **Unit 1 is hardcoded across multiple files** — adding Unit 2+ requires updating all of these:
   - `index.html`: `#unitSelect` only has `<option value="u1">` and has **no `change` listener**.
   - `assets/js/unit-1.js`: declares global `const LESSONS` and `const BONUS_DATA` directly. Refactor to a `UNITS` registry (`UNITS[unitId] = { title, lessons, bonus, ... }`) if supporting multiple units.
   - `assets/js/state.js`: `STORAGE_KEY` is Unit 1–specific (`ff_u1_editorial_v2`); namespace `answers` per unit (or use per-unit keys) without losing existing user data.
   - `assets/js/navigation.js`: hardcodes `"Lesson ${l.num} of 5"`, `"unit1-l${l.num}.mp3"`, `"Unit 1 Review"`, and `"پایان فصل ۱ ✓"`.
   - `assets/js/audio.js`: TTS fallback message hardcodes `unit1-l${lesson.num}.mp3`.
   - `assets/styles.css`: `.lesson-rail` hardcodes `grid-template-columns: repeat(6, minmax(136px, 1fr))` (5 lessons + 1 bonus).
2. **Antonyms right column is hardcoded**: `renderAntonyms()` in `assets/js/bonus.js` uses a literal `rightOrder` array instead of reading from `BONUS_DATA.antonyms`. Update both whenever changing pairs (or derive/shuffle it deterministically).
3. **Crossword grid dimensions are hardcoded in CSS**: `.cw-grid` in `assets/styles.css` hardcodes `repeat(9, 38px)` / `repeat(8, 38px)` (and `repeat(9, 1fr)` / `repeat(8, 36px)` under `@media (max-width: 780px)`). Changing `BONUS_DATA.crossword.rows`/`cols` requires updating CSS or setting CSS vars dynamically. Also `state.js` defaults `activeCwWordId = "a1"`.
4. **Word bank string collision**: `renderClickToFillCard()` tracks used/selected chips by word string (`new Set(Object.values(storeObj))` and `${storeKeyPrefix}::${word}`), so avoid duplicate words within one bank or avoid `::` inside a word/prefix.
5. **Comprehension `mc` feedback**: In `comprehension.js`, `tf`/`tfni` show `it.exp` in feedback notes, whereas `mc` ignores `it.exp` and shows static text.
6. **Prev button behavior**: In `navigation.js`, clicking "بخش قبلی" from the first tab of a lesson navigates to the previous lesson's `"read"` tab rather than its last tab (`"questions"`).
7. **In-place card swap**: `questions.js` (`#showAllQaBtn`) re-renders by calling `renderQuestionsTab(main, lesson)` and `main.firstChild.replaceWith(main.lastChild)`. Avoid appending extra sibling cards before the main card without refactoring that handler.
8. **Word highlighting**: `highlightPassage()` in `utils.js` uses `\b(word)\b` case-insensitive regex sorted longest-first. Multi-word or inflected keywords (e.g., `smell` vs `smells`) only highlight exact word-boundary matches.
9. **Crossword progress**: Checking/revealing crossword in `bonus.js` does not call `updateProgressUI()` and is not counted in `getLessonProgress("bonus")`.

## 7. Common Workflows

### Add a new lesson to Unit 1
1. Place `assets/audio/unit1-l<N>.mp3` (if missing, app falls back to browser TTS automatically).
2. Append the lesson object matching [references/data-schemas.md](./references/data-schemas.md) to `LESSONS` in `assets/js/unit-1.js`.
3. Update `"Lesson ${l.num} of 5"` in `assets/js/navigation.js` to use `LESSONS.length`.
4. Update `.lesson-rail` column count in `assets/styles.css` (e.g., `repeat(7, minmax(136px, 1fr))` or dynamic CSS variable).

### Add a new exercise type to Vocabulary Review (`Part C`)
1. Add a new branch for `rev.type` inside `renderVocabTab()` in `assets/js/vocabulary.js`.
2. Persist answers under `state.answers.vocabRev[lesson.id][itemIndex]`.
3. Use existing `.classify-grid`, `.chip-group`, `.choice-btn`, or `.mc-opt` classes so theme/dark mode work cleanly.

### Prepare for Multi-Unit (Units 2–7 already have audio!)
Audio files `assets/audio/unit2-l1.mp3` … `unit7-l5.mp3` (5 lessons per unit) are already present. To wire up Units 2–7:
1. Wrap `unit-1.js` data (and new `unit-2.js` … `unit-7.js`) in a shared registry (e.g., `window.UNITS = window.UNITS || {}`). Reference audio with `./assets/audio/unit<U>-l<L>.mp3`.
2. Add `<option>` entries to `#unitSelect` in `index.html` and bind a `change` listener in `app.js` that stops audio, switches active unit, resets transient selection globals, and calls `renderAll()`.
3. Scope `state` / `localStorage` per unit (preserving existing `ff_u1_editorial_v2` data for Unit 1 migration).
4. Replace hardcoded Unit 1 strings in `navigation.js` and `audio.js` with unit metadata (including dynamic `unit${unitNum}-l${l.num}.mp3` in hero badges and TTS fallback hints).
5. Note on `index.html`: keep the brand title and `<title>` synced with the active unit (or generalize them).

## 8. Validation Checklist

Because there is no build step or test suite, verify every change with:

1. **JS syntax check** (if Node.js is available):
   `node --check assets/js/<changed-file>.js` for each edited JS file.
2. **Serve locally** over HTTP (avoid `file://` if testing audio/relative paths cleanly) and open in a browser:
   `python -m http.server 8000` (or equivalent static server).
3. **Manual smoke checks**:
   - No console errors on load, lesson switch, tab switch, or bonus tabs.
   - Both **light** and **dark** themes render cleanly with readable contrast.
   - RTL Persian UI chrome and LTR English study blocks align properly on desktop and mobile widths (`<= 780px` and `<= 520px`).
   - Progress persists across page refresh (`localStorage`) and resets cleanly via the reset modal (preserving theme).
   - Audio player plays MP3 (check seek, speed `0.75x–1.5x`, stopping on lesson change) and falls back cleanly to TTS if file is missing.
   - Every word in `vocabA.items[].answers` / `vocabB.items[].answers` / `pronouns.items[].answers` appears in its matching `bank` array.
