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
    skin: ['#f8dcc4', '#f0c39c', '#d9a066', '#b9784a', '#8d5532', '#5a3620'],
    hair: opts([['layered', '레이어드 컷'], ['short', '짧은 머리'], ['twoblock', '투블럭'], ['dandy', '가르마'], ['slick', '포마드'], ['buzz', '반삭'], ['spiky', '삐죽 머리'], ['perm', '곱슬 파마'],
      ['bob', '단발'], ['long', '긴 생머리'], ['ponytail', '포니테일'], ['bun', '똥머리'], ['pigtails', '양갈래'], ['bald', '민머리']]),
    hairColor: ['#2a211c', '#0e0e10', '#6b4226', '#a8743f', '#e2c27a', '#b7472a', '#c9c9cf', '#4c6ef5'],
    outfit: opts([['varsity-jeans', '야구점퍼 + 청바지'], ['tee-jeans', '반팔 + 청바지'], ['hoodie-jeans', '후드티 + 청바지'], ['tee-shorts', '반팔 + 반바지'], ['tank-shorts', '민소매 + 반바지'], ['tee-pants', '반팔 + 긴 바지'], ['hoodie-joggers', '후드티 + 조거']]),
    top: ['#b9b9c0', '#f8f9fa', '#212529', '#5b2333', '#3b5bdb', '#e03131', '#2f9e44', '#f08c00', '#ae3ec9', '#66d9e8'],
    bottom: ['#4a6d9c', '#3a4a63', '#24272d', '#495057', '#1c3a6e', '#f8f9fa', '#7a5a3a', '#2b8a3e', '#c2255c', '#adb5bd'],
    // 얼굴은 부위별로 고른다 (2026-12-19 사용자 "얼굴형도 여러 가지, 부위별로 + 랜덤 조합")
    faceShape: opts([['oval', '달걀형'], ['round', '동글'], ['vline', '갸름'], ['square', '각진 턱'], ['chubby', '통통 볼']]),
    eyes: opts([['round', '동그란 눈'], ['almond', '또렷한 눈'], ['smile', '웃는 눈'], ['sleepy', '졸린 눈'], ['sharp', '날카로운 눈'], ['dot', '점 눈'], ['none', '없음']]),
    brows: opts([['soft', '부드러운'], ['straight', '일자'], ['thick', '진한'], ['angry', '올라간'], ['worried', '처진'], ['none', '없음']]),
    nose: opts([['small', '작은 코'], ['round', '동그란 코'], ['high', '오똑한 코']]),
    mouth: opts([['smile', '미소'], ['grin', '활짝'], ['flat', '무표정'], ['o', '놀란 입'], ['smirk', '씩'], ['cat', '고양이 입'], ['none', '없음']]),
    glasses: opts([['none', '없음'], ['glasses', '뿔테 안경'], ['round', '동그란 안경'], ['sunglasses', '선글라스']]),
  };
  const CHOICE = ['gender', 'hair', 'outfit', 'faceShape', 'eyes', 'brows', 'nose', 'mouth', 'glasses'];
  const DEFAULT_LOOK = {
    gender: 'male', skin: '#f0c39c', hair: 'short', hairColor: '#2a211c', outfit: 'tee-shorts', top: '#3b5bdb', bottom: '#24272d',
    faceShape: 'oval', eyes: 'round', brows: 'soft', nose: 'small', mouth: 'smile', glasses: 'none',
  };
  // 예전 얼굴(face) 하나짜리 값 → 새 부위 (새 값이 없을 때만)
  const OLD_FACE = {
    none: { eyes: 'none', brows: 'none', mouth: 'none' },
    smile: { eyes: 'round', brows: 'soft', mouth: 'smile' },
    calm: { eyes: 'round', brows: 'straight', mouth: 'flat' },
    cool: { eyes: 'round', brows: 'straight', mouth: 'smile', glasses: 'sunglasses' },
  };
  const isColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

  function normLook(raw) {
    const r = raw && typeof raw === 'object' ? raw : {}, out = {};
    const base = { ...DEFAULT_LOOK, ...(OLD_FACE[r.face] || {}) };
    for (const k of Object.keys(DEFAULT_LOOK)) {
      const v = r[k];
      if (CHOICE.includes(k)) out[k] = LOOK[k].some(o => o.id === v) ? v : base[k];
      else out[k] = isColor(v) ? v.toLowerCase() : base[k];
    }
    return out;
  }

  // 랜덤 얼굴: 서로 어울리게 미리 맞춰 둔 조합 중 하나 (지금 얼굴은 빼고)
  const FACE_PRESETS = [
    ['oval', 'round', 'soft', 'small', 'smile', 'none'],       // 순둥
    ['round', 'round', 'soft', 'round', 'grin', 'none'],       // 해맑음
    ['vline', 'almond', 'straight', 'high', 'smirk', 'none'],  // 시크
    ['square', 'sharp', 'thick', 'high', 'flat', 'none'],      // 강인
    ['oval', 'smile', 'soft', 'small', 'grin', 'none'],        // 눈웃음
    ['chubby', 'dot', 'soft', 'round', 'cat', 'none'],         // 귀요미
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
  const STUDIO = [['프리셋', ['preset']], ['얼굴', ['faceShape', 'eyes', 'brows', 'nose', 'mouth']], ['머리', ['hair', 'hairColor']], ['몸', ['skin']], ['옷', ['outfit', 'top', 'bottom']], ['소품', ['glasses']]].map(([name, parts]) => ({ name, parts }));
  const PART_NAME = { preset: '프리셋', gender: '성별', faceShape: '얼굴형', eyes: '눈', brows: '눈썹', nose: '코', mouth: '입', hair: '머리 모양', hairColor: '머리색', skin: '피부색', outfit: '옷 종류', top: '윗옷 색', bottom: '바지 색', glasses: '안경' };
  const LOOK_PRESETS = { // 머리·머리색·옷·윗옷·바지·얼굴형·눈·눈썹·코·입·안경·피부
    male: [
      ['campus', '캠퍼스', 'layered', '#2a211c', 'varsity-jeans', '#b9b9c0', '#4a6d9c', 'oval', 'almond', 'soft', 'high', 'flat', 'none', '#f0c39c'],
      ['daily', '데일리', 'dandy', '#2a211c', 'tee-jeans', '#f8f9fa', '#3a4a63', 'vline', 'round', 'soft', 'small', 'smile', 'none', '#f8dcc4'],
      ['street', '스트릿', 'twoblock', '#0e0e10', 'hoodie-jeans', '#212529', '#3a4a63', 'oval', 'sharp', 'straight', 'high', 'smirk', 'none', '#f0c39c'],
      ['gym', '헬스인', 'short', '#0e0e10', 'tank-shorts', '#212529', '#24272d', 'square', 'sharp', 'thick', 'high', 'flat', 'none', '#d9a066'],
      ['classic', '포마드', 'slick', '#0e0e10', 'varsity-jeans', '#5b2333', '#24272d', 'square', 'almond', 'thick', 'high', 'smile', 'none', '#f0c39c'],
      ['warm', '훈남', 'perm', '#6b4226', 'tee-pants', '#b9b9c0', '#7a5a3a', 'oval', 'smile', 'soft', 'small', 'smile', 'round', '#f8dcc4'],
      ['runner', '러너', 'spiky', '#a8743f', 'tee-shorts', '#3b5bdb', '#24272d', 'round', 'round', 'soft', 'round', 'grin', 'none', '#f0c39c'],
      ['tough', '터프', 'buzz', '#0e0e10', 'hoodie-joggers', '#b9b9c0', '#24272d', 'square', 'sharp', 'thick', 'round', 'flat', 'none', '#b9784a'],
      ['idol', '무대', 'layered', '#c9c9cf', 'varsity-jeans', '#212529', '#24272d', 'vline', 'almond', 'soft', 'high', 'smile', 'none', '#f8dcc4'],
    ],
    female: [
      ['campus', '캠퍼스', 'long', '#2a211c', 'varsity-jeans', '#5b2333', '#3a4a63', 'oval', 'almond', 'soft', 'small', 'smile', 'none', '#f8dcc4'],
      ['daily', '데일리', 'bob', '#2a211c', 'tee-jeans', '#f8f9fa', '#4a6d9c', 'vline', 'round', 'soft', 'small', 'smile', 'none', '#f8dcc4'],
      ['street', '스트릿', 'ponytail', '#0e0e10', 'hoodie-jeans', '#212529', '#3a4a63', 'oval', 'sharp', 'straight', 'high', 'flat', 'none', '#f0c39c'],
      ['gym', '헬스인', 'ponytail', '#6b4226', 'tee-shorts', '#212529', '#24272d', 'oval', 'almond', 'soft', 'high', 'smile', 'none', '#d9a066'],
      ['bun', '똥머리', 'bun', '#6b4226', 'hoodie-joggers', '#b9b9c0', '#24272d', 'round', 'round', 'soft', 'small', 'smile', 'none', '#f8dcc4'],
      ['fresh', '상큼', 'pigtails', '#a8743f', 'varsity-jeans', '#66d9e8', '#4a6d9c', 'round', 'smile', 'soft', 'round', 'grin', 'none', '#f8dcc4'],
      ['chic', '시크', 'bob', '#0e0e10', 'varsity-jeans', '#212529', '#24272d', 'vline', 'sharp', 'straight', 'high', 'flat', 'none', '#f0c39c'],
      ['study', '모범생', 'long', '#6b4226', 'tee-jeans', '#b9b9c0', '#3a4a63', 'oval', 'round', 'soft', 'small', 'smile', 'round', '#f8dcc4'],
      ['idol', '무대', 'long', '#e2c27a', 'varsity-jeans', '#f8f9fa', '#4a6d9c', 'vline', 'almond', 'soft', 'high', 'smile', 'none', '#f8dcc4'],
    ],
  };
  for (const g of Object.keys(LOOK_PRESETS)) LOOK_PRESETS[g] = LOOK_PRESETS[g].map(([id, name, hair, hairColor, outfit, top, bottom, faceShape, eyes, brows, nose, mouth, glasses, skin]) =>
    ({ id, name, look: { gender: g, skin, hair, hairColor, outfit, top, bottom, faceShape, eyes, brows, nose, mouth, glasses } }));
  const presetOf = look => (LOOK_PRESETS[look.gender].find(p => Object.keys(p.look).every(k => p.look[k] === look[k])) || {}).id || null;
  // 동그란 그림표(human/thumbs-m.webp, thumbs-f.webp): 이 순서대로 왼쪽 위부터 채운다. blender/human/thumbs.html 로 찍는다
  const THUMB_COLS = 9;
  const thumbs = g => [...LOOK_PRESETS[g].map(p => ['preset', p.id]), ...['faceShape', 'eyes', 'brows', 'nose', 'mouth', 'glasses', 'hair', 'outfit'].flatMap(k => LOOK[k].map(o => [k, o.id]))];
  function thumbAt(g, key, id) {
    const list = thumbs(g), i = list.findIndex(([k, v]) => k === key && v === id);
    return i < 0 ? null : { col: i % THUMB_COLS, row: Math.floor(i / THUMB_COLS), cols: THUMB_COLS, rows: Math.ceil(list.length / THUMB_COLS) };
  }

  // 카메라(세로 화각 30도): 화면 높이 h 에서 위 top, 아래 bottom 픽셀을 비우고, 높이 lo~hi 가 그 사이에 꼭 맞는 거리와 가운데 높이
  // 만들기 화면: 고르는 부위마다 얼마나 다가가는지와, 그때 보이는 높이 [아래, 위] (키 175cm 기준)
  const LOOK_FACE = ['faceShape', 'eyes', 'brows', 'nose', 'glasses', 'hair', 'hairColor', 'skin'], LOOK_FRAME = { full: [-0.05, 2.52], face: [1.84, 2.56], mouth: [2.0, 2.4] };
  const lookZoom = part => part === 'mouth' ? 'mouth' : LOOK_FACE.includes(part) ? 'face' : 'full', lookFrame = zoom => LOOK_FRAME[zoom] || LOOK_FRAME.full;
  function fitView(h, top, bottom, lo, hi) {
    const f = Math.max(0.2, (h - top - bottom) / h), seen = (hi - lo) / f; // seen = 화면 전체에 보이는 높이
    return { dist: seen / 2 / Math.tan(15 * Math.PI / 180), z: (lo + hi) / 2 + (top - bottom) / 2 / h * seen };
  }

  // 체형 (꾸미기에서는 못 바꾸고 내 정보를 따른다)
  // tall: 키 (175cm = 1), wide: 체중/키²(BMI 22 = 1) 굵기,
  // fat: 체지방 (18% = 0, 35% = 1, 모름이면 BMI로), muscle: 3대 합 ÷ 체중 (1.5배 = 0, 6배 = 1, 기록 없으면 0.2)
  function bodyShape(prof) {
    const h = prof && +prof.h, bw = prof && +prof.bw;
    if (!(h > 0 && bw > 0)) return { tall: 1, wide: 1, fat: 0, muscle: 0.2 };
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v)), r3 = v => Math.round(v * 1000) / 1000;
    const bmi = bw / (h / 100) ** 2;
    const wide = bmi <= 22 ? 1 + (bmi - 22) * 0.0375 : 1 + (bmi - 22) * (0.4 / 13);
    const f = +prof.fat, fat = f > 0 ? (f - 18) / 17 : (bmi - 22) / 16;
    const lift = ['sq', 'bp', 'dl'].reduce((a, k) => a + (+prof[k] > 0 ? +prof[k] : 0), 0);
    const muscle = lift > 0 ? (lift / bw - 1.5) / 4.5 : 0.2;
    return { tall: clamp(h / 175, 0.85, 1.15), wide: clamp(r3(wide), 0.85, 1.4), fat: r3(clamp(fat, -0.6, 1)), muscle: r3(clamp(muscle, 0, 1)) };
  }

  const ProfileLogic = { checkName, normName, checkBody, isSignedUp, merge, fatText, PARTS, ROUTINE, REST_DAY, normRoutine, checkRoutine, LOOK, DEFAULT_LOOK, normLook, FACE_PRESETS, randomFace, bodyShape, STUDIO, PART_NAME, LOOK_PRESETS, presetOf, thumbs, thumbAt, fitView, lookZoom, lookFrame };
  if (typeof module !== 'undefined' && module.exports) module.exports = ProfileLogic;
  else self.ProfileLogic = ProfileLogic;
})();
