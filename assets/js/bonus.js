/* ---------------- BONUS STUDIO (Legacy U1 + Generic Multi-Unit) ---------------- */
function deterministicShuffle(arr, seedStr) {
  const out = [...arr];
  let seed = 0;
  const s = String(seedStr || "ff");
  for (let i = 0; i < s.length; i++) {
    seed = (seed * 31 + s.charCodeAt(i)) >>> 0;
  }
  for (let i = out.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function renderBonus(main) {
  const bonus = getCurrentBonus();
  if (!bonus) return;
  const activeTab = getActiveTabId();

  // Generic multi-unit bonus tabs
  if (Array.isArray(bonus.tabs)) {
    const tab = bonus.tabs.find((t) => t.id === activeTab) || bonus.tabs[0];
    if (!tab) return;
    (tab.sections || []).forEach((sec) => renderBonusSection(main, sec));
    return;
  }

  // Legacy Unit 1 BONUS_DATA shape
  const answers = getAnswers();
  if (activeTab === "pronouns") {
    main.appendChild(
      renderClickToFillCard(
        "Possessive Pronouns — ضمایر ملکی",
        "ضمیر ملکی مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید.",
        bonus.pronouns.bank,
        bonus.pronouns.items,
        answers.pronouns,
        () => {
          saveState();
          updateProgressUI();
        },
        `${state.activeUnit}-bonus-pro`,
      ),
    );
  }

  if (activeTab === "grammar") {
    renderRevealListCard(main, {
      title: "Present Tense & Spelling Rules",
      desc: "he / she / it → verb + s | consonant + y → -ies | s, ch, sh, x, z → -es | have→has, do→does, go→goes",
      items: bonus.presentTense,
      btnLabel: "نمایش جمله تبدیل‌شده",
    });
    renderFillInputCard(main, {
      key: "__legacy_cmp__",
      title: "Comparisons (-er than & 1-1-1 Rule)",
      desc: "برای صفت‌های تک‌هجایی مثل big / hot، حرف آخر دو بار تکرار می‌شود (bigger than / hotter than).",
      items: bonus.comparisons.map((it) => ({
        parts: it.parts,
        ans: it.ans,
        placeholder: "... than",
      })),
    });
  }

  if (activeTab === "crossword") renderCrossword(main, bonus.crossword);
  if (activeTab === "antonyms") {
    renderMatchCard(main, {
      key: "__legacy_ant__",
      title: "Dictionary: Finding Antonyms",
      desc: "یک کلمه از ستون چپ و سپس متضاد آن را از ستون راست انتخاب کنید.",
      pairs: bonus.antonyms,
      rightOrder: [
        "outside",
        "down",
        "cold",
        "false",
        "low",
        "short",
        "small",
        "different",
      ],
      doneToast: "آفرین! تمام متضادها کامل شد 🎉",
    });
  }
}

function renderBonusSection(main, sec) {
  const answers = getAnswers();
  if (sec.type === "fillBank") {
    if (!answers.bonus[sec.key]) answers.bonus[sec.key] = {};
    main.appendChild(
      renderClickToFillCard(
        sec.title,
        sec.desc ||
          "روی یک کلمه از بانک بزنید، سپس جای‌خالی مورد نظر را لمس کنید.",
        sec.bank,
        sec.items,
        answers.bonus[sec.key],
        () => {
          saveState();
          updateProgressUI();
        },
        `${state.activeUnit}-b-${sec.key}`,
      ),
    );
  } else if (sec.type === "revealList") {
    renderRevealListCard(main, sec);
  } else if (sec.type === "fillInput") {
    renderFillInputCard(main, sec);
  } else if (sec.type === "mc") {
    renderBonusMcCard(main, sec);
  } else if (sec.type === "classify" || sec.type === "tf") {
    renderBonusClassifyCard(main, sec);
  } else if (sec.type === "match") {
    renderMatchCard(main, sec);
  } else if (sec.type === "crossword") {
    renderCrossword(main, sec);
  }
}

function renderRevealListCard(main, sec) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(sec.title)}</h2>
            ${sec.desc ? `<p class="card-desc">${escapeHtml(sec.desc)}</p>` : ""}
          </div>
          <button type="button" class="btn btn-soft" data-show-all>نمایش همه</button>
        </div>
        <div class="reveal-list"></div>
      `;
  const list = card.querySelector(".reveal-list");
  const btnLabel = sec.btnLabel || "نمایش پاسخ";
  sec.items.forEach((it) => {
    const row = document.createElement("div");
    row.className = "qa-item";
    row.innerHTML = `
          <div class="quiz-q">${escapeHtml(it.q)}</div>
          <button type="button" class="btn btn-soft">${escapeHtml(btnLabel)}</button>
          <div class="qa-answer">${escapeHtml(it.a)}</div>
        `;
    row.querySelector("button").addEventListener("click", () => {
      row.querySelector(".qa-answer").classList.toggle("show");
    });
    list.appendChild(row);
  });
  card.querySelector("[data-show-all]").addEventListener("click", () => {
    list.querySelectorAll(".qa-answer").forEach((el) => el.classList.add("show"));
  });
  main.appendChild(card);
}

function renderFillInputCard(main, sec) {
  const answers = getAnswers();
  const isLegacy = sec.key === "__legacy_cmp__";
  if (!isLegacy && !answers.bonus[sec.key]) answers.bonus[sec.key] = {};
  const store = isLegacy ? answers.comparisons : answers.bonus[sec.key];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(sec.title)}</h2>
            ${sec.desc ? `<p class="card-desc">${escapeHtml(sec.desc)}</p>` : ""}
          </div>
        </div>
        <div class="blank-list">
          ${sec.items
            .map(
              (it, i) => `
      <div class="blank-row">
        ${escapeHtml(it.parts[0])}
        <input type="text" class="qa-input" style="display:inline-block; width:${it.width || 160}px; margin:0 4px;" placeholder="${escapeHtml(it.placeholder || "...")}" data-i="${i}" data-ans="${escapeHtml(it.ans)}" value="${escapeHtml(store[i] || "")}" />
        ${escapeHtml(it.parts[1] || "")}
      </div>
    `,
            )
            .join("")}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" data-check>بررسی پاسخ‌ها</button>
          <button type="button" class="btn btn-soft" data-reveal>نمایش همه</button>
          <button type="button" class="btn btn-soft" data-clear>پاک کردن</button>
          <span class="score-pill" data-score>امتیاز: —</span>
        </div>
      `;
  card.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", () => {
      store[inp.dataset.i] = inp.value;
      saveState();
      updateProgressUI();
    });
  });
  card.querySelector("[data-check]").addEventListener("click", () => {
    let ok = 0;
    const inps = card.querySelectorAll("input");
    inps.forEach((inp) => {
      const v = inp.value.trim().toLowerCase().replace(/\s+/g, " ");
      const targets = inp.dataset.ans
        .split("|")
        .map((x) => x.trim().toLowerCase().replace(/\s+/g, " "));
      const isOk = targets.includes(v);
      inp.style.borderColor = isOk ? "var(--success)" : "var(--danger)";
      inp.style.background = isOk ? "var(--success-bg)" : "var(--danger-bg)";
      if (isOk) ok++;
    });
    const sp = card.querySelector("[data-score]");
    sp.textContent = `امتیاز: ${ok} / ${inps.length}`;
    sp.classList.toggle("perfect", ok === inps.length);
  });
  card.querySelector("[data-reveal]").addEventListener("click", () => {
    card.querySelectorAll("input").forEach((inp) => {
      const firstAns = inp.dataset.ans.split("|")[0].trim();
      inp.value = firstAns;
      store[inp.dataset.i] = firstAns;
      inp.style.borderColor = "var(--success)";
      inp.style.background = "var(--success-bg)";
    });
    saveState();
    updateProgressUI();
  });
  card.querySelector("[data-clear]").addEventListener("click", () => {
    Object.keys(store).forEach((k) => delete store[k]);
    card.querySelectorAll("input").forEach((inp) => {
      inp.value = "";
      inp.style.borderColor = "";
      inp.style.background = "";
    });
    const sp = card.querySelector("[data-score]");
    sp.textContent = "امتیاز: —";
    sp.classList.remove("perfect");
    saveState();
    updateProgressUI();
  });
  main.appendChild(card);
}

