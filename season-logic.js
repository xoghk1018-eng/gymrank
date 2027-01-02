// 짐랭크 시즌 숫자 규칙 (화면 없음). 시즌은 하나이고, 체급 대신 일주일에 쉬는 날로 리그를 나눈다.
// 고른 것은 gym.sea = { n: 시즌 번호, r: 쉬는 날, t: 끝나고 정해진 등수(0 = TOP 10 밖) }. 점수는 저장하지 않고 운동 기록에서 그때그때 센다.
(function () {
  const SEASON = { n: 1, from: '2027-01-04', to: '2027-01-31' };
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
  const canPick = (gym, today) => today <= SEASON.to && !restOf(gym); // 리그는 한 번 고르면 못 바꾼다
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
  // 알림 창의 리그 소식. id 가 바뀌면 새 소식이다 (하루 운동할 때마다 바뀌면 안 된다)
  // rank: ladder() 결과 {me, up} 또는 없음, was: 지난번에 본 내 등수
  // name: 왼쪽 목록의 짧은 이름, t·s·d([이름, 값] 줄)·days(이번 주): 오른쪽에 보이는 내용
  function news(gym, dates, today, rank, was) {
    const r = restOf(gym), p = phase(today), k = 's' + SEASON.n, out = [], add = (id, icon, name, t, s, d, more) => out.push({ id: k + id, icon, name, t, s, d, ...more });
    const name = r ? `${div(r).lg}번 리그` : '', md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`;
    const term = ['기간', `${md(SEASON.from)} ~ ${md(SEASON.to)}`], mine = ['내 리그', name || '아직 안 골랐어요'], pts = r ? [['내 점수', `${score(dates, r, today).pts}점`]] : [];
    const rule = [['트로피', `리그마다 TOP ${TOP}`]];
    if (p.on === 'soon') add(p.left === 1 ? '-tomorrow' : '-soon', '🏆', '시즌 시작', `시즌 ${SEASON.n}이 ${p.left === 1 ? '내일' : `${p.left}일 뒤`} 시작해요`, r ? `${name}에 참가했어요` : '나에게 맞는 리그를 골라 보세요', [term, mine, ...rule], { join: !r });
    else if (p.on === 'now' && !r) add('-open', '🏆', '리그 참가', `시즌 ${SEASON.n}이 시작됐어요`, '지금도 리그에 참가할 수 있어요', [term, mine, ...rule], { join: true });
    else if (p.on === 'now') {
      const s = score(dates, r, today), w = s.weeks[s.now], st = w.state === 'on' && !w.restLeft ? 'last' : w.state;
      add(`-w${s.now + 1}-${st}`, st === 'done' ? '✅' : '📅', '주간 목표', `${s.now + 1}주차 목표 ${Math.min(w.n, w.goal)}/${w.goal}일`,
        { done: `목표 완료! +${BONUS}점을 받았어요`, miss: '목표는 놓쳤지만 운동하면 10점씩 받아요', last: '남은 날은 모두 운동해야 해요', on: `앞으로 ${w.restLeft}번 더 쉴 수 있어요` }[st],
        [mine, ...pts, ['목표 보너스', `+${BONUS}점`]], { days: w.days });
      const me = rank && rank.me, up = rank && rank.up;
      if (me && me.pts > 0) {
        const gap = was ? was - me.place : 0;
        add('-p' + me.place, '🏅', '내 순위', `${name} 내 순위 ${me.place}등`, gap ? `${Math.abs(gap)}계단 ${gap > 0 ? '올랐어요!' : '내려갔어요'}` : !up ? '지금 1등이에요!' : up.pts ? `바로 위 사람까지 ${up.pts}점` : '바로 위 사람과 점수가 같아요',
          [['내 점수', `${me.pts}점`], ['트로피', me.place <= TOP ? `지금 ${CUPS[cupOf(me.place)]} 트로피 자리` : `${me.place - TOP}계단 더 오르면 받아요`]], { place: me.place });
      }
    } else if (r && shown(today)) {
      const t = placeOf(gym);
      if (t) add('-end' + t, '🏆', '시즌 결과', `${name} ${t}등!`, `${CUPS[cupOf(t)]} 트로피를 받았어요`, [mine, ...pts, term]);
      else add(t === 0 ? '-end' : '-count', '🏁', '시즌 결과', `시즌 ${SEASON.n}이 끝났어요`, t === 0 ? '4주 동안 수고했어요!' : '순위를 세는 중이에요', [mine, ...pts, term]);
    }
    if (p.on === 'now' && p.left <= 3) add(p.left === 1 ? '-last' : '-near', '⏰', '시즌 마감', p.left === 1 ? '오늘이 시즌 마지막 날이에요' : `시즌이 ${p.left}일 남았어요`, '마지막까지 점수를 모아 보세요', [['마지막 날', md(SEASON.to)], mine, ...pts]);
    return out;
  }
  const unread = (list, seen) => list.filter(x => !seen.includes(x.id));
  const SeasonLogic = { news, unread, SEASON, DIVS, DAY, BONUS, CUPS, div, weeksOf, phase, shown, clean, restOf, canPick, join, score, board, top, ladder, RANK, cupOf, keys, keyOf, withKey, placeOf, award, TOP };
  if (typeof module !== 'undefined' && module.exports) module.exports = SeasonLogic; else self.SeasonLogic = SeasonLogic;
})();
