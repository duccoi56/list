/* Chạm PWA Service Worker v6.9.3 — Hardened Cache + iOS Safari Range Audio + Offline CDN */
const CACHE_VERSION = 'cham-pwa-v6.9.3';
const AUDIO_CACHE = 'cham-audio-v6.9.3';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/favicon.png'
];
const TRUSTED_CDN_HOSTS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'unpkg.com'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_VERSION && k !== AUDIO_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

async function serveAudioWithRange(req) {
  const cache = await caches.open(AUDIO_CACHE);
  const cacheKey = new Request(req.url, { method: 'GET' });
  const rangeHeader = req.headers.get('range');
  let cached = await cache.match(cacheKey);

  if (!cached) {
    try {
      const fullRes = await fetch(cacheKey);
      if (fullRes && fullRes.status === 200 && fullRes.type === 'basic') {
        await cache.put(cacheKey, fullRes.clone());
        cached = fullRes;
      } else {
        return fetch(req);
      }
    } catch (e) {
      return Response.error();
    }
  }

  if (!rangeHeader) return cached;

  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!match || (!match[1] && !match[2])) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }
  let start, end;
  if (!match[1] && match[2]) {
    // RFC 7233 suffix-byte-range-spec: bytes=-N (last N bytes)
    const suffix = parseInt(match[2], 10);
    if (isNaN(suffix) || suffix <= 0) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}` }
      });
    }
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = parseInt(match[1], 10);
    end = match[2] ? parseInt(match[2], 10) : total - 1;
  }
  if (isNaN(start) || start < 0) start = 0;
  if (isNaN(end) || end >= total) end = total - 1;
  if (start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }

  const sliced = buf.slice(start, end + 1);
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(sliced.byteLength),
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // On-demand cache-first with full HTTP 206 Range support for iOS Safari MP3 playback
  if (url.pathname.includes('/assets/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(serveAudioWithRange(req));
    return;
  }

  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isNav) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy)).catch(() => {}));
          }
          return res;
        })
        .catch(() =>
          caches.match('./index.html').then((hit) =>
            hit || new Response('<!doctype html><meta charset="utf-8"><title>Chạm — Ngoại tuyến</title><body style="font-family:sans-serif;padding:24px;text-align:center"><h2>Đang ngoại tuyến</h2><p>Vui lòng kết nối mạng và mở lại ứng dụng Chạm.</p></body>', {
              status: 503,
              headers: { 'Content-Type': 'text/html; charset=utf-8' }
            })
          )
        )
    );
    return;
  }

  const isTrustedCdn = TRUSTED_CDN_HOSTS.includes(url.hostname);
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          const canCache = res && (
            (res.status === 200 && (res.type === 'basic' || res.type === 'cors')) ||
            (isTrustedCdn && res.type === 'opaque')
          );
          if (canCache) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached || Response.error());
      if (cached) {
        event.waitUntil(net.catch(() => {}));
        return cached;
      }
      return net;
    })
  );
});