function renderBonusMcCard(main, sec) {
  const answers = getAnswers();
  if (!answers.bonus[sec.key]) answers.bonus[sec.key] = {};
  const store = answers.bonus[sec.key];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(sec.title)}</h2>
            ${sec.desc ? `<p class="card-desc">${escapeHtml(sec.desc)}</p>` : ""}
          </div>
        </div>
        <div class="bonus-mc-list"></div>
      `;
  const list = card.querySelector(".bonus-mc-list");
  sec.items.forEach((it, idx) => {
    const block = document.createElement("div");
    block.className = "quiz-block";
    const expText = it.exp ? " " + it.exp : "";
    block.innerHTML = `
          <div class="quiz-q">${escapeHtml(it.q)}</div>
          <div class="mc-options">
            ${it.options
              .map((opt, oi) => {
                let cls = "mc-opt";
                if (store[idx] === oi)
                  cls += oi === it.ans ? " correct" : " wrong";
                return `<button type="button" class="${cls}" data-oi="${oi}">${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          <div class="fb-note ${store[idx] !== undefined ? "show " + (store[idx] === it.ans ? "correct" : "wrong") : ""}">
            ${store[idx] !== undefined ? escapeHtml((store[idx] === it.ans ? "✓ Correct!" : "✕ Try again.") + expText) : ""}
          </div>
        `;
    block.querySelectorAll(".mc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const oi = Number(b.dataset.oi);
        store[idx] = oi;
        saveState();
        updateProgressUI();
        block
          .querySelectorAll(".mc-opt")
          .forEach((x) => x.classList.remove("correct", "wrong"));
        const ok = oi === it.ans;
        b.classList.add(ok ? "correct" : "wrong");
        const fb = block.querySelector(".fb-note");
        fb.className = `fb-note show ${ok ? "correct" : "wrong"}`;
        fb.textContent = (ok ? "✓ Correct!" : "✕ Try again.") + expText;
      });
    });
    list.appendChild(block);
  });
  main.appendChild(card);
}

