// 짐랭크 오프라인 캐시. 인터넷 주소(https)로 열었을 때만 동작한다.
// 파일을 바꾸면 VERSION 숫자를 올려야 휴대폰에 새 버전이 받아진다.
const VERSION = 'gymrank-20270102-053523';
// 📸 사진 확인용 AI 파일(약 13MB): 카메라를 처음 열 때만 받고, 앱 버전이 바뀌어도 다시 안 받는다.
// vendor/gym-eye.onnx, ort-*.* 를 새로 만들면 아래 숫자를 올린다.
const EYE = 'gymrank-eye-1', EYE_FILES = /\/vendor\/(gym-eye\.onnx|ort-wasm\.gz|ort-lite\.mjs)$/;
// 사실적인 캐릭터 재료(human 폴더): 쓰는 것만 받아 두고, 앱 버전이 바뀌어도 다시 안 받는다. 파일을 새로 만들면 숫자를 올린다.
const HUMAN = 'gymrank-human-10', HUMAN_FILES = /\/human\/[\w-]+\.(bin\.gz|webp)$/;
const FILES = [
  './', './index.html', './level-quest.js?v=20270102-053523', './gym-logic.js?v=20270102-053523', './gym-room.js?v=20270102-053523', './gym-world.js?v=20270102-053523', './gym-life.js?v=20270102-053523', './gym-bgm.js?v=20270102-053523', './gym-coach.js?v=20270102-053523', './tour.js?v=20270102-053523', './char3d.js?v=20270102-053523', './human3d.js?v=20270102-053523', './gear-shapes.js?v=20270102-053523', './vendor/three-lite.js', './profile-logic.js?v=20270102-053523', './manifest.webmanifest',
  './community-logic.js?v=20270102-053523', './community-ui.js?v=20270102-053523', './board-ui.js?v=20270102-053523', './grow-ui.js?v=20270102-053523', './cloud.js?v=20270102-053523', './firebase-config.js?v=20270102-053523', './picker.js?v=20270102-053523', './photo-logic.js?v=20270102-053523', './photo-ui.js?v=20270102-053523', './pic-ui.js?v=20270102-053523', './record-logic.js?v=20270102-053523', './record-ui.js?v=20270102-053523', './settings-logic.js?v=20270102-053523', './admin-ui.js?v=20270102-053523', './room-chat.js?v=20270102-053523', './who-card.js?v=20270102-053523', './gym-sync.js?v=20270102-053523', './online-logic.js?v=20270102-053523', './online.js?v=20270102-053523', './push.js?v=20270102-053523', './mini-logic.js?v=20270102-053523', './mini-game.js?v=20270102-053523', './news.js?v=20270102-053523', './season-logic.js?v=20270102-053523', './season-ui.js?v=20270102-053523', './vendor/firebase-lite.js',
  './img/coach-hi.webp', './img/coach-tip.webp', './img/coach-good.webp', './img/coach-jun-hi.webp', './img/coach-mia-hi.webp', './img/coach-rose-hi.webp', './img/floor.png', './img/floor2.png', './img/title.webp', './img/trophy.webp', './img/trophy-spin.webp', './img/hall.webp', './img/league-1.webp', './img/league-2.webp', './img/league-3.webp', './img/lift.webp',
  './img/food-creatine.webp', './img/food-protein.webp', './img/food-creatine-s.webp', './img/food-protein-s.webp', './img/emoji-dumbbell.png', './img/emoji-scale.png', './img/app-192.png', './img/app-512.png', './img/app-mask-512.png', './img/tier-0.webp', './img/tier-2.webp', './img/tier-3.webp', './img/tier-4.webp',
  ...[0, 1, 2, 3, 4].map(r => `./img/avatar-${r}.png`),
  // 기구 그림은 많아서(440장) 상점 첫 그림만 미리 받고, 내가 놓은 기구 그림은 쓰는 대로 담는다 (gym-world.js 의 warm)
  ...['bench', 'chestpress', 'pullup', 'latpull', 'deadlift', 'squat', 'legpress', 'dumbbell', 'shoulder', 'bike', 'treadmill', 'rower', 'water'].map(k => `./img/rot/${k}-1-0.webp`),
];

// 브라우저가 따로 기억한 예전 파일이 새 파일과 섞이면 앱이 멈출 수 있어서, 늘 서버에서 새로 받거나 바뀌었는지 묻는다.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== EYE && k !== HUMAN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// 방문 알림 (push-server/worker.mjs 가 보냄). 아이폰은 알림을 안 띄우면 허용이 취소되므로 무슨 일이 있어도 띄운다
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json() || {}; } catch (x) {}
  const test = d.t === 'test';
  e.waitUntil(self.registration.showNotification('짐랭크', { body: test ? '🔔 시험 알림이에요. 방문 알림이 잘 와요!' : `🏋️ ${d.name || '친구'}님이 내 체육관에 놀러 왔어요!`, icon: './img/app-192.png', tag: test ? 'test' : 'visit-' + (d.name || ''), renotify: true, lang: 'ko' }));
});
// 알림을 누르면 체육관으로: 이미 열려 있으면 그 화면을, 아니면 새로 연다
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => {
    if (!l.length) return self.clients.openWindow('./index.html#gym');
    l[0].postMessage('go-gym'); return l[0].focus();
  }));
});

// 먼저 저장해 둔 것을 보여 주고, 뒤에서 새 파일로 바꿔 둔다.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/version.json')) return;
  const keep = EYE_FILES.test(url.pathname) ? EYE : HUMAN_FILES.test(url.pathname) ? HUMAN : '';
  if (keep) {
    e.respondWith(caches.open(keep).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request);
    const fresh = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
