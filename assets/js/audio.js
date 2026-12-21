/* Audio Engine State */
const audioEl = new Audio();
audioEl.preload = "metadata";
let audioMode = "mp3"; // "mp3" | "tts"
let audioIsPlaying = false;
let audioSrcLessonKey = null;

function stopAllAudio() {
  try {
    audioEl.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (e) {}
  audioIsPlaying = false;
}

/* =====================================================================
 6. AUDIO PLAYER (MP3 + Graceful Browser SpeechSynthesis Fallback)
 ===================================================================== */
function setupLessonAudio(lesson) {
  const key = `${state.activeUnit}:${lesson.id}`;
  if (audioSrcLessonKey !== key) {
    stopAllAudio();
    audioSrcLessonKey = key;
    audioMode = "mp3";
    audioEl.src = lesson.audioFile;
    audioEl.playbackRate = state.speed;
    audioEl.load();
  }
}

function renderAudioBar(lesson) {
  setupLessonAudio(lesson);
  const audioName = lesson.audioFile
    ? lesson.audioFile.split("/").pop()
    : `unit-l${lesson.num}.mp3`;
  const card = document.createElement("div");
  card.className = "audio-card";
  card.innerHTML = `
        <div class="audio-top">
          <div class="audio-controls">
            <button type="button" class="play-btn" id="apPlayBtn" aria-label="Play / Pause">
              <svg id="apIcon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </button>
            <button type="button" class="seek-btn" id="apBackBtn">-10s</button>
            <button type="button" class="seek-btn" id="apFwdBtn">+10s</button>
          </div>
          <div class="speed-group" role="group" aria-label="Playback speed">
            ${[0.75, 1, 1.25, 1.5].map((r) => `<button type="button" class="speed-btn ${state.speed === r ? "active" : ""}" data-rate="${r}">${r}x</button>`).join("")}
          </div>
        </div>
        <div class="scrub-row">
          <span class="time-label" id="apCur">0:00</span>
          <input type="range" class="scrub-slider" id="apScrub" min="0" max="100" value="0" />
          <span class="time-label" id="apDur">0:00</span>
        </div>
        <div class="audio-note" id="apNote">
          در حال استفاده از فایل <code>${escapeHtml(lesson.audioFile)}</code>
        </div>
      `;

  const playBtn = card.querySelector("#apPlayBtn");
  const icon = card.querySelector("#apIcon");
  const scrub = card.querySelector("#apScrub");
  const curLbl = card.querySelector("#apCur");
  const durLbl = card.querySelector("#apDur");
  const note = card.querySelector("#apNote");

  function updateIcon() {
    icon.innerHTML = audioIsPlaying
      ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
      : `<polygon points="6 4 20 12 6 20 6 4"/>`;
  }

  function switchToTts() {
    audioMode = "tts";
    note.innerHTML = `⚠️ فایل صوتی محلی یافت نشد — حالت <strong>Read Aloud (مرورگر)</strong> فعال شد. پس از قرار دادن <code>${escapeHtml(audioName)}</code> در <code>assets/audio/</code> خودکار پخش می‌شود.`;
    card.querySelector("#apBackBtn").style.display = "none";
    card.querySelector("#apFwdBtn").style.display = "none";
    scrub.style.display = "none";
    curLbl.style.display = "none";
    durLbl.style.display = "none";
  }

  audioEl.onerror = switchToTts;
  audioEl.onloadedmetadata = () => {
    if (audioMode === "mp3")
      durLbl.textContent = formatTime(audioEl.duration);
  };
  audioEl.ontimeupdate = () => {
    if (audioMode === "mp3" && audioEl.duration) {
      scrub.value = (audioEl.currentTime / audioEl.duration) * 100;
      curLbl.textContent = formatTime(audioEl.currentTime);
    }
  };
  audioEl.onended = () => {
    audioIsPlaying = false;
    updateIcon();
  };

  if (audioEl.error || audioMode === "tts") switchToTts();

  playBtn.addEventListener("click", () => {
    if (audioMode === "mp3") {
      if (audioEl.paused) {
        audioEl.playbackRate = state.speed;
        audioEl
          .play()
          .then(() => {
            audioIsPlaying = true;
            updateIcon();
          })
          .catch(() => {
            switchToTts();
          });
      } else {
        audioEl.pause();
        audioIsPlaying = false;
        updateIcon();
      }
    } else {
      if (!("speechSynthesis" in window)) {
        showToast("مرورگر شما از Read Aloud پشتیبانی نمی‌کند");
        return;
      }
      if (audioIsPlaying) {
        window.speechSynthesis.cancel();
        audioIsPlaying = false;
        updateIcon();
      } else {
        const fullText = lesson.passage.join(" ");
        const utt = new SpeechSynthesisUtterance(fullText);
        utt.lang = "en-US";
        utt.rate = state.speed;
        utt.onend = () => {
          audioIsPlaying = false;
          updateIcon();
        };
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utt);
        audioIsPlaying = true;
        updateIcon();
      }
    }
  });

  card.querySelector("#apBackBtn").addEventListener("click", () => {
    audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
  });
  card.querySelector("#apFwdBtn").addEventListener("click", () => {
    audioEl.currentTime = Math.min(
      audioEl.duration || 0,
      audioEl.currentTime + 10,
    );
  });
  scrub.addEventListener("input", () => {
    if (audioEl.duration)
      audioEl.currentTime = (scrub.value / 100) * audioEl.duration;
  });
  card.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speed = parseFloat(btn.dataset.rate);
      audioEl.playbackRate = state.speed;
      saveState();
      card
        .querySelectorAll(".speed-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  return card;
}
