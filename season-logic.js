// 짐랭크 시즌 숫자 규칙 (화면 없음). 시즌은 하나이고, 체급 대신 일주일에 쉬는 날로 리그를 나눈다.
// 고른 것은 gym.sea = { n: 시즌 번호, r: 쉬는 날, t: 끝나고 정해진 등수(0 = TOP 10 밖) }. 점수는 저장하지 않고 운동 기록에서 그때그때 센다.
(function () {
  const SEASON = { n: 1, from: '2027-01-04', to: '2027-01-31', lock: '2027-01-10' }; // lock: 이 날까지 쉬는 날을 바꿀 수 있음
  const DIVS = [
    { lg: 1, rest: 3, goal: 4, say: '이제 시작하는 사람' },
    { lg: 2, rest: 2, goal: 5, say: '꾸준히 하는 사람' },
    { lg: 3, rest: 1, goal: 6, say: '거의 매일 하는 사람' },
  ];
  const DAY = 10, BONUS = 20, TOP = 10, RANK = 30, AFTER = 14; // 끝나고 결과를 보여 주는 날수
  const CUPS = { gold: '금', silver: '은', bronze: '동' };
  const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const ds = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
  const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
  const div = rest => DIVS.find(v => v.rest === rest) || null;

  const weeksOf = s => Array.from({ length: (days(s.from, s.to) + 1) / 7 }, (_, k) => Array.from({ length: 7 }, (_, i) => plus(s.from, k * 7 + i)));
  const phase = today => today < SEASON.from ? { on: 'soon', left: days(today, SEASON.from) } : today <= SEASON.to ? { on: 'now', left: days(today, SEASON.to) + 1 } : { on: 'end', left: 0 };
  const shown = today => days(SEASON.to, today) <= AFTER;

  const clean = v => (v && typeof v === 'object' && v.n === SEASON.n && div(v.r) ? { n: v.n, r: v.r, ...(Number.isInteger(v.t) && v.t >= 0 && v.t <= TOP ? { t: v.t } : {}) } : null);
  const restOf = gym => (clean(gym && gym.sea) || { r: 0 }).r;
  const canPick = (gym, today) => today <= SEASON.to && (!restOf(gym) || today <= SEASON.lock);
  const join = (gym, rest, today) => (div(rest) && canPick(gym, today) ? { ...gym, sea: { n: SEASON.n, r: rest } } : null);

  function score(dates, rest, today) {
    const did = new Set((dates || []).filter(d => d <= today)), { goal } = div(rest);
    const weeks = weeksOf(SEASON).map(w => {
      const n = w.filter(d => did.has(d)).length, skipped = w.filter(d => d < today && !did.has(d)).length, done = n >= goal;
      return { days: w.map(d => ({ d, did: did.has(d), past: d < today, today: d === today })), n, goal, restLeft: Math.max(0, rest - skipped),
        state: done ? 'done' : w[0] > today ? 'wait' : skipped > rest ? 'miss' : 'on', pts: Math.min(n, goal) * DAY + (done ? BONUS : 0) };
    });
    const wins = weeks.filter(w => w.state === 'done').length;
    return { weeks, wins, pts: weeks.reduce((s, w) => s + w.pts, 0), now: weeks.findIndex(w => w.days.some(x => x.today)) };
  }
  const inSeason = d => d >= SEASON.from && d <= SEASON.to;
  // 사진으로 인증한 날 수: 점수가 같을 때만 쓴다
  const shotsOf = (c, today) => new Set((c.shots || []).filter(d => inSeason(d) && d <= today && (c.dates || []).includes(d))).size;
  // 같은 리그끼리: 점수 → 사진 인증 → (같은 등수)
  function board(cards, rest, today) {
    const l = cards.filter(c => c && restOf(c.gym) === rest).map(c => ({ uid: c.uid, id: c.id || '', pts: score(c.dates, rest, today).pts, shots: shotsOf(c, today) }))
      .sort((a, b) => b.pts - a.pts || b.shots - a.shots || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    return l.map(r => ({ ...r, place: l.findIndex(o => o.pts === r.pts && o.shots === r.shots) + 1 }));
  }
  const top = list => list.filter(r => r.place <= TOP && r.pts > 0);
  // 리그 랭킹: list = 점수가 있는 RANK 등까지, all = 참가한 사람 모두, me = 내 줄, up = 바로 위 사람과의 차이
  function ladder(cards, rest, today, uid) {
    const all = board(cards, rest, today), list = all.filter(r => r.place <= RANK && r.pts > 0), me = all.find(r => r.uid === uid) || null;
    const o = me && all.filter(r => r.place < me.place).at(-1);
    return { all, list, me, up: o ? { pts: o.pts - me.pts, shots: o.pts === me.pts ? o.shots - me.shots : 0 } : null };
  }
  const cupOf = place => (place === 1 ? 'gold' : place === 2 || place === 3 ? 'silver' : place >= 4 && place <= TOP ? 'bronze' : '');
  // 내 카드에 같이 저장하는 값 gym.sea.k: 서버에서 리그별 높은 점수만 뽑아 오는 데 쓴다 (순위는 받은 기록으로 다시 센다)
  const LG = 1e6;
  const keys = rest => [(SEASON.n * 10 + div(rest).lg) * LG, (SEASON.n * 10 + div(rest).lg + 1) * LG];
  const keyOf = (c, today) => { const r = restOf(c.gym); return r ? keys(r)[0] + score(c.dates, r, today).pts * 100 + shotsOf(c, today) : 0; };
  const withKey = (c, today) => (restOf(c.gym) ? { ...c, gym: { ...c.gym, sea: { ...c.gym.sea, k: keyOf(c, today) } } } : c);
  // 시즌이 끝난 뒤 내 등수를 한 번 정해 둔다
  const placeOf = gym => (clean(gym && gym.sea) || {}).t;
  const award = (gym, place, today) => (today > SEASON.to && restOf(gym) && placeOf(gym) === undefined ? { ...gym, sea: { ...clean(gym.sea), t: place <= TOP ? place : 0 } } : null);
  const SeasonLogic = { SEASON, DIVS, DAY, BONUS, CUPS, div, weeksOf, phase, shown, clean, restOf, canPick, join, score, board, top, ladder, RANK, cupOf, keys, keyOf, withKey, placeOf, award, TOP };
  if (typeof module !== 'undefined' && module.exports) module.exports = SeasonLogic; else self.SeasonLogic = SeasonLogic;
})();
