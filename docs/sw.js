// Delfino ist nach https://elitepole92.github.io/Games/delfino/ umgezogen.
// Dieser Service Worker raeumt die alte Ablage weg, meldet sich ab und laedt offene Fenster neu (-> Weiterleitung).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.navigate(c.url);
  })());
});
self.addEventListener('message', (e) => {   // alte Seite fragt nach Updates: "neue Version" melden, Antippen laedt die Weiterleitung
  if (e.data === 'check' && e.source) e.source.postMessage({ type: 'update', version: 'neue Adresse' });
});
