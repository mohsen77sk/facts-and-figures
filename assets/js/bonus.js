/* ---------------- BONUS STUDIO ---------------- */
function renderBonus(main) {
  if (state.activeTab === "pronouns") {
    main.appendChild(
      renderClickToFillCard(
        "Possessive Pronouns — ضمایر ملکی",
        "ضمیر ملکی مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید.",
        BONUS_DATA.pronouns.bank,
        BONUS_DATA.pronouns.items,
        state.answers.pronouns,
        () => {
          saveState();
          updateProgressUI();
        },
        "bonus-pro",
      ),
    );
  }

  if (state.activeTab === "grammar") {
    // Cheat sheet + Present tense transformations
    const gCard = document.createElement("div");
    gCard.className = "card";
    gCard.innerHTML = `
          <div class="card-header">
            <div>
              <h2 class="card-title">Present Tense &amp; Spelling Rules</h2>
              <p class="card-desc">he / she / it → verb + s | consonant + y → -ies | s, ch, sh, x, z → -es | have→has, do→does, go→goes</p>
            </div>
          </div>
          <div id="ptList"></div>
        `;
    const ptList = gCard.querySelector("#ptList");
    BONUS_DATA.presentTense.forEach((it) => {
      const row = document.createElement("div");
      row.className = "qa-item";
      row.innerHTML = `
            <div class="quiz-q">${it.q}</div>
            <button type="button" class="btn btn-soft">نمایش جمله تبدیل‌شده</button>
            <div class="qa-answer">${it.a}</div>
          `;
      row.querySelector("button").addEventListener("click", () => {
        row.querySelector(".qa-answer").classList.toggle("show");
      });
      ptList.appendChild(row);
    });
    main.appendChild(gCard);

    // Comparisons
    const cCard = document.createElement("div");
    cCard.className = "card";
    cCard.innerHTML = `
          <div class="card-header">
            <div>
              <h2 class="card-title">Comparisons (-er than &amp; 1-1-1 Rule)</h2>
              <p class="card-desc">برای صفت‌های تک‌هجایی مثل big / hot، حرف آخر دو بار تکرار می‌شود (bigger than / hotter than).</p>
            </div>
          </div>
          <div class="blank-list">
            ${BONUS_DATA.comparisons
              .map(
                (it, i) => `
        <div class="blank-row">
          ${escapeHtml(it.parts[0])}
          <input type="text" class="qa-input" style="display:inline-block; width:145px; margin:0 4px;" placeholder="... than" data-i="${i}" data-ans="${it.ans}" value="${escapeHtml(state.answers.comparisons[i] || "")}" />
          ${escapeHtml(it.parts[1])}
        </div>
      `,
              )
              .join("")}
          </div>
          <div class="action-bar">
            <button type="button" class="btn btn-primary" id="checkCmpBtn">بررسی پاسخ‌ها</button>
            <button type="button" class="btn btn-soft" id="revCmpBtn">نمایش همه</button>
            <span class="score-pill" id="cmpScore">امتیاز: —</span>
          </div>
        `;
    cCard.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.answers.comparisons[inp.dataset.i] = inp.value;
        saveState();
        updateProgressUI();
      });
    });
    cCard.querySelector("#checkCmpBtn").addEventListener("click", () => {
      let ok = 0;
      const inps = cCard.querySelectorAll("input");
      inps.forEach((inp) => {
        const v = inp.value.trim().toLowerCase().replace(/\s+/g, " ");
        const isOk = v === inp.dataset.ans;
        inp.style.borderColor = isOk ? "var(--success)" : "var(--danger)";
        inp.style.background = isOk
          ? "var(--success-bg)"
          : "var(--danger-bg)";
        if (isOk) ok++;
      });
      const sp = cCard.querySelector("#cmpScore");
      sp.textContent = `امتیاز: ${ok} / ${inps.length}`;
      sp.classList.toggle("perfect", ok === inps.length);
    });
    cCard.querySelector("#revCmpBtn").addEventListener("click", () => {
      cCard.querySelectorAll("input").forEach((inp) => {
        inp.value = inp.dataset.ans;
        state.answers.comparisons[inp.dataset.i] = inp.dataset.ans;
        inp.style.borderColor = "var(--success)";
        inp.style.background = "var(--success-bg)";
      });
      saveState();
      updateProgressUI();
    });
    main.appendChild(cCard);
  }

  if (state.activeTab === "crossword") renderCrossword(main);
  if (state.activeTab === "antonyms") renderAntonyms(main);
}

