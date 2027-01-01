// 짐랭크 나의 기록: 내 정보의 칸(#recCard)과 창(#recDlg). 몸 사진과 인바디를 날짜마다 적고, 두 날짜를 나란히 비교한다.
// 나만 본다. 사진은 창을 열 때만 서버에서 받고, 이 기기 저장소에는 따로 안 적는다. 규칙은 record-logic.js.
(function () {
  const R = self.RecordLogic, OK_KEY = 'gymrank-body-ok', INPUT = { w: 'myRcW', m: 'myRcM', f: 'myRcF', p: 'myRcP' };
  let D = null; // {$, ask, sound, today, me, body, prof, save(날짜, 기록|null, 사진|null|undefined), load(날짜), login}
  let when = '', a = null, b = null, k = 'w', at = null; // when: 적는 날짜, a·b: 비교하는 두 날짜, 그래프에 그릴 숫자, 고른 점의 날짜
  let slot = '', editing = null, pic, busy = false, turn = 0; // slot: 사진을 넣는 칸('a' 전, 'b' 후, '' 적는 화면), editing: 고치는 날짜('' = 새 기록), pic: undefined 그대로 / null 뺌 / 글자 새 사진
  let pics = new Map(), picsOf = null;                   // 받은 사진 (계정이 바뀌면 비운다)
  const day = d => { const [y, m, n] = d.split('-').map(Number); return y === +D.today().slice(0, 4) ? `${m}월 ${n}일` : `${y}.${m}.${n}`; };
  const BTN = ['myRcSave', 'myRcDel', 'myRcBack', 'myRcAdd', 'myRcAa', 'myRcAb'];
  const num = (v, unit) => (v === null || v === undefined ? '-' : v.toFixed(1) + unit);

  function getPic(d) {
    const uid = D.me()?.uid || null, stamp = D.body()[d]?.pic;
    if (picsOf !== uid) { pics.clear(); picsOf = uid; }
    if (!stamp || !uid) return Promise.resolve(null);
    const key = d + ':' + stamp;
    if (!pics.has(key)) pics.set(key, D.load(d).then(t => (R.picOk(t) ? t : null)).catch(() => { pics.delete(key); return undefined; })); // undefined = 못 받음(다음에 다시)
    return pics.get(key);
  }
  const say2 = s => (s === 'a' ? '전' : '후');
  async function putPic(s, d, mine) {
    const has = !!D.body()[d]?.pic, box = D.$(s === 'a' ? 'myRcPa' : 'myRcPb'), add = D.$(s === 'a' ? 'myRcAa' : 'myRcAb');
    box.replaceChildren(has ? '불러오는 중' : '＋ 사진 넣기'); box.classList.toggle('empty', !has); box.disabled = has || busy; add.hidden = !has; add.disabled = busy;
    box.setAttribute('aria-label', has ? `${say2(s)} 사진 크게 보기` : `${say2(s)} 칸에 사진 넣기`);
    if (!has) return;
    const t = await getPic(d);
    if (mine !== turn) return;
    if (!t) { box.replaceChildren(t === undefined ? '사진을 받지 못했어요' : '사진 없음'); return; }
    const i = new Image(); i.src = t; i.alt = day(d) + ' 몸 사진'; box.replaceChildren(i); box.disabled = false; // 누르면 크게
  }
  const rows = (x, y) => R.compare(D.body(), x, y).filter(r => r.a !== null || r.b !== null)
    .map(r => `<tr><th scope="row">${r.name}</th>${x === y ? '' : `<td>${num(r.a, r.unit)}</td>`}<td>${num(r.b, r.unit)}</td>${x === y ? '' : `<td><b>${r.d && r.d !== '그대로' ? r.d + r.unit : r.d}</b></td>`}</tr>`).join('');

  // 내 정보에 보이는 칸: 숫자만. 사진은 창 안에서만 보인다 (옆 사람이 볼 수 있으므로)
  function card() {
    const $ = D.$, [x, y] = R.ends(D.body()), t = x && x !== y ? rows(x, y) : '';
    $('recHint').textContent = !x ? '몸 사진과 인바디를 남기고, 얼마나 변했는지 비교해 보세요.' : x === y ? `${day(x)}에 첫 기록을 남겼어요. 다음 기록부터 변화를 비교할 수 있어요.` : `${day(x)}부터 ${day(y)}까지, 기록 ${R.dates(D.body()).length}개`;
    $('recSum').hidden = !t; $('recSum').innerHTML = t;
    $('recOpen').textContent = x ? '나의 기록 보기' : '첫 기록 남기기';
  }
  function graph() {
    const $ = D.$, W = 300, H = 90, f = R.FIELDS.find(x => x.k === k), pts = R.chart(D.body(), k, W, H), svg = $('myRcChart');
    for (const c of $('myRcKeys').children) c.setAttribute('aria-pressed', String(c.dataset.rk === k));
    svg.toggleAttribute('hidden', pts.length < 2); $('myRcEnds').hidden = pts.length < 2;
    if (pts.length < 2) { $('myRcRead').textContent = pts.length ? `${day(pts[0].d)}  ${num(pts[0].v, f.unit)} · 한 번 더 적으면 변화가 선으로 보여요` : `${f.name}을 적은 기록이 아직 없어요`; return; }
    const p = pts.find(q => q.d === at) || pts[pts.length - 1], v = pts.map(q => q.v), X = q => q.x + 10, Y = q => q.y + 12;
    $('myRcRead').textContent = `${day(p.d)}  ${num(p.v, f.unit)}`;
    svg.setAttribute('aria-label', `${f.name} 변화. ${pts.length}번 적음, 가장 낮을 때 ${num(Math.min(...v), f.unit)}, 가장 높을 때 ${num(Math.max(...v), f.unit)}`);
    svg.innerHTML = `<path class="g" d="M10 12H310M10 102H310"/><path class="v" d="M${X(p)} 6V108"/><polyline points="${pts.map(q => X(q) + ',' + Y(q)).join(' ')}"/>`
      + (pts.length <= 20 ? pts : [p]).map(q => `<circle class="${q === p ? 'on' : ''}" cx="${X(q)}" cy="${Y(q)}" r="${q === p ? 6 : 4}"/>`).join('');
    $('myRcEnds').innerHTML = `<span>${day(pts[0].d)}</span><span>${day(pts[pts.length - 1].d)}</span>`;
  }
  function main(msg, side) {
    const $ = D.$, B = D.body(), ds = R.dates(B), any = ds.length > 0, mine = ++turn;
    editing = null; pic = undefined; $('myRcMain').hidden = false; $('myRcEdit').hidden = true;
    $('myRcHas').hidden = !any; $('myRcMsg').textContent = msg || '';
    [a, b] = R.pair(B, a, b, D.today(), side);
    for (const [s, id, v] of [['a', 'myRcA', a], ['b', 'myRcB', b]]) {
      $(id).textContent = v ? day(v) : '날짜'; $(id).disabled = !v; $(id).setAttribute('aria-label', `${say2(s)} 날짜 ${v ? day(v) : '없음'}`);
      putPic(s, v, mine);
    }
    const t = any ? rows(a || b, b || a) : ''; $('myRcTab').hidden = !t; $('myRcTab').innerHTML = t;
    if (any) {
      graph();
      $('myRcList').innerHTML = ds.slice().reverse().map(d => `<li><button type="button" class="ghost" data-rday="${d}"><b>${day(d)}</b><span>${[B[d].pic ? '📷' : '', B[d].w ? num(B[d].w, 'kg') : '', B[d].p ? '체지방 ' + num(B[d].p, '%') : ''].filter(Boolean).join(' · ')}</span></button></li>`).join('');
    }
  }
  async function edit(d) {
    const $ = D.$, old = d ? D.body()[d] : null, mine = ++turn;
    editing = old ? d : ''; pic = undefined;
    $('myRcMain').hidden = true; $('myRcEdit').hidden = false; $('myRcET').textContent = old ? day(d) + ' 기록 고치기' : '기록하기';
    setWhen(old ? d : D.today()); $('myRcDate').disabled = !!old; $('myRcDel').hidden = !old;
    for (const f of R.FIELDS) $(INPUT[f.k]).value = old?.[f.k] ?? '';
    $('myRcEMsg').textContent = ''; $('recDlg').scrollTop = 0; face(null);
    if (old?.pic) { $('myRcPrev').textContent = '불러오는 중'; const t = await getPic(d); if (mine === turn && pic === undefined) { face(t || null); if (!t) $('myRcPrev').textContent = '사진을 받지 못했어요'; } }
  }
  function setWhen(d) { when = d; D.$('myRcDate').textContent = self.Picker.dateText(d, D.today()); }
  const hadPic = () => !!(editing && D.body()[editing]?.pic);
  function face(t) {
    const $ = D.$, on = !!t || (pic === undefined && hadPic());
    if (t) { const i = new Image(); i.src = t; i.alt = '고른 몸 사진'; $('myRcPrev').replaceChildren(i); } else $('myRcPrev').textContent = '사진 없음';
    $('myRcPick').textContent = on ? '다른 사진으로' : '📷 사진 넣기'; $('myRcOut').hidden = !on;
  }
  const say = t => { D.$(D.$('myRcEdit').hidden ? 'myRcMsg' : 'myRcEMsg').textContent = t; };
  // 사진은 허용한 뒤에만. 어디에 저장되고 누가 볼 수 있는지 그대로 알린다
  async function pick(s) {
    if (busy) return;
    slot = s;
    if (!D.me()) { if (await D.ask('몸 사진은 내 계정에 저장해요.\n계정을 만들거나 로그인하면 쓸 수 있어요.', '계정 만들기', '나중에')) { D.$('recDlg').close(); D.login(); } return; }
    if (!D.me().verified) { say('이메일 인증을 마치면 사진을 넣을 수 있어요. 커뮤니티에서 인증해 주세요.'); return; }
    let ok = false; try { ok = localStorage.getItem(OK_KEY) === '1'; } catch (e) { /* 아래에서 다시 묻는다 */ }
    if (!ok) {
      if (!await D.ask('몸 사진을 쓰도록 허용할까요?\n직접 고른 사진만 작게 줄여 내 계정에 저장해요. 친구와 다른 회원은 볼 수 없어요. 앱을 운영하는 사람은 서버에서 볼 수 있어요.', '허용', '허용 안 함')) { say('허용해야 사진을 넣을 수 있어요'); return; }
      try { localStorage.setItem(OK_KEY, '1'); } catch (e) { /* 다음에 다시 묻는다 */ }
    }
    D.$('myRcFile').click();
  }
  async function take(file) {
    if (!file) return;
    const url = URL.createObjectURL(file), i = new Image(), mine = turn, s = slot, gone = () => (s ? !D.$('recDlg').open || D.$('myRcMain').hidden : mine !== turn);
    try {
      i.src = url; await i.decode();
      const [w, h] = R.fit(i.naturalWidth, i.naturalHeight), c = document.createElement('canvas');
      c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#17171b'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h);
      const t = self.PhotoLogic.shrink(q => c.toDataURL('image/jpeg', q), R.PIC_MAX);
      if (gone()) return;
      if (!R.picOk(t)) throw 0;
      if (s) putSide(s, t, file.lastModified); else { pic = t; face(t); say(''); }
    } catch (e) { if (!gone()) say('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'); }
    URL.revokeObjectURL(url);
  }
  // 비교 칸에서 바로 넣기: 사진 → 언제 찍었는지 → 저장. 그날 적어 둔 숫자는 그대로 둔다
  async function putSide(s, img, shot) {
    const T = D.today(), now = s === 'a' ? a : b, B = D.body(), t = new Date(shot || NaN), took = isNaN(t) ? '' : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    say('');
    const d = await self.Picker.date('언제 찍은 사진인가요?', now && !B[now].pic ? now : R.dateOk(took, T) ? took : T, T, new Set(R.dates(B)));
    if (!d || busy || !D.$('recDlg').open || !D.me()) return;
    const old = D.body()[d];
    if (old?.pic && !await D.ask(`${day(d)}에 넣은 사진이 이미 있어요.\n새 사진으로 바꿀까요?`, '바꾸기', '취소')) return;
    const rec = { ...old, pic: Date.now() };
    pics.set(d + ':' + rec.pic, Promise.resolve(img)); picsOf = D.me().uid;
    if (s === 'a') a = d; else b = d;
    send(d, rec, img, '저장했어요', s);
  }
  // 저장·지우기: 인터넷이 느리면 8초만 기다리고, 나머지는 연결될 때 저절로 올라간다
  async function send(d, rec, img, done, side) {
    busy = true; for (const id of BTN) D.$(id).disabled = true; say('저장하는 중…');
    let msg = done, bad = false;
    try { if (await Promise.race([D.save(d, rec, img).then(() => 0), new Promise(r => setTimeout(r, 8000, 1))])) msg = '인터넷이 느려요. 연결되면 저절로 저장돼요.'; } catch (e) { bad = true; }
    busy = false; for (const id of BTN) D.$(id).disabled = false;
    if (bad) { if (side) main('', side); say('저장하지 못했어요. 잠시 후 다시 눌러 주세요.'); return; }
    D.sound(rec ? 'big' : 'tap'); main(msg, side); D.$('recDlg').scrollTop = 0;
  }
  async function save() {
    if (busy) return;
    const $ = D.$, d = editing || when, old = D.body()[d];
    if (!R.dateOk(d, D.today())) { say('날짜를 오늘이나 지난 날로 골라 주세요'); return; }
    if (!editing && old && !await D.ask(`${day(d)}에 적은 기록이 이미 있어요.\n새로 적은 것으로 바꿀까요?`, '바꾸기', '취소')) return;
    const keep = pic === undefined && !!old?.pic, has = keep || typeof pic === 'string';
    const { rec, error } = R.parse(Object.fromEntries(R.FIELDS.map(f => [f.k, $(INPUT[f.k]).value])), has);
    if (error) { say(error); return; }
    let img = pic;
    if (keep) rec.pic = old.pic; else if (has) { rec.pic = Date.now(); pics.set(d + ':' + rec.pic, Promise.resolve(pic)); picsOf = D.me().uid; }
    if (pic === null && !old?.pic) img = undefined;
    if (!editing) { const e = R.dates(D.body()).at(-1); if (!e || d >= e) b = d; }
    send(d, rec, img, '저장했어요');
  }
  async function del() {
    if (busy || !editing) return;
    const d = editing;
    if (await D.ask(`${day(d)} 기록을 지울까요?\n사진과 숫자가 모두 지워지고 되돌릴 수 없어요.`, '지우기', '취소')) send(d, null, D.body()[d]?.pic ? null : undefined, '지웠어요');
  }
  function open() { const $ = D.$; a = b = at = null; $('myRcPics').classList.remove('big'); main(); if (!$('recDlg').open) $('recDlg').showModal(); $('recDlg').scrollTop = 0; }
  // 기록이 바뀌었을 때(다른 기기에서 적은 것 포함). 적는 중인 창은 건드리지 않는다
  function draw() { if (!D) return; card(); if (D.$('recDlg').open && !D.$('myRcMain').hidden) main(D.$('myRcMsg').textContent); }
  function mount(deps) {
    D = deps; const $ = D.$;
    $('myRcKeys').innerHTML = R.FIELDS.map(f => `<button type="button" class="ghost" data-rk="${f.k}">${f.name}</button>`).join('');
    $('myRcKeys').addEventListener('click', e => { const t = e.target.closest('[data-rk]'); if (t) { k = t.dataset.rk; at = null; graph(); } });
    $('recOpen').addEventListener('click', open); $('myRcAdd').addEventListener('click', () => edit(''));
    $('myRcX').addEventListener('click', () => $('recDlg').close());
    $('myRcBack').addEventListener('click', () => main());
    $('recDlg').addEventListener('cancel', e => { if (e.target !== e.currentTarget) return; if (busy) e.preventDefault(); else if (!$('myRcEdit').hidden) { e.preventDefault(); main(); } });
    $('recDlg').addEventListener('close', () => { turn++; pic = undefined; editing = null; for (const id of ['myRcPa', 'myRcPb', 'myRcPrev']) $(id).replaceChildren(); });
    for (const [id, s, set] of [['myRcA', 'a', v => { a = v; }], ['myRcB', 'b', v => { b = v; }]]) $(id).addEventListener('click', async () => {
      const ds = R.dates(D.body()).reverse(), names = ds.map(d => self.Picker.dateText(d, D.today())), v = await self.Picker.list('어느 날과 비교할까요?', names, names[ds.indexOf(id === 'myRcA' ? a : b)]);
      if (v) { set(ds[names.indexOf(v)]); main('', s); }
    });
    $('myRcDate').addEventListener('click', async () => { const v = await self.Picker.date('언제 기록인가요?', when, D.today(), new Set(R.dates(D.body()))); if (v) setWhen(v); });
    for (const [id, add, s] of [['myRcPa', 'myRcAa', 'a'], ['myRcPb', 'myRcAb', 'b']]) {
      $(id).addEventListener('click', () => ($(id).classList.contains('empty') ? pick(s) : $('myRcPics').classList.toggle('big'))); // 빈 칸은 사진 넣기, 사진은 크게 / 나란히
      $(add).addEventListener('click', () => pick(s));
    }
    $('myRcList').addEventListener('click', e => { const t = e.target.closest('[data-rday]'); if (t) edit(t.dataset.rday); });
    const near = e => { const pts = R.chart(D.body(), k, 300, 90); if (!pts.length) return; const r = $('myRcChart').getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 320 - 10; const p = pts.reduce((m, q) => (Math.abs(q.x - x) < Math.abs(m.x - x) ? q : m)); if (p.d !== at) { at = p.d; graph(); } };
    $('myRcChart').addEventListener('pointerdown', near); $('myRcChart').addEventListener('pointermove', near);
    $('myRcPick').addEventListener('click', () => pick('')); $('myRcOut').addEventListener('click', () => { pic = null; face(null); });
    $('myRcFile').addEventListener('change', e => { take(e.target.files[0]); e.target.value = ''; });
    $('myRcSave').addEventListener('click', save); $('myRcDel').addEventListener('click', del);
    card();
  }
  self.RecordUI = { mount, open, draw };
})();
