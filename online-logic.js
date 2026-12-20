// 짐랭크 접속 표시 규칙: 누가 온라인인지, 언제 "접속했어요"를 알릴지. (화면·서버 없음)
(function () {
  const ON_MS = 5 * 60e3;     // 이만큼 소식이 없으면 나간 것 (앱이 갑자기 꺼졌을 때)
  const AGAIN_MS = 10 * 60e3; // 잠깐 나갔다 온 친구는 다시 알리지 않음
  const isOn = (at, now) => at != null && now - at < ON_MS;
  // was: 앞서 본 것(처음이면 undefined), at: 친구가 마지막으로 알린 시각(없으면 null) → {on, last: 마지막으로 온라인이던 때, news: 알릴 일인가}
  function see(was, at, now) {
    const on = isOn(at, now);
    return { on, last: on ? now : was ? was.last : 0, news: !!was && on && !was.on && now - was.last > AGAIN_MS };
  }
  const OnlineLogic = { ON_MS, AGAIN_MS, isOn, see };
  if (typeof module !== 'undefined' && module.exports) module.exports = OnlineLogic;
  else self.OnlineLogic = OnlineLogic;
})();
