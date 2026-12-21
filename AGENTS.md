# AGENTS.md — Facts & Figures Study Studio

Project rules for AI coding agents working in this repository. For full architecture details, data schemas, known couplings, and step-by-step workflows, read and follow the workspace skill at `.agents/skills/facts-and-figures-dev/SKILL.md`.

## Stack & Structure

- **Zero-build static web app**: plain HTML, CSS, and global-scope ES6 JavaScript. Do **not** introduce npm packages, bundlers, frameworks, or ES module `import`/`export` syntax unless explicitly requested.
- **Strict `<script>` load order** in `index.html`:
  `unit-1.js` … `unit-7.js` → `state.js` → `utils.js` → `navigation.js` → `audio.js` → `reading.js` → `vocabulary.js` → `comprehension.js` → `questions.js` → `bonus.js` → `app.js`.
  Keep all cross-file dependencies consistent with this order.
- **Audio assets**: `assets/audio/unit<U>-l<L>.mp3` for **Units 1–7** (`unit1-l1.mp3` … `unit7-l5.mp3`, 5 lessons per unit, 35 MP3 files total). All 7 units are wired in JS/HTML via `window.UNITS`. Note: Units 3 and 5 use original/paraphrased study content aligned with the same lesson topics and audio paths.

## UI, Language & Layout Conventions

- **Bilingual RTL/LTR**: Document root is `<html lang="fa" dir="rtl">`. Keep UI labels, instructions, badges, modals, and toasts in Persian (`Vazirmatn`). Apply `direction: ltr` (or `.ltr`) and `--font-en-ui` / `--font-en-serif` to English study content.
- **Theming**: Always use CSS custom properties from `:root` in `assets/styles.css` so light mode and `[data-theme="dark"]` both stay legible. Respect responsive breakpoints at `780px` and `520px`.
- **Read tab card order** (`assets/js/reading.js`): Keep cards in order: **Before You Read** → **Audio Player** (`.audio-card`) → **Main Reading Passage** → **Flip Flashcards**.

## Safety, State & Audio Rules

- **HTML escaping**: Pass dynamic or user-provided strings through `escapeHtml()` before interpolating into `innerHTML`.
- **State persistence**: All client state lives in `localStorage` under `STORAGE_KEY` (`ff_multi_editorial_v1` in `assets/js/state.js`), with automatic one-time migration from legacy `ff_u1_editorial_v2` into `state.units.u1`. Preserve existing saved user data when changing state schemas.
- **Audio playback**: Reuse the shared `audioEl` in `assets/js/audio.js` (keyed by `${state.activeUnit}:${lesson.id}`), call `stopAllAudio()` on unit/lesson switches and resets, and preserve the graceful Web Speech API (`speechSynthesis`) fallback when an MP3 fails to load or play.

## Hardcoded / Sensitive Areas to Check Before Editing

- Unit 1 uses legacy `BONUS_DATA` shape (`pronouns`, `grammar`, `crossword`, `antonyms`), while Units 2+ use generic `bonus.tabs[].sections[]` (`fillBank`, `revealList`, `fillInput`, `mc`, `classify`, `tf`, `match`, `crossword`).
- Word banks in `renderClickToFillCard()` match by string value (`::` delimiter); never duplicate words in a single bank or include `::`.
- `.cw-grid` in `assets/styles.css` uses CSS vars `--cw-cols`/`--cw-rows` set dynamically by `renderCrossword()`.

## Verification

- Run `node --check assets/js/<file>.js` on every modified JS file.
- Verify no new console errors, both light/dark themes, RTL/LTR alignment, MP3/TTS fallback, and `localStorage` persistence when testing in a browser via a local HTTP server (avoid relying on `file://`).
- Keep changes minimal and consistent with existing vanilla patterns; do not commit/push or modify unrelated audio files unless asked.
