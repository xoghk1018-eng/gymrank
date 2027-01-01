// 짐랭크 커뮤니티 숫자 규칙: 초대 코드, 글자 수, 주간 순위, 남에게 보일 카드, 기록 합치기.
// 브라우저(index.html, community-ui.js)와 Node 테스트(tests/) 둘 다에서 쓴다.
(function () {
  const P = typeof module !== 'undefined' && module.exports ? require('./profile-logic.js') : self.ProfileLogic;

  const LIMITS = { groupMax: 20, myGroups: 5, name: [2, 16], post: 200, comment: 100, chat: 60, notice: 200, recentDays: 60, feed: 30, pw: 8, friends: 100, bTitle: [2, 30], bBody: 1000, bComment: 200, bPage: 20 };
  const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 0·O·1·I 뺌
  const CHEERS = [['muscle', '💪'], ['fire', '🔥'], ['clap', '👏']];

  const len = s => [...s].length; // 이모지도 한 글자로 셈
  const str = s => String(s ?? '').trim();

  function makeCode(rand = Math.random) {
    let c = '';
    for (let i = 0; i < 6; i++) c += CODE_CHARS[Math.min(CODE_CHARS.length - 1, Math.floor(rand() * CODE_CHARS.length))];
    return c;
  }
  const normCode = s => String(s ?? '').replace(/[\s-]/g, '').toUpperCase();
  function checkCode(s) {
    const c = normCode(s);
    if (c.length !== 6) return '초대 코드는 6자리예요.';
    if (![...c].every(ch => CODE_CHARS.includes(ch))) return '초대 코드에 없는 글자가 있어요.';
    return '';
  }

  // ---------- 친구 코드·친구 ----------
  // 친구 코드는 가입할 때 저절로 생기는 8자리 (그룹 초대 코드 6자리와 헷갈리지 않게). 겹침은 서버(friendCodes)가 막는다
  function makeFriendCode(rand = Math.random) {
    let c = '';
    for (let i = 0; i < 8; i++) c += CODE_CHARS[Math.min(CODE_CHARS.length - 1, Math.floor(rand() * CODE_CHARS.length))];
    return c;
  }
  const showFriendCode = c => (c ? c.slice(0, 4) + '-' + c.slice(4) : '');
  function checkFriendCode(s) {
    const c = normCode(s);
    if (c.length !== 8) return '친구 코드는 8자리예요.';
    if (![...c].every(ch => CODE_CHARS.includes(ch))) return '친구 코드에 없는 글자가 있어요.';
    return '';
  }
  // 두 사람 사이의 문서는 하나: 누가 먼저 요청해도 이름이 같다
  const friendId = (a, b) => [a, b].sort().join('_');
  // list: [{uids:[a,b], from, ok}] → 친구 / 받은 요청 / 보낸 요청 (상대 uid)
  function friendSplit(list, me) {
    const out = { friends: [], got: [], sent: [] };
    for (const f of list || []) {
      const other = f.uids.find(u => u !== me);
      (f.ok ? out.friends : f.from === me ? out.sent : out.got).push(other);
    }
    return out;
  }
  // 그 사람과 나: 'me' · 'friend' · 'got'(그 사람이 요청함) · 'sent'(내가 요청함) · 'none'
  function relation(list, me, other) {
    if (other === me) return 'me';
    const s = friendSplit(list, me);
    return s.friends.includes(other) ? 'friend' : s.got.includes(other) ? 'got' : s.sent.includes(other) ? 'sent' : 'none';
  }
  function friendProblem(list, me, other) {
    if (me === other) return '내 코드예요. 친구의 코드를 적어 주세요.';
    const s = friendSplit(list, me);
    if (s.friends.includes(other)) return '이미 친구예요.';
    if (s.sent.includes(other)) return '이미 요청을 보냈어요. 친구가 수락하면 돼요.';
    if (s.friends.length >= LIMITS.friends) return `친구는 ${LIMITS.friends}명까지 추가할 수 있어요.`;
    return '';
  }

  function checkGroupName(s) {
    const n = len(str(s)), [lo, hi] = LIMITS.name;
    return n < lo || n > hi ? `그룹 이름은 ${lo}~${hi}자로 적어 주세요.` : '';
  }
  const postParts = parts => (parts || []).slice(0, 7); // firestore.rules 의 글 부위 최대 7개
  const checkPost = s => (len(str(s)) > LIMITS.post ? `글은 ${LIMITS.post}자까지 쓸 수 있어요.` : '');
  function checkComment(s) {
    const n = len(str(s));
    if (!n) return '댓글을 적어 주세요.';
    return n > LIMITS.comment ? `댓글은 ${LIMITS.comment}자까지 쓸 수 있어요.` : '';
  }
  // ---------- 자유게시판 ----------
  // 말머리 (firestore.rules 의 board 와 같은 이름). 글은 첫 줄이 제목인 글 하나로 저장한다: 신고할 때 제목까지 그대로 가게
  const BOARD = [['free', '자유'], ['ask', '질문'], ['tip', '운동 팁'], ['brag', '자랑']];
  const boardName = k => (BOARD.find(b => b[0] === k) || BOARD[0])[1];
  const oneLine = s => str(s).replace(/\s*[\r\n]+\s*/g, ' ');
  function checkBoard(title, body) { // 서버가 이모지를 두 글자로 셀 수 있어 length 로 본다
    const n = oneLine(title).length, [lo, hi] = LIMITS.bTitle;
    if (n < lo || n > hi) return `제목은 ${lo}~${hi}자로 적어 주세요.`;
    return str(body).length > LIMITS.bBody ? `내용은 ${LIMITS.bBody}자까지 쓸 수 있어요.` : '';
  }
  const boardText = (title, body) => str(oneLine(title) + '\n' + str(body));
  function boardSplit(text) {
    const t = String(text ?? ''), i = t.indexOf('\n');
    return i < 0 ? { title: t, body: '' } : { title: t.slice(0, i), body: t.slice(i + 1) };
  }
  function checkBoardComment(s) {
    const n = str(s).length;
    if (!n) return '댓글을 적어 주세요.';
    return n > LIMITS.bComment ? `댓글은 ${LIMITS.bComment}자까지 쓸 수 있어요.` : '';
  }
  // ---------- 같은 체육관 채팅 ----------
  function checkChat(s) { // 서버가 이모지를 두 글자로 셀 수 있어 length 로 본다
    const t = str(s);
    if (!t) return '할 말을 적어 주세요.';
    return t.length > LIMITS.chat ? `채팅은 ${LIMITS.chat}자까지 쓸 수 있어요.` : '';
  }
  // 그 체육관에 들어갈 자격: 내 체육관·친구 '' / 같은 그룹이면 그룹 번호 / 없으면 null (firestore.rules 의 canEnter 와 같음)
  function roomVia(pals, groups, me, room) {
    if (me === room || friendSplit(pals, me).friends.includes(room)) return '';
    const g = (groups || []).find(x => x.members.includes(me) && x.members.includes(room));
    return g ? g.gid : null;
  }
  const HERE_MS = 5 * 60e3; // 이만큼 소식이 없으면 나간 사람 (앱이 갑자기 꺼졌을 때)
  // list: [{uid, in, at}] 밀리초 → 지금 있는 남들의 uid, 먼저 온 순서
  const hereNow = (list, me, now) => list.filter(x => x.uid !== me && now - x.at < HERE_MS).sort((a, b) => a.in - b.in).map(x => x.uid);

  // 신고 문서 이름: 글 하나에 하나 (firestore.rules 의 reports 와 같은 모양)
  const reportId = (gid, pid, cid) => `${gid}_${pid}_${cid || 'post'}`;
  function checkNotice(s) { // 규칙은 글자 수를 다르게 셀 수 있어 더 긴 쪽(length)으로 본다
    const t = str(s);
    if (!t) return '공지를 적어 주세요.';
    return t.length > LIMITS.notice ? `공지는 ${LIMITS.notice}자까지 쓸 수 있어요.` : '';
  }
  function checkEmail(s) {
    const e = str(s);
    if (!e) return '이메일을 적어 주세요.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? '' : '이메일 주소를 확인해 주세요.';
  }
  function checkPassword(pw, pw2) {
    if (String(pw ?? '').length < LIMITS.pw) return `비밀번호는 ${LIMITS.pw}자 이상으로 적어 주세요.`;
    if (pw2 !== undefined && pw !== pw2) return '비밀번호 두 칸이 같지 않아요.';
    return '';
  }

  // 날짜는 index.html의 pd/ds와 같은 지역 시간 방식
  const pad = n => String(n).padStart(2, '0');
  const ds = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const pd = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
  const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);

  function weekStart(today) {
    const d = pd(today);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // 월요일로
    return ds(d);
  }

  // stats()와 같은 규칙: 마지막 출석이 오늘이나 어제여야 이어진 날 수를 셈
  function streakOf(dates, today) {
    const ds2 = [...new Set(dates || [])].filter(d => d <= today).sort();
    if (!ds2.length || days(ds2.at(-1), today) > 1) return 0;
    let run = 1;
    for (let i = ds2.length - 1; i > 0 && days(ds2[i - 1], ds2[i]) === 1; i--) run++;
    return run;
  }

  // '최근 기록' 목록에 보일 날: 오늘까지 14일, 새 날짜부터 (예전 기록은 지우지 않고 달력에 남음)
  const lastTwoWeeks = (dates, today) => (dates || []).filter(d => days(d, today) < 14).sort().reverse();

  // 📸 사진으로 인증한 날 (출석한 날만, 겹치지 않게)
  const shotDays = c => [...new Set(c.shots || [])].filter(d => (c.dates || []).includes(d));

  // 이번 주(월~일) 출석 일수 → 연속 출석 → 이름 순
  function weekRank(cards, today) {
    const ws = weekStart(today);
    return cards
      .map(c => ({ uid: c.uid, id: c.id, days: new Set((c.dates || []).filter(d => d >= ws && d <= today)).size, shots: shotDays(c).filter(d => d >= ws && d <= today).length, streak: streakOf(c.dates, today) }))
      .sort((a, b) => b.days - a.days || b.streak - a.streak || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
      .map((r, i) => ({ ...r, rank: i + 1 }));
  }

  // 정보 카드에 보일 것 (카드가 없으면 빈 값)
  function whoInfo(c, today) {
    c = c || {};
    const ds = c.dates || [], ws = weekStart(today);
    return { name: c.id || '', rank: c.rank || 0, count: c.count || 0, week: new Set(ds.filter(d => d >= ws && d <= today)).size, streak: streakOf(ds, today), today: ds.includes(today), shot: (c.shots || []).includes(today), str: (c.gym && c.gym.str) || 0 };
  }
  const doneToday = (cards, today) => cards.map(c => ({ uid: c.uid, id: c.id, done: (c.dates || []).includes(today), shot: shotDays(c).includes(today) }));

  // 남에게 보이는 카드: 키·체중·체지방·3대·메모는 넣지 않는다 (체형 네 숫자와 고른 체형만)
  // 프로필 사진: 작은 JPEG를 글자로 적은 것만 (firestore.rules의 cardOk와 같은 조건)
  const PIC_MAX = 16000, picOk = p => typeof p === 'string' && p.length <= PIC_MAX && /^data:image\/jpeg;base64,[A-Za-z0-9+\/]+={0,2}$/.test(p);
  function toCard(S, st, today) {
    const prof = (S && S.prof) || {};
    const recent = (st.dates || []).filter(d => d <= today && days(d, today) < LIMITS.recentDays);
    return {
      id: prof.id || '',
      ...(picOk(prof.pic) ? { pic: prof.pic } : {}),
      look: P.lookOf(prof),
      shape: P.bodyShape(prof, st.lv), // st.lv: 근력 레벨
      rank: st.cur || 0,
      count: st.count || 0,
      dates: recent,
      shots: recent.filter(d => S.logs && S.logs[d] && S.logs[d].shot),
      gym: (S && S.gym) || { items: [] },
      at: Date.now(),
    };
  }

  const mergeLogs = (local, remote) => ({ ...(local || {}), ...(remote || {}) });

  function nextOwner(members, leaving) {
    const m = (members || []).find(u => u !== leaving);
    return m === undefined ? null : m;
  }

  function toggleCheer(cheers, kind, uid) {
    const out = {};
    for (const [k] of CHEERS) out[k] = [...((cheers && cheers[k]) || [])];
    out[kind] = out[kind].includes(uid) ? out[kind].filter(u => u !== uid) : [...out[kind], uid];
    return out;
  }

  function joinProblem(memberCount, myGroupCount, already) {
    if (already) return '이미 들어간 그룹이에요.';
    if (memberCount >= LIMITS.groupMax) return `그룹이 가득 찼어요 (${LIMITS.groupMax}명).`;
    if (myGroupCount >= LIMITS.myGroups) return `그룹은 ${LIMITS.myGroups}개까지 들어갈 수 있어요.`;
    return '';
  }

  // '2026-12-19' → '12월 19일 (토)'. 올해가 아니면 연도도 붙인다.
  function dateText(date, today) {
    const [y, m, d] = date.split('-').map(Number);
    return `${date.slice(0, 4) === today.slice(0, 4) ? '' : y + '년 '}${m}월 ${d}일 (${'일월화수목금토'[new Date(y, m - 1, d).getDay()]})`;
  }

  const CommunityLogic = {
    BOARD, boardName, checkBoard, boardText, boardSplit, checkBoardComment, LIMITS, postParts, CODE_CHARS, CHEERS, makeCode, normCode, checkCode, makeFriendCode, showFriendCode, checkFriendCode, friendId, friendSplit, relation, whoInfo, friendProblem, checkGroupName, checkPost, checkComment, reportId, checkNotice, checkChat, roomVia, hereNow,
    checkEmail, checkPassword, weekStart, streakOf, lastTwoWeeks, weekRank, doneToday, toCard, picOk, PIC_MAX, mergeLogs, nextOwner, toggleCheer, joinProblem, dateText,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = CommunityLogic;
  else self.CommunityLogic = CommunityLogic;
})();
