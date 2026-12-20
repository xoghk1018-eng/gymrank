// 짐랭크 정보 카드: 친구·그룹 사람·같은 체육관 사람을 누르면 그 사람 정보와 할 수 있는 일(놀러 가기·친구 추가·수락)을 보여 준다
(function () {
  let D = null;      // mount 때 받은 것: {$, esc, sound, me, today, card, face, rankName, strLv, relation, online, here, room, via, visit, ask, accept}
  let who = null, busy = false, msg = '', msgRel = ''; // msgRel: 안내를 쓸 때의 관계 (관계가 바뀌면 안내를 지움)
  function mount(deps) {
    D = deps;
    D.$('whoDlg').addEventListener('click', e => {
      const b = e.target.closest('[data-who]'); if (!b || b.disabled) return;
      const k = b.dataset.who, u = who;
      if (k === 'close') D.$('whoDlg').close();
      else if (k === 'visit') { D.$('whoDlg').close(); D.visit(u); }
      else if (k === 'add' || k === 'yes') act(u, k);
    });
    D.$('whoDlg').addEventListener('close', () => { who = null; });
  }
  function open(uid) { if (!D || !uid) return; who = uid; msg = ''; busy = false; draw(); if (!D.$('whoDlg').open) D.$('whoDlg').showModal(); }
  async function act(u, k) {
    busy = true; msg = '보내는 중…'; draw();
    try { if (k === 'add') await D.ask(u); else await D.accept(u); D.sound('big'); msgRel = k === 'add' ? 'sent' : ''; msg = k === 'add' ? '친구 요청을 보냈어요. 상대가 수락하면 친구가 돼요.' : '이제 친구예요!'; }
    catch (e) { msg = e && e.code === 'permission-denied' ? '지금은 보낼 수 없어요. 둘 다 이 체육관에 있을 때 다시 해 주세요.' : self.Cloud ? Cloud.errText(e) : '보내지 못했어요.'; }
    if (who === u) { busy = false; draw(); }
  }
  // 친구 관계·온라인이 바뀌면 열린 카드도 새로
  function refresh() { if (who && D.$('whoDlg').open) draw(); }
  function draw() {
    const u = who, esc = D.esc, c = D.card(u), i = self.CommunityLogic.whoInfo(c, D.today()), rel = D.relation(u), here = D.here(u), room = D.room();
    if (msgRel === 'sent' && rel === 'friend') { msg = msgRel = ''; } // 보낸 요청을 상대가 수락함
    const state = rel === 'me' ? '나' : here ? '🟢 같은 체육관에 있어요' : rel === 'friend' && D.online(u) ? '🟢 온라인' : rel === 'friend' ? '오프라인' : '';
    const can = rel !== 'me' && D.via(u) !== null && room !== u; // 그 사람 체육관에 놀러 갈 수 있나 (친구·같은 그룹)
    const btns = [
      can ? '<button class="go" type="button" data-who="visit">🏠 체육관 놀러 가기</button>' : '',
      rel === 'got' ? `<button class="go" type="button" data-who="yes" ${busy ? 'disabled' : ''}>친구 요청 수락하기</button>` : '',
      rel === 'none' && here ? `<button class="go" type="button" data-who="add" ${busy ? 'disabled' : ''}>+ 친구 추가</button>` : '',
      rel === 'sent' ? '<button class="ghost" type="button" disabled>요청 보냄 · 수락 기다리는 중</button>' : '',
      '<button class="ghost" type="button" data-who="close">닫기</button>',
    ].join('');
    const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    D.$('whoBody').innerHTML = `<img class="who-face" alt="" src="${esc(D.face(u))}">
      <h2 id="whoTitle">${esc(i.name || '이름 없음')}</h2>
      ${state ? `<p class="who-on${state.startsWith('🟢') ? ' on' : ''}">${state}</p>` : ''}
      <dl class="who-st">${row('등급', esc(D.rankName(i.rank)))}${row('총 출석', i.count + '일')}${row('이번 주', i.week + '일')}${row('연속', i.streak + '일')}${row('근력', '💪 Lv.' + D.strLv(i.str))}${row('오늘', i.today ? `✓ 운동했어요${i.shot ? ' 📸' : ''}` : '아직')}</dl>
      ${rel === 'none' && !here ? '<p class="hint">같은 체육관에 함께 있을 때 친구 추가를 할 수 있어요.</p>' : ''}
      <p class="err" role="status">${esc(msg)}</p><div class="who-btns">${btns}</div>`;
  }
  self.WhoCard = { mount, open, refresh, get uid() { return who; } };
})();
