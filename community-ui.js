// 짐랭크 커뮤니티 화면 (아래 메뉴 '커뮤니티'). 서버 일은 모두 self.Cloud, 숫자 규칙은 self.CommunityLogic.
// index.html 이 CommunityUI.mount(deps) 를 한 번 부르고, 탭을 열 때 show(), 떠날 때 hide(), 로그인 상태가 바뀌면 refresh() 를 부른다.
(function () {
  const CL = self.CommunityLogic;
  const EMOJIS = ['💪', '🏃', '🔥', '🏋️', '⚡', '🥇', '🧘', '🚴'];
  let D = null;            // mount 때 받은 것: {$, esc, sound, me, openAccount, today, ask, log}
  let uid = null;          // 지금 보고 있는 계정
  let groups = [];         // 내 그룹들
  let gotGroups = false;   // 그룹 목록을 한 번이라도 받았는지
  let stopGroups = null;
  let pals = [];           // 친구 문서들 [{uids, from, ok}] (받은 요청·보낸 요청 포함)
  let gotPals = false;
  let stopPals = null;
  let cards = {};          // uid → 카드 (멤버들 얼굴·출석)
  let cardsKey = '';
  let notice = '';         // 그룹 목록 위에 잠깐 보이는 안내
  let sec = 'pals';        // 위쪽에서 고른 곳: pals(친구·그룹) · board(자유게시판)
  let G = null;            // 보고 있는 그룹 화면 (아래 '그룹 화면')

  const ready = () => !!(self.Cloud && self.Cloud.ready);
  const root = () => D.$('cmMain');
  const visible = () => !D.$('s-community').hidden;

  function mount(deps) {
    D = deps;
    // 그룹 만들기 창
    D.$('gnEmo').innerHTML = EMOJIS.map((e, i) => `<button type="button" data-emo="${e}" aria-pressed="${i === 0}" aria-label="이모지 ${e}">${e}</button>`).join('');
    D.$('gnEmo').addEventListener('click', e => {
      const b = e.target.closest('[data-emo]'); if (!b) return;
      for (const x of D.$('gnEmo').children) x.setAttribute('aria-pressed', x === b);
    });
    D.$('gnGo').addEventListener('click', createGroup);
    D.$('gnName').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); createGroup(); } });
    D.$('gnCopy').addEventListener('click', copyCode);
    D.$('gnShare').addEventListener('click', shareCode);
    // 들어가기 창
    D.$('gjGo').addEventListener('click', joinStep);
    D.$('gjCode').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); joinStep(); } });
    D.$('gjCode').addEventListener('input', () => { joinPeek = null; D.$('gjPeek').hidden = true; D.$('gjGo').textContent = '확인'; D.$('gjErr').textContent = ''; });
    // 글쓰기 창
    D.$('pdGo').addEventListener('click', sendPost);
    D.$('pdText').addEventListener('input', () => { D.$('pdCount').textContent = `${D.$('pdText').value.trim().length}/${CL.LIMITS.post}`; D.$('pdErr').textContent = ''; });
    // 친구 추가 창
    D.$('faGo').addEventListener('click', addStep);
    D.$('faCode').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addStep(); } });
    D.$('faCode').addEventListener('input', () => { addPeek = null; D.$('faPeek').hidden = true; D.$('faGo').textContent = '확인'; D.$('faErr').textContent = ''; });
    for (const id of ['grpNew', 'grpJoin', 'postDlg', 'frAdd']) D.$(id).addEventListener('click', e => { if (e.target.closest('[data-close]')) D.$(id).close(); });
    D.$('grpMore').addEventListener('click', onMore);
    D.$('cmSeg').addEventListener('click', e => {
      const b = e.target.closest('[data-sec]'); if (!b || b.dataset.sec === sec) return;
      sec = b.dataset.sec; render(); if (sec === 'board') self.BoardUI.show(); else self.BoardUI.hide(); scrollTo(0, 0);
    });
    // 커뮤니티 화면 안의 버튼 (목록·그룹 화면)
    D.$('s-community').addEventListener('click', onClick);
    D.$('s-community').addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      if (e.target.matches('.p-form input')) { e.preventDefault(); sendComment(e.target.closest('[data-pid]').dataset.pid); }
      else if (e.target.matches('.p-main')) { e.preventDefault(); toggleComments(e.target.dataset.pid); }
    });
    // 홈의 [그룹에 자랑하기]
    D.$('brag').addEventListener('change', renderBrag);
    D.$('bragGrps').addEventListener('click', e => {
      const b = e.target.closest('[data-gid]'); if (!b) return;
      bragOff.has(b.dataset.gid) ? bragOff.delete(b.dataset.gid) : bragOff.add(b.dataset.gid);
      renderBrag();
    });
    addEventListener('char3d-ready', () => render());
    refresh();
  }

  function onClick(e) {
    const a = e.target.closest('[data-cm]');
    if (!a) return;
    const k = a.dataset.cm, pid = a.dataset.pid;
    if (k === 'account') D.openAccount();
    else if (k === 'vsend') sendMail(a);
    else if (k === 'vcheck') checkMail(a);
    else if (k === 'new') openNew();
    else if (k === 'join') openJoin();
    else if (k === 'fadd') openAdd();
    else if (k === 'fcopy') copyMine(a);
    else if (k === 'fyes') answer(a, true);
    else if (k === 'fno') answer(a, false);
    else if (k === 'fdrop') dropPal(a.dataset.uid, a.dataset.sent === '1');
    else if (k === 'group') openGroup(a.dataset.gid);
    else if (k === 'back') { closeGroup(); render(); scrollTo(0, 0); }
    else if (k === 'invite' && G && G.group) showCode(G.group.name, G.group.code, true);
    else if (k === 'more') openMore();
    else if (k === 'member') self.WhoCard.open(a.dataset.uid);
    else if (k === 'write') openWrite();
    else if (k === 'toggle') toggleComments(pid);
    else if (k === 'cheer') doCheer(pid, a.dataset.kind);
    else if (k === 'csend') sendComment(pid);
    else if (k === 'cdel') delComment(pid, a.dataset.cid);
    else if (k === 'pdel') delPost(pid);
    else if (k === 'rep') report(pid, a.dataset.cid || '');
  }

  // 로그인 상태에 맞춰 그룹 목록 듣기를 켜고 끈다
  function refresh() {
    if (!D) return;
    const m = ready() ? D.me() : null, now = m && m.verified && !m.banned ? m.uid : null; // 이메일 인증 전에는 친구·그룹을 열지 않는다 (서버 규칙도 막음)
    if (now !== uid) {
      if (stopGroups) { stopGroups(); stopGroups = null; }
      if (stopPals) { stopPals(); stopPals = null; }
      closeGroup(); self.BoardUI.reset(); sec = 'pals';
      pals = []; gotPals = false; badge(); self.Online.friends([]);
      uid = now; groups = []; gotGroups = false; cards = {}; cardsKey = ''; bragOff.clear();
      if (uid) {
        stopGroups = Cloud.watchMyGroups(uid, list => {
          groups = list.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)); gotGroups = true;
          loadCards(); render();
        }, () => { gotGroups = true; render(); });
        stopPals = Cloud.watchFriends(uid, list => { const was = gotPals && CL.friendSplit(pals, uid).got; pals = list; gotPals = true; badge(); self.Online.friends(CL.friendSplit(pals, uid).friends); asked(was); self.WhoCard.refresh(); loadCards(); render(); }, () => { gotPals = true; render(); });
      }
    }
    render();
  }
  // 새로 온 친구 요청은 위에 알림 (처음 불러올 때 이미 있던 건 빼고)
  function asked(was) {
    if (!was) return;
    for (const u of CL.friendSplit(pals, uid).got) if (!was.includes(u)) self.Online.tell(u, n => `${n}님이 친구 요청을 보냈어요`, '보기', () => self.WhoCard.open(u));
  }
  function show() { refresh(); loadCards(true); if (G && !G.live) startGroup(); if (sec === 'board' && uid && !G) self.BoardUI.show(); }
  function hide() { stopGroup(); self.BoardUI.hide(); } // 그룹 화면은 열려 있을 때만 실시간으로 듣는다 (무료 사용량)

  // 그룹 멤버들의 카드 (오늘 운동한 사람 수). 멤버가 바뀌었거나 탭을 다시 열면 새로 받는다.
  async function loadCards(force) {
    if (!uid || (!groups.length && !pals.length)) return;
    const all = [...new Set([...groups.flatMap(g => g.members || []), ...pals.flatMap(f => f.uids)])].sort(), key = all.join(',');
    if (!force && key === cardsKey) return;
    cardsKey = key;
    try { Object.assign(cards, await Cloud.getCards(all)); render(); } catch (e) { /* 인터넷이 없으면 지난 숫자 그대로 */ }
  }
  // 빠진 카드나, 새 글보다 오래된 카드만 다시 받는다
  const tried = new Set();
  async function needCards(uids, posts) {
    const m = D.me(), want = new Set();
    for (const u of uids || []) if (u && (!m || u !== m.uid) && !cards[u] && !tried.has(u)) want.add(u);
    for (const p of posts || []) {
      const c = cards[p.author], k = p.author + '|' + p.date;
      if (c && (!m || p.author !== m.uid) && !(c.dates || []).includes(p.date) && !tried.has(k)) { tried.add(k); want.add(p.author); }
    }
    for (const u of want) tried.add(u);
    if (!want.size) return;
    try { Object.assign(cards, await Cloud.getCards([...want])); render(); } catch (e) { /* 다음에 */ }
  }
  function cardOf(u) { const m = D.me(); return m && u === m.uid ? m.card : cards[u]; }
  const nameOf = u => (cardOf(u) && cardOf(u).id) || '…';
  function doneCount(g) { const t = D.today(); return (g.members || []).filter(u => (cardOf(u)?.dates || []).includes(t)).length; }

  function render() {
    if (!D) return;
    renderBrag();
    if (!visible()) return;
    const el = root(), esc = D.esc, open = !!uid && !G, board = open && sec === 'board';
    D.$('cmSeg').hidden = !open; el.hidden = board; D.$('bdMain').hidden = !board;
    for (const b of D.$('cmSeg').children) b.setAttribute('aria-pressed', b.dataset.sec === sec);
    if (board) { self.BoardUI.render(); return; }
    if (!ready()) { el.innerHTML = `<div class="card cm-empty"><h2>커뮤니티 준비 중</h2><p class="hint">곧 친구와 그룹을 만들 수 있어요. 지금은 혼자 쓰는 기능만 돼요.</p></div>`; return; }
    if (!uid && D.me()?.banned) { el.innerHTML = `<div class="card cm-empty" id="banCard"><h2>커뮤니티를 쓸 수 없어요</h2><p class="hint">관리자가 이 계정의 친구·그룹 사용을 막았어요. 출석과 체육관은 그대로 쓸 수 있어요.</p></div>`; return; }
    if (!uid && D.me()) { renderVerify(el); return; }
    if (!uid) { el.innerHTML = `<div class="card cm-empty"><h2>커뮤니티</h2><p class="hint">커뮤니티를 쓰려면 계정을 만들어 주세요. 친구와 그룹을 만들고 서로 출석을 응원할 수 있어요.</p><button class="go" type="button" data-cm="account">계정 만들기 · 로그인</button></div>`; return; }
    if (G) { renderGroup(); return; }
    const list = !gotGroups ? `<p class="hint">불러오는 중…</p>`
      : !groups.length ? `<p class="hint">아직 그룹이 없어요. 친구와 그룹을 만들어 보세요.</p>`
      : `<ul class="grps">${groups.map(g => `<li><button type="button" class="grp" data-cm="group" data-gid="${esc(g.gid)}"><span class="ge">${esc(g.emoji)}</span><b>${esc(g.name)}</b><small>${(g.members || []).length}명 · 오늘 ${doneCount(g)}명 운동</small></button></li>`).join('')}</ul>`;
    el.innerHTML = `${notice ? `<p class="cm-note" role="status">${esc(notice)}</p>` : ''}<div class="card"><h2>내 그룹</h2>${list}<div class="cm-btns"><button class="go" type="button" data-cm="new">+ 그룹 만들기</button><button class="ghost" type="button" data-cm="join">초대 코드로 들어가기</button></div></div>${palsHtml()}`;
  }

  // ---------- 이메일 인증 ----------
  let vmsg = '';
  function renderVerify(el) {
    const esc = D.esc, sent = D.mailSent();
    el.innerHTML = `<div class="card cm-empty" id="vrCard"><h2>이메일을 인증해 주세요</h2><p class="hint">${sent ? '확인 메일을 보냈어요. 메일 속 링크를 누르고 돌아오면 친구와 그룹이 열려요.' : '확인 메일을 받아 링크를 누르면 친구와 그룹이 열려요.'}</p>
      <p class="vr-mail">${esc(D.me().email)}</p>
      <p class="hint">출석과 체육관은 인증하지 않아도 쓸 수 있어요.${sent ? ' 메일이 안 보이면 스팸함도 확인해 주세요.' : ''}</p>
      <p class="vr-msg" role="status">${esc(vmsg)}</p>
      <div class="cm-btns">${sent ? '<button class="go" type="button" data-cm="vcheck">인증했어요</button><button class="ghost" type="button" data-cm="vsend">메일 다시 받기</button>' : '<button class="go" type="button" data-cm="vsend">확인 메일 받기</button>'}</div></div>`;
  }
  async function sendMail(b) {
    b.disabled = true; vmsg = '';
    try { await D.sendMail(); vmsg = '메일을 보냈어요.'; } catch (e) { vmsg = Cloud.errText(e); }
    render();
  }
  async function checkMail(b) {
    b.disabled = true; vmsg = '';
    try { if (await D.checkMail()) { D.sound('big'); return; } vmsg = '아직 인증되지 않았어요. 메일 속 링크를 먼저 눌러 주세요.'; } catch (e) { vmsg = Cloud.errText(e); }
    render();
  }

  // ---------- 친구 ----------
  // 아래 메뉴 '커뮤니티'에 받은 친구 요청 수
  function badge() {
    const n = uid ? CL.friendSplit(pals, uid).got.length : 0, t = document.querySelector('.tab[data-tab="community"]');
    if (!t) return;
    if (n) { t.dataset.n = n > 9 ? '9+' : n; t.setAttribute('aria-label', `커뮤니티, 친구 요청 ${n}개`); }
    else { delete t.dataset.n; t.removeAttribute('aria-label'); }
  }
  function palsHtml() {
    const esc = D.esc, t = D.today(), s = CL.friendSplit(pals, uid), code = CL.showFriendCode(D.me()?.code);
    const byName = l => [...l].sort((a, b) => (nameOf(a) < nameOf(b) ? -1 : 1));
    const got = byName(s.got).map(u => `<li class="fr-ask">${face(u, 'sm')}<b>${esc(nameOf(u))}</b><button class="go gp-sm" type="button" data-cm="fyes" data-uid="${esc(u)}">수락</button><button class="ghost gp-sm" type="button" data-cm="fno" data-uid="${esc(u)}">거절</button></li>`).join('');
    const live = u => self.Online.has(u), n = s.friends.filter(live).length;
    const on = byName(s.friends).sort((a, b) => live(b) - live(a)).map(u => `<li><button type="button" class="gp-row${live(u) ? ' live' : ''}" data-cm="member" data-uid="${esc(u)}">${face(u)}<b>${esc(nameOf(u))}</b><small>${live(u) ? '<i class="on">🟢 온라인</i>' : ''}${(cardOf(u)?.dates || []).includes(t) ? '✓ 오늘 운동' : '오늘은 아직'}</small></button><button class="fr-x" type="button" data-cm="fdrop" data-uid="${esc(u)}" aria-label="${esc(nameOf(u))} 친구 끊기">✕</button></li>`).join('');
    const sent = byName(s.sent).map(u => `<li><div class="gp-row">${face(u, 'sm')}<b>${esc(nameOf(u))}</b><small>수락 기다리는 중</small></div><button class="fr-x" type="button" data-cm="fdrop" data-sent="1" data-uid="${esc(u)}" aria-label="${esc(nameOf(u))}에게 보낸 요청 취소">✕</button></li>`).join('');
    return `<div class="card" id="frCard"><h2>친구${s.friends.length ? ` ${s.friends.length}명` : ''}${n ? ` <small class="on">🟢 ${n}명 온라인</small>` : ''}</h2>
      <div class="fc-row"><span>내 코드</span><b class="${code ? 'on' : ''}">${code || '만드는 중…'}</b>${code ? '<button class="ghost gp-sm" type="button" data-cm="fcopy">복사</button>' : ''}</div>
      ${got ? `<p class="fr-sub">친구 요청이 왔어요</p><ul class="fr-list">${got}</ul>` : ''}
      ${!gotPals ? '<p class="hint">불러오는 중…</p>' : on ? `<ul class="fr-list">${on}</ul>` : got || sent ? '' : '<p class="hint">아직 친구가 없어요. 내 코드를 알려 주거나 친구 코드를 적어 보세요.</p>'}
      ${sent ? `<p class="fr-sub">보낸 요청</p><ul class="fr-list">${sent}</ul>` : ''}
      <div class="cm-btns"><button class="go" type="button" data-cm="fadd">+ 친구 추가</button></div></div>`;
  }
  const palErr = e => (e && e.code === 'permission-denied' ? '지금은 할 수 없어요. 화면을 새로 열고 다시 해 주세요.' : Cloud.errText(e));
  async function copyMine(b) {
    try { await navigator.clipboard.writeText(CL.showFriendCode(D.me().code)); b.textContent = '복사됨'; } catch (e) { b.textContent = '길게 눌러 복사'; }
    setTimeout(() => { b.textContent = '복사'; }, 1800);
  }
  let addPeek = null; // {uid, code}
  function openAdd() {
    addPeek = null; D.$('faCode').value = ''; D.$('faErr').textContent = ''; D.$('faPeek').hidden = true; D.$('faGo').textContent = '확인'; D.$('faGo').disabled = false;
    D.$('frAdd').showModal(); D.$('faCode').focus();
  }
  async function addStep() {
    const err = D.$('faErr'), b = D.$('faGo'), code = CL.normCode(D.$('faCode').value);
    if (b.disabled) return;
    if (!addPeek) { // 1) 코드 확인 → 누구인지 보여 주기
      const bad = CL.checkFriendCode(code); err.textContent = bad; if (bad) return;
      b.disabled = true; err.textContent = '찾는 중…';
      try {
        const p = await Cloud.findFriend(code);
        if (CL.normCode(D.$('faCode').value) !== code) { err.textContent = ''; return; } // 찾는 사이에 코드를 고침
        if (!p) { err.textContent = '없는 코드예요.'; return; }
        if (p.card) cards[p.uid] = p.card;
        err.textContent = CL.friendProblem(pals, uid, p.uid);
        if (p.uid !== uid) { D.$('faPeek').textContent = (p.card && p.card.id) || '이름을 아직 안 적은 친구'; D.$('faPeek').hidden = false; }
        if (!err.textContent) { addPeek = { uid: p.uid, code }; b.textContent = CL.friendSplit(pals, uid).got.includes(p.uid) ? '수락하기' : '친구 요청 보내기'; }
      } catch (e) { err.textContent = palErr(e); } finally { b.disabled = false; }
      return;
    }
    b.disabled = true; err.textContent = '보내는 중…'; // 2) 요청 (상대가 먼저 보냈으면 바로 수락)
    const to = addPeek;
    try {
      if (CL.friendSplit(pals, uid).got.includes(to.uid)) await Cloud.acceptFriend(uid, to.uid);
      else await Cloud.askFriend(uid, to.uid, to.code);
      D.sound('big'); D.$('frAdd').close();
    } catch (e) { err.textContent = palErr(e); } finally { b.disabled = false; }
  }
  async function answer(b, yes) {
    const other = b.dataset.uid;
    if (yes && CL.friendSplit(pals, uid).friends.length >= CL.LIMITS.friends) { notice = `친구는 ${CL.LIMITS.friends}명까지 추가할 수 있어요.`; render(); return; }
    b.disabled = true; notice = '';
    try { await (yes ? Cloud.acceptFriend(uid, other) : Cloud.dropFriend(uid, other)); if (yes) D.sound('big'); }
    catch (e) { notice = palErr(e); render(); }
  }
  async function dropPal(other, sent) {
    const ok = await D.ask(sent ? `${nameOf(other)}님에게 보낸 친구 요청을 취소할까요?` : `${nameOf(other)}님과 친구를 끊을까요?`, sent ? '요청 취소' : '친구 끊기', '그대로 두기');
    if (!ok) return;
    notice = '';
    try { await Cloud.dropFriend(uid, other); } catch (e) { notice = palErr(e); render(); }
  }

  // ---------- 그룹 만들기 ----------
  let made = null; // {name, code}
  function openNew() {
    const p = CL.joinProblem(0, groups.length, false);
    D.$('gnForm').hidden = false; D.$('gnDone').hidden = true;
    D.$('gnName').value = ''; D.$('gnErr').textContent = p; D.$('gnGo').disabled = !!p;
    for (const x of D.$('gnEmo').children) x.setAttribute('aria-pressed', x === D.$('gnEmo').firstElementChild);
    D.$('grpNew').showModal(); D.$('gnName').focus();
  }
  async function createGroup() {
    const name = D.$('gnName').value.trim(), err = D.$('gnErr'), b = D.$('gnGo');
    const bad = CL.checkGroupName(name) || CL.joinProblem(0, groups.length, false);
    err.textContent = bad; if (bad || b.disabled) return;
    const emoji = D.$('gnEmo').querySelector('[aria-pressed=true]')?.dataset.emo || EMOJIS[0];
    b.disabled = true; err.textContent = '만드는 중…';
    try {
      const r = await Cloud.createGroup(uid, { name, emoji });
      D.sound('big'); showCode(name, r.code, false);
    } catch (e) { err.textContent = Cloud.errText(e); } finally { b.disabled = false; }
  }
  // 초대 코드 보여 주기 (만든 직후, 그룹 화면의 [초대])
  function showCode(name, code, open) {
    made = { name, code };
    D.$('gnForm').hidden = true; D.$('gnDone').hidden = false;
    D.$('gnDoneTitle').textContent = open ? `${name} 초대 코드` : '그룹을 만들었어요';
    D.$('gnCode').textContent = code; D.$('gnMsg').textContent = '';
    D.$('gnShare').hidden = !navigator.share;
    if (!D.$('grpNew').open) D.$('grpNew').showModal();
  }
  const shareText = () => `짐랭크 그룹 '${made.name}'에 들어와! 초대 코드: ${made.code} ${location.origin + location.pathname}`;
  async function copyCode() {
    try { await navigator.clipboard.writeText(made.code); D.$('gnMsg').textContent = '코드를 복사했어요.'; }
    catch (e) { D.$('gnMsg').textContent = '복사가 안 돼요. 코드를 길게 눌러 복사해 주세요.'; }
  }
  async function shareCode() { try { await navigator.share({ text: shareText() }); } catch (e) { /* 공유 창을 닫음 */ } }

  // ---------- 초대 코드로 들어가기 ----------
  let joinPeek = null;
  function openJoin() {
    joinPeek = null; D.$('gjCode').value = ''; D.$('gjErr').textContent = ''; D.$('gjPeek').hidden = true; D.$('gjGo').textContent = '확인'; D.$('gjGo').disabled = false;
    D.$('grpJoin').showModal(); D.$('gjCode').focus();
  }
  async function joinStep() {
    const err = D.$('gjErr'), b = D.$('gjGo'), code = CL.normCode(D.$('gjCode').value);
    if (b.disabled) return;
    if (!joinPeek) { // 1) 코드 확인 → 그룹 미리 보기
      const bad = CL.checkCode(code); err.textContent = bad; if (bad) return;
      b.disabled = true; err.textContent = '찾는 중…';
      try {
        const p = await Cloud.peekCode(code);
        if (!p) { err.textContent = '없는 코드예요.'; return; }
        const prob = CL.joinProblem(p.count, groups.length, groups.some(g => g.gid === p.gid));
        D.$('gjPeek').textContent = `${p.emoji} ${p.name} · ${p.count}명`; D.$('gjPeek').hidden = false;
        err.textContent = prob;
        if (!prob) { joinPeek = { ...p, code }; b.textContent = '들어가기'; }
      } catch (e) { err.textContent = Cloud.errText(e); } finally { b.disabled = false; }
      return;
    }
    b.disabled = true; err.textContent = '들어가는 중…'; // 2) 들어가기
    try {
      const gid = await Cloud.joinGroup(uid, joinPeek.code);
      D.sound('big'); D.$('grpJoin').close();
      openGroup(gid);
    } catch (e) { err.textContent = Cloud.errText(e); } finally { b.disabled = false; }
  }

  // ---------- 그룹 화면 ----------
  // G = {gid, group, posts, live, stops, open:Set(pid), comments:{pid:[]}, cstops:{pid:fn}, nodes:Map(pid→article)}
  function openGroup(gid) {
    if (!gid) return;
    closeGroup();
    G = { gid, group: groups.find(g => g.gid === gid) || null, posts: null, live: false, stops: [], open: new Set(), comments: {}, cstops: {}, nodes: new Map(), fresh: false };
    startGroup();
    root().innerHTML = ''; render(); scrollTo(0, 0);
  }
  function startGroup() {
    if (!G || G.live) return;
    const gid = G.gid, mine = () => G && G.gid === gid;
    G.stops.push(Cloud.watchGroup(gid, g => {
      if (!mine()) return;
      G.group = g;
      if (!G.fresh) { G.fresh = true; Cloud.getCards(g.members || []).then(c => { Object.assign(cards, c); render(); }, () => {}); }
      else needCards(g.members);
      render();
      if (D.$('grpMore').open) openMore(); // 메뉴가 열려 있으면 멤버·방장 바뀜을 바로 보여 준다
    }, () => gone(gid)));
    G.stops.push(Cloud.watchPosts(gid, ps => { if (!mine()) return; G.posts = ps; needCards(ps.map(p => p.author), ps); render(); }, () => gone(gid)));
    for (const pid of G.open) watchC(pid);
    G.live = true;
  }
  function stopGroup() {
    if (!G) return;
    G.stops.forEach(f => f()); G.stops = [];
    Object.values(G.cstops).forEach(f => f()); G.cstops = {};
    G.live = false;
  }
  function closeGroup() { stopGroup(); G = null; }
  // 내보내졌거나 그룹이 지워짐: 목록으로 돌아가 안내
  function gone(gid) {
    if (!G || G.gid !== gid) return;
    const was = G.group && G.group.name, bye = G.bye; // bye: 내가 나가기·지우기를 눌렀을 때의 안내
    closeGroup();
    for (const id of ['postDlg', 'grpNew', 'grpMore']) if (D.$(id).open) D.$(id).close();
    notice = bye || (was ? `'${was}' 그룹에서 나왔어요.` : '이 그룹에서 나왔어요.');
    setTimeout(() => { notice = ''; if (!G) render(); }, 6000);
    root().innerHTML = ''; render();
  }

  function renderGroup() {
    const el = root(), esc = D.esc, gid = G.gid, g = G.group;
    if (!g) { el.innerHTML = `<div class="card"><button class="linkbtn" type="button" data-cm="back">‹ 내 그룹</button><p class="hint">불러오는 중…</p></div>`; return; }
    if (el.querySelector('.gp')?.dataset.gp !== gid) {
      el.innerHTML = `<div class="gp" data-gp="${esc(gid)}">
<div class="card"><div class="gp-top"><button class="gp-back" type="button" data-cm="back" aria-label="내 그룹 목록으로">‹</button><span class="ge" id="gpEmo"></span><h2 id="gpName"></h2><button class="ghost gp-sm" type="button" data-cm="invite">초대</button><button class="ghost gp-sm" type="button" data-cm="more" id="gpMore" aria-label="그룹 메뉴">⋯</button></div>
<p class="gp-today" id="gpToday"></p></div>
<div class="card"><h3 class="gp-h">이번 주 출석 순위</h3><ol class="gp-rank" id="gpRank"></ol></div>
<div class="card"><div class="gp-fh"><h3 class="gp-h">오운완</h3><button class="go gp-sm" type="button" data-cm="write">글쓰기</button></div><div class="gp-feed" id="gpFeed"></div></div>
</div>`;
      G.nodes = new Map();
    }
    D.$('gpEmo').textContent = g.emoji; D.$('gpName').textContent = g.name;
    const t = D.today(), ms = (g.members || []).map(u => ({ uid: u, id: nameOf(u), dates: (cardOf(u) || {}).dates || [], shots: (cardOf(u) || {}).shots || [] }));
    const live = u => self.Online.has(u);
    D.$('gpToday').innerHTML = `<b>오늘 운동</b> ` + CL.doneToday(ms, t).sort((a, b) => b.done - a.done)
      .map(r => `<button type="button" class="gp-who${r.done ? ' on' : ''}" data-cm="member" data-uid="${esc(r.uid)}">${live(r.uid) ? '🟢' : ''}${r.done ? '✓' : '·'}${esc(r.id)}${r.shot ? ' 📸' : ''}</button>`).join(' ');
    D.$('gpRank').innerHTML = CL.weekRank(ms, t).map(r => `<li><button type="button" class="gp-row${live(r.uid) ? ' live' : ''}" data-cm="member" data-uid="${esc(r.uid)}">
<span class="gp-n">${r.rank}</span><span class="gp-md">${r.rank === 1 && r.days ? '🥇' : ''}</span>${face(r.uid)}<b>${esc(r.id)}${live(r.uid) ? ' <i class="on" aria-label="온라인">🟢</i>' : ''}</b>${r.shots ? `<span class="gp-shot" aria-label="사진 인증 ${r.shots}일">📸${r.shots}</span>` : ''}<span class="gp-d">${r.days}일</span></button></li>`).join('');
    renderFeed();
  }

  function renderFeed() {
    const feed = D.$('gpFeed'), esc = D.esc, me = D.me();
    if (!feed) return;
    if (!G.posts) { feed.innerHTML = `<p class="hint">불러오는 중…</p>`; G.nodes.clear(); return; }
    if (!G.posts.length) { feed.innerHTML = `<p class="hint">아직 글이 없어요. 오늘 운동을 자랑해 보세요.</p>`; G.nodes.clear(); return; }
    feed.querySelector(':scope > .hint')?.remove();
    const keep = new Set(G.posts.map(p => p.pid));
    for (const [pid, n] of G.nodes) if (!keep.has(pid)) { n.remove(); G.nodes.delete(pid); if (G.cstops[pid]) { G.cstops[pid](); delete G.cstops[pid]; } G.open.delete(pid); }
    G.posts.forEach((p, i) => {
      let n = G.nodes.get(p.pid);
      if (!n) { // 댓글 칸(입력 중인 글)은 한 번만 만들고, 나머지만 새로 그린다
        n = document.createElement('article'); n.className = 'post'; n.dataset.pid = p.pid;
        n.innerHTML = `<div class="p-main" role="button" tabindex="0" data-cm="toggle" data-pid="${esc(p.pid)}"></div><div class="p-bar"></div>
<div class="p-cmts" hidden><ul class="p-list"></ul><div class="p-form" data-pid="${esc(p.pid)}"><input maxlength="${CL.LIMITS.comment}" placeholder="댓글 달기 (100자까지)" aria-label="댓글"><button class="go gp-sm" type="button" data-cm="csend" data-pid="${esc(p.pid)}">올리기</button></div><p class="err p-err" role="alert"></p></div>`;
        G.nodes.set(p.pid, n);
      }
      if (feed.children[i] !== n) feed.insertBefore(n, feed.children[i] || null);
      const open = G.open.has(p.pid);
      n.querySelector('.p-main').setAttribute('aria-expanded', open);
      n.querySelector('.p-main').innerHTML = `<div class="p-head">${face(p.author, 'sm')}<b>${esc(nameOf(p.author))}</b><small>${esc(whenOf(p.at))}${p.parts && p.parts.length ? ' · ' + esc(p.parts.join('·')) : ''}${p.shot === true ? ' · 📸 인증' : ''}</small></div>${p.text ? `<p class="p-text">${esc(p.text)}</p>` : ''}`;
      n.querySelector('.p-bar').innerHTML = CL.CHEERS.map(([k, em]) => {
        const list = (p.cheers && p.cheers[k]) || [], on = !!me && list.includes(me.uid);
        return `<button type="button" class="p-cheer" data-cm="cheer" data-pid="${esc(p.pid)}" data-kind="${k}" aria-pressed="${on}" aria-label="${em} 응원 ${list.length}">${em} <span>${list.length}</span></button>`;
      }).join('') + `<button type="button" class="linkbtn p-cn" data-cm="toggle" data-pid="${esc(p.pid)}">댓글 ${p.n || 0}</button>`
        + (me && p.author === me.uid ? `<button type="button" class="linkbtn p-del" data-cm="pdel" data-pid="${esc(p.pid)}">지우기</button>` : repBtn(p.pid, '', 'p-del'));
      n.querySelector('.p-cmts').hidden = !open;
      if (open) n.querySelector('.p-list').innerHTML = (G.comments[p.pid] || []).map(c => `<li><b>${esc(nameOf(c.author))}</b> ${esc(c.text)}${me && c.author === me.uid ? ` <button type="button" class="linkbtn" data-cm="cdel" data-pid="${esc(p.pid)}" data-cid="${esc(c.cid)}">지우기</button>` : ' ' + repBtn(p.pid, c.cid, '')}</li>`).join('') || `<li class="hint">첫 댓글을 달아 보세요.</li>`;
    });
  }

  // 오늘이면 '오늘 19:20', 어제면 '어제 19:20', 그 전은 '12월 18일'
  function whenOf(at) {
    const t = at && at.toDate ? at.toDate() : new Date();
    const p2 = x => String(x).padStart(2, '0'), day = `${t.getFullYear()}-${p2(t.getMonth() + 1)}-${p2(t.getDate())}`, hm = `${p2(t.getHours())}:${p2(t.getMinutes())}`;
    const today = D.today(), y = new Date(today + 'T12:00'); y.setDate(y.getDate() - 1);
    const yday = `${y.getFullYear()}-${p2(y.getMonth() + 1)}-${p2(y.getDate())}`;
    return day === today ? `오늘 ${hm}` : day === yday ? `어제 ${hm}` : `${t.getMonth() + 1}월 ${t.getDate()}일`;
  }

  function toggleComments(pid) {
    if (!G || !pid) return;
    if (G.open.has(pid)) { G.open.delete(pid); if (G.cstops[pid]) { G.cstops[pid](); delete G.cstops[pid]; } }
    else { G.open.add(pid); watchC(pid); }
    renderFeed();
    if (G.open.has(pid)) G.nodes.get(pid)?.querySelector('.p-form input')?.focus({ preventScroll: true });
  }
  function watchC(pid) {
    if (!G || G.cstops[pid]) return;
    const gid = G.gid;
    G.cstops[pid] = Cloud.watchComments(gid, pid, list => {
      if (!G || G.gid !== gid) return;
      G.comments[pid] = list; needCards(list.map(c => c.author)); renderFeed();
    });
  }
  async function doCheer(pid, kind) {
    const p = G && G.posts && G.posts.find(x => x.pid === pid), me = D.me();
    if (!p || !me) return;
    D.sound('tap');
    const on = !((p.cheers && p.cheers[kind]) || []).includes(me.uid);
    try { await Cloud.cheer(G.gid, pid, me.uid, kind, on); } catch (e) { /* 화면은 서버 값으로 돌아온다 */ }
  }
  async function sendComment(pid) {
    const n = G && G.nodes.get(pid); if (!n) return;
    const inp = n.querySelector('.p-form input'), err = n.querySelector('.p-err'), text = inp.value.trim();
    const bad = CL.checkComment(text); err.textContent = bad; if (bad) return;
    inp.value = ''; D.sound('tap');
    try { await Cloud.addComment(G.gid, pid, uid, text); } catch (e) { inp.value = text; err.textContent = Cloud.errText(e); }
  }
  async function delComment(pid, cid) {
    if (!(await D.ask('이 댓글을 지울까요?', '지우기', '취소'))) return;
    try { await Cloud.deleteComment(G.gid, pid, cid); } catch (e) { const n = G && G.nodes.get(pid); if (n) n.querySelector('.p-err').textContent = Cloud.errText(e); }
  }
  const told = new Set(); // 이번에 신고한 글·댓글
  const repBtn = (pid, cid, cls) => (told.has(pid + '/' + cid) ? `<span class="p-told ${cls}">신고함</span>` : `<button type="button" class="linkbtn p-rep ${cls}" data-cm="rep" data-pid="${D.esc(pid)}" data-cid="${D.esc(cid)}">신고</button>`);
  async function report(pid, cid) {
    const gid = G && G.gid, x = G && (cid ? (G.comments[pid] || []).find(c => c.cid === cid) : (G.posts || []).find(p => p.pid === pid));
    if (!x || !(await D.ask(`이 ${cid ? '댓글' : '글'}을 신고할까요?\n관리자가 내용을 보고 지울 수 있어요. 누가 신고했는지는 글쓴이에게 알리지 않아요.`, '신고하기', '취소'))) return;
    try { await Cloud.report(uid, { gid, pid, cid, author: x.author, text: x.text }); }
    catch (e) { if (e.code !== 'reported') { D.ask(Cloud.errText(e), '확인', '닫기'); return; } }
    told.add(pid + '/' + cid); if (G) renderFeed();
  }
  async function delPost(pid) {
    if (!(await D.ask('이 글을 지울까요?\n댓글도 같이 지워져요.', '지우기', '취소'))) return;
    try { await Cloud.deletePost(G.gid, pid); } catch (e) { const n = G && G.nodes.get(pid); if (n) n.querySelector('.p-err').textContent = Cloud.errText(e); }
  }

  // ---------- [⋯] 그룹 메뉴: 누구나 나가기, 방장은 멤버 내보내기·그룹 지우기 ----------
  function openMore() {
    if (!G || !G.group) return;
    const g = G.group, me = D.me(), owner = !!me && g.owner === me.uid, esc = D.esc;
    const others = (g.members || []).filter(u => !me || u !== me.uid);
    D.$('gmTitle').textContent = `${g.emoji} ${g.name}`;
    D.$('gmBody').innerHTML = (owner
      ? `<h3 class="gp-h">멤버 내보내기</h3>` + (others.length
        ? `<ul class="gm-list">${others.map(u => `<li>${face(u, 'sm')}<b>${esc(nameOf(u))}</b><button class="ghost gp-sm" type="button" data-gm="kick" data-uid="${esc(u)}">내보내기</button></li>`).join('')}</ul>`
        : `<p class="hint">아직 다른 멤버가 없어요.</p>`)
      : `<p class="hint">방장: ${esc(nameOf(g.owner))}</p>`)
      + `<div class="gm-btns"><button class="ghost" type="button" data-gm="leave">그룹 나가기</button>${owner ? `<button class="ghost gm-danger" type="button" data-gm="delete">그룹 지우기</button>` : ''}</div><p class="err" id="gmErr" role="alert"></p>`;
    if (!D.$('grpMore').open) D.$('grpMore').showModal();
  }
  async function onMore(e) {
    if (e.target.closest('[data-close]')) { D.$('grpMore').close(); return; }
    const b = e.target.closest('[data-gm]');
    if (!b || !G || !G.group) return;
    const k = b.dataset.gm, gid = G.gid, g = G.group;
    if (k === 'kick') {
      const who = b.dataset.uid;
      if (!(await D.ask(`${nameOf(who)}님을 그룹에서 내보낼까요?`, '내보내기', '취소'))) return;
      try { await Cloud.kick(gid, who); if (D.$('grpMore').open) openMore(); } catch (er) { if (D.$('gmErr')) D.$('gmErr').textContent = Cloud.errText(er); }
    } else if (k === 'leave') {
      const last = (g.members || []).length <= 1;
      if (!(await D.ask(last ? '그룹에서 나갈까요?\n마지막 멤버라서 그룹도 지워져요.' : '그룹에서 나갈까요?', '나가기', '취소'))) return;
      bye(gid, `'${g.name}' 그룹에서 나왔어요.`, () => Cloud.leaveGroup(uid, gid));
    } else if (k === 'delete') {
      if (!(await D.ask('그룹을 지울까요? 글과 댓글도 모두 지워져요.', '지우기', '취소'))) return;
      bye(gid, `'${g.name}' 그룹을 지웠어요.`, () => Cloud.deleteGroup(gid));
    }
  }
  // 나가기·지우기: 끝나면(또는 그 전에 서버가 알려 오면) gone() 이 목록으로 돌려보낸다
  async function bye(gid, msg, act) {
    if (!G || G.gid !== gid) return;
    G.bye = msg;
    if (D.$('gmErr')) D.$('gmErr').textContent = '처리하는 중…';
    try { await act(); if (G && G.gid === gid) gone(gid); }
    catch (er) { if (G && G.gid === gid) { G.bye = null; if (D.$('gmErr')) D.$('gmErr').textContent = Cloud.errText(er); } }
  }

  // ---------- 글쓰기 (그룹 화면의 [글쓰기]) ----------
  function openWrite() {
    if (!G) return;
    const log = D.log(D.today());
    D.$('pdText').value = ''; D.$('pdCount').textContent = `0/${CL.LIMITS.post}`;
    D.$('pdParts').textContent = log ? `오늘 운동: ${(log.parts || []).join('·') || '부위 없음'}` : '';
    D.$('pdErr').textContent = log ? '' : '오늘 출석을 먼저 저장해 주세요.';
    D.$('pdGo').disabled = !log; D.$('pdText').disabled = !log;
    D.$('pdTitle').textContent = `${G.group ? G.group.name + '에 ' : ''}오운완 자랑`;
    D.$('postDlg').showModal(); if (log) D.$('pdText').focus();
  }
  async function sendPost() {
    const b = D.$('pdGo'), err = D.$('pdErr'), text = D.$('pdText').value.trim(), log = D.log(D.today());
    if (b.disabled || !G) return;
    if (!log) { err.textContent = '오늘 출석을 먼저 저장해 주세요.'; return; }
    const bad = CL.checkPost(text); err.textContent = bad; if (bad) return;
    b.disabled = true; err.textContent = '올리는 중…';
    try { await Cloud.addPost(G.gid, uid, { date: log.date || D.today(), parts: log.parts || [], text, shot: !!log.shot }); D.sound('big'); D.$('postDlg').close(); }
    catch (e) { err.textContent = Cloud.errText(e); } finally { b.disabled = false; }
  }
  // 여러 그룹에 같은 글 (홈의 자랑하기)
  function postToGroups(gids, { date, parts, text, shot }) {
    const bad = CL.checkPost(text);
    if (bad) return Promise.reject(Object.assign(new Error(bad), { code: 'bad-post', msg: bad }));
    return Promise.all(gids.map(g => Cloud.addPost(g, uid, { date, parts, text, shot })));
  }

  // ---------- 홈의 [그룹에 자랑하기] ----------
  const bragOff = new Set(); // 고르지 않은 그룹 (기본은 모든 그룹)
  function renderBrag() {
    if (!D) return;
    const row = D.$('bragRow'), on = ready() && !!uid && groups.length > 0;
    row.hidden = !on; if (!on) return;
    const ck = D.$('brag').checked;
    D.$('bragText').hidden = !ck;
    const gs = D.$('bragGrps'); gs.hidden = !ck || groups.length < 2;
    gs.innerHTML = groups.map(g => `<button type="button" class="chip" data-gid="${D.esc(g.gid)}" aria-pressed="${!bragOff.has(g.gid)}">${D.esc(g.emoji)} ${D.esc(g.name)}</button>`).join('');
  }
  // 출석을 새로 저장한 뒤 index.html 이 부른다
  async function brag({ date, parts, shot }) {
    if (!D || D.$('bragRow').hidden || !D.$('brag').checked) return;
    const gids = groups.map(g => g.gid).filter(g => !bragOff.has(g)), msg = D.$('bragMsg'), text = D.$('bragText').value.trim();
    if (!gids.length) return;
    msg.classList.remove('ok'); msg.textContent = '그룹에 올리는 중…';
    try {
      await postToGroups(gids, { date, parts, text, shot });
      D.sound('big'); D.$('bragText').value = '';
      msg.classList.add('ok'); msg.textContent = `그룹 ${gids.length}개에 자랑했어요.`;
      setTimeout(() => { if (msg.classList.contains('ok')) msg.textContent = ''; }, 4000);
    } catch (e) { msg.textContent = e.msg || Cloud.errText(e); }
  }

  // ---------- 얼굴 사진 ----------
  // 카드의 캐릭터를 3D로 찍은 그림. 키 = JSON.stringify([look, shape, rank]), 이 기기에 30개까지 기억
  const FACE_KEY = 'gymrank-faces2', FACE_MAX = 30;
  let faceMem = null;
  const faceQ = [], faceCard = new Map();
  let faceBusy = false;
  const faceStore = () => { if (!faceMem) { try { faceMem = JSON.parse(localStorage.getItem(FACE_KEY)) || []; } catch (e) { faceMem = []; } } return faceMem; };
  const faceKey = c => JSON.stringify([c.look, c.shape, c.rank]);
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  function faceOf(card) {
    const fb = `img/avatar-${(card && card.rank) || 0}.png`;
    if (card && CL.picOk(card.pic)) return card.pic; // 직접 고른 프로필 사진
    if (!card || !card.look) return fb;
    const k = faceKey(card), hit = faceStore().find(x => x[0] === k);
    if (hit) return hit[1];
    if (!self.Char3D) return fb;
    if (!faceCard.has(k)) { faceCard.set(k, card); faceQ.push(k); pumpFaces(); }
    return fb;
  }
  function pumpFaces() { // 한 번에 하나씩, 화면이 멈추지 않게
    if (faceBusy || !faceQ.length) return;
    faceBusy = true;
    const k = faceQ.shift(), c = faceCard.get(k);
    Char3D.prepare(self.ProfileLogic.normLook(c.look)).then(() => setTimeout(() => {
      let url = null;
      try { url = Char3D.snapshot({ look: self.ProfileLogic.normLook(c.look), rank: c.rank || 0, shape: c.shape }, 128); } catch (e) { /* 예전 그림 그대로 */ }
      if (url) {
        const st = faceStore(); st.push([k, url]);
        while (st.length > FACE_MAX) st.shift();
        try { localStorage.setItem(FACE_KEY, JSON.stringify(st)); } catch (e) { st.splice(0, st.length - 5); try { localStorage.setItem(FACE_KEY, JSON.stringify(st)); } catch (e2) { /* 기억은 못 해도 화면엔 보임 */ } }
        const h = hash(k);
        document.querySelectorAll(`img[data-fk="${h}"]`).forEach(i => { i.src = url; });
      }
      faceBusy = false; pumpFaces();
    }, 30));
  }
  function face(u, cls) {
    const c = cardOf(u), src = faceOf(c);
    return `<img class="face${cls ? ' ' + cls : ''}" alt="" src="${D.esc(src)}"${c && c.look && !CL.picOk(c.pic) ? ` data-fk="${hash(faceKey(c))}"` : ''}>`;
  }

  self.CommunityUI = {
    mount, show, hide, refresh, render, face, nameOf, whenOf, need: uids => needCards(uids), cardOf, showCode, openGroup, postToGroups, brag, faceOf,
    _state: () => ({ uid, groups, cards, G }), _D: () => D, _cardOf: cardOf,
    needCard: async u => { const c = await Cloud.getCards([u]); if (c[u]) { cards[u] = c[u]; render(); } },
    onlineChanged: () => { render(); self.WhoCard.refresh(); },
    relation: other => CL.relation(pals, uid, other),
    keep: list => { for (const c of list) cards[c.uid] = c; }, // 시즌 순위에서 받은 카드도 얼굴·정보 카드에 쓴다
    askHere: (other, room) => Cloud.askFriendHere(uid, other, room),
    accept: other => Cloud.acceptFriend(uid, other),
    roomVia: room => CL.roomVia(pals, groups, uid, room), // 그 체육관에서 채팅할 자격
  };
})();
