// 짐랭크 캐릭터 체력·수분과 한마디 규칙. 브라우저(gym-world.js)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 상태 = { hp: 체력 0~100, wt: 수분 0~100 }. 이 기기에만 저장한다 (localStorage gymrank-life, 닫아 둔 동안 저절로 참).
(function () {
  // 기구마다 한 번 운동(7~11초)에 쓰는 [체력, 수분]
  const COST = {
    bench: [18, 10], chestpress: [15, 9], pullup: [22, 12], latpull: [14, 9], deadlift: [28, 14], squat: [26, 15], legpress: [20, 12],
    dumbbell: [10, 7], shoulder: [15, 9], bike: [12, 18], treadmill: [16, 24], rower: [20, 22],
  };
  const TIRED = 30, THIRSTY = 25; // 이보다 적으면 운동을 시작하지 않고 쉬거나 마신다 (제일 힘든 기구보다 커야 함)
  const ENOUGH = 40;              // 정수기 없이 쉴 때, 수분이 이만큼 차면 다시 움직인다
  // 1초에 차는 양: 쉬기, 물 마시기, 걷거나 서 있기, 앱을 닫아 둔 동안
  const REST = { hp: 8, wt: 1 }, DRINK = { hp: 0, wt: 25 }, CALM = { hp: 1, wt: 0 }, AWAY = { hp: 1, wt: 0.5 };

  const cap = v => Math.min(100, Math.max(0, v));
  const full = () => ({ hp: 100, wt: 100 });
  const add = (s, r, sec) => ({ hp: cap(s.hp + r.hp * sec), wt: cap(s.wt + r.wt * sec) });
  // frac = 한 번 운동 가운데 얼마나 했는지 (모두 더해 1이면 COST 만큼 줄어듦)
  const work = (s, kind, frac) => { const [hp, wt] = COST[kind] || [0, 0]; return add(s, { hp: -hp, wt: -wt }, frac); };
  const rest = (s, sec) => add(s, REST, sec);
  const drink = (s, sec) => add(s, DRINK, sec);
  const calm = (s, sec) => add(s, CALM, sec);
  // 근력: 운동하며 쓴 체력만큼 점수(gym.str)가 쌓이고, 레벨 n에서 다음 레벨까지 50×n점
  const gain = (kind, frac) => (COST[kind] || [0])[0] * frac, MAX_LV = 50; // 마지막 레벨 (2026-12-26 사용자). 몸도 여기서 다 큰다 (profile-logic.js TOP_STAGE)
  // 평준화: 무거운 기구는 한 번에 근력이 더 오르지만 한 번이 더 길고(repLen) 하루 운동량도 더 씀(weight).
  // 그래서 1초에 오르는 근력과 하루에 오르는 근력(운동량 1 = 18점)이 어느 기구든 같다. 평균 기구(체력 18)가 1
  const AVG = 18, weight = kind => (COST[kind] ? COST[kind][0] / AVG : 1);
  const repLen = (kind, r) => (7 + 4 * r) * weight(kind); // r: 0~1 무작위
  const LV_UP = 20; // 다음 레벨까지 = 지금 레벨 × LV_UP. 하루 운동을 매일 다 하면 약 27일에 50레벨 (2026-12-26 사용자 "한달내로")
  function strength(str) {
    let now = str > 0 ? str : 0, lv = 1;
    while (lv < MAX_LV && now >= lv * LV_UP) now -= lv++ * LV_UP;
    return lv === MAX_LV ? { lv, now: 1, need: 1 } : { lv, now, need: lv * LV_UP };
  }
  // 하루 운동량: day = {d: 날짜, n: 오늘 한 번 수(하다 만 만큼은 소수)}. DAILY번을 채우면 그날은 근력이 더 안 오른다
  const DAILY = 50, near = 1e-6;
  const dayN = (day, today) => (day && day.d === today ? day.n : 0);
  const dayFull = (day, today) => dayN(day, today) >= DAILY - near;
  const dayCount = (day, today) => Math.floor(dayN(day, today) + near);
  const addDay = (day, today, frac) => ({ ...(day && day.d === today ? day : {}), d: today, n: Math.min(DAILY, dayN(day, today) + frac) });
  // 두 기기의 기록 가운데 나중 것: 새 날짜 > 프로틴(p)을 더 먹은 쪽 > 많이 한 쪽
  const laterDay = (a, b) => (!a || !b ? a || b : a.d !== b.d ? (a.d > b.d ? a : b) : (a.p || 0) !== (b.p || 0) ? ((a.p || 0) > (b.p || 0) ? a : b) : a.n >= b.n ? a : b);
  const need = s => (s.wt < THIRSTY ? 'drink' : s.hp < TIRED ? 'rest' : null);
  const rested = s => s.hp >= 100 && s.wt >= ENOUGH;

  function load(text, now) {
    let o = null;
    try { o = JSON.parse(text); } catch (e) { }
    if (!o || ![o.hp, o.wt, o.at].every(Number.isFinite)) return full();
    return add({ hp: cap(o.hp), wt: cap(o.wt) }, AWAY, Math.max(0, now - o.at) / 1000);
  }

  // 물 마실 자리: 정수기 앞 칸(막혔으면 옆·뒤), 가까운 정수기부터. 갈 수 없으면 null
  const SIDES = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // 방향 0~3 일 때 앞쪽
  function spot(gym, G, from, onlyId) {
    let best = null;
    for (const w of gym.items) {
      if (w.kind !== 'water' || (onlyId && w.id !== onlyId)) continue;
      for (let k = 0; k < 4; k++) {
        const [dx, dy] = SIDES[((w.rot || 0) + k) % 4], at = [w.x + dx, w.y + dy];
        if (G.occupied(gym, at[0], at[1])) continue;
        const p = G.path(gym, from, at), far = p ? p.length + (k ? 6 : 0) : Infinity; // 앞이 조금 멀어도 앞에서
        if (p && (!best || far < best.far)) best = { far, id: w.id, at, to: [w.x, w.y] };
      }
    }
    return best && { id: best.id, at: best.at, to: best.to };
  }

  // ---------- 한마디 ----------
  const LINES = {
    idle: ['오늘도 득근!', '다음은 뭐 하지?', '출석 도장 쾅!', '거울 속 나, 좀 멋진데?', '꾸준함이 이긴다!', '오늘은 하체 가자!', '닭가슴살 먹고 왔어', '스트레칭부터 해 볼까', '여기 분위기 좋다', '어제보다 조금만 더!'],
    done: ['오늘 운동 끝! 개운하다', '내일 또 하자!', '잘 쉬어야 근육이 커져', '오늘 할 건 다 했다!', '이제 스트레칭만 해야지'],
    ex: ['하나만 더!', '으랏차차!', '자극 온다…!', '마지막 세트!', '호흡, 호흡!', '할 수 있다!', '가볍다, 가벼워!', '땀이 쭉쭉 나네'],
    rest: ['잠깐만 쉬자…', '후아, 힘들다', '쉬는 것도 운동이야', '1분만 더…', '다리가 후들후들', '숨 좀 고르고!'],
    thirsty: ['목말라…', '물! 물이 필요해', '정수기 어디 있지?', '입이 바싹 말랐어', '물 마시고 할래'],
    drink: ['캬, 시원하다!', '물이 달다 달아', '살 것 같다!', '수분 충전 완료!', '벌컥벌컥'],
  };
  // 내가 쓴 말(mine)은 서 있거나 운동할 때 3번에 1번쯤. 바로 앞에 한 말은 다시 안 함
  function line(when, mine, prev, rnd = Math.random) {
    const own = (when === 'idle' || when === 'done' || when === 'ex' ? mine || [] : []).filter(t => t !== prev);
    const list = own.length && rnd() < 0.35 ? own : LINES[when].filter(t => t !== prev);
    return list[Math.floor(rnd() * list.length)];
  }

  const GymLife = { MAX_LV, weight, repLen, COST, TIRED, THIRSTY, LINES, full, work, rest, drink, calm, need, rested, gain, strength, DAILY, dayFull, dayCount, addDay, laterDay, load, spot, line };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymLife;
  else self.GymLife = GymLife;
})();
