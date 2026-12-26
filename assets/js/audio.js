/* Audio Engine State */
const audioEl = new Audio();
audioEl.preload = "metadata";
let audioMode = "mp3"; // "mp3" | "tts"
let audioIsPlaying = false;
let audioSrcLessonKey = null;
let pendingSeekTime = null;
let pendingScrubRatio = null;
let waitingForMetadataSeek = false;
let isScrubbing = false;
let scrubResetTimer = null;
let statusNoteTimer = null;

function clearAudioTimers() {
  clearTimeout(scrubResetTimer);
  clearTimeout(statusNoteTimer);
  scrubResetTimer = null;
  statusNoteTimer = null;
}

function hasValidAudioDuration() {
  return Number.isFinite(audioEl.duration) && audioEl.duration > 0;
}

function stopAllAudio() {
  clearAudioTimers();
  try {
    audioEl.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (e) {}
  audioIsPlaying = false;
  isScrubbing = false;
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
    pendingSeekTime = null;
    pendingScrubRatio = null;
    waitingForMetadataSeek = false;
    audioEl.defaultPlaybackRate = state.speed;
    audioEl.src = lesson.audioFile;
    audioEl.load();
    audioEl.playbackRate = state.speed;
  }
}

function renderAudioBar(lesson) {
  setupLessonAudio(lesson);
  const audioName = lesson.audioFile
    ? lesson.audioFile.split("/").pop()
    : `unit-l${lesson.num}.mp3`;
  const defaultNoteHtml = `در حال استفاده از فایل <code>${escapeHtml(lesson.audioFile)}</code>`;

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
          <input type="range" class="scrub-slider" id="apScrub" min="0" max="100" step="0.1" value="0" aria-label="Seek audio" />
          <span class="time-label" id="apDur">0:00</span>
        </div>
        <div class="audio-note" id="apNote">
          ${defaultNoteHtml}
        </div>
      `;

  const playBtn = card.querySelector("#apPlayBtn");
  const backBtn = card.querySelector("#apBackBtn");
  const fwdBtn = card.querySelector("#apFwdBtn");
  const icon = card.querySelector("#apIcon");
  const scrub = card.querySelector("#apScrub");
  const curLbl = card.querySelector("#apCur");
  const durLbl = card.querySelector("#apDur");
  const note = card.querySelector("#apNote");

  function setStatusNote(msg) {
    if (audioMode !== "mp3") return;
    note.classList.add("is-status");
    note.textContent = msg;
  }

  function resetNote() {
    if (audioMode !== "mp3") return;
    note.classList.remove("is-status");
    note.innerHTML = defaultNoteHtml;
  }

  function scheduleStatusNote(msg) {
    clearTimeout(statusNoteTimer);
    statusNoteTimer = setTimeout(() => {
      if (audioMode === "mp3") setStatusNote(msg);
    }, 250);
  }

  function updateIcon() {
    icon.innerHTML = audioIsPlaying
      ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
      : `<polygon points="6 4 20 12 6 20 6 4"/>`;
  }

  function syncPlayerUI() {
    if (audioMode !== "mp3") {
      updateIcon();
      return;
    }

    audioIsPlaying = !audioEl.paused && !audioEl.ended;
    updateIcon();

    const validDuration = hasValidAudioDuration();
    durLbl.textContent = validDuration ? formatTime(audioEl.duration) : "0:00";

    if (isScrubbing) return;

    const displayTime =
      pendingSeekTime !== null
        ? pendingSeekTime
        : Number.isFinite(audioEl.currentTime)
          ? audioEl.currentTime
          : 0;

    curLbl.textContent = formatTime(displayTime);
    if (validDuration) {
      scrub.value = Math.max(
        0,
        Math.min(100, (displayTime / audioEl.duration) * 100),
      );
    } else if (pendingScrubRatio !== null) {
      scrub.value = Math.max(0, Math.min(100, pendingScrubRatio * 100));
    } else {
      scrub.value = 0;
    }
  }

  function switchToTts() {
    clearAudioTimers();
    audioMode = "tts";
    pendingSeekTime = null;
    pendingScrubRatio = null;
    waitingForMetadataSeek = false;
    note.classList.remove("is-status");
    note.innerHTML = `⚠️ فایل صوتی محلی یافت نشد — حالت <strong>Read Aloud (مرورگر)</strong> فعال شد. پس از قرار دادن <code>${escapeHtml(audioName)}</code> در <code>assets/audio/</code> خودکار پخش می‌شود.`;
    backBtn.style.display = "none";
    fwdBtn.style.display = "none";
    scrub.style.display = "none";
    curLbl.style.display = "none";
    durLbl.style.display = "none";
  }

  function applySeek(targetTime) {
    if (audioMode !== "mp3") return;
    const safeTarget = Math.max(0, Number.isFinite(targetTime) ? targetTime : 0);

    if (!hasValidAudioDuration() || audioEl.readyState < 1) {
      pendingSeekTime = safeTarget;
      pendingScrubRatio = null;
      waitingForMetadataSeek = true;
      curLbl.textContent = formatTime(safeTarget);
      setStatusNote("در حال بارگذاری فایل صوتی برای تغییر زمان...");
      if (audioEl.networkState === 0) {
        audioEl.load();
      }
      return;
    }

    const clamped = Math.min(audioEl.duration, safeTarget);
    pendingSeekTime = clamped;
    pendingScrubRatio = null;
    waitingForMetadataSeek = false;

    curLbl.textContent = formatTime(clamped);
    scrub.value = (clamped / audioEl.duration) * 100;

    try {
      audioEl.currentTime = clamped;
    } catch (e) {
      waitingForMetadataSeek = true;
      setStatusNote("در حال آماده شدن فایل صوتی...");
    }
  }

  function seekBy(delta) {
    if (audioMode !== "mp3") return;
    const baseTime =
      pendingSeekTime !== null
        ? pendingSeekTime
        : Number.isFinite(audioEl.currentTime)
          ? audioEl.currentTime
          : 0;
    applySeek(baseTime + delta);
  }

  function flushPendingMetadataSeek() {
    if (audioMode !== "mp3" || !waitingForMetadataSeek) return;
    if (!hasValidAudioDuration() || audioEl.readyState < 1) return;

    const target =
      pendingScrubRatio !== null
        ? pendingScrubRatio * audioEl.duration
        : pendingSeekTime;

    waitingForMetadataSeek = false;
    pendingScrubRatio = null;
    if (target !== null) applySeek(target);
  }

  function commitScrub() {
    clearTimeout(scrubResetTimer);
    scrubResetTimer = null;
    const pct = parseFloat(scrub.value);
    isScrubbing = false;
    if (!Number.isFinite(pct) || audioMode !== "mp3") return;

    if (hasValidAudioDuration() && audioEl.readyState >= 1) {
      applySeek((pct / 100) * audioEl.duration);
    } else {
      pendingScrubRatio = Math.max(0, Math.min(1, pct / 100));
      pendingSeekTime = null;
      waitingForMetadataSeek = true;
      setStatusNote("در حال بارگذاری فایل صوتی برای تغییر زمان...");
      if (audioEl.networkState === 0) {
        audioEl.load();
      }
    }
  }

  audioEl.onerror = () => {
    clearAudioTimers();
    if (audioEl.error) switchToTts();
  };

  audioEl.onloadedmetadata = () => {
    if (audioMode !== "mp3") return;
    audioEl.defaultPlaybackRate = state.speed;
    audioEl.playbackRate = state.speed;
    flushPendingMetadataSeek();
    syncPlayerUI();
  };

  audioEl.ondurationchange = () => {
    if (audioMode !== "mp3") return;
    flushPendingMetadataSeek();
    syncPlayerUI();
  };

  audioEl.ontimeupdate = () => {
    if (audioMode !== "mp3" || isScrubbing) return;
    syncPlayerUI();
  };

  audioEl.onplay = () => {
    if (audioMode !== "mp3") return;
    audioIsPlaying = true;
    updateIcon();
  };

  audioEl.onpause = () => {
    if (audioMode !== "mp3") return;
    clearTimeout(statusNoteTimer);
    audioIsPlaying = false;
    updateIcon();
  };

  audioEl.onseeking = () => {
    if (audioMode !== "mp3") return;
    const label =
      pendingSeekTime !== null
        ? formatTime(pendingSeekTime)
        : formatTime(audioEl.currentTime);
    scheduleStatusNote(`در حال رفتن به ${label}...`);
  };

  audioEl.onseeked = () => {
    if (audioMode !== "mp3") return;
    clearTimeout(statusNoteTimer);

    let showBufferedHint = false;
    if (!audioEl.seeking) {
      const target = pendingSeekTime;
      pendingSeekTime = null;
      if (
        target !== null &&
        hasValidAudioDuration() &&
        Math.abs(audioEl.currentTime - target) > 2 &&
        audioEl.seekable &&
        audioEl.seekable.length > 0
      ) {
        const maxSeek = audioEl.seekable.end(audioEl.seekable.length - 1);
        if (target > maxSeek + 1) showBufferedHint = true;
      }
    }

    if (showBufferedHint) {
      setStatusNote(
        "این بخش هنوز دانلود نشده است؛ کمی صبر کنید تا دریافت شود و دوباره جلو بزنید.",
      );
    } else {
      resetNote();
    }
    syncPlayerUI();
  };

  audioEl.onwaiting = () => {
    if (audioMode !== "mp3" || audioEl.paused) return;
    scheduleStatusNote("در حال بارگذاری صدا...");
  };

  audioEl.oncanplay = () => {
    if (audioMode !== "mp3") return;
    clearTimeout(statusNoteTimer);
    if (!audioEl.seeking) resetNote();
    syncPlayerUI();
  };

  audioEl.onplaying = () => {
    if (audioMode !== "mp3") return;
    clearTimeout(statusNoteTimer);
    resetNote();
    audioIsPlaying = true;
    updateIcon();
  };

  audioEl.onended = () => {
    clearTimeout(statusNoteTimer);
    pendingSeekTime = null;
    audioIsPlaying = false;
    updateIcon();
    resetNote();
  };

  if (audioEl.error || audioMode === "tts") {
    switchToTts();
  } else {
    syncPlayerUI();
  }

  playBtn.addEventListener("click", () => {
    if (audioMode === "mp3") {
      if (audioEl.paused) {
        if (audioEl.error) {
          switchToTts();
          return;
        }
        audioEl.defaultPlaybackRate = state.speed;
        audioEl.playbackRate = state.speed;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              audioIsPlaying = true;
              updateIcon();
            })
            .catch((err) => {
              const name = err && err.name;
              if (name === "AbortError") {
                syncPlayerUI();
                return;
              }
              if (name === "NotAllowedError") {
                audioIsPlaying = false;
                updateIcon();
                showToast("برای پخش صدا دوباره روی دکمه پخش بزنید");
                return;
              }
              if (audioEl.error || name === "NotSupportedError") {
                switchToTts();
                return;
              }
              audioIsPlaying = false;
              updateIcon();
              setStatusNote(
                "در پخش صدا خطای موقت رخ داد؛ اینترنت را بررسی کرده و دوباره پخش کنید.",
              );
            });
        }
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

  backBtn.addEventListener("click", () => seekBy(-10));
  fwdBtn.addEventListener("click", () => seekBy(10));

  scrub.addEventListener("pointerdown", () => {
    clearTimeout(scrubResetTimer);
    isScrubbing = true;
  });

  scrub.addEventListener("input", () => {
    clearTimeout(scrubResetTimer);
    isScrubbing = true;
    const pct = parseFloat(scrub.value);
    if (hasValidAudioDuration() && Number.isFinite(pct)) {
      curLbl.textContent = formatTime((pct / 100) * audioEl.duration);
    }
  });

  scrub.addEventListener("change", commitScrub);

  scrub.addEventListener("pointerup", () => {
    clearTimeout(scrubResetTimer);
    scrubResetTimer = setTimeout(() => {
      if (isScrubbing) {
        isScrubbing = false;
        syncPlayerUI();
      }
    }, 80);
  });

  scrub.addEventListener("pointercancel", () => {
    clearTimeout(scrubResetTimer);
    isScrubbing = false;
    syncPlayerUI();
  });

  card.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speed = parseFloat(btn.dataset.rate);
      audioEl.defaultPlaybackRate = state.speed;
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
