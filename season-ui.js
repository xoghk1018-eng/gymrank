// 짐랭크 시즌 화면: 홈의 시즌 칸(#seaBtn)과 시즌 창(#seaDlg). 리그·점수·순위 규칙은 season-logic.js
(function () {
  const Z = self.SeasonLogic, WD = '월화수목금토일', S = Z.SEASON, FRESH = 60000;
  let D = null, pick = 0, tab = 0, change = false, asking = false; // D: {$, esc, sound, today, gym, save, dates, me, card, top, keep, face, who, login}
  const got = {}; // 쉬는 날 → {at, list(카드) | bad, wait}
  const md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`, lg = r => `${Z.div(r).lg}번 리그`;
  const cup = c => `<img class="sea-cup ${c}" src="img/trophy.webp" alt="${Z.CUPS[c]} 트로피">`;
  const canRank = () => { const m = D.me(); return !!(m && m.verified && !m.banned); };

  function mount(deps) {
    D = deps; const $ = D.$;
    $('seaBtn').addEventListener('click', open);
    $('seaX').addEventListener('click', () => $('seaDlg').close());
    $('rankBtn').addEventListener('click', () => { tab = 0; openRank(); });
    $('rankX').addEventListener('click', () => $('rankDlg').close());
    for (const k of ['seaDlg', 'rankDlg']) $(k).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.rest) { pick = +b.dataset.rest; draw(); }
      else if (b.dataset.tab) { tab = +b.dataset.tab; load(tab); drawRank(); }
      else if (b.dataset.uid) D.who(b.dataset.uid);
      else if (b.dataset.sea === 'change') { change = true; draw(); }
      else if (b.dataset.sea === 'again') { delete got[tab]; load(tab); drawRank(); }
      else if (b.dataset.sea === 'rank') openRank();
      else if (b.dataset.sea === 'join') { $('rankDlg').close(); if (!$('seaDlg').open) open(); }
      else if (b.dataset.sea === 'login') { $('rankDlg').close(); $('seaDlg').close(); D.login(); }
    });
    $('seaGo').addEventListener('click', go);
  }
  // 리그의 높은 점수 카드 받기 (1분 안에 다시 열면 그대로 쓴다: 무료 사용량)
  async function load(rest) {
    const o = got[rest];
    if (!canRank() || (o && (o.wait || Date.now() - o.at < FRESH))) return;
    const n = got[rest] = { at: Date.now(), list: o && o.list, wait: true };
    try { n.list = await D.top(Z.keys(rest), Z.RANK); n.bad = false; D.keep(n.list); } catch (e) { n.bad = true; n.at = 0; }
    n.wait = false;
    if (D.$('rankDlg').open) drawRank();
  }
  // 받은 카드에 지금 내 기록을 끼운다 (순위는 이걸로 다시 센다)
  function cards(rest) {
    const m = D.me(), list = ((got[rest] || {}).list || []).filter(c => c.uid !== m.uid && c.id);
    return [...list, { ...D.card(), uid: m.uid }];
  }
  // 시즌이 끝나면 내 등수를 한 번 정해서 저장한다
  async function settle() {
    const r = Z.restOf(D.gym());
    if (asking || !r || Z.phase(D.today()).on !== 'end' || Z.placeOf(D.gym()) !== undefined || !canRank()) return;
    asking = true; await load(r); asking = false;
    if (!got[r] || got[r].bad || !got[r].list) return;
    const mine = Z.top(Z.board(cards(r), r, D.today())).find(x => x.uid === D.me().uid), g = Z.award(D.gym(), mine ? mine.place : 0, D.today());
    if (g) D.save(g);
  }

  const week = w => `<ol class="sea-w">${w.days.map((x, i) => `<li class="${x.did ? 'did' : x.past ? 'rest' : x.today ? 'now' : ''}"><i aria-hidden="true">${x.did ? '✓' : x.past ? '쉼' : ''}</i>${WD[i]}<span class="vh">${x.did ? ' 운동' : x.past ? ' 쉼' : x.today ? ' 오늘' : ''}</span></li>`).join('')}</ol>`;
  const said = w => w.state === 'done' ? `이번 주 목표 완료! +${Z.BONUS}점을 받았어요` : w.state === 'miss' ? '이번 주 목표는 놓쳤지만, 운동한 날마다 10점씩 받아요' : w.restLeft ? `앞으로 ${w.restLeft}번 더 쉴 수 있어요` : '이제 남은 날은 모두 운동해야 해요';
  const ended = (t, pts) => t ? `${t}등! ${Z.CUPS[Z.cupOf(t)]} 트로피를 받았어요 (${pts}점)` : t === 0 ? `수고했어요! 시즌 점수 ${pts}점` : `시즌 점수 ${pts}점 · 눌러서 결과 보기`;

  // 홈의 시즌 칸
  function render() {
    if (!D) return;
    const t = D.today(), b = D.$('seaBtn'), p = Z.phase(t), r = Z.restOf(D.gym());
    settle(); D.$('rankBtn').hidden = !Z.shown(t);
    b.hidden = !Z.shown(t) || (p.on === 'end' && !r); if (b.hidden) return;
    const s = r && Z.score(D.dates(), r, t), when = p.on === 'soon' ? `${md(S.from)} 시작` : p.on === 'end' ? '끝났어요' : p.left === 1 ? '오늘 끝나요' : `${p.left}일 남음`;
    b.dataset.lg = r ? Z.div(r).lg : 1;
    b.innerHTML = `<span class="sea-h"><b>시즌 ${S.n}</b>${r ? `<span>${lg(r)}</span>` : ''}<i>${when}</i></span>` + (!r
      ? `<span class="sea-t">리그를 골라 참가하고 TOP 10 트로피에 도전하세요</span><span class="sea-cta">리그 고르기</span>`
      : p.on === 'soon' ? `<span class="sea-t">참가했어요. 매주 ${Z.div(r).goal}일 운동하고 ${r}번 쉬는 게 목표예요</span>`
      : p.on === 'end' ? `<span class="sea-t">${ended(Z.placeOf(D.gym()), s.pts)}</span>`
      : week(s.weeks[s.now]) + `<span class="sea-t">${said(s.weeks[s.now])}</span><span class="sea-s"><span>이번 주 <b>${s.weeks[s.now].n}/${s.weeks[s.now].goal}일</b></span><span>시즌 점수 <b>${s.pts}점</b></span></span>`);
    if (D.$('seaDlg').open) draw(); if (D.$('rankDlg').open) drawRank();
  }

  function open() {
    pick = Z.restOf(D.gym()); tab = pick || 3; change = false;
    draw(); D.$('seaDlg').showModal(); D.$('seaDlg').scrollTop = 0;
  }
  function draw() {
    const $ = D.$, t = D.today(), g = D.gym(), r = Z.restOf(g), p = Z.phase(t), can = Z.canPick(g, t), choose = can && (!r || change), place = Z.placeOf(g);
    $('seaLead').textContent = `${md(S.from)}부터 ${md(S.to)}까지 4주`;
    $('seaDlg').dataset.lg = Z.div((choose && pick) || r || 3).lg; // 창 위쪽 그림
    $('seaMe').hidden = !r;
    if (r) {
      const s = Z.score(D.dates(), r, t);
      $('seaMe').innerHTML = (place ? `<div class="sea-won">${cup(Z.cupOf(place))}<b>${lg(r)} ${place}등!</b></div>` : '')
        + `<h3>${lg(r)} · ${s.pts}점</h3><p class="hint">일주일에 ${Z.div(r).goal}일 운동하고 ${r}번 쉬어요</p><ol class="sea-4">${s.weeks.map((w, i) => `<li class="s-${w.state}"><b>${i + 1}주</b><span>${w.n}/${w.goal}일</span><em>${{ done: '완료', miss: '놓침', on: '하는 중', wait: '아직' }[w.state]}</em></li>`).join('')}</ol>`
        + (can && !change ? `<button class="ghost" type="button" data-sea="change" style="width:100%;margin-top:10px">리그 바꾸기 (${md(S.lock)}까지)</button>` : '');
    }
    $('seaPick').hidden = !choose;
    $('seaPick').innerHTML = `<h3>어느 리그로 참가할까요?</h3>` + Z.DIVS.map(v => `<button type="button" data-rest="${v.rest}" data-lg="${v.lg}" aria-pressed="${v.rest === pick}"><b>${v.lg}번 리그 · ${v.rest}번 쉬기</b><span>일주일에 ${v.goal}일 운동 · ${v.say}</span></button>`).join('');
    $('seaGo').hidden = !choose || (r && pick === r); $('seaGo').disabled = !pick;
    $('seaGo').textContent = !pick ? '리그를 골라 주세요' : r ? `${lg(pick)}로 바꾸기` : `${lg(pick)} 참가하기`;
    $('seaLock').hidden = !choose;
    $('seaLock').textContent = `${t > S.lock ? '지금 참가하면 리그를 바꿀 수 없어요.' : `${md(S.lock)}까지 바꿀 수 있어요.`} 참가하면 아이디와 점수가 모든 회원의 순위에 보여요.`;
    $('seaCups').innerHTML = `<h3>리그마다 TOP ${Z.TOP}이 받는 트로피</h3><div class="sea-cups">${[['gold', '1등'], ['silver', '2~3등'], ['bronze', '4~10등']].map(([c, n]) => `<div>${cup(c)}<b>${Z.CUPS[c]}</b><span>${n}</span></div>`).join('')}</div>`;
    $('seaHow').textContent = `운동한 날마다 ${Z.DAY}점, 그 주 목표를 채우면 ${Z.BONUS}점을 더 받아요. 목표보다 더 운동해도 점수는 그대로예요. 점수가 같으면 사진으로 인증한 날이 많은 사람이 앞서요. 지금 등급과 포인트는 바뀌지 않아요.`;
  }
  // 리그 랭킹 창(#rankDlg): 1~3등은 시상대, 4등부터 줄로
  function openRank() {
    tab = tab || Z.restOf(D.gym()) || 3; load(tab); drawRank();
    if (!D.$('rankDlg').open) { D.$('rankDlg').showModal(); D.$('rankDlg').scrollTop = 0; }
  }
  const shots = x => (x.shots ? `<span class="gp-shot" aria-label="사진 인증 ${x.shots}일">📸${x.shots}</span>` : '');
  const step = (x, i, my) => `<li class="rk-${i + 1}"><button type="button" class="${x.uid === my ? 'sea-my' : ''}" data-uid="${D.esc(x.uid)}">${D.face(x.uid)}<b>${D.esc(x.id)}</b><span>${x.pts}점</span>${shots(x)}<i>${cup(Z.cupOf(x.place))}${x.place}등</i></button></li>`;
  const line = (x, my) => `<li><button type="button" class="gp-row${x.uid === my ? ' sea-my' : ''}" data-uid="${D.esc(x.uid)}">${x.place ? `<span class="gp-n">${x.place}</span>` : ''}${Z.cupOf(x.place) ? `<span class="gp-md">${cup(Z.cupOf(x.place))}</span>` : ''}${D.face(x.uid)}<b>${D.esc(x.id)}</b>${shots(x)}<span class="gp-d">${x.place ? `${x.pts}점` : ''}</span></button></li>`;
  function mine(R) {
    const { me, up, list } = R, inside = list.includes(me);
    const go = Z.phase(D.today()).on === 'end' ? '시즌이 끝났어요. 수고했어요!' : !me.pts ? '운동을 기록하면 순위에 올라가요' : !up ? '지금 1등이에요! 자리를 지켜 보세요' : up.pts ? `${inside ? '바로 위 사람' : `${Z.RANK}등`}까지 ${up.pts}점 남았어요` : '바로 위 사람과 점수가 같아요. 사진으로 인증하면 앞설 수 있어요';
    return `<div class="rk-me"><b>${inside ? `내 순위 ${me.place}등` : me.pts ? `내 순위 ${Z.RANK}등 밖` : '아직 순위가 없어요'}</b><em>${me.pts}점</em><span>${go}</span></div>`;
  }
  function drawRank() {
    const $ = D.$, o = got[tab] || {}, m = D.me(), p = Z.phase(D.today()), v = Z.div(tab), r = Z.restOf(D.gym());
    $('rankDlg').dataset.lg = v.lg;
    $('rankLead').textContent = `${v.lg}번 리그 · ${tab}번 쉬기 · ${p.on === 'soon' ? `${md(S.from)} 시작` : p.on === 'end' ? '시즌이 끝났어요' : p.left === 1 ? '오늘 끝나요' : `${p.left}일 남음`}`;
    $('rkTabs').innerHTML = Z.DIVS.map(x => `<button type="button" data-tab="${x.rest}" data-lg="${x.lg}" aria-pressed="${x.rest === tab}">${x.lg}번 리그${x.rest === r ? '<small>내 리그</small>' : ''}</button>`).join('');
    let h;
    if (!m) h = `<p class="hint">로그인하면 순위를 볼 수 있어요.</p><button class="ghost" type="button" data-sea="login" style="width:100%">로그인하기</button>`;
    else if (!canRank()) h = `<p class="hint">${m.banned ? '지금은 순위를 볼 수 없어요.' : '이메일 인증을 하면 순위를 볼 수 있어요. 커뮤니티 탭에서 할 수 있어요.'}</p>`;
    else if (o.bad) h = `<p class="hint">순위를 못 불러왔어요. 인터넷을 확인해 주세요.</p><button class="ghost" type="button" data-sea="again" style="width:100%">다시 불러오기</button>`;
    else if (!o.list) h = `<p class="hint">순위를 불러오는 중…</p>`;
    else {
      const R = Z.ladder(cards(tab), tab, D.today(), m.uid);
      if (p.on === 'soon') h = R.all.length ? `<h3>참가한 사람</h3><ol class="gp-rank">${R.all.map(x => line({ ...x, place: 0, shots: 0 }, m.uid)).join('')}</ol><p class="hint">${md(S.from)}부터 점수를 세고 순위를 매겨요.</p>` : `<p class="hint">아직 참가한 사람이 없어요. 첫 번째로 참가해 보세요!</p>`;
      else h = (R.me ? mine(R) : '') + (R.list.length ? `<ol class="rk-pod">${R.list.slice(0, 3).map((x, i) => step(x, i, m.uid)).join('')}</ol><ol class="gp-rank">${R.list.slice(3).map(x => line(x, m.uid)).join('')}</ol>` : `<p class="hint">아직 점수를 받은 사람이 없어요. 첫 번째 주인공이 되어 보세요!</p>`);
      if (!r && Z.canPick(D.gym(), D.today())) h += `<button class="go" type="button" data-sea="join">리그 참가하기</button>`;
    }
    $('rankBody').innerHTML = h;
  }
  function go() {
    const first = !Z.restOf(D.gym()), g = Z.join(D.gym(), pick, D.today());
    if (!g) return;
    change = false; tab = pick; D.save(g); if (first) D.sound('level');
    delete got[tab]; draw(); D.$('seaDlg').scrollTop = 0;
  }
  self.SeasonUI = { mount, render, open };
})();
