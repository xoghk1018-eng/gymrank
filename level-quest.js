// 짐랭크 근력 레벨 퀘스트와 손님 포인트. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 근력 레벨이 오를 때마다 새 퀘스트(gym.lq, 3개까지), 받은 보상 합 gym.lqp, 마지막으로 퀘스트를 준 레벨 gym.lqLv
// 내 체육관에 손님이 있고 나도 보고 있으면 손님 한 명당 60초마다 3P (gym.host 에 쌓임)
(function () {
  const TYPES = ['gear', 'day', 'visit', 'game']; // 기구로 N번 · 오늘 운동 N번 · 친구 체육관에서 N번 · 미니게임 1번
  const HOST = { per: 3, sec: 60, maxDt: 2 };
  const prizeOf = lv => Math.min(100, 20 + 5 * lv);
  // kinds: 내 체육관에 놓인 운동 기구 종류들
  function make(lv, kinds, type) {
    type = type || TYPES[lv % TYPES.length];
    if (type === 'gear' && !kinds.length) type = 'day';
    const q = { lv, type, need: 1, have: 0, prize: prizeOf(lv) };
    if (type === 'gear') { q.kind = kinds[lv % kinds.length]; q.need = Math.min(10, 3 + Math.floor(lv / 3)); }
    else if (type === 'day') q.need = Math.min(50, 10 + 2 * lv);
    else if (type === 'visit') q.need = 3;
    return q;
  }
  const done = q => q.have >= q.need;
  // 레벨 lv 가 되었을 때: 아직 그 레벨 퀘스트를 안 줬으면 하나 더 (오래된 것부터 빠져 3개까지)
  function grant(gym, lv, kinds) {
    if (lv < 2 || lv <= (gym.lqLv || 1)) return gym;
    return { ...gym, lq: [...(gym.lq || []), make(lv, kinds)].slice(-3), lqLv: lv };
  }
  // ev: {t:'rep', kind, away} 한 번 운동 끝 · {t:'day', n} 오늘 운동 번 수 · {t:'game'} 미니게임 한 판
  function bump(gym, ev) {
    if (!gym.lq || !gym.lq.length) return gym;
    let changed = false;
    const lq = gym.lq.map(q => {
      if (done(q)) return q;
      let have = q.have;
      if (ev.t === 'rep' && ((q.type === 'gear' && q.kind === ev.kind) || (q.type === 'visit' && ev.away))) have++;
      else if (ev.t === 'day' && q.type === 'day') have = Math.max(have, ev.n);
      else if (ev.t === 'game' && q.type === 'game') have++;
      have = Math.min(q.need, have);
      if (have === q.have) return q;
      changed = true; return { ...q, have };
    });
    return changed ? { ...gym, lq } : gym;
  }
  function claim(gym, i) {
    const q = gym.lq && gym.lq[i];
    if (!q || !done(q)) return gym;
    return { ...gym, lq: gym.lq.filter((_, j) => j !== i), lqp: (gym.lqp || 0) + q.prize };
  }
  // 못 하겠는 퀘스트(친구가 없어서 등)는 다음 종류로 바꾸기 (처음부터)
  function skip(gym, i, kinds) {
    const q = gym.lq && gym.lq[i];
    if (!q) return gym;
    let t = TYPES.indexOf(q.type), n;
    do { t = (t + 1) % TYPES.length; n = make(q.lv, kinds, TYPES[t]); } while (n.type === q.type);
    return { ...gym, lq: gym.lq.map((x, j) => (j === i ? n : x)) };
  }
  // acc: {uid: 지금까지 센 초}. 지금 있는 손님만 남기고 dt초(최대 2초) 더함. got: 60초를 채운 손님들
  function hostTick(acc, uids, dt) {
    const d = Math.min(Math.max(0, dt), HOST.maxDt), out = {}, got = [];
    for (const u of uids) { let v = (acc[u] || 0) + d; if (v >= HOST.sec) { got.push(u); v -= HOST.sec; } out[u] = v; }
    return { acc: out, got };
  }
  const int = (v, min) => Number.isInteger(v) && v >= min;
  // 저장된 값 가운데 맞는 모양만 (gym-logic.js normalize 가 씀)
  function clean(gym) {
    const out = {}, lq = [];
    for (const q of Array.isArray(gym.lq) ? gym.lq : []) {
      if (!q || !int(q.lv, 2) || !TYPES.includes(q.type) || !int(q.need, 1) || !int(q.have, 0) || q.have > q.need || !int(q.prize, 1)) continue;
      if (q.type === 'gear' && !(typeof q.kind === 'string' && /^[a-z]{1,20}$/.test(q.kind))) continue;
      lq.push({ lv: q.lv, type: q.type, ...(q.type === 'gear' ? { kind: q.kind } : {}), need: q.need, have: q.have, prize: q.prize });
    }
    if (lq.length) out.lq = lq.slice(-3);
    if (int(gym.lqLv, 2)) out.lqLv = gym.lqLv;
    if (int(gym.lqp, 1)) out.lqp = gym.lqp;
    if (int(gym.host, 1)) out.host = gym.host;
    return out;
  }
  const LevelQuest = { TYPES, HOST, make, done, grant, bump, claim, skip, hostTick, clean };
  if (typeof module !== 'undefined' && module.exports) module.exports = LevelQuest;
  else self.LevelQuest = LevelQuest;
})();
