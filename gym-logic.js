// 짐랭크 체육관 규칙. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 기구 값과 열리는 등급(tier = 아래 RANKS의 id)은 아래 ITEMS에서 고친다.
(function () {
  const LQ = typeof module !== 'undefined' && module.exports ? require('./level-quest.js') : self.LevelQuest; // 근력 레벨 퀘스트·손님 포인트
  const SEA = typeof module !== 'undefined' && module.exports ? require('./season-logic.js') : self.SeasonLogic; // 시즌에서 고른 쉬는 날
  // tall = 키 큰 기구 (그림이 세로로 1.5배)
  const ITEMS = [
    { kind: 'bench', name: '벤치프레스', price: 100, tier: 0, cat: 'chest' },
    { kind: 'chestpress', name: '체스트프레스', price: 120, tier: 0, cat: 'chest', tall: true },
    { kind: 'pullup', name: '턱걸이 바', price: 70, tier: 0, cat: 'back', tall: true },
    { kind: 'latpull', name: '랫풀다운', price: 120, tier: 0, cat: 'back', tall: true },
    { kind: 'deadlift', name: '데드리프트', price: 150, tier: 0, cat: 'back' },
    { kind: 'squat', tall: true, name: '스쿼트 랙', price: 150, tier: 2, cat: 'legs' },
    { kind: 'legpress', name: '레그프레스', price: 180, tier: 0, cat: 'legs' },
    { kind: 'dumbbell', name: '덤벨 랙', price: 30, tier: 0, cat: 'arms' },
    { kind: 'shoulder', name: '숄더프레스', price: 120, tier: 0, cat: 'arms', tall: true },
    { kind: 'bike', name: '실내 자전거', price: 50, tier: 0, cat: 'cardio' },
    { kind: 'treadmill', name: '러닝머신', price: 60, tier: 0, cat: 'cardio' },
    { kind: 'rower', name: '로잉머신', price: 80, tier: 0, cat: 'cardio' },
    { kind: 'water', name: '정수기', price: 40, tier: 0, cat: 'care' }, // 운동 기구가 아님: 목마른 캐릭터가 와서 마신다 (gym-life.js)
  ];
  // 방 꾸미기: 배경(벽)과 타일(바닥). 그림은 gym-room.js. 값 0 = 처음부터 가진 기본
  const DECOR = [
    { id: 'day', cat: 'bg', name: '프리미엄 짐', price: 0 }, { id: 'brick', cat: 'bg', name: '벽돌 창고', price: 100 },
    { id: 'forest', cat: 'bg', name: '숲속 통나무집', price: 150 }, { id: 'beach', cat: 'bg', name: '바닷가', price: 150 },
    { id: 'night', cat: 'bg', name: '네온 나이트', price: 250 }, { id: 'space', cat: 'bg', name: '우주 정거장', price: 300 },
    { id: 'rubber', cat: 'floor', name: '고무 바닥', price: 0 }, { id: 'wood', cat: 'floor', name: '원목 마루', price: 80 },
    { id: 'track', cat: 'floor', name: '육상 트랙', price: 100 }, { id: 'grass', cat: 'floor', name: '잔디', price: 100 },
    { id: 'marble', cat: 'floor', name: '대리석', price: 150 }, { id: 'neon', cat: 'floor', name: '네온 바닥', price: 200 },
    // 체육관 BGM (악보는 gym-bgm.js). '설치' = 틀기
    { id: 'mute', cat: 'bgm', name: '음악 없음', price: 0 }, { id: 'retro', cat: 'bgm', name: '레트로 오락실', price: 60 },
    { id: 'lofi', cat: 'bgm', name: '포근한 로파이', price: 80 }, { id: 'hiphop', cat: 'bgm', name: '묵직한 힙합', price: 100 },
    { id: 'rock', cat: 'bgm', name: '달리는 록', price: 120 }, { id: 'city', cat: 'bgm', name: '밤거리 시티팝', price: 150 },
    { id: 'edm', cat: 'bgm', name: '파워 EDM', price: 150 },
  ];
  const USED = 0.8; // 한 번이라도 설치한 배경·타일을 되팔 때 돌려받는 비율 (안 깐 건 100%)
  // 상점 카테고리 (이 차례로 보임)
  const CATS = [
    { id: 'chest', name: '가슴' }, { id: 'back', name: '등' }, { id: 'legs', name: '하체' }, { id: 'arms', name: '어깨·팔' }, { id: 'cardio', name: '유산소' }, { id: 'care', name: '편의시설' }, { id: 'food', name: '보충제' },
    { id: 'bg', name: '배경' }, { id: 'floor', name: '타일' }, { id: 'bgm', name: 'BGM' }, { id: 'size', name: '넓히기' },
  ];
  const inCat = id => [...ITEMS, ...DECOR, BOOST].filter(i => i.cat === id);
  const SIZE = 6; // 처음 체육관 크기
  // 체육관 넓히기 단계 (포인트로 삼, 되팔기 없음)
  const EXPAND = [{ size: 7, price: 80 }, { size: 8, price: 150 }, { size: 10, price: 300 }];
  const SIZES = [SIZE, ...EXPAND.map(e => e.size)];
  const item = kind => ITEMS.find(i => i.kind === kind);
  const isGear = kind => !!item(kind) && item(kind).cat !== 'care'; // 올라가서 운동하는 기구인가
  const decor = id => DECOR.find(i => i.id === id);
  const ID_OK = /^[\w-]{1,40}$/;
  const sizeOf = gym => (gym && SIZES.includes(gym.size) ? gym.size : SIZE);
  // 벽 옆 칸: 뒷벽 두 개 옆 한 줄(x 또는 y 가 -1). 문 앞 칸(door)만 빼고 기구를 놓을 수 있다. 문은 넓혀도 그 자리
  const DOOR = [-1, 4], MAX = 100; // MAX: 카드 규칙(firestore.rules)의 기구 수
  const door = () => [...DOOR];
  const walkable = (x, y, n) => Number.isInteger(x) && Number.isInteger(y) && x >= -1 && y >= -1 && x < n && y < n;
  const usable = (x, y, n = SIZE) => walkable(x, y, n) && !(x === DOOR[0] && y === DOOR[1]);

  function occupied(gym, x, y, exceptId) {
    return gym.items.some(i => i.x === x && i.y === y && i.id !== exceptId);
  }

  // 기구 단계: 같은 기구·같은 단계 2개를 합치면 1개가 되고 한 단계 오른다. lv 1~5 (예전 기록엔 없음 = 1)
  const TIERS = ['나무', '무쇠', '스틸', '카본', '최신식'];
  const lvOf = i => (Number.isInteger(i.lv) && i.lv >= 1 && i.lv <= TIERS.length ? i.lv : 1);
  const itemName = i => `${TIERS[lvOf(i) - 1]} ${item(i.kind).name}`;
  // 들어간 포인트 = 1단계 값 x 2^(단계-1). 그래서 합쳐도 지갑이 그대로
  const value = i => (item(i.kind)?.price || 0) * 2 ** (lvOf(i) - 1);
  // 같이 합칠 수 있는 기구 (가까운 것부터)
  function mates(gym, id) {
    const a = gym.items.find(i => i.id === id);
    if (!a || lvOf(a) >= TIERS.length) return [];
    const far = i => Math.abs(i.x - a.x) + Math.abs(i.y - a.y);
    return gym.items.filter(i => i.id !== id && i.kind === a.kind && lvOf(i) === lvOf(a)).sort((i, j) => far(i) - far(j));
  }
  // id 기구는 그 자리에서 한 단계 오르고, otherId 기구는 사라진다
  function merge(gym, id, otherId) {
    if (!mates(gym, id).some(i => i.id === otherId)) return null;
    return { ...gym, size: sizeOf(gym), items: gym.items.filter(i => i.id !== otherId).map(i => (i.id === id ? { ...i, lv: lvOf(i) + 1 } : i)) };
  }

  // ---------- 가방: 샀지만 아직 놓지 않은 기구. bag [{kind, lv, n, u}] (u = 그중 놓았던 적 있는 것, 0이면 없음. 비면 칸도 안 만듦). 배경·타일은 own 이 가방 노릇 ----------
  const inBag = (gym, kind, lv) => (gym.bag || []).find(b => b.kind === kind && b.lv === lv)?.n || 0;
  const usedIn = (gym, kind, lv) => (gym.bag || []).find(b => b.kind === kind && b.lv === lv)?.u || 0;
  // 묶음 개수 바꾸기(d = 개수, du = 그중 중고): 종류·단계 순서로 늘 같은 모양
  function stack(bag, kind, lv, d, du = 0) {
    const old = bag.find(b => b.kind === kind && b.lv === lv) || { n: 0 }, at = b => ITEMS.findIndex(i => i.kind === b.kind) * 10 + b.lv;
    const n = old.n + d, u = (old.u || 0) + du;
    return [...bag.filter(b => b !== old), ...(n > 0 ? [{ kind, lv, n, ...(u > 0 ? { u } : {}) }] : [])].sort((a, b) => at(a) - at(b));
  }
  function withBag(gym, kind, lv, d, du) {
    const { bag, ...rest } = gym, next = stack(bag || [], kind, lv, d, du);
    return next.length ? { ...rest, bag: next } : rest;
  }
  // 되팔 때: 놓은 적 있으면 80%(back), 줄어든 만큼은 lost 에 쌓는다
  const back = i => Math.round(value(i) * USED);
  const lose = (gym, i) => ({ ...gym, lost: (gym.lost || 0) + value(i) - back(i) });
  const remove = (gym, id) => ({ ...gym, size: sizeOf(gym), items: gym.items.filter(i => i.id !== id) });
  const sell = (gym, id) => { const i = gym.items.find(t => t.id === id); return i ? lose(remove(gym, id), i) : gym; };
  const buy = (gym, kind) => (item(kind) ? withBag(gym, kind, 1, 1) : null);
  // 꺼내 놓기: 놓았던 것부터 꺼내 새것을 아낀다
  function putDown(gym, kind, lv, x, y, id) {
    const g = inBag(gym, kind, lv) ? place(gym, kind, x, y, id) : null;
    return g && withBag({ ...g, items: g.items.map(i => (i.id === id ? { ...i, lv } : i)) }, kind, lv, -1, usedIn(gym, kind, lv) ? -1 : 0);
  }
  function toBag(gym, id) {
    const i = gym.items.find(t => t.id === id);
    return i ? withBag(remove(gym, id), i.kind, lvOf(i), 1, 1) : null;
  }
  // 가방에서 팔기: 새것부터
  const hasNew = (gym, kind, lv) => inBag(gym, kind, lv) > usedIn(gym, kind, lv);
  const bagBack = (gym, kind, lv) => (hasNew(gym, kind, lv) ? value({ kind, lv }) : back({ kind, lv }));
  function sellBag(gym, kind, lv) {
    if (!inBag(gym, kind, lv)) return null;
    return hasNew(gym, kind, lv) ? withBag(gym, kind, lv, -1) : withBag(lose(gym, { kind, lv }), kind, lv, -1, -1);
  }
  // 합치기: 새것끼리 → 중고끼리 → 섞어서. 중고가 들어가면 합친 것도 중고
  function mergeBag(gym, kind, lv) {
    const n = inBag(gym, kind, lv), u = usedIn(gym, kind, lv);
    if (lv >= TIERS.length || n < 2) return null;
    const du = n - u >= 2 ? 0 : Math.min(u, 2);
    return withBag(withBag(gym, kind, lv, -2, -du), kind, lv + 1, 1, du ? 1 : 0);
  }
  // 놓은 기구를 가방 속 같은 기구와 합치기
  function mergeFromBag(gym, id) {
    const a = gym.items.find(i => i.id === id), lv = a && lvOf(a);
    if (!a || lv >= TIERS.length || !inBag(gym, a.kind, lv)) return null;
    return withBag({ ...gym, items: gym.items.map(i => (i.id === id ? { ...i, lv: lv + 1 } : i)) }, a.kind, lv, -1, usedIn(gym, a.kind, lv) ? -1 : 0);
  }

  // 내 캐릭터가 할 말 say (친구가 구경 와도 보임): 5개, 20자까지
  const SAY = { max: 5, len: 20 };
  const cleanSay = list => [...new Set((Array.isArray(list) ? list : []).filter(t => typeof t === 'string').map(t => [...t.replace(/\s+/g, ' ').trim()].slice(0, SAY.len).join('').trim()).filter(Boolean))].slice(0, SAY.max);

  // 출석 보상: 하루 한 번 POINT 포인트, DAYS 일이 한 바퀴. FOOD 일차에는 크레아틴·프로틴도 1개씩
  // gym.att = { n: 지금까지 받은 횟수, d: 마지막으로 받은 날, boost·protein: 받은 것 가운데 먹은 수 }
  const ATTEND = { days: 7, point: 50, food: [3, 7] };
  const attendFood = day => ATTEND.food.includes(day);
  const foodGot = n => Math.floor(n / ATTEND.days) * ATTEND.food.length + ATTEND.food.filter(d => d <= n % ATTEND.days).length;
  const attendInfo = (gym, today) => {
    const a = gym.att, n = a ? a.n : 0, can = !a || a.d < today; // 휴대폰 날짜를 뒤로 돌려도 또 받을 수 없음
    const day = ((can ? n : n - 1) % ATTEND.days) + 1;
    return { can, day, got: can ? day - 1 : day }; // day: 오늘 받을(받은) 일차, got: 이번 바퀴에 받은 칸 수
  };
  const attend = (gym, today) => (attendInfo(gym, today).can ? { ...gym, att: { ...gym.att, n: (gym.att ? gym.att.n : 0) + 1, d: today } } : gym);
  const foodHave = (gym, key) => (gym.att ? Math.max(0, foodGot(gym.att.n) - (gym.att[key] || 0)) : 0);
  // 보충제 값 치르기: 받은 것이 있으면 그것부터, 없으면 포인트
  const payFood = (gym, key, price) => (foodHave(gym, key) ? { att: { ...gym.att, [key]: (gym.att[key] || 0) + 1 } } : { lost: (gym.lost || 0) + price });
  // 남은 시간(ms) → 분:초
  const clock = ms => { const s = Math.ceil(ms / 1000); return [Math.floor(s / 60), s % 60].map(v => String(v).padStart(2, '0')).join(':'); };

  // 크레아틴: 먹으면 mins 분 동안(boost = 끝나는 시각, ms) 근력이 times 배로 오른다. 끝나면 다시 먹을 수 있다. 쓴 포인트는 lost 에 더해 지갑에서만 빠짐 (되팔기 없음)
  const BOOST = { cat: 'food', name: '크레아틴', price: 50, times: 2, mins: 30 };
  const boostLeft = (gym, now) => (typeof gym.boost === 'number' && gym.boost > now ? gym.boost - now : 0);
  const boostOf = (gym, now) => (boostLeft(gym, now) > 0 ? BOOST.times : 1);
  const eat = (gym, now) => ({ ...gym, ...payFood(gym, 'boost', BOOST.price), boost: now + BOOST.mins * 60000 });
  function canEat(totalPts, gym, now, dayFull) {
    if (boostOf(gym, now) > 1) return { ok: false, why: 'ate' };
    if (dayFull) return { ok: false, why: 'full' }; // 오늘은 근력이 더 안 오르니 포인트만 버리게 됨
    return !foodHave(gym, 'boost') && wallet(totalPts, gym) < BOOST.price ? { ok: false, why: 'short' } : { ok: true };
  }

  // 프로틴: 오늘 운동한 번 수를 back 번 되돌림 (0 아래로는 안 감, day.p = 오늘 먹은 수). 포인트가 있으면 하루에 여러 번
  const PROTEIN = { cat: 'food', name: '프로틴', price: 50, back: 30 };
  const drinkProtein = (gym, today) => {
    const same = gym.day && gym.day.d === today;
    return { ...gym, ...payFood(gym, 'protein', PROTEIN.price), day: { d: today, n: Math.max(0, (same ? gym.day.n : 0) - PROTEIN.back), p: ((same && gym.day.p) || 0) + 1 } };
  };
  function canProtein(totalPts, gym, today) {
    if (!gym.day || gym.day.d !== today || gym.day.n < 1) return { ok: false, why: 'fresh' };
    return !foodHave(gym, 'protein') && wallet(totalPts, gym) < PROTEIN.price ? { ok: false, why: 'short' } : { ok: true };
  }

  // 예전 저장 데이터나 망가진 데이터를 안전한 모양으로 고친다.
  function normalize(gym) {
    const out = { size: sizeOf(gym), items: [] };
    const list = gym && Array.isArray(gym.items) ? gym.items : [];
    for (const i of list) {
      if (!i || !item(i.kind) || !usable(i.x, i.y, out.size) || occupied(out, i.x, i.y)) continue;
      const rot = [0, 1, 2, 3].includes(i.rot) ? i.rot : 0;
      // id는 화면 글(HTML)에 들어가므로 정해진 모양만. 친구 카드에서 온 이상한 id는 새로 붙인다
      let id = String(i.id), k = out.items.length;
      const taken = v => out.items.some(o => o.id === v);
      if (!ID_OK.test(id) || taken(id)) do id = 'x' + k++; while (taken(id));
      out.items.push({ id, kind: i.kind, x: i.x, y: i.y, rot, lv: lvOf(i) });
    }
    let bag = [];
    for (const b of (gym && Array.isArray(gym.bag) ? gym.bag : []))
      if (b && item(b.kind) && Number.isInteger(b.n) && b.n > 0) bag = stack(bag, b.kind, lvOf(b), b.n, Number.isInteger(b.u) ? Math.min(b.n, Math.max(0, b.u)) : 0);
    if (bag.length) out.bag = bag;
    // 산 배경·타일 own [{id, used}], 깔아 둔 것 bg·floor, 중고로 팔아 줄어든 포인트 lost (없으면 칸도 안 만듦)
    const own = [];
    for (const o of (gym && Array.isArray(gym.own) ? gym.own : [])) {
      const d = o && decor(o.id);
      if (d && d.price && !own.some(p => p.id === d.id)) own.push({ id: d.id, used: !!o.used });
    }
    if (own.length) out.own = own;
    for (const cat of ['bg', 'floor', 'bgm']) if (gym && own.some(o => o.id === gym[cat]) && decor(gym[cat]).cat === cat) out[cat] = gym[cat];
    if (gym && Number.isInteger(gym.lost) && gym.lost > 0) out.lost = gym.lost;
    const str = Math.floor(gym && typeof gym.str === 'number' && Number.isFinite(gym.str) ? gym.str : 0); // 캐릭터 근력 점수 (레벨은 gym-life.js)
    if (str > 0) out.str = str;
    const day = gym && gym.day; // 오늘 운동한 번 수 (규칙은 gym-life.js)
    if (day && /^\d{4}-\d\d-\d\d$/.test(day.d) && Number.isFinite(day.n) && day.n >= 0) out.day = { d: day.d, n: day.n, ...(Number.isInteger(day.p) && day.p > 0 ? { p: day.p } : {}) };
    if (gym && typeof gym.boost === 'number' && Number.isFinite(gym.boost) && gym.boost > 0) out.boost = gym.boost;
    const at = gym && gym.att; // 출석 보상
    if (at && Number.isInteger(at.n) && at.n > 0 && /^\d{4}-\d\d-\d\d$/.test(at.d)) {
      out.att = { n: at.n, d: at.d };
      for (const k of ['boost', 'protein']) if (Number.isInteger(at[k]) && at[k] > 0) out.att[k] = Math.min(at[k], foodGot(at.n));
    }
    const gm = gym && gym.game; // 미니게임: 이긴 횟수 won, 마지막으로 이긴 대결 last, 종목별 최고 터치 수 top (무게는 mini-logic.js kgOf)
    if (gm && typeof gm === 'object') {
      const g = {}, top = {};
      if (Number.isInteger(gm.won) && gm.won > 0) { g.won = gm.won; if (typeof gm.last === 'string' && ID_OK.test(gm.last)) g.last = gm.last; }
      for (const k of ['deadlift', 'bench', 'squat']) {
        const old = gm.best && Number.isInteger(gm.best[k]) ? Math.round((gm.best[k] - 20) / 5) : 0; // 처음 하루는 무게(한 번에 5kg)로 적었음
        const n = Math.min(200, Math.max(old, gm.top && Number.isInteger(gm.top[k]) ? gm.top[k] : 0));
        if (n > 0) top[k] = n;
      }
      if (Object.keys(top).length) g.top = top;
      if (Object.keys(g).length) out.game = g;
    }
    if (gym && gym.quest && typeof gym.quest === 'object') {
      const kinds = v => (Array.isArray(v) ? [...new Set(v)].filter(k => isGear(k)) : []);
      const q = { gift: kinds(gym.quest.gift), learned: kinds(gym.quest.learned), seen: !!gym.quest.seen };
      if (typeof gym.quest.coach === 'string' && /^[a-z]{2,12}$/.test(gym.quest.coach)) q.coach = gym.quest.coach; // 고른 트레이너 (목록은 gym-coach.js)
      if (gym.quest.tour === true) q.tour = true; // 앱 사용 방법을 들었음 (tour.js)
      if (q.coach || q.seen || q.gift.length || q.learned.length) out.quest = q;
    }
    Object.assign(out, LQ.clean(gym || {}));
    const sea = SEA.clean(gym && gym.sea);
    if (sea) out.sea = sea;
    const say = cleanSay(gym && gym.say);
    if (say.length) out.say = say;
    return out;
  }

  const expandSpent = gym => EXPAND.filter(e => e.size <= sizeOf(gym)).reduce((s, e) => s + e.price, 0);
  const spent = gym => gym.items.reduce((s, i) => s + value(i), 0) + expandSpent(gym)
    + (gym.bag || []).reduce((s, b) => s + value(b) * b.n, 0)
    + (gym.own || []).reduce((s, o) => s + decor(o.id).price, 0) + (gym.lost || 0);
  // 트레이너 퀘스트(gym-coach.js): 기구마다 한 번 그 값만큼 포인트를 준다. 상점에서만 쓰고 등급 포인트에는 안 들어감
  const giftOf = gym => ((gym.quest && gym.quest.gift) || []).reduce((s, k) => s + item(k).price, 0);
  const addQuest = (gym, key, kind) => {
    const q = gym.quest || { gift: [], learned: [], seen: true };
    return !isGear(kind) || q[key].includes(kind) ? gym : { ...gym, quest: { ...q, [key]: [...q[key], kind] } };
  };
  const giveGift = (gym, kind) => addQuest(gym, 'gift', kind), learn = (gym, kind) => addQuest(gym, 'learned', kind);
  // 미니게임에서 이기면 30P: 지갑에만 더한다 (등급 포인트는 출석으로만). 같은 대결은 한 번만
  const WIN = 30, wonOf = gym => ((gym.game && gym.game.won) || 0) * WIN;
  const winGame = (gym, gid) => (gym.game && gym.game.last === gid ? gym : { ...gym, game: { ...gym.game, won: ((gym.game && gym.game.won) || 0) + 1, last: gid } });
  const bestGame = (gym, ex, n) => { const b = (gym.game && gym.game.top) || {}; return (b[ex] || 0) >= n ? gym : { ...gym, game: { ...gym.game, top: { ...b, [ex]: n } } }; };
  const wallet = (totalPts, gym) => totalPts + giftOf(gym) + wonOf(gym) + (gym.lqp || 0) + (gym.host || 0) + (gym.att ? gym.att.n * ATTEND.point : 0) - spent(gym); // 레벨 퀘스트 보상 lqp, 손님 포인트 host, 출석 보상 att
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
    if (!item(kind) || gym.items.length >= MAX || !usable(x, y, sizeOf(gym)) || occupied(gym, x, y)) return null;
    return { ...gym, size: sizeOf(gym), items: [...gym.items, { id, kind, x, y, rot: 0, lv: 1 }] };
  }

  function move(gym, id, x, y) {
    if (!gym.items.some(i => i.id === id) || !usable(x, y, sizeOf(gym)) || occupied(gym, x, y, id)) return null;
    return { ...gym, size: sizeOf(gym), items: gym.items.map(i => (i.id === id ? { ...i, x, y } : i)) };
  }

  // 칸 (x,y)에서 화면으로 (dx,dy)만큼 끌었을 때의 칸. 단위는 칸 가로 길이, 아이소메트릭이라 세로는 절반
  function tileNear(x, y, dx, dy) { const a = dx * 2, b = dy * 4; return [Math.round(x + (a + b) / 2), Math.round(y + (b - a) / 2)]; }

  // ---------- 배경·타일 ----------
  const owned = (gym, id) => (gym.own || []).find(o => o.id === id);
  const hasDecor = (gym, id) => !!decor(id) && (!decor(id).price || !!owned(gym, id));
  const decorOn = (gym, cat) => gym[cat] || DECOR.find(d => d.cat === cat && !d.price).id;
  function canBuyDecor(id, totalPts, gym) {
    if (!decor(id)) return { ok: false, why: 'none' };
    if (hasDecor(gym, id)) return { ok: false, why: 'own' };
    const w = wallet(totalPts, gym);
    if (w < 0) return { ok: false, why: 'debt' };
    return w < decor(id).price ? { ok: false, why: 'short' } : { ok: true };
  }
  const buyDecor = (gym, id) => (!decor(id) || hasDecor(gym, id) ? null : { ...gym, own: [...(gym.own || []), { id, used: false }] });
  // 설치 (가진 것만). 한 번 깔면 used = 중고
  function useDecor(gym, id) {
    if (!hasDecor(gym, id)) return null;
    const { cat, price } = decor(id), out = { ...gym };
    if (!price) { delete out[cat]; return out; }
    out[cat] = id; out.own = gym.own.map(o => (o.id === id ? { ...o, used: true } : o));
    return out;
  }
  const decorBack = (gym, id) => { const o = owned(gym, id); return o ? Math.floor(decor(id).price * (o.used ? USED : 1)) : 0; };
  function sellDecor(gym, id) {
    if (!owned(gym, id)) return null;
    const { cat, price } = decor(id), out = { ...gym, own: gym.own.filter(o => o.id !== id) }, lost = (gym.lost || 0) + price - decorBack(gym, id);
    if (out[cat] === id) delete out[cat];
    if (lost) out.lost = lost;
    return out;
  }

  // 기구 방향: 0~3, 누를 때마다 90도
  function rotate(gym, id) {
    if (!gym.items.some(i => i.id === id)) return null;
    return { ...gym, size: sizeOf(gym), items: gym.items.map(i => (i.id === id ? { ...i, rot: ((i.rot || 0) + 1) % 4 } : i)) };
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
    return e ? { ...gym, size: e.size } : null;
  }

  const freeTiles = gym => {
    const n = sizeOf(gym), out = [];
    for (let y = -1; y < n; y++) for (let x = -1; x < n; x++) if (usable(x, y, n) && !occupied(gym, x, y)) out.push([x, y]);
    return out;
  };

  // 캐릭터 걷는 길: 위아래좌우 한 칸씩, 기구 칸은 피함 (목적지가 기구면 그 칸까지는 감)
  function path(gym, from, to) {
    const n = sizeOf(gym), key = (x, y) => (y + 1) * (n + 1) + x + 1;
    if (from[0] === to[0] && from[1] === to[1]) return [];
    const prev = new Map([[key(from[0], from[1]), null]]);
    const q = [from];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (!walkable(nx, ny, n) || prev.has(k)) continue;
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
  // p 포인트, c 출석, 둘을 모두 채우면 그 등급. id는 저장된 카드와 그림 파일(avatar-2.png 등)이 쓰는 번호라 바꾸지 않는다.
  // 1번(초급자)은 2026-12-20에 헬린이로 합쳐서 비어 있다.
  const RANKS = [
    { id: 0, n: '헬린이', p: 0, c: 0, col: '#2f9e44', fg: '#fff', kg: '10KG' },
    { id: 2, n: '중급자', p: 600, c: 40, col: '#1f4fd1', fg: '#fff', kg: '20KG' },
    { id: 3, n: '상급자', p: 1500, c: 100, col: '#d92b1b', fg: '#fff', kg: '25KG' },
    { id: 4, n: '올라운더', p: 3000, c: 200, col: '#1d1e22', fg: '#fff', kg: 'MAX' },
  ];
  const rankOf = (pts, count) => RANKS.filter(t => pts >= t.p && count >= t.c).at(-1).id;
  const rankInfo = id => RANKS.filter(t => t.id <= (id || 0)).at(-1) || RANKS[0];
  const emblem = id => `img/tier-${rankInfo(id).id}.webp`; // 등급 앰블럼 (blender/emblem 에서 구움)
  const nextRank = id => RANKS.find(t => t.id > id) || null;

  // ---------- 체육관 안내 글 ----------
  // 5초만 보이고 사라진다. 버튼이 있는 글은 눌러야 하니 그대로 둔다. until: 이 시각까지 보임(0이면 안 보임)
  // idle: 화면을 그릴 때마다 오는 평소 안내. 같은 글(hint)은 한 번만 띄운다. seen: 지금 체육관을 보고 있나
  const NOTE_MS = 5000;
  function note(prev, html, { idle, seen } = {}, now) {
    const p = prev || { html: '', hint: null, until: 0 };
    if (idle && !seen) return { ...p, html: '', until: 0 };
    const news = idle && html !== p.hint, hint = idle ? html : p.hint;
    if (idle && !(news && html)) return now < p.until && p.until !== Infinity ? { ...p, hint } : { html, hint, until: 0 };
    return { html, hint, until: !html ? 0 : html.includes('<button') ? Infinity : now + NOTE_MS };
  }

  // 체육관을 볼 크기. 처음엔 바닥이 화면에 꽉 차게(벽 끝은 살짝 넘침), whole 이면 방 전체. room = 방 그림 크기
  function openZoom(vw, vh, n, room, whole) {
    const tall = (vh - 16) / room.h, all = Math.min((vw - 16) / room.w, tall);
    return Math.min(1.3, whole ? all : Math.max(all, Math.min(tall, vw * 1.12 / (n * 96))));
  }

  // 로딩 화면 운동 고르기: was = 이번 바퀴에 한 것들(마지막이 방금 한 것). 다 할 때까지 안 겹친다
  const nextLift = (ids, was, rnd = Math.random) => {
    const seen = (Array.isArray(was) ? was : []).filter(x => ids.includes(x)), full = seen.length >= ids.length;
    const left = ids.filter(x => (full ? x !== seen.at(-1) : !seen.includes(x))); return [...(full ? [] : seen), left[Math.floor(rnd() * left.length)]];
  };
  const GymLogic = { nextLift, ATTEND, attendFood, attendInfo, attend, foodHave, clock, openZoom, note, winGame, bestGame, PROTEIN, drinkProtein, canProtein, BOOST, boostOf, boostLeft, eat, canEat, tileNear, giveGift, learn, RANKS, emblem, rankOf, rankInfo, nextRank, ITEMS, isGear, SAY, cleanSay, DECOR, CATS, inCat, decor, hasDecor, decorOn, canBuyDecor, buyDecor, useDecor, decorBack, sellDecor, TIERS, lvOf, itemName, value, mates, merge, SIZE, EXPAND, item, sizeOf, normalize, spent, wallet, unlocked, canBuy, occupied, place, move, sell, rotate, nextExpand, canExpand, expand, inBag, hasNew, back, bagBack, buy, putDown, toBag, sellBag, mergeBag, mergeFromBag, MAX, usable, freeTiles, path, door, drawOrder };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymLogic;
  else self.GymLogic = GymLogic;
})();
