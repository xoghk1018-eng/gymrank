// 짐랭크 설정 규칙 (소리 켜기·크기, 앱 설치 안내). 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다.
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

  // 앱 설치 안내를 어떤 모양으로 보여 줄지
  // app 이미 앱으로 열림 / have 설치돼 있음 / prompt 설치 창을 띄울 수 있음 / inapp·iosapp 카카오톡 같은 앱 안 / samsung·menu·ios 방법 안내 / pc 컴퓨터
  // 아이패드 사파리는 맥이라고 말한다. 맥에는 손가락 터치가 없으므로 터치 수(navigator.maxTouchPoints)로 가른다
  const isIos = (ua, touch) => /iphone|ipad/i.test(ua) || (/Macintosh/.test(ua) && touch > 1);
  function installKind({ ua = '', touch = 0, standalone, prompt, installed } = {}) {
    if (standalone) return 'app';
    const ios = isIos(ua, touch), and = /android/i.test(ua);
    if ((ios || and) && /KAKAOTALK|NAVER\(|DaumApps|Instagram|FBAN|FBAV|\bLine\/|; wv\)/i.test(ua)) return ios ? 'iosapp' : 'inapp';
    if (installed) return 'have';
    if (prompt) return and || ios ? 'prompt' : 'pc';
    return ios ? 'ios' : !and ? 'pc' : /SamsungBrowser/i.test(ua) ? 'samsung' : 'menu';
  }
  // 켤 때 저절로 물어볼지. later = [나중에]를 누른 시각(밀리초)
  function askInstall(kind, later, now) {
    return kind !== 'app' && kind !== 'pc' && !(now - Number(later || 0) < 3 * 864e5);
  }

  // 방문 알림 스위치: hide 안 보임 / mail 이메일 인증 먼저 / home 아이폰 홈 화면에 추가 먼저 / no 안 되는 브라우저 / deny 막아 둠 / off · on
  function pushKind({ server, me, verified, api, perm, mine, ua = '', touch = 0, standalone }) {
    if (!server || !me) return 'hide';
    if (!verified) return 'mail';
    if (!api) return isIos(ua, touch) && !standalone ? 'home' : 'no';
    if (perm === 'denied') return 'deny';
    return perm === 'granted' && mine ? 'on' : 'off';
  }

  const SettingsLogic = { pushKind, loadSound, slide, toggle, level, gain, installKind, askInstall };
  if (typeof module !== 'undefined' && module.exports) module.exports = SettingsLogic;
  else self.SettingsLogic = SettingsLogic;
})();
