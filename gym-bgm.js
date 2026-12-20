// 짐랭크 체육관 BGM: 소리 파일 없이 앱이 직접 연주한다 (Web Audio). 곡은 모두 이 앱을 위해 새로 쓴 것.
// 사고파는 값은 gym-logic.js 의 DECOR(cat 'bgm'), 여기는 악보와 악기. 한 마디 = 16칸(16분음표).
(function () {
  // ---------- 악보 ----------
  // drums: 악기: 마디마다 돌아가는 무늬 (x 세게, o 여리게). bass: r 밑음, 5 다섯째, 8 한 옥타브 위, - 이어서
  // comp: 화음 치는 무늬. arp: 화음의 몇 번째 음. lead: '음이름:칸수' (. 은 쉼). on: [시작 마디, 끝 마디]
  // gain: 곡마다 귀에 같은 크기(-16 LUFS)로 들리게 잰 값
  const SONGS = {
    edm: { name: '파워 EDM', bpm: 128, bars: 16, gain: 0.43, echo: 0.25,
      chords: ['Am', 'F', 'C', 'G'],
      parts: [
        { v: 'kick', vol: 0.95, pat: ['x...x...x...x...'] },
        { v: 'clap', vol: 0.5, pat: ['....x.......x...'] }, { v: 'ohat', vol: 0.28, pat: ['..x...x...x...x.'] }, { v: 'hat', vol: 0.12, pat: ['xxxxxxxxxxxxxxxx'], on: [8, 16] },
        { v: 'bass', vol: 0.5, oct: 2, bass: ['..rr..rr..rr..r8'] },
        { v: 'pluck', vol: 0.3, oct: 5, arp: ['0.2.1.2.0.2.1.23'], on: [0, 8] },
        { v: 'saw', vol: 0.17, oct: 4, comp: ['x--x--x---x--x--'], on: [8, 16] },
        { v: 'lead', vol: 0.26, on: [8, 16], lead: ['E5:3 E5:3 D5:2 C5:4 A4:4', 'C5:3 C5:3 A4:2 G4:4 A4:4', 'G4:3 C5:3 E5:2 G5:4 E5:4', 'D5:3 D5:3 B4:2 D5:4 G5:4', 'E5:3 E5:3 G5:2 A5:4 G5:4', 'F5:3 E5:3 C5:2 A4:8', 'G4:3 C5:3 E5:2 G5:6 E5:2', 'D5:6 B4:2 G4:4 B4:4'] },
      ] },
    hiphop: { name: '묵직한 힙합', bpm: 88, bars: 16, swing: 0.16, gain: 0.25, echo: 0.2,
      chords: ['Dm7', 'Dm7', 'Gm7', 'A7'],
      parts: [
        { v: 'kick', vol: 1, pat: ['x.....x...x.....', 'x.....x..xx.....'] }, { v: 'snare', vol: 0.6, pat: ['....x.......x...', '....x.......x..o'] },
        { v: 'hat', vol: 0.2, pat: ['x.o.x.o.x.o.x.oo', 'x.o.x.o.x.oox.o.'] },
        { v: 'sub', vol: 0.75, oct: 2, bass: ['r-----r---5-----', 'r-----r---8---5-'] },
        { v: 'ep', vol: 0.3, oct: 4, comp: ['x-----..x---....'] },
        { v: 'pluck', vol: 0.3, on: [4, 8], lead: ['.:2 D5:2 F5:2 A5:2 G5:4 F5:4', '.:2 D5:2 C5:2 A4:6 .:4', '.:2 D5:2 G5:2 F5:2 D5:8', 'E5:2 C#5:2 E5:4 A4:8'] },
        { v: 'sq', vol: 0.14, on: [10, 16], lead: ['D5:4 .:2 F5:2 E5:2 D5:2 C5:4', 'D5:6 .:2 A4:2 C5:2 D5:4', 'G5:4 F5:2 D5:2 F5:4 D5:4', 'C#5:6 E5:2 A4:8', 'D5:4 .:2 F5:2 A5:4 G5:4', 'F5:2 D5:2 C5:2 D5:10'] },
      ] },
    rock: { name: '달리는 록', bpm: 148, bars: 16, gain: 0.38, echo: 0.12,
      chords: ['E5', 'G5', 'A5', 'A5', 'E5', 'G5', 'D5', 'D5'],
      parts: [
        { v: 'kick', vol: 0.9, pat: ['x.....x.x.......', 'x.....x.x.x.....'] }, { v: 'snare', vol: 0.65, pat: ['....x.......x...', '....x.......x...', '....x.......x...', '....x.......x.xx'] },
        { v: 'hat', vol: 0.26, pat: ['x.x.x.x.x.x.x.x.'], on: [0, 8] }, { v: 'ohat', vol: 0.24, pat: ['x...x...x...x...'], on: [8, 16] },
        { v: 'bass', vol: 0.5, oct: 2, bass: ['r.r.r.r.r.r.r.r.'] },
        { v: 'gtr', vol: 0.3, oct: 3, comp: ['x.xx.xx.x.xx.xx.'], on: [0, 8] }, { v: 'gtr', vol: 0.3, oct: 3, comp: ['x-----x-x-----x-'], on: [8, 16] },
        { v: 'lead', vol: 0.24, on: [8, 16], lead: ['B4:4 E5:4 D5:2 B4:6', 'D5:4 G5:4 F#5:2 D5:6', 'E5:4 A5:4 G5:2 E5:6', 'A5:2 G5:2 E5:4 D5:4 E5:4', 'B4:4 E5:4 G5:2 E5:6', 'D5:4 B4:4 D5:2 G5:6', 'F#5:6 E5:2 D5:4 A4:4', 'D5:4 E5:4 F#5:8'] },
      ] },
    lofi: { name: '포근한 로파이', bpm: 76, bars: 16, swing: 0.2, gain: 0.29, echo: 0.3,
      chords: ['Fmaj7', 'Em7', 'Dm7', 'Cmaj7'],
      parts: [
        { v: 'kick', vol: 0.7, pat: ['x......x..x.....', 'x.....x...x.....'] }, { v: 'rim', vol: 0.35, pat: ['....x.......x...'] }, { v: 'hat', vol: 0.12, pat: ['o.x.o.x.o.x.o.xo'] },
        { v: 'sub', vol: 0.5, oct: 2, bass: ['r------.5---r-..'] },
        { v: 'ep', vol: 0.34, oct: 4, comp: ['x-------..x-----', '..x-----x-------'] },
        { v: 'pad', vol: 0.1, oct: 4, comp: ['x---------------'], on: [8, 16] },
        { v: 'bell', vol: 0.2, lead: ['.:4 C5:4 E5:4 A4:4', 'G4:6 B4:2 D5:8', '.:4 A4:4 C5:4 F5:4', 'E5:8 .:8', '.:2 A5:4 G5:2 E5:4 C5:4', 'D5:6 B4:2 G4:8', '.:2 F5:4 E5:2 C5:4 A4:4', 'B4:4 C5:12'] },
      ] },
    retro: { name: '레트로 오락실', bpm: 140, bars: 16, gain: 0.58, echo: 0.1,
      chords: ['C', 'Am', 'F', 'G'],
      parts: [
        { v: 'chipk', vol: 0.8, pat: ['x...x...x...x...'] }, { v: 'chipn', vol: 0.3, pat: ['....x.......x...', '....x.......x.oo'] }, { v: 'chipn', vol: 0.1, pat: ['..o...o...o...o.'] },
        { v: 'tri', vol: 0.5, oct: 3, bass: ['r.r8r.r8r.r8r.58'] },
        { v: 'sq', vol: 0.1, oct: 4, arp: ['0120120120120121'] },
        { v: 'sq', vol: 0.22, lead: ['G5:2 E5:2 C5:2 E5:2 G5:4 C6:4', 'B5:2 A5:2 E5:4 C5:4 E5:4', 'F5:2 A5:2 C6:4 A5:2 F5:6', 'G5:2 B5:2 D6:4 B5:4 G5:4', 'E5:2 G5:2 C6:2 G5:2 E6:4 D6:4', 'C6:2 B5:2 A5:4 E5:8', 'F5:2 F5:2 A5:2 C6:2 D6:4 C6:4', 'B5:2 G5:2 A5:2 B5:2 G5:8'] },
      ] },
    city: { name: '밤거리 시티팝', bpm: 110, bars: 16, gain: 0.38, echo: 0.25,
      chords: ['Fmaj7', 'G', 'Em7', 'Am7', 'Dm7', 'G', 'Cmaj7', 'E7'],
      parts: [
        { v: 'kick', vol: 0.85, pat: ['x...x...x...x...'] }, { v: 'snare', vol: 0.45, pat: ['....x.......x...'] }, { v: 'hat', vol: 0.16, pat: ['x.xxx.xxx.xxx.xx'] }, { v: 'ohat', vol: 0.13, pat: ['..x...x...x...x.'] },
        { v: 'slap', vol: 0.5, oct: 2, bass: ['r..8..r.5.r8..8.', 'r..8..r.r.58..r8'] },
        { v: 'ep', vol: 0.28, oct: 4, comp: ['..x-.x--..x-.x-.'] },
        { v: 'pad', vol: 0.09, oct: 4, comp: ['x---------------'] },
        { v: 'lead', vol: 0.2, on: [0, 8], lead: ['A4:2 C5:2 E5:6 D5:2 C5:4', 'D5:4 B4:4 G4:8', 'G4:2 B4:2 D5:6 C5:2 B4:4', 'C5:4 A4:12', 'A4:2 C5:2 F5:6 E5:2 D5:4', 'D5:4 G5:4 B4:8', 'C5:2 E5:2 G5:4 B5:4 G5:4', 'G#5:6 E5:2 B4:8'] },
        { v: 'bell', vol: 0.22, on: [8, 16], lead: ['E5:3 C5:3 A4:2 E5:8', 'D5:3 B4:3 G4:2 D5:8', 'D5:3 B4:3 G4:2 B4:4 D5:4', 'E5:6 C5:2 A4:8', 'F5:3 D5:3 A4:2 F5:8', 'G5:3 D5:3 B4:2 G5:8', 'G5:4 E5:4 C5:4 B4:4', 'B4:4 D5:4 E5:4 G#5:4'] },
      ] },
  };

  // ---------- 악보 → 소리 하나하나 {s: 칸, v: 악기, n: 음(미디 번호), len: 칸 수, vol} ----------
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 5: [0, 7, 12] };
  const note = t => { const m = /^([A-G])(#?)(\d)$/.exec(t); return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] ? 1 : 0); };
  const chord = t => { const m = /^([A-G])(#?)(.*)$/.exec(t); return { root: PC[m[1]] + (m[2] ? 1 : 0), iv: QUAL[m[3]] }; };
  // 이어지는 '-' 만큼 길게
  const held = (p, i) => { let n = 1; while (p[i + n] === '-') n++; return n; };
  function events(song) {
    const out = [];
    for (const p of song.parts) {
      const [a, b] = p.on || [0, song.bars];
      for (let bar = a; bar < b; bar++) {
        const { root, iv } = chord(song.chords[bar % song.chords.length]), k = bar - a, s0 = bar * 16, base = 12 * ((p.oct || 4) + 1) + root;
        const put = (i, n, len, vol = p.vol) => out.push({ s: s0 + i, v: p.v, ...(n === undefined ? {} : { n }), len, vol });
        if (p.pat) [...p.pat[k % p.pat.length]].forEach((c, i) => { if (c !== '.') put(i, undefined, 1, p.vol * (c === 'x' ? 1 : 0.5)); });
        if (p.bass) { const q = p.bass[k % p.bass.length]; [...q].forEach((c, i) => { if (c in { r: 1, 5: 1, 8: 1 }) put(i, base + { r: 0, 5: 7, 8: 12 }[c], held(q, i)); }); }
        // 화음은 너무 높아지지 않게 밑음이 솔 위면 한 옥타브 내림
        if (p.comp) { const q = p.comp[k % p.comp.length], low = root > 7 && p.v !== 'gtr' ? 12 : 0; [...q].forEach((c, i) => { if (c === 'x') for (const d of iv) put(i, base + d - low, held(q, i)); }); }
        if (p.arp) [...p.arp[k % p.arp.length]].forEach((c, i) => { if (c !== '.') put(i, base - (root > 7 ? 12 : 0) + iv[+c % iv.length] + 12 * Math.floor(+c / iv.length), 1); });
        if (p.lead) { let i = 0; for (const t of p.lead[k % p.lead.length].split(' ')) { const [n, l] = t.split(':'); if (n !== '.') put(i, note(n), +l); i += +l; } }
      }
    }
    return out.sort((x, y) => x.s - y.s);
  }

  // ---------- 악기 ----------
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const noiseOf = new WeakMap(), curveOf = new WeakMap();
  function noise(a) {
    if (!noiseOf.has(a)) { const b = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0); let x = 7; for (let i = 0; i < d.length; i++) { x = (x * 16807) % 2147483647; d[i] = x / 1073741823 - 1; } noiseOf.set(a, b); }
    return noiseOf.get(a);
  }
  function env(a, o, t, vol, att, len, rel, hold) { // hold: 누르는 동안 남는 크기(0~1)
    const g = a.createGain(), e = t + len;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + att);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * hold), Math.max(t + att + 0.01, e));
    g.gain.exponentialRampToValueAtTime(0.0001, Math.max(t + att + 0.01, e) + rel); g.connect(o); return g;
  }
  function osc(a, o, type, f, t, end, det = 0) { const s = a.createOscillator(); s.type = type; s.frequency.setValueAtTime(f, t); s.detune.value = det; s.connect(o); s.start(t); s.stop(end); return s; }
  function filt(a, o, type, f, q = 0.7) { const b = a.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(o); return b; }
  function hiss(a, o, t, len, vol, type, f, q) { const s = a.createBufferSource(); s.buffer = noise(a); s.connect(filt(a, env(a, o, t, vol, 0.001, len, 0.02, 0.01), type, f, q)); s.start(t, (t * 7.3) % 0.5); s.stop(t + len + 0.05); }
  const tone = (types, cut, att, rel, hold, q) => (a, o, t, len, vol, f) => {
    const e = env(a, o, t, vol, att, len, rel, hold), l = cut ? filt(a, e, 'lowpass', Math.min(12000, cut[0]), q || 0.7) : e, end = t + len + rel + 0.05;
    if (cut) { l.frequency.setValueAtTime(cut[0], t); l.frequency.exponentialRampToValueAtTime(cut[1], t + Math.max(0.05, len)); }
    for (const [type, mul, det] of types) osc(a, l, type, f * mul, t, end, det);
  };
  const drop = (f0, f1, len, click) => (a, o, t, _, vol) => {
    const s = osc(a, env(a, o, t, vol, 0.002, len, 0.04, 0.02), 'sine', f0, t, t + len + 0.1); s.frequency.exponentialRampToValueAtTime(f1, t + len * 0.4);
    if (click) hiss(a, o, t, 0.012, vol * click, 'highpass', 2500, 0.7);
  };
  const INST = {
    kick: drop(160, 46, 0.24, 0.25), chipk: drop(220, 60, 0.12, 0),
    snare: (a, o, t, _, v) => { hiss(a, o, t, 0.16, v * 0.8, 'highpass', 1500, 0.5); drop(260, 170, 0.1, 0)(a, o, t, 0, v * 0.6); },
    clap: (a, o, t, _, v) => { for (const d of [0, 0.011, 0.023]) hiss(a, o, t + d, d ? 0.13 : 0.02, v * 0.8, 'bandpass', 1500, 1.1); },
    rim: (a, o, t, _, v) => { hiss(a, o, t, 0.05, v, 'bandpass', 1900, 2.5); drop(420, 330, 0.04, 0)(a, o, t, 0, v * 0.5); },
    hat: (a, o, t, _, v) => hiss(a, o, t, 0.035, v, 'highpass', 8000, 0.7), ohat: (a, o, t, _, v) => hiss(a, o, t, 0.15, v, 'highpass', 7000, 0.7),
    chipn: (a, o, t, _, v) => hiss(a, o, t, 0.07, v, 'bandpass', 4200, 0.4),
    sub: tone([['sine', 1, 0], ['triangle', 2, 3]], [500, 200], 0.008, 0.06, 0.7),
    bass: tone([['sawtooth', 1, -4], ['square', 1, 4]], [1100, 260], 0.005, 0.04, 0.55, 2),
    slap: tone([['sawtooth', 1, 0], ['triangle', 1, 0]], [2600, 320], 0.002, 0.05, 0.3, 3),
    saw: tone([['sawtooth', 1, -13], ['sawtooth', 1, 0], ['sawtooth', 1, 13]], [5200, 2400], 0.006, 0.1, 0.6),
    pad: tone([['sawtooth', 1, -7], ['sawtooth', 1, 7]], [900, 1300], 0.35, 0.5, 0.9),
    pluck: tone([['sawtooth', 1, -5], ['square', 1, 5]], [4200, 500], 0.002, 0.16, 0.15, 2),
    ep: tone([['sine', 1, -3], ['sine', 2, 3], ['triangle', 1, 4]], [2600, 900], 0.004, 0.25, 0.3),
    bell: (a, o, t, len, v, f) => { tone([['sine', 1, 0]], null, 0.003, 0.5, 0.2)(a, o, t, len, v, f); tone([['sine', 4, 0]], null, 0.002, 0.1, 0.02)(a, o, t, 0.12, v * 0.25, f); },
    sq: tone([['square', 1, 0]], [5000, 3200], 0.003, 0.03, 0.6), tri: tone([['triangle', 1, 0]], null, 0.003, 0.03, 0.8),
    lead: (a, o, t, len, v, f) => {
      const e = env(a, o, t, v, 0.012, len, 0.09, 0.65), l = filt(a, e, 'lowpass', 3400, 1), end = t + len + 0.15, vib = a.createOscillator(), g = a.createGain();
      vib.frequency.value = 5.4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(len > 0.3 ? 9 : 0, t + Math.max(0.1, len)); vib.connect(g); vib.start(t); vib.stop(end);
      for (const d of [-6, 6]) g.connect(osc(a, l, 'sawtooth', f, t, end, d).detune);
    },
    gtr: (a, o, t, len, v, f) => {
      const e = env(a, o, t, v, 0.003, len * 0.9, 0.04, 0.6), l = filt(a, e, 'lowpass', 3000, 0.8), w = a.createWaveShaper(), end = t + len + 0.08;
      if (!curveOf.has(a)) curveOf.set(a, Float32Array.from({ length: 513 }, (_, i) => Math.tanh((i / 256 - 1) * 5)));
      w.curve = curveOf.get(a); w.connect(l); const pre = a.createGain(); pre.gain.value = 0.5; pre.connect(w);
      osc(a, pre, 'sawtooth', f, t, end, -6); osc(a, pre, 'sawtooth', f, t, end, 7);
    },
  };
  const VOICES = Object.keys(INST), DRY = /^(kick|chipk|chipn|snare|hat|ohat|bass|sub|slap|tri|gtr)$/; // 울림을 안 넣는 악기

  // 곡 하나의 통로: 바로 나가는 길 + 메아리
  function track(a, out, song) {
    const bus = a.createGain(), wet = a.createGain(), d = a.createDelay(1), fb = a.createGain(), lp = filt(a, d, 'lowpass', 2600), ch = 60 / song.bpm / 4;
    bus.gain.value = song.gain; bus.connect(out); wet.gain.value = song.echo; d.delayTime.value = ch * 3; fb.gain.value = 0.35;
    wet.connect(lp); d.connect(bus); d.connect(fb); fb.connect(lp);
    return { bus, hit(e, t) { const late = e.s % 2 ? ch * (song.swing || 0) * 2 : 0, f = e.n === undefined ? 0 : hz(e.n), fn = INST[e.v]; const len = e.len * ch * 0.92;
      fn(a, bus, t + late, len, e.vol, f); if (!DRY.test(e.v)) fn(a, wet, t + late, Math.min(len, 0.3), e.vol, f); } };
  }
  // 한 바퀴를 한꺼번에 (소리 크기 재기·확인용: OfflineAudioContext)
  function renderAll(a, out, id) { const s = SONGS[id], tr = track(a, out, s), ch = 60 / s.bpm / 4; for (const e of events(s)) tr.hit(e, 0.05 + e.s * ch); }

  // ---------- 연주기: 0.4초 앞까지만 미리 넣어 두고 이어 간다 ----------
  function player(getCtx) {
    let a, out, cur = null, timer = 0, vol = 0.5;
    const AHEAD = 0.4;
    function tick() {
      if (!cur || a.state !== 'running') return;
      const { ev, ch, end } = cur;
      if (cur.t0 + cur.loop * end * ch + ev[cur.i].s * ch < a.currentTime - 0.3) start(cur.id); // 오래 멈췄다 오면 처음부터
      for (;;) {
        const t = cur.t0 + cur.loop * end * ch + ev[cur.i].s * ch;
        if (t > a.currentTime + AHEAD) return;
        cur.tr.hit(ev[cur.i], Math.max(t, a.currentTime));
        if (++cur.i >= ev.length) { cur.i = 0; cur.loop++; }
      }
    }
    function end() { if (!cur) return; const b = cur.tr.bus, t = a.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + 0.25); setTimeout(() => b.disconnect(), 700); cur = null; }
    function start(id) {
      end(); const s = SONGS[id];
      cur = { id, tr: track(a, out, s), ev: events(s), ch: 60 / s.bpm / 4, end: s.bars * 16, t0: a.currentTime + 0.1, i: 0, loop: 0 };
    }
    return {
      get now() { return cur ? cur.id : ''; },
      get heard() { return !!cur && a.state === 'running'; },
      play(id) {
        if (!SONGS[id]) return this.stop();
        a = a || getCtx(); if (!a) return;
        if (!out) { const lim = a.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; out = a.createGain(); out.gain.value = vol; out.connect(lim); lim.connect(a.destination); }
        if (a.state !== 'running') a.resume();
        if (cur && cur.id === id) return;
        start(id); clearInterval(timer); timer = setInterval(tick, 80);
      },
      stop() { end(); clearInterval(timer); timer = 0; },
      volume(v) { vol = v; if (out) out.gain.setTargetAtTime(v, a.currentTime, 0.03); }, // 0~1
    };
  }

  const GymBgm = { SONGS, VOICES, events, renderAll, player };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymBgm;
  else self.GymBgm = GymBgm;
})();
