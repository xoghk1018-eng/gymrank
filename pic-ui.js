// 짐랭크 프로필 사진 창(#picDlg): 사진을 고르고 → 동그라미에 맞추고 → 작은 JPEG 글자로 줄여 저장한다.
// 원래 사진은 이 기기 밖으로 안 나가고, 줄인 그림(160x160)만 저장된다 (찍은 곳 같은 정보는 그림을 새로 그리면서 빠짐).
(function () {
  const L = self.PhotoLogic, OUT = 160, VIEW = 320, BIG = 1200;
  let D = null, src = null, zoom = 1, cx = 0.5, cy = 0.5, drag = null; // D: {$, sound, now(지금 얼굴 그림), has(내 사진을 쓰는 중?), save(글자 | ''), ask}
  const box = () => L.cropBox(src.width, src.height, zoom, cx, cy);
  function paint(cv) { const b = box(), g = cv.getContext('2d'); g.fillStyle = '#17171b'; g.fillRect(0, 0, cv.width, cv.height); g.imageSmoothingQuality = 'high'; g.drawImage(src, b.x, b.y, b.s, b.s, 0, 0, cv.width, cv.height); }
  function view(msg) {
    const $ = D.$, on = !!src;
    $('pcNow').hidden = on; $('pcCv').hidden = $('pcZoomL').hidden = !on; $('pcPick').hidden = $('pcX').hidden = on; $('pcOk').hidden = $('pcNo').hidden = !on;
    $('pcBack').hidden = on || !D.has();
    if (on) paint($('pcCv')); else $('pcNow').src = D.now();
    $('pcMsg').textContent = msg || (on ? '사진을 밀어서 위치를 맞춰 주세요' : '친구와 다른 회원에게도 이 사진이 보여요');
  }
  function small(img) { // 큰 사진도 부드럽게 밀리도록 먼저 줄인다
    const w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, BIG / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c;
  }
  async function take(file) {
    if (!file) return;
    const url = URL.createObjectURL(file), img = new Image();
    try { img.src = url; await img.decode(); src = small(img); zoom = 1; cx = cy = 0.5; D.$('pcZoom').value = 1; view(); }
    catch (e) { src = null; view('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'); }
    URL.revokeObjectURL(url);
  }
  function ok() {
    const c = document.createElement('canvas'); c.width = c.height = OUT; paint(c);
    const t = L.shrink(q => c.toDataURL('image/jpeg', q), self.CommunityLogic.PIC_MAX);
    if (!self.CommunityLogic.picOk(t)) { view('사진을 저장하지 못했어요. 다른 사진으로 해 주세요.'); return; }
    src = null; D.save(t); D.sound('big'); view('프로필 사진을 바꿨어요');
  }
  // 사진첩은 허용한 뒤에만 연다. 허용은 이 기기에 기억하고, 거절하면 다음에 누를 때 다시 묻는다
  const OK_KEY = 'gymrank-pic-ok';
  const allowed = () => { try { return localStorage.getItem(OK_KEY) === '1'; } catch (e) { return false; } };
  async function pick() {
    if (!allowed()) {
      if (!await D.ask('짐랭크에서 내 사진을 쓰도록 허용할까요?\n직접 고른 사진 한 장만 써요. 작게 줄여서 저장하고, 친구와 다른 회원에게 보여요.', '허용', '허용 안 함')) { view('허용해야 사진을 고를 수 있어요'); return; }
      try { localStorage.setItem(OK_KEY, '1'); } catch (e) { /* 기억을 못 하면 다음에 다시 묻는다 */ }
    }
    D.$('pcFile').click();
  }
  function mount(deps) {
    D = deps; const $ = D.$, cv = $('pcCv');
    $('pcPick').addEventListener('click', pick);
    $('pcFile').addEventListener('change', e => { take(e.target.files[0]); e.target.value = ''; });
    $('pcZoom').addEventListener('input', e => { zoom = +e.target.value; if (src) paint(cv); });
    $('pcOk').addEventListener('click', ok);
    $('pcNo').addEventListener('click', () => { src = null; view(); });
    $('pcBack').addEventListener('click', () => { D.save(''); view('캐릭터 그림으로 바꿨어요'); });
    $('pcX').addEventListener('click', () => $('picDlg').close());
    $('picDlg').addEventListener('close', () => { src = drag = null; });
    cv.addEventListener('pointerdown', e => { const b = box(); cx = (b.x + b.s / 2) / src.width; cy = (b.y + b.s / 2) / src.height; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, cx, cy }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (!src || !drag || drag.id !== e.pointerId) return;
      const k = box().s / cv.getBoundingClientRect().width; cx = drag.cx - (e.clientX - drag.x) * k / src.width; cy = drag.cy - (e.clientY - drag.y) * k / src.height; paint(cv);
    });
    for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { drag = null; });
  }
  function open() { src = null; view(); if (!D.$('picDlg').open) D.$('picDlg').showModal(); }
  self.PicUI = { mount, open };
})();
