/* ---------------- COMPREHENSION TAB ---------------- */
function renderCompTab(main, lesson) {
  const answers = getAnswers();
  if (!answers.comp[lesson.id]) answers.comp[lesson.id] = {};
  const cStore = answers.comp[lesson.id];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">${escapeHtml(lesson.comp.title)}</h2>
            <p class="card-desc">پاسخ خود را انتخاب کنید تا بازخورد فوری ببینید. علامت (★) یعنی سوال استنباطی است.</p>
          </div>
        </div>
        <div id="compList"></div>
      `;
  const list = card.querySelector("#compList");

  lesson.comp.items.forEach((it, idx) => {
    const block = document.createElement("div");
    block.className = "quiz-block";
    const star = it.inf ? `<span class="star-badge">★ استنباطی</span>` : "";

    if (lesson.comp.type === "mc") {
      const expText = it.exp ? " " + it.exp : "";
      block.innerHTML = `
            <div class="quiz-q">${star}<span>${escapeHtml(it.q)}</span></div>
            <div class="mc-options">
              ${it.options
                .map((opt, oi) => {
                  let cls = "mc-opt";
                  if (cStore[idx] === oi)
                    cls += oi === it.ans ? " correct" : " wrong";
                  return `<button type="button" class="${cls}" data-oi="${oi}">${escapeHtml(opt)}</button>`;
                })
                .join("")}
            </div>
            <div class="fb-note ${cStore[idx] !== undefined ? "show " + (cStore[idx] === it.ans ? "correct" : "wrong") : ""}">
              ${cStore[idx] !== undefined ? (cStore[idx] === it.ans ? "✓ Correct!" + escapeHtml(expText) : "✕ Try again." + (cStore[idx] !== it.ans && it.exp ? " " + escapeHtml(it.exp) : "")) : ""}
            </div>
          `;
      block.querySelectorAll(".mc-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const oi = Number(b.dataset.oi);
          cStore[idx] = oi;
          saveState();
          updateProgressUI();
          block
            .querySelectorAll(".mc-opt")
            .forEach((x) => x.classList.remove("correct", "wrong"));
          const ok = oi === it.ans;
          b.classList.add(ok ? "correct" : "wrong");
          const fb = block.querySelector(".fb-note");
          fb.className = `fb-note show ${ok ? "correct" : "wrong"}`;
          fb.textContent =
            (ok ? "✓ Correct!" : "✕ Not quite — try again.") + expText;
        });
      });
    } else {
      const vals = lesson.comp.type === "tfni" ? ["T", "F", "NI"] : ["T", "F"];
      const labelOf = (v) =>
        v === "T" ? "True" : v === "F" ? "False" : "No Info";
      block.innerHTML = `
            <div class="quiz-q">${star}<span>${escapeHtml(it.q)}</span></div>
            <div class="chip-group">
              ${vals
                .map((v) => {
                  let cls = "choice-btn";
                  if (cStore[idx] === v)
                    cls += v === it.ans ? " correct" : " wrong";
                  return `<button type="button" class="${cls}" data-val="${v}">${labelOf(v)}</button>`;
                })
                .join("")}
            </div>
            <div class="fb-note ${cStore[idx] ? "show " + (cStore[idx] === it.ans ? "correct" : "wrong") : ""}">
              ${cStore[idx] ? escapeHtml((cStore[idx] === it.ans ? "✓ Correct! " : "✕ Not quite. ") + (it.exp || "")) : ""}
            </div>
          `;
      block.querySelectorAll(".choice-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const v = b.dataset.val;
          cStore[idx] = v;
          saveState();
          updateProgressUI();
          block
            .querySelectorAll(".choice-btn")
            .forEach((x) => x.classList.remove("correct", "wrong"));
          const ok = v === it.ans;
          b.classList.add(ok ? "correct" : "wrong");
          const fb = block.querySelector(".fb-note");
          fb.className = `fb-note show ${ok ? "correct" : "wrong"}`;
          fb.textContent =
            (ok ? "✓ Correct! " : "✕ Not quite. ") + (it.exp || "");
        });
      });
    }
    list.appendChild(block);
  });
  main.appendChild(card);

  // Main Idea Card
  const miCard = document.createElement("div");
  miCard.className = "card main-idea-card";
  const miPicked = answers.mainIdea[lesson.id];
  miCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">💡 Main Idea — ایده‌ی اصلی درس</h2>
            <p class="card-desc">کدام گزینه بهترین خلاصه‌ی کل متن است؟</p>
          </div>
        </div>
        <div class="mc-options" style="grid-template-columns:1fr;">
          ${lesson.mainIdea.options
            .map((opt, oi) => {
              let cls = "mc-opt";
              if (miPicked === oi)
                cls += oi === lesson.mainIdea.ans ? " correct" : " wrong";
              return `<button type="button" class="${cls}" data-oi="${oi}">${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
        <div class="fb-note ${miPicked !== undefined ? "show " + (miPicked === lesson.mainIdea.ans ? "correct" : "wrong") : ""}" id="miFb">
          ${miPicked !== undefined ? (miPicked === lesson.mainIdea.ans ? "✓ Exact main idea of the passage!" : "✕ That is too narrow or inaccurate.") : ""}
        </div>
      `;
  miCard.querySelectorAll(".mc-opt").forEach((b) => {
    b.addEventListener("click", () => {
      const oi = Number(b.dataset.oi);
      answers.mainIdea[lesson.id] = oi;
      saveState();
      updateProgressUI();
      miCard
        .querySelectorAll(".mc-opt")
        .forEach((x) => x.classList.remove("correct", "wrong"));
      const ok = oi === lesson.mainIdea.ans;
      b.classList.add(ok ? "correct" : "wrong");
      const fb = miCard.querySelector("#miFb");
      fb.className = `fb-note show ${ok ? "correct" : "wrong"}`;
      fb.textContent = ok
        ? "✓ Exact main idea of the passage!"
        : "✕ That is too narrow or inaccurate.";
    });
  });
  main.appendChild(miCard);
}