function renderCrossword(main) {
  const cw = BONUS_DATA.crossword;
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
            <h2 class="card-title">Crossword Puzzle — جدول متقاطع</h2>
            <p class="card-desc">روی هر سرنخ بزنید تا خانه‌های مرتبط هایلایت شوند و حروف را وارد کنید.</p>
          </div>
        </div>
        <div class="cw-layout">
          <div class="cw-grid" id="cwGrid"></div>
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
              <input class="cw-input" maxlength="1" data-key="${k}" value="${escapeHtml(state.answers.crossword[k] || "")}" aria-label="row ${r + 1} col ${c + 1}" />
            `;
        const inp = cell.querySelector("input");
        inp.addEventListener("input", () => {
          const v = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
          inp.value = v;
          if (v) state.answers.crossword[k] = v;
          else delete state.answers.crossword[k];
          saveState();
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
    li.innerHTML = `<button type="button" class="cw-clue-btn ${w.id === activeCwWordId ? "active" : ""}" data-wid="${w.id}">${w.clue}</button>`;
    li.querySelector("button").addEventListener("click", () => {
      activeCwWordId = w.id;
      applyHighlight();
      const first = grid.querySelector(
        `.cw-input[data-key="${w.r},${w.c}"]`,
      );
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
      state.answers.crossword[inp.dataset.key] = ans;
      inp.classList.remove("wrong");
      inp.classList.add("correct");
    });
    saveState();
  });

  card.querySelector("#cwClearBtn").addEventListener("click", () => {
    state.answers.crossword = {};
    saveState();
    grid.querySelectorAll(".cw-input").forEach((inp) => {
      inp.value = "";
      inp.classList.remove("correct", "wrong");
    });
    card.querySelector("#cwScore").textContent = "—";
    card.querySelector("#cwScore").classList.remove("perfect");
  });

  main.appendChild(card);
}

function renderAntonyms(main) {
  const card = document.createElement("div");
  card.className = "card";
  const matched = state.answers.antonyms;
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">Dictionary: Finding Antonyms</h2>
            <p class="card-desc">یک کلمه از ستون چپ و سپس متضاد آن را از ستون راست انتخاب کنید.</p>
          </div>
          <span class="score-pill ${matched.length === BONUS_DATA.antonyms.length ? "perfect" : ""}" id="antScore">${matched.length} / ${BONUS_DATA.antonyms.length}</span>
        </div>
        <div class="match-grid">
          <div class="match-col" id="antL"></div>
          <div class="match-col" id="antR"></div>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-soft" id="antReset">پاک کردن تطبیق‌ها</button>
        </div>
      `;

  const colL = card.querySelector("#antL");
  const colR = card.querySelector("#antR");
  const rightOrder = [
    "outside",
    "down",
    "cold",
    "false",
    "low",
    "short",
    "small",
    "different",
  ];
  let selectedPair = null;

  BONUS_DATA.antonyms.forEach((p) => {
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
    const isDone = BONUS_DATA.antonyms.some(
      (p) => p.b === wb && matched.includes(p.a),
    );
    const b = document.createElement("button");
    b.type = "button";
    b.className = "match-btn" + (isDone ? " matched" : "");
    b.textContent = wb;
    b.addEventListener("click", () => {
      if (b.classList.contains("matched") || !selectedPair) return;
      if (selectedPair.b === wb) {
        b.classList.add("matched");
        const lb = colL.querySelector(`[data-a="${selectedPair.a}"]`);
        lb.classList.remove("selected");
        lb.classList.add("matched");
        if (!matched.includes(selectedPair.a))
          matched.push(selectedPair.a);
        selectedPair = null;
        saveState();
        updateProgressUI();
        const sp = card.querySelector("#antScore");
        sp.textContent = `${matched.length} / ${BONUS_DATA.antonyms.length}`;
        if (matched.length === BONUS_DATA.antonyms.length) {
          sp.classList.add("perfect");
          showToast("آفرین! تمام متضادها کامل شد 🎉");
        }
      } else {
        b.classList.add("wrong");
        setTimeout(() => b.classList.remove("wrong"), 420);
      }
    });
    colR.appendChild(b);
  });

  card.querySelector("#antReset").addEventListener("click", () => {
    state.answers.antonyms = [];
    saveState();
    updateProgressUI();
    renderMain();
  });

  main.appendChild(card);
}
