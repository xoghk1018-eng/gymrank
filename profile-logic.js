// 짐랭크 이름·몸 정보 규칙. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 로그인 아이디는 이메일이고, 이름은 남에게 보이는 이름표다(겹쳐도 됨). 저장 칸은 예전부터 쓰던 prof.id 그대로다.
(function () {
  const RANGE = { h: [100, 250, '키는 100~250cm로 적어 주세요.'], bw: [20, 300, '체중은 20~300kg으로 적어 주세요.'], fat: [3, 60, '체지방은 3~60%로 적거나 모름을 눌러 주세요.'] };

  const normName = raw => String(raw ?? '').trim().replace(/\s+/g, ' ');
  function checkName(raw) {
    const name = normName(raw);
    if (!name) return '이름을 적어 주세요.';
    if (name.length < 2 || name.length > 12) return '이름은 2~12자로 적어 주세요.';
    if (!/^[가-힣A-Za-z0-9_ ]+$/.test(name)) return '이름은 한글·영문·숫자·밑줄(_)·띄어쓰기만 쓸 수 있어요.';
    return '';
  }

  // 입력값(글자)을 받아 숫자로 바꾸고 범위를 확인한다. fat은 'unknown'(모름)도 된다.
  function checkBody(input) {
    const value = {}, errors = {};
    for (const k of ['h', 'bw', 'fat']) {
      if (k === 'fat' && input.fat === 'unknown') { value.fat = 'unknown'; continue; }
      const v = parseFloat(input[k]);
      const [lo, hi, msg] = RANGE[k];
      if (!(v >= lo && v <= hi)) errors[k] = msg;
      else value[k] = v;
    }
    return { ok: !Object.keys(errors).length, value, errors };
  }

  const isSignedUp = p => !!(p && p.id && p.h && p.bw && p.fat !== undefined);

  // 예전 프로필에 새 값을 덮어쓴다. clear에 적은 칸은 먼저 지운다(빈칸으로 저장한 3대 값).
  function merge(prof, patch, clear = []) {
    const out = { ...(prof || {}) };
    for (const k of clear) delete out[k];
    return Object.assign(out, patch);
  }

  const fatText = f => (f === 'unknown' ? '모름' : f + '%');

  // ---------- 운동 루틴 ----------
  // prof.routine = 'none'(루틴 없음) 또는 1~7일차 글자 7개(['등,팔', '가슴', '쉬는날', ...], 안 적은 날은 ''). 배열 속 배열은 Firebase가 못 받아서 쉼표로 묶음
  const PARTS = ['가슴', '등', '하체', '어깨', '이두', '삼두', '팔', '유산소', '전신']; // 홈 '운동한 부위' (팔은 예전 기록 때문에 남김)
  const ROUTINE = ['등', '가슴', '어깨', '하체', '이두', '삼두', '팔', '복근', '쉬는날'], REST_DAY = '쉬는날';
  function normRoutine(raw) {
    if (raw === 'none') return 'none';
    if (!Array.isArray(raw)) return null;
    const days = Array.from({ length: 7 }, (_, i) => {
      const parts = [...new Set(String(raw[i] ?? '').split(','))].filter(p => ROUTINE.includes(p));
      return parts.includes(REST_DAY) ? REST_DAY : parts.join(',');
    });
    return days.some(Boolean) ? days : null;
  }
  const checkRoutine = raw => (normRoutine(raw) ? '' : "루틴을 하루라도 고르거나 '루틴 없음'을 눌러 주세요.");

  // ---------- 캐릭터 꾸미기 (2026-12-19) ----------
  // 색은 '#rrggbb'. 목록 밖 색도 직접 고르기로 쓸 수 있다.
  const opts = list => list.map(([id, name]) => ({ id, name }));
  const LOOK = {
    gender: opts([['male', '남자'], ['female', '여자']]),
    skin: ['#f3cdab', '#c98d5c', '#754327'], // 연한·중간·어두운 셋만 (2026-12-24 사용자)
    hair: opts([['layered', '레이어드 컷'], ['short', '짧은 머리'], ['twoblock', '투블럭'], ['dandy', '가르마'], ['slick', '포마드'], ['buzz', '반삭'], ['spiky', '삐죽 머리'], ['perm', '곱슬 파마'],
      ['bob', '단발'], ['long', '긴 생머리'], ['ponytail', '포니테일'], ['bun', '똥머리'], ['pigtails', '양갈래'], ['bald', '민머리']]),
    hairColor: ['#2a211c', '#0e0e10', '#6b4226', '#a8743f', '#e2c27a', '#b7472a', '#c9c9cf', '#4c6ef5'],
    body: opts([['thin', '마른 몸'], ['fat', '뚱뚱한 몸']]), // 처음 몸. 운동하면 bodyShape 가 좋아지게 한다
    upper: opts([['tee', '반팔'], ['hoodie', '후드티'], ['wind', '바람막이']]), // 윗옷·바지를 따로 (2026-12-24 사용자). 예전 한 벌(outfit)은 normLook 이 나눈다
    lower: opts([['shorts', '반바지'], ['pants', '긴바지']]),
    top: ['#b9b9c0', '#f8f9fa', '#212529', '#5b2333', '#3b5bdb', '#e03131', '#2f9e44', '#f08c00', '#ae3ec9', '#66d9e8'],
    bottom: ['#4a6d9c', '#3a4a63', '#24272d', '#495057', '#1c3a6e', '#f8f9fa', '#7a5a3a', '#2b8a3e', '#c2255c', '#adb5bd'],
    // 얼굴은 부위별로 고른다 (2026-12-19 사용자 "얼굴형도 여러 가지, 부위별로 + 랜덤 조합")
    faceShape: opts([['oval', '달걀형'], ['round', '동글'], ['vline', '갸름'], ['square', '각진 턱'], ['chubby', '통통 볼']]),
    eyes: opts([['round', '동그란 눈'], ['big', '왕눈'], ['almond', '또렷한 눈'], ['smile', '웃는 눈'], ['sleepy', '졸린 눈'], ['sharp', '고양이 눈'], ['droopy', '강아지 눈']]),
    brows: opts([['soft', '부드러운'], ['straight', '일자'], ['thick', '진한'], ['angry', '올라간'], ['worried', '처진'], ['none', '없음']]),
    nose: opts([['small', '작은 코'], ['round', '동그란 코'], ['high', '오똑한 코']]),
    mouth: opts([['smile', '미소'], ['grin', '활짝'], ['flat', '무표정'], ['o', '놀란 입'], ['smirk', '씩'], ['cat', '고양이 입'], ['none', '없음']]),
    glasses: opts([['none', '없음'], ['glasses', '뿔테 안경'], ['round', '동그란 안경'], ['sunglasses', '각진 선글라스']]),
    ear: opts([['none', '없음'], ['headset', '헤드셋'], ['buds', '무선 이어폰'], ['wired', '줄 이어폰']]),
    hat: opts([['none', '없음'], ['beanie', '비니'], ['cap', '야구모자']]), // 2026-12-28 사용자
  };
  LOOK.hatColor = LOOK.top;
  const CHOICE = ['gender', 'body', 'hair', 'upper', 'lower', 'faceShape', 'eyes', 'brows', 'nose', 'mouth', 'glasses', 'ear', 'hat'];
  const COLOR_NAME = { '#f3cdab': '연한 피부', '#c98d5c': '중간 피부', '#754327': '어두운 피부' };
  const DEFAULT_LOOK = {
    gender: 'male', skin: '#f3cdab', hair: 'short', hairColor: '#2a211c', upper: 'tee', lower: 'shorts', top: '#3b5bdb', bottom: '#24272d',
    faceShape: 'oval', eyes: 'round', brows: 'soft', nose: 'small', mouth: 'smile', glasses: 'none', ear: 'none', hat: 'none', hatColor: '#212529', body: 'thin',
  };
  // 예전 얼굴(face) 하나짜리 값 → 새 부위 (새 값이 없을 때만)
  const OLD_FACE = {
    none: { eyes: 'round', brows: 'none', mouth: 'none' },
    smile: { eyes: 'round', brows: 'soft', mouth: 'smile' },
    calm: { eyes: 'round', brows: 'straight', mouth: 'flat' },
    cool: { eyes: 'round', brows: 'straight', mouth: 'smile', glasses: 'sunglasses' },
  };
  const isColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

  // 예전 피부색 → 셋 중 가장 가까운 것
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const nearSkin = c => { const a = rgb(c), far = s => rgb(s).reduce((t, v, i) => t + (v - a[i]) ** 2, 0); return LOOK.skin.reduce((m, s) => (far(s) < far(m) ? s : m)); };
  // 예전 한 벌 이름('hoodie-jeans') → 윗옷·바지
  const oldWear = o => { const [u, l] = typeof o === 'string' && /^[a-z]+-[a-z]+$/.test(o) ? o.split('-') : []; return { upper: { hoodie: 'hoodie', varsity: 'wind' }[u] || 'tee', lower: l && l !== 'shorts' ? 'pants' : 'shorts' }; };

  function normLook(raw) {
    const r = raw && typeof raw === 'object' ? raw : {}, out = {};
    const base = { ...DEFAULT_LOOK, ...(OLD_FACE[r.face] || {}), ...oldWear(r.outfit) };
    for (const k of Object.keys(DEFAULT_LOOK)) {
      const v = r[k];
      if (CHOICE.includes(k)) out[k] = LOOK[k].some(o => o.id === v) ? v : base[k];
      else out[k] = isColor(v) ? v.toLowerCase() : base[k];
    }
    out.skin = nearSkin(isColor(raw && raw.skin) ? raw.skin : out.skin);
    return out;
  }

  // 랜덤 얼굴: 서로 어울리게 미리 맞춰 둔 조합 중 하나 (지금 얼굴은 빼고)
  const FACE_PRESETS = [
    ['oval', 'droopy', 'soft', 'small', 'smile', 'none'],      // 순둥
    ['round', 'round', 'soft', 'round', 'grin', 'none'],       // 해맑음
    ['vline', 'almond', 'straight', 'high', 'smirk', 'none'],  // 시크
    ['square', 'sharp', 'thick', 'high', 'flat', 'none'],      // 강인
    ['oval', 'smile', 'soft', 'small', 'grin', 'none'],        // 눈웃음
    ['chubby', 'big', 'soft', 'round', 'cat', 'none'],         // 귀요미
    ['oval', 'sleepy', 'worried', 'small', 'o', 'none'],       // 졸림
    ['vline', 'sharp', 'angry', 'high', 'smirk', 'sunglasses'], // 터프
    ['round', 'almond', 'soft', 'small', 'smile', 'round'],    // 범생
    ['square', 'round', 'straight', 'round', 'smile', 'glasses'], // 뿔테
    ['oval', 'almond', 'thick', 'high', 'smile', 'none'],      // 또렷
    ['chubby', 'smile', 'worried', 'round', 'grin', 'none'],   // 푸근
  ].map(([faceShape, eyes, brows, nose, mouth, glasses]) => ({ faceShape, eyes, brows, nose, mouth, glasses }));
  const FACE_KEYS = Object.keys(FACE_PRESETS[0]);
  function randomFace(rand = Math.random, current) {
    const same = f => current && FACE_KEYS.every(k => f[k] === current[k]);
    const list = FACE_PRESETS.filter(f => !same(f));
    return { ...list[Math.min(list.length - 1, Math.floor(rand() * list.length))] };
  }

  // ---------- 만들기 화면 (2026-12-22): 아래 탭 → 부위 → 동그란 그림 ----------
  const STUDIO = [['프리셋', ['preset']], ['얼굴', ['faceShape', 'eyes', 'brows', 'nose', 'mouth']], ['머리', ['hair', 'hairColor']], ['몸', ['body', 'skin']], ['옷', ['upper', 'top', 'lower', 'bottom']], ['소품', ['glasses', 'ear', 'hat', 'hatColor']]].map(([name, parts]) => ({ name, parts }));
  const PART_NAME = { preset: '프리셋', gender: '성별', faceShape: '얼굴형', eyes: '눈', brows: '눈썹', nose: '코', mouth: '입', hair: '머리 모양', hairColor: '머리색', skin: '피부색', body: '체형', upper: '윗옷', top: '윗옷 색', lower: '바지', bottom: '바지 색', glasses: '안경', ear: '이어폰', hat: '모자', hatColor: '모자 색' };
  const LOOK_PRESETS = { // 머리·머리색·윗옷·윗옷 색·바지·바지 색·얼굴형·눈·눈썹·코·입·안경·피부
    male: [
      ['gym', '헬스인', 'short', '#0e0e10', 'tee', '#212529', 'shorts', '#24272d', 'square', 'sharp', 'thick', 'high', 'flat', 'none', '#c98d5c'],
    ],
    female: [
      ['gym', '헬스인', 'ponytail', '#6b4226', 'tee', '#212529', 'shorts', '#24272d', 'oval', 'almond', 'soft', 'high', 'smile', 'none', '#c98d5c'],
    ],
  };
  for (const g of Object.keys(LOOK_PRESETS)) LOOK_PRESETS[g] = LOOK_PRESETS[g].map(([id, name, hair, hairColor, upper, top, lower, bottom, faceShape, eyes, brows, nose, mouth, glasses, skin]) =>
    ({ id, name, look: { gender: g, skin, hair, hairColor, upper, lower, top, bottom, faceShape, eyes, brows, nose, mouth, glasses, ear: 'none', hat: 'none', hatColor: '#212529', body: 'thin' } }));
  const presetOf = look => (LOOK_PRESETS[look.gender].find(p => Object.keys(p.look).every(k => k === 'body' || p.look[k] === look[k])) || {}).id || null;
  // 주사위(전체): 성별·피부·체형은 두고 머리·얼굴·옷·색을 새로
  function randomLook(rand = Math.random, cur = DEFAULT_LOOK) {
    const one = (list, not) => { const l = list.filter(x => x !== not); return l[Math.min(l.length - 1, Math.floor(rand() * l.length))]; }, ids = k => LOOK[k].map(o => o.id);
    return { ...cur, ...randomFace(rand, cur), hair: one(ids('hair').filter(h => h !== 'bald'), cur.hair), hairColor: one(LOOK.hairColor.slice(0, 5)), upper: one(ids('upper')), lower: one(ids('lower')), ear: rand() < 0.3 ? one(ids('ear')) : 'none', hat: rand() < 0.3 ? one(ids('hat')) : 'none', hatColor: one(LOOK.hatColor), top: one(LOOK.top), bottom: one(LOOK.bottom) };
  }
  // 동그란 그림표(human/thumbs-m.webp, thumbs-f.webp): 이 순서대로 왼쪽 위부터 채운다. blender/human/thumbs.html 로 찍는다
  const THUMB_COLS = 9;
  const thumbs = g => [...LOOK_PRESETS[g].map(p => ['preset', p.id]), ...['faceShape', 'eyes', 'brows', 'nose', 'mouth', 'glasses', 'ear', 'hat', 'hair', 'body', 'upper', 'lower'].flatMap(k => LOOK[k].map(o => [k, o.id]))];
  function thumbAt(g, key, id) {
    const list = thumbs(g), i = list.findIndex(([k, v]) => k === key && v === id);
    return i < 0 ? null : { col: i % THUMB_COLS, row: Math.floor(i / THUMB_COLS), cols: THUMB_COLS, rows: Math.ceil(list.length / THUMB_COLS) };
  }

  // 카메라(세로 화각 30도): 화면 높이 h 에서 위 top, 아래 bottom 픽셀을 비우고, 높이 lo~hi 가 그 사이에 꼭 맞는 거리와 가운데 높이
  // 만들기 화면: 고르는 부위마다 얼마나 다가가는지와, 그때 보이는 높이 [아래, 위] (키 175cm 기준)
  const LOOK_FACE = ['faceShape', 'eyes', 'brows', 'nose', 'glasses', 'ear', 'hat', 'hatColor', 'hair', 'hairColor', 'skin'], LOOK_FRAME = { full: [-0.05, 2.52], face: [1.84, 2.56], mouth: [2.0, 2.4] };
  const lookZoom = part => part === 'mouth' ? 'mouth' : LOOK_FACE.includes(part) ? 'face' : 'full', lookFrame = zoom => LOOK_FRAME[zoom] || LOOK_FRAME.full;
  function fitView(h, top, bottom, lo, hi) {
    const f = Math.max(0.2, (h - top - bottom) / h), seen = (hi - lo) / f; // seen = 화면 전체에 보이는 높이
    return { dist: seen / 2 / Math.tan(15 * Math.PI / 180), z: (lo + hi) / 2 + (top - bottom) / 2 / h * seen };
  }

  // 체형 (꾸미기에서는 못 바꾸고 내 정보를 따른다)
  // 몸 (2026-12-24 사용자): 마른 몸·뚱뚱한 몸으로 시작해서, 근력 레벨 10부터 마지막 50까지 5레벨마다 한 단계씩 좋아진다.
  // tall: 키 (175cm = 1), wide: 굵기, fat: 살(-0.6 마름 ~ 1 뚱뚱), muscle: 근육 0~1. [처음, 다 큰 몸]
  const BODY = { thin: [{ wide: 0.86, fat: -0.6, muscle: 0, cut: 1 }, { wide: 1.12, fat: -0.3, muscle: 1, cut: 1 }], fat: [{ wide: 1.32, fat: 1, muscle: 0.04, cut: 0 }, { wide: 1.2, fat: -0.15, muscle: 1, cut: 0 }] }; // cut = 마른 체형: 허리가 잘록하고 근육 선이 또렷하다 (2026-12-29 사용자)
  const TOP_STAGE = 9; // 50레벨 (마지막 레벨, gym-life.js MAX_LV)
  // 단계마다 커지는 부위와, 그 부위가 가장 잘 보이는 보디빌딩 대회 포즈 (human3d.js STAGE). yaw = 보는 방향(0 앞, 3.14 뒤, + = 캐릭터 왼쪽)
  const GROW = [
    { lv: 10, part: 'arm', name: '팔', pose: 'frontDouble', poseName: '프런트 더블 바이셉스', yaw: 0.12 },
    { lv: 15, part: 'chest', name: '가슴', pose: 'sideChest', poseName: '사이드 체스트', yaw: 0.95 },
    { lv: 20, part: 'back', name: '광배', pose: 'frontLat', poseName: '프런트 랫 스프레드', yaw: 0.1 },
    { lv: 25, part: 'leg', name: '다리', pose: 'absThigh', poseName: '앱도미널 앤 타이', yaw: 0.2 },
    { lv: 30, part: 'arm', name: '팔 뒤쪽', pose: 'sideTriceps', poseName: '사이드 트라이셉스', yaw: 1.15 },
    { lv: 35, part: 'back', name: '등', pose: 'backLat', poseName: '백 랫 스프레드', yaw: Math.PI - 0.1 },
    { lv: 40, part: 'chest', name: '가슴과 어깨', tab: '어깨', pose: 'mostMuscular', poseName: '모스트 머스큘러', yaw: 0.2 },
    { lv: 45, part: 'leg', name: '다리', pose: 'absThigh', poseName: '앱도미널 앤 타이', yaw: 0.35 },
    { lv: 50, part: 'all', name: '온몸', pose: 'backDouble', poseName: '백 더블 바이셉스', yaw: Math.PI + 0.15 },
  ];
  const growStep = lv => GROW[bodyStage(lv) - 1] || null;
  const PART_UP = 0.42, PARTS4 = ['arm', 'chest', 'back', 'leg']; // 부위마다 자기 차례가 두 번: 42% + 42%, 나머지 16%는 마지막 레벨에
  const bodyStage = lv => (lv >= 10 ? Math.min(TOP_STAGE, Math.floor((lv - 5) / 5)) : 0);
  // 고른 체형. 아직 안 골랐으면 체지방(없으면 BMI)으로
  function bodyType(prof) {
    const b = prof && prof.look && prof.look.body; if (LOOK.body.some(o => o.id === b)) return b;
    const h = prof && +prof.h, bw = prof && +prof.bw, f = prof && +prof.fat;
    return (f > 0 ? f >= 25 : h > 0 && bw > 0 && bw / (h / 100) ** 2 >= 25) ? 'fat' : 'thin';
  }
  const lookOf = prof => ({ ...normLook(prof && prof.look), body: bodyType(prof) });
  function bodyShape(prof, lv = 1) {
    const h = prof && +prof.h, [a, b] = BODY[bodyType(prof)], s = bodyStage(lv), t = s ? (s + 1) / (TOP_STAGE + 1) : 0, r3 = v => Math.round(v * 1000) / 1000, mix = (k, u) => r3(a[k] + (b[k] - a[k]) * u); // 레벨 10에서 20%, 그 뒤 단계마다 10%씩
    const part = p => GROW.slice(0, s).reduce((n, g) => n + (g.part === p ? PART_UP : g.part === 'all' ? 1 - 2 * PART_UP : 0), 0); // 부위별 근육은 자기 차례에만 확 붙는다
    return { tall: h > 0 ? Math.min(1.15, Math.max(0.85, h / 175)) : 1, wide: mix('wide', t), fat: mix('fat', t), muscle: mix('muscle', t), cut: mix('cut', t), ...Object.fromEntries(PARTS4.map(p => [p, mix('muscle', part(p))])) };
  }

  // 몸 미리보기 버튼: 처음 몸 + 몸이 커지는 레벨. mine = 지금 내 몸, lock = 근력 레벨이 아직 모자라 잠긴 몸
  const bodyTabs = me => [{ lv: 1, name: '처음' }, ...GROW.map(g => ({ lv: g.lv, name: g.tab || g.name }))].map(b => ({ ...b, mine: bodyStage(b.lv) === bodyStage(me), lock: b.lv > me }));

  // 몸 변화 애니메이션 (grow-ui.js) 시간표. 단계마다: 예전 몸으로 포즈 잡기 → 힘 주기(charge 0~1) → 레벨이 오르며 확 커짐 → 보여 주기
  function growAt(from, to, sec) {
    const list = GROW.filter(g => g.lv > from && g.lv <= to), slow = list.length < 3 ? 1.45 : 1, IN = 0.75 * slow, HOLD = 0.4 * slow, SHOW = 0.95 * slow, ONE = IN + HOLD + SHOW, LEAD = 0.5;
    const rest = growStep(from), t = sec - LEAD, count = (a, b, k) => a + Math.floor((b - a) * Math.min(1, Math.max(0, k)) + 1e-6);
    if (!list.length) return { lv: count(from, to, t / 0.6), booms: 0, pose: rest ? rest.pose : 'frontDouble', step: rest, charge: 0, since: 99, done: t >= 0.8 };
    if (t < 0) return { lv: from, booms: 0, pose: 'rest', step: null, charge: 0, since: 99, done: false };
    const n = Math.min(list.length - 1, Math.floor(t / ONE)), u = t - n * ONE, g = list[n], was = n ? list[n - 1].lv : from, hit = IN + HOLD;
    if (u < hit) return { lv: count(was, g.lv - 1, u / IN), booms: n, pose: g.pose, step: g, charge: Math.max(0, (u - IN) / HOLD), since: 99, done: false };
    const end = n === list.length - 1 ? count(g.lv, to, (u - hit - 0.5) / 0.5) : g.lv;
    return { lv: end, booms: n + 1, pose: g.pose, step: g, charge: 0, since: u - hit, done: n === list.length - 1 && u >= ONE + 0.2 };
  }
  const nextBody = lv => { for (let n = lv + 1; n <= 50; n++) if (bodyStage(n) > bodyStage(lv)) return n; return null; };
  // 몸이 목표를 용수철처럼 따라간다: 살짝 부풀었다가 멈춘다. dt = 지난 시간(초)
  const growBody = shape => ({ now: { ...shape }, v: {}, done: true });
  function growTo(s, to, dt) {
    const now = { ...s.now }, v = { ...s.v }; let done = true;
    for (let left = Math.min(0.1, dt); left > 1e-6; left -= 1 / 120) { const h = Math.min(1 / 120, left); for (const k in to) { v[k] = (v[k] || 0) + ((to[k] - now[k]) * 81 - (v[k] || 0) * 10) * h; now[k] += v[k] * h; } }
    for (const k in to) if (Math.abs(to[k] - now[k]) > 1e-3 || Math.abs(v[k] || 0) > 1e-2) done = false;
    return done ? { now: { ...to }, v: {}, done } : { now, v, done };
  }

  const ProfileLogic = { GROW, growStep, growAt, bodyTabs, nextBody, growBody, growTo, checkName, normName, checkBody, isSignedUp, merge, fatText, PARTS, ROUTINE, REST_DAY, normRoutine, checkRoutine, LOOK, COLOR_NAME, DEFAULT_LOOK, normLook, FACE_PRESETS, randomFace, randomLook, bodyShape, bodyStage, bodyType, lookOf, STUDIO, PART_NAME, LOOK_PRESETS, presetOf, thumbs, thumbAt, fitView, lookZoom, lookFrame };
  if (typeof module !== 'undefined' && module.exports) module.exports = ProfileLogic;
  else self.ProfileLogic = ProfileLogic;
})();
