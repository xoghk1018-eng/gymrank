// 짐랭크 3D 캐릭터 (2026-12-19). 앱 안에서 실시간으로 그린다.
// 같은 날 "퀄리티 올려 줘" → 2등신, 그다음 "체형은 내 정보와 비슷하게, 실제 사람 비율, 얼굴 퀄리티·얼굴형·머리 스타일 더, 성별도"
// → 실제 사람 비율(약 6등신)로 다시 만듦. 몸은 성별·키·체중·체지방·3대 무게를 따르고, 얼굴은 부위별로 고른다.
// 좌표는 블렌더처럼 z가 위, 캐릭터 앞 = -y. 장면에 넣을 때 world 묶음이 three.js(y가 위)로 바꿔 준다.
// 쓰는 법: Char3D.createView(canvas, 'iso'|'orbit'|'splash'|'snap') → view.set({look,rank,shape}) → view.pose(동작, t) → view.render()
import {
  WebGLRenderer, Scene, Group, Mesh, SphereGeometry, CylinderGeometry, BoxGeometry, ConeGeometry, CircleGeometry,
  TorusGeometry, LatheGeometry, PlaneGeometry, TubeGeometry, ShapeGeometry, BufferGeometry, Float32BufferAttribute,
  CatmullRomCurve3, Shape, Raycaster, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, ShadowMaterial,
  HemisphereLight, DirectionalLight, OrthographicCamera, PerspectiveCamera, PMREMGenerator, Texture,
  Vector2, Vector3, Matrix4, Euler, DoubleSide, ACESFilmicToneMapping, PCFSoftShadowMap, RoomEnvironment,
} from './vendor/three-lite.js';

