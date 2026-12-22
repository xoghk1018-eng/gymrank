// 짐랭크 방문 알림 (앱이 꺼져 있어도 옴): 이 기기를 알림 서버(push-server/worker.mjs)에 알리고, 놀러 갔을 때 주인에게 알려 달라고 한다.
// 서버 주소와 공개 열쇠는 firebase-config.js 의 PUSH_CONFIG (null 이면 스위치가 안 보임). 알림을 띄우는 일은 sw.js
// 이 기기에만 저장: gymrank-push = {uid, sent: 서버에 마지막으로 알린 시각}
(function () {
  const KEY = 'gymrank-push', WEEK = 7 * 864e5, WAIT = 30 * 60e3;
  let D = null, busy = false, syncing = null; // D: mount 때 받은 것 {$, me, sound}
  const told = new Map(); // 놀러 갔다고 알린 체육관 → 시각
  const cfg = () => self.PUSH_CONFIG, me = () => (self.Cloud?.ready ? D.me() : null);
  const api = () => 'serviceWorker' in navigator && 'PushManager' in self && 'Notification' in self;
  const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const kind = () => {
    const m = me();
    return self.SettingsLogic.pushKind({ server: !!cfg(), me: !!m, verified: !!m?.verified, api: api(), perm: api() ? Notification.permission : '', mine: !!m && saved().uid === m.uid,
      ua: navigator.userAgent, touch: navigator.maxTouchPoints, standalone: matchMedia('(display-mode: standalone)').matches || !!navigator.standalone });
  };
  const TEXT = {
    mail: ['이메일 인증을 마치면 켤 수 있어요.'],
    home: ['아이폰·아이패드는 짐랭크를 홈 화면에 추가한 뒤, 홈 화면의 짐랭크에서 켤 수 있어요. (사파리 공유 단추 → 홈 화면에 추가)'],
    no: ['이 브라우저에서는 알림을 받을 수 없어요. 크롬이나 삼성 인터넷으로 열어 주세요.'],
    deny: ['알림이 막혀 있어요. 휴대폰 설정에서 짐랭크(또는 브라우저) 알림을 허용한 뒤 다시 열어 주세요.'],
    off: ['누가 내 체육관에 놀러 오면 앱이 꺼져 있어도 휴대폰으로 알려 드려요.', '🔔 방문 알림 켜기'],
    on: ['켜져 있어요. 같은 사람은 30분에 한 번만 알려 드려요.', '🔕 방문 알림 끄기'],
  };
  const TEST_BTN = '📨 시험 알림 보내기';
  function draw(msg) {
    if (!D) return;
    const k = kind(), t = TEXT[k], b = D.$('pushBtn');
    D.$('pushCard').hidden = !t; if (!t) return;
    D.$('pushTxt').textContent = msg || t[0]; b.hidden = !t[1]; b.textContent = busy ? '잠시만요…' : t[1] || ''; b.disabled = busy;
    const n = D.$('pushTest'); n.hidden = k !== 'on'; n.disabled = busy; n.textContent = TEST_BTN;
  }
  async function call(path, body) {
    const r = await fetch(cfg().url + path, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + await Cloud.token() }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw Object.assign(Error('push ' + r.status), { status: r.status });
    return r.json();
  }
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  // 이 기기의 알림 주소. 서버 열쇠가 바뀌었으면 새로 만든다
  async function subscribe() {
    const pm = (await navigator.serviceWorker.ready).pushManager, key = bytes(cfg().key);
    let s = await pm.getSubscription();
    if (s && s.options.applicationServerKey && String(new Uint8Array(s.options.applicationServerKey)) !== String(key)) { await s.unsubscribe(); s = null; }
    return s || pm.subscribe({ userVisibleOnly: true, applicationServerKey: key });
  }
  async function register(uid) {
    const { endpoint, keys } = (await subscribe()).toJSON();
    await call('/sub', { endpoint, keys });
    localStorage.setItem(KEY, JSON.stringify({ uid, sent: Date.now(), endpoint }));
  }
  // 끄기: 서버에 못 알려도 이 기기의 주소를 없애므로 알림은 안 온다
  async function drop() {
    localStorage.removeItem(KEY);
    if (!api()) return;
    const s = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription(); if (!s) return;
    await Promise.all([me() ? call('/unsub', { endpoint: s.endpoint }).catch(() => {}) : null, s.unsubscribe()]);
  }
  async function tap() {
    const k = kind(), uid = me()?.uid; if (busy || (k !== 'on' && k !== 'off')) return;
    busy = true; draw(); let msg = '';
    try {
      if (k === 'on') await drop();
      else if (await Notification.requestPermission() === 'granted') { // 아이폰은 단추를 누른 바로 그때만 물어볼 수 있음
        await register(uid);
        if (me()?.uid !== uid) await drop(); else D.sound('level');
      }
    } catch (e) { msg = k === 'on' ? '' : '알림을 켜지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'; }
    busy = false; draw(msg);
  }
  // 시험 알림: 10초 뒤에 이 계정의 기기로 (그 사이 앱을 끄고 기다려 봄)
  async function trial() {
    if (busy || kind() !== 'on') return;
    busy = true; draw('보내는 중…'); let msg;
    try {
      if (!(await call('/test', {})).devices) { await register(me().uid); await call('/test', {}); } // 서버가 이 기기를 잊었으면 다시 알림
      msg = '10초 뒤에 시험 알림이 와요. 지금 짐랭크를 끄고 기다려 보세요!';
    } catch (e) { msg = e.status === 429 ? '방금 보냈어요. 1분 뒤에 다시 눌러 주세요.' : '시험 알림을 보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'; }
    busy = false; draw(msg);
  }
  // 켜질 때마다: 다른 계정으로 바뀌었으면 끄고, 주소가 바뀌었거나 일주일이 지났으면 서버에 다시 알린다
  async function sync() {
    if (!D) return;
    draw();
    const m = me(), s = saved(); if (!m || !s.uid || !cfg() || busy || syncing || !api()) return;
    syncing = (async () => {
      if (s.uid !== m.uid) await drop();
      else if (m.verified && Notification.permission === 'granted') {
        const now = await subscribe();
        if (now.endpoint !== s.endpoint || Date.now() - s.sent > WEEK) await register(m.uid);
      }
    })().catch(() => {}).finally(() => { syncing = null; draw(); });
    await syncing;
  }
  // 로그아웃 전에 (로그아웃한 뒤에는 서버에 못 알림). 인터넷이 느리면 2초만 기다림
  const bye = () => Promise.race([drop().catch(() => {}), new Promise(ok => setTimeout(ok, 2000))]);
  // 놀러 왔어요 (주인이 자리에 없을 때만 room-chat.js 가 부름)
  async function visited(host) {
    if (!cfg() || Date.now() - (told.get(host) || 0) < WAIT) return;
    told.set(host, Date.now());
    try { await call('/visit', { host }); } catch (e) { told.delete(host); }
  }
  function mount(deps) { D = deps; D.$('pushBtn').addEventListener('click', tap); D.$('pushTest').addEventListener('click', trial); sync(); }
  self.Push = { mount, sync, bye, visited };
})();
