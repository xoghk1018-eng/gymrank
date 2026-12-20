// 짐랭크 온라인 표시: 앱을 보고 있는 동안 온라인으로 알리고, 친구가 접속하면 화면 위에 알린다. 규칙은 online-logic.js, 막는 일은 firestore.rules
// 앱이 꺼져 있을 때 오는 휴대폰 알림은 아니다 (그건 유료 서버가 있어야 함)
(function () {
  const O = self.OnlineLogic, BEAT = 2 * 60e3, TICK = 30e3, SHOW = 6000;
  let D = null;                 // mount 때 받은 것: {$, me, name, face, visit, sound, changed}
  let uid = null, beatAt = 0;   // 온라인으로 알리고 있는 나
  let pals = new Map();         // 친구 uid → {stop, at, s: OnlineLogic.see 의 결과}
  let queue = [], now = null, timer = 0; // queue: [{uid, text, label, go}]

  function mount(deps) {
    D = deps;
    D.$('onBar').addEventListener('click', e => { const go = e.target.closest('[data-on=go]'), q = now; if (go || e.target.closest('[data-on=x]')) next(); if (go && q) q.go(); });
    document.addEventListener('visibilitychange', sync);
    addEventListener('pagehide', off); addEventListener('pageshow', sync);
    setInterval(() => { for (const [u, p] of pals) if (p.s) look(u, p); sync(); }, TICK);
    sync();
  }
  const off = () => { const u = uid; uid = null; return u ? Cloud.setOffline(u).catch(() => {}) : null; };
  // 앱을 보고 있고 로그인·이메일 인증이 됐을 때만 온라인
  function sync() {
    if (!D) return;
    const m = self.Cloud?.ready ? D.me() : null, want = m && m.verified && !m.banned && !document.hidden ? m.uid : null;
    if (uid && uid !== want) off();
    if (!want || (uid === want && Date.now() - beatAt < BEAT)) return;
    uid = want; beatAt = Date.now();
    Cloud.setOnline(uid).catch(() => { beatAt = 0; }); // 다음 확인 때 다시
  }
  // 로그아웃 전에 (로그아웃한 뒤에는 내 표시를 못 지운다)
  const bye = () => Promise.race([off(), new Promise(ok => setTimeout(ok, 2000))]);

  // 지켜볼 친구들 (수락한 친구만)
  function friends(list) {
    for (const [u, p] of pals) if (!list.includes(u)) { p.stop(); pals.delete(u); queue = queue.filter(q => q.uid !== u); if (now && now.uid === u) next(); }
    for (const u of list) if (!pals.has(u)) {
      const p = { stop: () => {}, at: null, s: undefined }; pals.set(u, p);
      p.stop = Cloud.watchOnline(u, at => { p.at = at; look(u, p); });
    }
  }
  function look(u, p) {
    if (pals.get(u) !== p) return;
    const was = p.s; p.s = O.see(was, p.at, Date.now());
    if (p.s.news) tell(u, n => `${n}님이 접속했어요`, '놀러 가기', () => D.visit(u));
    if (!was || was.on !== p.s.on) D.changed();
  }
  const has = u => !!pals.get(u)?.s?.on;

  // 위쪽 알림: 하나씩 차례로. text(이름) → 글
  function tell(uid, text, label, go) { queue.push({ uid, text, label, go }); if (!now) next(); }
  function next() {
    clearTimeout(timer); now = queue.shift() || null;
    const b = D.$('onBar'); b.hidden = !now; if (!now) return;
    const q = now, u = q.uid, put = () => { D.$('onFace').src = D.face(u); D.$('onText').textContent = q.text(D.name(u) || '친구'); D.$('onGo').textContent = q.label; };
    const fill = n => { if (now === q && !D.name(u)) D.need(u).then(() => { if (now !== q) return; put(); if (n && !D.name(u)) setTimeout(() => fill(n - 1), 2000); }, () => {}); };
    put(); fill(1); // 카드가 아직 없으면 받아서 이름을 채움 (막 가입한 친구는 조금 뒤에 생김)
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); D.sound('tab');
    timer = setTimeout(next, SHOW);
  }
  self.Online = { mount, sync, bye, friends, has, tell };
})();
