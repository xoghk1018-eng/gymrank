// 짐랭크 같은 체육관 채팅: 체육관 탭을 보고 있는 동안 그 체육관(내 것, 또는 놀러 간 곳)에 '들어와' 있고, 같이 있는 사람끼리 말한다.
// 내가 들어온 다음에 쓴 말만 보인다. 서버 호출은 cloud.js, 막는 일은 firestore.rules, 캐릭터는 gym-world.js 가 한다.
(function () {
  const CL = self.CommunityLogic;
  const BEAT = 2 * 60e3, TICK = 30e3, GAP = 800, ACT_GAP = 600; // 있다고 알리기 2분마다, 나간 사람 확인 30초마다, 연달아 보내기 사이
  let D = null;       // mount 때 받은 것: {$, esc, sound, ask, me, place, via, people, says, openAccount}
  let R = null;       // 지금 체육관: {room, via, uid, state, since, skew, here, people, msgs, names, stops, unread, left, beatAt}
  let open = false, lastSent = 0, myAct = null; // myAct: 내 캐릭터가 하는 일 (gym-sync.js 의 act)
  const told = new Set();

  function mount(deps) {
    D = deps;
    const $ = D.$;
    $('rcBtn').addEventListener('click', () => show(true));
    $('rcX').addEventListener('click', () => { show(false); $('rcBtn').focus({ preventScroll: true }); });
    $('rcForm').addEventListener('submit', e => { e.preventDefault(); send(); });
    $('rcLog').addEventListener('click', onLog);
    $('rcWhy').addEventListener('click', e => { if (e.target.closest('[data-rc=login]')) D.openAccount(); else if (e.target.closest('[data-rc=again]')) { leave(); R = null; sync(); } });
    document.addEventListener('visibilitychange', sync);
    addEventListener('pagehide', pause);
    addEventListener('pageshow', sync);
    setInterval(tick, TICK);
    sync();
  }

  function show(on) {
    open = on; if (R) R.unread = 0;
    D.$('stage').classList.toggle('chatting', on); draw();
    if (on) { D.$('rcLog').scrollTop = 1e6; D.$('stage').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  // 지금 있어야 할 곳에 맞춘다: 체육관 탭이 보이고, 로그인·이메일 인증이 됐을 때만 들어간다
  function sync() {
    if (!D) return;
    const m = self.Cloud?.ready ? D.me() : null, ok = m && m.verified && !m.banned, place = D.place(); // {room} 또는 null (다른 탭)
    const room = ok && place ? place.room || m.uid : null;
    if (R && (R.room !== room || R.uid !== m?.uid)) { leave(); R = null; }
    if (!room) { D.people([]); draw(); return; }
    if (document.hidden) { pause(); return; }
    if (!R) R = { room, via: D.via(room), uid: m.uid, state: 'off', here: [], people: [], msgs: [], cards: {}, seen: new Set(), stops: [], watch: {}, turn: 0, unread: 0, first: true };
    if (R.state === 'off') enter(R);
    draw();
  }
  async function enter(r) {
    if (r.via === null) { r.state = 'no'; draw(); return; }
    r.state = 'wait'; draw();
    const turn = ++r.turn; let at; // {since, skew}. 기다리는 사이에 나갔다 다시 들어왔으면 앞의 것은 버림
    try { at = await Cloud.enterRoom(r.room, r.uid, r.via); }
    catch (e) { if (r === R && r.turn === turn && r.state === 'wait') { r.state = e.code === 'permission-denied' ? 'no' : 'bad'; draw(); } return; }
    if (r !== R || r.turn !== turn || r.state !== 'wait') return; // 그 사이에 나감 (지우기는 leave 가 이미 보냄)
    r.skew = at.skew; D.clock(r.skew); r.sent = null; r.since = r.since || at.since; r.beatAt = Date.now(); r.state = 'on';
    const lost = () => { if (r === R && r.state === 'on') { leave(); r.state = 'no'; D.people([]); draw(); } }; // 친구를 끊었거나 그룹에서 나감
    r.stops = [
      Cloud.watchHere(r.room, l => { r.here = l; people(r); }, lost),
      Cloud.watchChat(r.room, r.since, l => chat(r, l), lost),
    ];
    Cloud.sweepChat(r.room, r.uid).catch(() => {});
    draw();
  }
  function stop(r) { r.stops.forEach(f => f()); r.stops = []; for (const u in r.watch) r.watch[u](); r.watch = {}; }
  // 나가기: 듣기를 멈추고 내 표시를 지운다
  function leave() {
    if (!R) return;
    const r = R, was = r.state, game = was === 'on' && D.leaving(); stop(r); r.state = 'off'; // 열어 둔 미니게임에서도 빠진다
    if (was === 'on' || was === 'wait') return Promise.all([game, Cloud.leaveRoom(r.room, r.uid).catch(() => {})]);
  }
  // 로그아웃 전에: 로그아웃한 뒤에는 내 표시를 못 지운다 (인터넷이 느리면 2초만 기다림)
  const bye = () => Promise.race([leave(), new Promise(ok => setTimeout(ok, 2000))]);
  // 화면을 잠깐 껐을 때: 나갔다가, 돌아오면 보던 대화를 이어서 본다
  function pause() { if (R && (R.state === 'on' || R.state === 'wait')) { leave(); D.people([]); draw(); } }
  function tick() {
    if (!R || document.hidden) return;
    if (R.state === 'bad') { R.state = 'off'; sync(); return; }
    if (R.state !== 'on') return;
    people(R);
    if (Date.now() - R.beatAt >= BEAT) {
      const r = R; r.beatAt = Date.now();
      Cloud.beatRoom(r.room, r.uid).catch(() => { if (r === R && r.state === 'on') { stop(r); r.state = 'off'; sync(); } }); // 다른 기기에서 나갔으면 다시 들어감
    }
  }

  // ---------- 누가 있나 ----------
  async function people(r) {
    if (r !== R || r.state !== 'on') return;
    const who = () => CL.hereNow(r.here, r.uid, Date.now() + r.skew);
    await need(r, who());
    if (r !== R || r.state !== 'on') return;
    const was = r.people, now = r.people = who();
    for (const u of now) if (!was.includes(u)) line(r, `${name(r, u)}님이 ${r.first ? '여기 있어요' : '들어왔어요'}.`);
    for (const u of was) if (!now.includes(u)) line(r, `${name(r, u)}님이 나갔어요.`);
    if (r.first && r.room !== r.uid && !now.includes(r.room)) D.visited(r.room); // 주인이 없으면 휴대폰 알림 (push.js)
    r.first = false;
    watchCards(r, now); flush();
    D.people(now.map(u => ({ uid: u, card: r.cards[u] || {}, act: self.GymSync.cleanAct(r.here.find(x => x.uid === u)?.act) })));
    draw();
  }
  // 같이 있는 사람과 이 체육관 주인의 카드를 계속 봐서, 모습과 기구 배치가 바뀌면 바로 보이게
  function watchCards(r, now) {
    const want = [...now.slice(0, 4), r.room].filter(u => u !== r.uid);
    for (const u in r.watch) if (!want.includes(u)) { r.watch[u](); delete r.watch[u]; }
    for (const u of want) if (!r.watch[u]) r.watch[u] = Cloud.watchCard(u, c => {
      if (r !== R || r.state !== 'on') return;
      r.cards[u] = c; if (u === r.room) D.host(c); if (r.people.includes(u)) people(r);
    });
  }
  // 내 캐릭터가 하는 일을 보낸다: 같이 있는 사람이 있을 때만, 바뀔 때만 (무료 사용량)
  function act(a) { myAct = a; flush(); }
  function flush() {
    const r = R; if (!r || r.state !== 'on' || !r.people.length || !myAct || r.sent === myAct || r.actT) return;
    const go = () => { r.actT = 0; if (r !== R || r.state !== 'on' || r.sent === myAct) return; r.sent = myAct; r.actAt = r.beatAt = Date.now(); Cloud.actRoom(r.room, r.uid, myAct).catch(() => { r.sent = null; }); };
    const wait = ACT_GAP - (Date.now() - (r.actAt || 0)); if (wait <= 0) go(); else r.actT = setTimeout(go, wait);
  }
  async function need(r, uids) {
    const miss = uids.filter(u => u !== r.uid && !r.cards[u]);
    if (miss.length) try { const got = await Cloud.getCards(miss); for (const u of miss) r.cards[u] = r.cards[u] || got[u] || {}; } catch (e) { /* 이름 없이 보임 */ }
  }
  const name = (r, u) => (u === r.uid ? '나' : r.cards[u]?.id || '친구');
  function line(r, text) { r.msgs.push({ note: true, text }); trim(r); }
  function trim(r) { if (r.msgs.length > 80) r.msgs.splice(0, r.msgs.length - 80); }

  // ---------- 채팅 ----------
  // 서버에서 온 최근 말(새것부터). 이미 보여 준 말은 그대로 두고, 지워진 말은 뺀다
  async function chat(r, list) {
    r.last = list; await need(r, [...new Set(list.map(m => m.author))]);
    if (r !== R || r.last !== list) return; // 더 새 목록이 왔으면 그걸로
    const ids = new Set(list.map(m => m.mid)), oldest = list.length ? list[list.length - 1].at : Infinity;
    r.msgs = r.msgs.filter(m => m.note || ids.has(m.mid) || (list.length >= 50 && m.at < oldest));
    for (const m of [...list].reverse()) {
      if (r.seen.has(m.mid)) continue;
      r.seen.add(m.mid); r.msgs.push(m);
      D.says(m.author === r.uid ? null : m.author, m.text);
      if (m.author !== r.uid) { if (!open) r.unread++; D.sound('tab'); }
    }
    trim(r); draw();
  }
  async function send() {
    const $ = D.$, r = R, t = $('rcIn').value.trim(), bad = CL.checkChat(t);
    if (!r || r.state !== 'on' || !t) return;
    if (bad) { $('rcErr').textContent = bad; return; }
    if (Date.now() - lastSent < GAP) return;
    lastSent = Date.now(); $('rcIn').value = ''; $('rcErr').textContent = '';
    try { await Cloud.sendChat(r.room, r.uid, t); }
    catch (e) { if (r === R) { $('rcErr').textContent = '보내지 못했어요. 다시 눌러 주세요.'; if (!$('rcIn').value) $('rcIn').value = t; } }
  }
  async function onLog(e) {
    const more = e.target.closest('.rc-more');
    if (more) { const a = more.nextElementSibling; a.hidden = !a.hidden; more.setAttribute('aria-expanded', !a.hidden); a.scrollIntoView({ block: 'nearest' }); return; }
    const b = e.target.closest('[data-rc]'), r = R, m = b && r && r.msgs.find(x => x.mid === b.dataset.mid);
    if (!m) return;
    const del = b.dataset.rc === 'del';
    if (!(await D.ask(del ? '이 말을 지울까요?\n모두의 화면에서 지워져요.' : '이 말을 신고할까요?\n관리자가 보고 지울 수 있어요. 누가 신고했는지는 알리지 않아요.', del ? '지우기' : '신고'))) return;
    try {
      if (del) await Cloud.deleteChat(r.room, m.mid);
      else { await Cloud.report(r.uid, { gid: 'room', pid: r.room, cid: m.mid, author: m.author, text: m.text }); told.add(m.mid); }
    } catch (er) {
      if (er.code !== 'reported') { D.$('rcErr').textContent = Cloud.errText(er); return; }
      told.add(m.mid);
    }
    draw();
  }

  // ---------- 그리기 ----------
  function draw() {
    if (!D) return;
    paint(); D.changed(); D.cover(open ? D.$('rcBox').offsetHeight + 8 : 0); // 채팅창 위 공간에 체육관이 다 보이게
  }
  function paint() {
    const $ = D.$, esc = D.esc, n = R ? R.people.length : 0;
    $('rcBtn').setAttribute('aria-expanded', open);
    $('rcBtn').innerHTML = `💬 채팅${n ? ` <small>🟢 ${n + 1}명</small>` : ''}${R?.unread && !open ? ` <b class="rc-n">${Math.min(99, R.unread)}</b>` : ''}`;
    $('rcBox').hidden = !open;
    if (!open) return;
    const why = reason();
    $('rcWhy').innerHTML = why; $('rcWhy').hidden = !why;
    $('rcForm').hidden = $('rcLog').hidden = !!why;
    $('rcWho').textContent = why ? '' : n ? `나, ${R.people.map(u => name(R, u)).join(', ')}` : '지금은 나 혼자예요';
    if (why) return;
    const log = $('rcLog'), low = log.scrollHeight - log.scrollTop - log.clientHeight < 40, key = R.msgs.map(x => (x.mid || x.text) + (told.has(x.mid) ? '!' : '')).join('|');
    if (log.dataset.k === key) return;
    log.dataset.k = key;
    log.innerHTML = R.msgs.length ? R.msgs.map(x => (x.note ? `<li class="rc-note">${esc(x.text)}</li>` : `<li class="${x.author === R.uid ? 'mine' : ''}"><b>${esc(name(R, x.author))}</b><span>${esc(x.text)}</span>${more(x)}</li>`)).join('')
      : '<li class="rc-note">지금 같이 있는 사람에게만 보여요. 나중에 온 사람은 앞에 한 말을 볼 수 없어요.</li>';
    if (low || R.msgs.at(-1)?.author === R.uid) log.scrollTop = log.scrollHeight;
  }
  // 들어가지 못한 까닭 (HTML, 들어와 있으면 빈 글)
  function reason() {
    const on = R?.state === 'on', m = self.Cloud?.ready ? D.me() : null;
    return !self.Cloud?.ready ? '지금은 채팅할 수 없어요.' : !m ? '로그인하면 같은 체육관에 있는 친구와 채팅할 수 있어요.<button type="button" class="go gp-sm" data-rc="login">로그인</button>'
      : !m.verified ? '이메일 인증을 하면 채팅할 수 있어요. 커뮤니티 탭에서 인증해 주세요.' : m.banned ? '관리자가 막아서 채팅할 수 없어요.'
      : R?.state === 'no' ? '친구나 같은 그룹 사람의 체육관에서만 채팅할 수 있어요.' : R?.state === 'bad' ? '채팅에 연결하지 못했어요.<button type="button" class="ghost gp-sm" data-rc="again">다시 연결</button>' : on ? '' : '들어가는 중…';
  }
  const btn = (k, t, x) => `<button type="button" class="linkbtn" data-rc="${k}" data-mid="${D.esc(x.mid)}">${t}</button>`;
  function more(x) {
    const mine = x.author === R.uid;
    return `<button type="button" class="rc-more" aria-label="더 보기" aria-expanded="false">⋯</button><div class="rc-act" hidden>` + (mine ? '' : told.has(x.mid) ? '<small>신고함</small>' : btn('rep', '신고', x)) + (mine || R.room === R.uid ? btn('del', '지우기', x) : '') + '</div>';
  }

  // 미니게임이 쓰는 것: 지금 체육관, 이름, 안내 한 줄
  const info = () => (R && R.state === 'on' ? { room: R.room, uid: R.uid, skew: R.skew } : null);
  const note = t => { if (R) { line(R, t); draw(); } };
  self.RoomChat = { mount, sync, bye, act, info, card: u => R?.cards[u] || null, here: u => !!R && R.state === 'on' && R.people.includes(u), note, why: () => reason().replace(/<button.*/, '').replace(/채팅/g, '대결'), name: u => (R ? name(R, u) : '친구'), need: l => (R ? need(R, l) : null), _state: () => R };
})();
