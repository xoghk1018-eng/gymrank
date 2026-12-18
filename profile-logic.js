// 짐랭크 아이디·몸 정보 규칙. 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 로그인은 아직 없다. 아이디는 이 기기에 저장되는 이름표다 (서버를 붙이는 3단계에서 겹침 검사).
(function () {
  const RANGE = { h: [100, 250, '키는 100~250cm로 적어 주세요.'], bw: [20, 300, '체중은 20~300kg으로 적어 주세요.'], fat: [3, 60, '체지방은 3~60%로 적거나 모름을 눌러 주세요.'] };

  function checkId(raw) {
    const id = String(raw ?? '').trim();
    if (!id) return '아이디를 적어 주세요.';
    if (id.length < 2 || id.length > 12) return '아이디는 2~12자로 적어 주세요.';
    if (!/^[가-힣A-Za-z0-9_]+$/.test(id)) return '아이디는 한글·영문·숫자·밑줄(_)만 쓸 수 있어요.';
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

  const ProfileLogic = { checkId, checkBody, isSignedUp, merge, fatText };
  if (typeof module !== 'undefined' && module.exports) module.exports = ProfileLogic;
  else self.ProfileLogic = ProfileLogic;
})();
