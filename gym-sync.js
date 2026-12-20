// 짐랭크 같은 화면: 누가 어디에서 무엇을 하는지를 '하는 일(act) + 서버 시각'만으로 정해서, 어느 휴대폰에서 봐도 같게 한다. (화면·서버 없음)
// act = {x, y: 떠난 칸, tx, ty: 갈 칸, then: 가서 할 일, id: 기구, t: 떠난 시각(서버 ms), a: 보는 쪽(라디안×100)}
(function () {
  const node = typeof module !== 'undefined' && module.exports;
  const G = node ? require('./gym-logic.js') : self.GymLogic, L = node ? require('./gym-life.js') : self.GymLife;
  const SPEED = 1.7;         // 걷는 속도 (칸/초)
  const SLOT = 16000;        // 주인이 없을 때 주인 캐릭터가 할 일을 바꾸는 간격 (ms)
  const SAY = 12000, SAID = 3200; // 한마디 간격과 보이는 시간
  const THEN = ['idle', 'ex', 'rest', 'drink'];

  // 서버에서 온 값 확인: 모양이 다르면 null
  function cleanAct(a) {
    if (!a || typeof a !== 'object' || !THEN.includes(a.then) || typeof a.id !== 'string') return null;
    const { x, y, tx, ty, then, id, t, a: ang } = a;
    return [x, y, tx, ty, t, ang].every(Number.isInteger) ? { x, y, tx, ty, then, id, t, a: ang } : null;
  }
  const clamp = (v, gym) => Math.max(-1, Math.min(G.sizeOf(gym) - 1, v));
  const itemAt = (gym, id, x, y) => gym.items.find(i => i.id === id && i.x === x && i.y === y);

  // 길은 act 와 체육관이 그대로면 다시 찾지 않아도 된다 (route 를 넘기면 그걸 씀)
  const routeOf = (act, gym) => G.path(gym, [clamp(act.x, gym), clamp(act.y, gym)], [clamp(act.tx, gym), clamp(act.ty, gym)]) || null;
  // 서버 시각 wall 에 어디서 무엇을 하고 있나 → {mode, x, y, ang(모르면 null), dist, ex, target, since}
  function replay(act, gym, wall, route) {
    const path = route === undefined ? routeOf(act, gym) : route, tx = clamp(act.tx, gym), ty = clamp(act.ty, gym);
    let x = clamp(act.x, gym), y = clamp(act.y, gym), ang = path && path.length ? null : act.a / 100, dist = 0;
    let left = path ? Math.max(0, wall - act.t) / 1000 * SPEED : 0;
    const sure = act.then === 'ex' ? itemAt(gym, act.id, tx, ty) && G.isGear(itemAt(gym, act.id, tx, ty).kind) : act.then === 'drink' ? gym.items.find(i => i.id === act.id && i.kind === 'water') : true;
    for (const [nx, ny] of path || []) { // 한 걸음 = 옆 칸
      ang = Math.atan2(nx - x, ny - y);
      if (left < 1) { x += (nx - x) * left; y += (ny - y) * left; dist += left; return { mode: 'walk', x, y, ang, dist, ex: null, target: act.then === 'ex' && sure ? act.id : null, since: 0 }; }
      left--; dist++; x = nx; y = ny;
    }
    if (act.then === 'drink' && sure) ang = Math.atan2(sure.x - tx, sure.y - ty);
    const mode = sure ? act.then : 'idle';
    return { mode, x: tx, y: ty, ang, dist, ex: mode === 'ex' || mode === 'drink' ? act.id : null, target: null, since: act.t + (path ? path.length : 0) / SPEED * 1000 };
  }

  // 글자로 정해지는 난수 (같은 글자면 어디서나 같은 값)
  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; h ^= h >>> 13; const v = Math.imul(h, 3266489909); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
  }
  function spot(uid, gym, k) {
    const rnd = seeded(uid + '|' + k), gear = gym.items.filter(i => G.isGear(i.kind)), free = G.freeTiles(gym).filter(([x, y]) => x >= 0 && y >= 0);
    const it = gear.length && rnd() < 0.55 && gear[Math.floor(rnd() * gear.length)];
    if (it) return [it.x, it.y, it.id];
    return free.length ? [...free[Math.floor(rnd() * free.length)], ''] : [...G.door(gym), ''];
  }
  // 주인이 들어와 있지 않을 때 주인 캐릭터가 하는 일: 시각으로 정해서 모두 같다
  function ghost(uid, gym, wall) {
    const k = Math.floor(wall / SLOT), [x, y] = spot(uid, gym, k - 1), [tx, ty, id] = spot(uid, gym, k);
    return { x, y, tx, ty, then: id ? 'ex' : 'idle', id, t: k * SLOT, a: 157 };
  }
  // 그 기구를 진짜 사람이 쓰면(taken) 옆 칸에 선다
  function settle(act, gym, taken) {
    if (act.then !== 'ex' || !taken(act.id)) return act;
    const side = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([dx, dy]) => [act.tx + dx, act.ty + dy]).find(([x, y]) => G.usable(x, y, G.sizeOf(gym)) && !G.occupied(gym, x, y));
    return { ...act, tx: side ? side[0] : act.x, ty: side ? side[1] : act.y, then: 'idle', id: '' };
  }
  // 같은 기구에 둘이 갔을 때 a 가 계속 써도 되나: 먼저 떠난 사람
  const keeps = (a, ua, b, ub) => (a.t !== b.t ? a.t < b.t : ua < ub);
  // 주인 캐릭터의 한마디 (없으면 빈 글)
  function ghostLine(uid, gym, wall) {
    const off = Math.floor(seeded(uid)() * SAY), k = Math.floor((wall - off) / SAY), from = k * SAY + off;
    if (wall - from >= SAID) return '';
    return L.line(replay(ghost(uid, gym, from), gym, from).mode === 'ex' ? 'ex' : 'idle', gym.say, null, seeded(uid + '~' + k));
  }

  const GymSync = { SPEED, SLOT, SAY, cleanAct, routeOf, replay, ghost, settle, keeps, ghostLine };
  if (node) module.exports = GymSync;
  else self.GymSync = GymSync;
})();
