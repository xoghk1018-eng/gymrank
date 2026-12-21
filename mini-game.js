// 짐랭크 미니게임 화면: 같은 체육관에 들어와 있는 친구와 최대 3명이 5초 동안 빨리 눌러 1RM을 겨룬다.
// 숫자 규칙은 mini-logic.js, 막는 일은 firestore.rules, 서버 호출은 cloud.js, 누가 있는지는 room-chat.js 가 알려 준다.
(function () {
  const M = self.MiniLogic, REST = 1500; // 경기가 끝나고 잠깐은 단추가 안 눌림 (계속 누르던 손 때문에)
  let D = null;      // mount 때 받은 것: {$, esc, sound, gym, save, char, out(로그아웃됨), login, win}
  let W = null;      // 지금 체육관: {key, room, uid, skew, stop}
  let g = null;      // 서버의 대결 (없으면 null)
  let P = null;      // 내 경기: {gid, ex, solo, t0, n, sent, end}
  let seen = ''; // 결과를 보고 [처음으로]를 누른 대결
  let finger = M.oneFinger();
  let msg = '', busy = false, timer = 0, lock = 0, view = null, told = '', solo = null;
  const now = () => Date.now() + (W ? W.skew : 0), me = () => W && W.uid;
  const exName = id => M.GAMES.find(x => x.id === id)?.name || '', best = ex => D.gym().game?.top?.[ex] || 0;
  const mine = () => g && g.players.includes(me()), isNew = () => M.canJoin(g, me(), now());

  function mount(deps) {
    D = deps; const $ = D.$;
    $('gameBtn').addEventListener('click', () => show());
    $('mgInv').addEventListener('click', () => { show(); act('join'); });
    $('gameClose').addEventListener('click', () => { if (Date.now() >= lock) $('gameDlg').close(); });
    $('gameDlg').addEventListener('cancel', e => { if (playing()) e.preventDefault(); });
    $('gameDlg').addEventListener('close', () => { if (playing() && P.solo) P = null; solo = null; msg = ''; drop3d(); draw(); });
    $('gameList').addEventListener('click', e => { const b = e.target.closest('[data-mg]'); if (b && Date.now() >= lock) act(b.dataset.mg, b.dataset.ex); });
    $('gameList').addEventListener('pointerdown', e => { if (e.target.closest('#mgPad')) { e.preventDefault(); if (finger.down(e.pointerId)) tap(); } });
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => finger.up(e.pointerId), true);
    $('gameList').addEventListener('contextmenu', e => { if (e.target.closest('#mgPad')) e.preventDefault(); });
    $('gameDlg').addEventListener('keydown', e => { if (playing() && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) tap(); } });
    sync();
  }
  function show() { if (!D.$('gameDlg').open) D.$('gameDlg').showModal(); draw(); }

  // room-chat.js 가 들어가고 나갈 때마다 부른다
  function sync() {
    if (!D) return;
    const i = self.RoomChat?.info?.() || null, key = i ? i.room + '|' + i.uid : '';
    if ((W ? W.key : '') !== key) {
      if (W) W.stop();
      W = null; g = null; busy = false; if (P && !P.solo) P = null;
      if (i) {
        const w = W = { key, room: i.room, uid: i.uid, skew: i.skew, stop() { } };
        w.stop = Cloud.watchGame(i.room, x => { if (w === W) got(x); }, () => { if (w === W) got(null); });
      }
    }
    draw();
  }
  // 체육관에서 나갈 때 (아직 시작 안 한 대결에서는 빠진다). 연 사람이 나가면 대결이 닫힌다
  const bye = () => (W && g && g.state === 'wait' && mine() ? Cloud.quitGame(W.room, W.uid, g.by).catch(() => { }) : null);

  async function got(x) {
    const was = g, w = W; g = x;
    if (was && was.state === 'wait' && was.players.includes(me()) && !x && was.by !== me()) msg = '대결을 연 사람이 나가서 닫혔어요.';
    if (x && (!was || was.gid !== x.gid)) { solo = null; msg = ''; }
    if (x && x.state === 'go' && mine() && !(me() in x.scores) && !(P && P.gid === x.gid) && now() - x.at < 5000) play({ gid: x.gid, ex: x.ex });
    if (x) { await self.RoomChat.need(x.players); if (w !== W || g !== x) return; }
    if (x && isNew() && told !== x.gid) { told = x.gid; D.sound('level'); self.RoomChat.note(`🎮 ${name(x.by)}님이 ${exName(x.ex)} 대결을 열었어요.`); }
    prize(); draw();
  }
  const name = u => self.RoomChat.name(u);
  // 이기면 30P (같은 대결은 한 번만: gym-logic.js winGame)
  function prize() {
    if (!g || !M.isOver(g, now()) || !M.rankOf(g).some(r => r.win && r.uid === me())) return;
    const was = D.gym(), next = self.GymLogic.winGame(was, g.gid);
    if (next !== was) { D.save(next); D.win(); }
  }

  async function act(k, ex) {
    if (k === 'solo') { solo = null; msg = ''; play({ gid: '', ex, solo: true }); return; }
    if (k === 'list') { solo = null; if (g && M.isOver(g, now())) seen = g.gid; draw(); return; }
    if (k === 'login') { D.$('gameDlg').close(); D.login(); return; }
    if (!W || busy) return;
    const w = W; busy = true; msg = ''; solo = null; draw();
    try {
      if (k === 'open') await Cloud.openGame(w.room, w.uid, ex);
      else if (k === 'join') { if (isNew()) await Cloud.joinGame(w.room, w.uid); }
      else if (k === 'quit') await Cloud.quitGame(w.room, w.uid, g.by);
      else if (k === 'start') await Cloud.startGame(w.room);
    } catch (e) {
      if (w === W) msg = e.code !== 'permission-denied' ? Cloud.errText(e) : k === 'open' ? '다른 대결이 열려 있어요. 잠시 뒤에 다시 해 주세요.' : k === 'join' ? '이미 시작했거나 자리가 없어요.' : '지금은 할 수 없어요. 다시 눌러 주세요.';
    }
    if (w === W) { busy = false; draw(); }
  }

  // ---------- 경기 ----------
  const playing = () => !!P && !P.end;
  const left = () => M.READY + M.SEC - (performance.now() - P.t0) / 1000; // 5 넘으면 준비 중
  function play(o) {
    P = { ...o, t0: performance.now(), n: 0, ph: 0, at: 0, c: 0, end: false }; finger = M.oneFinger();
    if (!D.$('gameDlg').open) D.$('gameDlg').showModal();
    draw(); requestAnimationFrame(loop);
  }
  function tap() {
    if (!playing()) return;
    const l = left(); if (l > M.SEC || l <= 0 || P.n >= M.TAPS) return;
    P.n++; D.$('mgKg').textContent = M.kgOf(P.n); D.$('mgN').textContent = P.n + '번';
    const p = D.$('mgPad'); p.classList.toggle('a'); // 누를 때마다 살짝 움직임
  }
  function loop() {
    if (!playing()) return;
    const $ = D.$, l = left(), p = P;
    if (l <= 0) { finish(); return; }
    const ready = Math.ceil(l - M.SEC);
    $('mgPad').classList.toggle('on', ready <= 0);
    $('mgBig').textContent = ready > 0 ? ready : '빨리 눌러요!';
    if (p.c !== ready) { p.c = ready; D.sound(ready > 0 ? 'tab' : 'drop'); }
    $('mgBar').style.setProperty('--v', Math.min(1, l / M.SEC)); $('mgSec').textContent = Math.min(M.SEC, l).toFixed(1) + '초';
    draw3d();
    requestAnimationFrame(loop);
  }
  async function finish() {
    const p = P, w = W; p.end = true; lock = Date.now() + REST; setTimeout(draw, REST + 30);
    if (D.played) D.played(); // 근력 레벨 퀘스트: 미니게임 한 판
    D.sound('drop');
    if (p.n) { const was = D.gym(), next = self.GymLogic.bestGame(was, p.ex, p.n); p.best = next !== was; if (p.best) D.save(next); }
    if (p.solo) { solo = p; P = null; draw(); return; }
    draw();
    for (let i = 0; i < 4 && w === W; i++) { // 기록 보내기: 인터넷이 잠깐 끊겨도 몇 번 더
      try { await Cloud.scoreGame(w.room, w.uid, p.n); return; }
      catch (e) { if (w !== W || (g && g.gid === p.gid && me() in g.scores)) return; await new Promise(r => setTimeout(r, 1500)); }
    }
    if (w === W) { msg = '기록을 보내지 못했어요.'; draw(); }
  }
  // 내 캐릭터: 누를 때마다 바벨이 바닥 ↔ 위로 (무거울수록 느리게)
  function draw3d() {
    const cv = D.$('mgCv'); if (!cv || !self.Char3D) return;
    try {
      if (!view || view.cv !== cv) { drop3d(); view = { cv, v: self.Char3D.createView(cv, 'orbit') }; view.v.set(D.char()); view.v.size(cv.clientWidth, cv.clientHeight); Object.assign(view.v.orbit, { yaw: 0.5, pitch: 0.12, dist: 6.6 }); view.v.orbit.target.z = 0.95; }
      const t = performance.now(), dt = Math.min(0.1, (t - (P.at || t)) / 1000); P.at = t;
      P.ph = Math.min(P.n * 0.5, P.ph + M.speedOf(P.n) * dt); // 무거울수록 천천히
      view.v.gear(Math.min(5, 1 + Math.floor(M.kgOf(P.n) / 45)), P.ex); view.v.pose(P.ex, P.ph); view.v.render();
    } catch (e) { cv.hidden = true; }
  }
  function drop3d() { if (view) { try { view.v.dispose(); } catch (e) { } view = null; } }

  // ---------- 그리기 ----------
  const go = (k, t, x = '') => `<button type="button" class="go" data-mg="${k}" ${x}>${t}</button>`, ghost = (k, t, x = '') => `<button type="button" class="ghost" data-mg="${k}" ${x}>${t}</button>`;
  function draw() {
    if (!D) return;
    const $ = D.$, inv = isNew();
    clearTimeout(timer); // 시간이 지나 바뀌는 것: 대기방이 닫힘(3분), 기록을 기다리다 끝남(20초)
    if (g && !M.isOver(g, now())) { const t = g.at + (g.state === 'go' ? M.END_MS : M.WAIT_MS) - now(); if (t > 0) timer = setTimeout(() => { prize(); draw(); }, t + 50); }
    $('mgInv').hidden = !inv; if (inv) $('mgInv').textContent = `🎮 ${name(g.by)}님의 ${exName(g.ex)} 대결! 참가하기`;
    $('gameDlg').classList.toggle('mg-on', playing()); $('gameClose').hidden = playing();
    if (!$('gameDlg').open) return;
    const locked = Date.now() < lock, html = page(), key = html + msg + locked + busy;
    if ($('gameList').dataset.k === key) return;
    $('gameList').dataset.k = key; if (!playing()) drop3d();
    $('gameList').innerHTML = html + (msg ? `<p class="err" role="alert">${D.esc(msg)}</p>` : '');
    for (const b of $('gameDlg').querySelectorAll('button')) if (b.id !== 'mgPad' && (locked || (busy && b.dataset.mg))) b.disabled = true; else if (b.id === 'gameClose') b.disabled = false;
  }
  function page() {
    const esc = D.esc;
    if (playing()) return `<div class="mg-play"><p class="mg-h">${exName(P.ex)} <b><span id="mgKg">20</span>kg</b></p><canvas id="mgCv" aria-hidden="true"></canvas><div class="mg-bar" id="mgBar"><i></i></div><p class="mg-s"><span id="mgSec">5.0초</span><span id="mgN">0번</span></p><button type="button" id="mgPad"><b id="mgBig">3</b><small>손가락 하나로 빠르게 눌러요</small></button></div>`;
    if (solo) return `<p class="mg-h">연습 끝! <b>${M.kgOf(solo.n)}kg</b></p><p class="lead">${solo.n}번 눌렀어요.${solo.best ? '<br>🎉 내 최고 기록이에요!' : ''}</p>${go('solo', '한 번 더', `data-ex="${solo.ex}"`)}${ghost('list', '처음으로')}`;
    const t = now();
    if (g && M.isWaiting(g, t)) {
      const boss = g.by === me(), n = g.players.length;
      return `<p class="mg-h">${exName(g.ex)} 대결</p><ol class="mg-p">${Array.from({ length: M.MAX }, (_, i) => (g.players[i] ? `<li><b>${esc(name(g.players[i]))}</b>${i ? '' : '<small>연 사람</small>'}</li>` : '<li class="no">빈자리</li>')).join('')}</ol>`
        + (mine() ? (boss ? (n > 1 ? go('start', `${n}명이서 시작`) : '<p class="lead">같은 체육관에 있는 친구가 참가하기를 누르면 시작할 수 있어요.</p>') + ghost('quit', '대결 닫기') : '<p class="lead">연 사람이 시작하면 바로 3, 2, 1! 준비하세요.</p>' + ghost('quit', '빠지기'))
          : n < M.MAX ? go('join', '참가하기') : '<p class="lead">자리가 다 찼어요. 끝나면 새로 열 수 있어요.</p>');
    }
    if (g && g.state === 'go' && !M.isOver(g, t)) return `<p class="mg-h">${exName(g.ex)} 대결 중</p><p class="lead">${me() in g.scores || P?.gid === g.gid ? `내 기록 <b>${M.kgOf(g.scores[me()] ?? P?.n ?? 0)}kg</b><br>다른 사람 기록을 기다리고 있어요…` : '곧 끝나요. 잠깐만 기다려 주세요.'}</p>`;
    if (g && M.isOver(g, t) && seen !== g.gid && t - g.at < 10 * 60e3) {
      const l = M.rankOf(g), w = l.filter(r => r.win), won = w.some(r => r.uid === me());
      return `<p class="mg-h">${won ? '🏆 이겼어요!' : w.length ? `🏆 ${w.map(r => esc(name(r.uid))).join(', ')} 승리!` : '승부가 나지 않았어요'}</p>${won ? `<p class="mg-win">+${M.PRIZE}P</p>` : ''}<ol class="mg-p">${l.map(r => `<li class="${r.uid === me() ? 'mg-me' : ''}"><i>${r.out ? '–' : ['🥇', '🥈', '🥉'][r.rank - 1]}</i><b>${esc(name(r.uid))}</b><span>${r.out ? '기권' : `${r.kg}kg <small>${r.n}번</small>`}</span></li>`).join('')}</ol>${go('open', '다시 대결하기', `data-ex="${g.ex}"`)}${ghost('list', '처음으로')}`;
    }
    const why = W ? '' : self.RoomChat?.why?.() || '';
    return `<p class="lead">같은 체육관에 있는 친구와 최대 ${M.MAX}명!<br>${M.SEC}초 동안 가장 많이 누른 사람이 승!<br>이기면 +${M.PRIZE}P</p><ul class="mg-g">${M.GAMES.map(x => `<li class="${x.ready ? '' : 'no'}"><b>${x.name}</b><small>${!x.ready ? '준비 중이에요' : best(x.id) ? `내 최고 ${M.kgOf(best(x.id))}kg` : '아직 기록이 없어요'}</small>${x.ready ? `<div>${W ? go('open', '대결 열기', `data-ex="${x.id}"`) : ''}${ghost('solo', '혼자 연습', `data-ex="${x.id}"`)}</div>` : ''}</li>`).join('')}</ul>${why ? `<p class="lead">${why}</p>${D.out() ? go('login', '로그인') : ''}` : ''}`;
  }
  self.MiniGame = { mount, sync, bye, _state: () => ({ W, g, P }) };
})();
