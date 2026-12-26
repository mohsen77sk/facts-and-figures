/* =====================================================================
 4. UTILITIES (Toast, Theme, Speech)
 ===================================================================== */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2100);
}

function applyTheme() {
  const isDark = state.theme === "dark";
  if (isDark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  const themeMeta = document.getElementById("themeColorMeta");
  if (themeMeta) themeMeta.setAttribute("content", isDark ? "#10141a" : "#186a60");
  const appleMeta = document.getElementById("appleStatusBarMeta");
  if (appleMeta)
    appleMeta.setAttribute("content", isDark ? "black-translucent" : "default");
  document.getElementById("themeToggle").innerHTML = isDark
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

function speakText(text, rate = 1) {
  if (!("speechSynthesis" in window)) {
    showToast("مرورگر شما از خواندن صوتی پشتیبانی نمی‌کند");
    return;
  }
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-US";
  utt.rate = rate;
  window.speechSynthesis.speak(utt);
}

function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}

/* Highlight key words inside passage paragraph safely */
function highlightPassage(text, keyWords) {
  let result = escapeHtml(text);
  const sorted = [...keyWords].sort((a, b) => b.en.length - a.en.length);
  sorted.forEach((kw) => {
    const safe = kw.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\b(${safe})\\b`, "gi");
    result = result.replace(
      re,
      `<span class="kw-inline" data-kw="${escapeHtml(kw.en)}">$1</span>`,
    );
  });
  return result;
}
