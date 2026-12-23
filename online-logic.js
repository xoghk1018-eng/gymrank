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
  // 체육관에 보일 사람. host: 놀러 간 체육관 주인(내 체육관이면 null), hostOn: 주인이 온라인인가, guests: 그 체육관에 들어와 있는 사람
  // 주인은 접속해 있을 때만 보인다. live: 진짜로 그 체육관에 들어와 있는가
  function inGym(host, hostOn, guests) {
    const here = guests.some(g => g.uid === host), rest = guests.filter(g => g.uid !== host).map(g => ({ uid: g.uid, live: true }));
    return host && (here || hostOn) ? [{ uid: host, live: here }, ...rest] : rest;
  }
  const OnlineLogic = { ON_MS, AGAIN_MS, isOn, see, inGym };
  if (typeof module !== 'undefined' && module.exports) module.exports = OnlineLogic;
  else self.OnlineLogic = OnlineLogic;
})();
