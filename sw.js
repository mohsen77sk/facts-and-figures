const SHELL_CACHE = "ff-studio-shell-v1";
const FONT_CACHE = "ff-studio-fonts-v1";
const AUDIO_CACHE = "ff-studio-audio-v1";
const ACTIVE_CACHES = new Set([SHELL_CACHE, FONT_CACHE, AUDIO_CACHE]);

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/styles.css",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/js/unit-1.js",
  "./assets/js/unit-2.js",
  "./assets/js/unit-3.js",
  "./assets/js/unit-4.js",
  "./assets/js/unit-5.js",
  "./assets/js/unit-6.js",
  "./assets/js/unit-7.js",
  "./assets/js/state.js",
  "./assets/js/utils.js",
  "./assets/js/navigation.js",
  "./assets/js/audio.js",
  "./assets/js/reading.js",
  "./assets/js/vocabulary.js",
  "./assets/js/comprehension.js",
  "./assets/js/questions.js",
  "./assets/js/bonus.js",
  "./assets/js/app.js",
  "./assets/js/pwa.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.has(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function createRangeResponse(request, cachedResponse) {
  const rangeHeader = request.headers.get("range");
  if (!rangeHeader) return cachedResponse;

  const buffer = await cachedResponse.arrayBuffer();
  const total = buffer.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) return cachedResponse;

  let start;
  let end;
  if (match[1] === "" && match[2] !== "") {
    const suffixLength = parseInt(match[2], 10);
    start = Math.max(0, total - suffixLength);
    end = total - 1;
  } else {
    start = parseInt(match[1], 10);
    end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
  }

  if (isNaN(start) || isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${total}` },
    });
  }

  return new Response(buffer.slice(start, end + 1), {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": cachedResponse.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

async function handleAudio(request) {
  const cache = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(request.url);
  if (cached) {
    return createRangeResponse(request, cached);
  }
  return fetch(request);
}

async function handleFonts(request) {
  const cache = await caches.open(FONT_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response && (response.ok || response.type === "opaque")) {
    cache.put(request, response.clone());
  }
  return response;
}

async function handleNavigation(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put("./index.html", response.clone());
    }
    return response;
  } catch (err) {
    return (
      (await cache.match("./index.html")) ||
      (await cache.match("./")) ||
      Response.error()
    );
  }
}

async function handleShellAsset(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Cache Google Fonts stylesheets & woff2 files for offline typography
  if (
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com"
  ) {
    event.respondWith(handleFonts(request));
    return;
  }

  // Only handle same-origin requests below this point
  if (url.origin !== self.location.origin) return;

  // Audio MP3 files: serve cached with Range support, otherwise stream from network
  if (url.pathname.includes("/assets/audio/") && url.pathname.endsWith(".mp3")) {
    event.respondWith(handleAudio(request));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  event.respondWith(handleShellAsset(request));
});