// ---------- 몸 치수 (키 175cm = 1배일 때, 몸 기준점 = 가슴 가운데) ----------
const DUMB = ['curl', 'raise', 'lunge'];            // 덤벨을 드는 동작
const UA = 0.48, FA = 0.48, TH = 0.55, SH = 0.55;   // 위팔, 아래팔, 허벅지, 정강이
const HIP = [0.16, 0, -0.5], STAND = 1.6;           // 엉덩이 관절, 서 있을 때 가슴 높이
const SHOULDER_Z = 0.3, NECK = 0.42, HEAD_UP = 0.24; // 어깨 관절 높이, 목(머리 도는 점), 목 → 머리 가운데
const HW = 0.16, HD = 0.185, HH = 0.205;            // 머리 반폭·반깊이·반높이
const K = 0.55;                                     // 체육관에서 캐릭터 크기 (블렌더 make_gym_anim.py 와 같음)
const RANKS = ['#2f9e44', '#f0b400', '#1f4fd1', '#d92b1b', '#1d1e22'];
const V = (x, y, z) => new Vector3(x, y, z);
const ZUP = V(0, 0, 1), FRONT = V(0, -1, 0);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, t) => { const x = clamp((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

// ---------- 모양 도구 ----------
function lathe(pts, seg = 32, open = false) {
  const p = pts.map(([r, z]) => new Vector2(r, z));
  if (!open) { p.unshift(new Vector2(0.001, pts[0][1])); p.push(new Vector2(0.001, pts[pts.length - 1][1])); }
  return new LatheGeometry(p, seg).rotateX(Math.PI / 2);
}
const G = {
  sphere: new SphereGeometry(1, 40, 28),
  cylC: new CylinderGeometry(1, 1, 1, 28).rotateX(Math.PI / 2),
  cylX: new CylinderGeometry(1, 1, 1, 32).rotateZ(Math.PI / 2),
  hexX: new CylinderGeometry(1, 1, 1, 6).rotateZ(Math.PI / 2),
  box: new BoxGeometry(1, 1, 1),
  cone: new ConeGeometry(1, 1, 14).rotateX(Math.PI / 2),
  ring: new TorusGeometry(1, 0.13, 10, 36),          // 구멍이 z 방향 (소매·바짓단·손목 밴드)
  tube: lathe([[1, -0.5], [1, 0.5]], 36, true),       // 옷 통 (뚜껑 없음)
};
// 팔다리 옆모습 (반지름 비율, 길이 -0.5 ~ 0.5): 알통·종아리 굴곡
const LIMB = {
  ua: lathe([[0.9, -0.5], [1, -0.3], [1, -0.06], [0.86, 0.24], [0.8, 0.5]]),
  fa: lathe([[0.92, -0.5], [1, -0.3], [0.86, 0.05], [0.7, 0.38], [0.66, 0.5]]),
  th: lathe([[1, -0.5], [0.97, -0.2], [0.84, 0.2], [0.72, 0.5]]),
  sh: lathe([[0.98, -0.5], [1, -0.3], [1, -0.16], [0.82, 0.14], [0.62, 0.4], [0.58, 0.5]]),
};
// 몸통: 높이마다 (z, 반폭 a, 반깊이 b, 앞뒤 밀기 y, 모서리 p) 고리를 이어 붙인 매끈한 덩어리. 위·아래는 닫힘.
function loft(rings, n = 48) {
  const pos = [], idx = [];
  for (const [z, a, b, y0 = 0, p = 2] of rings) {
    for (let j = 0; j < n; j++) {
      const t = (j / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      pos.push(a * Math.sign(c) * Math.abs(c) ** (2 / p), y0 + b * Math.sign(s) * Math.abs(s) ** (2 / p), z);
    }
  }
  const R = rings.length, bot = R * n, top = bot + 1;
  pos.push(0, rings[0][3] || 0, rings[0][0] - 0.02, 0, rings[R - 1][3] || 0, rings[R - 1][0] + 0.01);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < n; j++) {
    const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n;
    idx.push(a, b, c, b, d, c);
  }
  for (let j = 0; j < n; j++) {
    idx.push(bot, (j + 1) % n, j);
    idx.push(top, (R - 1) * n + j, (R - 1) * n + (j + 1) % n);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const mat = (hex, rough = 0.6, metal = 0, extra = {}) => new MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, ...extra });
const phys = (hex, rough, extra = {}) => new MeshPhysicalMaterial({ color: hex, roughness: rough, ...extra });
const cloth = hex => phys(hex, 0.82, { sheen: 0.4, sheenRoughness: 0.6, sheenColor: 0xffffff, side: DoubleSide });
function mesh(geo, m, loc = [0, 0, 0], scale = [1, 1, 1], parent) {
  const o = new Mesh(geo, m);
  o.position.set(...loc); o.scale.set(...scale);
  if (parent) parent.add(o);
  return o;
}
const sph = (r, m, loc, s = [1, 1, 1], p) => mesh(G.sphere, m, loc, [r * s[0], r * s[1], r * s[2]], p);
// 원판·덤벨에 적는 무게: 5kg 단위. 기구 단계(1~5)를 알면 GEAR_KG, 모르면(로딩·꾸미기) 운동마다 LIFT_KG
const GEAR_KG = [5, 10, 15, 20, 25];
const LIFT_KG = { deadlift: 25, squat: 20, bench: 20, row: 15, press: 10, curl: 10, lunge: 15, raise: 5 };
const kgTex = {}; // 글자 그림은 숫자마다 한 장만 만든다
function kgPic(kg, hex) { // 원판은 가운데 봉을 비켜 위에 숫자, 아래에 KG. 덤벨(hex)은 가운데에
  const id = kg + (hex ? 'h' : ''); if (kgTex[id]) return kgTex[id];
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = 'rgba(0,0,0,.55)'; x.fillStyle = '#fff';
  const put = (t, px, y) => { x.font = `900 ${px}px Arial,sans-serif`; x.lineWidth = px * 0.09; x.strokeText(t, 128, y); x.fillText(t, 128, y); };
  if (hex) { put(kg, 128, 106); put('KG', 54, 190); } else { put(kg, 88, 60); put('KG', 56, 198); }
  const t = new Texture(c); t.anisotropy = 4; t.needsUpdate = true; return (kgTex[id] = t);
}
const cylX = (r, len, m, loc, p, geo = G.cylX) => mesh(geo, m, loc, [len, r, r], p);
const box = (size, m, loc, p) => mesh(G.box, m, loc, size, p);
const vecs = pts => pts.map(p => V(...p));
// 둥근 사각형(p 클수록 각짐) 둘레 점 (x, z 평면)
const superRing = (rx, rz, p = 2, n = 28) => Array.from({ length: n }, (_, i) => {
  const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
  return [rx * Math.sign(c) * Math.abs(c) ** (2 / p), 0, rz * Math.sign(s) * Math.abs(s) ** (2 / p)];
});
const shapeOf = pts => { const sh = new Shape(); pts.forEach(([x, , z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z))); return sh; };

// ---------- 머리 (얼굴형) ----------
const FACE = {
  oval: { jaw: 0.88, chin: 0.52, cheek: 1.0, len: 1.0, sq: 0 },
  round: { jaw: 0.96, chin: 0.66, cheek: 1.05, len: 0.92, sq: 0 },
  vline: { jaw: 0.78, chin: 0.3, cheek: 0.98, len: 1.07, sq: 0 },
  square: { jaw: 1.0, chin: 0.76, cheek: 1.0, len: 1.0, sq: 1 },
  chubby: { jaw: 1.0, chin: 0.66, cheek: 1.14, len: 0.95, sq: 0 },
};
// 단위 공 위의 방향 (x, y, z) → 얼굴형대로 바뀐 머리 겉면의 점
function headShape(shape, fat, fem) {
  const F = FACE[shape] || FACE.oval, f = Math.max(0, fat), soft = fem ? 0.94 : 1;
  return (x, y, z) => {
    const t = clamp((0.15 - z) / 1.15, 0, 1);                   // 0 = 광대 위, 1 = 턱 끝
    const cheek = 1 + (F.cheek - 1 + 0.07 * f) * Math.sin(Math.PI * clamp(t / 0.65, 0, 1));
    let wf = lerp(1, (F.jaw + 0.05 * f) * soft, smooth(0.25, 0.72, t));
    wf = lerp(wf, (F.chin + 0.06 * f) * soft, smooth(0.72, 1, t));
    x *= wf * cheek;
    if (y < 0) { y *= 0.93; if (t > 0.6) y -= 0.07 * smooth(0.6, 1, t) * Math.min(1, -y * 3); } // 납작한 얼굴 앞 + 턱 끝
    else y *= 1 + 0.07 * smooth(-0.75, -0.3, z);                // 뒤통수
    if (z < 0) z *= F.len;
    if (F.sq && z < -0.7) z = -0.7 + (z + 0.7) * 0.5;            // 각진 턱: 아래가 평평
    return [x * HW, y * HD, z * HH];
  };
}
function headGeo(fn) {
  const g = new SphereGeometry(1, 72, 54).rotateX(Math.PI / 2), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) P.setXYZ(i, ...fn(P.getX(i), P.getY(i), P.getZ(i)));
  g.computeVertexNormals();
  return g;
}
const RC = new Raycaster();
// 머리 겉면의 점과 바깥 방향: side 0 = 앞에서 본 (a=x, z) 자리, side ±1 = 그쪽 옆에서 본 (a=y, z) 자리
function surf(probe, a, z, side = 0) {
  const o = side ? V(side, a, z) : V(a, -1, z), d = side ? V(-side, 0, 0) : V(0, 1, 0);
  RC.set(o, d);
  const hit = RC.intersectObject(probe, false)[0];
  return hit ? { p: hit.point.clone(), n: hit.face.normal.clone().normalize() } : { p: side ? V(side * HW, a, z) : V(a, -HD, z), n: side ? V(side, 0, 0) : FRONT.clone() };
}
// 겉면에 붙이는 묶음: 바깥 방향이 -y가 되게 돌림
function stick(parent, s, out = 0) {
  const g = new Group(); parent.add(g);
  g.position.copy(s.p).addScaledVector(s.n, out);
  g.quaternion.setFromUnitVectors(FRONT, s.n);
  return g;
}

// 눈 모양: 반폭 w, 반높이 h, 바깥 꼬리 올림 tilt, 윗눈꺼풀이 덮는 비율 lid, 속눈썹 굵기, 눈꼬리 선 wing
const EYE = {
  round: { w: 0.03, h: 0.028, tilt: 0, lid: 0.14, lash: 0.0042 },
  big: { w: 0.036, h: 0.034, tilt: 0, lid: 0.08, lash: 0.005 },
  droopy: { w: 0.032, h: 0.026, tilt: -0.22, lid: 0.18, lash: 0.0045 },
  almond: { w: 0.034, h: 0.022, tilt: 0.12, lid: 0.22, lash: 0.0055, wing: 1 },
  sleepy: { w: 0.031, h: 0.025, tilt: -0.04, lid: 0.52, lash: 0.0045 },
  sharp: { w: 0.034, h: 0.018, tilt: 0.26, lid: 0.3, lash: 0.0058, wing: 1 },
};
// 눈썹: 안쪽(-x) → 바깥(+x) 점, 굵기
const BROW = {
  soft: [[[-0.034, 0, -0.004], [0, -0.003, 0.006], [0.034, 0, -0.003]], 0.0052],
  straight: [[[-0.034, 0, 0], [0, -0.002, 0.002], [0.034, 0, -0.001]], 0.0052],
  thick: [[[-0.035, 0, -0.003], [0, -0.003, 0.006], [0.035, 0, -0.002]], 0.0085],
  angry: [[[-0.034, 0, -0.011], [0, -0.002, 0], [0.034, 0, 0.008]], 0.0066],
  worried: [[[-0.034, 0, 0.009], [0, -0.002, 0.002], [0.034, 0, -0.008]], 0.0055],
};
// 입 선 (grin·o 는 따로 만듦)
const MOUTH = {
  smile: [[-0.028, 0, 0.005], [-0.014, -0.002, -0.006], [0, -0.003, -0.009], [0.014, -0.002, -0.006], [0.028, 0, 0.005]],
  flat: [[-0.022, 0, 0], [0, -0.002, -0.001], [0.022, 0, 0]],
  smirk: [[-0.022, 0, -0.002], [0, -0.002, -0.005], [0.016, -0.002, -0.002], [0.029, 0, 0.009]],
  cat: [[-0.026, 0, 0.005], [-0.013, -0.002, -0.006], [0, -0.002, 0.002], [0.013, -0.002, -0.006], [0.026, 0, 0.005]],
};
const DEFAULT_LOOK = {
  gender: 'male', skin: '#f0c39c', hair: 'short', hairColor: '#2a211c', upper: 'tee', lower: 'shorts', top: '#3b5bdb', bottom: '#24272d',
  faceShape: 'oval', eyes: 'round', brows: 'soft', nose: 'small', mouth: 'smile', glasses: 'none', ear: 'none', hat: 'none', hatColor: '#212529', body: 'thin',
};

// ---------- 사실적인 캐릭터 (human3d.js) ----------
// 재료(약 1MB)를 다 받으면 그때부터 진짜 사람 모습으로 바뀐다. 못 받거나 휴대폰이 느리면 이 파일의 캐릭터를 그대로 쓴다.
const LITE_KEY = 'gymrank-char-lite', LITE_MS = 3 * 864e5;   // 느려서 가벼운 캐릭터로 바꾼 때 (3일 뒤 다시 해 봄)
let H = null, hWait = null, lite = false;
try { lite = Date.now() - (+localStorage.getItem(LITE_KEY) || 0) < LITE_MS || new URLSearchParams(location.search).has('oldchar'); } catch (e) { /* 저장을 못 쓰는 브라우저 */ }
const loadH = () => hWait || (hWait = import('./human3d.js' + new URL(import.meta.url).search).then(m => (H = m)));
let SHAPES = null; // 체육관 기구 모양 (gear-shapes.js): 기구 뒤로 간 팔다리를 가리는 보이지 않는 가림판
const ready = look => lite || !!(H && H.isReady(look));
// 재료 받기. 실패해도 멈추지 않는다 (예전 캐릭터로 보임)
const prepare = look => (ready(look) ? Promise.resolve() : loadH().then(() => H.load(look)).catch(e => console.warn('새 캐릭터를 못 받았어요. 예전 캐릭터로 보여 줘요.', e)));
let frames = [];
function frame(ms) { // 체육관에서 화면 한 장마다 걸린 시간: 계속 느리면 가벼운 캐릭터로
  if (lite || !H || !(ms > 0 && ms < 1000)) return;
  frames.push(ms); if (frames.length < 150) return;
  if (H.tooSlow(frames)) { lite = true; try { localStorage.setItem(LITE_KEY, String(Date.now())); } catch (e) { /* 이번에만 */ } }
  frames = [];
}

// ---------- 캐릭터 ----------
class Mascot {
  constructor(small = false) {
    this.small = small;
    this.outer = new Group();  // 놓는 자리·크기(체육관에서 K)
    this.root = new Group();   // 키(tall) 크기
    this.outer.add(this.root);
    const M = this.M = {
      skin: mat('#f0c39c', 0.55), skinDark: mat('#c98f6a', 0.65),
      top: cloth('#3b5bdb'), bottom: cloth('#24272d'),
      hair: mat('#2a211c', 0.48, 0, { side: DoubleSide }), brow: mat('#2a211c', 0.75),
      shoe: mat('#f7f7f9', 0.45), sole: mat('#c9ced8', 0.7), cupWater: mat('#4fb4ff', 0.2), band: mat(RANKS[0], 0.4), string: mat('#f4f4f4', 0.6),
      sclera: phys('#f8f6f2', 0.3, { clearcoat: 1, clearcoatRoughness: 0.08 }),
      iris: phys('#4a2c1f', 0.3, { clearcoat: 1, clearcoatRoughness: 0.05 }), pupil: phys('#0b0b0d', 0.2, { clearcoat: 1 }),
      shine: new MeshBasicMaterial({ color: 0xffffff }), lash: mat('#1d1614', 0.6),
      lip: mat('#a8424d', 0.45), mouthIn: mat('#4b1820', 0.85), teeth: mat('#fbfaf7', 0.35), tongue: mat('#d9707a', 0.6),
      frame: mat('#1e1c22', 0.3), gold: mat('#caa24a', 0.28, 0.9),
      lens: phys('#dfe9ff', 0.05, { transparent: true, opacity: 0.16, depthWrite: false }),
      shades: phys('#0d0f14', 0.08, { metalness: 0.4, clearcoat: 1, transparent: true, opacity: 0.94 }),
      plate: mat('#2b2d31', 0.4), plate2: mat('#2b2d31', 0.4), bar: mat('#d3d6db', 0.22, 1), // 손에 드는 바벨·덤벨 (gear가 단계 색으로 바꿈)
      panel: mat('#1f4fd1', 0.4), dark: mat('#2b2d31', 0.4), chrome: mat('#d3d6db', 0.22, 1), pad: mat('#d92b1b', 0.5),
    };
    this.shape = { tall: 1, wide: 1, fat: 0, muscle: 0.2 };
    this.shx = 0.3;
    // 몸통: 바지(아래) + 윗옷(위)
    const T = this.torso = new Group(); this.root.add(T);
    this.pants = mesh(G.box, M.bottom, [0, 0, 0], [1, 1, 1], T);
    this.shirt = mesh(G.box, M.top, [0, 0, 0], [1, 1, 1], T);
    this.collar = mesh(G.ring, M.top, [0, 0.008, 0.372], [0.09, 0.09, 0.09], T);
    this.delts = [-1, 1].map(() => sph(1, M.top, [0, 0, SHOULDER_Z], [1, 1, 1], T));
    // 후드티 장식: 목 뒤 모자, 배 주머니, 끈
    const hd = this.hoodie = new Group(); T.add(hd);
    mesh(new TorusGeometry(0.11, 0.035, 12, 36), M.top, [0, 0.02, 0.37], [1, 1, 1], hd);
    sph(1, M.top, [0, 0.15, 0.33], [0.15, 0.07, 0.12], hd);
    this.pocket = sph(1, M.top, [0, 0, -0.12], [0.13, 0.018, 0.07], hd);
    this.strings = [-1, 1].map(sx => mesh(G.cylC, M.string, [sx * 0.04, 0, 0.27], [0.006, 0.006, 0.13], hd));
    // 목과 머리 (목에서 돌아감)
    const neck = this.neck = new Group(); neck.position.set(0, 0, NECK); T.add(neck);
    this.neckMesh = mesh(G.cylC, M.skin, [0, 0.008, 0], [0.06, 0.06, 0.24], neck);
    const head = this.head = new Group(); head.position.set(0, 0, HEAD_UP); neck.add(head);
    this.headMesh = mesh(G.sphere, M.skin, [0, 0, 0], [1, 1, 1], head);
    this.faceG = new Group(); head.add(this.faceG);
    this.hairG = new Group(); head.add(this.hairG);
    this.owned = { face: [], hair: [] };
    // 팔다리
    const L = this.L = {}, R = this.root;
    for (const s of ['L', 'R']) {
      L[s + 'ua'] = mesh(LIMB.ua, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'fa'] = mesh(LIMB.fa, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'th'] = mesh(LIMB.th, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'sh'] = mesh(LIMB.sh, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'sleeve'] = mesh(G.tube, M.top, [0, 0, 0], [1, 1, 1], R);
      L[s + 'sHem'] = mesh(G.ring, M.top, [0, 0, 0], [1, 1, 1], R);
      L[s + 'shorts'] = mesh(G.tube, M.bottom, [0, 0, 0], [1, 1, 1], R);
      L[s + 'pHem'] = mesh(G.ring, M.bottom, [0, 0, 0], [1, 1, 1], R);
      L[s + 'wCuff'] = mesh(G.ring, M.top, [0, 0, 0], [1, 1, 1], R);
      L[s + 'aCuff'] = mesh(G.ring, M.bottom, [0, 0, 0], [1, 1, 1], R);
      L[s + 'band'] = mesh(G.ring, M.band, [0, 0, 0], [1, 1, 1], R);
      L[s + 'elbow'] = sph(1, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'knee'] = sph(1, M.skin, [0, 0, 0], [1, 1, 1], R);
      L[s + 'hip'] = sph(1, M.bottom, [0, 0, 0], [1, 1, 1], R);
      // 손: 손바닥 + 손가락 + 엄지 (팔 방향으로 놓임)
      const h = L[s + 'hand'] = new Group(); R.add(h);
      sph(1, M.skin, [0, -0.004, 0.03], [0.04, 0.028, 0.05], h);
      sph(1, M.skin, [0, -0.012, 0.075], [0.038, 0.03, 0.034], h);
      sph(1, M.skin, [s === 'L' ? 0.03 : -0.03, -0.02, 0.035], [0.013, 0.014, 0.03], h);
      // 운동화: 밑창 + 몸통 + 발목 + 등급 색 테두리
      const f = L[s + 'foot'] = new Group(); R.add(f);
      sph(1, M.sole, [0, -0.055, -0.058], [0.058, 0.135, 0.026], f);
      sph(1, M.shoe, [0, -0.05, -0.03], [0.052, 0.12, 0.05], f);
      sph(1, M.shoe, [0, 0.02, -0.005], [0.046, 0.055, 0.055], f);
      mesh(G.ring, M.band, [0, 0.0, 0.02], [0.044, 0.05, 0.1], f).rotation.x = 0.2;
    }
    this.props();
    this.set({});
  }

  props() {
    const M = this.M, P = this.P = {};
    const bar = P.barbell = new Group(); this.root.add(bar);
    cylX(0.04, 2.9, M.bar, [0, 0, 0], bar);
    for (const sx of [-1, 1]) { cylX(0.42, 0.14, M.plate, [sx * 1.25, 0, 0], bar); cylX(0.3, 0.1, M.plate2, [sx * 1.1, 0, 0], bar); cylX(0.07, 0.06, M.chrome, [sx * 1.0, 0, 0], bar); }
    // 무게 숫자: [큰 원판 바깥면, 작은 원판 안쪽면, 덤벨 양쪽 끝]
    const note = () => new MeshStandardMaterial({ transparent: true, roughness: 0.6, depthWrite: false }), K = P.kg = [note(), note(), note()];
    const face = (m, r, x, out, p) => { const o = new Mesh(new PlaneGeometry(r * 2, r * 2), m); o.position.x = x; o.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(V(0, out, 0), V(0, 0, 1), V(out, 0, 0))); p.add(o); };
    for (const sx of [-1, 1]) { face(K[0], 0.42, sx * 1.326, sx, bar); face(K[1], 0.3, sx * 1.044, -sx, bar); }
    P.dbs = [0, 1].map(() => {
      const g = new Group(); this.root.add(g);
      cylX(0.035, 0.42, M.bar, [0, 0, 0], g);
      for (const sx of [-1, 1]) { cylX(0.14, 0.1, M.plate, [sx * 0.17, 0, 0], g, G.hexX); face(K[2], 0.115, sx * 0.225, sx, g); }
      return g;
    });
    const b = P.bench = new Group(); this.root.add(b);
    box([0.62, 2.2, 0.14], M.pad, [0, 0.15, 0.48], b);
    for (const y of [-0.7, 1.0]) { box([0.12, 0.12, 0.42], M.dark, [0, y, 0.21], b); box([0.6, 0.12, 0.06], M.dark, [0, y, 0.03], b); }
    for (const sx of [-1, 1]) box([0.08, 0.08, 1.5], M.dark, [sx * 0.72, 0.55, 0.75], b);
    // 체육관 기구에서 손발과 같이 움직이는 부품 (make_tiers.py 의 @moves 부분. 기구 그림은 -nobar 로 바뀜)
    const rod = (r, m, p) => mesh(G.cylC, m, [0, 0, 0], [r, r, 1], p);
    const mk = P.mach = {}, grp = k => { mk[k] = new Group(); this.root.add(mk[k]); return mk[k]; };
    for (const k of ['chestpress', 'shoulder']) {
      const g = grp(k);
      P[k] = [-1, 1].map(() => ({ a: rod(0.036, M.panel, g), b: rod(0.036, M.panel, g), grip: rod(0.034, M.dark, g), disc: k === 'shoulder' ? cylX(0.2, 0.07, M.plate, [0, 0, 0], g) : null }));
    }
    const lat = grp('latpull');
    P.lat = { cable: rod(0.011, M.chrome, lat), bar: cylX(0.03, 1.13, M.bar, [0, 0, 0], lat), ends: [0, 1].map(() => rod(0.033, M.dark, lat)) };
    const row = grp('rower');
    P.row = { seat: box([0.36, 0.33, 0.09], M.pad, [0, 0, 0], row), bar: cylX(0.028, 0.62, M.bar, [0, 0, 0], row), cable: rod(0.011, M.chrome, row) };
    const sled = P.sled = new Group(); grp('legpress').add(sled);
    box([0.76, 0.09, 0.65], M.panel, [0, 0, 0], sled).rotation.x = -35 * Math.PI / 180;
    cylX(0.03, 1.46, M.bar, [0, -0.05, 0.04], sled);
    for (const sx of [-1, 1]) { cylX(0.236, 0.07, M.plate, [sx * 0.6, -0.05, 0.04], sled); cylX(0.164, 0.07, M.plate2, [sx * 0.67, -0.05, 0.04], sled); }
    const bk = grp('bike');
    P.bike = [-1, 1].map(() => ({ arm: rod(0.024, M.chrome, bk), pedal: box([0.16, 0.13, 0.045], M.dark, [0, 0, 0], bk) }));
    const cup = P.cup = new Group(); this.root.add(cup); // 물컵
    mesh(G.cylC, M.sole, [0, 0, 0], [0.075, 0.075, 0.17], cup); mesh(G.cylC, M.cupWater, [0, 0, 0.083], [0.062, 0.062, 0.01], cup);
    const pu = P.pullup = new Group(); this.root.add(pu);
    cylX(0.05, 2.4, M.chrome, [0, 0, 3.3], pu);
    for (const sx of [-1, 1]) box([0.1, 0.1, 3.4], M.dark, [sx * 1.2, 0, 1.65], pu);
  }

  setKg(kg) { if (kg === this.kg) return; this.kg = kg; [[kg], [Math.max(5, kg - 5)], [kg, true]].forEach((a, i) => { const m = this.P.kg[i]; m.map = kgPic(...a); m.needsUpdate = true; }); }
  // 손에 드는 바벨·덤벨을 기구 단계(1~5)에 맞춘다: 원판, 안쪽 원판, 봉, 봉 금속, 빛남
  gear(lv, kind) {
    if (lv + kind === this.gearKey) return;
    this.gearKey = lv + kind; this.setKg(GEAR_KG[lv - 1] || 15);
    let [p, p2, b, metal, glow, panel, pad] = GEAR[lv - 1] || GEAR[2]; const M = this.M;
    if (lv === 3 && PLATES[kind]) { p = PLATES[kind]; p2 = '#f0b400'; } // 스틸은 기구마다 원판 색이 다름
    M.panel.color.set(panel); M.pad.color.set(pad);
    M.plate.color.set(p); M.plate2.color.set(p2); M.bar.color.set(b);
    M.bar.metalness = metal; M.bar.roughness = metal ? 0.22 : 0.7;
    for (const [m, c] of [[M.plate, p], [M.plate2, p2]]) { m.emissive.set(c); m.emissiveIntensity = glow; }
    [p, p2, p].forEach((c, i) => { const m = this.P.kg[i], k = m.color.set(c); m.color.set(glow || k.r * 0.21 + k.g * 0.72 + k.b * 0.07 > 0.28 ? '#0b0c10' : '#ffffff'); }); // 밝은 원판에는 검은 글씨
  }

  // look: ProfileLogic.normLook 값, rank: 0~4, shape: ProfileLogic.bodyShape 값 {tall, wide, fat, muscle}
  set({ look, rank, shape } = {}) {
    const lk = this.look = Object.assign(this.look || { ...DEFAULT_LOOK }, look || {});
    const M = this.M, fem = lk.gender === 'female';
    M.skin.color.set(lk.skin); M.skinDark.color.set(lk.skin).multiplyScalar(0.8);
    M.hair.color.set(lk.hairColor); M.brow.color.set(lk.hairColor).multiplyScalar(0.85);
    M.top.color.set(lk.top); M.bottom.color.set(lk.bottom);
    M.lip.color.set(fem ? '#c24f5f' : '#a8424d');
    if (rank !== undefined) M.band.color.set(RANKS[rank] || RANKS[0]);
    if (shape) Object.assign(this.shape, { fat: 0, muscle: 0.2, cut: 0 }, shape); if (shape) for (const k of ['arm', 'chest', 'back', 'leg']) if (shape[k] === undefined) delete this.shape[k]; // 예전 버전 카드에는 부위별 근육이 없다: 앞사람 것이 남지 않게
    const bodyKey = JSON.stringify(this.shape) + lk.gender;
    if (bodyKey !== this.bodyKey) { this.bodyKey = bodyKey; this.buildBody(); }
    const faceKey = [lk.gender, lk.faceShape, lk.eyes, lk.brows, lk.nose, lk.mouth, lk.glasses, this.shape.fat].join();
    if (faceKey !== this.faceKey) { this.faceKey = faceKey; this.buildFace(); this.hairKey = null; }
    if (lk.hair !== this.hairKey) { this.hairKey = lk.hair; this.buildHair(); }
    this.dress();
    this.root.traverse(o => { if (o.isMesh && !o.userData.line) { o.castShadow = true; o.receiveShadow = true; } });
    this.faceG.traverse(o => { if (o.isMesh) o.castShadow = false; });
    if (rank !== undefined) this.rank = rank;
    const on = this.oldOn; this.oldOn = null; this.showOld(on !== false); // dress()가 다시 보이게 한 예전 몸 조각을 숨김
    this.humanize();
  }

  humanize() {
    if (lite || !this.root) return;
    const look = { ...this.look };
    if (!ready(look)) { prepare(look).then(() => { if (!this.dead && ready(look) && JSON.stringify(look) === JSON.stringify(this.look)) this.humanize(); }); return; }
    try {
      if (!this.human) { this.human = new H.Human(this.small); this.root.add(this.human.group); }
      this.human.set(look, this.shape, RANKS[this.rank] || RANKS[0]);
      if (this.lastPose) this.pose(...this.lastPose);
    } catch (e) { console.warn('새 캐릭터를 못 만들었어요.', e); if (this.human) this.root.remove(this.human.group); this.human = null; this.showOld(true); }
  }
  // 몸 변화 애니메이션: 화면마다 불러도 가볍게 굵기만 바꾸고, 얼굴 살은 티가 날 만큼 바뀔 때만 새로 만든다
  morph(shape, pump) {
    if (!this.human || this.oldOn) { this.set({ shape }); return; }
    Object.assign(this.shape, shape); this.human.rig.setShape(this.shape, pump);
    if (Math.abs(Math.max(0, shape.fat) - (this.puffAt ?? 9)) >= 0.06) { this.puffAt = Math.max(0, shape.fat); this.human.set({ ...this.look }, this.shape, RANKS[this.rank] || RANKS[0]); }
  }
  showOld(on) { if (this.oldOn === on) return; this.oldOn = on; this.torso.visible = on; for (const k in this.L) this.L[k].visible = on; if (on) this.dress(); if (this.human) this.human.group.visible = !on; }
  free() { this.dead = true; if (this.human) this.human.dispose(); }

  // 체형: 키는 길이(root 크기). 성별·굵기·체지방·근육으로 몸통·팔다리 모양을 새로 만든다
  buildBody() {
    const { tall, wide: w, fat, muscle: m } = this.shape, f = Math.max(0, fat), g = 1 + (w - 1) * 0.8, gl = 0.8 + 0.2 * w;
    const fem = this.look.gender === 'female', bust = fem ? 1 : 0;
    const sexW = fem ? { sh: 0.88, chest: 0.9, waist: 0.86, hip: 1.1, arm: 0.86, leg: 1.0, shin: 0.94, neck: 0.84 } : { sh: 1, chest: 1, waist: 1, hip: 1, arm: 1, leg: 1, shin: 1, neck: 1 };
    this.root.scale.setScalar(tall);
    this.shx = (0.228 + 0.025 * m) * (0.8 + 0.2 * w) * sexW.sh;
    this.hipx = 0.13 * (0.85 + 0.15 * w) * (fem ? 1.08 : 1);
    const S = this.shx;
    const chestA = (0.222 + 0.03 * m + 0.015 * fat) * g * sexW.chest, chestB = (0.148 + 0.02 * m + 0.015 * fat) * g, chestY = -0.008 - 0.012 * m;
    const waistA = (0.19 + 0.05 * fat + 0.008 * m) * g * sexW.waist, waistB = (0.13 + 0.05 * f + 0.01 * fat) * g * (fem ? 0.93 : 1), belly = -0.04 * f;
    const hipA = (0.218 + 0.022 * fat) * g * sexW.hip, hipB = (0.148 + 0.016 * fat) * g * (fem ? 1.08 : 1);
    const R = this.R = {
      ua: (0.064 + 0.022 * m + 0.012 * f) * gl * sexW.arm, fa: (0.054 + 0.013 * m + 0.008 * f) * gl * sexW.arm,
      th: (0.104 + 0.02 * m + 0.022 * f) * gl * sexW.leg, sh: (0.074 + 0.012 * m + 0.008 * f) * gl * sexW.shin,
    };
    this.deltR = R0 => R0 * 1.08 + 0.011;
    const dR = this.deltR(R.ua), nr = (0.07 + 0.012 * m + 0.008 * f) * sexW.neck;
    const pants = [
      [-0.6, hipA * 0.5, hipB * 0.55, 0.01], [-0.56, hipA * 0.82, hipB * 0.86, 0.008], [-0.46, hipA, hipB, 0.012 + 0.012 * bust],
      [-0.34, (hipA + waistA) / 2 + 0.004, (hipB + waistB) / 2, belly * 0.5], [-0.24, waistA, waistB, belly], [-0.15, waistA, waistB, belly],
    ];
    const shirt = [
      [-0.27, waistA * 1.04 + 0.008, waistB * 1.04 + 0.008, belly], [-0.15, waistA * 1.02 + 0.006, waistB + 0.008, belly],
      [-0.02, (waistA + chestA) / 2 + 0.005, (waistB + chestB) / 2 + 0.006, (belly + chestY) / 2 - 0.006 * bust, 2.2],
      [0.1, chestA + 0.006, chestB + 0.006 + 0.03 * bust, chestY - 0.028 * bust, 2.4], [0.2, Math.max(chestA, S + 0.02) + 0.01, chestB - 0.004 + 0.01 * bust, chestY * 0.6 - 0.012 * bust, 2.4],
      [0.268, S + dR * 0.92, 0.12 + 0.012 * m, 0.006, 2.1], [0.318, S + dR * 0.55, 0.108, 0.008, 2.1], [0.352, S * 0.5 + nr * 0.6, 0.094, 0.01], [0.38, nr + 0.014, nr + 0.006, 0.012],
    ];
    for (const [o, r] of [[this.pants, pants], [this.shirt, shirt]]) { if (o.geometry !== G.box) o.geometry.dispose(); o.geometry = loft(r); }
    this.collar.scale.setScalar((0.095 + 0.006 * m) * sexW.neck + 0.006);
    this.delts.forEach((d, i) => { d.position.set((i ? 1 : -1) * this.shx, 0.004, SHOULDER_Z - 0.03); });
    this.neckMesh.scale.set(nr, nr, 0.24);
    this.pocket.position.y = -(waistB * 1.04 + 0.008) + belly - 0.006;
    this.strings.forEach(s => (s.position.y = -(chestB + 0.006) + chestY - 0.012 - 0.03 * bust));
    // 팔다리 굵기 (반지름)
    const dr = dR;
    this.delts.forEach(d => d.scale.set(dr * 0.95, dr * 0.95, dr * 0.85));
    const L = this.L, set2 = (o, r) => { o.scale.x = o.scale.y = r; };
    for (const s of ['L', 'R']) {
      set2(L[s + 'ua'], R.ua); set2(L[s + 'fa'], R.fa); set2(L[s + 'th'], R.th); set2(L[s + 'sh'], R.sh);
      set2(L[s + 'sleeve'], R.ua * 1.08 + 0.011); L[s + 'sHem'].scale.setScalar(R.ua * 1.06 + 0.011);
      set2(L[s + 'shorts'], R.th * 1.14 + 0.012); L[s + 'pHem'].scale.setScalar(R.th * 1.03 + 0.012);
      L[s + 'wCuff'].scale.setScalar(R.fa * 0.72 + 0.012); L[s + 'aCuff'].scale.setScalar(R.sh * 0.6 + 0.014);
      L[s + 'band'].scale.setScalar(R.fa * 0.7 + 0.006);
      L[s + 'elbow'].scale.setScalar(R.ua * 0.79); L[s + 'knee'].scale.setScalar((R.th * 0.72 + R.sh * 0.98) / 2); L[s + 'hip'].scale.setScalar(R.th * 0.98);
      L[s + 'hand'].scale.setScalar((0.95 + 0.1 * m + 0.05 * f) * (fem ? 0.88 : 1));
    }
  }

  // 옷 종류에 따라 색·보이기
  dress() {
    const M = this.M, L = this.L, { upper, lower } = this.look;
    const hoodie = upper === 'hoodie' || upper === 'wind', tank = false, long = lower === 'pants';
    this.hoodie.visible = hoodie; this.collar.visible = !hoodie;
    this.shirt.scale.set(hoodie ? 1.05 : 1, hoodie ? 1.07 : 1, 1);
    for (const d of this.delts) { d.material = tank ? M.skin : M.top; const r = tank ? this.R.ua * 1.02 : this.deltR(this.R.ua) * 0.95; d.scale.set(r, r, r * 0.9); }
    for (const s of ['L', 'R']) {
      for (const k of ['ua', 'fa', 'elbow']) L[s + k].material = hoodie ? M.top : M.skin;
      L[s + 'sleeve'].visible = L[s + 'sHem'].visible = !tank && !hoodie;
      for (const k of ['th', 'sh', 'knee']) L[s + k].material = long ? M.bottom : M.skin;
      L[s + 'shorts'].visible = L[s + 'pHem'].visible = !long;
      L[s + 'wCuff'].visible = hoodie; L[s + 'aCuff'].visible = hoodie;
    }
  }

  // 얼굴: 얼굴형대로 머리를 만들고, 눈·눈썹·코·입·귀·안경을 겉면에 붙인다
  buildFace() {
    const M = this.M, lk = this.look, F = this.faceG, fem = lk.gender === 'female';
    this.owned.face.forEach(x => x.dispose()); this.owned.face = [];
    F.clear();
    const own = geo => (this.owned.face.push(geo), geo);
    const old = this.headMesh.geometry;
    this.headFn = headShape(lk.faceShape, this.shape.fat, fem);
    this.headMesh.geometry = headGeo(this.headFn);
    if (old !== G.sphere) old.dispose();
    const probe = new Mesh(this.headMesh.geometry);
    const at = (x, z) => surf(probe, x, z);
    const tube = (pts, r, m, parent, closed = false) => {
      const curve = new CatmullRomCurve3(vecs(pts), closed, 'centripetal');
      const o = mesh(own(new TubeGeometry(curve, closed ? 48 : 24, r, 8, closed)), m, [0, 0, 0], [1, 1, 1], parent);
      if (!closed) for (const [i, k] of [[0, 1], [pts.length - 1, 0.8]]) sph(r * k, m, pts[i], [1, 1, 1], parent);
      return o;
    };
    // 귀
    this.earG = new Group(); F.add(this.earG);
    for (const sx of [-1, 1]) {
      const s = surf(probe, 0.012, -0.012, sx), e = new Group(); this.earG.add(e);
      e.position.copy(s.p).add(V(sx * 0.004, 0, 0)); e.rotation.z = sx * 0.1;
      sph(1, M.skin, [sx * 0.008, 0.004, 0], [0.016, 0.03, 0.044], e).rotation.x = -0.15;
      sph(1, M.skinDark, [sx * 0.016, 0, -0.002], [0.007, 0.018, 0.028], e).rotation.x = -0.15;
    }
    // 눈
    const ET = EYE[lk.eyes];
    if (lk.eyes !== 'none') for (const sx of [-1, 1]) {
      const g = stick(F, at(sx * 0.064, 0), -0.003);
      const e = new Group(); g.add(e); e.scale.x = sx;      // 바깥 = +x (왼쪽 눈은 거울)
      if (lk.eyes === 'smile') {                           // ^^ 웃는 눈
        tube([[-0.03, -0.004, -0.006], [-0.016, -0.008, 0.01], [0, -0.009, 0.015], [0.016, -0.008, 0.01], [0.031, -0.004, -0.004]], fem ? 0.006 : 0.0052, M.lash, e);
        continue;
      }
      if (lk.eyes === 'dot') {
        sph(1, M.pupil, [0, -0.002, 0], [0.014, 0.008, 0.018], e);
        sph(1, M.shine, [0.005, -0.009, 0.006], [0.0045, 0.0015, 0.0045], e);
        continue;
      }
      e.rotation.y = -ET.tilt;
      const { w, h } = ET, ir = Math.min(0.017, h * 0.9);
      sph(1, M.sclera, [0, 0.003, 0], [w, 0.011, h], e);
      sph(1, M.iris, [0, -0.0095, -0.001], [ir, 0.004, ir * 1.04], e);
      sph(1, M.pupil, [0, -0.0118, -0.001], [ir * 0.48, 0.003, ir * 0.5], e);
      sph(1, M.shine, [ir * 0.38, -0.0142, ir * 0.42], [ir * 0.3, 0.0012, ir * 0.3], e);
      sph(1, M.shine, [-ir * 0.3, -0.0142, -ir * 0.45], [ir * 0.14, 0.0012, ir * 0.14], e);
      // 윗눈꺼풀 (살색 덮개) + 속눈썹 선
      const th = Math.acos(1 - 2 * ET.lid), D = 0.017;
      const lidG = own(new SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, th).rotateX(Math.PI / 2));
      mesh(lidG, M.skin, [0, 0.003, 0], [w * 1.08, D, h * 1.1], e);
      const ze = Math.cos(th) * h * 1.1, he = Math.sin(th) * w * 1.08, yc = -(D * Math.sin(th)) - 0.0015;
      const lash = [[-he * 1.04, -0.006, ze - 0.002], [-he * 0.5, yc + 0.001, ze + 0.003], [0, yc, ze + 0.004], [he * 0.5, yc + 0.001, ze + 0.003], [he * 1.06, -0.006, ze - 0.001]];
      if (ET.wing || fem) lash.push([he * (fem ? 1.38 : 1.3), -0.004, ze + (fem ? 0.008 : 0.005)]);
      tube(lash, ET.lash * (fem ? 1.25 : 1), M.lash, e);
    }
    // 눈썹 (머리색)
    if (BROW[lk.brows]) for (const sx of [-1, 1]) {          // 얼굴 곡면을 따라 붙임
      const [pts, r] = BROW[lk.brows];
      const wp = pts.map(([x, y, z]) => { const s = at(sx * (0.066 + x), 0.062 + z); return s.p.addScaledVector(s.n, 0.003 - y).toArray(); });
      tube(wp, r * (fem ? 0.8 : 1), M.brow, F);
    }
    // 코
    const nose = stick(F, at(0, -0.055), -0.003), nk = fem ? 0.88 : 1;
    nose.scale.setScalar(nk);
    if (lk.nose === 'round') {
      sph(1, M.skin, [0, -0.004, 0], [0.02, 0.017, 0.018], nose);
      for (const sx of [-1, 1]) sph(1, M.skin, [sx * 0.016, 0.0, -0.006], [0.011, 0.009, 0.01], nose);
    } else if (lk.nose === 'high') {
      sph(1, M.skin, [0, -0.004, 0.03], [0.01, 0.012, 0.036], nose);
      sph(1, M.skin, [0, -0.008, 0], [0.014, 0.015, 0.014], nose);
      for (const sx of [-1, 1]) sph(1, M.skin, [sx * 0.012, -0.001, -0.006], [0.008, 0.007, 0.008], nose);
    } else sph(1, M.skin, [0, -0.002, 0], [0.014, 0.013, 0.016], nose);
    if (lk.nose !== 'high') sph(1, M.skin, [0, 0.002, 0.03], [0.008, 0.008, 0.034], nose);   // 콧대
    // 입
    if (lk.mouth !== 'none') {
      const mo = stick(F, at(0, -0.112), 0), lr = fem ? 0.0052 : 0.0042;
      if (MOUTH[lk.mouth]) tube(MOUTH[lk.mouth], lr, M.lip, mo);
      else if (lk.mouth === 'grin') {                       // 활짝: 윗선은 곧고 아래는 둥근 입 + 이 + 혀
        const rim = [];
        for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); rim.push([-0.03 * Math.cos(a), 0, 0.004 - 0.024 * Math.sin(a)]); }
        mesh(own(new ShapeGeometry(shapeOf(rim), 8).rotateX(Math.PI / 2)), M.mouthIn, [0, -0.003, 0], [1, 1, 1], mo);
        box([0.048, 0.002, 0.008], M.teeth, [0, -0.0045, 0.0], mo);
        sph(1, M.tongue, [0, -0.0042, -0.014], [0.014, 0.0015, 0.006], mo);
        tube(rim.map(([x, , z]) => [x * 1.03, -0.002 - 0.002 * Math.abs(z) * 40, z - 0.0005]), lr * 0.7, M.lip, mo);
        tube([[-0.031, -0.0015, 0.0055], [0, -0.004, 0.0055], [0.031, -0.0015, 0.0055]], lr * 0.7, M.lip, mo);
      } else if (lk.mouth === 'o') {
        mesh(own(new ShapeGeometry(shapeOf(superRing(0.01, 0.013, 2, 24)), 8).rotateX(Math.PI / 2)), M.mouthIn, [0, -0.003, -0.004], [1, 1, 1], mo);
        tube(superRing(0.011, 0.014, 2, 24).map(([x, , z]) => [x, -0.003, z - 0.004]), lr * 0.8, M.lip, mo, true);
      }
    }
    // 안경: 눈·코보다 앞에 뜬 평평한 테 + 렌즈 + 코 다리 + 귀로 가는 다리
    if (lk.glasses !== 'none') {
      const [rx, rz, p, r, fm, lm] = {
        glasses: [0.036, 0.027, 3.2, 0.0042, M.frame, M.lens],
        round: [0.03, 0.03, 2, 0.0026, M.gold, M.lens],
        sunglasses: [0.04, 0.03, 3.6, 0.0048, M.frame, M.shades],
      }[lk.glasses];
      const eyesP = [-1, 1].map(sx => at(sx * 0.064, 0).p), noseP = at(0, -0.02).p;
      const yg = Math.min(eyesP[0].y, eyesP[1].y, noseP.y + 0.012) - 0.022, cx = 0.066, wrap = 0.12;
      for (const sx of [-1, 1]) {
        const lens = new Group(); F.add(lens);
        lens.position.set(sx * cx, yg, 0); lens.rotation.z = -sx * wrap;  // 바깥쪽이 뒤로 살짝 감김
        tube(superRing(rx, rz, p, 32), r, fm, lens, true);
        mesh(own(new ShapeGeometry(shapeOf(superRing(rx * 0.98, rz * 0.98, p, 32)), 12).rotateX(Math.PI / 2)), lm, [0, 0.0015, 0], [1, 1, 1], lens);
        const ex = sx * (cx + rx * Math.cos(wrap)), ey = yg + rx * Math.sin(wrap);
        const arm = [[ex, ey, 0.01]];
        for (const t of [0.3, 0.45, 0.6, 0.75, 0.9, 1]) {
          const p = surf(probe, lerp(ey, 0.03, t), lerp(0.012, 0.016, t), sx).p;
          arm.push([p.x + sx * 0.008, p.y, p.z]);
        }
        tube(arm, r * 0.8, fm, F);
      }
      tube([[-cx + rx * 0.9, yg, 0.012], [0, yg - 0.002, 0.016], [cx - rx * 0.9, yg, 0.012]], r * 0.85, fm, F);
    }
  }

  // 머리 스타일: 머리를 감싸는 머리카락 껍질(머리선 모양·결·늘어뜨림) + 묶은 다발·똥머리·곱슬 덩어리
  buildHair() {
    const M = this.M, H = this.hairG, style = this.look.hair, fn = this.headFn;
    this.owned.hair.forEach(x => x.dispose()); this.owned.hair = [];
    H.clear();
    this.earG.visible = !['bob', 'long'].includes(style);
    if (style === 'bald') return;
    const own = geo => (this.owned.hair.push(geo), geo);
    const A = Math.abs, cosP = az => Math.max(Math.cos(az), 0);
    // 머리선(꼭대기에서 잰 각): 앞·옆·뒤를 이어 줌 / 앞머리 가닥 / 구레나룻
    const blend = (front, side, back) => az => { const c = Math.cos(az); return c > 0 ? lerp(side, front, c * c) : lerp(side, back, c * c); };
    const bangs = (amp, n, sharp = 1, w = 3) => az => amp * cosP(az) ** w * (0.5 + 0.5 * Math.cos(az * n)) ** sharp;
    const burns = amp => az => amp * Math.exp(-(((A(az) - 1.28) / 0.13) ** 2));
    const sum = (...fs) => az => fs.reduce((s, f) => s + f(az), 0);
    const dirAt = (az, th) => [Math.sin(th) * Math.sin(az), -Math.sin(th) * Math.cos(az), Math.cos(th)];
    // 껍질: k 꼭대기 두께, edge 끝 두께(1 = 두피), top 위로 부풀림, hang 이 각부터 아래로 곧게 늘어뜨림
    const shell = ({ lim, k = 1.09, edge = 1.012, top = 1.07, groove = 0.006, n = 46, twist = 0, hang = 9, flare = 0.06, curl = 0, bump }) => {
      const NA = 128, NT = 40, pos = [], idx = [];
      for (let i = 0; i <= NA; i++) {
        const az = -Math.PI + (i / NA) * Math.PI * 2, L = lim(az);
        for (let j = 0; j <= NT; j++) {
          const u = j / NT, th = u * L, d = dirAt(az, Math.min(th, hang));
          let [x, y, z] = fn(...d);
          const r = edge + (k - edge) * (1 - u ** 3) + groove * Math.sin(az * n + th * twist) * smooth(0.08, 0.35, u) + (bump ? bump(az, th) : 0);
          if (z > 0) z *= 1 + (top - 1) * d[2];
          x *= r; y *= r; z *= r;
          if (th > hang) {
            const v = (th - hang) / Math.max(1e-3, L - hang), s = 1 + flare * v - curl * smooth(0.65, 1, v);
            x *= s; y *= s; z -= (th - hang) * HH * 1.15;
          }
          pos.push(x, y, z);
        }
      }
      for (let i = 0; i < NA; i++) for (let j = 0; j < NT; j++) {
        const a = i * (NT + 1) + j, b = a + NT + 1;
        idx.push(a, a + 1, b, b, a + 1, b + 1);
      }
      const g = own(new BufferGeometry());
      g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const N = g.attributes.normal, nv = V(0, 0, 0);
      for (let j = 0; j <= NT; j++) {      // 뒤쪽 이음매·꼭대기 점의 빛 방향을 맞춤
        const a = j, b = NA * (NT + 1) + j;
        nv.set(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize();
        N.setXYZ(a, nv.x, nv.y, nv.z); N.setXYZ(b, nv.x, nv.y, nv.z);
      }
      const up = N.getZ(1) < 0 ? -1 : 1;
      for (let i = 0; i <= NA; i++) N.setXYZ(i * (NT + 1), 0, 0, up);
      return mesh(g, M.hair, [0, 0, 0], [1, 1, 1], H);
    };
    // 겉면 위 점 (방향, 높이 배율)
    const onHair = (az, th, r) => V(...fn(...dirAt(az, th))).multiplyScalar(r);
    // 묶은 다발: 점들을 따라가는 굵기가 변하는 관, 결 무늬
    const strand = (pts, prof, groove = 0.0035) => {
      const curve = new CatmullRomCurve3(vecs(pts)), TS = 40, RS = 18;
      const g = own(new TubeGeometry(curve, TS, 1, RS, false)), P = g.attributes.position, c = V(0, 0, 0), p = V(0, 0, 0);
      for (let i = 0; i <= TS; i++) {
        const t = i / TS, rad = prof(t);
        curve.getPointAt(t, c);
        for (let j = 0; j <= RS; j++) {
          const id = i * (RS + 1) + j, ang = (j / RS) * Math.PI * 2;
          p.fromBufferAttribute(P, id).sub(c).multiplyScalar(rad * (1 + groove / Math.max(rad, 0.01) * Math.sin(ang * 9 + t * 4))).add(c);
          P.setXYZ(id, p.x, p.y, p.z);
        }
      }
      g.computeVertexNormals();
      mesh(g, M.hair, [0, 0, 0], [1, 1, 1], H);
      return curve;
    };
    const tie = (curve, t, r) => {
      const o = mesh(G.ring, M.band, [0, 0, 0], [r, r, r * 1.4], H);
      o.position.copy(curve.getPointAt(t)); o.quaternion.setFromUnitVectors(ZUP, curve.getTangentAt(t));
    };
    const tail = t => (0.024 + 0.03 * Math.sin(Math.PI * Math.min(1, t * 1.25))) * (1 - 0.88 * smooth(0.68, 1, t));
    if (style === 'short') shell({ lim: sum(blend(1.04, 1.44, 2.1), bangs(0.14, 13, 1.4, 1.2), burns(0.2)), k: 1.11, top: 1.05 });
    else if (style === 'twoblock') {
      shell({ lim: sum(blend(1.06, 1.52, 2.15), burns(0.14)), k: 1.026, groove: 0.0015 });
      shell({ lim: sum(blend(1.0, 1.2, 1.55), bangs(0.18, 9, 1.4)), k: 1.16, edge: 1.075, top: 1.15 });
    } else if (style === 'dandy') {
      shell({
        lim: sum(blend(0.98, 1.42, 2.05), az => 0.24 * smooth(-0.1, 0.9, -az) * cosP(az) ** 2, bangs(0.05, 13), burns(0.2)),
        k: 1.12, top: 1.13, twist: 5, bump: (az, th) => -0.04 * Math.exp(-(((az - 0.6) / 0.07) ** 2)) * (1 - smooth(0.25, 0.85, th)),
      });
    } else if (style === 'slick') {
      shell({
        lim: sum(blend(0.86, 1.42, 2.0), burns(0.18)), k: 1.1, top: 1.1, groove: 0.008, n: 54,
        bump: (az, th) => 0.1 * Math.exp(-(((th - 0.42) / 0.3) ** 2)) * cosP(az) ** 2,
      });
    } else if (style === 'buzz') shell({ lim: sum(blend(1.04, 1.52, 2.1), burns(0.1)), k: 1.022, edge: 1.008, top: 1, groove: 0.0015 });
    else if (style === 'spiky') {
      shell({ lim: sum(blend(1.0, 1.44, 2.05), bangs(0.2, 9, 3), burns(0.18)), k: 1.1, top: 1.08 });
      const N = 13, ga = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const th = 0.12 + 0.85 * Math.sqrt(i / (N - 1)), az = i * ga, base = onHair(az, th, 1.08);
        const dir = V(...dirAt(az, th * 0.6)).add(V(0, 0.45, 0.3)).normalize();
        const c = mesh(G.cone, M.hair, [0, 0, 0], [0.03, 0.03, 0.07], H);
        c.position.copy(base).addScaledVector(dir, 0.022); c.quaternion.setFromUnitVectors(ZUP, dir);
      }
    } else if (style === 'perm') {
      const lim = sum(blend(1.02, 1.5, 2.1), bangs(0.1, 9));
      shell({ lim, k: 1.1, top: 1.1, groove: 0.002 });
      const N = 130, ga = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const th = Math.acos(1 - 2 * (i + 0.5) / N), az = ((i * ga) % (2 * Math.PI)) - Math.PI;
        if (th > lim(az) * 0.95) continue;
        const k = 0.024 + 0.012 * (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1);
        mesh(G.sphere, M.hair, onHair(az, th, 1.1).toArray(), [k, k, k], H);
      }
    } else if (style === 'bob' || style === 'long') {
      const longH = style === 'long';
      shell({
        lim: az => {
          const a = A(az), fr = 1.13 + 0.05 * (0.5 + 0.5 * Math.cos(az * 15));
          const side = longH ? 2.7 : 2.3;
          return a < 1.05 ? lerp(fr, side, smooth(0.5, 1.05, a)) : lerp(side, longH ? 3.6 : 2.3, smooth(1.5, 2.6, a));
        },
        k: 1.1, top: 1.08, hang: 1.42, flare: longH ? 0.12 : 0.08, curl: longH ? 0 : 0.09, n: 60,
      });
    } else if (style === 'ponytail') {
      shell({ lim: sum(blend(0.98, 1.48, 2.0), bangs(0.07, 13)), k: 1.07, top: 1.05 });
      const c = strand([[0, 0.19, 0.075], [0, 0.265, -0.01], [0, 0.29, -0.15], [0, 0.265, -0.31]], tail);
      tie(c, 0.04, 0.028);
    } else if (style === 'bun') {
      shell({ lim: sum(blend(0.98, 1.48, 2.0), bangs(0.06, 13)), k: 1.07, top: 1.05 });
      const g = own(new SphereGeometry(1, 40, 28)), P = g.attributes.position;
      for (let i = 0; i < P.count; i++) {     // 똥머리: 돌돌 말린 결
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i), s = 1 + 0.07 * Math.sin(Math.atan2(z, x) * 3 + y * 9);
        P.setXYZ(i, x * s, y * s, z * s);
      }
      g.computeVertexNormals();
      const ctr = onHair(Math.PI, 0.55, 1.06).add(V(0, 0.03, 0.045));
      mesh(g, M.hair, ctr.toArray(), [0.068, 0.068, 0.062], H);
      const r = mesh(G.ring, M.band, ctr.clone().add(V(0, -0.012, -0.045)).toArray(), [0.048, 0.048, 0.06], H);
      r.rotation.x = -0.5;
    } else if (style === 'pigtails') {
      shell({
        lim: sum(blend(1.0, 1.5, 2.0), bangs(0.1, 11)), k: 1.07, top: 1.05,
        bump: (az, th) => -0.035 * Math.exp(-((az / 0.05) ** 2)) * (1 - smooth(0.2, 0.85, th)),
      });
      for (const sx of [-1, 1]) {
        const c = strand([[sx * 0.15, 0.07, 0.01], [sx * 0.21, 0.09, -0.08], [sx * 0.225, 0.1, -0.2], [sx * 0.2, 0.09, -0.32]], tail);
        tie(c, 0.06, 0.026);
      }
    }
  }

  static seg(o, a, b, from = 0, to = 1) {
    const v = b.clone().sub(a), p = a.clone().add(v.clone().multiplyScalar(from)), q = a.clone().add(v.clone().multiplyScalar(to));
    o.position.copy(p).add(q).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(ZUP, v.clone().normalize());
    o.scale.z = q.distanceTo(p);
  }
  static ik(s, h, a, b, pole) {
    const d = h.clone().sub(s), dist = Math.min(d.length(), (a + b) * 0.999), u = d.normalize();
    const along = (a * a - b * b + dist * dist) / (2 * dist), hgt = Math.sqrt(Math.max(a * a - along * along, 0));
    let v = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u)));
    v = v.length() > 1e-6 ? v.normalize() : V(0, -1, 0);
    return [s.clone().add(u.clone().multiplyScalar(along)).add(v.multiplyScalar(hgt)), s.clone().add(u.multiplyScalar(dist))];
  }
  // body: 가슴 가운데, pitch: 앞뒤로 기울기, hands·feet: [왼, 오른] 목표 자리, nod: 고개 숙이기(+)·들기(-)
  pose(body, pitch, hands, feet, elbowPole, kneePole, nod = 0) {
    this.lastPose = [body, pitch, hands, feet, elbowPole, kneePole, nod];
    this.showOld(lite || !this.human);
    if (!this.oldOn) {
      const r = this.human.pose(this.kind || 'idle', body, pitch, hands, feet, elbowPole, kneePole, nod), P = this.P;
      if (r.bar) P.barbell.position.copy(r.bar);
      if (DUMB.includes(this.kind)) P.dbs.forEach((d, i) => d.position.copy(r.palm[i]));
      if (this.kind === 'drink') P.cup.position.copy(r.palm[1]).add(V(-0.03, -0.05, 0.03));
      return;
    }
    const T = this.torso, L = this.L;
    T.position.copy(body); T.rotation.set(pitch, 0, 0);
    this.neck.rotation.x = nod;
    const m = new Matrix4().makeTranslation(body.x, body.y, body.z).multiply(new Matrix4().makeRotationFromEuler(new Euler(pitch, 0, 0)));
    ['L', 'R'].forEach((side, i) => {
      const sx = i === 0 ? -1 : 1;
      const sh = V(sx * this.shx, 0, SHOULDER_Z).applyMatrix4(m);
      const hp = V(sx * this.hipx, HIP[1], HIP[2]).applyMatrix4(m);
      const [el, hand] = Mascot.ik(sh, V(...hands[i]), UA, FA, V(elbowPole[0] * sx, elbowPole[1], elbowPole[2]));
      const [kn, ft] = Mascot.ik(hp, V(...feet[i]), TH, SH, V(kneePole[0] * sx, kneePole[1], kneePole[2]));
      Mascot.seg(L[side + 'ua'], sh, el); Mascot.seg(L[side + 'fa'], el, hand);
      Mascot.seg(L[side + 'sleeve'], sh, el, 0.06, 0.46);
      L[side + 'sHem'].position.copy(sh.clone().lerp(el, 0.46)); L[side + 'sHem'].quaternion.copy(L[side + 'ua'].quaternion);
      Mascot.seg(L[side + 'th'], hp, kn); Mascot.seg(L[side + 'sh'], kn, ft);
      Mascot.seg(L[side + 'shorts'], hp, kn, -0.14, 0.62);
      L[side + 'pHem'].position.copy(hp.clone().lerp(kn, 0.62)); L[side + 'pHem'].quaternion.copy(L[side + 'th'].quaternion);
      for (const [k, a, b, t, q] of [['band', el, hand, 0.8, 'fa'], ['wCuff', el, hand, 0.9, 'fa'], ['aCuff', kn, ft, 0.9, 'sh']]) {
        L[side + k].position.copy(a.clone().lerp(b, t)); L[side + k].quaternion.copy(L[side + q].quaternion);
      }
      L[side + 'elbow'].position.copy(el); L[side + 'knee'].position.copy(kn); L[side + 'hip'].position.copy(hp);
      L[side + 'hand'].position.copy(hand); L[side + 'hand'].quaternion.copy(L[side + 'fa'].quaternion);
      L[side + 'foot'].position.copy(ft);
    });
  }

  // 동작: idle, walk, run, bench, deadlift, squat, pullup, curl, press(서서 밀기), row(숙여 당기기), raise(옆으로 들기), lunge / t: 0~1 한 바퀴. frames: 로딩용 벤치·턱걸이 틀을 보일지
  act(kind, t, frames = false) {
    this.kind = kind;
    const P = this.P, w = this.shape.wide, f = Math.max(0, this.shape.fat), mu = this.shape.muscle || 0, deg = Math.PI / 180;
    P.barbell.visible = ['bench', 'deadlift', 'squat', 'press', 'row'].includes(kind);
    P.dbs.forEach(d => (d.visible = DUMB.includes(kind)));
    if (!this.gearKey && LIFT_KG[kind]) this.setKg(LIFT_KG[kind]);
    P.bench.visible = frames && kind === 'bench';
    P.pullup.visible = frames && kind === 'pullup'; P.cup.visible = kind === 'drink';
    for (const k in P.mach) P.mach[k].visible = k === kind;
    const s = (1 - Math.cos(2 * Math.PI * t)) / 2;
    const fx = 0.13 + 0.07 * w, hx = this.shx + 0.07 + 0.05 * f; // 발 벌림, 늘어뜨린 손 (엉덩이 바깥)
    const feet = (x = fx) => [[-x, 0, 0.08], [x, 0, 0.08]];
    if (kind === 'stage' && this.human) { // 보디빌딩 대회 포즈 (human3d.js STAGE): st.a 에서 st.b 로 t 만큼
      const r = this.human.rig; r.stage = { ...this.st, k: t }; const f = r.stand(); this.pose(V(0, 0, STAND), f.pitch, [[0, 0, 0], [0, 0, 0]], f.feet, [0, 1, 0], [0.1, -1, 0], f.nod);
    } else if (kind === 'idle' || kind === 'stage') {
      const bz = STAND + Math.sin(2 * Math.PI * t) * 0.012;
      this.pose(V(0, 0, bz), 0, [[-hx, 0.02, bz - 0.6], [hx, 0.02, bz - 0.6]], feet(), [0, 1, 0], [0, -1, 0], Math.sin(2 * Math.PI * t) * 0.02);
    } else if (kind === 'rest') { // 무릎 짚고 숨 고르기
      const puff = Math.sin(2 * Math.PI * t), p = (38 - 3 * puff) * deg, bz = STAND - 0.17 + puff * 0.015, fw = 0.22 + 0.06 * w;
      this.pose(V(0, 0.02, bz), p, [[-0.25, -0.32, 0.72], [0.25, -0.32, 0.72]], feet(fw), [1, 0.5, 0.2], [0.2, -1, 0], -0.1 + 0.06 * puff);
    } else if (kind === 'drink') { // 컵을 들어 마시고 내리기
      const up = smooth(0.15, 0.4, t) - smooth(0.75, 0.95, t), bz = STAND;
      const hand = [lerp(hx - 0.06, 0.1, up), lerp(-0.34, -0.36, up), lerp(bz - 0.2, bz + 0.6, up)];
      P.cup.position.set(hand[0] - 0.05 * up, hand[1] - 0.05, hand[2] + 0.04); P.cup.rotation.x = 0.75 * up;
      this.pose(V(0, 0, bz), -3 * deg * up, [[-hx, 0.02, bz - 0.6], hand], feet(), [0.8, 0.5, -0.6], [0, -1, 0], -0.22 * up);
    } else if (kind === 'walk' || kind === 'run') {
      const run = kind === 'run', a = Math.sin(2 * Math.PI * t);
      const [stride, lift, swing] = run ? [0.42, 0.2, 0.32] : [0.3, 0.12, 0.22];
      const bz = STAND - (run ? 0.1 : 0) + Math.abs(Math.cos(2 * Math.PI * t)) * (run ? 0.06 : 0.04);
      const ft = [], hands = [];
      [-1, 1].forEach((sx, i) => {
        const fwd = (i === 0 ? a : -a) * stride;
        const up = Math.max(0, Math.cos(2 * Math.PI * t + (i === 0 ? 0 : Math.PI))) * lift;
        ft.push([sx * (fx - 0.02), -fwd, 0.08 + up]);
        const q = fwd / stride; // -1 앞 ~ 1 뒤. 달릴 때는 팔꿈치를 굽혀 앞손은 가슴, 뒷손은 옆구리로
        hands.push(run ? [sx * (hx - 0.02), -0.26 + 0.34 * q, bz + 0.3 - 0.5 - 0.18 * q] : [sx * (hx - 0.02), fwd * swing / stride, bz + 0.3 - 0.88]);
      });
      this.pose(V(0, 0, bz), (run ? 10 : 3) * deg, hands, ft, run ? [0, 1, -0.3] : [0, 1, 0], [0, -1, 0], run ? -0.08 : 0);
    } else if (kind === 'squat') {
      const bz = STAND - 0.55 * s, pitch = 22 * deg * s, by = 0.12 * s;
      const m = new Matrix4().makeTranslation(0, by, bz).multiply(new Matrix4().makeRotationFromEuler(new Euler(pitch, 0, 0)));
      const b = V(0, 0.15, 0.38).applyMatrix4(m);           // 등 위(승모근)
      P.barbell.position.copy(b);
      this.pose(V(0, by, bz), pitch, [[-0.58, b.y, b.z], [0.58, b.y, b.z]], feet(0.22 + 0.06 * w), [1, 1, -0.8], [0.25, -1, 0], -pitch * 0.7);
    } else if (kind === 'deadlift') {
      const bz = 1.07 + 0.53 * s, pitch = 40 * deg * (1 - s), by = 0.1 * (1 - s);
      const barz = 0.42 + 0.54 * s, bary = -0.27 + 0.06 * s ** 4 - 0.05 * f - 0.03 * mu - 0.05 * Math.sin(Math.PI * s); // 봉은 정강이·허벅지 바로 앞
      P.barbell.position.set(0, bary, barz);
      this.pose(V(0, by, bz), pitch, [[-0.42, bary, barz], [0.42, bary, barz]], feet(), [1, 0.3, 0], [0.15, -1, 0], -pitch * 0.6);
    } else if (kind === 'press') { // 서서 바벨을 머리 위로 (얼굴 앞을 지나간다)
      const y = lerp(-0.34, -0.06, s ** 3), z = STAND + SHOULDER_Z - 0.04 + 0.84 * s;
      P.barbell.position.set(0, y, z);
      this.pose(V(0, 0, STAND), -4 * deg * (1 - s), [[-0.44, y, z], [0.44, y, z]], feet(), [0.7, -0.5, -0.8], [0, -1, 0], -0.08);
    } else if (kind === 'row') { // 몸을 숙이고 바벨을 배로 당기기
      const p = 48 * deg, y = lerp(-0.4, -0.34, s), z = 0.66 + 0.62 * s;
      P.barbell.position.set(0, y, z);
      this.pose(V(0, -0.12, 1.34), p, [[-0.42, y, z], [0.42, y, z]], feet(), [0.6, 1, 0.8], [0.15, -1, 0], -p * 0.6);
    } else if (kind === 'raise') { // 덤벨을 옆으로 어깨 높이까지
      const a = (10 + 76 * s) * deg, R = (UA + FA) * 0.96;
      const hands = [-1, 1].map(sx => [sx * (this.shx + 0.05 * f + Math.sin(a) * R), -0.1, STAND + SHOULDER_Z - Math.cos(a) * R]);
      P.dbs.forEach((d, i) => { d.position.set(...hands[i]); d.rotation.z = Math.PI / 2; });
      this.pose(V(0, 0, STAND), 0, hands, feet(), [0, 1, -0.3], [0, -1, 0], 0);
    } else if (kind === 'lunge') { // 앞뒤로 벌리고 내려갔다 올라오기
      const bz = STAND - 0.1 - 0.42 * s, hands = [-1, 1].map(sx => [sx * (hx + 0.04), 0, bz + SHOULDER_Z - (UA + FA) * 0.97]);
      P.dbs.forEach((d, i) => { d.position.set(...hands[i]); d.rotation.z = Math.PI / 2; });
      this.pose(V(0, 0.02, bz), 4 * deg, hands, [[-fx, -0.48, 0.08], [fx, 0.5, 0.2]], [0, 1, 0], [0, -1, 0], 0);
    } else if (kind === 'bench') {
      const barz = 1.0 + 0.55 * s;
      P.barbell.position.set(0, 0.42, barz);
      this.pose(V(0, 0.15, 0.76), -Math.PI / 2, [[-0.62, 0.42, barz], [0.62, 0.42, barz]], [[-0.4, -1.0, 0.1], [0.4, -1.0, 0.1]], [1, 0, -0.5], [0, -1, 1], 0.1);
    } else if (kind === 'pullup') {
      const bz = 2.08 + 0.62 * s;
      this.pose(V(0, 0, bz), 0, [[-0.5, 0, 3.3], [0.5, 0, 3.3]], [[-0.14, 0.3, bz - 1.42], [0.14, 0.3, bz - 1.42]], [1, 0.5, 0], [0, -1, 0], -0.12);
    } else if (kind === 'pullbar') { // 체육관 턱걸이 바 (봉 높이 2.91)
      const bz = 1.72 + 0.46 * s;
      this.pose(V(0, 0.27, bz), -4 * deg, [[-0.49, 0, 2.89], [0.49, 0, 2.89]], [[-0.13, 0.42, bz - 1.4], [0.13, 0.42, bz - 1.4]], [1, 0.5, 0], [0, -1, 0], -0.15);
    } else if (kind === 'chestpress' || kind === 'shoulder') { // 앉아서 앞으로 / 위로 밀기
      const up = kind === 'shoulder', hx = up ? 0.5 : 0.44, hy = up ? -0.06 : -0.3 - 0.5 * s, hz = up ? 1.74 + 0.58 * s : 1.42;
      this.pose(V(0, 0.06, 1.3), 0, [[-hx, hy, hz], [hx, hy, hz]], [[-0.24, -0.5, 0.08], [0.24, -0.5, 0.08]], up ? [1, 0.2, -0.6] : [1, 0.2, -0.3], [0.2, -1, 0.3], 0);
      P[kind].forEach((q, i) => {
        const sx = i ? 1 : -1, piv = V(sx * 0.31, 0.67, up ? 1.42 : 1.64), el = up ? V(sx * 0.73, 0.36, hz - 0.32) : V(sx * 0.62, hy + 0.5, hz + 0.16), end = V(sx * (hx + 0.2), hy, hz);
        Mascot.seg(q.a, piv, el); Mascot.seg(q.b, el, end); Mascot.seg(q.grip, end, V(sx * (hx - 0.1), hy, hz));
        if (q.disc) q.disc.position.set(sx * 0.8, el.y, el.z);
      });
    } else if (kind === 'latpull') { // 봉을 가슴까지 당기기
      const bz = 2.3 - 0.62 * s, by = 0.1 - 0.12 * s;
      this.pose(V(0, 0.24 + 0.05 * s, 1.3), -8 * deg * s, [[-0.48, by, bz], [0.48, by, bz]], [[-0.24, -0.26, 0.08], [0.24, -0.26, 0.08]], [1, 0.4, -0.6], [0.2, -1, 0.3], -0.12);
      P.lat.bar.position.set(0, by, bz); Mascot.seg(P.lat.cable, V(0, 0.145, 2.65), V(0, by, bz));
      P.lat.ends.forEach((e, i) => { const sx = i ? 1 : -1; Mascot.seg(e, V(sx * 0.55, by, bz), V(sx * 0.75, by, bz - 0.12)); });
    } else if (kind === 'rower') { // 밀면서 당기기: 다리 → 몸 → 팔
      const leg = smooth(0, 0.75, s), arm = smooth(0.45, 1, s), hipY = 0.14 + 0.5 * leg, pitch = (24 - 40 * smooth(0.2, 1, s)) * deg;
      const body = V(0, hipY - 0.5 * Math.sin(pitch), 0.63 + 0.5 * Math.cos(pitch)), hy = body.y - lerp(0.82, 0.24, arm), hz = 1.0 + 0.08 * s;
      this.pose(body, pitch, [[-0.2, hy, hz], [0.2, hy, hz]], [[-0.18, -0.225, 0.45], [0.18, -0.225, 0.45]], [0.5, 0.6, -0.8], [0.15, -0.3, 1], -pitch * 0.6);
      P.row.seat.position.set(0, hipY, 0.46); P.row.bar.position.set(0, hy, hz); Mascot.seg(P.row.cable, V(0, -0.62, 0.7), V(0, hy, hz));
    } else if (kind === 'legpress') { // 기대앉아 발판 밀기
      const hip = V(0, 0.31 - 0.04 * f - 0.03 * mu, 0.635 + 0.04 * f + 0.03 * mu), p = -40 * deg, body = V(0, hip.y - 0.5 * Math.sin(p), hip.z + 0.5 * Math.cos(p)), len = 0.66 + 0.38 * s;
      const fy = hip.y - 0.88 * len, fz = hip.z + 0.48 * len;
      this.pose(body, p, [[-0.42, 0.3, 0.52], [0.42, 0.3, 0.52]], [[-0.18, fy, fz], [0.18, fy, fz]], [1, 0.4, 0], [0.25, 0.2, 1], 0.35);
      P.sled.position.set(0, fy - 0.115, fz + 0.085);
    } else if (kind === 'bike') { // 페달 밟기
      const ft = [];
      P.bike.forEach((q, i) => {
        const a = 2 * Math.PI * t + (i ? Math.PI : 0), sx = i ? 1 : -1, y = -0.07 - 0.18 * Math.sin(a), z = 0.45 + 0.18 * Math.cos(a);
        q.pedal.position.set(sx * 0.24, y, z); Mascot.seg(q.arm, V(sx * 0.13, -0.07, 0.45), V(sx * 0.14, y, z)); ft.push([sx * 0.24, y + 0.04, z + 0.1]);
      });
      const p = 26 * deg, hip = V(0, 0.33, 1.19);
      this.pose(V(0, hip.y - 0.5 * Math.sin(p), hip.z + 0.5 * Math.cos(p)), p, [[-0.34, -0.38, 1.46], [0.34, -0.38, 1.46]], ft, [0.8, 0.4, -0.6], [0.1, -1, 0.3], -0.3);
    } else if (kind === 'curl') {
      const bz = STAND, a = (18 + 108 * s) * deg, hands = [];
      [-1, 1].forEach((sx, i) => {
        const el = V(sx * (this.shx + 0.06 + (0.05 + 0.06 * f) * (1 - s) + 0.03 * f + 0.03 * mu), 0.01, bz + SHOULDER_Z - UA);
        const hd = el.clone().add(V(0, -Math.sin(a) * FA, -Math.cos(a) * FA));
        hands.push([hd.x, hd.y, hd.z]); P.dbs[i].position.copy(hd); P.dbs[i].rotation.z = sx * Math.PI / 2 * (1 - smooth(0.3, 0.7, s)); // 내렸을 때는 덤벨이 앞뒤로(허벅지에 안 닿게), 올리며 손바닥이 위로 돈다
      });
      this.pose(V(0, 0, bz), 0, hands, feet(), [0, 1, -0.2], [0, -1, 0], 0.1);
    }
  }
}

