// open instantly from the saved copy, then fetch any update for next time
self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || !url.startsWith(self.location.origin) || url.endsWith('.apk')) return;
  e.respondWith(caches.open('v2').then(async cache => {
    const saved = await cache.match(e.request, {ignoreSearch: true});
    const fresh = fetch(url, {cache: 'no-cache'}).then(r => {
      if (r.ok && !r.redirected) cache.put(e.request, r.clone());
      return r;
    });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  }));
});
