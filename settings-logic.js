// 짐랭크 설정 규칙 (소리 켜기·크기). 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
// 소리 설정 = { on: 켜짐, vol: 1~100 }. 이 기기에만 저장한다 (localStorage gymrank-sfx, gymrank-vol).
(function () {
  function loadSound(sfx, vol) {
    const v = parseInt(vol, 10);
    return { on: sfx !== 'off', vol: v >= 1 && v <= 100 ? v : 100 };
  }
  // 막대를 움직였을 때: 0이면 끄고, 다시 켤 때 쓸 크기는 남긴다
  const slide = (s, v) => (v > 0 ? { on: true, vol: v } : { on: false, vol: s.vol });
  const toggle = s => ({ on: !s.on, vol: s.vol });
  const level = s => (s.on ? s.vol : 0);
  // 실제 소리에 곱할 값. 귀는 소리가 많이 줄어야 반쯤으로 느끼므로 제곱으로 줄인다.
  const gain = s => (level(s) / 100) ** 2;

  const SettingsLogic = { loadSound, slide, toggle, level, gain };
  if (typeof module !== 'undefined' && module.exports) module.exports = SettingsLogic;
  else self.SettingsLogic = SettingsLogic;
})();
