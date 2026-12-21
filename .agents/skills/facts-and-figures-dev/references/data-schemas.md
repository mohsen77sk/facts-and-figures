# Data Schemas Reference (`assets/js/unit-1.js`)

This file documents the exact structures expected by the rendering code for `LESSONS` and `BONUS_DATA`.

## `LESSONS` Entry Schema

```js
{
  id: "l1",                         // Unique string ID (used as key in state.answers.*)
  num: 1,                           // 1-based lesson number (used in labels & default audio hint)
  emoji: "🥝",                       // Displayed in rail card and hero banner
  title: "The Kiwi",                // English lesson title
  faSubtitle: "کیوی — ...",          // Persian subtitle in hero banner
  tag: "New Zealand · Bird",        // Short badge/tag in lesson rail
  readTime: "3 دقیقه",               // Shown in hero meta row
  audioFile: "./assets/audio/unit1-l1.mp3",

  // 3 pre-reading T/F/D guess prompts (persisted in state.answers.byr[id][idx])
  beforeYouRead: [
    { q: "1. The kiwi is a kind of bird.", ans: "T" } // ans: "T" | "F" | "D"
  ],

  // Array of English paragraph strings (keywords are auto-highlighted by utils.js)
  passage: [
    "First paragraph...",
    "Second paragraph..."
  ],

  // Used for inline passage popover AND flip flashcards
  keyWords: [
    { en: "strange", fa: "عجیب / غیرعادی", hint: "unusual; different from others" }
  ],

  // Click-to-fill word bank exercises (Part A & Part B)
  // parts.length MUST equal answers.length + 1
  // Every string in answers MUST exist in bank (exact case match for used-chip state)
  vocabA: {
    bank: ["during", "hurts"],
    items: [
      { parts: ["1. It sleeps ", " the day because it ", " its eyes."], answers: ["during", "hurts"] }
    ]
  },
  vocabB: {
    bank: ["kill"],
    items: [
      { parts: ["1. Cats ", " birds."], answers: ["kill"] }
    ]
  },

  // OPTIONAL Part C Review (currently present on l3, l4, l5)
  // Variant 1: type "ck" (options hardcoded to ["C", "K"])
  // Variant 2: type "body" (options hardcoded to ["Animal", "Person", "Both"])
  vocabReview: {
    type: "ck", // or "body"
    title: "Part C: Vocabulary Review — Camel (C) or Kiwi (K)?",
    items: [
      { text: "hump", ans: "C" }
    ]
  },
  // Variant 3: type "mc"
  // vocabReview: {
  //   type: "mc",
  //   title: "Part C: Vocabulary Review (Multiple Choice)",
  //   items: [
  //     { q: "1. Can you ___ a polar bear?", options: ["a. north", "b. describe"], ans: 1 } // 0-based index
  //   ]
  // },

  // Comprehension section (required)
  // type: "tf" (T/F) | "tfni" (T/F/NI) | "mc" (0-based option index)
  comp: {
    type: "tf",
    title: "Comprehension: True / False",
    items: [
      // For "tf" / "tfni":
      { q: "1. Statement.", ans: "F", exp: "Explanation.", inf: true } // inf is optional (shows ★ استنباطی)
      // For "mc":
      // { q: "1. Prompt ___.", options: ["a. ...", "b. ...", "c. ...", "d. ..."], ans: 2, inf: false }
    ]
  },

  // Main idea multiple choice (required)
  mainIdea: {
    options: ["1. Option A.", "2. Option B.", "3. Option C."],
    ans: 0 // 0-based index
  },

  // Open-ended comprehension questions (required)
  questions: [
    { q: "1. Where does the kiwi live?", a: "It lives only in New Zealand.", inf: true } // inf is optional
  ]
}
```

### Current Unit 1 Lesson Matrix

| `id` | `num` | Title | `vocabReview.type` | `comp.type` | Audio File |
| :--- | ---: | :--- | :--- | :--- | :--- |
| `l1` | 1 | The Kiwi | *(none)* | `tf` | `./assets/audio/unit1-l1.mp3` |
| `l2` | 2 | The Camel | *(none)* | `mc` | `./assets/audio/unit1-l2.mp3` |
| `l3` | 3 | The Polar Bear | `ck` | `mc` | `./assets/audio/unit1-l3.mp3` |
| `l4` | 4 | The Hippopotamus | `mc` | `tfni` | `./assets/audio/unit1-l4.mp3` |
| `l5` | 5 | The Dolphin | `body` | `mc` | `./assets/audio/unit1-l5.mp3` |

## `BONUS_DATA` Schema

```js
const BONUS_DATA = {
  // Reuses renderClickToFillCard from vocabulary.js
  pronouns: {
    bank: ["my", "your", "her", "his", "its", "our", "their"],
    items: [
      { parts: ["1. The camel stores food in ", " hump."], answers: ["its"] }
    ]
  },

  // Transformation reveal cards
  presentTense: [
    { q: "1. We catch fish. → (a polar bear)", a: "A polar bear catches fish." }
  ],

  // Free-text input; checked via trim().toLowerCase().replace(/\s+/g, " ")
  comparisons: [
    { parts: ["1. A kiwi is ", " a bluebird. (strange)"], ans: "stranger than" }
  ],

  // Crossword grid (must match .cw-grid CSS dimensions: currently 9 cols × 8 rows)
  // word should be UPPERCASE; intersecting letters must match!
  crossword: {
    rows: 8,
    cols: 9,
    words: [
      {
        id: "a1",        // state.js defaults activeCwWordId to "a1"
        dir: "across",   // "across" | "down"
        num: 1,          // Cell number label
        r: 0,            // 0-based start row
        c: 0,            // 0-based start col
        word: "MAMMALS",
        clue: "1. Camels, humans, and dolphins are all ___."
      }
    ]
  },

  // Matching pairs — IMPORTANT: renderAntonyms() in bonus.js also has a hardcoded `rightOrder` array!
  antonyms: [
    { a: "high", b: "low" }
  ]
};
```
