// 짐랭크 몸 변화 애니메이션: 레벨이 올라 몸이 좋아질 때 예전 몸에서 새 몸으로 커지는 장면. 내 정보에서 다시 볼 수도 있다.
// 숫자 계산은 profile-logic.js (GROW, growAt, growTo), 몸 그리기는 char3d.js (morph, stage), 대회 포즈는 human3d.js (STAGE)
(function () {
  const P = self.ProfileLogic;
  let D = null; // mount 때 받은 것: {$, sound, prof, look, rank, lv}
  let G = null; // 지금 보는 중: {view, from, to, me, sec, at, lv, body, yaw, play, drag, step(커지는 부위), a·b·k(포즈 a→b), hit(커진 뒤 지난 초), free(손으로 돌려 둠)}
  const red = () => matchMedia('(prefers-reduced-motion: reduce)').matches, shape = lv => P.bodyShape(D.prof(), lv);

  function mount(deps) {
    D = deps; const $ = D.$;
    $('growBtn').addEventListener('click', () => open());
    $('grClose').addEventListener('click', () => $('growDlg').close());
    $('grAgain').addEventListener('click', () => { if (G) { G.told = ''; start(1, G.me); } });
    $('growDlg').addEventListener('close', stop);
    $('grTabs').addEventListener('click', e => { // 레벨 버튼: 바로 전 몸에서 그 레벨 몸으로 커지는 걸 보여 준다
      const b = e.target.closest('button'); if (!G || !b) return; const lv = +b.dataset.lv; if (lv > G.me) { locked(b, lv); return; } G.play = false; G.told = '';
      if (P.growStep(lv)) { G.lv = lv - 1; G.body = P.growBody(shape(lv - 1)); G.view.morph(G.body.now); } go(lv); say();
    });
    const s = $('grStage'); let px = 0; // 끌어서 돌려 보기
    s.addEventListener('pointerdown', e => { if (!G) return; G.drag = G.free = true; px = e.clientX; s.setPointerCapture(e.pointerId); });
    s.addEventListener('pointermove', e => { if (!G || !G.drag) return; G.yaw -= (e.clientX - px) * 0.012; px = e.clientX; });
    for (const k of ['pointerup', 'pointercancel']) s.addEventListener(k, () => { if (G) G.drag = false; });
  }
  // 잠긴 몸 (2026-12-28 사용자): 보여 주지 않고 필요한 근력만 알려 준다
  function locked(b, lv) {
    G.told = `🔒 근력 레벨 ${lv}${lv % 10 ? '가' : '이'} 되면 볼 수 있어요. (지금\u00a0레벨\u00a0${G.me})`; say();
    if (!red()) { b.classList.remove('no'); b.offsetWidth; b.classList.add('no'); }
  }
  // was 를 주면 방금 오른 만큼만, 없으면 레벨 1부터 지금까지
  async function open(was) {
    if (!self.Char3D || G || D.$('growDlg').open) return false;
    const me = D.lv(), look = D.look(); await Char3D.prepare(look); if (G || D.$('growDlg').open || (was && document.querySelector('dialog[open]'))) return false;
    try { // 3D 화면은 닫을 때 버리고 열 때 새로 만든다
      const cv = document.createElement('canvas'), view = Char3D.createView(cv, 'orbit'); cv.setAttribute('aria-hidden', 'true');
      D.$('grStage').querySelector(':scope > canvas')?.remove(); D.$('grStage').append(cv);
      G = { view, cv, me, yaw: 0.25, live: !!was }; view.set({ look, rank: D.rank(), shape: shape(was || 1) });
    } catch (e) { G = null; return false; }
    D.$('grTabs').replaceChildren(...P.bodyTabs(me).map(t => {
      const b = document.createElement('button'), n = document.createElement('b'), s = document.createElement('small'); b.type = 'button'; b.dataset.lv = t.lv; n.textContent = t.lock ? '🔒' : t.lv; s.textContent = t.name; b.append(n, s);
      if (t.lock) { const w = document.createElement('small'); w.className = 'need'; w.innerHTML = `근력 ${t.lv}<i> 필요</i>`; b.append(w); b.classList.add('lock'); b.setAttribute('aria-disabled', 'true'); }
      b.setAttribute('aria-label', `레벨 ${t.lv} ${t.name}${t.mine ? ', 지금 내 몸' : t.lock ? `, 잠김. 근력 레벨 ${t.lv} 필요` : ''}`); b.classList.toggle('mine', t.mine); return b;
    }));
    D.$('growDlg').showModal(); D.$('growDlg').scrollTop = 0; D.$('grAgain').disabled = !P.bodyStage(me); start(was || 1, me); requestAnimationFrame(loop); return true;
  }
  function start(from, to) {
    Object.assign(G, { from, to, sec: 0, at: 0, play: true, lv: from, step: null, hit: 99, charge: 0, zoom: 0, a: 'rest', b: 'rest', k: 1, want: 'rest', snap: false, free: false, body: P.growBody(shape(from)) }); G.view.morph(G.body.now);
    D.$('grOld').hidden = true; D.$('growDlg').classList.remove('grew'); if (red()) { G.play = false; go(to); G.body = P.growBody(shape(to)); G.view.morph(G.body.now); G.a = G.b = G.want; G.yaw = home(); }
    say();
  }
  const home = () => (G.step ? G.step.yaw : 0.12), ga = w => w + ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '이' : '가');
  function aim(step, pose) { if (G.want !== pose) { G.free = false; D.$('grOld').hidden = true; } G.step = step; G.want = pose; } // 잡을 대회 포즈
  function go(lv) { // 레벨 숫자를 바꾼다. 몸이 커지는 레벨이 되는 순간 번쩍
    const was = G.lv, up = P.bodyStage(lv) - P.bodyStage(was); G.lv = lv; if (!G.play) { const s = P.growStep(lv); aim(s, s ? s.pose : 'frontDouble'); }
    G.snap = up > 0 || (up < 0 && !!P.growStep(lv)); if (!P.growStep(lv)) D.$('grOld').hidden = true; // '전' 모습 작은 창
    if (up <= 0 || red()) { if (up < 0) { G.hit = 99; D.$('growDlg').classList.remove('grew'); } return; }
    const s = P.growStep(lv), d = D.$('growDlg'); G.hit = 0; D.$('grUp').textContent = `${s.name} UP!`; d.classList.remove('grew'); d.offsetWidth; d.classList.add('grew');
    if (G.play) D.sound((P.nextBody(lv) || 99) > G.to ? 'level' : 'big');
  }
  function say() {
    const $ = D.$, { lv, me, play, step } = G, next = P.nextBody(me), key = [lv, play, G.live, step && step.lv, G.told].join(); if (G.said === key) return; G.said = key;
    $('grNum').textContent = lv; for (const b of $('grTabs').children) b.setAttribute('aria-pressed', P.bodyStage(+b.dataset.lv) === P.bodyStage(lv));
    $('grTitle').textContent = G.live ? '몸이 더 좋아졌어요!' : '내 몸의 변화'; $('grPose').textContent = step ? step.poseName : '';
    const d = P.bodyStage(lv) - P.bodyStage(me); // 같은 단계면 몸이 같다
    $('grTag').textContent = d ? '예전 내 몸' : '지금 내 몸'; $('grTag').className = d ? '' : 'me';
    $('grMsg').textContent = G.told ? G.told : play ? '\u00a0' : next ? `근력 레벨 ${next}에서 ${ga(P.growStep(next).name)} 확 커져요. (지금\u00a0레벨\u00a0${me})` : '마지막 몸까지 완성했어요!';
  }
  const PUMP = { arm: 0.3, chest: 0.24, back: 0.24, leg: 0.17 }, LOOK_AT = { arm: 1.95, chest: 1.75, back: 1.65, leg: 0.95, all: 1.5 }; // 커지는 순간 더 부푸는 만큼, 카메라가 다가가는 높이
  // 커지기 바로 전 레벨의 몸을 같은 포즈로 한 장 찍어 작은 창에 둔다 (전과 후를 나란히 보게)
  function before(pump) {
    const g = G, v = g.view, cv = g.cv, o = D.$('grOldCv'), was = shape(g.step.lv - 1), f = P.fitView(cv.clientHeight, 4, 4, -0.05, 2.62 * was.tall), H = cv.height, W = Math.min(cv.width, H * 0.92);
    v.morph(was, {}); Object.assign(v.orbit, { yaw: home(), pitch: 0.04, dist: f.dist * (g.step.part === 'all' ? 0.7 : 0.55) }); v.orbit.target.z = { arm: 1.85, chest: 1.75, back: 1.72, leg: 0.72, all: 1.65 }[g.step.part] * was.tall; v.stage(g.b, g.b, 1); v.render();
    o.width = 184; o.height = 200; o.getContext('2d').drawImage(cv, (cv.width - W) / 2, 0, W, H, 0, 0, 184, 200); D.$('grOldLv').textContent = `전 Lv.${g.step.lv - 1}`; D.$('grOld').hidden = false; v.morph(g.body.now, pump);
  }
  function loop(t) {
    if (!G) return; requestAnimationFrame(loop);
    const g = G, v = g.view, dt = Math.min(0.1, g.at ? (t - g.at) / 1000 : 0), cv = g.cv, w = cv.clientWidth, h = cv.clientHeight, calm = red(); g.at = t; if (!w || !h) return;
    if (g.wh !== w + 'x' + h) { g.wh = w + 'x' + h; v.size(w, h, Math.min(devicePixelRatio || 1, 2)); }
    g.hit += dt; g.charge = 0;
    if (g.play) { g.sec += dt; const a = P.growAt(g.from, g.to, g.sec); aim(a.step, a.pose); g.charge = a.charge; if (a.lv !== g.lv) go(a.lv); if (a.done) g.play = false; say(); }
    // 몸: 용수철처럼 새 몸으로 커지고, 커지는 부위는 잠깐 더 부푼다
    const to = shape(g.lv), was = g.body, puff = calm || !g.step ? 0 : Math.max(0.12 * g.charge, g.hit < 1.4 ? Math.exp(-g.hit * 3.6) : 0), pump = {};
    if (puff) for (const k in PUMP) if (g.step.part === k || g.step.part === 'all') pump[k] = PUMP[k] * puff * (g.step.part === 'all' ? 0.7 : 1);
    if (puff && (g.step.part === 'back' || g.step.part === 'all')) pump.open = g.charge > 0 ? -g.charge : -Math.exp(-g.hit * 6) * Math.cos(g.hit * 13); // 광배: 힘을 줄 때 모았다가 커지는 순간 용수철처럼 활짝 편다
    if (puff || g.puff || !was.done || Object.keys(to).some(k => to[k] !== was.now[k])) { g.body = P.growTo({ ...was, done: false }, to, dt); v.morph(g.body.now, pump); } g.puff = puff;
    if (g.snap && g.k >= 1 && g.b === g.want && g.step) { g.snap = false; before(pump); }
    // 포즈: 지금 포즈를 다 잡은 뒤 다음 포즈로
    if (g.k >= 1 && g.want !== g.b) { g.a = g.b; g.b = g.want; g.k = 0; } g.k = Math.min(1, g.k + (calm ? 1 : dt / 0.55));
    const k = g.k * g.k * (3 - 2 * g.k), live = calm || g.k < 1 ? 0 : 0.012 * (1 + Math.sin(t / 420)) + 0.012 * g.charge * (1 + Math.sin(t / 11));
    // 카메라: 포즈가 잘 보이는 쪽으로 돌고, 힘을 줄 때 그 부위로 다가갔다가 커지는 순간 확 물러나며 흔들린다
    if (!g.drag && !g.free && !calm) g.yaw += (home() + 0.1 * Math.sin(t / 1700) - g.yaw) * Math.min(1, dt * 5); else if (calm && !g.drag && !g.free) g.yaw = home();
    const near = g.charge > 0 || g.hit < 0.12 ? 1 : g.hit < 1.2 && g.step && g.step.part === 'back' ? 0.75 : 0; // 등은 펴지는 게 보이게 잠깐 머문다
    g.zoom += ((calm ? 0 : near) - g.zoom) * Math.min(1, dt * (g.charge > 0 ? 7 : 9));
    const tall = to.tall, f = P.fitView(h, 8, 14, -0.05, 2.62 * tall), wide = 2.05 * tall / (w / h) / 2 / Math.tan(15 * Math.PI / 180), z = 0.26 * g.zoom, shake = calm || g.hit > 0.45 ? 0 : 0.035 * (1 - g.hit / 0.45);
    Object.assign(v.orbit, { yaw: g.yaw + shake * Math.sin(t / 17), pitch: 0.04, dist: Math.max(f.dist, wide) * (1 - z) }); v.orbit.target.z = f.z + ((g.step ? LOOK_AT[g.step.part] : 1.5) * tall - f.z) * z * 2 + shake * Math.sin(t / 13);
    v.stage(g.a, g.b, k * (1 - live)); v.render();
  }
  function stop() { if (!G) return; const g = G; G = null; g.view.dispose(); g.cv.remove(); D.$('growDlg').classList.remove('grew'); }

  self.GrowUI = { mount, open };
})();
