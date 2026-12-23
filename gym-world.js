// 짐랭크 체육관 게임 화면: 방 그리기, 끌어서 이동·확대, 돌아다니는 내 캐릭터, 놓기·돌리기 효과.
// 규칙(무엇을 어디에 놓을 수 있나)은 gym-logic.js, 저장·상점·메뉴는 index.html 이 맡는다.
// 그림 약속은 blender/make_gym_anim.py 맨 위 설명을 따른다.
(function () {
  const G = self.GymLogic, L = self.GymLife, Y = self.GymSync;
  const W = 96;             // 칸 하나 가로(세계 좌표 px)
  const CH = 1.5 * W;       // 캐릭터 그림 크기 (384px 그림 = 칸 1.5개)
  const WALL = 1.7 * W;     // 벽 높이
  const ZMIN = 0.25, ZMAX = 1.8; // 확대 범위 (가장 넓은 10×10 방도 휴대폰에 다 들어오게)
  const SPEED = Y.SPEED;    // 걷는 속도 (칸/초)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pos = (x, y) => [(x - y) * W / 2, (x + y) * W / 4];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  let st, world, room, meEl, shadowEl, sayEl, gym = { size: G.SIZE, items: [] }, rank = 0, view = {}, hooks = {};
  let life = L.full(), hold = false, onDone = null, onLife = null, isFull = () => false, want = null; // 체력·수분, 바뀔 때 알릴 곳, 쉬고 나서 할 운동(기구 id)
  const talk = { text: '', until: 0, next: 0 };      // 한마디
  let cam = { x: 0, y: 0, z: 1 }, fittedFor = 0, raf = 0, last = 0, active = false;
  const me = { x: 2, y: 2, mode: 'idle', path: [], target: null, until: 0, face: 'f', flip: false, dist: 0, ex: null, ang: Math.PI / 2 };
  // 3D 캐릭터 (char3d.js 가 준비되면 그림 줄 대신 씀). 기구에서 운동할 때 자리·동작은 make_gym_anim.py 와 같음
  let c3 = null, look = {};
  // 같이 있는 사람들: 놀러 간 체육관의 주인, 지금 들어와 있는 사람(live). 움직임은 palStep 이 정하고, 3D가 켜졌을 때만 보인다
  // {uid, name, char, live, act: 그 사람이 보낸 하는 일, slot, x, y, mode, ex, target, el·sh·bub(화면), talk}
  let pals = [], p3 = null, palTick = 0;
  const PAL_MAX = 4;
  const palHas = (id, not) => pals.some(p => p !== not && (p.ex === id || p.target === id));
  const EX = {
    bench: { name: '벤치프레스', pose: 'bench', loc: [0, -0.15, 0], turn: 0, period: 1 },
    squat: { name: '스쿼트', pose: 'squat', loc: [0, 0, 0.03], turn: 0, period: 1 },
    dumbbell: { name: '덤벨 컬', pose: 'curl', loc: [0, -0.5, 0], turn: 0, period: 1 },
    treadmill: { name: '러닝', pose: 'run', loc: [0, -0.06, 0.14], turn: Math.PI, period: 8 / 14 },
    pullup: { name: '턱걸이', pose: 'pullbar', loc: [0, 0, 0], turn: 0, period: 1.9 },
    deadlift: { name: '데드리프트', pose: 'deadlift', loc: [0, 0, 0.03], turn: 0, period: 1.7 },
    chestpress: { name: '체스트프레스', pose: 'chestpress', loc: [0, 0, 0], turn: 0, period: 1.6 },
    shoulder: { name: '숄더프레스', pose: 'shoulder', loc: [0, 0, 0], turn: 0, period: 1.6 },
    latpull: { name: '랫풀다운', pose: 'latpull', loc: [0, 0, 0], turn: 0, period: 1.6 },
    legpress: { name: '레그프레스', pose: 'legpress', loc: [0, 0, 0], turn: 0, period: 1.8 },
    bike: { name: '자전거', pose: 'bike', loc: [0, 0, 0], turn: 0, period: 0.8 },
    rower: { name: '로잉', pose: 'rower', loc: [0, 0, 0], turn: 0, period: 1.7 },
  };
  const NOBAR = ['bench', 'squat', 'deadlift', 'chestpress', 'shoulder', 'latpull', 'legpress', 'bike', 'rower']; // 움직이는 부품을 3D 캐릭터가 그리므로 그 부품이 없는 그림으로 바꿈
  const BAKED = ['dumbbell', 'treadmill', 'bench']; // 3D를 못 켤 때 쓰는 운동 그림(img/char)이 있는 기구
  function start3d() {
    if (c3 || !self.Char3D || !world) return;
    try {
      const cv = document.createElement('canvas');
      cv.className = 'me me3';
      c3 = self.Char3D.createView(cv, 'iso');
      c3.size(CH, CH, Math.min(3, (self.devicePixelRatio || 1) * 1.6));
      c3.set({ ...look, rank });
      meEl.remove(); meEl = cv;
      if (world) { world.append(meEl); draw(gym, rank, view); }
      pals.forEach(pal3d);
    } catch (e) { c3 = null; console.warn('3D 캐릭터를 못 켰어요. 그림으로 보여 줘요.', e); }
  }
  function pal3d(p) {
    if (!c3) return;
    if (!p3) try { p3 = self.Char3D.createView(document.createElement('canvas'), 'iso'); p3.size(CH, CH, palDpr()); }
    catch (e) { p3 = null; console.warn('친구 캐릭터를 못 켰어요.', e); return; }
    if (!p.el) {
      p.el = document.createElement('canvas'); p.el.className = 'me me3'; p.el.width = p.el.height = Math.floor(CH * palDpr());
      p.sh = document.createElement('div'); p.sh.className = 'me-sh';
      p.bub = document.createElement('div'); p.bub.className = 'mesay';
    }
    p3.who(p.slot); p3.set(p.char); p.fresh = true; world.append(p.sh, p.el, p.bub);
  }
  const palDpr = () => Math.min(3, (self.devicePixelRatio || 1) * 1.6);
  // 같이 있는 사람 [{uid, name, char: {look, shape, rank}, live, act}]
  function setPals(list) {
    const want = list.slice(0, PAL_MAX), gone = pals.filter(p => !want.some(o => o.uid === p.uid));
    pals = pals.filter(p => !gone.includes(p));
    for (const p of gone) if (p.el) for (const e of [p.el, p.sh, p.bub]) e.remove();
    for (const o of want) {
      const old = pals.find(p => p.uid === o.uid);
      if (old) {
        const same = JSON.stringify(old.char) === JSON.stringify(o.char);
        if (!old.live !== !o.live) old.talk.until = 0;
        Object.assign(old, o); if (!same) pal3d(old); continue;
      }
      const [x, y] = G.door(gym);
      const p = { ...o, slot: [0, 1, 2, 3].find(i => !pals.some(q => q.slot === i)), x, y, mode: 'idle', ex: null, target: null, ang: Math.PI / 2, dist: 0, off: [0, 0], offAt: 0, key: '', talk: { text: '', from: 0, until: 0 } };
      pals.push(p); pal3d(p);
    }
    if (gone.some(p => p.ex)) markUsing();
  }
  // 그 사람이 채팅으로 한 말을 머리 위에
  function palSays(uid, text) { const p = pals.find(q => q.uid === uid), now = performance.now(); if (p) Object.assign(p.talk, { text, from: now, until: now + CHAT_MS }); }
  const CHAT_MS = 6500;
  function setChar(o) { look = { ...look, ...o }; if (c3) c3.set({ ...look, rank }); }

  // ---------- 방 (바닥 하나로 이어짐 + 뒷벽 두 개) ----------
  // ---------- 카메라 (끌기·확대) ----------
  function bounds() {
    const n = G.sizeOf(gym);
    return { l: -(n + 1 + self.GymRoom.GAP) * W / 2, r: (n + 1 + self.GymRoom.GAP) * W / 2, t: -W / 4 - (1 + self.GymRoom.GAP) * W / 2 - WALL, b: n * W / 2 - W / 4 + 14 };
  }
  function clampCam() {
    const b = bounds(), vw = st.clientWidth, vh = st.clientHeight;
    cam.z = Math.min(ZMAX, Math.max(ZMIN, cam.z));
    const cx = vw / 2, cy = vh / 2;
    cam.x = Math.min(cx - b.l * cam.z, Math.max(cx - b.r * cam.z, cam.x));
    cam.y = Math.min(cy - b.t * cam.z, Math.max(cy - b.b * cam.z, cam.y));
  }
  function applyCam() { world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`; world.style.setProperty('--iz', 1 / cam.z); ringAt(); }
  // 처음 열 때·넓혔을 때는 크게, ⤢ 버튼은 방 전체
  let low = 0; // 아래쪽을 채팅창이 가린 높이: 방을 그 위 공간에 맞춘다
  function cover(px) { if (low === px) return; low = px; fit(); }
  let fitted = null; // 마지막으로 맞춘 자리. 그대로면 화면 크기가 바뀔 때 다시 가운데로
  function fit(whole) {
    const vw = st.clientWidth, vh = st.clientHeight - low;
    if (!vw) return;
    const b = bounds();
    cam.z = G.openZoom(vw, vh, G.sizeOf(gym), { w: b.r - b.l, h: b.b - b.t }, whole === true);
    cam.x = vw / 2 - (b.l + b.r) / 2 * cam.z;
    cam.y = vh / 2 - (b.t + b.b) / 2 * cam.z;
    clampCam(); applyCam(); fittedFor = G.sizeOf(gym); fitted = { x: cam.x, y: cam.y, z: cam.z, whole };
  }
  // 고른 기구를 화면 가운데로 부드럽게 옮겨 둘레에 동그란 메뉴가 놓이게 하고, id 없이 부르면 되돌린다
  let peeked = null, glideT = 0;
  function glide() {
    world.classList.add('glide'); clearTimeout(glideT); glideT = setTimeout(() => world.classList.remove('glide'), 280); applyCam();
  }
  const midOf = i => { const [wx, wy] = pos(i.x, i.y); return [wx, wy + W / 4 - (G.item(i.kind).tall ? 1.5 : 1) * W / 2]; }; // 기구 그림의 가운데
  const still = p => cam.x === p.nx && cam.y === p.ny && cam.z === p.z;
  function peek(id) {
    const i = id && gym.items.find(t => t.id === id);
    if (!i) {
      if (lift) return; // 들고 있는 동안은 화면을 그대로 두고, 놓은 뒤에 되돌림
      const p = peeked; peeked = null;
      if (p && still(p)) { cam.x = p.x; cam.y = p.y; glide(); } // 그새 손으로 옮겼으면 그대로 둠
      return;
    }
    if (!st.clientWidth || (peeked && peeked.id === id)) return;
    const from = peeked && still(peeked) ? peeked : { x: cam.x, y: cam.y }, [wx, wy] = midOf(i);
    cam.x = st.clientWidth / 2 - wx * cam.z; cam.y = st.clientHeight / 2 - wy * cam.z;
    peeked = { id, x: from.x, y: from.y, z: cam.z, nx: cam.x, ny: cam.y }; glide();
  }
  function ringAt() { // 방을 끌거나 확대해도 메뉴가 기구를 따라가게
    const i = peeked && gym.items.find(t => t.id === peeked.id); if (!i) return;
    const [wx, wy] = midOf(i);
    st.style.setProperty('--gx', `${cam.x + wx * cam.z}px`); st.style.setProperty('--gy', `${cam.y + wy * cam.z}px`);
  }
  function zoomAt(f, sx, sy) {
    const z = Math.min(ZMAX, Math.max(ZMIN, cam.z * f)), k = z / cam.z;
    cam.x = sx - (sx - cam.x) * k; cam.y = sy - (sy - cam.y) * k; cam.z = z;
    clampCam(); applyCam();
  }

  // ---------- 기구를 꾹 눌러 끌어 옮기기 ----------
  const HOLD = 380;         // 이만큼(ms) 누르고 있으면 기구가 들림
  const EDGE = 44;          // 방 화면 가장자리 이 안에 손가락이 오면 화면이 따라 움직임 (px)
  let lift = null;          // {id, kind, x, y: 원래 칸, gx, gy: 잡은 곳(세계 좌표), fx, fy: 손가락, to: 지금 가리키는 칸, ok, moved}
  const toWorld = (x, y) => [(x - cam.x) / cam.z, (y - cam.y) / cam.z];
  function liftUp(id, fx, fy) {
    const i = gym.items.find(t => t.id === id);
    if (!i || !view.canLift || !view.canLift(id)) return false;
    const [gx, gy] = toWorld(fx, fy);
    if (me.mode === 'ex' && me.ex === id) { me.mode = 'idle'; me.ex = null; me.until = performance.now() + 2500; }
    lift = { id, x: i.x, y: i.y, kind: i.kind, gx, gy, fx, fy, to: [i.x, i.y], ok: true, moved: false };
    view.onLift(id); drawLift(); return true;
  }
  function drawLift() {
    if (!lift) return;
    const im = world.querySelector(`img.it[data-id="${lift.id}"]`); if (!im) { lift = null; return; }
    const [wx, wy] = toWorld(lift.fx, lift.fy), dx = wx - lift.gx, dy = wy - lift.gy;
    const to = G.tileNear(lift.x, lift.y, dx / W, dy / W);
    lift.to = to; lift.ok = !!G.move(gym, lift.id, to[0], to[1]);
    world.querySelectorAll('.tile.aim').forEach(t => t.classList.remove('aim', 'bad'));
    const t = world.querySelector(`.tile[data-tile="${to[0]},${to[1]}"]`);
    if (t) { t.classList.add('aim'); t.classList.toggle('bad', !lift.ok); }
    im.classList.add('lift'); im.classList.toggle('bad', !lift.ok);
    im.style.zIndex = 800; im.style.transform = `translate(${dx}px,${dy - 14}px) scale(1.08)`;
  }
  // 손가락이 가장자리에 있으면 화면을 그쪽으로 밀어 줌
  function liftEdge(dt) {
    if (!lift || !lift.moved) return;
    const push = (p, size) => (p < EDGE ? 1 : p > size - EDGE ? -1 : 0) * 260 * dt;
    const px = push(lift.fx, st.clientWidth), py = push(lift.fy, st.clientHeight);
    if (!px && !py) return;
    cam.x += px; cam.y += py; clampCam(); applyCam(); drawLift();
  }
  function putDown(cancel) { const l = lift; lift = null; if (l) view.onPut(l.id, cancel ? null : l.to, l.moved); }

  function bindPointers() {
    const pts = new Map();
    let drag = null, pinch = null, eat = false, holdT = 0;
    // 꾹 누를 때 휴대폰이 띄우는 '이미지 저장' 메뉴를 막음
    st.addEventListener('contextmenu', e => { if (e.target.closest('.world')) e.preventDefault(); });
    const local = e => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    st.addEventListener('pointerdown', e => {
      if (e.target.closest('.gctl, .coach, .gearm, .rc')) return;
      pts.set(e.pointerId, local(e));
      clearTimeout(holdT);
      if (pts.size === 1) {
        drag = { id: e.pointerId, sx: local(e)[0], sy: local(e)[1], cx: cam.x, cy: cam.y, moved: false };
        const t = !e.button && e.target.closest('[data-tile]'), it = t && gym.items.find(i => `${i.x},${i.y}` === t.dataset.tile), d = drag;
        if (it) holdT = setTimeout(() => {
          if (drag !== d || d.moved || !liftUp(it.id, d.sx, d.sy)) return;
          drag = null; eat = true;
          try { st.setPointerCapture(e.pointerId); } catch (_) { }
          document.querySelectorAll('button.press').forEach(b => b.classList.remove('press'));
        }, HOLD);
      } else if (lift) putDown(true); // 손가락을 하나 더 대면 제자리로
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: cam.z }; drag = null; eat = true; }
    });
    st.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, local(e));
      if (lift) {
        const [x, y] = local(e);
        if (Math.hypot(x - lift.fx, y - lift.fy) > 7) lift.moved = true;
        if (lift.moved) { lift.fx = x; lift.fy = y; drawLift(); }
        return;
      }
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        zoomAt((pinch.z * d / pinch.d) / cam.z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); return;
      }
      if (drag && drag.id === e.pointerId) {
        const [x, y] = local(e);
        if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) > 7) {
          drag.moved = true; eat = true; clearTimeout(holdT);
          try { st.setPointerCapture(e.pointerId); } catch (_) { }
          document.querySelectorAll('button.press').forEach(b => b.classList.remove('press'));
        }
        if (drag.moved) { cam.x = drag.cx + x - drag.sx; cam.y = drag.cy + y - drag.sy; clampCam(); applyCam(); }
      }
    });
    const end = e => {
      pts.delete(e.pointerId); clearTimeout(holdT);
      if (lift) putDown(e.type === 'pointercancel');
      if (pts.size < 2) pinch = null;
      if (!pts.size) { drag = null; setTimeout(() => { eat = false; }, 0); }
    };
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
    st.addEventListener('click', e => { if (eat) { e.stopPropagation(); e.preventDefault(); } }, true);
    st.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = local(e); zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, x, y); }, { passive: false });
  }

  // ---------- 그리기 ----------
  function init(el, o) {
    st = el; view = o || {}; hooks = { canLift: view.canLift, onLift: view.onLift, onPut: view.onPut, onAct: view.onAct, uid: view.uid };
    st.innerHTML = `<div class="world"></div>
      <div class="gctl"><button type="button" data-zoom="in" aria-label="크게 보기">＋</button><button type="button" data-zoom="out" aria-label="작게 보기">－</button><button type="button" data-zoom="fit" aria-label="방 전체 보기">⤢</button></div>`;
    world = st.querySelector('.world');
    st.querySelector('.gctl').addEventListener('click', e => {
      const b = e.target.closest('[data-zoom]'); if (!b) return;
      const vw = st.clientWidth, vh = st.clientHeight;
      if (b.dataset.zoom === 'fit') fit(true); else zoomAt(b.dataset.zoom === 'in' ? 1.25 : 0.8, vw / 2, vh / 2);
    });
    onLife = view.onLife || null; onDone = view.onDone || null; if (view.isFull) isFull = view.isFull; if (view.life) life = view.life;
    meEl = document.createElement('div'); meEl.className = 'me';
    shadowEl = document.createElement('div'); shadowEl.className = 'me-sh';
    sayEl = document.createElement('div'); sayEl.className = 'mesay'; sayEl.hidden = true;
    bindPointers();
    if (self.Char3D) setTimeout(start3d); else self.addEventListener('char3d-ready', start3d, { once: true });
  }

  function draw(g, rk, v) {
    const sizeChanged = G.sizeOf(g) !== G.sizeOf(gym);
    if (c3 && rk !== rank) c3.set({ rank: rk });
    gym = g; rank = rk; view = { ...hooks, ...v };
    const n = G.sizeOf(gym), picking = view.picking;
    const mates = view.selId && !view.guest ? G.mates(gym, view.selId).map(i => i.id) : []; // 고른 기구와 합칠 수 있는 기구를 반짝이게
    let h = self.GymRoom.svg(n, G.decorOn(gym, 'bg'), G.decorOn(gym, 'floor'), true);
    for (let y = -1; y < n; y++) for (let x = -1; x < n; x++) { // -1 은 벽 옆 칸
      const [cx, cy] = pos(x, y), it = G.occupied(gym, x, y) && gym.items.find(i => i.x === x && i.y === y);
      const cls = (picking && !it && G.usable(x, y, n) ? ' free' : '') + (picking ? ' grid' : '') + (view.selId && it && it.id === view.selId ? ' sel' : '') + (it && mates.includes(it.id) ? ' mate' : '');
      const label = it ? `${G.itemName(it)} (${x + 2},${y + 2})` : `${G.usable(x, y, n) ? '빈 바닥' : '입구'} (${x + 2},${y + 2})`;
      h += `<button class="tile${cls}" data-tile="${x},${y}" aria-label="${label}" style="left:${cx - W / 2}px;top:${cy - W / 4}px;width:${W}px;height:${W / 2}px"></button>`;
    }
    for (const i of G.drawOrder(gym.items)) {
      const [cx, cy] = pos(i.x, i.y);
      const mine = me.mode === 'ex' && me.ex === i.id, busy = mine || palUses(i.id);
      h += `<img class="it${mine && !c3 && BAKED.includes(i.kind) ? ' using' : ''}${view.selId === i.id ? ' sel' : ''}${mates.includes(i.id) ? ' mate' : ''}" data-tile="${i.x},${i.y}" data-id="${String(i.id).replace(/[^\w-]/g, '')}" src="${itemSrc(i, busy)}" alt="" draggable="false" style="${boxOf(i.kind, cx, cy)};z-index:${(i.x + i.y) * 10 + 25}">`;
      warm(i);
    }
    world.innerHTML = h;
    world.append(shadowEl, meEl, sayEl); for (const p of pals) if (p.el) world.append(p.sh, p.el, p.bub);
    fixMe(); drawLift();
    if (st.clientWidth && (sizeChanged || fittedFor !== n)) fit();
    paint(performance.now());
  }

  // 기구가 바뀌면 캐릭터 자리·길을 다시 맞춤
  function fixMe() {
    const n = G.sizeOf(gym);
    if (me.mode === 'ex' && !gym.items.some(i => i.id === me.ex && i.x === me.x && i.y === me.y)) { me.mode = 'idle'; me.ex = null; me.until = performance.now() + 1500; }
    if (me.mode === 'drink' && !gym.items.some(i => i.id === me.ex && i.x === me.to[0] && i.y === me.to[1])) { me.mode = 'idle'; me.ex = null; me.until = 0; }
    const tx = Math.round(me.x), ty = Math.round(me.y);
    const blocked = tx >= n || ty >= n || (G.occupied(gym, tx, ty) && !(me.mode === 'ex'));
    if (blocked && me.mode !== 'walk') {
      const free = G.freeTiles(gym);
      if (free.length) { const [fx, fy] = free.sort((a, b) => Math.hypot(a[0] - tx, a[1] - ty) - Math.hypot(b[0] - tx, b[1] - ty))[0]; me.x = fx; me.y = fy; }
    }
    if (me.mode === 'walk') {
      const dest = me.path[me.path.length - 1], last = me.path.length - 1;
      if (dest && me.path.every(([x, y], i) => x < n && y < n && (i === last || !G.occupied(gym, x, y)))) return; // 길이 그대로면 그냥 걸음
      leg++;
      const p = dest && G.path(gym, [tx, ty], dest);
      if (p) { me.x = tx; me.y = ty; me.path = p; } else { me.x = tx; me.y = ty; me.path = []; me.mode = 'idle'; me.target = null; }
    }
  }

  // ---------- 캐릭터 ----------
  // itemId: 가서 할 운동, sip: 가서 마실 정수기(GymLife.spot) 또는 {rest} = 가서 쉬기
  function goTo(x, y, itemId, sip) {
    me.enter = null;
    const from = [Math.round(me.x), Math.round(me.y)];
    if (me.mode === 'ex') { me.ex = null; markUsing(); }
    const p = G.path(gym, from, [x, y]);
    if (!p) return false;
    leg++; me.dist = 0;
    me.sip = sip || null; if (me.mode === 'drink') me.ex = null;
    if (reduce.matches) { me.x = x; me.y = y; me.path = []; me.target = itemId || null; arrive(performance.now()); return true; }
    me.x = from[0]; me.y = from[1]; me.path = p; me.mode = 'walk'; me.target = itemId || null;
    if (!p.length) arrive(performance.now());
    return true;
  }
  function walkTo(x, y) { want = null; return goTo(x, y, null); }
  // 누른 기구로 운동하러 가기. 힘들거나 목마르면 먼저 쉬고(마시고) 나서 한다: 그때는 'rest' · 'drink', 같이 있는 사람이 쓰고 있으면 'busy' 를 돌려줌
  function exercise(id) {
    const i = gym.items.find(t => t.id === id); if (!i) return false;
    if (i.kind === 'water') { want = null; return goDrink(id); }
    if (liveOn(id) && me.ex !== id) return 'busy';
    const n = L.need(life);
    if (n) { want = id; if (me.mode !== 'rest' && !(me.mode === 'drink' && n === 'drink')) recover(n, performance.now()); return n; }
    want = null; return goTo(i.x, i.y, id);
  }
  // 가까운 정수기로 물 마시러 가기
  function goDrink(id) {
    const s = L.spot(gym, G, [Math.round(me.x), Math.round(me.y)], id);
    return !!s && goTo(s.at[0], s.at[1], null, s);
  }
  function recover(n, now) {
    const here = [Math.round(me.x), Math.round(me.y)];
    if (n === 'drink') { speak('thirsty', now); if (goDrink()) return; }
    if (G.occupied(gym, here[0], here[1])) { // 기구 위에서는 내려와서 쉼
      const nb = around(here); if (nb.length && goTo(...pick(nb), null, { rest: true })) return;
    }
    if (me.mode === 'ex') { me.ex = null; } me.mode = 'rest'; me.path = []; markUsing();
    if (n === 'rest') speak('rest', now);
  }
  function around([hx, hy]) {
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [hx + dx, hy + dy])
      .filter(([x, y]) => x >= -1 && y >= -1 && x < G.sizeOf(gym) && y < G.sizeOf(gym) && !G.occupied(gym, x, y));
    const off = sides.filter(([x, y]) => x >= 0 && y >= 0); return off.length ? off : sides; // 벽에서 떨어진 쪽으로 먼저
  }

  // 기구 그림 자리: 칸 가운데가 아래에서 1/4칸 위. 키 큰 기구는 위로 반 칸 더 길다
  function boxOf(kind, cx, cy) { const h = G.item(kind).tall ? 1.5 * W : W; return `left:${cx - W / 2}px;top:${cy + W / 4 - h}px;width:${W}px;height:${h}px`; }
  // 놓인 기구의 다음 그림(운동 중·돌린 모습·다음 단계)을 미리 받아 깜빡이지 않게 하고 인터넷 없이도 보이게
  const warmed = new Map();
  function warm(i) {
    const lv = G.lvOf(i), nx = { ...i, rot: ((i.rot || 0) + 1) % 4 };
    for (const u of [itemSrc(i, true), itemSrc(nx, false), ...(lv < G.TIERS.length ? [itemSrc({ ...i, lv: lv + 1 }, false)] : [])])
      if (!warmed.has(u)) { const im = new Image(); im.src = u; warmed.set(u, im); }
  }
  function itemSrc(i, busy) { return `img/rot/${i.kind}-${G.lvOf(i)}-${i.rot || 0}${c3 && busy && NOBAR.includes(i.kind) ? '-nobar' : ''}.webp`; }
  function markUsing() {
    world.querySelectorAll('img.it').forEach(im => {
      const mine = me.mode === 'ex' && im.dataset.id === me.ex, busy = mine || palUses(im.dataset.id), it = gym.items.find(i => i.id === im.dataset.id);
      im.classList.toggle('using', mine && !c3 && !!it && BAKED.includes(it.kind));
      if (it) { const src = itemSrc(it, busy); if (im.getAttribute('src') !== src) im.setAttribute('src', src); }
    });
  }
  function arrive(now) {
    const it = me.target && gym.items.find(i => i.id === me.target && i.x === me.x && i.y === me.y);
    const sip = me.sip; me.target = me.sip = null; me.path = [];
    if (it) { me.mode = 'ex'; me.ex = it.id; me.len = L.repLen(it.kind, Math.random()); me.did = 0; me.told = false; me.until = now + me.len * 1000; } // 무거운 기구는 한 번이 더 김 (gym-life.js 평준화)
    else if (sip && sip.to && gym.items.some(i => i.id === sip.id && i.x === sip.to[0] && i.y === sip.to[1])) { me.mode = 'drink'; me.ex = sip.id; me.to = sip.to; me.since = now; me.ang = Math.atan2(sip.to[0] - me.x, sip.to[1] - me.y); speak('drink', now + 1200); }
    else if (sip && sip.rest) { me.mode = 'rest'; me.ex = null; }
    else { me.mode = 'idle'; me.ex = null; me.until = now + rand(1800, 4500); }
    markUsing();
  }
  function decide(now) {
    const here = [Math.round(me.x), Math.round(me.y)];
    if (me.mode === 'ex') { // 운동 끝: 옆 빈칸으로 내려옴
      const nb = around(here);
      if (!nb.length) { me.until = now + 4000; return; }
      me.ex = null; markUsing(); goTo(...pick(nb)); return;
    }
    if (me.enter) { const to = me.enter; me.enter = null; if (goTo(...to)) return; } // 문으로 들어와 가운데로
    const n = L.need(life);
    if (n) { recover(n, now); return; }
    const wish = want && gym.items.find(i => i.id === want); want = null;
    if (wish && !liveOn(wish.id) && goTo(wish.x, wish.y, wish.id)) return;
    const gear = gym.items.filter(i => G.isGear(i.kind) && !(lift && lift.id === i.id) && !palHas(i.id));
    if (gear.length && !isFull() && Math.random() < 0.5) { // 오늘 운동량을 다 했으면 스스로는 안 함
      const it = pick(gear);
      if (goTo(it.x, it.y, it.id)) return;
    }
    const near = G.freeTiles(gym).filter(([x, y]) => Math.abs(x - here[0]) + Math.abs(y - here[1]) <= 4 && (x !== here[0] || y !== here[1]) && pals.every(p => Math.hypot(x - p.x, y - p.y) > 0.9));
    if (!near.length || !goTo(...pick(near))) me.until = now + 2000;
  }
  // 길을 따라 left 칸만큼 걷기
  function advance(who, left) {
    while (left > 0 && who.path.length) {
      const [tx, ty] = who.path[0], dx = tx - who.x, dy = ty - who.y, d = Math.hypot(dx, dy);
      if (d > 1e-6) who.ang = Math.atan2(dx, dy); // 3D: 걷는 쪽을 봄 (격자 +x = 블렌더 +x, 격자 +y = 블렌더 -y)
      if (Math.abs(dx) > Math.abs(dy)) { who.face = dx > 0 ? 'f' : 'b'; who.flip = dx < 0; }
      else if (dy) { who.face = dy > 0 ? 'f' : 'b'; who.flip = dy > 0; }
      if (d <= left) { who.x = tx; who.y = ty; left -= d; who.dist += d; who.path.shift(); }
      else { who.x += dx / d * left; who.y += dy / d * left; who.dist += left; left = 0; }
    }
  }

  // ---------- 같이 있는 사람들: 걷기와 운동만 하고 점수는 없음. 자리는 gym-sync.js 가 하는 일(act)과 서버 시각으로 정해서 모두의 화면이 같다 ----------
  const palUses = id => !!p3 && pals.some(p => p.mode === 'ex' && p.ex === id);
  let off = 0, base = 0;                              // 서버 시계와의 차이, performance.now() → 서버 시각
  const clock = skew => { off = skew; base = 0; };
  const wall = now => { const b = Date.now() + off - performance.now(); if (Math.abs(b - base) > 120) base = b; return now + base; };
  const acts = p => (p.live && p.act) || null;         // 그 사람이 보낸 하는 일
  const liveOn = id => pals.find(p => { const a = acts(p); return a && a.then === 'ex' && a.id === id; });
  const EASE = 350;                                    // 소식이 늦게 와서 어긋난 자리를 이만큼(ms) 동안 부드럽게 맞춤
  function palStep(pal, now) {
    if (!p3) return;
    const w = wall(now), sent = acts(pal), taken = id => me.ex === id || me.target === id || !!liveOn(id);
    const raw = sent || Y.ghost(pal.uid, gym, w), act = sent ? raw : Y.settle(raw, gym, taken), key = JSON.stringify(act);
    const fresh = pal.key !== key, was = pal.ex;
    if (fresh || pal.routeOf !== gym) { pal.route = Y.routeOf(act, gym); pal.routeOf = gym; }
    const r = Y.replay(act, gym, reduce.matches ? Infinity : w, pal.route);
    if (fresh) {
      const ex = pal.x - r.x, ey = pal.y - r.y;
      pal.off = pal.key && Math.hypot(ex, ey) < 2.2 ? [ex, ey] : [0, 0]; pal.offAt = now; pal.key = key;
    }
    const k = Math.max(0, 1 - (now - pal.offAt) / EASE);
    pal.x = r.x + pal.off[0] * k; pal.y = r.y + pal.off[1] * k;
    pal.mode = r.mode; pal.ex = r.ex; pal.target = r.target; pal.dist = r.dist; pal.since = now - (w - r.since);
    if (r.ang !== null) pal.ang = r.ang;
    if (was !== pal.ex) markUsing();
    // 진짜 들어와 있는 사람은 자기가 쓴 채팅만 말함 (저절로 하는 말과 헷갈리지 않게)
    if (!pal.live) { const t = Y.ghostLine(pal.uid, gym, w), tk = pal.talk; if (t) { tk.text = t; tk.from = now - 1; tk.until = now + 100; } }
  }
  // 내가 하는 일을 알림: 바뀔 때만 (걷기 시작할 때 갈 곳까지 한 번)
  let leg = 0, mine = null, mineKey = '';
  function myAct(now) {
    const cell = [Math.round(me.x), Math.round(me.y)], walk = me.mode === 'walk' && me.path.length, [tx, ty] = walk ? me.path[me.path.length - 1] : cell, s = walk && me.sip;
    const then = walk ? (me.target ? 'ex' : s && s.to ? 'drink' : s && s.rest ? 'rest' : 'idle') : me.mode === 'walk' ? 'idle' : me.mode, id = then === 'ex' ? (walk ? me.target : me.ex) : then === 'drink' ? (walk ? s.id : me.ex) : '';
    const key = [leg, then, tx, ty, id].join('|');
    if (key === mineKey) return;
    mineKey = key; mine = { x: cell[0] || 0, y: cell[1] || 0, tx: tx || 0, ty: ty || 0, then, id: String(id).slice(0, 40), t: Math.round(wall(now)), a: Math.round(me.ang * 100) || 0 }; // -0 은 서버가 정수로 안 침
    if (view.onAct) view.onAct(mine);
  }
  // 거의 같은 때에 같은 기구로 갔으면 먼저 간 사람이 쓴다
  function giveWay(now) {
    const id = me.mode === 'ex' ? me.ex : me.target, p = id && mine && mine.id === id && liveOn(id);
    if (!p || Y.keeps(mine, view.uid ? view.uid() : '', p.act, p.uid)) return;
    const it = gym.items.find(i => i.id === id), nb = it && around([it.x, it.y]);
    want = null;
    if (!nb || !nb.length || !goTo(...nb[0])) { me.mode = 'idle'; me.ex = me.target = null; me.path = []; me.until = now + 2000; markUsing(); }
  }
  function step(dt, now) {
    let got = 0, part = 0; // 이번에 쌓인 근력 점수, 한 번 운동 가운데 이번에 한 만큼
    if (me.mode === 'walk') {
      advance(me, SPEED * dt);
      if (!me.path.length) arrive(now);
      life = L.calm(life, dt);
    } else if (me.mode === 'rest') {
      life = L.rest(life, dt);
      if (L.rested(life)) { me.mode = 'idle'; me.until = now; }
    } else if (me.mode === 'drink') {
      if (now - me.since > 900) life = L.drink(life, dt);
      if (life.wt >= 100 && now - me.since > 3600) { me.mode = 'idle'; me.ex = null; me.until = now; }
    } else if (me.mode === 'ex' && me.did < 1) { // 한 번 운동에 쓸 만큼만 줄어듦
      const it = gym.items.find(i => i.id === me.ex), f = Math.min(1 - me.did, dt / me.len); me.did += f;
      if (it) { life = L.work(life, it.kind, f); got = L.gain(it.kind, f); part = f * L.weight(it.kind); } // part: 하루 운동량 (무거운 기구는 더 씀)
    } else if (me.mode === 'idle') life = L.calm(life, dt);
    if (me.mode === 'ex' && now > me.until) {
      if (hold) me.until = now; // 트레이너가 설명하는 동안은 계속 시범
      else if (!me.told) { me.told = true; const it = gym.items.find(i => i.id === me.ex); if (it && onDone) onDone(it.kind); }
    }
    if (!(hold && me.mode === 'ex') && me.mode !== 'walk' && me.mode !== 'rest' && me.mode !== 'drink' && now > me.until && (!reduce.matches || (me.mode === 'idle' && want && !L.need(life)))) decide(now);
    if (now > talk.next) speak(me.mode === 'walk' ? 'idle' : me.mode, now);
    if (onLife) onLife(life, me.mode, got, part);
  }
  // 꼭 할 말(레벨 업)을 바로 말하게 함
  function tell(text, ms = 3600) { const now = performance.now(); talk.prev = talk.text = text; talk.from = now; talk.until = now + ms; talk.next = now + ms + 5400; }
  function speak(when, now) {
    if (pals.some(p => p.live)) { talk.next = now + 5000; return; } // 같이 있는 사람이 있으면 저절로 하는 말은 안 함: 다른 사람 화면에는 안 보이는 말이라서
    if (when === 'idle' && isFull()) when = 'done';
    talk.prev = talk.text = L.line(when, view.guest ? view.guest.say : gym.say, talk.prev); talk.from = now; talk.until = now + 3200; talk.next = now + rand(8000, 14000);
  }
  // 캐릭터 위 말풍선: 한마디, 그 밖에는 '스쿼트 운동중…' · '쉬는 중…' · '물 마시는 중…' (작게 봐도 글자 크기는 그대로)
  // name 이 있으면(친구) 아무 말 없을 때 이름표를 보여 줌
  let bubZ = 900; // 새로 한 말이 위로
  function say(now, who, el, tk, shape, name) {
    const it = who.mode === 'ex' && gym.items.find(i => i.id === who.ex), chat = now >= tk.from && now < tk.until;
    const doing = it ? `${EX[it.kind].name} 운동중` : who.mode === 'rest' ? '쉬는 중' : who.mode === 'drink' ? '물 마시는 중' : '';
    const text = chat ? (name ? name + ': ' : '') + tk.text : name ? name + (doing ? ' · ' + doing : '') : doing, key = (chat ? 't:' : doing ? 'd:' : 'n:') + text;
    if (el.dataset.k !== key) {
      el.dataset.k = key; el.hidden = !text; el.style.zIndex = chat ? (bubZ = bubZ > 990 ? 901 : bubZ + 1) : 900; el.innerHTML = `<span class="${chat ? 'chat' : name ? 'tag' : ''}"></span>`;
      el.firstChild.textContent = text; // 내가(친구가) 쓴 글이라 글자로만 넣음
      if (!chat && doing) el.firstChild.insertAdjacentHTML('beforeend', '<i>.</i><i>.</i><i>.</i>');
    }
    if (!text) return;
    const [cx, cy] = it ? pos(it.x, it.y) : pos(who.x, who.y);
    el.style.left = `${cx}px`; el.style.top = `${cy - (it && G.item(it.kind).tall ? 1.16 : it ? 0.96 : (who.mode === 'rest' ? 0.98 : 1.14) * Math.max(0.9, (shape && shape.tall) || 1)) * W}px`;
  }
  function paint(now) {
    if (!meEl) return;
    say(now, me, sayEl, talk, look.shape);
    if (p3) {
      const turn = palTick++ % Math.max(2, pals.length); // 휴대폰이 덜 힘들게 한 번에 한 사람만 새로 그림
      pals.forEach((p, i) => {
        if (!p.el) return;
        const u = p.mode === 'ex' && gym.items.find(q => q.id === p.ex), [px, py] = pos(p.x, p.y), shot = turn === i || p.fresh;
        say(now, p, p.bub, p.talk, p.char && p.char.shape, (p.live && now >= p.talk.until ? '🟢 ' : '') + p.name);
        p3.who(p.slot); paint3d(p3, p, p.el, p.sh, now, px, py, u, Math.round((p.x + p.y) * 10) + 26, shot);
        if (shot) { const g = p.el.getContext('2d'), s = p3.renderer.domElement; p.fresh = false; g.clearRect(0, 0, p.el.width, p.el.height); g.drawImage(s, 0, 0, p.el.width, p.el.height); }
      });
    }
    let anim, frame, flip = me.flip, z;
    const [cx, cy] = pos(me.x, me.y);
    const using = me.mode === 'ex' && gym.items.find(i => i.id === me.ex);
    if (using && !BAKED.includes(using.kind)) { anim = 'idle-f'; frame = reduce.matches ? 0 : Math.floor(now / 1000 * 5) % 8; z = (using.x + using.y) * 10 + 26; }
    else if (using) { anim = `${using.kind}-${using.rot || 0}`; frame = Math.floor(now / 1000 * (using.kind === 'treadmill' ? 14 : 8)) % 8; flip = false; z = (using.x + using.y) * 10 + 25; }
    else if (me.mode === 'walk') { anim = 'walk-' + me.face; frame = Math.floor(me.dist * 5) % 8; z = Math.round((me.x + me.y) * 10) + 26; }
    else { anim = 'idle-' + me.face; frame = reduce.matches ? 0 : Math.floor(now / 1000 * 5) % 8; z = Math.round((me.x + me.y) * 10) + 26; }
    if (c3) return paint3d(c3, me, meEl, shadowEl, now, cx, cy, using, z, true);
    const url = `img/char/${anim}-${rank}.webp`;
    if (meEl.dataset.url !== url) { meEl.dataset.url = url; meEl.style.backgroundImage = `url(${url})`; }
    const m = meEl.style, sh = shadowEl.style;
    m.left = `${cx - CH / 2}px`; m.top = `${cy - 0.75 * CH}px`; m.width = m.height = `${CH}px`;
    m.backgroundSize = `${8 * CH}px ${CH}px`; m.backgroundPosition = `${-frame * CH}px 0`;
    m.transform = `scaleX(${flip ? -1 : 1})`; m.zIndex = z;
    sh.left = `${cx - 0.24 * W}px`; sh.top = `${cy - 0.08 * W}px`; sh.width = `${0.48 * W}px`; sh.height = `${0.2 * W}px`;
    sh.zIndex = z - 1; sh.display = using ? 'none' : 'block';
  }
  function paint3d(c3, me, meEl, shadowEl, now, cx, cy, using, z, shot) {
    const sec = wall(now) / 1000, m = meEl.style; // 서버 시각이라 동작 박자도 모두 같음
    if (using) {
      const e = EX[using.kind] || EX.dumbbell;
      c3.placeIso({ rot: using.rot || 0, loc: e.loc, turn: e.turn });
      c3.gear(G.lvOf(using), using.kind);
      c3.pose(e.pose, reduce.matches ? 0.25 : (sec / e.period) % 1);
      z += 1;
    } else {
      c3.placeIso({ face: me.ang });
      if (me.mode === 'walk') c3.pose('walk', (me.dist * 5 / 8) % 1);
      else if (me.mode === 'rest') c3.pose('rest', reduce.matches ? 0.25 : (sec / 1.5) % 1);
      else if (me.mode === 'drink') c3.pose('drink', reduce.matches ? 0.6 : ((now - me.since) / 2600) % 1);
      else c3.pose('idle', reduce.matches ? 0 : (sec * 5 / 8) % 1);
    }
    if (shot) c3.render();
    m.left = `${cx - CH / 2}px`; m.top = `${cy - 0.75 * CH}px`; m.width = m.height = `${CH}px`; m.zIndex = z;
    const sh = shadowEl.style;
    sh.left = `${cx - 0.24 * W}px`; sh.top = `${cy - 0.08 * W}px`; sh.width = `${0.48 * W}px`; sh.height = `${0.2 * W}px`;
    sh.zIndex = z - 1; sh.display = using ? 'none' : 'block';
  }
  function loop(t) {
    if (!active) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    if (last && c3) self.Char3D.frame(t - last); // 느린 휴대폰인지 잼
    const dt = Math.min(0.1, (t - (last || t)) / 1000); last = t;
    step(dt, t); giveWay(t); myAct(t); for (const p of pals) palStep(p, t); paint(t); liftEdge(dt);
  }
  function setActive(on) {
    active = on;
    if (on) {
      if (st.clientWidth && fittedFor !== G.sizeOf(gym)) fit();
      if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
    }
  }
  function resize() { if (st && st.clientWidth) { if (fittedFor !== G.sizeOf(gym)) fit(); else if (fitted && fitted.x === cam.x && fitted.y === cam.y && fitted.z === cam.z) fit(fitted.whole); else { clampCam(); applyCam(); } } }

  // 처음 자리: 입구. 문으로 들어와 가운데 근처 빈칸으로 걸어간다 (움직임을 줄인 화면이면 바로 가운데)
  function place0() {
    const n = G.sizeOf(gym), free = G.freeTiles(gym);
    if (!free.length) return;
    const c = (n - 1) / 2;
    const mid = free.sort((a, b) => Math.hypot(a[0] - c, a[1] - c) - Math.hypot(b[0] - c, b[1] - c))[0];
    want = null; me.sip = null; talk.from = talk.until = 0; talk.next = performance.now() + 4000;
    leg++; me.mode = 'idle'; me.ex = me.target = null; me.path = []; me.ang = Math.PI / 2;
    [me.x, me.y] = reduce.matches ? mid : G.door(gym); me.enter = reduce.matches ? null : mid;
    me.until = performance.now() + 700;
  }

  // ---------- 효과 ----------
  function itemImg(x, y) { return world && world.querySelector(`img.it[data-tile="${x},${y}"]`); }
  function puff(x, y, n = 8, big = false) {
    if (reduce.matches) return;
    const [cx, cy] = pos(x, y), el = document.createElement('div');
    el.className = 'puff'; el.style.cssText = `left:${cx}px;top:${cy}px;z-index:${(x + y) * 10 + 27}`;
    let h = '';
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + rand(-0.2, 0.2), r = rand(0.35, 0.55) * W * (big ? 1.6 : 1);
      h += `<i style="--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r * 0.5}px;--s:${rand(0.7, 1.3)}"></i>`;
    }
    el.innerHTML = h; world.appendChild(el); setTimeout(() => el.remove(), 700);
  }
  // from: 합치기 때 사라진 기구 (합치기 전 모습 그대로 날아와 합쳐진다)
  function effect(kind, x, y, from) {
    if (!world) return;
    const im = itemImg(x, y);
    if (kind === 'merge' && im && !reduce.matches) {
      const [fx, fy] = pos(from.x, from.y), [cx, cy] = pos(x, y), g = document.createElement('img');
      g.className = 'it fly'; g.alt = ''; g.src = itemSrc(from, false);
      g.style.cssText = `${boxOf(from.kind, fx, fy)};z-index:${(x + y) * 10 + 28};--x:${cx - fx}px;--y:${cy - fy}px`;
      world.appendChild(g); setTimeout(() => g.remove(), 380);
      im.classList.add('up'); setTimeout(() => puff(x, y, 14, true), 360);
    }
    if (kind === 'drop' && im) { im.classList.add('drop'); setTimeout(() => puff(x, y), 260); }
    if (kind === 'spin' && im) { im.classList.add('spin'); }
    if (kind === 'grow') {
      world.classList.remove('grow'); void world.offsetWidth; world.classList.add('grow');
      const n = G.sizeOf(gym); for (let i = 0; i < n; i += 2) setTimeout(() => puff(i, n - 1, 6), i * 60);
    }
  }
  // 칸이 화면(창)의 어디에 있는지: 동전 날리기 등에 씀
  // 기구 하나를 크게 보여 줌 (왼쪽 아래에 트레이너가 있어서 오른쪽 위로)
  function focus(id) {
    const i = gym.items.find(t => t.id === id); if (!i || !st.clientWidth) return;
    const [wx, wy] = pos(i.x, i.y); cam.z = Math.min(ZMAX, Math.max(cam.z, 1.25));
    cam.x = st.clientWidth * 0.63 - wx * cam.z; cam.y = st.clientHeight * 0.42 - wy * cam.z; clampCam(); applyCam();
  }
  // 화면의 (x, y)를 누르면 거기 있는 같이 있는 사람의 uid (없으면 null). 앞에 선 사람부터.
  // 기구로 운동 중인 사람은 몸 윗부분만 (기구 바닥 쪽을 누르면 기구 메뉴가 뜨게)
  function palAt(x, y) {
    if (!st || !p3) return null;
    const r = st.getBoundingClientRect(), hit = [...pals].filter(p => p.el).sort((a, b) => (b.x + b.y) - (a.x + a.y)).find(p => {
      const [wx, wy] = pos(p.x, p.y), sx = r.left + cam.x + wx * cam.z, sy = r.top + cam.y + wy * cam.z;
      const low = p.mode === 'ex' ? -0.3 : 0.12;
      return Math.abs(x - sx) < 0.32 * W * cam.z && y < sy + low * W * cam.z && y > sy - 1.15 * W * cam.z;
    });
    return hit ? hit.uid : null;
  }
  function screenOf(x, y) {
    const r = st.getBoundingClientRect(), [wx, wy] = pos(x, y);
    return [r.left + cam.x + wx * cam.z, r.top + cam.y + wy * cam.z];
  }

  self.GymWorld = { init, draw, setActive, resize, walkTo, exercise, effect, screenOf, palAt, place0, setChar, setPals, palSays, clock, CHAT_MS, get me() { return { x: me.x, y: me.y, mode: me.mode, ex: me.ex }; }, get pals() { return pals.map(p => ({ uid: p.uid, name: p.name, live: !!p.live, mode: p.mode, ex: p.ex, x: p.x, y: p.y, shown: !!p.el })); }, tell, focus, fit, cover, peek, hold: on => { hold = on; }, setLife: s => { life = s; if (onLife) onLife(life, me.mode); }, get busy() { return me.mode; } };
})();
