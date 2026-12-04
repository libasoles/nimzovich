/* Service worker de «Mi sistema». Lo genera src/pwa/integracion.ts al terminar el build. */
const VERSION = '__VERSION__';
const BASE = '__BASE__';
const PRECACHE = __PRECACHE__;

const SHELL = `nimzovich-shell-${VERSION}`;
const RUNTIME = 'nimzovich-runtime';
const FUENTES = 'nimzovich-fuentes';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('nimzovich-shell-') && k !== SHELL).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

async function deRed(request, cacheName) {
  const response = await fetch(request);
  // Las fuentes de gstatic llegan opacas si no piden CORS: igual sirven.
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  }
  return response;
}

/** Páginas: primero la red, para ver siempre la última versión; sin conexión, la copia guardada. */
async function pagina(request) {
  try {
    return await deRed(request, RUNTIME);
  } catch {
    const guardada = await caches.match(request, { ignoreSearch: true });
    return guardada ?? (await caches.match(BASE)) ?? Response.error();
  }
}

/** Assets: la copia guardada al instante, y se refresca por detrás. */
async function asset(event, cacheName) {
  const { request } = event;
  const guardada = await caches.match(request);
  const red = deRed(request, cacheName).catch(() => undefined);
  if (guardada) {
    event.waitUntil(red);
    return guardada;
  }
  return (await red) ?? Response.error();
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(asset(event, FUENTES));
    return;
  }
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  // Los audios se piden por rangos y pesan mucho: van directo a la red.
  if (url.pathname.startsWith(`${BASE}audio/`) || request.headers.has('range')) return;

  if (request.mode === 'navigate') event.respondWith(pagina(request));
  else event.respondWith(asset(event, RUNTIME));
});