// ---------- 화면 ----------
const b2t = (x, y, z) => V(x, z, -y); // 블렌더 좌표 → three.js 좌표
const HEAD_Z = STAND + NECK + HEAD_UP;  // 서 있을 때 머리 가운데 높이

// mode: 'iso' 체육관(기구 그림과 같은 쿼터뷰, 칸 가운데가 그림 아래에서 1/4), 'orbit' 꾸미기(돌려 보기), 'splash' 로딩 화면, 'snap' 사진
const GEAR = [ // 나무(돌 원판), 무쇠, 스틸, 카본, 최신식
  ['#8b8a84', '#77766f', '#b98549', 0, 0, '#b98549', '#d8b98a'], ['#3a3433', '#5a4a42', '#77726d', 0.8, 0, '#5b5552', '#7a4526'], ['#2b2d31', '#2b2d31', '#d3d6db', 1, 0, '#1f4fd1', '#d92b1b'],
  ['#1b1c21', '#e0262b', '#dfe3ea', 1, 0, '#17181c', '#d11f2a'], ['#19c8ff', '#9a6bff', '#bfe9ff', 0.6, 0.3, '#eef3fb', '#2b3a66'],
];
const PLATES = { bench: '#2f9e44', squat: '#1f4fd1', deadlift: '#d92b1b', shoulder: '#2f9e44', legpress: '#2f9e44' };
// 로딩 화면: 배경 img/hall.webp 를 구운 카메라 (docs/design/upgrade/title_scene.py 의 HALL 과 같아야 발이 바닥에 붙는다)
const HALL = { yaw: 0.86, pitch: 0.06, dist: 9.7, z: 0.95 };
function createView(canvas, mode = 'orbit') {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: mode === 'snap' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene(), world = new Group();
  world.rotation.x = -Math.PI / 2; scene.add(world);
  // 부드러운 방 빛(반사) + 하늘빛 + 그림자 드리우는 주 조명 + 뒤 테두리 빛
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  scene.environmentIntensity = 0.55;
  const sky = new HemisphereLight(0xf4f7ff, 0x7a7f90, 0.9); scene.add(sky);
  const key = new DirectionalLight(0xfff6ec, 2.1);
  key.position.copy(b2t(-3, -4.5, 9)); key.castShadow = true;
  const sc = key.shadow.camera; sc.left = sc.bottom = -3.4; sc.right = sc.top = 3.4; sc.near = 1; sc.far = 25;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  scene.add(key); scene.add(key.target); let lit = '';
  const rim = new DirectionalLight(0xdfe8ff, 1.2); rim.position.copy(b2t(4, 6, 4)); scene.add(rim);
  const hall = mode === 'splash';
  if (hall) { // 어두운 체육관의 따뜻한 조명: 양옆 주황 등이 몸 가장자리를 비춘다
    const side = new DirectionalLight(0xff8a30, 3.4); side.position.copy(b2t(-7, 6, 3)); scene.add(side);
    key.color.set(0xffdcb0); rim.color.set(0xff9a45); sky.color.set(0xffd2a0); sky.groundColor.set(0x20140c);
  }
  let ch = new Mascot(mode === 'iso');
  const cast = [ch]; // 화면 하나로 여러 사람을 번갈아 그릴 때 (who)
  if (mode === 'iso' && !SHAPES) import('./gear-shapes.js' + new URL(import.meta.url).search).then(m => { SHAPES = m.default; }).catch(() => { /* 없으면 가리지 않을 뿐 */ });
  const walls = {}; let wall = null, nowall = null; // 기구 종류 → 가림판 묶음
  function wallFor(kind) {
    const L = SHAPES && SHAPES[kind]; if (!L) return null;
    if (!walls[kind]) {
      nowall = nowall || new MeshBasicMaterial({ colorWrite: false }); const g = walls[kind] = new Group(); base.add(g);
      for (const s of L) {
        const box = s[0] === 'b', [x, y, z, ...q] = s.slice(box ? 4 : 3), geo = box ? new BoxGeometry(s[1], s[2], s[3]) : new CylinderGeometry(s[1], s[1], s[2], 16);
        if (s[0] === 'x') geo.rotateZ(Math.PI / 2); else if (s[0] === 'z') geo.rotateX(Math.PI / 2);
        const o = new Mesh(geo, nowall); o.position.set(x, y, z); if (q.length) o.quaternion.set(...q); o.renderOrder = -10; g.add(o); // 캐릭터보다 먼저: 깊이만 적는다
      }
    }
    return walls[kind];
  }
  const hideBehind = kind => { const w = kind ? wallFor(kind) : null; if (w === wall) return; if (wall) wall.visible = false; wall = w; if (w) w.visible = true; };
  const base = new Group(), place = new Group(); // 체육관: 기구 방향(base) → 기구 위 자리(place) → 캐릭터
  world.add(base); base.add(place); place.add(ch.outer);
  let shade = null;
  if (mode !== 'iso') { // 바닥 그림자 (바닥은 안 보이고 그림자만)
    const floor = new Mesh(new PlaneGeometry(8, 8), new ShadowMaterial({ opacity: 0.2 }));
    floor.receiveShadow = true; world.add(floor);
    const blob = new Mesh(new CircleGeometry(0.5, 40), new MeshBasicMaterial({ color: 0x0a1a40, transparent: true, opacity: 0.12, depthWrite: false })); blob.position.z = 0.004; blob.scale.y = 0.75; world.add(blob);
    // 진짜 사람 모습: 발밑에서 가장 진하고 바깥으로 풀리는 그늘
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(20,19,26,.62)'); q.addColorStop(0.5, 'rgba(20,19,26,.26)'); q.addColorStop(1, 'rgba(20,19,26,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
    const t = new Texture(c); t.needsUpdate = true; const soft = new Mesh(new PlaneGeometry(1.5, 1.05), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); soft.position.z = 0.005; world.add(soft);
    shade = [floor.material, blob, soft];
  }

  let camera;
  const orbit = { yaw: 0.45, pitch: 0.1, dist: 7.2, target: V(0, 0, 1.22) };
  if (mode === 'iso') {
    ch.outer.scale.setScalar(K);
    const r = Math.SQRT2;
    camera = new OrthographicCamera(-0.75 * r, 0.75 * r, 1.125 * r, -0.375 * r, 0.1, 100);
    const s60 = Math.sin(Math.PI / 3), c60 = 0.5, s45 = Math.SQRT1_2;
    camera.position.copy(b2t(s45 * s60 * 20, -s45 * s60 * 20, c60 * 20));
    camera.up.copy(b2t(-s45 * c60, s45 * c60, s60));
    camera.lookAt(0, 0, 0);
  } else if (mode === 'splash') {
    // 배경 그림 900x1950 의 카메라와 같고, 그중 위에서 140 부터 1280 만큼만 그린다 (index.html #spMan 자리)
    camera = new PerspectiveCamera(30, 900 / 1950, 0.1, 100); camera.setViewOffset(900, 1950, 0, 140, 900, 1280);
    Object.assign(orbit, { yaw: HALL.yaw, pitch: HALL.pitch, dist: HALL.dist }); orbit.target.z = HALL.z;
  } else {
    camera = new PerspectiveCamera(mode === 'snap' ? 22 : 30, 1, 0.1, 100);
  }
  function aimOrbit() {
    const { yaw, pitch, dist, target } = orbit, c = Math.cos(pitch);
    camera.position.copy(b2t(target.x + dist * Math.sin(yaw) * c, target.y - dist * Math.cos(yaw) * c, target.z + dist * Math.sin(pitch)));
    camera.up.set(0, 1, 0);
    camera.lookAt(b2t(target.x, target.y, target.z));
  }
  function size(w, h, dpr = Math.min(3, self.devicePixelRatio || 1)) {
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    if (camera.isPerspectiveCamera && !hall) { camera.aspect = w / h; camera.updateProjectionMatrix(); }
  }
  return {
    char: ch, orbit, renderer,
    // 체육관: 지금 그릴 사람을 바꿈 (0번부터). 사람마다 3D 화면을 켜면 휴대폰이 버거워서 한 화면을 돌려 쓴다
    who(i) {
      if (!cast[i]) { cast[i] = new Mascot(mode === 'iso'); cast[i].outer.scale.copy(ch.outer.scale); place.add(cast[i].outer); }
      ch = cast[i]; cast.forEach(c => { if (c) c.outer.visible = c === ch; });
    },
    set: o => ch.set(o), morph: (s, pump) => ch.morph(s, pump), stage: (a, b, k) => { ch.st = { a, b }; ch.act('stage', k); },
    gear: (lv, kind) => { ch.gear(lv, kind); if (mode === 'iso') hideBehind(kind); },
    walls: () => wall, // 검사용 (blender/human/gear-check.html)
    pose: (kind, t) => ch.act(kind, t, mode !== 'iso'),
    // 꾸미기 화면: 몸 전체 / 얼굴 가까이 볼 때 카메라 거리·높이
    framing: zoom => zoom === 'face'
      ? { dist: (ch.human && !ch.oldOn ? 1.95 : 1.55) * ch.shape.tall, z: (HEAD_Z - 0.05) * ch.shape.tall }
      : { dist: 7.2, z: 1.22 * ch.shape.tall },
    // 체육관: rot = 기구 방향(0~3) 또는 face = 걷는 방향 각도, loc·turn = 기구 위 자리
    placeIso({ rot = 0, loc = [0, 0, 0], turn = 0, face = null } = {}) {
      base.rotation.z = face === null ? rot * Math.PI / 2 : 0; if (face !== null) hideBehind(null);
      place.position.set(...loc);
      place.rotation.z = face === null ? turn : face;
    },
    size,
    render() {
      const real = !!ch.human && !ch.oldOn; // 진짜 사람 모습은 그늘이 있어야 얼굴이 또렷하다
      renderer.toneMapping = real ? 6 : ACESFilmicToneMapping; renderer.toneMappingExposure = real ? 1.12 : 1.08; // 6 = AgX: 사진처럼 차분한 색
      sky.intensity = real ? 0.34 : 0.9; key.intensity = real ? 4 : 2.1; rim.intensity = real ? 2.6 : 1.2; scene.environmentIntensity = real ? 0.28 : 0.55;
      if (hall) { sky.intensity = 0.22; key.intensity = 2.8; rim.intensity = 5; scene.environmentIntensity = 0.14; ch.human?.group.traverse(o => { if (o.userData.line) o.visible = false; }); } // 어두운 배경에서는 바깥선이 하얗게 떠 보인다
      if (shade) { shade[0].opacity = hall ? 0.5 : real ? 0.17 : 0.2; shade[1].visible = !real; shade[2].visible = real; }
      if (real) { // 조명 자리와 그림자 범위 (human3d.js studioLight)
        const l = ch.human.light(mode, orbit), id = JSON.stringify(l), at = b2t(...l.at);
        if (id !== lit) {
          lit = id; key.target.position.copy(at); key.position.copy(b2t(...l.key)).multiplyScalar(9).add(at); rim.position.copy(b2t(...l.rim)).multiplyScalar(8);
          sc.left = sc.bottom = -l.half; sc.right = sc.top = l.half; sc.near = 4; sc.far = 14; sc.updateProjectionMatrix(); key.shadow.normalBias = l.bias;
        }
      } else if (lit) { // 예전 모습으로 돌아가면 예전 조명
        lit = ''; key.target.position.set(0, 0, 0); key.position.copy(b2t(-3, -4.5, 9)); rim.position.copy(b2t(4, 6, 4));
        sc.left = sc.bottom = -3.4; sc.right = sc.top = 3.4; sc.near = 1; sc.far = 25; sc.updateProjectionMatrix(); key.shadow.normalBias = 0.02;
      }
      if (camera.isPerspectiveCamera) aimOrbit(); renderer.render(scene, camera);
    },
    dispose() { cast.forEach(c => c && c.free()); scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); },
  };
}

// 프로필 사진: 머리·어깨를 비스듬히 찍은 그림 (data: 주소)
function snapshot(opts, px = 256) {
  const c = document.createElement('canvas'), v = createView(c, 'snap');
  v.set(opts); v.pose('idle', 0.25);
  const tall = (opts.shape && opts.shape.tall) || 1;
  Object.assign(v.orbit, { yaw: 0.42, pitch: 0.08, dist: 2.3 * tall, target: V(0, 0, (HEAD_Z - 0.1) * tall) });
  v.size(px, px, 1); v.render();
  const url = c.toDataURL('image/png'); v.dispose();
  return url;
}

self.Char3D = { createView, snapshot, RANKS, K, ready, prepare, frame };
self.dispatchEvent(new Event('char3d-ready'));
