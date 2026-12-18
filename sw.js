// 짐랭크 오프라인 캐시. 인터넷 주소(https)로 열었을 때만 동작한다.
// 파일을 바꾸면 VERSION 숫자를 올려야 휴대폰에 새 버전이 받아진다.
const VERSION = 'gymrank-20261218-164404';
const FILES = [
  './', './index.html', './gym-logic.js', './profile-logic.js', './manifest.webmanifest',
  './img/floor.png', './img/floor2.png', './img/dumbbell.png', './img/treadmill.png', './img/bench.png', './img/squat.png',
  './img/emoji-dumbbell.png', './img/emoji-scale.png', './img/icon-192.png', './img/icon-512.png',
  ...[0, 1, 2, 3, 4].map(r => `./img/avatar-${r}.png`),
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// 먼저 저장해 둔 것을 보여 주고, 뒤에서 새 파일로 바꿔 둔다.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request);
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
