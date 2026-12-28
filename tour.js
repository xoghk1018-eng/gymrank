// 짐랭크 앱 사용 방법: 처음 들어오면 고른 트레이너가 탭을 넘기며 버튼을 하나씩 비춰 알려 준다. 설정에서 다시 들을 수 있다.
// 순서와 대사는 gym-coach.js 의 TOUR, 누구에게 띄울지는 firstOpen, 목소리는 index.html 의 coVoice
(function () {
  const C = self.GymCoach, T = C.TOUR;
  let D = null; // mount 때 받은 것: {$, say, stop, flip, coach(고른 트레이너), show(탭), tab(지금 탭), done}
  let i = -1, back = 'home', raf = 0, was = '';

  function mount(deps) {
    D = deps; const $ = D.$;
    $('tuNext').addEventListener('click', () => (i < T.length - 1 ? go(i + 1) : end('gym')));
    $('tuPrev').addEventListener('click', () => (i < T.length - 1 ? go(i - 1) : end('home')));
    $('tuSkip').addEventListener('click', () => end(back));
    $('tuSnd').addEventListener('click', () => D.flip());
    $('tourDlg').addEventListener('cancel', e => { e.preventDefault(); end(back); });
  }
  function open() { if (i >= 0) return; back = D.tab(); D.$('tourDlg').showModal(); go(0); loop(); }
  function go(n) {
    const $ = D.$, s = T[i = n], last = n === T.length - 1, w = C.trainer(D.coach());
    if (D.tab() !== s.tab) D.show(s.tab);
    $('tuPic').src = `img/${C.picOf(w.id, s.pic)}.webp`; $('tuName').textContent = w.name; $('tuN').textContent = `${n + 1}/${T.length}`; $('tuTxt').textContent = s.text;
    $('tuPrev').hidden = !n; $('tuPrev').textContent = last ? '홈에 있기' : '이전'; $('tuNext').textContent = last ? '체육관 가기' : n ? '다음' : '좋아요!'; $('tuSkip').hidden = last;
    D.say(s.text, T[n + 1] && T[n + 1].text);
    was = ''; $('tourDlg').classList.remove('up'); place(true); $('tuNext').focus({ preventScroll: true });
  }
  // 비출 곳: 적어 둔 것 중 화면에 보이는 첫 번째
  const target = () => { const s = T[i]; return s.at ? [...document.querySelectorAll(s.at)].find(e => e.getClientRects().length) : null; };
  function place(scroll) {
    const el = target(), ring = D.$('tuRing'), dlg = D.$('tourDlg'), H = innerHeight, box = D.$('tuBox').offsetHeight + 24;
    if (!el) { if (was !== 'none') { was = 'none'; ring.style.cssText = 'left:50%;top:-60px;width:0;height:0;border-color:transparent'; } return; }
    let r = el.getBoundingClientRect();
    if (scroll) { scrollBy({ top: r.top - Math.max(16, (H - box - r.height) / 2), behavior: 'instant' }); r = el.getBoundingClientRect(); dlg.classList.toggle('up', r.top + Math.min(r.height, 80) > H - box); }
    const up = dlg.classList.contains('up'), x = Math.max(6, r.left - 6), y = Math.max(6, r.top - 6), b = Math.min(up ? H - 6 : H - box, r.bottom + 6);
    const css = `left:${x}px;top:${y}px;width:${Math.min(innerWidth - 6, r.right + 6) - x}px;height:${Math.max(0, b - y)}px`;
    if (css !== was) ring.style.cssText = was = css;
  }
  function loop() { if (i < 0) return; place(false); raf = requestAnimationFrame(loop); } // 화면이 밀려 들어오거나 늦게 그려져도 따라간다
  function end(tab) { if (i < 0) return; i = -1; cancelAnimationFrame(raf); D.stop(); D.$('tourDlg').close(); D.done(); if (D.tab() !== tab) D.show(tab); else scrollTo(0, 0); }

  self.Tour = { mount, open, line: () => (i < 0 ? '' : T[i].text) };
})();
