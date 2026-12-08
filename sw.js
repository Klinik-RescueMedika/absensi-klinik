/* Service worker: membuat aplikasi dapat dipasang dan cangkangnya tetap terbuka saat sinyal buruk.
 * Data absensi TIDAK pernah disimpan atau dilayani dari cache: semua permintaan ke server Apps Script
 * (lintas asal) dibiarkan langsung ke jaringan.
 * Naikkan VERSI_CACHE setiap kali berkas aplikasi diperbarui. */
var VERSI_CACHE = 'absensi-klinik-v1.0.0';
var BERKAS_INTI = ['./', './index.html', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/logo-app.png', './icons/favicon-32.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI_CACHE).then(function (c) { return c.addAll(BERKAS_INTI); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nama) {
    return Promise.all(nama.filter(function (n) { return n !== VERSI_CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return; // server Apps Script: langsung ke jaringan
  e.respondWith(
    fetch(r).then(function (res) {
      if (res && res.ok) { var salinan = res.clone(); caches.open(VERSI_CACHE).then(function (c) { c.put(r, salinan); }); }
      return res;
    }).catch(function () {
      return caches.match(r).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()); });
    })
  );
});
