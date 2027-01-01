// 짐랭크 📸 헬스장 사진 인증 규칙. 브라우저(index.html, photo-ui.js)와 Node 테스트(tests/) 둘 다에서 쓴다.
(function () {
  const SIZE = 224;  // AI가 보는 사진 크기 (정사각형)
  const PASS = 0.6;  // 헬스장일 가능성이 이 점수부터 통과 (정한 까닭: tools/gym-eye/README.txt)

  const canShoot = (date, today) => !!date && date === today; // 오늘 출석만 인증

  // 사진 가운데의 가장 큰 정사각형
  function square(w, h) {
    const s = Math.min(w, h);
    return { x: Math.floor((w - s) / 2), y: Math.floor((h - s) / 2), s };
  }

  // 화면 점(RGBA 0~255) → AI 입력(빨강 전부, 초록 전부, 파랑 전부, 0~1)
  function toInput(rgba) {
    const n = rgba.length / 4, out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) out[c * n + i] = rgba[i * 4 + c] / 255;
    return out;
  }

  const passed = score => score >= PASS;

  // 저장할 출석 기록. shotDay = 사진 인증에 성공한 날짜. 그 날짜의 기록에만 📸가 붙고, 이미 붙은 📸는 고쳐도 남는다.
  function makeLog(old, log, shotDay, now) {
    const l = { ...log, at: (old && old.at) || now };
    if ((old && old.shot) || (shotDay && shotDay === log.date)) l.shot = true;
    return l;
  }

  // 사진으로 출석만 하고 운동 부위는 아직 안 적은 기록
  const needParts = log => !!log && !(log.parts || []).length;
  // 그룹 자랑은 하루 한 번, 부위를 처음 적어 저장할 때
  const bragNow = (old, parts) => parts.length > 0 && (!old || needParts(old));

  function camError(name) {
    if (name === 'NotAllowedError' || name === 'SecurityError') return '카메라가 허용되지 않았어요. 주소창 옆 아이콘(또는 휴대폰 설정 → 브라우저 → 카메라)에서 허용한 뒤 다시 눌러 주세요.';
    if (name === 'NotFoundError' || name === 'OverconstrainedError') return '이 기기에서 카메라를 찾지 못했어요.';
    if (name === 'NotReadableError' || name === 'AbortError') return '다른 앱이 카메라를 쓰고 있어요. 그 앱을 닫고 다시 눌러 주세요.';
    if (name === 'Unsupported') return '여기서는 카메라를 열 수 없어요. 휴대폰 브라우저에서 짐랭크 주소(https)로 열어 주세요.';
    return '카메라를 열지 못했어요. 잠시 후 다시 눌러 주세요.';
  }

  // 프로필 사진: 보이는 정사각형. zoom 1 = 꽉 차게, cx·cy = 가운데가 사진의 어디쯤인지(0~1). 사진 밖으로는 안 나간다
  function cropBox(w, h, zoom, cx, cy) {
    const s = Math.min(w, h) / Math.max(1, zoom || 1), fit = (c, n) => Math.min(Math.max(c * n - s / 2, 0), n - s);
    return { x: fit(cx, w), y: fit(cy, h), s };
  }
  // 글자 수가 max 안에 들어올 때까지 화질을 낮춘다
  function shrink(encode, max) {
    for (const q of [0.85, 0.75, 0.65, 0.5, 0.35, 0.2]) { const t = encode(q); if (t.length <= max) return t; }
    return null;
  }

  const PhotoLogic = { cropBox, shrink, SIZE, PASS, canShoot, square, toInput, passed, makeLog, needParts, bragNow, camError };
  if (typeof module !== 'undefined' && module.exports) module.exports = PhotoLogic;
  else self.PhotoLogic = PhotoLogic;
})();