function renderBonusClassifyCard(main, sec) {
  const answers = getAnswers();
  if (!answers.bonus[sec.key]) answers.bonus[sec.key] = {};
  const store = answers.bonus[sec.key];
  const opts = sec.options || (sec.type === "tf" ? ["True", "False"] : []);

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(sec.title)}</h2>
            ${sec.desc ? `<p class="card-desc">${escapeHtml(sec.desc)}</p>` : ""}
          </div>
        </div>
        <div class="classify-grid">
          ${sec.items
            .map(
              (it, i) => `
              <div class="classify-item">
                <span>${escapeHtml(it.text)}</span>
                <div class="chip-group">
                  ${opts
                    .map((o) => {
                      const picked = store[i];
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
            .join("")}
        </div>
      `;
  card.querySelectorAll(".choice-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.i);
      store[idx] = b.dataset.o;
      saveState();
      updateProgressUI();
      b.parentElement
        .querySelectorAll(".choice-btn")
        .forEach((x) => x.classList.remove("correct", "wrong"));
      b.classList.add(b.dataset.o === sec.items[idx].ans ? "correct" : "wrong");
    });
  });
  main.appendChild(card);
}

function renderCrossword(main, cw) {
  if (!cw || !Array.isArray(cw.words) || !cw.words.length) return;
  const answers = getAnswers();
  if (!cw.words.some((w) => w.id === activeCwWordId)) {
    activeCwWordId = cw.words[0].id;
  }

  // Build solution map
  const sol = {};
  const nums = {};
  const cellWords = {};
  cw.words.forEach((w) => {
    nums[`${w.r},${w.c}`] = w.num;
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === "across" ? w.r : w.r + i;
      const c = w.dir === "across" ? w.c + i : w.c;
      const k = `${r},${c}`;
      sol[k] = w.word[i];
      if (!cellWords[k]) cellWords[k] = [];
      cellWords[k].push(w.id);
    }
  });

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(cw.title || "Crossword Puzzle — جدول متقاطع")}</h2>
            <p class="card-desc">${escapeHtml(cw.desc || "روی هر سرنخ بزنید تا خانه‌های مرتبط هایلایت شوند و حروف را وارد کنید.")}</p>
          </div>
        </div>
        <div class="cw-layout">
          <div class="cw-grid" id="cwGrid" style="--cw-cols:${cw.cols}; --cw-rows:${cw.rows};"></div>
          <div class="cw-clues">
            <h4>Across</h4>
            <ul class="cw-clue-list" id="cwAcross"></ul>
            <h4>Down</h4>
            <ul class="cw-clue-list" id="cwDown"></ul>
          </div>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-primary" id="cwCheckBtn">بررسی جدول</button>
          <button type="button" class="btn btn-soft" id="cwRevealBtn">نمایش جواب</button>
          <button type="button" class="btn btn-soft" id="cwClearBtn">پاک کردن</button>
          <span class="score-pill" id="cwScore">—</span>
        </div>
      `;

  const grid = card.querySelector("#cwGrid");
  for (let r = 0; r < cw.rows; r++) {
    for (let c = 0; c < cw.cols; c++) {
      const k = `${r},${c}`;
      const cell = document.createElement("div");
      cell.className = sol[k] ? "cw-cell" : "cw-cell block";
      if (sol[k]) {
        cell.dataset.key = k;
        if ((cellWords[k] || []).includes(activeCwWordId))
          cell.classList.add("hl");
        cell.innerHTML = `
              ${nums[k] ? `<span class="cw-num">${nums[k]}</span>` : ""}
              <input class="cw-input" maxlength="1" data-key="${k}" value="${escapeHtml(answers.crossword[k] || "")}" aria-label="row ${r + 1} col ${c + 1}" />
            `;
        const inp = cell.querySelector("input");
        inp.addEventListener("input", () => {
          const v = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
          inp.value = v;
          if (v) answers.crossword[k] = v;
          else delete answers.crossword[k];
          saveState();
          updateProgressUI();
        });
        inp.addEventListener("focus", () => {
          if (cellWords[k] && !cellWords[k].includes(activeCwWordId)) {
            activeCwWordId = cellWords[k][0];
            applyHighlight();
          }
        });
      }
      grid.appendChild(cell);
    }
  }

  function applyHighlight() {
    grid.querySelectorAll(".cw-cell[data-key]").forEach((cell) => {
      const ids = cellWords[cell.dataset.key] || [];
      cell.classList.toggle("hl", ids.includes(activeCwWordId));
    });
    card.querySelectorAll(".cw-clue-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.wid === activeCwWordId);
    });
  }

  const acrossEl = card.querySelector("#cwAcross");
  const downEl = card.querySelector("#cwDown");
  cw.words.forEach((w) => {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" class="cw-clue-btn ${w.id === activeCwWordId ? "active" : ""}" data-wid="${w.id}">${escapeHtml(w.clue)}</button>`;
    li.querySelector("button").addEventListener("click", () => {
      activeCwWordId = w.id;
      applyHighlight();
      const first = grid.querySelector(`.cw-input[data-key="${w.r},${w.c}"]`);
      if (first) first.focus();
    });
    (w.dir === "across" ? acrossEl : downEl).appendChild(li);
  });

  card.querySelector("#cwCheckBtn").addEventListener("click", () => {
    let ok = 0,
      total = Object.keys(sol).length;
    grid.querySelectorAll(".cw-input").forEach((inp) => {
      inp.classList.remove("correct", "wrong");
      const isOk = inp.value.toUpperCase() === sol[inp.dataset.key];
      inp.classList.add(isOk ? "correct" : "wrong");
      if (isOk) ok++;
    });
    const sp = card.querySelector("#cwScore");
    sp.textContent = `${ok} / ${total}`;
    sp.classList.toggle("perfect", ok === total);
  });

  card.querySelector("#cwRevealBtn").addEventListener("click", () => {
    grid.querySelectorAll(".cw-input").forEach((inp) => {
      const ans = sol[inp.dataset.key];
      inp.value = ans;
      answers.crossword[inp.dataset.key] = ans;
      inp.classList.remove("wrong");
      inp.classList.add("correct");
    });
    saveState();
    updateProgressUI();
  });

  card.querySelector("#cwClearBtn").addEventListener("click", () => {
    answers.crossword = {};
    saveState();
    updateProgressUI();
    grid.querySelectorAll(".cw-input").forEach((inp) => {
      inp.value = "";
      inp.classList.remove("correct", "wrong");
    });
    card.querySelector("#cwScore").textContent = "—";
    card.querySelector("#cwScore").classList.remove("perfect");
  });

  main.appendChild(card);
}

