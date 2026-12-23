// 짐랭크 체육관 방 그림(SVG): 벽 배경 6개 + 바닥 타일 6개. 이름·값은 gym-logic.js, 여기는 그림만.
// 쓰는 법: GymRoom.svg(방 크기, 배경 id, 타일 id) → <svg class="room"> 글자 (상점 작은 그림도 같은 함수)
// 네 번째 값이 true 면 진짜 체육관: 벽 옆 한 줄(-1 칸)과 벽 사이 틈(GAP)까지 바닥을 넓히고 왼쪽 벽에 입구를 낸다
(function () {
  const W = 96, WALL = 1.7 * W; // gym-world.js 와 같은 칸 크기·벽 높이
  const WW = 0.9 * W, WH = 0.72 * W; // 창문 크기
  let uid = 0;

  const grad = (id, a, b, more = '') => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>${more}`;
  const r = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
  const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`;

  // 창밖 풍경: 가로 86 x 세로 69 안에 그린다 (u = 이 그림만의 id 앞글자)
  const VIEW = {
    day: u => r(0, 0, 87, 70, `url(#${u}sky)`) + `<g fill="#fff" opacity=".75"><ellipse cx="26" cy="24" rx="14" ry="5"/><ellipse cx="34" cy="20" rx="9" ry="5"/><ellipse cx="64" cy="42" rx="12" ry="4"/></g>`,
    brick: u => r(0, 0, 87, 70, `url(#${u}sky)`) + c(58, 46, 11, '#fff1b8') + `<path d="M0 70V52h9v-8h10v12h8V40h12v16h9V48h11v10h9V44h10v12h9v14z" fill="#5a3350"/>`,
    night: u => r(0, 0, 87, 70, `url(#${u}sky)`) + c(68, 14, 6, '#fff6cf') + `<path d="M0 70V36h13v-9h12v18h9V21h14v24h8V32h13v10h9V28h9v42z" fill="#0d0b2b"/><g fill="#ffd76a">${[[4, 42], [9, 50], [17, 33], [17, 43], [38, 28], [43, 36], [38, 46], [60, 38], [64, 48], [80, 34], [82, 46]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2.6" height="3.6"/>`).join('')}</g><g fill="#46e6ff"><rect x="21" y="38" width="2.6" height="3.6"/><rect x="43" y="46" width="2.6" height="3.6"/><rect x="73" y="50" width="2.6" height="3.6"/></g>`,
    beach: u => r(0, 0, 87, 70, `url(#${u}sky)`) + c(66, 16, 8, '#fff3a6') + r(0, 34, 87, 22, '#1fa8d8') + `<path d="M0 40q11-4 22 0t22 0 22 0 22 0M0 48q11-4 22 0t22 0 22 0 22 0" stroke="#bdf0ff" stroke-width="1.6" fill="none"/><path d="M28 34l0-15 11 15z" fill="#fff"/><path d="M22 35h20l-4 5H26z" fill="#e8574a"/><path d="M0 58q26-8 50-2t37-2v16H0z" fill="#f6dca0"/>`,
    forest: u => r(0, 0, 87, 70, `url(#${u}sky)`) + `<path d="M0 46q20-16 42-6t45-8v38H0z" fill="#8cc98a"/>${[[10, 62, 1], [28, 66, 1.25], [50, 62, .95], [70, 67, 1.35]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-1.6" y="-6" width="3.2" height="10" fill="#6b4526"/><path d="M0-36L9-20H5l7 14H-12l7-14h-4z" fill="#2f7d46"/></g>`).join('')}`,
    space: u => r(0, 0, 87, 70, `url(#${u}sky)`) + [[8, 10, 1], [20, 30, .8], [33, 12, 1.2], [46, 56, .9], [14, 54, 1.1], [74, 60, 1], [80, 10, .8], [40, 34, .7], [60, 8, 1]].map(([x, y, q]) => c(x, y, q, '#fff')).join('') + c(60, 36, 14, '#e78a4e') + `<path d="M47 32q13 6 26-1M47 41q13 5 26-1" stroke="#b8582c" stroke-width="2.6" fill="none"/><ellipse cx="60" cy="36" rx="23" ry="5" fill="none" stroke="#ffd9a0" stroke-width="2.4" transform="rotate(-16 60 36)"/>`,
  };

  VIEW.day = VIEW.night; // 프리미엄 짐은 해 질 녘 도시

  // 벽: l·r = 왼쪽·오른쪽 벽 색(위, 아래), pat = 벽 무늬(너비, 높이, 그림), frame = 창틀, trim = 위 테두리, skirt = 걸레받이, sign = 간판 글자
  const WALLS = {
    day: { l: ['#1f1e24', '#38353b'], r: ['#29272d', '#46424a'], sky: ['#1c2346', '#d98246'], frame: '#5a545c', trim: '#ffb347', skirt: '#17161a', sign: '#ffc36b', glow: '#ff8a1f', mir: ['#37353d', '#8f8994', '#5f5862'],
      pat: [56, 200, `<path d="M.8 0V200" stroke="#000" stroke-opacity=".35" stroke-width="1.6"/><path d="M2.6 0V200" stroke="#fff" stroke-opacity=".06" stroke-width="1.4"/>`] },
    brick: { l: ['#a14f37', '#b8604a'], r: ['#b9614a', '#cc7459'], sky: ['#ff8e5e', '#ffd08a'], frame: '#3b2a26', trim: '#5d3a2e', skirt: '#3b2a26', sign: '#fff0d2', mir: ['#8c98a8', '#dfe7ef', '#3b2a26'],
      pat: [40, 24, `<path d="M0 .8H40M0 12.8H40M10 0V12M30 12V24" stroke="#f1d3bd" stroke-opacity=".5" stroke-width="1.6"/>${r(11, 2, 28, 10, '#000', 'opacity=".07"')}${r(0, 14, 29, 9, '#fff', 'opacity=".06"')}`] },
    night: { l: ['#1b1545', '#2b1f63'], r: ['#241a59', '#39277a'], sky: ['#2a1766', '#b0469c'], frame: '#46e6ff', trim: '#ff4fd0', skirt: '#46e6ff', sign: '#ff7be0', glow: '#ff4fd0', mir: ['#2d2a6e', '#6a63c9', '#8f6bff'],
      pat: [48, 48, `<path d="M0 47.5H48M47.5 0V48" stroke="#7d6bff" stroke-opacity=".28" stroke-width="1.4"/>`] },
    beach: { l: ['#bfeaf0', '#e8f8f5'], r: ['#d6f3f3', '#fbfdf6'], sky: ['#59c7f5', '#d3f5ff'], frame: '#ffffff', trim: '#d9a766', skirt: '#d9a766', sign: '#ff7a59', mir: ['#a9d7de', '#f3feff', '#d9a766'],
      pat: [24, 60, r(0, 0, 12, 60, '#fff', 'opacity=".35"')] },
    forest: { l: ['#8a5a34', '#a06d42'], r: ['#a3703f', '#b98450'], sky: ['#a8dcff', '#e9f8e6'], frame: '#5a3a20', trim: '#5a3a20', skirt: '#4a2f1a', sign: '#fff2cf', mir: ['#93a89a', '#e7f1e8', '#5a3a20'],
      pat: [90, 22, `<path d="M0 21H90" stroke="#4a2c14" stroke-opacity=".6" stroke-width="2"/><path d="M0 2H90" stroke="#ffe2b0" stroke-opacity=".28" stroke-width="2"/><path d="M8 10q20-4 40 0t38-2M20 15q14 3 30 0" stroke="#4a2c14" stroke-opacity=".28" fill="none"/>`] },
    space: { l: ['#3a4258', '#566079'], r: ['#4a536c', '#6b7690'], sky: ['#04061a', '#1a1550'], frame: '#c7d2e8', trim: '#7ee7ff', skirt: '#262c3d', sign: '#9ff0ff', glow: '#3ad4ff', mir: ['#39435c', '#8fa3c4', '#c7d2e8'],
      pat: [64, 52, `<path d="M0 .8H64M.8 0V52" stroke="#1e2433" stroke-opacity=".7" stroke-width="1.6"/><path d="M0 2.6H64M2.6 0V52" stroke="#fff" stroke-opacity=".12" stroke-width="1.4"/>${c(7, 8, 1.4, '#20273a')}${c(58, 8, 1.4, '#20273a')}${c(7, 45, 1.4, '#20273a')}${c(58, 45, 1.4, '#20273a')}`] },
  };

  // 조명: led = 벽 위 띠 조명(왼쪽 벽, 오른쪽 벽), lamp = 벽·바닥을 비추는 불빛 색, k = 불빛 세기
  const LIGHT = {
    day: { led: ['#ffb347', '#ffb347'], lamp: '#ffcf87', k: 1 }, brick: { lamp: '#ffd9a0', k: .8 }, forest: { lamp: '#fff0c0', k: .7 }, beach: { lamp: '#ffffff', k: .5 },
    night: { led: ['#2ee6ff', '#ff4fd0'], lamp: '#a98bff', k: .9 }, space: { led: ['#7ee7ff', '#7ee7ff'], lamp: '#b8ecff', k: .7 },
  };
  const ends = (id, color, a) => `<radialGradient id="${id}"${a.at || ''}><stop offset="0" stop-color="${color}" stop-opacity="${a.o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

  // 바닥: pat = 칸 좌표(칸 하나 = 100x100)로 그린 무늬, side = 앞쪽 두께 색(왼쪽, 오른쪽)
  const FLOORS = {
    rubber: { side: ['#2a282d', '#1e1c20'], flat: `${r(0, 0, 22, 22, '#57555c')}${c(4, 6, 1.3, '#7d7a82')}${c(15, 3, 1, '#403e44')}${c(11, 14, 1.2, '#d08a3e')}${c(19, 17, 1, '#7d7a82')}${c(6, 19, 1, '#403e44')}` },
    wood: { side: ['#8a5a30', '#6f4724'], pat: [200, 100, `${r(0, 0, 200, 100, '#c98f56')}${r(0, 0, 200, 25, '#d39b62')}${r(0, 50, 200, 25, '#bd834b')}<path d="M0 0H200M0 25H200M0 50H200M0 75H200M60 0V25M150 25V50M30 50V75M110 75V100" stroke="#7a4c25" stroke-width="2"/><path d="M8 12q40-6 48 0M70 14q50 5 120 0M10 38q60 6 130 0M44 62q60-6 140 0M6 88q50 5 96 0" stroke="#9a6534" stroke-width="1.4" fill="none" opacity=".7"/>`] },
    marble: { side: ['#8f96a5', '#767d8c'], pat: [200, 200, `${r(0, 0, 200, 200, '#f1f3f7')}${r(0, 0, 100, 100, '#59616f')}${r(100, 100, 100, 100, '#59616f')}<path d="M10 80Q40 50 92 34M110 190Q150 160 192 120" stroke="#8b94a4" stroke-width="2" fill="none"/><path d="M110 20Q140 50 190 60M8 130Q60 150 90 190" stroke="#c3c9d4" stroke-width="3" fill="none"/><path d="M0 0H200M0 100H200M0 0V200M100 0V200" stroke="#aab1be" stroke-width="2"/>`] },
    track: { side: ['#8c2f22', '#70241a'], pat: [200, 100, `${r(0, 0, 200, 100, '#c4513c')}${[[12, 22], [40, 70], [66, 34], [90, 84], [118, 18], [140, 60], [166, 32], [188, 78], [24, 48], [104, 52], [152, 88]].map(([x, y]) => c(x, y, 2.2, '#e07a62')).join('')}${[[30, 14], [76, 60], [130, 40], [176, 56], [56, 88]].map(([x, y]) => c(x, y, 2, '#9c3a29')).join('')}${r(0, 0, 200, 6, '#fff', 'opacity=".9"')}`] },
    grass: { side: ['#6b4a2b', '#573b21'], pat: [200, 200, `${r(0, 0, 200, 200, '#5cb85a')}${r(0, 0, 100, 200, '#6cc768')}<path d="${[[14, 30], [52, 14], [80, 62], [30, 90], [64, 120], [18, 150], [88, 170], [120, 24], [160, 50], [186, 14], [134, 96], [176, 120], [116, 150], [152, 182], [190, 176]].map(([x, y]) => `M${x} ${y}l-4-10M${x} ${y}l1-13M${x} ${y}l6-9`).join('')}" stroke="#3b9142" stroke-width="2.4" stroke-linecap="round"/>${c(44, 50, 4, '#fff')}${c(44, 50, 1.8, '#ffd54a')}${c(150, 140, 4, '#fff')}${c(150, 140, 1.8, '#ffd54a')}`] },
    neon: { side: ['#1a1240', '#120c30'], pat: [100, 100, `${r(0, 0, 100, 100, '#17123a')}${r(8, 8, 84, 84, '#211a52')}<path d="M0 0H100M0 0V100" stroke="#2ee6ff" stroke-width="9" opacity=".25"/><path d="M0 0H100M0 0V100" stroke="#5ff0ff" stroke-width="3.4"/>${c(50, 50, 5, '#ff4fd0', 'opacity=".8"')}`] },
  };

  // 입구: 활짝 열린 유리문 + 위에 '입구' 간판. 왼쪽 벽 좌표(왼쪽 끝에서 오른쪽으로 x, 바닥이 0)로 그린다
  const GAP = 0.4, DOOR_Y = 4; // 벽 옆 칸에서 운동해도 벽에 안 붙게 띄운 틈(칸) / gym-logic.js 의 DOOR 와 같은 자리
  const DW = 0.6 * W, DH = 1.16 * W;
  function doorway(u, w, view, mid) {
    const DX = mid * W / 2 - DW / 2;
    const sg = w.glow || '#2f6ff0', cx = DX + DW / 2, leaf = 0.15 * W;
    const glass = x => r(x, -DH, leaf, DH, '#bfe4ff', 'opacity=".5"') + `<rect x="${x}" y="${-DH}" width="${leaf}" height="${DH}" fill="none" stroke="${w.frame}" stroke-width="3"/>` + r(x + leaf / 2 - 1.5, -DH * 0.55, 3, 22, '#39414f');
    return `<svg x="${DX}" y="${-DH}" width="${DW}" height="${DH}" viewBox="14 0 ${DW * 70 / DH} 70" preserveAspectRatio="none">${view(u)}</svg>
      ${r(DX, -DH, DW, DH, '#fff', 'opacity=".28"')}${glass(DX)}${glass(DX + DW - leaf)}
      <path d="M${DX} 0V${-DH}H${DX + DW}V0" fill="none" stroke="${w.frame}" stroke-width="8"/><path d="M${DX - 4} 0V${-DH - 4}H${DX + DW + 4}V0" fill="none" stroke="#1c2233" stroke-opacity=".45" stroke-width="2"/>
      <rect x="${cx - 0.27 * W}" y="${-DH - 0.36 * W}" width="${0.54 * W}" height="${0.27 * W}" rx="6" fill="#141a2c" stroke="${sg}" stroke-width="3"/>
      <text x="${cx}" y="${-DH - 0.15 * W}" text-anchor="middle" font-family="Black Han Sans, sans-serif" font-size="${0.2 * W}" fill="#fff">입구</text>`;
  }

  function svg(inner, bg, floor, real) {
    const g = real ? 1 + GAP : 0, n = inner + g, mid = n - g - DOOR_Y - 0.5; // mid: 왼쪽 벽에서 문 가운데
    const u = 'rm' + (++uid) + '-', w = WALLS[bg] || WALLS.day, f = FLOORS[floor] || FLOORS.rubber, view = VIEW[WALLS[bg] ? bg : 'day'];
    const top = [0, -W / 4], right = [n * W / 2, n * W / 4 - W / 4], bottom = [0, n * W / 2 - W / 4], left = [-n * W / 2, n * W / 4 - W / 4];
    const L = left[0] - 4, T = top[1] - WALL - 4, Wd = n * W + 8, Hd = bottom[1] + 18 - T, half = n * W / 2;
    const p = a => a.map(v => v.join(',')).join(' '), up = (v, h) => [v[0], v[1] - h];
    const wl = [left, top, up(top, WALL), up(left, WALL)], wr = [top, right, up(right, WALL), up(top, WALL)];
    const wins = [];
    // 창문 자리(왼쪽 끝에서 몇 칸): 문이 있으면 문 왼쪽·오른쪽에 들어가는 만큼 고르게
    const spots = [], fill = (a, b) => { const k = Math.floor((b - a + 0.4) / 2.2), s = a + (b - a - k * 2.2 + 0.4) / 2; for (let i = 0; i < k; i++) spots.push(s + i * 2.2); };
    if (real) { fill(0.25, mid - 0.9); fill(mid + 0.9, n - 0.25); } else for (let t = 0.7; t + 1 < n - 0.3; t += 2.2) spots.push(t);
    for (const t of spots) wins.push(`<svg x="${t * W / 2}" y="${-WALL + 0.32 * W}" width="${WW}" height="${WH}" viewBox="0 0 86 69" preserveAspectRatio="none">${view(u)}</svg>
      <rect x="${t * W / 2}" y="${-WALL + 0.32 * W}" width="${WW}" height="${WH}" rx="4" fill="none" stroke="${w.frame}" stroke-width="6"/><line x1="${t * W / 2 + WW / 2}" y1="${-WALL + 0.32 * W}" x2="${t * W / 2 + WW / 2}" y2="${-WALL + 0.32 * W + WH}" stroke="${w.frame}" stroke-width="4"/>`);
    // 흐림 필터 없이 그라데이션만 써서 휴대폰에서도 가볍게
    const g3 = LIGHT[bg] || LIGHT.day, wash = [.18, .5, .82].map(t => r(t * half - 48, -WALL, 96, WALL, `url(#${u}ws)`)).join('');
    const shade = (id, x, y, dx) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${x + dx * 26.9}" y2="${y + 53.8}"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>`;
    const strip = (a, b, dx) => p([a, b, [b[0] + dx * 67, b[1] + 33.6], [a[0] + dx * 67, a[1] + 33.6]]);
    const pools = [[.28, .28], [.72, .28], [.28, .72], [.72, .72]].map(([x, y]) => `<ellipse cx="${(x - y) * half}" cy="${(x + y) * half / 2 - W / 4}" rx="${n * W * .22}" ry="${n * W * .11}" fill="url(#${u}pl)"/>`).join('');
    const led = (a, b, color) => [[26, .1], [15, .2], [8, .45]].map(([w, o]) => `<path d="M${a}L${b}" stroke="${color}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`).join('') + `<path d="M${a}L${b}" stroke="#fff6e0" stroke-width="2.4"/>`;
    const mirW = Math.min(half - 0.6 * W, 2.6 * W), sg = `x="${half - 0.35 * W}" y="${-WALL + 0.62 * W}" text-anchor="end" font-family="Black Han Sans, sans-serif" font-size="${0.34 * W}"`;
    const wallG = (o, k, inner, over) => `<g transform="matrix(1,${k},0,1,${o[0]},${o[1]})">${w.pat ? r(0, -WALL, half, WALL, `url(#${u}wp)`) : ''}${inner}${r(0, -12, half, 12, w.skirt)}${over || ''}</g>`;
    const room = [top, right, bottom, left];
    return `<svg class="room" style="left:${L}px;top:${T - g * W / 2}px;width:${Wd}px;height:${Hd}px" viewBox="${L} ${T} ${Wd} ${Hd}" aria-hidden="true">
      <defs>${grad(u + 'wl', ...w.l)}${grad(u + 'wr', ...w.r)}${grad(u + 'sky', ...w.sky)}
        ${w.pat ? `<pattern id="${u}wp" width="${w.pat[0]}" height="${w.pat[1]}" patternUnits="userSpaceOnUse">${w.pat[2]}</pattern>` : ''}
        ${f.flat ? `<pattern id="${u}fl" width="22" height="22" patternUnits="userSpaceOnUse">${f.flat}</pattern>`
          : `<pattern id="${u}fl" width="${f.pat[0]}" height="${f.pat[1]}" patternUnits="userSpaceOnUse" patternTransform="matrix(${W / 200},${W / 400},${-W / 200},${W / 400},0,${-W / 4 + g * W / 2})">${f.pat[2]}</pattern>`}
        <radialGradient id="${u}lit" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient>
        <linearGradient id="${u}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w.mir[1]}" stop-opacity=".9"/><stop offset=".45" stop-color="${w.mir[0]}"/><stop offset=".5" stop-color="${w.mir[1]}"/><stop offset=".56" stop-color="${w.mir[0]}"/><stop offset="1" stop-color="${w.mir[1]}" stop-opacity=".9"/></linearGradient>
        ${ends(u + 'ws', g3.lamp, { o: .5 * g3.k, at: ' cx=".5" cy="0" r=".5" gradientTransform="scale(1 1.7)"' })}${ends(u + 'pl', g3.lamp, { o: .42 * g3.k })}${shade(u + 'sl', ...left, 1)}${shade(u + 'sr', ...top, -1)}
      </defs>
      <polygon points="${p(wl)}" fill="url(#${u}wl)"/><polygon points="${p(wr)}" fill="url(#${u}wr)"/>
      ${wallG(left, -0.5, wins.join('') + wash, real && doorway(u, w, view, mid))}
      ${wallG(top, 0.5, `<rect x="${0.5 * W}" y="${-WALL + 0.24 * W}" width="${mirW}" height="${1.2 * W}" rx="6" fill="url(#${u}mir)" stroke="${w.mir[2]}" stroke-width="5"/>
        ${n < 5 ? '' : `${w.glow ? `<text ${sg} fill="none" stroke="${w.glow}" stroke-width="9" opacity=".35">GYMRANK</text>` : ''}<text ${sg} fill="${w.sign}" ${w.glow ? '' : `stroke="#000" stroke-opacity=".18" stroke-width="1"`}>GYMRANK</text>`}${wash}`)}
      <polyline points="${p([up(left, WALL), up(top, WALL), up(right, WALL)])}" fill="none" stroke="${w.trim}" stroke-width="5" stroke-linejoin="round"/>${g3.led ? led(up(left, WALL), up(top, WALL), g3.led[0]) + led(up(top, WALL), up(right, WALL), g3.led[1]) : ''}
      <line x1="0" y1="${top[1]}" x2="0" y2="${top[1] - WALL}" stroke="${w.trim}" stroke-width="2" opacity=".7"/>
      <polygon points="${p([left, bottom, [bottom[0], bottom[1] + 14], [left[0], left[1] + 14]])}" fill="${f.side[0]}"/>
      <polygon points="${p([bottom, right, [right[0], right[1] + 14], [bottom[0], bottom[1] + 14]])}" fill="${f.side[1]}"/>
      <polygon points="${p(room)}" fill="url(#${u}fl)"/><polygon points="${p(room)}" fill="url(#${u}lit)"/>
      ${pools}<polygon points="${strip(left, top, 1)}" fill="url(#${u}sl)"/><polygon points="${strip(top, right, -1)}" fill="url(#${u}sr)"/>
      ${real ? mat(g) : ''}
    </svg>`;
  }

  // 문 앞 발판
  function mat(g) {
    const x = g - 0.5, y = g + DOOR_Y + 0.5, at = (x, y) => `${(x - y) * W / 2},${(x + y) * W / 4 - W / 4}`;
    const sq = k => [at(x - k, y - k), at(x + k, y - k), at(x + k, y + k), at(x - k, y + k)].join(' ');
    return `<polygon points="${sq(0.4)}" fill="#1f2638"/><polygon points="${sq(0.32)}" fill="none" stroke="#ffd34d" stroke-width="2.5"/>`;
  }

  self.GymRoom = { svg, GAP, WALLS: Object.keys(WALLS), FLOORS: Object.keys(FLOORS) };
})();
