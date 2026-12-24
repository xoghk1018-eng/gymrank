// 짐랭크 자유게시판 (커뮤니티 탭 위쪽 [자유게시판]). 서버 일은 self.Cloud, 글자 규칙은 self.CommunityLogic, 막는 일은 firestore.rules 의 board.
// index.html 이 BoardUI.mount(deps) 를 한 번 부르고, 언제 보일지는 community-ui.js 가 정한다 (show · hide · render · reset).
// 무료 사용량을 아끼려고 목록은 20개씩 한 번만 읽고(실시간 아님), 열어 본 글 하나만 실시간으로 듣는다.
(function () {
  const CL = self.CommunityLogic;
  let D = null;                     // {$, esc, sound, ask, me, face, name, need, when, who}
  let cat = '';                     // 보고 있는 말머리 ('' = 전체)
  let list = null, next = null, at = 0, seq = 0, err = '', more = false; // 목록 (null = 불러오는 중)
  let P = null;                     // 열어 본 글 {pid, post, comments, stops}
  let wcat = 'free';                // 쓰는 글의 말머리
  let note = '';                    // 목록 위에 잠깐 보이는 안내
  const told = new Set();           // 이번에 신고한 글·댓글

  const root = () => D.$('bdMain');
  const shown = () => D && !D.$('s-community').hidden && !root().hidden;
  const errText = e => (e && e.code === 'permission-denied' ? '지금은 할 수 없어요. 화면을 새로 열고 다시 해 주세요.' : Cloud.errText(e));

  function mount(deps) {
    D = deps;
    root().addEventListener('click', onClick);
    root().addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.id === 'bdC') { e.preventDefault(); sendComment(); } });
    D.$('bwCats').innerHTML = CL.BOARD.map(([k, n]) => `<button type="button" class="chip" data-head="${k}">${n}</button>`).join('');
    D.$('bdDlg').addEventListener('click', e => {
      const b = e.target.closest('[data-head]');
      if (b) { wcat = b.dataset.head; drawCats(); }
      else if (e.target.closest('[data-close]')) D.$('bdDlg').close(); // 쓰던 글은 남겨 둔다
    });
    D.$('bwText').addEventListener('input', count);
    D.$('bwTitle').addEventListener('input', () => { D.$('bwErr').textContent = ''; });
    D.$('bwGo').addEventListener('click', send);
  }
  function reset() { // 로그인한 사람이 바뀜
    closePost(); list = null; next = null; at = 0; seq++; err = note = ''; cat = ''; told.clear();
    if (D) { D.$('bwTitle').value = D.$('bwText').value = ''; if (D.$('bdDlg').open) D.$('bdDlg').close(); }
  }
  function show() { if (P && !P.stops.length) watch(); if (!list || Date.now() - at > 60e3) load(true); render(); }
  function hide() { if (P) { P.stops.forEach(f => f()); P.stops = []; } }

  // ---------- 목록 ----------
  async function load(first) {
    const my = ++seq; more = !first; err = '';
    if (more) render();
    try {
      const r = await Cloud.boardPage(cat, first ? null : next);
      if (my !== seq) return; // 그 사이에 다른 말머리를 고름
      const had = new Set((first ? [] : list || []).map(p => p.pid));
      list = first ? r.list : [...(list || []), ...r.list.filter(p => !had.has(p.pid))]; next = r.next; at = Date.now();
      D.need(r.list.map(p => p.author));
    } catch (e) { if (my !== seq) return; err = errText(e); if (!list) list = []; }
    more = false; render();
  }
  function render() {
    if (!shown()) return;
    if (P) { drawPost(); return; }
    const esc = D.esc;
    const row = p => {
      const t = CL.boardSplit(p.text);
      return `<li><button type="button" class="bd-row" data-bd="open" data-pid="${esc(p.pid)}"><span class="bd-t"><i class="bd-cat ${esc(p.cat)}">${CL.boardName(p.cat)}</i><b>${esc(t.title)}</b></span>${t.body ? `<span class="bd-b">${esc(t.body.slice(0, 90))}</span>` : ''}<span class="bd-m">${D.face(p.author, 'sm')}<span>${esc(D.name(p.author))} · ${esc(D.when(p.at))}</span><em>👍 ${(p.likes || []).length}</em><em>💬 ${Number(p.n) || 0}</em></span></button></li>`;
    };
    root().innerHTML = `${note ? `<p class="cm-note" role="status">${esc(note)}</p>` : ''}<div class="card bd-list"><div class="gp-fh"><h2>자유게시판</h2><button class="ghost gp-sm" type="button" data-bd="again" aria-label="새 글 불러오기">↻</button><button class="go gp-sm" type="button" data-bd="write">✏️ 글쓰기</button></div>
      <div class="bd-cats" role="group" aria-label="말머리">${[['', '전체'], ...CL.BOARD].map(([k, n]) => `<button type="button" class="chip" data-bd="cat" data-head="${k}" aria-pressed="${k === cat}">${n}</button>`).join('')}</div>
      ${err ? `<p class="err" role="alert">${esc(err)}</p>` : ''}
      ${!list ? '<p class="hint">불러오는 중…</p>' : list.length ? `<ul class="bd-ul">${list.map(row).join('')}</ul>` : err ? '' : '<p class="hint">아직 글이 없어요. 첫 글을 써 보세요!</p>'}
      ${next && list ? `<button class="ghost bd-more" type="button" data-bd="more" ${more ? 'disabled' : ''}>${more ? '불러오는 중…' : '더 보기'}</button>` : ''}</div>`;
  }
  function say(t) { note = t; render(); setTimeout(() => { if (note === t) { note = ''; if (!P) render(); } }, 5000); }

  // ---------- 글 하나 ----------
  function openPost(pid) {
    const p = (list || []).find(x => x.pid === pid); if (!p) return;
    closePost(); note = '';
    P = { pid, post: p, comments: null, stops: [], top: scrollY };
    root().innerHTML = ''; watch(); render(); scrollTo(0, 0);
  }
  function closePost() { if (!P) return 0; hide(); const t = P.top; P = null; return t; }
  function back() { const t = closePost(); render(); scrollTo(0, t); }
  function watch() {
    const pid = P.pid, mine = () => P && P.pid === pid;
    P.stops = [
      Cloud.watchBoardPost(pid, p => {
        if (!mine()) return;
        if (!p) { list = (list || []).filter(x => x.pid !== pid); const bye = P.bye; closePost(); say(bye || '지워진 글이에요.'); return; }
        P.post = p; list = (list || []).map(x => (x.pid === pid ? p : x)); D.need([p.author]); render();
      }, e => { if (mine()) { closePost(); say(errText(e)); } }),
      Cloud.watchBoardComments(pid, l => { if (!mine()) return; P.comments = l; D.need(l.map(c => c.author)); render(); }),
    ];
  }
  const can = author => { const m = D.me(); return !!m && (author === m.uid || m.admin); };
  const act = (cid, author) => (can(author) ? `<button type="button" class="linkbtn" data-bd="del" data-cid="${D.esc(cid)}">지우기</button>` : '')
    + (author === D.me()?.uid ? '' : told.has(P.pid + '/' + cid) ? '<span class="p-told">신고함</span>' : `<button type="button" class="linkbtn p-rep" data-bd="rep" data-cid="${D.esc(cid)}">신고</button>`);
  function drawPost() {
    const el = root(), esc = D.esc, p = P.post, t = CL.boardSplit(p.text), me = D.me(), likes = p.likes || [];
    if (el.firstElementChild?.dataset.bp !== P.pid) { // 댓글 칸(적는 중인 글)은 한 번만 만든다
      el.innerHTML = `<div class="card bd-post" data-bp="${esc(P.pid)}"><div class="gp-top"><button class="gp-back" type="button" data-bd="back" aria-label="글 목록으로">‹</button><h2>자유게시판</h2></div>
        <article id="bdP"></article><h3 class="gp-h" id="bdN"></h3><ul class="bd-cs" id="bdCs"></ul>
        <div class="bd-form"><input id="bdC" maxlength="${CL.LIMITS.bComment}" placeholder="댓글 달기" aria-label="댓글"><button class="go gp-sm" type="button" data-bd="csend">올리기</button></div><p class="err" id="bdErr" role="alert"></p></div>`;
    }
    const by = (u, when, end) => `<div class="bd-by"><button type="button" class="bd-who" data-bd="who" data-uid="${esc(u)}">${D.face(u, 'sm')}<b>${esc(D.name(u))}</b></button><small>${esc(D.when(when))}</small>${end}</div>`;
    D.$('bdP').innerHTML = `<i class="bd-cat ${esc(p.cat)}">${CL.boardName(p.cat)}</i><h1>${esc(t.title)}</h1>${by(p.author, p.at, act('', p.author))}${t.body ? `<p class="bd-text">${esc(t.body)}</p>` : ''}
      <button type="button" class="p-cheer" data-bd="like" aria-pressed="${!!me && likes.includes(me.uid)}" aria-label="좋아요 ${likes.length}">👍 <span>${likes.length}</span></button>`;
    D.$('bdN').textContent = `댓글 ${Number(p.n) || 0}`;
    D.$('bdCs').innerHTML = !P.comments ? '<li class="hint">불러오는 중…</li>' : P.comments.map(c => `<li>${by(c.author, c.at, act(c.cid, c.author))}<p class="bd-text">${esc(c.text)}</p></li>`).join('') || '<li class="hint">첫 댓글을 달아 보세요.</li>';
  }
  const fail = e => { if (P && D.$('bdErr')) D.$('bdErr').textContent = errText(e); };

  async function onClick(e) {
    const b = e.target.closest('[data-bd]'); if (!b || b.disabled) return;
    const k = b.dataset.bd, cid = b.dataset.cid || '';
    if (k === 'cat') { if (cat !== b.dataset.head) { cat = b.dataset.head; list = null; next = null; render(); load(true); } }
    else if (k === 'again') { list = null; next = null; render(); load(true); }
    else if (k === 'more') load(false);
    else if (k === 'write') openWrite();
    else if (k === 'open') openPost(b.dataset.pid);
    else if (k === 'back') back();
    else if (k === 'who') D.who(b.dataset.uid);
    else if (k === 'csend') sendComment();
    else if (k === 'like' && P) { D.sound('tap'); const m = D.me(); Cloud.likeBoard(P.pid, m.uid, !(P.post.likes || []).includes(m.uid)).catch(fail); }
    else if (k === 'del' && P) del(cid);
    else if (k === 'rep' && P) report(cid);
  }
  async function sendComment() {
    const inp = D.$('bdC'); if (!P || !inp) return;
    const text = inp.value.trim(), bad = CL.checkBoardComment(text);
    D.$('bdErr').textContent = bad; if (bad) return;
    inp.value = ''; D.sound('tap');
    try { await Cloud.addBoardComment(P.pid, D.me().uid, text); } catch (e) { if (inp.isConnected && !inp.value) inp.value = text; fail(e); }
  }
  async function del(cid) {
    const pid = P.pid, x = cid ? (P.comments || []).find(c => c.cid === cid) : P.post; if (!x) return;
    const boss = x.author !== D.me().uid ? '관리자로 ' : '';
    if (!(await D.ask(cid ? `이 댓글을 ${boss}지울까요?` : `이 글을 ${boss}지울까요?\n댓글도 같이 지워져요.`, '지우기', '취소')) || !P || P.pid !== pid) return;
    if (!cid) P.bye = '글을 지웠어요.';
    try { await (cid ? Cloud.deleteBoardComment(pid, cid) : Cloud.deleteBoard(pid)); } catch (e) { if (P) P.bye = ''; fail(e); }
  }
  async function report(cid) {
    const pid = P.pid, x = cid ? (P.comments || []).find(c => c.cid === cid) : P.post; if (!x) return;
    if (!(await D.ask(`이 ${cid ? '댓글' : '글'}을 신고할까요?\n관리자가 내용을 보고 지울 수 있어요. 누가 신고했는지는 글쓴이에게 알리지 않아요.`, '신고하기', '취소'))) return;
    try { await Cloud.report(D.me().uid, { gid: 'board', pid, cid, author: x.author, text: x.text }); }
    catch (e) { if (e.code !== 'reported') { fail(e); return; } }
    told.add(pid + '/' + cid); render();
  }

  // ---------- 글쓰기 ----------
  function drawCats() { for (const b of D.$('bwCats').children) b.setAttribute('aria-pressed', b.dataset.head === wcat); }
  function count() { D.$('bwN').textContent = `${D.$('bwText').value.trim().length}/${CL.LIMITS.bBody}`; D.$('bwErr').textContent = ''; }
  function openWrite() {
    if (cat) wcat = cat;
    drawCats(); count(); D.$('bwGo').disabled = false; D.$('bdDlg').showModal(); D.$('bwTitle').focus();
  }
  async function send() {
    const b = D.$('bwGo'), er = D.$('bwErr'), title = D.$('bwTitle').value, body = D.$('bwText').value, bad = CL.checkBoard(title, body);
    if (b.disabled) return;
    er.textContent = bad; if (bad) return;
    b.disabled = true; er.textContent = '올리는 중…';
    try {
      await Cloud.addBoard(D.me().uid, wcat, CL.boardText(title, body));
      D.sound('big'); D.$('bwTitle').value = D.$('bwText').value = ''; D.$('bdDlg').close();
      if (cat && cat !== wcat) cat = '';
      await load(true); scrollTo(0, 0);
    } catch (e) { er.textContent = e.code === 'permission-denied' ? '글은 30초에 하나씩 쓸 수 있어요. 잠시 후 다시 해 주세요.' : Cloud.errText(e); }
    finally { b.disabled = false; }
  }

  self.BoardUI = { mount, show, hide, render, reset };
})();
