// 짐랭크 체육관 규칙. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 기구 값과 열리는 등급(tier: 0 헬린이, 1 초급자, 2 중급자 …)은 아래 ITEMS에서 고친다.
(function () {
  const ITEMS = [
    { kind: 'dumbbell', name: '덤벨 랙', price: 30, tier: 0 },
    { kind: 'treadmill', name: '러닝머신', price: 60, tier: 0 },
    { kind: 'bench', name: '벤치프레스', price: 100, tier: 1 },
    { kind: 'squat', name: '스쿼트 랙', price: 150, tier: 2 },
  ];
  const SIZE = 6;
  const item = kind => ITEMS.find(i => i.kind === kind);
  const inside = (x, y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < SIZE && y < SIZE;

  function occupied(gym, x, y, exceptId) {
    return gym.items.some(i => i.x === x && i.y === y && i.id !== exceptId);
  }

  // 예전 저장 데이터나 망가진 데이터를 안전한 모양으로 고친다.
  function normalize(gym) {
    const out = { items: [] };
    const list = gym && Array.isArray(gym.items) ? gym.items : [];
    for (const i of list) {
      if (!i || !item(i.kind) || !inside(i.x, i.y) || occupied(out, i.x, i.y)) continue;
      out.items.push({ id: String(i.id), kind: i.kind, x: i.x, y: i.y });
    }
    return out;
  }

  const spent = gym => gym.items.reduce((s, i) => s + (item(i.kind)?.price || 0), 0);
  const wallet = (totalPts, gym) => totalPts - spent(gym);
  const unlocked = (kind, rankIdx) => !!item(kind) && rankIdx >= item(kind).tier;

  function canBuy(kind, totalPts, rankIdx, gym) {
    const it = item(kind);
    if (!it || !unlocked(kind, rankIdx)) return { ok: false, why: 'locked' };
    const w = wallet(totalPts, gym);
    if (w < 0) return { ok: false, why: 'debt' };
    if (w < it.price) return { ok: false, why: 'short' };
    return { ok: true };
  }

  function place(gym, kind, x, y, id) {
    if (!item(kind) || !inside(x, y) || occupied(gym, x, y)) return null;
    return { items: [...gym.items, { id, kind, x, y }] };
  }

  function move(gym, id, x, y) {
    if (!gym.items.some(i => i.id === id) || !inside(x, y) || occupied(gym, x, y, id)) return null;
    return { items: gym.items.map(i => (i.id === id ? { ...i, x, y } : i)) };
  }

  const sell = (gym, id) => ({ items: gym.items.filter(i => i.id !== id) });

  // 쿼터뷰에서 뒤(위쪽) 칸부터 그려야 앞 기구가 뒤 기구를 가린다.
  const drawOrder = items => items.slice().sort((a, b) => a.x + a.y - (b.x + b.y) || a.y - b.y);

  const GymLogic = { ITEMS, SIZE, item, normalize, spent, wallet, unlocked, canBuy, occupied, place, move, sell, drawOrder };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymLogic;
  else self.GymLogic = GymLogic;
})();
