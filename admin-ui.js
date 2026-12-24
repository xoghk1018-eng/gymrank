// 짐랭크 관리 화면 (관리자 계정에만 보임). 막는 일은 서버 규칙(firestore.rules 의 isAdmin)이 하고, 여기는 화면만.
// 설계: docs/2026-12-20-admin-design.md. index.html 이 AdminUI.mount(deps) 를 한 번 부른다.
(function () {
  const CL = self.CommunityLogic;
  let D = null;        // {$, esc, ask, me, today, rankName, notice}
  let tab = 'members';
  let list = [], next = null, counts = null, q = '', seq = 0; // 회원
  let mails = {};      // 누른 회원의 이메일 {uid: 글}. 창을 닫으면 잊는다
  let bans = [], reports = null, stops = [];
  let msg = '';

  const body = () => D.$('adBody');
  const open = () => D.$('admDlg').open;
  const errText = e => (e && e.code === 'permission-denied' ? '관리자 계정으로만 할 수 있어요.' : Cloud.errText(e));

  function mount(deps) {
    D = deps;
    D.$('admBtn').addEventListener('click', show);
    D.$('admDlg').addEventListener('click', onClick);
    D.$('admDlg').addEventListener('close', stop);
    D.$('admDlg').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'adQ') { e.preventDefault(); find(); } });
    D.$('admDlg').addEventListener('input', e => { if (e.target.id === 'adText') D.$('adCount').textContent = `${e.target.value.trim().length}/200`; });
  }
  function show() {
    if (!D.me()?.admin) return;
    tab = 'members'; q = ''; list = []; next = null; counts = null; reports = null; bans = []; msg = '';
    D.$('admDlg').showModal();
    stops = [
      Cloud.watchBans(l => { bans = l; if (tab === 'members') draw(); }, fail),
      Cloud.watchReports(l => { reports = l; drawTabs(); if (tab === 'reports') draw(); }, fail),
    ];
    draw(); load(true);
    Cloud.memberCounts(D.today()).then(c => { counts = c; if (tab === 'members') draw(); }, fail);
  }
  function stop() { stops.forEach(f => f()); stops = []; mails = {}; body().innerHTML = ''; }
  function fail(e) { msg = errText(e); if (open()) D.$('adMsg').textContent = msg; }

  async function load(first) {
    const my = ++seq;
    try {
      const r = await Cloud.members(q, first ? null : next);
      if (my !== seq) return; // 그 사이에 다른 이름을 찾음
      list = first ? r.list : [...list, ...r.list]; next = r.next; msg = '';
      if (tab === 'members') draw();
    } catch (e) { fail(e); }
  }
  function find() { q = D.$('adQ').value.trim(); list = []; next = null; load(true); }

  function drawTabs() {
    const n = reports ? reports.length : 0;
    for (const b of D.$('adTabs').children) {
      b.setAttribute('aria-selected', b.dataset.ad === tab);
      if (b.dataset.ad === 'reports') b.textContent = n ? `신고 ${n}` : '신고';
    }
  }
  function draw() {
    if (!open()) return;
    drawTabs(); D.$('adMsg').textContent = msg;
    if (tab === 'members') drawMembers();
    else if (tab === 'notice') drawNotice();
    else drawReports();
  }
  const banned = uid => bans.some(b => b.uid === uid);
  function drawMembers() {
    const esc = D.esc, t = D.today(), typing = document.activeElement?.id === 'adQ', was = D.$('adQ') ? D.$('adQ').value : q;
    const row = (uid, name, sub) => `<li><div class="gp-row"><b>${esc(name || '이름 없음')}</b><small>${sub}</small>${uid in mails ? `<small class="ad-addr">📧 ${esc(mails[uid] || '아직 없어요. 이 회원이 새 버전을 켜면 보여요.')}</small>` : `<button class="ad-mail" type="button" data-ad="mail" data-uid="${esc(uid)}" aria-label="${esc(name)} 이메일 보기">📧 이메일 보기</button>`}</div>${uid === D.me().uid ? '<span class="ad-me">나</span>' : `<button class="ghost gp-sm" type="button" data-ad="${banned(uid) ? 'unban' : 'ban'}" data-uid="${esc(uid)}" data-name="${esc(name)}">${banned(uid) ? '풀기' : '막기'}</button>`}</li>`;
    const off = bans.filter(b => !list.some(m => m.uid === b.uid)); // 목록에 안 나온 막힌 회원도 풀 수 있게
    body().innerHTML = `<div class="ad-sum"><div><b>${counts ? counts.all : '…'}</b><span>전체 회원</span></div><div><b>${counts ? counts.today : '…'}</b><span>오늘 운동</span></div><div><b>${bans.length}</b><span>막힌 회원</span></div></div>
      <div class="ad-find"><input id="adQ" maxlength="12" placeholder="이름으로 찾기" aria-label="이름으로 찾기" value="${esc(was)}"><button class="go gp-sm" type="button" data-ad="find">찾기</button></div>
      <ul class="fr-list">${list.map(m => row(m.uid, m.card.id, `${esc(D.rankName(m.card.rank))} · 출석 ${Number(m.card.count) || 0}회${(m.card.dates || []).includes(t) ? ' · ✓ 오늘' : ''}`)).join('')}</ul>
      ${list.length ? '' : `<p class="hint">${counts ? '찾는 회원이 없어요.' : '불러오는 중…'}</p>`}
      ${next ? '<button class="ghost" type="button" data-ad="more" style="width:100%;margin-top:8px">더 보기</button>' : ''}
      ${off.length ? `<p class="fr-sub">막힌 회원</p><ul class="fr-list">${off.map(b => row(b.uid, b.name, '막힘')).join('')}</ul>` : ''}`;
    if (typing) { const i = D.$('adQ'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  }
  function drawNotice() {
    const n = D.notice();
    body().innerHTML = `<p class="hint">모든 사람의 홈 위쪽에 보여요.</p>${n ? `<p class="ad-now">지금 공지: ${D.esc(n.text)}</p>` : ''}
      <label for="adText">새 공지</label><textarea id="adText" rows="4" maxlength="200" placeholder="예: 미니게임이 나왔어요!"></textarea><p class="hint" id="adCount">0/200</p>
      <div class="cm-btns"><button class="go" type="button" data-ad="post">올리기</button>${n ? '<button class="ghost" type="button" data-ad="down">지금 공지 내리기</button>' : ''}</div>`;
  }
  const kind = r => (r.gid === 'room' ? '채팅' : r.cid ? '댓글' : '글');
  function drawReports() {
    const esc = D.esc;
    body().innerHTML = !reports ? '<p class="hint">불러오는 중…</p>' : !reports.length ? '<p class="hint">신고된 글이 없어요.</p>'
      : `<ul class="ad-reps">${reports.map(r => `<li data-rid="${esc(r.rid)}"><small>신고된 ${r.gid === 'board' ? '게시판 ' : ''}${kind(r)}${banned(r.author) ? ' · 이미 막은 회원' : ''}</small><p>${esc(r.text) || '(글 없이 출석만 자랑함)'}</p>
        <div class="ad-acts"><button class="go gp-sm" type="button" data-ad="rdel">글 지우기</button>${banned(r.author) || r.author === D.me().uid ? '' : '<button class="ghost gp-sm" type="button" data-ad="rban">회원 막기</button>'}<button class="ghost gp-sm" type="button" data-ad="rok">문제없음</button></div></li>`).join('')}</ul>`;
  }

  async function onClick(e) {
    if (e.target.closest('[data-close]')) { D.$('admDlg').close(); return; }
    const b = e.target.closest('[data-ad]'); if (!b) return;
    const k = b.dataset.ad;
    if (k === 'members' || k === 'notice' || k === 'reports') { tab = k; msg = ''; draw(); return; }
    if (k === 'find') { find(); return; }
    const uid = b.dataset.uid, name = b.dataset.name || '', r = reports && reports.find(x => x.rid === b.closest('[data-rid]')?.dataset.rid);
    const text = D.$('adText') ? D.$('adText').value.trim() : '';
    const jobs = { // [확인 질문, 확인 단추, 할 일, 끝난 뒤 말]
      more: [null, '', () => load(false), ''],
      mail: [null, '', async () => { const m = await Cloud.emailOf(uid); if (open()) mails[uid] = m; }, ''],
      ban: [`${name}님을 막을까요?\n친구·그룹·글쓰기를 못 하게 돼요. 출석과 체육관은 쓸 수 있어요.`, '막기', () => Cloud.ban(uid, name), `${name}님을 막았어요.`],
      unban: [`${name}님을 풀어 줄까요?`, '풀기', () => Cloud.unban(uid), `${name}님을 풀었어요.`],
      post: [`이 공지를 모든 사람에게 보여 줄까요?\n\n${text}`, '올리기', () => Cloud.setNotice(text), '공지를 올렸어요.'],
      down: ['지금 공지를 내릴까요?', '내리기', () => Cloud.clearNotice(), '공지를 내렸어요.'],
      rdel: [r && r.cid ? `이 ${kind(r)}을 지울까요?` : '이 글을 지울까요?\n댓글도 같이 지워져요.', '지우기', () => Cloud.removeReported(r), '지웠어요.'],
      rban: ['이 글을 쓴 회원을 막을까요?\n친구·그룹·글쓰기를 못 하게 돼요. 글은 따로 지워 주세요.', '막기', async () => { const c = await Cloud.getCards([r.author]); await Cloud.ban(r.author, c[r.author]?.id || ''); }, '회원을 막았어요.'],
      rok: ['문제없는 글로 볼까요?\n신고만 지워지고 글은 그대로 있어요.', '문제없음', () => Cloud.dropReport(r.rid), '신고를 지웠어요.'],
    }[k];
    if (!jobs || (k[0] === 'r' && !r)) return;
    if (k === 'post') { const bad = CL.checkNotice(text); if (bad) { D.$('adMsg').textContent = bad; return; } }
    if (jobs[0] && !(await D.ask(jobs[0], jobs[1], '취소'))) return;
    b.disabled = true; msg = '';
    try { await jobs[2](); msg = jobs[3]; } catch (er) { msg = errText(er); if (k === 'post') { D.$('adMsg').textContent = msg; b.disabled = false; return; } }
    draw();
  }

  self.AdminUI = { mount, show };
})();
