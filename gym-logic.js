// 짐랭크 체육관 규칙. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 기구 값과 열리는 등급(tier = 아래 RANKS의 id)은 아래 ITEMS에서 고친다.
(function () {
  const ITEMS = [
    { kind: 'dumbbell', name: '덤벨 랙', price: 30, tier: 0 },
    { kind: 'treadmill', name: '러닝머신', price: 60, tier: 0 },
    { kind: 'bench', name: '벤치프레스', price: 100, tier: 0 },
    { kind: 'squat', name: '스쿼트 랙', price: 150, tier: 2 },
  ];
  const SIZE = 6; // 처음 체육관 크기
  // 체육관 넓히기 단계 (포인트로 삼, 되팔기 없음)
  const EXPAND = [{ size: 7, price: 80 }, { size: 8, price: 150 }, { size: 10, price: 300 }];
  const SIZES = [SIZE, ...EXPAND.map(e => e.size)];
  const item = kind => ITEMS.find(i => i.kind === kind);
  const ID_OK = /^[\w-]{1,40}$/;
  const sizeOf = gym => (gym && SIZES.includes(gym.size) ? gym.size : SIZE);
  const inside = (x, y, n = SIZE) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < n && y < n;

  function occupied(gym, x, y, exceptId) {
    return gym.items.some(i => i.x === x && i.y === y && i.id !== exceptId);
  }

  // 예전 저장 데이터나 망가진 데이터를 안전한 모양으로 고친다.
  function normalize(gym) {
    const out = { size: sizeOf(gym), items: [] };
    const list = gym && Array.isArray(gym.items) ? gym.items : [];
    for (const i of list) {
      if (!i || !item(i.kind) || !inside(i.x, i.y, out.size) || occupied(out, i.x, i.y)) continue;
      const rot = [0, 1, 2, 3].includes(i.rot) ? i.rot : 0;
      // id는 화면 글(HTML)에 들어가므로 정해진 모양만. 친구 카드에서 온 이상한 id는 새로 붙인다
      let id = String(i.id), k = out.items.length;
      const taken = v => out.items.some(o => o.id === v);
      if (!ID_OK.test(id) || taken(id)) do id = 'x' + k++; while (taken(id));
      out.items.push({ id, kind: i.kind, x: i.x, y: i.y, rot });
    }
    return out;
  }

  const expandSpent = gym => EXPAND.filter(e => e.size <= sizeOf(gym)).reduce((s, e) => s + e.price, 0);
  const spent = gym => gym.items.reduce((s, i) => s + (item(i.kind)?.price || 0), 0) + expandSpent(gym);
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
    if (!item(kind) || !inside(x, y, sizeOf(gym)) || occupied(gym, x, y)) return null;
    return { size: sizeOf(gym), items: [...gym.items, { id, kind, x, y, rot: 0 }] };
  }

  function move(gym, id, x, y) {
    if (!gym.items.some(i => i.id === id) || !inside(x, y, sizeOf(gym)) || occupied(gym, x, y, id)) return null;
    return { size: sizeOf(gym), items: gym.items.map(i => (i.id === id ? { ...i, x, y } : i)) };
  }

  const sell = (gym, id) => ({ size: sizeOf(gym), items: gym.items.filter(i => i.id !== id) });

  // 기구 방향: 0~3, 누를 때마다 90도
  function rotate(gym, id) {
    if (!gym.items.some(i => i.id === id)) return null;
    return { size: sizeOf(gym), items: gym.items.map(i => (i.id === id ? { ...i, rot: ((i.rot || 0) + 1) % 4 } : i)) };
  }

  const nextExpand = gym => EXPAND.find(e => e.size > sizeOf(gym)) || null;
  function canExpand(totalPts, gym) {
    const e = nextExpand(gym);
    if (!e) return { ok: false, why: 'max' };
    const w = wallet(totalPts, gym);
    if (w < 0) return { ok: false, why: 'debt' };
    if (w < e.price) return { ok: false, why: 'short' };
    return { ok: true };
  }
  function expand(gym) {
    const e = nextExpand(gym);
    return e ? { size: e.size, items: gym.items } : null;
  }

  const freeTiles = gym => {
    const n = sizeOf(gym), out = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!occupied(gym, x, y)) out.push([x, y]);
    return out;
  };

  // 캐릭터 걷는 길: 위아래좌우 한 칸씩, 기구 칸은 피함 (목적지가 기구면 그 칸까지는 감)
  function path(gym, from, to) {
    const n = sizeOf(gym), key = (x, y) => y * n + x;
    if (from[0] === to[0] && from[1] === to[1]) return [];
    const prev = new Map([[key(from[0], from[1]), null]]);
    const q = [from];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (!inside(nx, ny, n) || prev.has(k)) continue;
        const goal = nx === to[0] && ny === to[1];
        if (!goal && occupied(gym, nx, ny)) continue;
        prev.set(k, [x, y]);
        if (goal) {
          const out = [];
          for (let c = [nx, ny]; c && !(c[0] === from[0] && c[1] === from[1]); c = prev.get(key(c[0], c[1]))) out.unshift(c);
          return out;
        }
        q.push([nx, ny]);
      }
    }
    return null;
  }

  // 쿼터뷰에서 뒤(위쪽) 칸부터 그려야 앞 기구가 뒤 기구를 가린다.
  const drawOrder = items => items.slice().sort((a, b) => a.x + a.y - (b.x + b.y) || a.y - b.y);

  // ---------- 등급 ----------
  // p 포인트, c 출석, r 3대÷체중을 모두 채우면 그 등급. id는 저장된 카드와 그림 파일(avatar-2.png 등)이 쓰는 번호라 바꾸지 않는다.
  // 1번(초급자)은 2026-12-20에 헬린이로 합쳐서 비어 있다.
  const RANKS = [
    { id: 0, n: '헬린이', p: 0, c: 0, r: 0, col: '#2f9e44', fg: '#fff', kg: '10KG' },
    { id: 2, n: '중급자', p: 600, c: 40, r: 3, col: '#1f4fd1', fg: '#fff', kg: '20KG' },
    { id: 3, n: '상급자', p: 1500, c: 100, r: 4, col: '#d92b1b', fg: '#fff', kg: '25KG' },
    { id: 4, n: '올라운더', p: 3000, c: 200, r: 5, col: '#1d1e22', fg: '#fff', kg: 'MAX' },
  ];
  const rankOf = (pts, count, ratio) => RANKS.filter(t => pts >= t.p && count >= t.c && ratio >= t.r).at(-1).id;
  const rankInfo = id => RANKS.filter(t => t.id <= (id || 0)).at(-1) || RANKS[0];
  const nextRank = id => RANKS.find(t => t.id > id) || null;

  const GymLogic = { RANKS, rankOf, rankInfo, nextRank, ITEMS, SIZE, EXPAND, item, sizeOf, normalize, spent, wallet, unlocked, canBuy, occupied, place, move, sell, rotate, nextExpand, canExpand, expand, freeTiles, path, drawOrder };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymLogic;
  else self.GymLogic = GymLogic;
})();
