// 짐랭크 몸 변화 애니메이션: 레벨이 올라 몸이 좋아질 때 예전 몸에서 새 몸으로 커지는 장면. 내 정보에서 다시 볼 수도 있다.
// 숫자 계산은 profile-logic.js (growLevel, growTo), 몸 그리기는 char3d.js (morph, 동작 'flex')
(function () {
  const P = self.ProfileLogic, MAX = 50;
  let D = null; // mount 때 받은 것: {$, sound, prof, look, rank, lv}
  let G = null; // 지금 보는 중: {view, from, to, me, sec, at, lv, body, up, yaw, play, drag}
  const red = () => matchMedia('(prefers-reduced-motion: reduce)').matches, shape = lv => P.bodyShape(D.prof(), lv);

  function mount(deps) {
    D = deps; const $ = D.$, r = $('grLv');
    $('growBtn').addEventListener('click', () => open());
    $('grClose').addEventListener('click', () => $('growDlg').close());
    $('grAgain').addEventListener('click', () => { if (G) start(1, G.me >= 10 ? G.me : MAX); });
    $('growDlg').addEventListener('close', stop);
    r.addEventListener('input', () => { if (!G) return; G.play = false; go(+r.value); say(); });
    const s = $('grStage'); let px = 0; // 끌어서 돌려 보기
    s.addEventListener('pointerdown', e => { if (!G) return; G.drag = true; px = e.clientX; s.setPointerCapture(e.pointerId); });
    s.addEventListener('pointermove', e => { if (!G || !G.drag) return; G.yaw -= (e.clientX - px) * 0.012; px = e.clientX; });
    for (const k of ['pointerup', 'pointercancel']) s.addEventListener(k, () => { if (G) G.drag = false; });
  }
  // was 를 주면 방금 오른 만큼만, 없으면 레벨 1부터 지금까지 (아직 몸이 안 바뀐 사람은 50까지 미리 보기)
  async function open(was) {
    if (!self.Char3D || G || D.$('growDlg').open) return false;
    const me = D.lv(), look = D.look(); await Char3D.prepare(look); if (G || D.$('growDlg').open || (was && document.querySelector('dialog[open]'))) return false;
    try { // 3D 화면은 닫을 때 버리고 열 때 새로 만든다
      const cv = document.createElement('canvas'), view = Char3D.createView(cv, 'orbit'); cv.setAttribute('aria-hidden', 'true');
      D.$('grStage').querySelector('canvas')?.remove(); D.$('grStage').append(cv);
      G = { view, cv, me, yaw: 0.25, live: !!was }; view.set({ look, rank: D.rank(), shape: shape(was || 1) });
    } catch (e) { G = null; return false; }
    D.$('growDlg').showModal(); D.$('growDlg').scrollTop = 0; start(was || 1, was || me >= 10 ? me : MAX); requestAnimationFrame(loop); return true;
  }
  function start(from, to) {
    Object.assign(G, { from, to, sec: 0, at: 0, up: 0, play: true, lv: from, body: P.growBody(shape(from)) }); G.view.morph(G.body.now);
    D.$('growDlg').classList.remove('grew'); if (red()) { G.play = false; go(to); G.body = P.growBody(shape(to)); G.up = 1; G.view.morph(G.body.now); }
    say();
  }
  function go(lv) { // 레벨 숫자를 바꾼다. 몸이 바뀌는 레벨을 지나면 번쩍
    const was = G.lv; G.lv = lv; if (P.bodyStage(lv) === P.bodyStage(was)) return;
    if (lv < was || red()) return;
    const d = D.$('growDlg'); d.classList.remove('grew'); d.offsetWidth; d.classList.add('grew'); if (G.play) D.sound((P.nextBody(lv) || 99) > G.to ? 'level' : 'big');
  }
  function say() {
    const $ = D.$, { lv, me, play, to } = G, next = P.nextBody(me), key = [lv, play, G.live].join(); if (G.said === key) return; G.said = key;
    $('grNum').textContent = lv; $('grLv').value = lv; $('grLv').style.setProperty('--v', (lv - 1) / (MAX - 1)); $('grLv').setAttribute('aria-valuetext', `레벨 ${lv}`);
    $('grTitle').textContent = G.live ? '몸이 더 좋아졌어요!' : '내 몸의 변화';
    $('grTag').textContent = lv === me ? '지금 내 몸' : lv > me ? '앞으로 될 몸' : '예전 내 몸'; $('grTag').className = lv > me ? 'next' : lv === me ? 'me' : '';
    $('grMsg').textContent = play ? '\u00a0' : next ? `레벨 ${next}에서 몸이 또 좋아져요. 막대를 밀어 미리 보세요.` : '마지막 몸까지 완성했어요!';
  }
  function loop(t) {
    if (!G) return; requestAnimationFrame(loop);
    const g = G, v = g.view, dt = Math.min(0.1, g.at ? (t - g.at) / 1000 : 0), cv = g.cv, w = cv.clientWidth, h = cv.clientHeight; g.at = t; if (!w || !h) return;
    if (g.wh !== w + 'x' + h) { g.wh = w + 'x' + h; v.size(w, h, Math.min(devicePixelRatio || 1, 2)); }
    if (g.play) { g.sec += dt; const lv = P.growLevel(g.from, g.to, g.sec); if (lv !== g.lv) go(lv); if (lv === g.to && g.body.done && g.sec > 2.2) g.play = false; say(); }
    const aim = shape(g.lv), was = g.body; if (!was.done || Object.keys(aim).some(k => aim[k] !== was.now[k])) { g.body = P.growTo({ ...was, done: false }, aim, dt); v.morph(g.body.now); }
    const flex = !g.play || P.bodyStage(g.lv) > P.bodyStage(g.from) || g.sec > 1; g.up += ((flex ? 1 : 0) - g.up) * (1 - Math.exp(-dt * 5));
    const calm = red(), e = g.up * (1 - (calm ? 0 : 0.03 * (1 + Math.sin(t / 420)))); if (!g.drag && !calm) g.yaw += (0.32 * Math.sin(t / 1700) - g.yaw) * Math.min(1, dt * 1.6);
    const tall = aim.tall, f = P.fitView(h, 8, 14, -0.05, 2.62 * tall), wide = 2.15 * tall / (w / h) / 2 / Math.tan(15 * Math.PI / 180);
    Object.assign(v.orbit, { yaw: g.yaw, pitch: 0.04, dist: Math.max(f.dist, wide) }); v.orbit.target.z = f.z; v.pose('flex', e); v.render();
  }
  function stop() { if (!G) return; const g = G; G = null; g.view.dispose(); g.cv.remove(); D.$('growDlg').classList.remove('grew'); }

  self.GrowUI = { mount, open };
})();