function renderMatchCard(main, sec) {
  const answers = getAnswers();
  const isLegacy = sec.key === "__legacy_ant__";
  if (!isLegacy && !Array.isArray(answers.bonus[sec.key])) {
    answers.bonus[sec.key] = [];
  }
  const matched = isLegacy ? answers.antonyms : answers.bonus[sec.key];
  const pairs = sec.pairs || [];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(sec.title)}</h2>
            <p class="card-desc">${escapeHtml(sec.desc || "یک مورد از ستون چپ و سپس جفت مناسب آن را از ستون راست انتخاب کنید.")}</p>
          </div>
          <span class="score-pill ${matched.length === pairs.length ? "perfect" : ""}" data-score>${matched.length} / ${pairs.length}</span>
        </div>
        <div class="match-grid">
          <div class="match-col" data-col="l"></div>
          <div class="match-col" data-col="r"></div>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-soft" data-reset>پاک کردن تطبیق‌ها</button>
        </div>
      `;

  const colL = card.querySelector('[data-col="l"]');
  const colR = card.querySelector('[data-col="r"]');
  const rightOrder =
    sec.rightOrder ||
    deterministicShuffle(
      pairs.map((p) => p.b),
      sec.key || sec.title,
    );
  let selectedPair = null;

  pairs.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "match-btn" + (matched.includes(p.a) ? " matched" : "");
    b.textContent = p.a;
    b.dataset.a = p.a;
    b.addEventListener("click", () => {
      if (b.classList.contains("matched")) return;
      colL
        .querySelectorAll(".match-btn")
        .forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
      selectedPair = p;
    });
    colL.appendChild(b);
  });

  rightOrder.forEach((wb) => {
    const isDone = pairs.some((p) => p.b === wb && matched.includes(p.a));
    const b = document.createElement("button");
    b.type = "button";
    b.className = "match-btn" + (isDone ? " matched" : "");
    b.textContent = wb;
    b.addEventListener("click", () => {
      if (b.classList.contains("matched") || !selectedPair) return;
      if (selectedPair.b === wb) {
        b.classList.add("matched");
        const lb = [...colL.querySelectorAll(".match-btn")].find(
          (el) => el.dataset.a === selectedPair.a,
        );
        if (lb) {
          lb.classList.remove("selected");
          lb.classList.add("matched");
        }
        if (!matched.includes(selectedPair.a)) matched.push(selectedPair.a);
        selectedPair = null;
        saveState();
        updateProgressUI();
        const sp = card.querySelector("[data-score]");
        sp.textContent = `${matched.length} / ${pairs.length}`;
        if (matched.length === pairs.length) {
          sp.classList.add("perfect");
          showToast(sec.doneToast || "آفرین! تمام موارد کامل شد 🎉");
        }
      } else {
        b.classList.add("wrong");
        setTimeout(() => b.classList.remove("wrong"), 420);
      }
    });
    colR.appendChild(b);
  });

  card.querySelector("[data-reset]").addEventListener("click", () => {
    if (isLegacy) answers.antonyms = [];
    else answers.bonus[sec.key] = [];
    saveState();
    updateProgressUI();
    renderMain();
  });

  main.appendChild(card);
}
