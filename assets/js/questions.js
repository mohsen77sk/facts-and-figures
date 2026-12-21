/* ---------------- QUESTIONS TAB ---------------- */
function renderQuestionsTab(main, lesson) {
  const answers = getAnswers();
  if (!answers.qaNotes[lesson.id])
    answers.qaNotes[lesson.id] = {};
  if (!answers.qaShown[lesson.id])
    answers.qaShown[lesson.id] = [];
  const notes = answers.qaNotes[lesson.id];
  const shown = answers.qaShown[lesson.id];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">Comprehension Questions</h2>
            <p class="card-desc">پاسخ خودتان را بنویسید (خودکار ذخیره می‌شود) و سپس پاسخ پیشنهادی را ببینید.</p>
          </div>
          <button type="button" class="btn btn-soft" id="showAllQaBtn">نمایش همه پاسخ‌ها</button>
        </div>
        <div id="qaList"></div>
      `;
  const list = card.querySelector("#qaList");
  lesson.questions.forEach((it, idx) => {
    const isOpen = shown.includes(idx);
    const div = document.createElement("div");
    div.className = "qa-item";
    div.innerHTML = `
          <div class="quiz-q">${it.inf ? `<span class="star-badge">★ استنباطی</span>` : ""}<span>${escapeHtml(it.q)}</span></div>
          <input type="text" class="qa-input" placeholder="Write your answer here..." value="${escapeHtml(notes[idx] || "")}" />
          <div class="qa-actions">
            <button type="button" class="btn btn-soft" data-toggle>${isOpen ? "مخفی کردن پاسخ" : "نمایش پاسخ پیشنهادی"}</button>
          </div>
          <div class="qa-answer ${isOpen ? "show" : ""}">${escapeHtml(it.a)}</div>
        `;
    div.querySelector(".qa-input").addEventListener("input", (e) => {
      notes[idx] = e.target.value;
      saveState();
    });
    div.querySelector("[data-toggle]").addEventListener("click", (e) => {
      const ansEl = div.querySelector(".qa-answer");
      const open = ansEl.classList.toggle("show");
      e.target.textContent = open
        ? "مخفی کردن پاسخ"
        : "نمایش پاسخ پیشنهادی";
      if (open && !shown.includes(idx)) shown.push(idx);
      saveState();
      updateProgressUI();
    });
    list.appendChild(div);
  });

  card.querySelector("#showAllQaBtn").addEventListener("click", () => {
    lesson.questions.forEach((_, idx) => {
      if (!shown.includes(idx)) shown.push(idx);
    });
    saveState();
    updateProgressUI();
    renderQuestionsTab(main, lesson);
    main.firstChild.replaceWith(main.lastChild);
  });

  main.appendChild(card);
}
