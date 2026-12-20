// 짐랭크 오프라인 캐시. 인터넷 주소(https)로 열었을 때만 동작한다.
// 파일을 바꾸면 VERSION 숫자를 올려야 휴대폰에 새 버전이 받아진다.
const VERSION = 'gymrank-20261220-112153';
// 📸 사진 확인용 AI 파일(약 13MB): 카메라를 처음 열 때만 받고, 앱 버전이 바뀌어도 다시 안 받는다.
// vendor/gym-eye.onnx, ort-*.* 를 새로 만들면 아래 숫자를 올린다.
const EYE = 'gymrank-eye-1', EYE_FILES = /\/vendor\/(gym-eye\.onnx|ort-wasm\.gz|ort-lite\.mjs)$/;
const FILES = [
  './', './index.html', './gym-logic.js', './gym-world.js', './char3d.js', './vendor/three-lite.js', './profile-logic.js', './manifest.webmanifest',
  './community-logic.js', './community-ui.js', './cloud.js', './firebase-config.js', './photo-logic.js', './photo-ui.js', './vendor/firebase-lite.js',
  './img/floor.png', './img/floor2.png', './img/dumbbell.png', './img/treadmill.png', './img/bench.png', './img/squat.png',
  './img/emoji-dumbbell.png', './img/emoji-scale.png', './img/icon-192.png', './img/icon-512.png',
  ...[0, 1, 2, 3, 4].map(r => `./img/avatar-${r}.png`),
  ...['bench', 'squat'].flatMap(k => [0, 1, 2, 3].map(r => `./img/rot/${k}-${r}-nobar.png`)),
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== EYE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// 먼저 저장해 둔 것을 보여 주고, 뒤에서 새 파일로 바꿔 둔다.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (EYE_FILES.test(url.pathname)) {
    e.respondWith(caches.open(EYE).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request);
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
