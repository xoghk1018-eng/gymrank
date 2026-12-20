// 짐랭크 미니게임 숫자 규칙: 5초 동안 빨리 눌러 1RM 겨루기. 브라우저(mini-game.js)와 Node 테스트(tests/) 둘 다에서 쓴다.
(function () {
  // 새 종목을 만들면 ready: true (firestore.rules 는 세 종목을 이미 받아 준다)
  const GAMES = [{ id: 'deadlift', name: '데드리프트', ready: true }, { id: 'bench', name: '벤치프레스' }, { id: 'squat', name: '스쿼트' }];
  const MAX = 3, READY = 3, SEC = 5, PRIZE = 30, TAPS = 200; // 사람 수, 준비 초, 경기 초, 이기면 포인트, 터치 한도(서버도 막음)
  const WAIT_MS = 180e3, END_MS = 20e3;                      // 대기방이 열려 있는 시간, 시작 뒤 기록을 기다리는 시간 (firestore.rules 와 같음)
  const kgOf = n => 20 + Math.min(TAPS, n) * 5;
  // g: {gid, ex, by, players, state: wait·go, at(밀리초), scores: {uid: 터치 수}}
  function rankOf(g) {
    const has = u => Number.isInteger(g.scores[u]), list = g.players.map(uid => ({ uid, n: has(uid) ? g.scores[uid] : 0, kg: kgOf(has(uid) ? g.scores[uid] : 0), out: !has(uid) }));
    list.sort((a, b) => a.out - b.out || b.n - a.n);
    for (const [i, x] of list.entries()) {
      const p = list[i - 1];
      x.rank = p && p.n === x.n && p.out === x.out ? p.rank : i + 1;
      x.win = x.rank === 1 && x.n > 0 && list.length > 1;
    }
    return list;
  }
  const isOver = (g, now) => g.state === 'go' && (g.players.every(u => Number.isInteger(g.scores[u])) || now - g.at >= END_MS);
  const isWaiting = (g, now) => !!g && g.state === 'wait' && now - g.at < WAIT_MS;
  const canJoin = (g, uid, now) => isWaiting(g, now) && g.players.length < MAX && !g.players.includes(uid);
  const MiniLogic = { GAMES, MAX, READY, SEC, PRIZE, TAPS, WAIT_MS, END_MS, kgOf, rankOf, isOver, isWaiting, canJoin };
  if (typeof module !== 'undefined' && module.exports) module.exports = MiniLogic;
  else self.MiniLogic = MiniLogic;
})();
