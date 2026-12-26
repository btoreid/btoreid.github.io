// Forge Games har flyttet. Rydder bort den gamle appen fra mellomlageret; lagret fremgang (localStorage) blir liggende til index.html har sendt den videre.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.registration.unregister())));
