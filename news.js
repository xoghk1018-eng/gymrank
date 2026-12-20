// 짐랭크 업데이트 소식: 새 버전을 처음 켤 때 로딩 화면에 한 번 보인다.
// 올릴 때마다 맨 위에 한 덩어리를 더한다. id 는 날짜(같은 날 또 올리면 뒤에 b, c), 한 줄은 24자까지 쉬운 말로.
(function () {
  const NEWS = [
    { id: '2026-12-21f', items: ['친구가 접속하면 위에 알려 드려요', '친구 목록에 🟢 온라인 표시', '같은 체육관이면 모두 같은 화면!'] },
    { id: '2026-12-21e', items: ['대결은 손가락 하나만 세어요', '무거울수록 천천히 올라가요'] },
    { id: '2026-12-21d', items: ['친구와 데드리프트 대결! 이기면 30P', '프로틴 먹으면 운동 횟수 초기화', '하루 운동이 50번으로 늘었어요'] },
    { id: '2026-12-21c', items: ['친구 체육관에서 운동할 수 있어요', '같은 체육관에서 채팅할 수 있어요', '크레아틴 먹으면 하루 근력 2배!'] },
    { id: '2026-12-21b', items: ['기구를 누르면 둘레에 메뉴가 떠요'] },
    { id: '2026-12-21', items: ['기구를 누르면 체육관 안에 메뉴가 떠요'] },
    { id: '2026-12-20', items: ['기구를 꾹 눌러 끌면 옮겨져요', '가입할 때 이메일을 인증해요', '그룹의 나쁜 글을 신고할 수 있어요', '중요한 소식을 홈 위에서 알려 드려요'] },
  ];
  // seen: 마지막으로 본 소식 id, old: 전부터 쓰던 사람인지
  function newsFor(seen, old, list = NEWS) {
    if (!old) return [];
    return (seen ? list.filter(n => n.id > seen) : list.slice(0, 1)).flatMap(n => n.items).slice(0, 4);
  }
  const News = { NEWS, newsFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = News;
  else self.News = News;
})();
