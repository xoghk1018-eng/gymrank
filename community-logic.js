// 짐랭크 커뮤니티 숫자 규칙: 초대 코드, 글자 수, 주간 순위, 남에게 보일 카드, 기록 합치기.
// 브라우저(index.html, community-ui.js)와 Node 테스트(tests/) 둘 다에서 쓴다.
(function () {
  const P = typeof module !== 'undefined' && module.exports ? require('./profile-logic.js') : self.ProfileLogic;

  const LIMITS = { groupMax: 20, myGroups: 5, name: [2, 16], post: 200, comment: 100, recentDays: 60, feed: 30, pw: 8 };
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

  function checkGroupName(s) {
    const n = len(str(s)), [lo, hi] = LIMITS.name;
    return n < lo || n > hi ? `그룹 이름은 ${lo}~${hi}자로 적어 주세요.` : '';
  }
  const checkPost = s => (len(str(s)) > LIMITS.post ? `글은 ${LIMITS.post}자까지 쓸 수 있어요.` : '');
  function checkComment(s) {
    const n = len(str(s));
    if (!n) return '댓글을 적어 주세요.';
    return n > LIMITS.comment ? `댓글은 ${LIMITS.comment}자까지 쓸 수 있어요.` : '';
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

  const doneToday = (cards, today) => cards.map(c => ({ uid: c.uid, id: c.id, done: (c.dates || []).includes(today), shot: shotDays(c).includes(today) }));

  // 남에게 보이는 카드: 키·체중·체지방·3대·메모는 넣지 않는다 (체형 네 숫자만)
  function toCard(S, st, today) {
    const prof = (S && S.prof) || {};
    const recent = (st.dates || []).filter(d => d <= today && days(d, today) < LIMITS.recentDays);
    return {
      id: prof.id || '',
      look: P.normLook(prof.look),
      shape: P.bodyShape(prof),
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
    LIMITS, CODE_CHARS, CHEERS, makeCode, normCode, checkCode, checkGroupName, checkPost, checkComment,
    checkEmail, checkPassword, weekStart, streakOf, weekRank, doneToday, toCard, mergeLogs, nextOwner, toggleCheer, joinProblem, dateText,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = CommunityLogic;
  else self.CommunityLogic = CommunityLogic;
})();
