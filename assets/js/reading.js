/* ---------------- READ & LISTEN TAB ---------------- */
function renderReadTab(main, lesson) {
  const answers = getAnswers();
  // Before You Read
  const byrCard = document.createElement("div");
  byrCard.className = "card";
  const byrState = answers.byr[lesson.id] || {};
  byrCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">Before You Read</h2>
            <p class="card-desc">قبل از خواندن متن، حدس خود را درباره این ۳ جمله ثبت کنید.</p>
          </div>
        </div>
        <div>
          ${lesson.beforeYouRead
            .map((item, idx) => {
              const picked = byrState[idx];
              return `
        <div class="byr-row">
          <div class="byr-text">${item.q}</div>
          <div class="chip-group">
            ${["T", "F", "D"]
              .map((val) => {
                const label =
                  val === "T"
                    ? "True"
                    : val === "F"
                      ? "False"
                      : "Don't Know";
                return `<button type="button" class="choice-btn ${picked === val ? "selected" : ""}" data-idx="${idx}" data-val="${val}">${label}</button>`;
              })
              .join("")}
          </div>
        </div>
      `;
            })
            .join("")}
        </div>
      `;
  byrCard.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!answers.byr[lesson.id])
        answers.byr[lesson.id] = {};
      answers.byr[lesson.id][btn.dataset.idx] = btn.dataset.val;
      saveState();
      btn.parentElement
        .querySelectorAll(".choice-btn")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
  main.appendChild(byrCard);

  // Audio Player (above main reading passage)
  main.appendChild(renderAudioBar(lesson));

  // Reading Passage
  const passCard = document.createElement("div");
  passCard.className = "card";
  passCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">متن اصلی درس — ${escapeHtml(lesson.title)}</h2>
            <p class="card-desc">روی کلمات هایلایت‌شده کلیک کنید تا معنی فارسی و تلفظ آن نمایش داده شود.</p>
          </div>
          <div class="reader-toolbar">
            <button type="button" class="tb-btn" id="fontDec">A-</button>
            <button type="button" class="tb-btn" id="fontInc">A+</button>
            <button type="button" class="tb-btn ${state.serif ? "active" : ""}" id="fontSerif">Serif</button>
            <button type="button" class="tb-btn ${!state.serif ? "active" : ""}" id="fontSans">Sans</button>
          </div>
        </div>
        <div class="passage-body ${state.serif ? "" : "sans"}" id="passageBody" style="font-size:${state.fontSize}rem">
          ${lesson.passage.map((p) => `<p>${highlightPassage(p, lesson.keyWords)}</p>`).join("")}
        </div>
      `;

  const pBody = passCard.querySelector("#passageBody");
  passCard.querySelector("#fontDec").addEventListener("click", () => {
    state.fontSize = Math.max(0.95, +(state.fontSize - 0.08).toFixed(2));
    pBody.style.fontSize = state.fontSize + "rem";
    saveState();
  });
  passCard.querySelector("#fontInc").addEventListener("click", () => {
    state.fontSize = Math.min(1.55, +(state.fontSize + 0.08).toFixed(2));
    pBody.style.fontSize = state.fontSize + "rem";
    saveState();
  });
  passCard.querySelector("#fontSerif").addEventListener("click", () => {
    state.serif = true;
    pBody.classList.remove("sans");
    passCard.querySelector("#fontSerif").classList.add("active");
    passCard.querySelector("#fontSans").classList.remove("active");
    saveState();
  });
  passCard.querySelector("#fontSans").addEventListener("click", () => {
    state.serif = false;
    pBody.classList.add("sans");
    passCard.querySelector("#fontSans").classList.add("active");
    passCard.querySelector("#fontSerif").classList.remove("active");
    saveState();
  });

  pBody.querySelectorAll(".kw-inline").forEach((span) => {
    span.addEventListener("click", (e) => {
      e.stopPropagation();
      const kw = lesson.keyWords.find(
        (k) => k.en.toLowerCase() === span.dataset.kw.toLowerCase(),
      );
      if (kw) showPopover(kw, span);
    });
  });
  main.appendChild(passCard);

  // Flip Flashcards
  const fcCard = document.createElement("div");
  fcCard.className = "card";
  fcCard.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="card-title">فلش‌کارت واژگان کلیدی</h2>
            <p class="card-desc">برای دیدن معنی فارسی و توضیح کوتاه، روی هر کارت ضربه بزنید.</p>
          </div>
        </div>
        <div class="fc-grid">
          ${lesson.keyWords
            .map(
              (k) => `
      <div class="fc-card" tabindex="0">
        <div class="fc-inner">
          <div class="fc-face fc-front">${escapeHtml(k.en)}<small>tap to flip</small></div>
          <div class="fc-face fc-back">${escapeHtml(k.fa)}<small>${escapeHtml(k.hint)}</small></div>
        </div>
      </div>
    `,
            )
            .join("")}
        </div>
      `;
  fcCard.querySelectorAll(".fc-card").forEach((c) => {
    c.addEventListener("click", () => c.classList.toggle("flipped"));
  });
  main.appendChild(fcCard);
}
