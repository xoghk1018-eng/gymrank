// 짐랭크 나의 기록 규칙: 날짜마다 인바디 숫자와 몸 사진 표시. 화면은 record-ui.js, 저장은 S.body(숫자)와 users/{uid}/bodyPics(사진).
// 기록 = { w 체중, m 골격근량, f 체지방량, p 체지방률, pic 사진을 올린 시각(사진이 있을 때만) }. 나만 본다: 카드(toCard)에 넣지 말 것.
(function () {
  const FIELDS = [
    { k: 'w', name: '체중', unit: 'kg', lo: 20, hi: 300 },
    { k: 'm', name: '골격근량', unit: 'kg', lo: 5, hi: 120 },
    { k: 'f', name: '체지방량', unit: 'kg', lo: 1, hi: 200 },
    { k: 'p', name: '체지방률', unit: '%', lo: 1, hi: 75 },
  ];
  const PIC_MAX = 160000, SIDE = 900; // 사진 한 장 글자 수(firestore.rules와 같은 숫자), 긴 쪽 길이
  const r1 = n => Math.round(n * 10) / 10;
  const inRange = (f, n) => typeof n === 'number' && Number.isFinite(n) && n >= f.lo && n <= f.hi;
  const realDate = d => typeof d === 'string' && /^20\d\d-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
  const dateOk = (d, today) => realDate(d) && d <= today;

  // 적은 글자들 → {rec} 또는 {error}
  function parse(raw, hasPic) {
    const rec = {};
    for (const f of FIELDS) {
      const t = String(raw[f.k] ?? '').trim().replace(',', '.');
      if (!t) continue;
      const n = r1(Number(t));
      if (!inRange(f, n)) return { error: `${f.name}은 ${f.lo}~${f.hi}${f.unit} 사이 숫자로 적어 주세요` };
      rec[f.k] = n;
    }
    for (const k of ['m', 'f']) if (rec.w && rec[k] >= rec.w) return { error: `${FIELDS.find(f => f.k === k).name}은 체중보다 작아야 해요` };
    if (rec.w && rec.f && !rec.p) { const p = r1(rec.f / rec.w * 100); if (inRange(FIELDS[3], p)) rec.p = p; }
    if (!hasPic && !Object.keys(rec).length) return { error: '사진이나 숫자를 하나는 넣어 주세요' };
    return { rec };
  }
  function normalize(body) {
    const out = {};
    if (!body || typeof body !== 'object' || Array.isArray(body)) return out;
    for (const [d, x] of Object.entries(body)) {
      if (!realDate(d) || !x || typeof x !== 'object') continue;
      const rec = {};
      for (const f of FIELDS) if (inRange(f, x[f.k])) rec[f.k] = r1(x[f.k]);
      if (Number.isInteger(x.pic) && x.pic > 0) rec.pic = x.pic;
      if (Object.keys(rec).length) out[d] = rec;
    }
    return out;
  }
  const dates = body => Object.keys(body || {}).sort();
  const ends = body => { const d = dates(body); return d.length ? [d[0], d[d.length - 1]] : [null, null]; };
  const signed = n => (n === 0 ? '그대로' : (n > 0 ? '+' : '-') + Math.abs(n).toFixed(1));
  const compare = (body, a, b) => FIELDS.map(({ k, name, unit }) => {
    const x = body[a]?.[k] ?? null, y = body[b]?.[k] ?? null;
    return { k, name, unit, a: x, b: y, d: x === null || y === null ? '' : signed(r1(y - x)) };
  });
  // 꺾은선 점들: 가로는 날짜 간격대로, 세로는 가장 작은 값이 아래
  function chart(body, k, w, h) {
    const l = dates(body).filter(d => body[d][k] != null).map(d => ({ d, v: body[d][k] }));
    if (!l.length) return [];
    const t = l.map(p => Date.parse(p.d)), t0 = t[0], dt = t[t.length - 1] - t0, v = l.map(p => p.v), lo = Math.min(...v), dv = Math.max(...v) - lo;
    return l.map((p, i) => ({ ...p, x: dt ? r1((t[i] - t0) / dt * w) : w / 2, y: dv ? r1(h - (p.v - lo) / dv * h) : h / 2 }));
  }
  const fit = (w, h) => { const s = Math.min(1, SIDE / Math.max(w, h)); return [Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s))]; };
  const picOk = t => typeof t === 'string' && t.length <= PIC_MAX && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(t);

  // 나란히 놓을 두 날짜 [전, 후]. side: 방금 바꾼 쪽. 기록이 하나면 한쪽은 null(사진을 넣을 빈 칸)
  function pair(body, a, b, today, side) {
    const all = dates(body), shot = all.filter(d => body[d].pic), from = shot.length > 1 ? shot : all, last = from[from.length - 1];
    if (!all.includes(a)) a = null;
    if (!all.includes(b)) b = null;
    if (a && a === b) { if (side === 'a') b = null; else a = null; }
    if (!a && !b) { if (all.length < 2) return !all.length || all[0] < today ? [all[0] || null, null] : [null, all[0]]; a = from[0]; b = last; }
    const other = d => (from.length > 1 ? (from[0] !== d ? from[0] : last) : all.find(x => x !== d)) || null;
    if (!b) b = last !== a ? last : other(a);
    if (!a) a = other(b);
    return a && b && a > b ? [b, a] : [a, b];
  }
  const RecordLogic = { pair, FIELDS, PIC_MAX, parse, normalize, dateOk, dates, ends, compare, chart, fit, picOk };
  if (typeof module !== 'undefined' && module.exports) module.exports = RecordLogic;
  else self.RecordLogic = RecordLogic;
})();
