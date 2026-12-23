// 짐랭크 고르기 창: 브라우저 기본 달력·목록 대신 아래에서 올라오는 창. 규칙(위)과 화면(아래)
(function () {
  const WD = '일월화수목금토', p2 = n => String(n).padStart(2, '0');
  const utc = d => { const [y, m, n] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, n)); };
  function dateText(d, today) {
    const t = utc(d), gap = Math.round((utc(today) - t) / 864e5), y = d.slice(0, 4) === today.slice(0, 4) ? '' : `${t.getUTCFullYear()}년 `;
    return `${gap === 0 ? '오늘 · ' : gap === 1 ? '어제 · ' : ''}${y}${t.getUTCMonth() + 1}월 ${t.getUTCDate()}일 (${WD[t.getUTCDay()]})`;
  }
  // ym: '2026-12' → {title, blank: 1일 앞 빈칸, days: [{d, n, on: 출석한 날, off: 아직 안 온 날}], next: 다음 달로 갈 수 있나}
  function month(ym, today, marks) {
    const [y, m] = ym.split('-').map(Number), len = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const days = Array.from({ length: len }, (_, i) => { const d = `${ym}-${p2(i + 1)}`; return { d, n: i + 1, on: marks.has(d), off: d > today }; });
    return { title: `${y}년 ${m}월`, blank: utc(ym + '-01').getUTCDay(), days, next: ym < today.slice(0, 7) };
  }
  const shift = (ym, by) => { const [y, m] = ym.split('-').map(Number), t = new Date(Date.UTC(y, m - 1 + by, 1)); return `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}`; };
  // 탭을 옮길 때 새 화면이 들어오는 쪽: 'r' 오른쪽, 'l' 왼쪽, '' 그냥
  const side = (tabs, from, to) => { const a = tabs.indexOf(from), b = tabs.indexOf(to); return a < 0 || a === b ? '' : b > a ? 'r' : 'l'; };

  // ---------- 화면 ---------- 고르면 그 값, 닫으면 null
  const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  function open(title, draw, onClick) {
    const d = $('pickDlg'), body = $('pickBody'); $('pickT').textContent = title; draw(body);
    return new Promise(res => {
      let out = null;
      d.onclick = e => {
        if (e.target === d || e.target.closest('#pickX')) { d.close(); return; }
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        const v = onClick(b, body); if (v !== undefined) { out = v; d.close(); }
      };
      d.onclose = () => res(out);
      d.showModal(); body.scrollTop = 0; body.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
    });
  }
  // options: ['가슴', ...]
  const list = (title, options, value) => open(title,
    b => { b.innerHTML = `<div class="pk-list">${options.map(o => `<button type="button" data-v="${esc(o)}" aria-pressed="${o === value}">${esc(o)}</button>`).join('')}</div>`; },
    b => b.dataset.v);
  function date(title, value, today, marks) {
    let ym = value.slice(0, 7);
    const draw = b => {
      const m = month(ym, today, marks);
      b.innerHTML = `<div class="calh"><button class="nav" type="button" data-go="-1" aria-label="이전 달">‹</button><h2>${m.title}</h2><button class="nav" type="button" data-go="1" aria-label="다음 달" ${m.next ? '' : 'disabled'}>›</button></div>
<div class="cal pk-cal">${[...WD].map(w => `<div class="w">${w}</div>`).join('')}${'<span></span>'.repeat(m.blank)}${m.days.map(x => `<button type="button" class="d${x.on ? ' on' : ''}${x.d === today ? ' t' : ''}" data-v="${x.d}" aria-pressed="${x.d === value}" aria-label="${dateText(x.d, today)}${x.on ? ', 출석함' : ''}" ${x.off ? 'disabled' : ''}>${x.n}</button>`).join('')}</div>`;
    };
    return open(title, draw, (b, body) => { if (b.dataset.go) { ym = shift(ym, +b.dataset.go); draw(body); return undefined; } return b.dataset.v; });
  }
  const Picker = { dateText, month, shift, side, list, date };
  if (typeof module !== 'undefined' && module.exports) module.exports = Picker;
  else self.Picker = Picker;
})();
