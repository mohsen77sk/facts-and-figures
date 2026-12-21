/* ---------------- VOCABULARY TAB (Click-to-Fill) ---------------- */
function renderClickToFillCard(
  title,
  desc,
  bank,
  items,
  storeObj,
  onSave,
  storeKeyPrefix,
) {
  const card = document.createElement("div");
  card.className = "card";
  const usedWords = new Set(Object.values(storeObj));

  // Bank HTML
  const bankHtml = bank
    .map((w) => {
      const cls = ["wb-chip"];
      if (selectedBankWord === `${storeKeyPrefix}::${w}`)
        cls.push("selected");
      if (usedWords.has(w)) cls.push("used");
      return `<button type="button" class="${cls.join(" ")}" data-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`;
    })
    .join("");

  // Blank rows HTML
  let slotCounter = 0;
  const rowsHtml = items
    .map((item, rIdx) => {
      let line = "";
      item.parts.forEach((part, pIdx) => {
        line += escapeHtml(part);
        if (pIdx < item.answers.length) {
          const key = `${rIdx}-${pIdx}`;
          const val = storeObj[key] || "";
          const isSel = activeBlankSlot === `${storeKeyPrefix}::${key}`;
          const cls = ["blank-slot"];
          if (val) cls.push("filled");
          if (isSel) cls.push("active-slot");
          line += `<button type="button" class="${cls.join(" ")}" data-slot="${key}" data-ans="${escapeHtml(item.answers[pIdx])}">${val ? escapeHtml(val) : "___"}</button>`;
          slotCounter++;
        }
      });
      return `<div class="blank-row">${line}</div>`;
    })
    .join("");

  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${title}</h2>
            <p class="card-desc">${desc}</p>
          </div>
        </div>
        <div class="word-bank">${bankHtml}</div>
        <div class="blank-list">${rowsHtml}</div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" data-act="check">بررسی پاسخ‌ها</button>
          <button type="button" class="btn btn-soft" data-act="reveal">نمایش جواب‌ها</button>
          <button type="button" class="btn btn-soft" data-act="clear">پاک کردن</button>
          <span class="score-pill" data-score>امتیاز: —</span>
        </div>
      `;

  // Word bank click
  card.querySelectorAll(".wb-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const word = btn.dataset.word;
      if (
        activeBlankSlot &&
        activeBlankSlot.startsWith(storeKeyPrefix + "::")
      ) {
        const slotKey = activeBlankSlot.split("::")[1];
        storeObj[slotKey] = word;
        activeBlankSlot = null;
        selectedBankWord = null;
        onSave();
        rerenderVocabCard();
      } else {
        const token = `${storeKeyPrefix}::${word}`;
        selectedBankWord = selectedBankWord === token ? null : token;
        card
          .querySelectorAll(".wb-chip")
          .forEach((b) => b.classList.remove("selected"));
        if (selectedBankWord) btn.classList.add("selected");
      }
    });
  });

  // Blank slot click
  card.querySelectorAll(".blank-slot").forEach((slot) => {
    slot.addEventListener("click", () => {
      const key = slot.dataset.slot;
      if (
        selectedBankWord &&
        selectedBankWord.startsWith(storeKeyPrefix + "::")
      ) {
        storeObj[key] = selectedBankWord.split("::")[1];
        selectedBankWord = null;
        activeBlankSlot = null;
        onSave();
        rerenderVocabCard();
      } else if (storeObj[key]) {
        delete storeObj[key];
        onSave();
        rerenderVocabCard();
      } else {
        const token = `${storeKeyPrefix}::${key}`;
        activeBlankSlot = activeBlankSlot === token ? null : token;
        card
          .querySelectorAll(".blank-slot")
          .forEach((s) => s.classList.remove("active-slot"));
        if (activeBlankSlot) slot.classList.add("active-slot");
      }
    });
  });

  function rerenderVocabCard() {
    const fresh = renderClickToFillCard(
      title,
      desc,
      bank,
      items,
      storeObj,
      onSave,
      storeKeyPrefix,
    );
    card.replaceWith(fresh);
  }

  // Check
  card
    .querySelector('[data-act="check"]')
    .addEventListener("click", () => {
      let ok = 0;
      const slots = card.querySelectorAll(".blank-slot");
      slots.forEach((s) => {
        s.classList.remove("correct", "wrong");
        const val = (storeObj[s.dataset.slot] || "").toLowerCase();
        const ans = s.dataset.ans.toLowerCase();
        if (val === ans) {
          s.classList.add("correct");
          ok++;
        } else {
          s.classList.add("wrong");
        }
      });
      const sp = card.querySelector("[data-score]");
      sp.textContent = `امتیاز: ${ok} / ${slots.length}`;
      sp.classList.toggle("perfect", ok === slots.length);
      showToast(
        ok === slots.length
          ? "عالی! همه درست بود 🎉"
          : `${ok} از ${slots.length} صحیح`,
      );
    });

  // Reveal
  card
    .querySelector('[data-act="reveal"]')
    .addEventListener("click", () => {
      items.forEach((item, rIdx) => {
        item.answers.forEach((ans, pIdx) => {
          storeObj[`${rIdx}-${pIdx}`] = ans;
        });
      });
      onSave();
      const fresh = renderClickToFillCard(
        title,
        desc,
        bank,
        items,
        storeObj,
        onSave,
        storeKeyPrefix,
      );
      fresh
        .querySelectorAll(".blank-slot")
        .forEach((s) => s.classList.add("correct"));
      const sp = fresh.querySelector("[data-score]");
      sp.textContent = `پاسخ‌ها نمایش داده شد`;
      sp.classList.add("perfect");
      card.replaceWith(fresh);
    });

  // Clear
  card
    .querySelector('[data-act="clear"]')
    .addEventListener("click", () => {
      Object.keys(storeObj).forEach((k) => delete storeObj[k]);
      onSave();
      rerenderVocabCard();
    });

  return card;
}

function renderVocabTab(main, lesson) {
  const answers = getAnswers();
  if (!answers.vocabA[lesson.id])
    answers.vocabA[lesson.id] = {};
  if (!answers.vocabB[lesson.id])
    answers.vocabB[lesson.id] = {};
  if (!answers.vocabRev[lesson.id])
    answers.vocabRev[lesson.id] = {};

  main.appendChild(
    renderClickToFillCard(
      "Part A: Vocabulary from the Text",
      "روی یک کلمه از بانک بزنید، سپس جای‌خالی مورد نظر را لمس کنید (برای برگرداندن کلمه، روی جای‌خالی پرشده بزنید).",
      lesson.vocabA.bank,
      lesson.vocabA.items,
      answers.vocabA[lesson.id],
      () => {
        saveState();
        updateProgressUI();
      },
      `${state.activeUnit}-${lesson.id}-A`,
    ),
  );

  main.appendChild(
    renderClickToFillCard(
      "Part B: Vocabulary — New Context",
      "همان واژگان را در جملات جدید تمرین کنید.",
      lesson.vocabB.bank,
      lesson.vocabB.items,
      answers.vocabB[lesson.id],
      () => {
        saveState();
        updateProgressUI();
      },
      `${state.activeUnit}-${lesson.id}-B`,
    ),
  );

  // Part C Review if present
  if (lesson.vocabReview) {
    const rev = lesson.vocabReview;
    const rStore = answers.vocabRev[lesson.id];

    if (rev.type === "fillBank") {
      main.appendChild(
        renderClickToFillCard(
          rev.title,
          rev.desc || "کلمه مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید.",
          rev.bank,
          rev.items,
          rStore,
          () => {
            saveState();
            updateProgressUI();
          },
          `${state.activeUnit}-${lesson.id}-C`,
        ),
      );
      return;
    }

    const rCard = document.createElement("div");
    rCard.className = "card";
    rCard.innerHTML = `
          <div class="card-header"><div><h2 class="card-title">${escapeHtml(rev.title)}</h2>${rev.desc ? `<p class="card-desc">${escapeHtml(rev.desc)}</p>` : ""}</div></div>
          <div id="revBody"></div>
        `;
    const body = rCard.querySelector("#revBody");

    if (rev.type === "ck" || rev.type === "body" || rev.type === "classify") {
      const opts =
        Array.isArray(rev.options) && rev.options.length
          ? rev.options
          : rev.type === "ck"
            ? ["C", "K"]
            : ["Animal", "Person", "Both"];
      body.className = "classify-grid";
      body.innerHTML = rev.items
        .map(
          (it, i) => `
            <div class="classify-item">
              <span>${escapeHtml(it.text)}</span>
              <div class="chip-group">
                ${opts
                  .map((o) => {
                    const picked = rStore[i];
                    let cls = "choice-btn";
                    if (picked === o)
                      cls += o === it.ans ? " correct" : " wrong";
                    return `<button type="button" class="${cls}" data-i="${i}" data-o="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `,
        )
        .join("");
      body.querySelectorAll(".choice-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = Number(b.dataset.i);
          rStore[idx] = b.dataset.o;
          saveState();
          b.parentElement
            .querySelectorAll(".choice-btn")
            .forEach((x) => x.classList.remove("correct", "wrong"));
          b.classList.add(
            b.dataset.o === rev.items[idx].ans ? "correct" : "wrong",
          );
        });
      });
    } else if (rev.type === "match") {
      const matched = Array.isArray(rStore.matched) ? rStore.matched : [];
      rStore.matched = matched;
      const rightOrder = rev.rightOrder || deterministicShuffle(rev.pairs.map((p) => p.b), rev.title);
      body.innerHTML = `
        <div class="match-grid">
          <div class="match-col" id="revMatchL"></div>
          <div class="match-col" id="revMatchR"></div>
        </div>
        <div class="action-bar">
          <span class="score-pill ${matched.length === rev.pairs.length ? "perfect" : ""}" id="revMatchScore">${matched.length} / ${rev.pairs.length}</span>
          <button type="button" class="btn btn-soft" id="revMatchReset">پاک کردن</button>
        </div>
      `;
      const colL = body.querySelector("#revMatchL");
      const colR = body.querySelector("#revMatchR");
      let selectedPair = null;
      rev.pairs.forEach((p) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "match-btn" + (matched.includes(p.a) ? " matched" : "");
        b.textContent = p.a;
        b.dataset.a = p.a;
        b.addEventListener("click", () => {
          if (b.classList.contains("matched")) return;
          colL.querySelectorAll(".match-btn").forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
          selectedPair = p;
        });
        colL.appendChild(b);
      });
      rightOrder.forEach((wb) => {
        const isDone = rev.pairs.some((p) => p.b === wb && matched.includes(p.a));
        const b = document.createElement("button");
        b.type = "button";
        b.className = "match-btn" + (isDone ? " matched" : "");
        b.textContent = wb;
        b.addEventListener("click", () => {
          if (b.classList.contains("matched") || !selectedPair) return;
          if (selectedPair.b === wb) {
            b.classList.add("matched");
            const lb = [...colL.querySelectorAll(".match-btn")].find((el) => el.dataset.a === selectedPair.a);
            if (lb) { lb.classList.remove("selected"); lb.classList.add("matched"); }
            if (!matched.includes(selectedPair.a)) matched.push(selectedPair.a);
            selectedPair = null;
            saveState();
            const sp = body.querySelector("#revMatchScore");
            sp.textContent = `${matched.length} / ${rev.pairs.length}`;
            if (matched.length === rev.pairs.length) {
              sp.classList.add("perfect");
              showToast("آفرین! همه موارد درست تطبیق داده شد 🎉");
            }
          } else {
            b.classList.add("wrong");
            setTimeout(() => b.classList.remove("wrong"), 420);
          }
        });
        colR.appendChild(b);
      });
      body.querySelector("#revMatchReset").addEventListener("click", () => {
        rStore.matched = [];
        saveState();
        renderMain();
      });
    } else if (rev.type === "mc") {
      body.innerHTML = rev.items
        .map(
          (it, i) => `
            <div class="quiz-block">
              <div class="quiz-q">${escapeHtml(it.q)}</div>
              <div class="mc-options">
                ${it.options
                  .map((opt, oi) => {
                    let cls = "mc-opt";
                    if (rStore[i] === oi)
                      cls += oi === it.ans ? " correct" : " wrong";
                    return `<button type="button" class="${cls}" data-i="${i}" data-oi="${oi}">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `,
        )
        .join("");
      body.querySelectorAll(".mc-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = Number(b.dataset.i);
          const oi = Number(b.dataset.oi);
          rStore[idx] = oi;
          saveState();
          b.parentElement
            .querySelectorAll(".mc-opt")
            .forEach((x) => x.classList.remove("correct", "wrong"));
          b.classList.add(
            oi === rev.items[idx].ans ? "correct" : "wrong",
          );
        });
      });
    }
    main.appendChild(rCard);
  }
}
