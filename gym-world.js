// 짐랭크 체육관 게임 화면: 방 그리기, 끌어서 이동·확대, 돌아다니는 내 캐릭터, 놓기·돌리기 효과.
// 규칙(무엇을 어디에 놓을 수 있나)은 gym-logic.js, 저장·상점·메뉴는 index.html 이 맡는다.
// 그림 약속은 blender/make_gym_anim.py 맨 위 설명을 따른다.
(function () {
  const G = self.GymLogic;
  const W = 96;             // 칸 하나 가로(세계 좌표 px)
  const CH = 1.5 * W;       // 캐릭터 그림 크기 (384px 그림 = 칸 1.5개)
  const WALL = 1.7 * W;     // 벽 높이
  const SPEED = 1.7;        // 걷는 속도 (칸/초)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pos = (x, y) => [(x - y) * W / 2, (x + y) * W / 4];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  let st, world, room, meEl, shadowEl, gym = { size: G.SIZE, items: [] }, rank = 0, view = {};
  let cam = { x: 0, y: 0, z: 1 }, fittedFor = 0, raf = 0, last = 0, active = false;
  const me = { x: 2, y: 2, mode: 'idle', path: [], target: null, until: 0, face: 'f', flip: false, dist: 0, ex: null, ang: Math.PI / 2 };
  // 3D 캐릭터 (char3d.js 가 준비되면 그림 줄 대신 씀). 기구에서 운동할 때 자리·동작은 make_gym_anim.py 와 같음
  let c3 = null, look = {};
  const EX = {
    bench: { pose: 'bench', loc: [0, -0.15, 0], turn: 0, period: 1 },
    squat: { pose: 'squat', loc: [0, 0, 0.03], turn: 0, period: 1 },
    dumbbell: { pose: 'curl', loc: [0, -0.5, 0], turn: 0, period: 1 },
    treadmill: { pose: 'run', loc: [0, -0.06, 0.1], turn: Math.PI, period: 8 / 14 },
  };
  const NOBAR = ['bench', 'squat']; // 3D 캐릭터가 자기 바벨을 들므로 바벨 없는 기구 그림으로 바꿈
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
    } catch (e) { c3 = null; console.warn('3D 캐릭터를 못 켰어요. 그림으로 보여 줘요.', e); }
  }
  function setChar(o) { look = { ...look, ...o }; if (c3) c3.set({ ...look, rank }); }

  // ---------- 방 (바닥 하나로 이어짐 + 뒷벽 두 개) ----------
  function roomSvg(n) {
    const top = [0, -W / 4], right = [n * W / 2, n * W / 4 - W / 4], bottom = [0, n * W / 2 - W / 4], left = [-n * W / 2, n * W / 4 - W / 4];
    const L = left[0] - 4, T = top[1] - WALL - 4, Wd = n * W + 8, Hd = bottom[1] + 18 - T;
    const p = a => a.map(v => v.join(',')).join(' ');
    const up = (v, h) => [v[0], v[1] - h];
    const half = n * W / 2;
    const win = [];
    for (let t = 0.7; t + 1 < n - 0.3; t += 2.2) win.push(t);
    const winSvg = win.map(t => `<g transform="translate(${t * W / 2 * 1},0)">
        <rect x="0" y="${-WALL + 0.32 * W}" width="${0.9 * W / 2 * 2}" height="${0.72 * W}" rx="4" fill="url(#sky)" stroke="#f7f9ff" stroke-width="6"/>
        <line x1="${0.45 * W}" y1="${-WALL + 0.32 * W}" x2="${0.45 * W}" y2="${-WALL + 1.04 * W}" stroke="#f7f9ff" stroke-width="4"/></g>`).join('');
    const mirrorW = Math.min(half - 0.6 * W, 2.6 * W);
    return `<svg class="room" style="left:${L}px;top:${T}px;width:${Wd}px;height:${Hd}px" viewBox="${L} ${T} ${Wd} ${Hd}" aria-hidden="true">
      <defs>
        <pattern id="spk" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#7d838f"/><circle cx="4" cy="6" r="1.3" fill="#a3a9b4"/><circle cx="15" cy="3" r="1" fill="#5f6571"/>
          <circle cx="11" cy="14" r="1.2" fill="#c4c9d2"/><circle cx="19" cy="17" r="1" fill="#a3a9b4"/><circle cx="6" cy="19" r="1" fill="#5f6571"/></pattern>
        <radialGradient id="lit" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient>
        <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdaf0"/><stop offset="1" stop-color="#e9eef8"/></linearGradient>
        <linearGradient id="wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4ebf8"/><stop offset="1" stop-color="#f6f8fd"/></linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb3ff"/><stop offset="1" stop-color="#cfe6ff"/></linearGradient>
        <linearGradient id="mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe9f7"/><stop offset=".45" stop-color="#b8c7de"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".56" stop-color="#b8c7de"/><stop offset="1" stop-color="#cbd7ea"/></linearGradient>
      </defs>
      <polygon points="${p([left, top, up(top, WALL), up(left, WALL)])}" fill="url(#wl)"/>
      <polygon points="${p([top, right, up(right, WALL), up(top, WALL)])}" fill="url(#wr)"/>
      <g transform="matrix(1,-0.5,0,1,${left[0]},${left[1]})">${winSvg}<rect x="0" y="-12" width="${half}" height="12" fill="#3a4152"/></g>
      <g transform="matrix(1,0.5,0,1,${top[0]},${top[1]})">
        <rect x="${0.5 * W}" y="${-WALL + 0.24 * W}" width="${mirrorW}" height="${1.2 * W}" rx="6" fill="url(#mir)" stroke="#8b97ad" stroke-width="5"/>
        <text x="${half - 0.35 * W}" y="${-WALL + 0.62 * W}" text-anchor="end" font-family="Black Han Sans, sans-serif" font-size="${0.34 * W}" fill="#2f6ff0" opacity=".85">GYMRANK</text>
        <rect x="0" y="-12" width="${half}" height="12" fill="#3a4152"/></g>
      <polyline points="${p([up(left, WALL), up(top, WALL), up(right, WALL)])}" fill="none" stroke="#b6c2da" stroke-width="5" stroke-linejoin="round"/>
      <line x1="${top[0]}" y1="${top[1]}" x2="${top[0]}" y2="${top[1] - WALL}" stroke="#c3cde2" stroke-width="2"/>
      <polygon points="${p([left, bottom, [bottom[0], bottom[1] + 14], [left[0], left[1] + 14]])}" fill="#4c525d"/>
      <polygon points="${p([bottom, right, [right[0], right[1] + 14], [bottom[0], bottom[1] + 14]])}" fill="#3d424c"/>
      <polygon points="${p([top, right, bottom, left])}" fill="url(#spk)"/>
      <polygon points="${p([top, right, bottom, left])}" fill="url(#lit)"/>
    </svg>`;
  }

  // ---------- 카메라 (끌기·확대) ----------
  function bounds() {
    const n = G.sizeOf(gym);
    return { l: -n * W / 2, r: n * W / 2, t: -W / 4 - WALL, b: n * W / 2 - W / 4 + 14 };
  }
  function clampCam() {
    const b = bounds(), vw = st.clientWidth, vh = st.clientHeight;
    cam.z = Math.min(1.8, Math.max(0.4, cam.z));
    const cx = vw / 2, cy = vh / 2;
    cam.x = Math.min(cx - b.l * cam.z, Math.max(cx - b.r * cam.z, cam.x));
    cam.y = Math.min(cy - b.t * cam.z, Math.max(cy - b.b * cam.z, cam.y));
  }
  function applyCam() { world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`; }
  // whole: 방 전체가 보이게(⤢ 버튼). 아니면 조금 당겨서 크게 보고 끌어서 둘러봄
  function fit(whole) {
    const vw = st.clientWidth, vh = st.clientHeight;
    if (!vw) return;
    const b = bounds(), all = Math.min((vw - 16) / (b.r - b.l), (vh - 16) / (b.b - b.t));
    cam.z = whole ? Math.max(0.4, Math.min(1.3, all)) : Math.max(0.8, Math.min(1.3, all * 1.35));
    const [fx, fy] = whole ? [(b.l + b.r) / 2, (b.t + b.b) / 2] : pos(me.x, me.y);
    cam.x = vw / 2 - fx * cam.z;
    cam.y = vh / 2 - (whole ? fy : fy - 0.6 * W) * cam.z;
    clampCam(); applyCam(); fittedFor = G.sizeOf(gym);
  }
  function zoomAt(f, sx, sy) {
    const z = Math.min(1.8, Math.max(0.4, cam.z * f)), k = z / cam.z;
    cam.x = sx - (sx - cam.x) * k; cam.y = sy - (sy - cam.y) * k; cam.z = z;
    clampCam(); applyCam();
  }

  function bindPointers() {
    const pts = new Map();
    let drag = null, pinch = null, eat = false;
    const local = e => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    st.addEventListener('pointerdown', e => {
      if (e.target.closest('.gctl')) return;
      pts.set(e.pointerId, local(e));
      if (pts.size === 1) drag = { id: e.pointerId, sx: local(e)[0], sy: local(e)[1], cx: cam.x, cy: cam.y, moved: false };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: cam.z }; drag = null; eat = true; }
    });
    st.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, local(e));
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        zoomAt((pinch.z * d / pinch.d) / cam.z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); return;
      }
      if (drag && drag.id === e.pointerId) {
        const [x, y] = local(e);
        if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) > 7) {
          drag.moved = true; eat = true;
          try { st.setPointerCapture(e.pointerId); } catch (_) { }
          document.querySelectorAll('button.press').forEach(b => b.classList.remove('press'));
        }
        if (drag.moved) { cam.x = drag.cx + x - drag.sx; cam.y = drag.cy + y - drag.sy; clampCam(); applyCam(); }
      }
    });
    const end = e => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (!pts.size) { drag = null; setTimeout(() => { eat = false; }, 0); }
    };
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
    st.addEventListener('click', e => { if (eat) { e.stopPropagation(); e.preventDefault(); } }, true);
    st.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = local(e); zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, x, y); }, { passive: false });
  }

  // ---------- 그리기 ----------
  function init(el, o) {
    st = el; view = o || {};
    st.innerHTML = `<div class="world"></div>
      <div class="gctl"><button type="button" data-zoom="in" aria-label="크게 보기">＋</button><button type="button" data-zoom="out" aria-label="작게 보기">－</button><button type="button" data-zoom="fit" aria-label="방 전체 보기">⤢</button></div>`;
    world = st.querySelector('.world');
    st.querySelector('.gctl').addEventListener('click', e => {
      const b = e.target.closest('[data-zoom]'); if (!b) return;
      const vw = st.clientWidth, vh = st.clientHeight;
      if (b.dataset.zoom === 'fit') fit(true); else zoomAt(b.dataset.zoom === 'in' ? 1.25 : 0.8, vw / 2, vh / 2);
    });
    meEl = document.createElement('div'); meEl.className = 'me';
    shadowEl = document.createElement('div'); shadowEl.className = 'me-sh';
    bindPointers();
    if (self.Char3D) setTimeout(start3d); else self.addEventListener('char3d-ready', start3d, { once: true });
  }

  function draw(g, rk, v) {
    const sizeChanged = G.sizeOf(g) !== G.sizeOf(gym);
    if (c3 && rk !== rank) c3.set({ rank: rk });
    gym = g; rank = rk; view = v || {};
    const n = G.sizeOf(gym), picking = view.picking;
    let h = roomSvg(n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const [cx, cy] = pos(x, y), it = G.occupied(gym, x, y) && gym.items.find(i => i.x === x && i.y === y);
      const cls = (picking && !it ? ' free' : '') + (picking ? ' grid' : '') + (view.selId && it && it.id === view.selId ? ' sel' : '');
      const label = it ? `${G.item(it.kind).name} (${x + 1},${y + 1})` : `빈 바닥 (${x + 1},${y + 1})`;
      h += `<button class="tile${cls}" data-tile="${x},${y}" aria-label="${label}" style="left:${cx - W / 2}px;top:${cy - W / 4}px;width:${W}px;height:${W / 2}px"></button>`;
    }
    for (const i of G.drawOrder(gym.items)) {
      const [cx, cy] = pos(i.x, i.y);
      const busy = me.mode === 'ex' && me.ex === i.id;
      h += `<img class="it${busy && !c3 ? ' using' : ''}${view.selId === i.id ? ' sel' : ''}" data-tile="${i.x},${i.y}" data-id="${String(i.id).replace(/[^\w-]/g, '')}" src="${itemSrc(i, busy)}" alt="" draggable="false" style="left:${cx - W / 2}px;top:${cy - 0.75 * W}px;width:${W}px;height:${W}px;z-index:${(i.x + i.y) * 10 + 5}">`;
    }
    world.innerHTML = h;
    world.append(shadowEl, meEl);
    fixMe();
    if (st.clientWidth && (sizeChanged || fittedFor !== n)) fit();
    paint(performance.now());
  }

  // 기구가 바뀌면 캐릭터 자리·길을 다시 맞춤
  function fixMe() {
    const n = G.sizeOf(gym);
    if (me.mode === 'ex' && !gym.items.some(i => i.id === me.ex && i.x === me.x && i.y === me.y)) { me.mode = 'idle'; me.ex = null; me.until = performance.now() + 1500; }
    const tx = Math.round(me.x), ty = Math.round(me.y);
    const blocked = tx >= n || ty >= n || (G.occupied(gym, tx, ty) && !(me.mode === 'ex'));
    if (blocked && me.mode !== 'walk') {
      const free = G.freeTiles(gym);
      if (free.length) { const [fx, fy] = free.sort((a, b) => Math.hypot(a[0] - tx, a[1] - ty) - Math.hypot(b[0] - tx, b[1] - ty))[0]; me.x = fx; me.y = fy; }
    }
    if (me.mode === 'walk') {
      const dest = me.path[me.path.length - 1];
      const p = dest && G.path(gym, [tx, ty], dest);
      if (p) { me.x = tx; me.y = ty; me.path = p; } else { me.x = tx; me.y = ty; me.path = []; me.mode = 'idle'; me.target = null; }
    }
  }

  // ---------- 캐릭터 ----------
  function goTo(x, y, itemId) {
    const from = [Math.round(me.x), Math.round(me.y)];
    if (me.mode === 'ex') { me.ex = null; markUsing(); }
    const p = G.path(gym, from, [x, y]);
    if (!p) return false;
    if (reduce.matches) { me.x = x; me.y = y; me.path = []; me.target = itemId || null; arrive(performance.now()); return true; }
    me.x = from[0]; me.y = from[1]; me.path = p; me.mode = 'walk'; me.target = itemId || null;
    if (!p.length) arrive(performance.now());
    return true;
  }
  function walkTo(x, y) { return goTo(x, y, null); }
  function exercise(id) { const i = gym.items.find(t => t.id === id); return !!i && goTo(i.x, i.y, id); }

  function itemSrc(i, busy) { return `img/rot/${i.kind}-${i.rot || 0}${c3 && busy && NOBAR.includes(i.kind) ? '-nobar' : ''}.png`; }
  function markUsing() {
    world.querySelectorAll('img.it').forEach(im => {
      const busy = me.mode === 'ex' && im.dataset.id === me.ex, it = gym.items.find(i => i.id === im.dataset.id);
      im.classList.toggle('using', busy && !c3);
      if (it) { const src = itemSrc(it, busy); if (im.getAttribute('src') !== src) im.setAttribute('src', src); }
    });
  }
  function arrive(now) {
    const it = me.target && gym.items.find(i => i.id === me.target && i.x === me.x && i.y === me.y);
    me.target = null; me.path = [];
    if (it) { me.mode = 'ex'; me.ex = it.id; me.until = now + rand(7000, 11000); }
    else { me.mode = 'idle'; me.ex = null; me.until = now + rand(1800, 4500); }
    markUsing();
  }
  function decide(now) {
    const here = [Math.round(me.x), Math.round(me.y)];
    if (me.mode === 'ex') { // 운동 끝: 옆 빈칸으로 내려옴
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [here[0] + dx, here[1] + dy])
        .filter(([x, y]) => x >= 0 && y >= 0 && x < G.sizeOf(gym) && y < G.sizeOf(gym) && !G.occupied(gym, x, y));
      if (!nb.length) { me.until = now + 4000; return; }
      me.ex = null; markUsing(); goTo(...pick(nb)); return;
    }
    if (gym.items.length && Math.random() < 0.5) {
      const it = pick(gym.items);
      if (goTo(it.x, it.y, it.id)) return;
    }
    const near = G.freeTiles(gym).filter(([x, y]) => Math.abs(x - here[0]) + Math.abs(y - here[1]) <= 4 && (x !== here[0] || y !== here[1]));
    if (!near.length || !goTo(...pick(near))) me.until = now + 2000;
  }
  function step(dt, now) {
    if (me.mode === 'walk') {
      let left = SPEED * dt;
      while (left > 0 && me.path.length) {
        const [tx, ty] = me.path[0], dx = tx - me.x, dy = ty - me.y, d = Math.hypot(dx, dy);
        if (d > 1e-6) me.ang = Math.atan2(dx, dy); // 3D: 걷는 쪽을 봄 (격자 +x = 블렌더 +x, 격자 +y = 블렌더 -y)
        if (Math.abs(dx) > Math.abs(dy)) { me.face = dx > 0 ? 'f' : 'b'; me.flip = dx < 0; }
        else if (dy) { me.face = dy > 0 ? 'f' : 'b'; me.flip = dy > 0; }
        if (d <= left) { me.x = tx; me.y = ty; left -= d; me.dist += d; me.path.shift(); }
        else { me.x += dx / d * left; me.y += dy / d * left; me.dist += left; left = 0; }
      }
      if (!me.path.length) arrive(now);
    } else if (now > me.until && !reduce.matches) decide(now);
  }
  function paint(now) {
    if (!meEl) return;
    let anim, frame, flip = me.flip, z;
    const [cx, cy] = pos(me.x, me.y);
    const using = me.mode === 'ex' && gym.items.find(i => i.id === me.ex);
    if (using) { anim = `${using.kind}-${using.rot || 0}`; frame = Math.floor(now / 1000 * (using.kind === 'treadmill' ? 14 : 8)) % 8; flip = false; z = (using.x + using.y) * 10 + 5; }
    else if (me.mode === 'walk') { anim = 'walk-' + me.face; frame = Math.floor(me.dist * 5) % 8; z = Math.round((me.x + me.y) * 10) + 6; }
    else { anim = 'idle-' + me.face; frame = reduce.matches ? 0 : Math.floor(now / 1000 * 5) % 8; z = Math.round((me.x + me.y) * 10) + 6; }
    if (c3) return paint3d(now, cx, cy, using, z);
    const url = `img/char/${anim}-${rank}.webp`;
    if (meEl.dataset.url !== url) { meEl.dataset.url = url; meEl.style.backgroundImage = `url(${url})`; }
    const m = meEl.style, sh = shadowEl.style;
    m.left = `${cx - CH / 2}px`; m.top = `${cy - 0.75 * CH}px`; m.width = m.height = `${CH}px`;
    m.backgroundSize = `${8 * CH}px ${CH}px`; m.backgroundPosition = `${-frame * CH}px 0`;
    m.transform = `scaleX(${flip ? -1 : 1})`; m.zIndex = z;
    sh.left = `${cx - 0.24 * W}px`; sh.top = `${cy - 0.08 * W}px`; sh.width = `${0.48 * W}px`; sh.height = `${0.2 * W}px`;
    sh.zIndex = z - 1; sh.display = using ? 'none' : 'block';
  }
  function paint3d(now, cx, cy, using, z) {
    const sec = now / 1000, m = meEl.style;
    if (using) {
      const e = EX[using.kind] || EX.dumbbell;
      c3.placeIso({ rot: using.rot || 0, loc: e.loc, turn: e.turn });
      c3.pose(e.pose, reduce.matches ? 0.25 : (sec / e.period) % 1);
      z += 1;
    } else {
      c3.placeIso({ face: me.ang });
      if (me.mode === 'walk') c3.pose('walk', (me.dist * 5 / 8) % 1);
      else c3.pose('idle', reduce.matches ? 0 : (sec * 5 / 8) % 1);
    }
    c3.render();
    m.left = `${cx - CH / 2}px`; m.top = `${cy - 0.75 * CH}px`; m.width = m.height = `${CH}px`; m.zIndex = z;
    const sh = shadowEl.style;
    sh.left = `${cx - 0.24 * W}px`; sh.top = `${cy - 0.08 * W}px`; sh.width = `${0.48 * W}px`; sh.height = `${0.2 * W}px`;
    sh.zIndex = z - 1; sh.display = using ? 'none' : 'block';
  }
  function loop(t) {
    if (!active) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.1, (t - (last || t)) / 1000); last = t;
    step(dt, t); paint(t);
  }
  function setActive(on) {
    active = on;
    if (on) {
      if (st.clientWidth && fittedFor !== G.sizeOf(gym)) fit();
      if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
    }
  }
  function resize() { if (st && st.clientWidth) { if (fittedFor !== G.sizeOf(gym)) fit(); else { clampCam(); applyCam(); } } }

  // 처음 자리: 가운데 근처 빈칸
  function place0() {
    const n = G.sizeOf(gym), free = G.freeTiles(gym);
    if (!free.length) return;
    const c = (n - 1) / 2;
    [me.x, me.y] = free.sort((a, b) => Math.hypot(a[0] - c, a[1] - c) - Math.hypot(b[0] - c, b[1] - c))[0];
    me.until = performance.now() + 1500;
  }

  // ---------- 효과 ----------
  function itemImg(x, y) { return world && world.querySelector(`img.it[data-tile="${x},${y}"]`); }
  function puff(x, y, n = 8, big = false) {
    if (reduce.matches) return;
    const [cx, cy] = pos(x, y), el = document.createElement('div');
    el.className = 'puff'; el.style.cssText = `left:${cx}px;top:${cy}px;z-index:${(x + y) * 10 + 7}`;
    let h = '';
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + rand(-0.2, 0.2), r = rand(0.35, 0.55) * W * (big ? 1.6 : 1);
      h += `<i style="--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r * 0.5}px;--s:${rand(0.7, 1.3)}"></i>`;
    }
    el.innerHTML = h; world.appendChild(el); setTimeout(() => el.remove(), 700);
  }
  function effect(kind, x, y) {
    if (!world) return;
    const im = itemImg(x, y);
    if (kind === 'drop' && im) { im.classList.add('drop'); setTimeout(() => puff(x, y), 260); }
    if (kind === 'spin' && im) { im.classList.add('spin'); }
    if (kind === 'grow') {
      world.classList.remove('grow'); void world.offsetWidth; world.classList.add('grow');
      const n = G.sizeOf(gym); for (let i = 0; i < n; i += 2) setTimeout(() => puff(i, n - 1, 6), i * 60);
    }
  }
  // 칸이 화면(창)의 어디에 있는지: 동전 날리기 등에 씀
  function screenOf(x, y) {
    const r = st.getBoundingClientRect(), [wx, wy] = pos(x, y);
    return [r.left + cam.x + wx * cam.z, r.top + cam.y + wy * cam.z];
  }

  self.GymWorld = { init, draw, setActive, resize, walkTo, exercise, effect, screenOf, place0, setChar, get busy() { return me.mode; } };
})();
