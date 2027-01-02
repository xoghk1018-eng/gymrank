// 짐랭크 사실적인 캐릭터 (2026-12-22). char3d.js 의 동작(손·발이 갈 자리)을 그대로 받아 진짜 사람 뼈대를 움직인다.
// 재료: human/*.bin.gz (만드는 법 blender/human/appexport.py). 좌표는 char3d.js 와 같다: z가 위, 앞 = -y.
import {
  BufferGeometry, BufferAttribute, Float32BufferAttribute, SkinnedMesh, Skeleton, Bone, Group, Mesh, TorusGeometry, CylinderGeometry, CircleGeometry, SphereGeometry, TubeGeometry, ShapeGeometry, Shape, CatmullRomCurve3, LatheGeometry,
  MeshBasicMaterial, MeshStandardMaterial, MeshPhysicalMaterial, Texture, SRGBColorSpace, Color, DoubleSide, Vector2, Vector3, Matrix4, Quaternion,
} from './vendor/three-lite.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const X = V(1, 0, 0), TALL = 2.465;              // 예전 캐릭터의 머리 꼭대기 높이
const OLD = { hipZ: -0.5, shZ: 0.3, arm: 0.96, stand: 1.02 }; // 예전 몸: 엉덩이·어깨 높이, 팔 길이, 서 있을 때 엉덩이~발목

// ---------- 재료 파일 ----------
export function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), T = { uint8: Uint8Array, uint16: Uint16Array, int8: Int8Array };
  const get = k => { const a = meta.a[k]; return a && new T[a.t](buf, 4 + n + a.o, a.n); };
  const pos = k => { const a = meta.a[k], q = get(k), o = new Float32Array(q.length); for (let i = 0; i < q.length; i++) o[i] = a.lo[i % 3] + q[i] * a.sc[i % 3]; return meta.sex === 'f' && /^(body|top\.|bot\.)/.test(k) ? figure(o, meta) : o; };
  return { meta, get, pos };
}

// 여자 몸통 (2026-12-29 사용자 "인터넷에서 여자 신체를 참고해서"): 만들어 둔 몸은 가슴 바로 밑(키의 65%)이 가장 가늘고 그 아래가 고깔처럼 퍼졌다.
// 한국 20~30대 여성 1,344명 평균(남영란·이은영 2020, 사이즈코리아)은 허리가 키의 60%, 엉덩이가 49% 높이. 갈비뼈는 넓히고 허리를 제자리로 내린다.
// 몸과 옷에 똑같이 써서 옷과 살의 사이는 그대로다. 팔은 안 건드린다. [키에서의 높이, 좌우, 앞뒤]
const FIGURE = [[0.505, 1, 1], [0.53, 0.975, 0.99], [0.555, 0.92, 0.96], [0.58, 0.865, 0.90], [0.61, 0.855, 0.87], [0.64, 0.945, 0.92], [0.67, 1.035, 0.99], [0.70, 1.03, 1], [0.735, 1, 1]];
export function figureAt(r) {
  if (r <= FIGURE[0][0] || r >= FIGURE[FIGURE.length - 1][0]) return [1, 1];
  const n = FIGURE.length, i = FIGURE.findIndex(q => q[0] > r) - 1, A = FIGURE[i], B = FIGURE[i + 1], h = B[0] - A[0], t = (r - A[0]) / h;
  const sl = (j, c) => j <= 0 || j >= n - 1 ? 0 : (FIGURE[j + 1][c] - FIGURE[j - 1][c]) / (FIGURE[j + 1][0] - FIGURE[j - 1][0]); // 매끈한 곡선으로 잇는다
  return [1, 2].map(c => { const a = t * t; return A[c] * (1 + a * (2 * t - 3)) + B[c] * a * (3 - 2 * t) + h * (sl(i, c) * t * (1 - t) ** 2 - sl(i + 1, c) * a * (1 - t)); });
}
export function figure(p, meta) {
  const y0 = meta.rest.spine_02[0][1];
  for (let i = 0; i < p.length; i += 3) { const [sx, sy] = figureAt((p[i + 2] - meta.z0) / meta.ht); if (sx === 1 && sy === 1) continue; const t = clamp((Math.abs(p[i]) - 0.19) / 0.04, 0, 1), k = 1 - t * t * (3 - 2 * t); p[i] *= 1 + (sx - 1) * k; p[i + 1] = y0 + (p[i + 1] - y0) * (1 + (sy - 1) * k); }
  return p;
}
// ---------- 체형: 부위마다 굵기 [좌우, 앞뒤] ----------
// arm·chest·back·leg: 부위별 근육 (없으면 muscle). pump: 커지는 순간에만 잠깐 더 부푸는 만큼 {arm: 0.2}
export function girth({ wide = 1, fat = 0, muscle = 0.2, arm = muscle, chest: pec = muscle, back = muscle, leg = muscle, cut = 0 } = {}, fem = false, pump = {}) {
  const w = fem ? cut : 0, slim = 1 - 0.11 * w * clamp(muscle, 0, 1); // 여자 마른 체형: 엉덩이·팔다리가 덜 커져 허리에서 부드럽게 이어진다 (2026-12-29 사용자)
  const F = fem ? 1 : 0; // 여자: 살은 배보다 엉덩이·허벅지에 붙고, 어깨·팔은 덜 넓어진다 (2026-12-29 사용자)
  const g = 1 + (wide - 1) * (fem ? 0.5 : 0.75), f = Math.max(0, fat), thin = Math.min(0, fat), m = muscle, l = 0.85 + 0.15 * wide, c = v => clamp(v, 0.74, 1.7);
  const chest = [c(g * (0.925 + (fem ? 0.125 : 0.24) * pec - (0.09 - 0.05 * F) * f + 0.03 * thin)), c(g * (0.9 + (fem ? 0.17 : 0.24) * pec + 0.02 * f + 0.05 * thin))], waist = [c(g * (0.99 + (0.25 - 0.29 * F) * f + 0.05 * thin - (fem ? 0.21 : 0.23) * back)), c(g * (0.98 + (0.52 - 0.49 * F) * f + 0.05 * thin - 0.05 * back))];
  if (cut) { const s = cut * clamp(m, 0, 1) ** 0.6; waist[0] = Math.max(0.68, waist[0] - 0.035 * cut - (fem ? 0.065 : 0.085) * s); waist[1] = Math.max(0.7, waist[1] - 0.01 * cut - (fem ? 0.09 : 0.03) * s); } // 마른 체형: 근육이 붙을수록 허리가 더 잘록해진다
  const lat = [0, 1].map(i => waist[i] + (chest[i] - waist[i]) * (0.45 + (i ? 0.1 : 0.62) * back)); // 광배: 근육이 붙을수록 등 가운데가 가슴 너비를 따라가 역삼각형이 된다
  const up = k => 1 + (pump[k] || 0); chest[0] *= 1 + (pump.chest || 0) * 0.45; chest[1] *= up('chest'); lat[0] *= up('back');
  return {
    chest, waist, lat, hip: [c(g * slim * (0.99 + (0.13 - 0.15 * F) * f + 0.03 * thin + (fem ? 0.01 : 0) * m)), c(g * slim * (0.99 + (0.2 - 0.17 * F) * f + (fem ? 0.04 : 0) * m))],
    arm: c(l * (0.76 + (fem ? 0.33 : 0.45) * arm + (0.2 + 0.04 * F) * f) * up('arm')), fore: c(l * (0.84 + (fem ? 0.2 : 0.33) * arm + 0.12 * f) * (1 + (pump.arm || 0) * 0.5)),
    leg: c(l * (0.82 + (fem ? 0.46 - 0.15 * w : 0.4) * leg + (0.28 - 0.02 * F) * f) * up('leg')), calf: c(l * (0.85 + (0.35 - 0.12 * w) * leg + (0.16 + 0.03 * F) * f) * (1 + (pump.leg || 0) * 0.6)), neck: c(0.93 + (fem ? 0.1 : 0.2) * m + 0.14 * f),
  };
}

// 몸에 살이 있으면 얼굴도 통통하게: 얼굴형 'chubby' 를 얼마나 섞을지 (0.05 단위라 레벨이 조금 올라도 얼굴을 매번 새로 만들지 않는다)
export function facePuff(fat = 0, faceShape = '') { return Math.round(Math.max(0, fat) * (faceShape === 'chubby' ? 0.7 : 1.5) * 20) / 20; }

// ---------- 뼈대 ----------
const STANDING = ['stage', 'idle', 'walk', 'run', 'squat', 'deadlift', 'curl', 'press', 'row', 'raise', 'lunge', 'rest', 'drink'], HANG = ['pullup', 'pullbar'];
const GRIP = 0.042;                              // 손 가운데에서 쥔 봉 가운데까지 (약 3cm)
const DROP = 0.13;                               // 어깨를 내리는 각도(라디안)
const SIDE = ['raise', 'lunge'];                 // 덤벨을 앞뒤로 쥐는 동작 (엄지가 앞)
const FREE = ['idle', 'walk', 'run', 'drink'];   // 손이 아무것도 안 잡고 있는 동작
const basis = (dir, side) => { const z = dir.clone().normalize(), y = side.clone().addScaledVector(z, -side.dot(z)).normalize(); return new Matrix4().makeBasis(new Vector3().crossVectors(y, z), y, z); };
const rot = (d0, s0, d1, s1) => basis(d1, s1).multiply(basis(d0, s0).transpose());
const about = (axis, a) => new Matrix4().makeRotationAxis(axis, a);
// 방향 a 에서 b 로 k 만큼 돌리기. 정반대 방향이면 옆으로 돌린다
function turnTo(a, b, k) { const x = new Vector3().crossVectors(a, b), n = x.length(), t = Math.atan2(n, a.dot(b)); if (n < 1e-3) { if (t < 1) return a.clone().lerp(b, k).normalize(); x.crossVectors(a, V(0, 1, 0)); } return a.clone().applyMatrix4(about(x.normalize(), t * k)); }
// 보디빌딩 대회 포즈 (자세 설명: strengthlog.com/bodybuilding-poses). 앞 = -y, sx = 1 이 캐릭터 왼쪽.
// arm: u·f = 위팔·아래팔 방향, 또는 to = 손이 닿을 자리 [뼈, 좌우, 앞뒤, 높이(엉덩이 0 ~ 어깨 1)] + pole = 팔꿈치가 나가는 쪽. want = 검지 쪽이 보는 방향, fist = 주먹
// feet: 발 자리 [오른, 왼], 높이가 0.08 보다 높으면 발끝으로 선다. drop = 무릎을 굽힌 만큼, clav = 어깨를 내린 만큼, lat = 광배를 옆으로 펴는 만큼(등 근육이 많을수록 더 펴진다)
const two = (x, y = 0) => [[-x, y, 0.08], [x, -y, 0.08]], P0 = { pitch: 0, nod: 0, drop: 0, clav: 0, lat: 0, feet: two(0.21) };
export const STAGE = {
  rest: { ...P0, clav: DROP, arm: sx => ({ u: [sx * 0.28, 0, -1], f: [sx * 0.08, -0.3, -1], pole: [0, 1, 0], want: [-sx * 0.3, -1, 0], fist: 0, curl: 0.3 }) },
  frontDouble: { ...P0, pitch: -0.03, feet: two(0.25, 0.05), drop: 0.02, arm: sx => ({ u: [sx, -0.12, 0.2], f: [-sx * 0.48, -0.12, 1], pole: [sx, 0, -0.4], want: [sx * 0.3, 0.95, 0] }) },
  backDouble: { ...P0, lat: 0.5, pitch: -0.07, nod: 0.03, feet: [[-0.24, -0.02, 0.08], [0.24, 0.24, 0.17]], drop: 0.05, arm: sx => ({ u: [sx, 0.02, 0.2], f: [-sx * 0.48, -0.08, 1], pole: [sx, 0, -0.4], want: [sx * 0.3, 0.95, 0] }) },
  frontLat: { ...P0, pitch: 0.03, feet: two(0.23), drop: 0.015, clav: 0.05, lat: 1, arm: sx => ({ to: ['spine_01', sx * 0.24, -0.07, 0.36], pole: [sx, -0.45, 0.1], want: [0, 0.5, 1] }) },
  backLat: { ...P0, lat: 1, pitch: -0.02, feet: [[-0.23, -0.02, 0.08], [0.24, 0.22, 0.17]], drop: 0.05, clav: 0.05, arm: sx => ({ to: ['spine_01', sx * 0.24, -0.04, 0.36], pole: [sx, -0.35, 0.1], want: [0, 0.5, 1] }) },
  sideChest: { ...P0, pitch: -0.05, feet: [[-0.17, -0.04, 0.08], [0.17, -0.1, 0.15]], drop: 0.07, clav: 0.04, arm: (sx, i) => i ? { to: ['spine_03', 0.04, -0.33, 0.62], pole: [0.7, 0.8, -0.5], want: [0, 0, 1] } : { to: ['spine_03', 0.1, -0.39, 0.65], pole: [-1, 0, -0.5], want: [0, 0, 1], fist: 0.3, curl: 0.8 } },
  sideTriceps: { ...P0, pitch: -0.03, feet: [[-0.18, 0.02, 0.08], [0.18, -0.2, 0.08]], drop: 0.03, clav: 0.06, arm: (sx, i) => i ? { u: [-0.05, 0.27, -1], f: [-0.14, 0.3, -1], pole: [0.3, 1, 0], want: [0, -1, 0] } : { hold: 1, pole: [-1, 0.6, 0], want: [0, 0, 1], fist: 0.3, curl: 0.8 } },
  absThigh: { ...P0, pitch: 0.05, nod: 0.02, feet: [[-0.22, 0.06, 0.08], [0.22, -0.24, 0.08]], drop: 0.05, clav: -0.1, arm: sx => ({ to: ['head', sx * 0.09, 0.2, 0.12], pole: [sx, -0.35, 0.6], want: [0, 0, -1], fist: 0, curl: 0.35 }) },
  mostMuscular: { ...P0, pitch: 0.2, nod: -0.16, feet: [[-0.25, 0.08, 0.08], [0.25, -0.16, 0.08]], drop: 0.07, clav: -0.05, arm: sx => ({ to: ['spine_02', sx * 0.12, -0.42, 0.48], pole: [sx, 0.1, 0.35], want: [-sx, 0, 0.6] }) },
};
export class Rig {
  constructor(meta, shape) {
    this.meta = meta; this.k = TALL / meta.ht; this.fem = meta.sex === 'f';
    this.h = {}; for (const b of meta.bones) this.h[b] = V(...meta.rest[b][0]);
    this.i = Object.fromEntries(meta.bones.map((b, i) => [b, i])); this.m = meta.bones.map(() => new Matrix4());
    const h = this.h, k = this.k, mid = (a, b) => a.clone().add(b).multiplyScalar(0.5);
    this.hipM = mid(h.thigh_l, h.thigh_r); this.shM = mid(h.upperarm_l, h.upperarm_r);
    this.palmLen = h.middle_01_l.distanceTo(h.hand_l) * 0.8;
    this.ua = h.upperarm_l.distanceTo(h.lowerarm_l) * k; this.fa = (h.lowerarm_l.distanceTo(h.hand_l) + this.palmLen) * k;
    this.th = h.thigh_l.distanceTo(h.calf_l) * k; this.sh = h.calf_l.distanceTo(h.foot_l) * k;
    this.ankleZ = (h.foot_l.z - (meta.sole ?? meta.z0)) * k;
    this.setShape(shape);
  }
  // def: 근육 선이 보이는 만큼 [팔, 가슴, 등, 다리]. 마른 체형(cut)만
  setShape(shape, pump) { { const { cut = 0, muscle = 0, arm = muscle, chest = muscle, back = muscle, leg = muscle } = shape || {}; this.def = this.def || new Float32Array(4); [arm, chest, back, leg].forEach((v, i) => { this.def[i] = cut * clamp(v, 0, 1) ** 0.7 * (this.fem ? [0.85, 0.4, 0.85, 0.8][i] : 1); }); }
    this.g = girth(shape || {}, this.fem, pump); const { muscle = 0.2, back = muscle } = shape || {}; this.flare = 0.7 * clamp(back, 0, 1) ** 0.6 * Math.max(0, 1 + ((pump && pump.open) || 0)); } // flare: 광배 포즈에서 등이 옆으로 펴지는 만큼. pump.open: -1 = 다 모음, 0 = 폄, 0보다 크면 더 활짝
  // 대회 포즈: this.stage = {a, b, k} (a 포즈에서 b 포즈로 k 만큼). 몸 전체 = stand(), 팔 = stageArm()
  stand() { const { a = 'rest', b = a, k = 1 } = this.stage || {}, A = STAGE[a], B = STAGE[b], m = (p, q) => p + (q - p) * k; return { pitch: m(A.pitch, B.pitch), nod: m(A.nod, B.nod), drop: m(A.drop, B.drop), clav: m(A.clav, B.clav), lat: m(A.lat, B.lat), feet: A.feet.map((f, i) => f.map((v, c) => m(v, B.feet[i][c]))) }; }
  // 팔 하나: 손이 닿을 자리는 몸 크기를 따라가고(at), 두 포즈 사이는 위팔·아래팔 방향을 돌려서 잇는다
  stageArm(i, S, at) {
    const { a = 'rest', b = a, k = 1 } = this.stage || {}, sx = i ? 1 : -1, T = this.shM.z - this.hipM.z, un = v => V(...v).normalize();
    const one = n => { const p = STAGE[n].arm(sx, i); let u, f, pole;
      if (p.hold) { const L = STAGE[n].arm(1, 1), So = at('clavicle_l', this.h.upperarm_l), t = So.addScaledVector(un(L.u), this.ua).addScaledVector(un(L.f), this.fa - 0.1).add(V(-0.03, 0.04, 0)), q = Rig.ik(S, t, this.ua, this.fa, V(...p.pole)); u = q.joint.clone().sub(S).normalize(); f = q.end.clone().sub(q.joint).normalize(); pole = q.pole; } // 반대쪽 손목 잡기
      else if (p.u) { const out = n === 'rest' && this.fem ? sx * 0.75 * Math.max(0, this.g.hip[0] - 1) : 0; u = un([p.u[0] + out, p.u[1], p.u[2]]); /* 엉덩이가 넓으면 팔을 조금 벌려 손이 묻히지 않게 */ f = un(p.f); pole = un(p.pole); }
      else { const [bone, x, y, z] = p.to, t = bone === 'head' ? at('head', this.h.head.clone().add(V(x, y, z).divideScalar(this.k))) : at(bone, this.hipM.clone().add(V(x / this.k, y / this.k, z * T))); if (p.off) t.add(V(...p.off)); const q = Rig.ik(S, t, this.ua, this.fa, V(...p.pole)); u = q.joint.clone().sub(S).normalize(); f = q.end.clone().sub(q.joint).normalize(); pole = q.pole; }
      return { u, f, pole, want: un(p.want), fist: p.fist ?? 1, curl: p.curl ?? 1 }; };
    const A = one(a), B = a === b ? A : one(b), m = (p, q) => p + (q - p) * k, u = turnTo(A.u, B.u, k), f = turnTo(A.f, B.f, k), joint = S.clone().addScaledVector(u, this.ua), end = joint.clone().addScaledVector(f, this.fa);
    const line = end.clone().sub(S).normalize(), pole = u.clone().addScaledVector(line, -u.dot(line)).addScaledVector(turnTo(A.pole, B.pole, k), 0.15); pole.addScaledVector(line, -pole.dot(line)).normalize();
    return { joint, end, pole, f: 1, want: turnTo(A.want, B.want, k), fist: m(A.fist, B.fist), curl: m(A.curl, B.curl) };
  }
  // 두 마디로 자리에 닿기. 모자라면 최대 25%까지 팔을 늘인다(옆에서 봐도 티가 안 남)
  static ik(s, t, a, b, pole, more = 1.25) {
    const v = t.clone().sub(s), d = Math.max(1e-4, v.length()), f = clamp(d / ((a + b) * 0.996), 1, more); a *= f; b *= f;
    const dist = clamp(d, Math.abs(a - b) + 1e-3, (a + b) * 0.996), u = v.divideScalar(d), al = (a * a - b * b + dist * dist) / (2 * dist), hgt = Math.sqrt(Math.max(0, a * a - al * al));
    const p = pole.clone().addScaledVector(u, -pole.dot(u)); if (p.length() < 1e-5) p.set(0, -1, 0); p.normalize();
    return { joint: s.clone().addScaledVector(u, al).addScaledVector(p, hgt), end: s.clone().addScaledVector(u, dist), pole: p, f };
  }
  // 뼈 하나: 쉬는 자세의 h → 새 자리 p, 돌리기 R, 크기 [좌우, 앞뒤, 길이]는 뼈 방향 기준
  put(name, p, R, dir, side, g, len = 1) {
    const S = basis(dir, side), k = this.k, m = this.m[this.i[name]];
    m.makeTranslation(p.x, p.y, p.z).multiply(R).multiply(S.clone().scale(V(k * g, k * g, k * len))).multiply(S.transpose()).multiply(new Matrix4().makeTranslation(-this.h[name].x, -this.h[name].y, -this.h[name].z));
    return m;
  }
  solve(kind, body, pitch, hands, feet, elbowPole, kneePole, nod = 0) {
    const { h, k, g, i: I, m: M } = this, out = { palm: [], elbow: [], hip: [], knee: [], ankle: [], fore: [], bar: null };
    const Rp = new Matrix4().makeRotationX(pitch), old = (x, y, z) => V(x, y, z).applyMatrix4(Rp).add(V(...body));
    const oldHip = old(0, 0, OLD.hipZ), oldSh = old(0, 0, OLD.shZ), H = hands.map(p => V(...p)), F = feet.map(p => V(...p));
    const armK = (this.ua + this.fa) / OLD.arm, legK = (this.th + this.sh) * 0.985 / OLD.stand, torso = this.shM.clone().sub(this.hipM).multiplyScalar(k).applyMatrix4(Rp);
    const stage = kind === 'stage' && this.stand();
    // 1) 몸 놓기: 서 있으면 다리 길이에 맞춰, 매달리면 손에 맞춰, 앉거나 누우면 엉덩이 자리에
    const hip = oldHip.clone();
    if (STANDING.includes(kind)) { const base = 0.08; hip.z = this.ankleZ + (oldHip.z - base - (stage ? stage.drop : 0)) * legK; }
    else if (HANG.includes(kind)) { const b = H[0].clone().add(H[1]).multiplyScalar(0.5); hip.copy(b).add(oldSh.sub(b).multiplyScalar(armK)).sub(torso); F.forEach(f => f.sub(oldHip).multiplyScalar(1.12).add(hip)); }
    // 2) 몸통: 허리는 기울기를 나눠 갖는다
    const trunk = (name, gg) => { const c = this.hipM, d = V(gg[0] * k, gg[1] * k, k); M[I[name]].makeTranslation(hip.x, hip.y, hip.z).multiply(Rp).scale(d).multiply(new Matrix4().makeTranslation(-c.x, -c.y, -c.z)); };
    const fl = stage ? stage.lat * this.flare : 0, w = [g.waist[0] * (1 - fl * 0.2), g.waist[1]], c = [g.chest[0] * (1 + fl * 0.42), g.chest[1]]; // 광배 펴기: 등 가운데가 가장 넓게, 가슴은 따라서 조금
    trunk('pelvis', g.hip); trunk('spine_01', w); trunk('spine_02', [g.lat[0] * (1 + fl), g.lat[1]]); trunk('spine_03', c);
    for (const s of ['l', 'r']) { // 어깨: 팔을 내리고 있을 때는 힘을 빼고 내려온다
      const q = M[I['clavicle_' + s]].copy(M[I.spine_03]), c0 = h['clavicle_' + s];
      const down = stage ? stage.clav : DROP; if (stage || FREE.includes(kind) || kind === 'rest') q.multiply(new Matrix4().makeTranslation(c0.x, c0.y, c0.z)).multiply(new Matrix4().makeRotationY((s === 'l' ? 1 : -1) * down)).multiply(new Matrix4().makeTranslation(-c0.x, -c0.y, -c0.z));
    }
    const at = (b, p) => V(...(p.isVector3 ? p.toArray() : p)).applyMatrix4(M[I[b]]); out.at = at;
    // 3) 목과 머리
    const face = new Matrix4().makeRotationX(pitch + nod * 0.45), face2 = new Matrix4().makeRotationX(pitch + nod);
    const np = at('spine_03', h.neck_01), nm = M[I.neck_01].makeTranslation(np.x, np.y, np.z).multiply(face).scale(V(k * g.neck, k * g.neck, k)).multiply(new Matrix4().makeTranslation(-h.neck_01.x, -h.neck_01.y, -h.neck_01.z));
    const hp = h.head.clone().applyMatrix4(nm); M[I.head].makeTranslation(hp.x, hp.y, hp.z).multiply(face2).scale(V(k, k, k)).multiply(new Matrix4().makeTranslation(-h.head.x, -h.head.y, -h.head.z));
    // 스쿼트: 바벨을 이 몸의 등 위(승모근)에 올린다
    if (kind === 'squat' && this.trap) { const b = at('spine_03', this.trap); out.bar = b; H.forEach((p, i) => p.set(i ? 0.58 : -0.58, b.y, b.z)); }
    // 4) 팔다리. 예전 순서: 0 = 화면 왼쪽(-x) = 뼈대 r
    ['r', 'l'].forEach((s, i) => {
      const sx = i ? 1 : -1, up = h['upperarm_' + s], lo = h['lowerarm_' + s], hd = h['hand_' + s], fwd = V(0, -1, 0);
      // 다리
      const a = at('pelvis', h['thigh_' + s]), sole = this.sole(kind, F[i]), ank = F[i].clone().add(V(0, 0, 1).applyMatrix4(sole).multiplyScalar(this.ankleZ - 0.08));
      if (kind === 'legpress') ank.copy(F[i]).add(V(0, 0, 1).applyMatrix4(sole).multiplyScalar(this.ankleZ - 0.06));
      const L = Rig.ik(a, ank, this.th, this.sh, V(kneePole[0] * sx, kneePole[1], kneePole[2]), 1.08), t0 = h['calf_' + s].clone().sub(h['thigh_' + s]), t1 = h['foot_' + s].clone().sub(h['calf_' + s]), bk = V(0, 1, 0);
      const back = L.pole.clone().negate();      // 정강이가 접히는 쪽
      this.put('thigh_' + s, a, rot(t0, bk, L.joint.clone().sub(a), back), t0, bk, g.leg, L.f); this.put('calf_' + s, L.joint, rot(t1, bk, L.end.clone().sub(L.joint), back), t1, bk, g.calf, L.f);
      const fm = M[I['foot_' + s]].makeTranslation(L.end.x, L.end.y, L.end.z).multiply(sole).scale(V(k, k, k)).multiply(new Matrix4().makeTranslation(-h['foot_' + s].x, -h['foot_' + s].y, -h['foot_' + s].z)); M[I['ball_' + s]].copy(fm);
      out.hip[i] = a; out.knee[i] = L.joint; out.ankle[i] = L.end;
      // 팔
      const S = at('clavicle_' + s, up), target = H[i]; let tuck = 1;
      if (FREE.includes(kind) && !(kind === 'drink' && i === 1)) { const os = old(sx * 0.3, 0, OLD.shZ); target.sub(os).multiplyScalar(armK * 0.985).add(S); target.x = S.x + sx * (0.1 + Math.max(0.05 * Math.max(0, g.waist[0] - 1), this.fem ? 0.2 * Math.max(0, g.hip[0] - 1) : 0)); }
      if (kind === 'rest') target.copy(L.joint).add(V(sx * 0.01, 0.02, 0.09));
      if (kind === 'drink' && i === 1) target.y += 0.07;
      if (!FREE.includes(kind) && kind !== 'rest' && !stage) { // 봉은 손 가운데가 아니라 손바닥에 닿는다: 손을 그만큼 손등 쪽으로
        const a0 = h['index_01_' + s].clone().sub(h['pinky_01_' + s]), d0 = h['middle_01_' + s].clone().sub(hd), n0 = new Vector3().crossVectors(d0, a0), side = Math.sign(h['thumb_03_' + s].clone().sub(hd).dot(n0)) || 1;
        const f = Rig.ik(S, target, this.ua, this.fa, V(elbowPole[0] * sx, elbowPole[1], elbowPole[2])), dir = f.end.clone().sub(f.joint).normalize(); if (kind === 'curl') tuck = clamp((dir.z + 0.65) / 0.7, 0, 1);
        const w = kind === 'curl' ? V(sx * tuck, -(1 - tuck), 0) : SIDE.includes(kind) ? V(0, -1, 0) : V(-sx, 0, 0); target.addScaledVector(new Vector3().crossVectors(dir, w).normalize(), -side * GRIP);
      }
      const A = stage ? this.stageArm(i, S, at) : Rig.ik(S, target, this.ua, this.fa, V(elbowPole[0] * sx, elbowPole[1], elbowPole[2])), flex = A.pole.clone().negate();
      const u0 = lo.clone().sub(up), f0 = hd.clone().sub(lo), f1 = A.end.clone().sub(A.joint).normalize();
      // 위팔 비틀림: 어깨에서 다 돌면 겨드랑이 옷이 꼬이므로, 많이 돌 때는 조금만 돌고 나머지는 팔꿈치가 맡는다
      const u1 = A.joint.clone().sub(S).normalize(), ur = u0.clone().normalize().applyMatrix4(Rp), ax = new Vector3().crossVectors(ur, u1), Ru = rot(u0, fwd, u1, flex);
      if (ax.length() > 1e-4) {
        const v0 = fwd.clone().applyMatrix4(Rp).applyMatrix4(about(ax.normalize(), ur.angleTo(u1))), v1 = fwd.clone().applyMatrix4(Ru); for (const q of [v0, v1]) q.addScaledVector(u1, -q.dot(u1)).normalize();
        const a = Math.atan2(new Vector3().crossVectors(v0, v1).dot(u1), v0.dot(v1)), over = Math.max(0, Math.abs(a) - 0.5); if (over) Ru.premultiply(about(u1, -Math.sign(a) * over * 0.85)); (out.twist = out.twist || [])[i] = a;
      }
      this.put('upperarm_' + s, S, Ru, u0, fwd, g.arm * (stage ? 1 + 0.05 * A.fist : 1), A.f); // 힘을 주면 알통
      // 손: 잡는 방향에 맞춰 돌리고, 아래팔이 절반을 나눠 돈다
      const hd0 = h['middle_01_' + s].clone().sub(hd), ac0 = h['index_01_' + s].clone().sub(h['pinky_01_' + s]);
      const want = stage ? A.want : kind === 'curl' ? V(sx * tuck, -(1 - tuck), 0) : SIDE.includes(kind) ? V(0, -1, 0) : FREE.includes(kind) ? V(-sx * 0.35, -1, 0) : V(-sx, 0, 0);
      const Rh = rot(hd0, ac0, f1, want), Rf = rot(f0, fwd, f1, flex);
      const q0 = ac0.clone().applyMatrix4(rot(hd0, fwd, f1, flex)), q1 = ac0.clone().applyMatrix4(Rh); for (const q of [q0, q1]) q.addScaledVector(f1, -q.dot(f1)).normalize();
      const tw = Math.atan2(new Vector3().crossVectors(q0, q1).dot(f1), q0.dot(q1));
      this.put('lowerarm_' + s, A.joint, about(f1, tw * 0.5).multiply(Rf), f0, fwd, g.fore, A.f);
      const wrist = A.end.clone().addScaledVector(f1, -this.palmLen * k);
      const hm = M[I['hand_' + s]].makeTranslation(wrist.x, wrist.y, wrist.z).multiply(Rh).scale(V(k, k, k)).multiply(new Matrix4().makeTranslation(-hd.x, -hd.y, -hd.z));
      this.fingers(s, hm, hd0, ac0, stage ? A.curl : FREE.includes(kind) && !(kind === 'drink' && i === 1) ? 0.3 : kind === 'rest' ? 0.35 : 1, stage ? A.fist : 0);
      out.palm[i] = A.end; out.elbow[i] = A.joint; out.fore[i] = [A.joint, wrist];
    });
    return out;
  }
  // 발바닥이 향하는 방향
  sole(kind, f) {
    const a = kind === 'stage' ? clamp((f.z - 0.08) * 5, 0, 0.8) : kind === 'legpress' ? -2.07 : kind === 'rower' ? -0.96 : HANG.includes(kind) ? 0.95 : ['walk', 'run', 'lunge'].includes(kind) ? clamp((f.z - 0.08) * 3.2 + Math.max(0, f.y - 0.12) * 0.8, 0, 0.7) - Math.max(0, -f.y - 0.18) * 1.2 : 0;
    return new Matrix4().makeRotationX(a);
  }
  // 손가락 오므리기 (amount 1 = 봉을 쥠)
  fingers(s, hm, d0, a0, amount, fist = 0) {
    const h = this.h, axis = a0.clone().addScaledVector(d0, -a0.dot(d0) / d0.lengthSq()).normalize(), thumb = h['thumb_03_' + s].clone().sub(h['hand_' + s]);
    const palm = new Vector3().crossVectors(d0, axis).normalize(), side = Math.sign(thumb.dot(palm)) || 1, sign = Math.sign(d0.clone().applyMatrix4(about(axis, 0.1)).dot(palm)) * side;
    const turn = (p, a, ax) => new Matrix4().makeTranslation(p.x, p.y, p.z).multiply(about(ax, a)).multiply(new Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    for (const f of ['index', 'middle', 'ring', 'pinky']) { let m = hm; ['01', '02', '03'].forEach((j, i) => { m = m.clone().multiply(turn(h[`${f}_${j}_${s}`], sign * amount * ([1.2, 1.35, 0.8][i] + [0.22, 0.3, 0.3][i] * fist), axis)); this.m[this.i[`${f}_${j}_${s}`]].copy(m); }); }
    const T = ['01', '02', '03'].map(j => `thumb_${j}_${s}`), loc = []; let m = new Matrix4(); T.forEach((n, i) => loc.push((m = m.clone().multiply(turn(h[n], sign * amount * [0.35, 0.35, 0.5][i], axis)))));
    if (fist > 0) this.thumbOver(s, T, loc, hm, fist, palm.multiplyScalar(side));
    T.forEach((n, i) => this.m[this.i[n]].copy(hm).multiply(loc[i]));
  }
  // 주먹: 엄지 끝을 접은 가운뎃손가락 마디 위에 올린다 (끝 마디부터 조금씩 돌려 맞추기)
  thumbOver(s, T, loc, hm, fist, palm) {
    const h = this.h, back = hm.clone().invert(), on = n => h[n].clone().applyMatrix4(this.m[this.i[n]]).applyMatrix4(back), goal = on(`middle_02_${s}`).lerp(on(`middle_03_${s}`), 0.45).addScaledVector(palm, this.palmLen * 0.17);
    const rest = h[T[2]].clone().addScaledVector(h[T[2]].clone().sub(h[T[1]]), 0.85), end = () => rest.clone().applyMatrix4(loc[2]);
    const aim = end().lerp(goal, fist);
    for (let n = 0; n < 12; n++) for (const j of [2, 1, 0]) {
      const p = h[T[j]].clone().applyMatrix4(loc[j]), a = end().sub(p).normalize(), b = aim.clone().sub(p).normalize(), x = new Vector3().crossVectors(a, b), t = Math.min(0.12, Math.atan2(x.length(), a.dot(b)) * 0.6); if (x.length() < 1e-5) continue;
      const q = new Matrix4().makeTranslation(p.x, p.y, p.z).multiply(about(x.normalize(), t)).multiply(new Matrix4().makeTranslation(-p.x, -p.y, -p.z)); for (let i = j; i < 3; i++) loc[i] = q.clone().multiply(loc[i]);
    }
  }
}

// ---------- 고르는 값 → 재료 ----------
const HAIR = { layered: 'layered', short: 'short', twoblock: 'twoblock', dandy: 'dandy', slick: 'slick', buzz: 'buzz', spiky: 'spiky', perm: 'perm', bob: 'bob', sidebob: 'sidebob', long: 'long', ponytail: 'ponytail', bun: 'bun', pigtails: 'pigtails', bald: null };
export const hairFile = id => (id in HAIR ? HAIR[id] : 'short');
const HIDE = { tee: 1, hoodie: 4, wind: 64, shorts: 8, pants: 16 };
// 골지(목·손목·밑단)·주머니에 쓰는 짝색: 밝은 옷은 어둡게, 어두운 옷은 밝게
export function trimColor(hex) { const c = new Color(hex), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; return l > 0.05 ? c.multiplyScalar(0.34) : c.lerp(new Color(0.55, 0.56, 0.6), 0.45); }

// 반바지 옆줄: 어두운 바지는 흰 줄, 밝은 바지는 짙은 줄
export function stripeColor(hex) { const c = new Color(hex), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; return l > 0.4 ? c.multiplyScalar(0.25) : new Color(0.8, 0.8, 0.82); }

// ---------- 천 (2026-12-22): 주름·골지·올을 그림 파일 없이 빛으로 그린다 ----------
// vP = 안 움직인 몸에서의 자리. 자세가 바뀌어도 무늬가 옷에 붙어 있다
const NOISE = `
  float cH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float cN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(cH(i),cH(i+vec3(1,0,0)),f.x),mix(cH(i+vec3(0,1,0)),cH(i+vec3(1,1,0)),f.x),f.y),mix(mix(cH(i+vec3(0,0,1)),cH(i+vec3(1,0,1)),f.x),mix(cH(i+vec3(0,1,1)),cH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const FOLD = `
  vec3 cP=vec3(abs(vP.x),vP.yz); float cJ=0.; for(int i=0;i<4;i++){vec3 d=(cP-bend[i].xyz)/bend[i].w;cJ+=exp(-dot(d,d));}
  float cW=cN(vP*6.+3.),cA=cN(vec3(vP.x*8.,vP.y*8.,vP.z*13.)+cW*2.6),cB=cN(vec3(vP.x*17.,vP.y*17.,vP.z*9.)+cW*3.);
  float cF=(1.-smoothstep(0.,.26,abs(cA-.5)))*(.10+1.0*cJ)*.0045+(1.-smoothstep(0.,.2,abs(cB-.5)))*(.05+.6*cJ)*.0014+cW*.006;
  float cS=max(length(dFdx(vP)),length(dFdy(vP))),cT=clamp(1.-cS*420.,0.,1.),cY=cN(vP*WEAVE);`;
const BUMP = `
  { vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),r1=cross(sY,normal),r2=cross(normal,sX);float dt=dot(sX,r1);dt*=faceDirection;
    vec2 g=vec2(dFdx(cF),dFdy(cF))*1.42;normal=normalize(abs(dt)*normal-sign(dt)*(g.x*r1+g.y*r2)); }`;
// 바람막이 배색: 어깨판(가슴 위·팔 위쪽)은 짝색, 경계에는 빛을 되쏘는 밝은 줄. wD > 0 이면 어깨판 (단위 m)
const PANEL = `
  float wA=dot(vec3(abs(vP.x),vP.yz)-shoulder,normalize(elbow-shoulder)),wD=min(vP.z-(chest+.045-.22*abs(vP.x)),.150-wA);
  float wQ=max(fwidth(wD),.0004),wY=smoothstep(-wQ,wQ,wD)*(1.-vPart.y),wL=(1.-smoothstep(.0022,.0022+wQ,abs(wD)))*(1.-vPart.y)*(1.-vPart.w);`;
// 박음선 (2026-12-24): 옷본이 만나는 자리를 점마다 계산한다. sG = 골, sT = 실 땀, cR = 골지 목깃 (단위 m)
const SEAMS = `
  float sG=0.,sT=0.,cR=0.,sW=max(length(dFdx(vP)),length(dFdy(vP)));
  #define GROOVE(d) (1.-smoothstep(.0008,.0008+max(sW,.0006),abs(d)))
  #define DASH(d,a) (1.-smoothstep(.0004,.0004+max(sW,.0004),abs(d)))*mix(.55,smoothstep(.28,.4,abs(fract((a)*230.)-.5)),clamp(1.6-sW*900.,0.,1.))`;
const TOPSEAM = `
  { vec3 q=vec3(abs(vP.x),vP.yz); float al=dot(q-shoulder,normalize(elbow-shoulder)),on=step(shoulder.x*1.02,q.x),hz=vP.z-topHem;
    
    HEMS
    float aD=q.x-(shoulder.x*.985+.10*(q.z-shoulder.z)); float aS=smoothstep(-.105,-.075,q.z-shoulder.z); sG=max(sG,GROOVE(aD)*aS); 
    float yD=vP.y-mid-.012,yS=step(shoulder.z-.01,q.z)*step(neck.x*1.2,q.x)*(1.-on); sG=max(sG,GROOVE(yD)*yS*.8); }`;
// 가슴의 작은 바벨 자수 (입은 사람의 왼쪽 가슴)
const MARK = `
  float mK=0.; { vec2 p=vec2(vP.x-shoulder.x*.50,vP.z-chest-.002)*1000.; float px=max(sW*1000.,.25);
    #define BX(c,h,r) (length(max(abs(p-vec2(c,0.))-h+r,0.))-r)
    p.x=abs(p.x); float d=min(BX(0.,vec2(13.,1.1),.6),min(BX(7.6,vec2(1.7,6.4),1.2),BX(11.3,vec2(1.3,4.3),1.))); mK=(1.-smoothstep(-px*.5,px*.5,d))*step(vP.y,mid-.03); }`;
const LEGSEAM = `
  { vec2 q=vec2(abs(vP.x),vP.z); float lz=vP.z-legLo,wz=waist-vP.z;
    sT=max(sT,max(DASH(lz-.020,atan(vP.y-side.x,q.x-side.y)*.09),DASH(lz-.0235,atan(vP.y-side.x,q.x-side.y)*.09))); sG=max(sG,GROOVE(lz-.0255)*.6);
    float cM=step(crotch+.012,vP.z)*step(.034,wz); sG=max(sG,GROOVE(vP.x)*cM); sT=max(sT,DASH(q.x-.0045,vP.z)*cM*.7);
    sG=max(sG,GROOVE(wz-.034)); cR=step(wz,.034);
    float pY=vP.y-(side.x-.050+(wz-.05)*.20),pS=smoothstep(.048,.052,wz)*(1.-smoothstep(.175,.179,wz))*step(side.y*.9,q.x); sG=max(sG,GROOVE(pY)*pS*1.4); sT=max(sT,DASH(pY+.0055,vP.z)*pS);
    float iS=step(vP.z,crotch-.01)*step(q.x,side.y*.62); sG=max(sG,GROOVE(vP.y-side.x)*iS*.5); }`;
// ---------- 몸의 굴곡 (2026-12-29): 마른 체형은 근육이 붙을수록 옷이 몸에 붙어 굴곡이 은은하게 비친다. def = [팔, 가슴, 등, 다리], mG = 골(0~1), mB = 솟은 곳 ----------
// 안 움직인 몸의 자리(vP)로 계산해서 자세가 바뀌어도 근육에 붙어 있다. u = 가운데에서 옆구리까지, t = 바지 허리 0 → 어깨 1
const MUSCLE = `
  float mG=0.,mB=0.;
  #define MG(d,w) exp(-(d)*(d)/((w)*(w)))
  #define BD(x,a,b,s) (smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x)))
  if(def.x+def.y+def.z+def.w>.001){
    float hw=(shoulder.x+.22)/2.9,u=abs(vP.x)/hw,t=(vP.z-waist)/(shoulder.z-waist),fr=1.-smoothstep(-.015,.02,vP.y),bk=smoothstep(.02,.055,vP.y);
    vec3 q=vec3(abs(vP.x),vP.yz),ax=elbow-shoulder,r=q-shoulder; float len=length(ax); ax/=len; float al=dot(r,ax)/len; vec3 k=r-ax*al*len; float ky=k.y/max(length(k),.001);
    float arm=smoothstep(.02,.22,al)*step(shoulder.x*.9,q.x),tor=(1.-smoothstep(1.15,1.4,u))*(1.-arm)*step(-.35,t);
    // 옷이 몸에 붙은 느낌만: 가는 선(복근 칸·근육 갈래)은 그리지 않고 큰 굴곡만 넓고 부드럽게 (2026-12-29 사용자 "너무 과해")
    float pz=.50+.16*smoothstep(.45,1.25,u);
    float g=def.y*(.45*MG(u,.12)*BD(t,.52,.80,.09)+1.*MG(t-pz+.01,.052)*BD(u,-.3,1.05,.18))+def.z*.35*MG(u,.11)*BD(t,.0,.40,.12);
    float b=def.y*MG(u-.52,.40)*MG(t-.68,.15);
    float gb=def.z*(.85*MG(u,.12)*BD(t,.0,.82,.12)+.55*MG(t-(.04+.36*u),.075)*BD(u,.22,1.0,.16));
    float bb=def.z*.6*MG(u-.6,.34)*MG(t-.55,.24);
    mG+=tor*(fr*g+bk*gb); mB+=tor*(fr*b+bk*bb);
    // 팔: 어깨 아래와 알통의 둥근 굴곡
    mG+=arm*def.x*step(al,1.02)*.6*MG(al-(.48-.10*abs(ky)),.10); mB+=arm*def.x*(.8*MG(al-.72,.17)+.7*MG(al-.24,.15));
    { vec3 fx=wrist-elbow,fq=q-elbow; float fl=length(fx); fx/=fl; float a2=dot(fq,fx)/fl; vec3 fk=fq-fx*a2*fl; float fy=fk.y/max(length(fk),.001),on=step(.03,a2)*step(shoulder.x,q.x);
      mG+=on*def.x*.35*MG(fy-.1,.35)*BD(a2,.10,.55,.12); mB+=on*def.x*.4*MG(a2-.26,.18); }
    // 다리: 무릎 위와 종아리의 둥근 굴곡
    { vec3 kn=bend[3].xyz; float lx=q.x-kn.x,ly=vP.y-kn.y,h=(vP.z-kn.z)/(crotch-kn.z),lf=1.-smoothstep(-.03,.03,ly),th=step(.0,h)*(1.-smoothstep(1.0,1.15,h)),cv=step(h,0.)*(1.-lf);
      mG+=def.w*th*lf*.35*MG(lx-.012,.022)*BD(h,.25,.80,.15); mB+=def.w*th*lf*.7*MG(abs(lx)-.038,.028)*MG(h-.30,.22);
      mG+=def.w*cv*.3*MG(h+.62,.10); mB+=def.w*cv*.6*MG(h+.32,.18); }
    mG=clamp(mG,0.,1.); mB=clamp(mB,0.,1.)*(1.-mG);
  }`;
const MUSCLE_U = 'uniform vec4 def; uniform float pit;';
function cloth(m, U, { lite, part, top, wind, weave = 620 }) {
  const seams = wind ? '' : SEAMS + (top ? TOPSEAM.replace('HEMS', part ? '' : `
    float sE=dot(elbow-shoulder,normalize(elbow-shoulder))*sleeve-al,k=atan(q.y-shoulder.y,q.x-shoulder.x)*.06; sT=max(sT,max(DASH(sE-.016,k),DASH(sE-.0195,k))*on); sG=max(sG,GROOVE(sE-.0215)*on*.6);
    sT=max(sT,max(DASH(hz-.016,vP.x),DASH(hz-.0195,vP.x))*(1.-on)); sG=max(sG,GROOVE(hz-.0215)*(1.-on)*.6);
    float nD=vRim*.05; cR=1.-step(.0165,nD); sG=max(sG,GROOVE(nD-.0170)); sT=max(sT,DASH(nD-.0215,atan(vP.x,vP.y)*.09));`) + MARK : LEGSEAM);
  m.vertexColors = true; m.customProgramCacheKey = () => ['cloth', lite, part, top, wind, weave].join();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    const put = (k, a, b) => { s[k] = s[k].replace(a, a + b); };
    s.vertexShader = `uniform float hem,pit; varying vec3 vP; ${part ? 'attribute vec4 part; varying vec4 vPart;' : top ? 'attribute float rim; varying float vRim;' : ''}\n` + s.vertexShader;
    put('vertexShader', '#include <begin_vertex>', `\n vP=position; ${part ? 'vPart=part;' : top ? 'vRim=rim;' : ''}`);
    // 윗옷 밑단은 바지보다 조금 앞에 그린다: 숙이거나 앉아도 바지가 뚫고 나오지 않게
    if (top) put('vertexShader', '#include <project_vertex>', `
        { vec4 q = projectionMatrix * (mvPosition + vec4(0., 0., (.008 + .016 * pit) * length(modelMatrix[0].xyz) * (1. - smoothstep(hem - .02, hem + .02, position.z)), 0.)); gl_Position.z = q.z / q.w * gl_Position.w; }`);
    s.fragmentShader = `uniform vec4 bend[4]; uniform vec3 trim,tee,elbow,wrist,shoulder; uniform float mid,chest; uniform vec2 side; uniform vec3 trim2,mark,neck; uniform float topHem,sleeve,legLo,waist,crotch; ${MUSCLE_U} varying vec3 vP; ${part ? 'varying vec4 vPart;' : top ? 'varying float vRim;' : ''}\n#define WEAVE ${weave.toFixed(1)}\n${NOISE}\n` + s.fragmentShader;
    if (!wind) put('fragmentShader', '#include <color_fragment>', '\n diffuseColor.rgb*=1.-sG*.24; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.70+vec3(.035),sT*.55); diffuseColor.rgb*=1.-cR*.10;' + (top ? 'diffuseColor.rgb=mix(diffuseColor.rgb,mark,mK*.92);' : ''));
    if (part) {
      put('fragmentShader', '#include <color_fragment>', `
        ${wind ? PANEL + 'vec3 cC=mix(diffuse,trim,abs(wY-vPart.x)); cC=mix(cC,vec3(.72,.74,.76),wL*(1.-vPart.x));' : 'vec3 cC=mix(mix(diffuse,trim,vPart.x),tee,vPart.z);'}
        diffuseColor.rgb=mix(cC,vec3(.5,.5,.52),vPart.w)*vColor.rgb;`);
      put('fragmentShader', '#include <roughnessmap_fragment>', '\n roughnessFactor=mix(roughnessFactor,.32,vPart.w);');
      put('fragmentShader', '#include <metalnessmap_fragment>', '\n metalnessFactor=vPart.w*.85;');
    }
    if (!part) put('fragmentShader', '#include <color_fragment>', `
      { float sw=${top ? '.0' : '.013'},sd=abs(vP.y-side.x); if(sw>0.&&abs(vP.x)>side.y) diffuseColor.rgb=mix(diffuseColor.rgb,trim2*vColor.rgb,1.-smoothstep(sw-.0012,sw+.0012,sd)); }`);
    { const amt = part ? 0.4 : top ? 1 : 0.6; put('fragmentShader', '#include <color_fragment>', MUSCLE + `\n mG*=${amt.toFixed(2)}; mB*=${amt.toFixed(2)}; diffuseColor.rgb*=(1.-.24*mG)*(1.+.08*mB);`); } // 두꺼운 옷일수록 흐리게
    if (!wind) put('fragmentShader', '#include <color_fragment>', seams);
    // 여자 윗옷 겨드랑이: 드리운 그림자·칠해 둔 그늘·옆면 음영을 옅게 (2026-12-29 사용자)
    if (top) {
      s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', `
      float pA=0.; if(pit>0.){ vec3 pq=(vec3(abs(vP.x),vP.yz)-vec3(shoulder.x*.95,mid,shoulder.z-.15))/vec3(.13,.21,.21); pA=pit*(1.-smoothstep(.70,1.45,length(pq))); normal=normalize(mix(normal,normalize(vViewPosition),.75*pA*mix(1.,.68+.32*smoothstep(.06,.17,abs(vP.x)),1.-smoothstep(-.06,-.01,vP.y)))); diffuseColor.rgb/=mix(1.,max(vColor.r,.3),pA);
      }
      #include <lights_physical_fragment>`).replace('#include <lights_fragment_begin>', '#define shadowIntensity shadowIntensity*(1.-.95*pA)\n#include <lights_fragment_begin>\n#undef shadowIntensity');
    }
    if (lite) return; // 체육관처럼 작게 보일 때는 색만
    put('fragmentShader', '#include <normal_fragment_maps>', FOLD + (part ? `
      cF*=1.-.8*vPart.y; cF*=1.-vPart.w;
      { vec3 ax=normalize(wrist-elbow),r=cP-elbow;float al=dot(r,ax);vec3 k=r-ax*al;float arm=step(length(k),.1)*step(.1,al);
        vec3 e1=normalize(cross(ax,vec3(0,1,0))),e2=cross(ax,e1);float an=mix(atan(vP.x,vP.y-mid)*(vP.z>chest?74.:132.),atan(dot(k,e1),dot(k,e2))*34.,arm);
        float rb=vPart.y*clamp(1.6-fwidth(an)*.9,0.,1.)*step(fwidth(an),3.);cF+=rb*(.5+.5*cos(an))*.0016;diffuseColor.rgb*=1.-rb*.3*(.5-.5*cos(an)); }` : '') + `
      ${wind ? 'cF=cF*.55+cN(vP*vec3(15.,15.,24.)+cW*1.6)*(.0011+.0016*cJ)*(1.-vPart.y)*(1.-vPart.w)-exp(-pow((abs(wD)-.0042)/.0012,2.))*.0011*(1.-vPart.y)+wL*.0007;' : ''}
      ${wind ? '' : `cF-=sG*.0011;cF+=sT*.00035;` + (top ? `cF+=mK*.0005;` : '') + (part ? '' : `{ float an=${top ? 'atan(vP.x/neck.x,(vP.y-neck.z)/neck.y)*88.' : 'atan(vP.x,vP.y-side.x)*92.'},rb=cR*clamp(1.6-fwidth(an)*.9,0.,1.)*step(fwidth(an),3.); cF*=1.-.7*cR; cF+=cR*.0010+rb*(.5+.5*cos(an))*.0011; diffuseColor.rgb*=1.-rb*.22*(.5-.5*cos(an)); }`)}
      cF+=cT*(cY-.5)*.00008; diffuseColor.rgb*=1.+cT*(cY-.5)*.05; cF+=mB*.0055-mG*.0045;` + BUMP);
  };
}
// ---------- 운동화·양말 (2026-12-24): 그림 없이. uv = 신발은 (뒤꿈치 0 → 앞코 1, 높이/0.15m), 양말은 (둘레, 발목 0 → 끝 1). 부위 = (짝색, 밑창, 양말, 끈) ----------
function sneaker(m, lite) {
  m.vertexColors = true; m.defines = { ...m.defines, USE_UV: '' }; m.customProgramCacheKey = () => 'sneaker' + lite;
  m.onBeforeCompile = s => {
    s.vertexShader = 'attribute vec4 part; varying vec4 vPart; varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vPart=part; vP=position;');
    s.fragmentShader = `varying vec4 vPart; varying vec3 vP;\n${NOISE}\n` + s.fragmentShader.replace('#include <color_fragment>', `
      vec2 q=vec2(vUv.x,vUv.y*.15); float cF=0.,up=1.-clamp(vPart.x+vPart.y+vPart.z+vPart.w,0.,1.),pw=max(length(fwidth(q*vec2(.28,1.))),.0004);
      #define ED(d) smoothstep(-pw,pw,d)
      #define LN(d) (1.-smoothstep(.0005,.0005+pw,abs(d)))
      vec3 ink=vec3(.030,.036,.052),col=vec3(.80,.81,.83);
      { float x=q.x*.28,h=q.y; float heel=.050-x-.30*(h-.06),toe=x-.222-.35*(h-.045)*step(0.,h-.045),bar=.0085-abs(x-.118-.62*(h-.055)),lim=ED(h-.034)*ED(.088-h);
        col=mix(col,ink,ED(heel)*up); col=mix(col,ink,ED(bar)*lim*up);
        float g=max(LN(heel+.0025),LN(toe))*up; g=max(g,LN(bar+.0030)*lim*up); col*=1.-.30*g; cF-=g*.0006; cF+=ED(bar)*lim*up*.0005;
        float mesh=up*ED(toe)*clamp(1.-pw*700.,0.,1.); vec2 c=fract(vP.xy*230.)-.5; col*=1.-.22*mesh*(1.-smoothstep(.12,.22,length(c))); }
      col=mix(col,ink,vPart.x*(1.-vPart.z));
      col=mix(col,mix(vec3(.84,.84,.85),ink,1.-ED(q.y-.0075)),vPart.y); { float g=LN(q.y-.0185)*vPart.y; col*=1.-.25*g; cF-=g*.0008; }
      col=mix(col,vec3(.86,.86,.88),vPart.w);
      { vec3 k=vec3(.80,.80,.82); float b=ED((.026-abs(vUv.y-.80))*.13)+ED((.026-abs(vUv.y-.68))*.13); k=mix(k,ink,clamp(b,0.,1.)); float an=vUv.x*6.28318*44.,rb=vPart.z*clamp(1.6-fwidth(an)*.9,0.,1.); k*=1.-rb*.16*(.5-.5*cos(an)); cF+=rb*(.5+.5*cos(an))*.0008; col=mix(col,k,vPart.z); }
      diffuseColor.rgb=col*vColor.rgb;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.92,vPart.z);');
    if (!lite) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + BUMP);
  };
}
// ---------- 살결 (2026-12-24): 눈·입술은 피부 그림에 이미 있다. 둥근 그늘과 볼의 붉은 기만 은은하게 더한다 ----------
function skinShade(m, mouth, U, lite) { // mouth() = 입 높이와 코끝 자리 (Human.L)
  m.customProgramCacheKey = () => 'skin' + lite;
  m.onBeforeCompile = s => {
    // 코 그림자가 입술을 비스듬히 갈라 입이 비뚤어 보인다: 입 둘레에서는 드리운 그림자를 거의 지운다 (턱 밑·목 그림자는 그대로)
    Object.assign(s.uniforms, U); s.uniforms.uMouth = mouth();
    // 옷에 덮인 살(cover)은 그릴 때 천보다 조금 뒤에 있는 것으로 친다: 몸을 크게 움직여도 천이 이긴다
    s.vertexShader = 'attribute float cover; uniform vec2 uMouth; varying float vCast; varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;').replace('#include <project_vertex>', `#include <project_vertex>
      { vec3 q = position; float dz = q.z - uMouth.x; vCast = 1. - .92 * smoothstep(-.034, -.020, dz) * (1. - smoothstep(.018, .034, dz)) * (1. - smoothstep(.040, .060, abs(q.x))) * (1. - smoothstep(.055, .075, q.y - uMouth.y)); }
      if (cover > 0.) { vec4 far = projectionMatrix * (mvPosition - vec4(0., 0., .035 * cover * length(modelMatrix[0].xyz), 0.)); gl_Position.z = far.z / far.w * gl_Position.w; }`);
    s.fragmentShader = `varying float vCast; varying vec3 vP; uniform vec4 bend[4]; uniform vec3 elbow,wrist,shoulder; uniform float waist,crotch; ${MUSCLE_U}\n` + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + MUSCLE + '\n diffuseColor.rgb*=1.-mG*vec3(.14,.20,.22); diffuseColor.rgb*=1.+.06*mB;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + (lite ? '' : '\n float cF=mB*.003-mG*.0025;' + BUMP)).replace('#include <lights_fragment_begin>', '#define shadowIntensity shadowIntensity*vCast\n#include <lights_fragment_begin>\n#undef shadowIntensity').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float e=1.-max(0.,dot(normal,normalize(vViewPosition))); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.16,.07,.05)*e*e; }`);
  };
}
// 머리: 매끈한 한 덩어리(blender/human/hairsolid.py). 뿌리는 조금 짙고 끝으로 갈수록 밝고, 둥근 윤기 띠가 은은하게 돈다. vUv.y = 뿌리 0 → 끝 1
function strands(m, lite) {
  m.defines = { ...m.defines, USE_UV: '' }; m.customProgramCacheKey = () => 'strands' + lite;
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;');
    s.fragmentShader = `varying vec3 vP;\n${NOISE}\n` + s.fragmentShader;
    // 결: 정수리에서 아래로 흐르는 가는 줄. 작게 보일 때는 저절로 사라진다
    if (!lite) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec2 hD=normalize(vP.xy-vec2(0.,.02)+1e-5); float hS=length(fwidth(vP)),hT=clamp(1.-hS*260.,0.,1.)*smoothstep(.2,.65,abs(normal.z)),hL=cN(vec3(hD*34.,vP.z*9.)),hM=cN(vec3(hD*78.,vP.z*14.)),cF=hL*.0011*hT;
      diffuseColor.rgb*=1.+hT*((hL-.5)*.40+(hM-.5)*.12);` + BUMP);
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb*=mix(.78,1.14,smoothstep(0.,.9,vUv.y));`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { vec3 up=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz); float h=dot(normal,up),b=(h-.62)/.17; reflectedLight.directDiffuse+=(diffuseColor.rgb*.55+.006)*exp(-b*b)*(.35+.65*smoothstep(-.1,.6,dot(normal,normalize(vViewPosition))))*.55; }`);
  };
}
// ---------- 연한 테두리 (2026-12-23) ----------
// 같은 모양을 화면에서 조금 부풀려 몸 뒤에 한 번 더 그린다. 뒤로 물려 두어서 바깥 윤곽과 몸 앞의 팔처럼 떨어진 곳에만 선이 보인다
export const hasLine = name => !['eyes', 'brow', 'lash', 'wire'].includes(name);
const LINE = 0x9a929c;
function outline(U) {
  const m = new MeshBasicMaterial({ color: LINE, side: 1, toneMapped: false }); // 1 = 뒷면만
  m.customProgramCacheKey = () => 'line';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.fragmentShader = 'varying vec3 vP; uniform vec2 mouth;\n' + s.fragmentShader.replace('#include <map_fragment>', '{ if(abs(vP.x)<.032&&abs(vP.z-mouth.x)<.022&&vP.y>mouth.y+.004&&vP.y<mouth.y+.1) discard; }'); // 입속에는 선이 없다
    s.vertexShader = 'uniform vec3 lineW; varying vec3 vP;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vP=position; { vec4 far=projectionMatrix*(mvPosition-vec4(0.,0.,.03*length(modelMatrix[0].xyz),0.)); vec3 lN=-normalize(transformedNormal); // 뒷면만 그리면 법선이 뒤집혀 온다
        gl_Position.z=far.z/far.w*gl_Position.w; gl_Position.xy+=lN.xy*lineW.xy*lineW.z*gl_Position.w; }`);
  };
  return m;
}
// 100장 이상 재서 절반이 넘게 느리면(초당 20장 아래) 휴대폰이 힘들어하는 것
export function tooSlow(ms) { if (ms.length < 100) return false; const s = [...ms].sort((a, b) => a - b); return s[s.length >> 1] > 50; }

// ---------- 불러오기 (한 번 받은 것은 다시 안 받음) ----------
const files = new Map(), ready = new Map();
function once(name, make) { if (!files.has(name)) files.set(name, make().then(v => (ready.set(name, v), v), e => { files.delete(name); throw e; })); return files.get(name); }
const bin = n => once(n, async () => {
  const r = await fetch(new URL(`human/${n}.bin.gz`, import.meta.url)); if (!r.ok) throw new Error(n + ' ' + r.status);
  let b = await r.arrayBuffer(); const u = new Uint8Array(b, 0, 2);
  if (u[0] === 0x1f && u[1] === 0x8b) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return unpack(b);
});
const tex = (n, color = true) => once(n, () => new Promise((ok, no) => {
  const im = new Image(); im.onerror = () => no(new Error(n));
  im.onload = () => { const t = new Texture(im); if (color) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; ok(t); };
  im.src = new URL(`human/${n}.webp`, import.meta.url).href;
}));
const needs = look => { const s = look.gender === 'female' ? 'f' : 'm', h = hairFile(look.hair); return { s, h, bins: [`human-${s}`, ...(h ? [`hair-${h}-${s}`] : [])], tex: [`skin-${s}`, 'eye'] }; };
export const isReady = look => { const n = needs(look); return [...n.bins, ...n.tex].every(k => ready.has(k)); };
export const load = look => { const n = needs(look); return Promise.all([...n.bins.map(bin), ...n.tex.map(t => tex(t))]); };

// 옷에 덮인 살은 법선 반대쪽으로 밀어 넣는다 (0~255 = 0~15mm, 재료의 *.t): 움직여도 옷 사이로 살이 비치지 않는다
export function tuckIn(p, nor, maps) {
  const o = p.slice(); for (let v = 0; v < p.length / 3; v++) { let d = 0; for (const m of maps) if (m) d = Math.max(d, m[v]); if (d) for (let c = 0; c < 3; c++) o[v * 3 + c] -= nor[v * 3 + c] * d * (0.015 / 255); }
  return o;
}
// 긴바지 가랑이 (2026-12-26): 만들어 둔 바지는 가랑이가 몸보다 20cm 아래로 처져 네모난 터널 같았다.
// 가운데 천을 몸 바로 밑(crotch - 7cm, 앉을 때 윗옷 자락을 가려 줄 만큼 여유)까지 끌어올리고, 허벅지 안쪽을 가운데로 모아 ㅅ자로 만들고, 앞의 불룩한 주름을 편다. p = 점들(그 자리에서 바꾼다), idx = 삼각형
// hem = 반바지 밑단 높이: 밑단은 움직이지 않고, 가랑이와 밑단 사이만 늘어난다
export function raiseCrotch(p, idx, crotch, hem = 0) {
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, n = p.length / 3, top = crotch - 0.07, end = crotch + 0.12, W = 0.15;
  let low = 9; for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i]) < 0.004) low = Math.min(low, p[i + 2]);
  const up = top - low; if (!(up > 0.02)) return p;
  const keep = (z, a, b) => hem ? ss(hem + a, hem + b, z) : 1;
  // 1) 끌어올리기: 가랑이 위쪽은 end 까지 고르게 눌러 담고, 아래쪽은 발목 쪽으로 갈수록 덜 움직인다
  for (let i = 0; i < p.length; i += 3) { const z = p[i + 2], k = (1 - ss(0.02, W, Math.abs(p[i]))) * (z > low ? clamp((end - z) / (end - low), 0, 1) : hem ? ss(hem + 0.005, low, z) : ss(low - 0.42, low, z)); p[i + 2] += up * k; }
  // 2) 허벅지 안쪽 모으기: 가랑이 바로 밑은 거의 붙고, 내려갈수록 벌어진다
  for (let i = 0; i < p.length; i += 3) { const d = top - p[i + 2], a = Math.abs(p[i]); if (a < 1e-5 || d < -0.03) continue; const m = 0.052 * Math.exp(-Math.max(0, d) / 0.17) * ss(-0.03, 0.02, d) * ss(top - 0.55, top - 0.35, p[i + 2]) * clamp(1 - a / 0.13, 0, 1) * keep(p[i + 2], 0.006, 0.1); p[i] = Math.sign(p[i]) * Math.max(Math.min(a, 0.003), a - m); }
  // 3) 다리미질: 가랑이 둘레만 이웃 점의 가운데로 조금씩
  const near = Array.from({ length: n }, () => new Set()); for (let t = 0; t < idx.length; t += 3) for (let a = 0; a < 3; a++) { near[idx[t + a]].add(idx[t + (a + 1) % 3]).add(idx[t + (a + 2) % 3]); }
  const w = new Float32Array(n); for (let i = 0; i < n; i++) w[i] = 0.6 * (1 - ss(0.05, W, Math.abs(p[i * 3]))) * (1 - ss(end - 0.08, end, p[i * 3 + 2])) * ss(top - 0.30, top - 0.12, p[i * 3 + 2]) * keep(p[i * 3 + 2], 0.006, 0.08);
  for (let r = 0; r < 14; r++) { const q = p.slice(); for (let i = 0; i < n; i++) if (w[i] > 0.01 && near[i].size) for (let c = 0; c < 3; c++) { let m = 0; for (const j of near[i]) m += q[j * 3 + c]; const to = q[i * 3 + c] + (m / near[i].size - q[i * 3 + c]) * w[i]; p[i * 3 + c] = c || to * q[i * 3] >= 0 ? to : 0; } }
  return p;
}
// 윗옷 겨드랑이 (2026-12-26 후드티, 12-27 티셔츠·바람막이): 만들어 둔 옷은 겨드랑이가 몸보다 7~8cm 아래에 붙어, 팔을 들면 날개처럼 늘어났다.
// pitOf: 앞에서 봤을 때 옆구리와 팔 사이 가장 높이 파인 곳 [x, z]. sh = 어깨 관절
export function pitOf(p, idx, sh) {
  const N = 41, x0 = sh[0] - 0.075, d = 0.003, lo = new Float64Array(N).fill(9);
  for (let t = 0; t < idx.length; t += 3) { const T = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3]; if (T.some(i => p[i + 2] < sh[2] - 0.32)) continue;
    for (let a = 0; a < 3; a++) { const i = T[a], j = T[(a + 1) % 3], A = p[i], B = p[j]; if (A === B) continue; for (let k = Math.max(0, Math.ceil((Math.min(A, B) - x0) / d)); k < N && x0 + k * d <= Math.max(A, B); k++) lo[k] = Math.min(lo[k], p[i + 2] + (p[j + 2] - p[i + 2]) * (x0 + k * d - A) / (B - A)); } }
  let best = [0, -9]; lo.forEach((z, k) => { if (z < 9 && z > best[1]) best = [x0 + k * d, z]; }); return best;
}
// 겨드랑이 둘레 천을 몸 겨드랑이 2.5cm 밑으로 옮긴다 (둘레 13cm 까지만, 멀수록 덜. 짧은 소매 끝은 제자리). p 를 그 자리에서 바꾼다
export function raisePits(p, idx, body, sh) {
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, n = p.length / 3, pit = pitOf(p, idx, sh), R = 0.13, dz = body[1] - 0.025 - pit[1], dx = clamp(body[0] + 0.015 - pit[0], -0.03, 0.03); if (!(dz > 0.01)) return p;
  const edge = new Map(); for (let i = 0; i < idx.length; i++) { const a = idx[i], b = idx[i % 3 === 2 ? i - 2 : i + 1], k = Math.min(a, b) * n + Math.max(a, b); edge.set(k, (edge.get(k) || 0) + 1); }
  const rim = []; for (const [k, c] of edge) if (c === 1) for (const v of [Math.floor(k / n), k % n]) if (Math.hypot(Math.abs(p[v * 3]) - pit[0], p[v * 3 + 2] - pit[1]) < R + 0.05) rim.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); // 한쪽만 이어진 변 = 옷 끝
  const w = new Float32Array(n); for (let i = 0; i < n; i++) { const s = p[i * 3] < 0 ? -1 : 1; let k = 1 - ss(0.015, R, Math.hypot(s * p[i * 3] - pit[0], p[i * 3 + 2] - pit[1])), e = 1; if (k > 0) for (let r = 0; r < rim.length; r += 3) e = Math.min(e, Math.hypot(p[i * 3] - rim[r], p[i * 3 + 1] - rim[r + 1], p[i * 3 + 2] - rim[r + 2])); w[i] = k *= ss(0, 0.05, e); p[i * 3] += s * dx * k; p[i * 3 + 2] += dz * k; }
  const near = Array.from({ length: n }, () => new Set()); for (let t = 0; t < idx.length; t += 3) for (let a = 0; a < 3; a++) near[idx[t + a]].add(idx[t + (a + 1) % 3]).add(idx[t + (a + 2) % 3]);
  for (let r = 0; r < 4; r++) { const q = p.slice(); for (let i = 0; i < n; i++) if (w[i] > 0.3 && near[i].size) for (let c = 0; c < 3; c++) { let m = 0; for (const j of near[i]) m += q[j * 3 + c]; p[i * 3 + c] += (m / near[i].size - q[i * 3 + c]) * 0.5 * ss(0.3, 0.9, w[i]); } }
  return p;
}
// 여자 윗옷 가슴 (2026-12-29 사용자 "여자 가슴을 자연스럽게"): 앞면이 평평해서 음영이 안 졌다. 그림자를 그리지 않고 천의 곡선을 다듬는다.
// 위는 완만하게, 아래쪽이 조금 더 도톰하고, 그 밑은 천이 몸 쪽으로 살짝 들어간다. 앞뒤(y)로만 움직인다. p 를 그 자리에서 바꾼다
// tuck = 가슴 밑이 들어가는 정도: 바람막이는 빳빳하고, 많이 들어가면 점이 드문 지퍼가 천에 묻힌다
export function softBust(p, sh, tuck = 1) {
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, g = (d, w) => Math.exp(-d * d / (w * w));
  for (let i = 0; i < p.length; i += 3) {
    const x = Math.abs(p[i]), h = p[i + 2] - sh[2], front = 1 - ss(-0.05, -0.005, p[i + 1]); if (!front) continue;
    const top = h + 0.112, under = h + 0.186 - 0.5 * x * x / 0.15;
    p[i + 1] += front * (-0.012 * g(x - 0.072, 0.050) * g(top, top > 0 ? 0.060 : 0.042) + 0.011 * tuck * (1 - ss(0.06, 0.135, x)) * g(under, under > 0 ? 0.034 : 0.075));
  }
  return p;
}
// ---------- 겉모습 ----------
const lin = hex => new Color(hex);
function normals(p, idx) { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setIndex(new BufferAttribute(idx, 1)); g.computeVertexNormals(); return g.attributes.normal.array; }
const pick = (src, v, n) => { const o = new src.constructor(v.length * n); for (let i = 0; i < v.length; i++) for (let j = 0; j < n; j++) o[i * n + j] = src[v[i] * n + j]; return o; };
// 가까운 기준점들의 움직임을 따라가게 한다 (머리카락·눈·눈썹이 얼굴형에 맞게)
function follow(p, from, move, near = 10) {
  const n = from.length / 3, best = new Float64Array(near), id = new Int32Array(near);
  for (let i = 0; i < p.length; i += 3) {
    best.fill(1e9);
    for (let j = 0; j < n; j++) {
      const d = (p[i] - from[j * 3]) ** 2 + (p[i + 1] - from[j * 3 + 1]) ** 2 + (p[i + 2] - from[j * 3 + 2]) ** 2;
      if (d < best[near - 1]) { let q = near - 1; while (q > 0 && best[q - 1] > d) { best[q] = best[q - 1]; id[q] = id[q - 1]; q--; } best[q] = d; id[q] = j; }
    }
    let w = 0, x = 0, y = 0, z = 0; for (let q = 0; q < near; q++) { const a = 1 / (best[q] + 2e-5) ** 1.5, j = id[q] * 3; w += a; x += a * move[j]; y += a * move[j + 1]; z += a * move[j + 2]; }
    p[i] += x / w; p[i + 1] += y / w; p[i + 2] += z / w;
  }
  return p;
}
const SKIN = { m: '#e3b796', f: '#efcdb6' };       // 피부 그림의 평균색: 고른 피부색으로 바꿀 때 나눈다
// 사진관 조명 (2026-12-22): 주 조명은 보는 사람 왼쪽 옆 위에서, 테두리 빛은 오른쪽 뒤에서. 그늘이 또렷해야 얼굴·옷이 입체로 보인다.
// 돌려 볼 때도 빛이 카메라를 따라와서 얼굴이 늘 잘 보인다. 좌표는 블렌더식(z가 위). half = 그림자를 그리는 범위(좁을수록 촘촘)
export function studioLight(mode, orbit) {
  const iso = mode === 'iso', view = iso ? Math.PI / 4 : orbit.yaw, near = !iso && orbit.dist < 3;
  const dir = (a, e) => [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)], t = orbit.target;
  if (mode === 'splash') return { key: dir(view - 0.55, 1.05), rim: dir(view + 2.5, 0.45), at: [0, 0, 1.2], half: 2.3, bias: 0.012 }; // 로딩 배경(img/hall.webp)의 천장 빛 자리
  return { key: dir(view - (iso ? 1.2 : 0.95), iso ? 0.85 : 0.7), rim: dir(view + 2.45, 0.5), at: iso ? [0, 0, 0.8] : near ? [t.x, t.y, t.z] : [0, 0, 1.2], half: iso ? 2.4 : near ? Math.max(0.7, orbit.dist * 0.42) : 2.3, bias: near ? 0.004 : 0.012 };
}
// ---------- 안경테 (2026-12-24): 바깥선과 안선 사이를 두툼한 판으로. 점은 [바깥쪽+, 위+], 미터 ----------
export const RIMS = {
  glasses: { round: 0.0105, thick: 0.0044, arm: 0.0062, z: 0.0105, outer: [[-0.0235, 0.0195], [0.0285, 0.0205], [0.0245, -0.0195], [-0.0195, -0.0195]], inner: [[-0.0195, 0.0145], [0.0245, 0.0150], [0.0212, -0.0168], [-0.0166, -0.0168]] },
  sunglasses: { round: 0.0040, thick: 0.0052, arm: 0.0095, z: 0.0085, outer: [[-0.0240, 0.0165], [0.0300, 0.0185], [0.0315, 0.0060], [0.0225, -0.0200], [-0.0120, -0.0200], [-0.0240, -0.0040]], inner: [[-0.0195, 0.0112], [0.0252, 0.0125], [0.0262, 0.0050], [0.0192, -0.0165], [-0.0098, -0.0165], [-0.0195, -0.0032]] },
};
export function rimOf(kind) {
  const K = RIMS[kind] || RIMS.glasses, soft = (L, r) => L.flatMap((p, i) => { // 모서리를 r 만큼 둥글린다
    const a = L[(i + L.length - 1) % L.length], b = L[(i + 1) % L.length], to = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(0.45, r / l); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }, A = to(a), B = to(b);
    return Array.from({ length: 7 }, (_, k) => { const t = k / 6; return [0, 1].map(c => (1 - t) ** 2 * A[c] + 2 * t * (1 - t) * p[c] + t * t * B[c]); });
  });
  return { ...K, outer: soft(K.outer, K.round), inner: soft(K.inner, K.round * 0.85) };
}
// 고리들을 이어 매끈한 겉면을 만든다 (점을 나눠 써서 모서리가 둥글게 빛난다). loop = 처음과 끝을 잇는다
function loft(rings, loop = false) {
  const n = rings[0].length, g = new BufferGeometry(), I = [], R = rings.length; const pos = rings.flat(2);
  for (let i = 0; i < (loop ? R : R - 1); i++) for (let k = 0; k < n; k++) { const a = i * n + k, b = i * n + (k + 1) % n, c = ((i + 1) % R) * n + (k + 1) % n, d = ((i + 1) % R) * n + k; I.push(a, b, c, a, c, d); }
  if (!loop) for (const [r, f] of [[0, 1], [R - 1, 0]]) for (let k = 1; k < n - 1; k++) I.push(...(f ? [r * n, r * n + k + 1, r * n + k] : [r * n, r * n + k, r * n + k + 1]));
  // 부피가 음수면 안팎이 뒤집힌 것: 면을 돌려 겉이 늘 바깥을 보게
  let vol = 0; for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3]; vol += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) + pos[a + 1] * (pos[b + 2] * pos[c] - pos[b] * pos[c + 2]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c]); }
  if (vol < 0) I.reverse();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const RING = Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2, f = v => Math.sign(v) * Math.abs(v) ** 0.62; return [f(Math.cos(a)), f(Math.sin(a))]; });
function rim(outer, inner, th, sx) { // 테 한쪽: 앞뒤 모서리가 둥근 두툼한 판
  return loft((sx > 0 ? outer.map((o, i) => [o, inner[i]]) : outer.map((o, i) => [o, inner[i]]).reverse()).map(([o, n]) => RING.map(([u, v]) => [(o[0] + n[0]) / 2 * sx + (o[0] - n[0]) / 2 * u * sx, -v * th / 2, (o[1] + n[1]) / 2 + (o[1] - n[1]) / 2 * u])), true);
}
// ---------- 헤드셋 귀덮개와 모자 (2026-12-28) ----------
// 귀 크기: 눈높이 옆에서 가장 튀어나온 곳. b = 몸의 점들
export function earBox(b, ez) {
  const at = i => Math.abs(b[i + 2] - ez + 0.012), lo = [9, 9, 9], hi = [-9, -9, -9]; let ex = 0;
  for (let i = 0; i < b.length; i += 3) if (at(i) < 0.035) ex = Math.max(ex, b[i]);
  for (let i = 0; i < b.length; i += 3) if (b[i] > ex - 0.013 && at(i) < 0.05) for (let q = 0; q < 3; q++) { lo[q] = Math.min(lo[q], b[i + q]); hi[q] = Math.max(hi[q], b[i + q]); }
  return { lo, hi };
}
// 귀를 다 덮는 타원: 가운데(y, z)와 반지름(ry 앞뒤, rz 위아래)
export function cupOf({ lo, hi }) { const h = (hi[1] - lo[1]) / 2, v = (hi[2] - lo[2]) / 2; return { y: (lo[1] + hi[1]) / 2, z: (lo[2] + hi[2]) / 2 - 0.002, ry: clamp(h * 1.42 + 0.0125, 0.037, 0.047), rz: clamp(v * 1.42 + 0.011, 0.045, 0.057) }; }
// 두상: 머리 가운데 O 에서 본 방향마다의 두피까지 거리. a = 둘레 각(0 = 앞, + = 왼쪽), t = 올려다보는 각
export function headShape(b, ez) {
  let f = 9, k = -9; for (let i = 0; i < b.length; i += 3) if (Math.abs(b[i]) < 0.02 && Math.abs(b[i + 2] - ez - 0.045) < 0.01) { f = Math.min(f, b[i + 1]); k = Math.max(k, b[i + 1]); }
  const O = [0, (f + k) / 2, ez + 0.02], A = 24, T = 9, T0 = -0.45, dT = (Math.PI / 2 - T0) / (T - 1), e = earBox(b, ez), pts = [], polar = (x, y, z) => { const dx = x - O[0], dy = y - O[1], dz = z - O[2], h = Math.hypot(dx, dy); return { r: Math.hypot(h, dz), a: Math.atan2(dx, -dy), t: Math.atan2(dz, h) }; };
  for (let i = 0; i < b.length; i += 3) { const q = polar(b[i], b[i + 1], b[i + 2]); if (q.t > T0 - 0.2 && q.r > 0.06 && !(Math.abs(b[i]) > e.lo[0] - 0.002 && b[i + 2] < e.hi[2] + 0.003)) pts.push((b[i] - O[0]) / q.r, (b[i + 1] - O[1]) / q.r, (b[i + 2] - O[2]) / q.r, q.r); }
  const G = Array.from({ length: T }, (_, j) => Array.from({ length: A }, (_, i) => {
    const a = i / A * Math.PI * 2, t = T0 + j * dT, x = Math.sin(a) * Math.cos(t), y = -Math.cos(a) * Math.cos(t), z = Math.sin(t); let W = 0, R = 0;
    for (const s of [90, 14]) { for (let p = 0; p < pts.length; p += 4) { const c = x * pts[p] + y * pts[p + 1] + z * pts[p + 2]; if (c < 0.8) continue; const w = Math.exp((c - 1) * s) * (pts[p + 3] * 10) ** 10; W += w; R += w * pts[p + 3]; } if (W > 1e-3) break; } return W ? R / W : 0.1;
  }));
  const cr = (p, q, r, s, u) => q + 0.5 * u * (r - p + u * (2 * p - 5 * q + 4 * r - s + u * (3 * (q - r) + s - p)));
  const r = (a, t) => { const u = ((a / (Math.PI * 2)) % 1 + 1) % 1 * A, i = Math.floor(u), v = clamp((t - T0) / dT, 0, T - 1), j = Math.min(T - 2, Math.floor(v)), row = n => { const g = G[clamp(n, 0, T - 1)]; return cr(g[(i + A - 1) % A], g[i % A], g[(i + 1) % A], g[(i + 2) % A], u - i); }; return cr(row(j - 1), row(j), row(j + 1), row(j + 2), v - j); };
  return { O, ez, r, polar };
}
// 모자 아랫단 높이(눈높이에서): 앞은 눈썹 위, 옆은 귀 바로 위, 뒤는 뒤통수 아래
export const hatEdge = (kind, a) => { const c = Math.cos(a); return kind === 'cap' ? 0.024 + 0.0225 * c - 0.0015 * c * c : 0.021 + 0.026 * c - 0.010 * c * c; };
const edgeT = (kind, head, a) => { let t = 0; const dz = hatEdge(kind, a) + head.ez - head.O[2]; for (let i = 0; i < 6; i++) t = Math.asin(clamp(dz / head.r(a, t), -0.6, 0.9)); return t; };
// 모자 밑의 머리카락을 눌러 담는다. 아랫단 밑으로는 내려갈수록 다시 풀어 준다. p 를 그 자리에서 바꾼다
export function underHat(p, kind, head) {
  const { O, ez } = head;
  for (let i = 0; i < p.length; i += 3) {
    const q = head.polar(p[i], p[i + 1], p[i + 2]), d = ez + hatEdge(kind, q.a) - p[i + 2];
    if (d < 0) { const m = head.r(q.a, q.t) + 0.006; if (q.r > m) for (let c = 0; c < 3; c++) p[i + c] = O[c] + (p[i + c] - O[c]) * m / q.r; } // 가운데로 당기면 앞쪽은 조금 내려간다
    else { const t = edgeT(kind, head, q.a), h = Math.hypot(p[i], p[i + 1] - O[1]), m = head.r(q.a, t) * Math.cos(t) + 0.006, k = clamp(d / 0.045, 0, 1); if (h > m) { const s = (m + (h - m) * k * (2 - k)) / h; p[i] *= s; p[i + 1] = O[1] + (p[i + 1] - O[1]) * s; } } // 잘라 내지 않고 비율로 줄여야 묶은 머리의 두께가 남는다
  }
  return p;
}
export function makeHat(kind, head) {
  const pos = [], col = [], idx = [], { O } = head, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, cap = kind === 'cap', N = cap ? 144 : 264, RIB = 44;
  const at = (a, t, off) => { const r = head.r(a, t) + off; return [O[0] + Math.sin(a) * Math.cos(t) * r, O[1] - Math.cos(a) * Math.cos(t) * r, O[2] + Math.sin(t) * r]; };
  const put = (p, c) => { pos.push(...p); col.push(c, c, c); return pos.length / 3 - 1; };
  // [아랫단에서 올라간 길이, 두피에서 뜬 두께]: 안쪽에서 시작해 단을 둥글게 넘어온다. 비니는 접은 단이 도톰하다
  const low = cap ? [[0.008, 0.002], [0.001, 0.004], [-0.001, 0.0075], [0.0005, 0.0105], [0.004, 0.0118], [0.012, 0.0122], [0.022, 0.0124]] : [[0.008, 0.003], [0, 0.006], [-0.003, 0.0105], [-0.002, 0.0155], [0.002, 0.0182], [0.008, 0.0192], [0.016, 0.0195], [0.024, 0.0195], [0.031, 0.0190], [0.036, 0.0175], [0.0385, 0.0150], [0.0390, 0.0130]];
  const up = cap ? 18 : 20, rows = low.length + up, E = Array.from({ length: N }, (_, i) => edgeT(kind, head, i / N * Math.PI * 2));
  for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, L = low[Math.min(j, low.length - 1)], t0 = E[i] + L[0] / 0.1, u = Math.max(0, j - low.length + 1) / up, t = t0 + (Math.PI / 2 - t0) * u, c = Math.max(0, Math.cos(a)); let off = L[1], tone = 1;
    if (cap) { // 여섯 쪽을 이은 솔기, 앞판은 살짝 서 있다
      off += 0.007 * c * c * ss(0, 0.3, u) * (1 - ss(0.45, 1, u)) + 0.003 * ss(0.3, 1, u); const s = Math.abs(((a / (Math.PI / 3)) % 1 + 1.5) % 1 - 0.5) * 60, g = Math.exp(-((s / 1.9) ** 2)) * ss(0.02, 0.15, u) * (1 - ss(0.9, 1, u)); off -= 0.0013 * g; tone = 1 - 0.3 * g;
      if (j < 3) tone = 0.6;
    } else { const k = Math.cos(a * RIB), fold = j < low.length - 1, m = 1 - ss(0.62, 0.97, u); off += (fold ? 0.0014 : 0.0012) * k * m + 0.013 * ss(0.25, 1, u); tone = (0.86 + 0.14 * k * m) * (j < 3 ? 0.6 : j >= low.length - 2 && u < 0.03 ? 0.62 : 1); }
    put(at(a, t, off), tone);
    if (j) { const p = (j - 1) * N + i, q = (j - 1) * N + (i + 1) % N, r = j * N + (i + 1) % N, s = j * N + i; idx.push(p, q, r, p, r, s); }
  }
  if (cap) {
    const top = at(0, Math.PI / 2, 0.0145), n = 16, m = 5, o = pos.length / 3; // 꼭대기 단추
    for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const e = j / m * Math.PI / 2, a = i / n * Math.PI * 2; put([top[0] + Math.sin(a) * Math.cos(e) * 0.0085, top[1] - Math.cos(a) * Math.cos(e) * 0.0085, top[2] - 0.001 + Math.sin(e) * 0.0052], 0.92); if (j) { const p = o + (j - 1) * n + i, q = o + (j - 1) * n + (i + 1) % n; idx.push(p, q, q + n, p, q + n, p + n); } }
    // 챙: 앞 아랫단에서 나와 살짝 숙이고, 양옆은 아래로 휜다. 위 → 끝 → 아래로 한 바퀴
    const U = 64, D = 10, w = 1.05, b0 = pos.length / 3, M = (D + 1) * 2;
    for (let i = 0; i <= U; i++) {
      const u = Math.sin((i / U * 2 - 1) * Math.PI / 2), a = u * w, r = at(a, edgeT(kind, head, a) + 0.03, 0.0085), l = 0.072 * Math.sqrt(1 - Math.abs(u) ** 2.4);
      const pt = (v, s) => { const x = r[0] * (1 + 0.10 * v), y = r[1] - l * v; return [x, y, r[2] - 0.20 * l * v - 0.16 * l * v * v - 2.6 * x * x * ss(0, 0.035, v * l) + s * 0.0021 * (v > 0.97 ? 0.45 : 1)]; };
      for (let j = 0; j <= D; j++) put(pt(j / D, 1), j === D ? 0.82 : Math.abs(j - D + 1.5) < 0.6 ? 0.86 : 1); for (let j = D; j >= 0; j--) put(pt(j / D, -1), 0.62);
      if (i) for (let j = 0; j < M; j++) { const p = b0 + (i - 1) * M + j, q = b0 + (i - 1) * M + (j + 1) % M; idx.push(p, p + M, q + M, p, q + M, q); }
    }
  }
  return { pos, col, idx };
}
// 길을 따라 납작하고 모서리가 둥근 띠. side = 넓은 쪽 방향, w = 폭, t = 두께 (길을 따라 바뀌면 함수로)
export function sweep(path, side, w, t, n = 28) {
  const c = new CatmullRomCurve3(path), at = (f, u) => typeof f === 'function' ? f(u) : f, R = [];
  for (let i = -1; i <= n + 1; i++) { const u = clamp(i / n, 0, 1), cap = i < 0 || i > n ? 0.55 : 1, p = c.getPointAt(u), T = c.getTangentAt(u), S = side.clone().addScaledVector(T, -side.dot(T)).normalize(), N = new Vector3().crossVectors(S, T); p.addScaledVector(T, (i < 0 ? -1 : i > n ? 1 : 0) * at(t, u) * 0.3);
    R.push(RING.map(([a, b]) => p.clone().addScaledVector(S, a * at(w, u) / 2 * cap).addScaledVector(N, b * at(t, u) / 2 * cap).toArray())); }
  return loft(R);
}
export class Human {
  constructor(lite = false) {
    this.light = studioLight; this.lite = lite; this.group = new Group(); this.meshes = {}; this.keys = {};
    const std = o => new MeshStandardMaterial(o), M = this.M = {
      skin: std({ roughness: 0.62, vertexColors: true }), eye: std({ roughness: 0.18 }), brow: std({ roughness: 0.8, side: DoubleSide }), lash: std({ color: 0x1d1512, roughness: 0.8, side: DoubleSide }),
      shoe: std({ roughness: 0.5, side: DoubleSide }), top: std({ roughness: 0.85, side: DoubleSide }), hoodie: std({ roughness: 0.92, side: DoubleSide }), wind: std({ roughness: 0.64, side: DoubleSide }), bottom: std({ roughness: 0.88, side: DoubleSide }), hair: std({ roughness: 0.8 }),
      band: std({ roughness: 0.5, side: DoubleSide }), frame: std({ color: 0x1b1a20, roughness: 0.22 }), gold: std({ color: 0xcaa24a, roughness: 0.28, metalness: 0.9 }), lens: new MeshPhysicalMaterial({ color: 0xdfe9ff, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false }), white: std({ color: 0xf4f4f6, roughness: 0.28 }), dark: std({ color: 0x23242a, roughness: 0.42 }), pad: std({ color: 0x141519, roughness: 0.9 }), steel: std({ color: 0xb9bcc4, roughness: 0.3, metalness: 0.85 }),
      hat: std({ roughness: 0.9, vertexColors: true }), shades: new MeshPhysicalMaterial({ color: 0x10131b, roughness: 0.06, metalness: 0.35, transparent: true, opacity: 0.93, clearcoat: 1, clearcoatRoughness: 0.03 }), gel: std({ color: 0xf0e6dc, roughness: 0.35, transparent: true, opacity: 0.75 }),
    };
    const v3 = () => ({ value: V() }), U = this.U = { hem: { value: 0 }, bend: { value: new Float32Array(16) }, trim: { value: new Color() }, tee: { value: new Color(0xe9e4da) }, elbow: v3(), wrist: v3(), shoulder: v3(), mid: { value: 0 }, chest: { value: 0 }, side: { value: new Vector2(0, 0.09) }, trim2: { value: new Color() }, mark: { value: new Color() }, neck: v3(), topHem: { value: 0 }, sleeve: { value: 0.6 }, legLo: { value: 0 }, def: { value: new Float32Array(4) }, pit: { value: 0 }, waist: { value: 0 }, crotch: { value: 0 } };
    skinShade(M.skin, () => this.L.mouth, U, lite);
    cloth(M.top, U, { lite, top: true }); cloth(M.hoodie, U, { lite, top: true, part: true, weave: 380 }); cloth(M.wind, U, { lite, top: true, part: true, wind: true, weave: 900 }); cloth(M.bottom, U, { lite, weave: 700 });
    this.L = { lineW: { value: V() }, mouth: { value: new Vector2() } }; M.line = outline(this.L);
    sneaker(M.shoe, lite); strands(M.hair, lite); M.hair.envMapIntensity = 0.4;
  }
  // 준비된 재료로 겉모습을 맞춘다 (바뀐 부분만 새로 만듦)
  set(look, shape, band = '#2f9e44') {
    const n = needs(look), P = ready.get(`human-${n.s}`), M = this.M, k = this.keys, T = x => ready.get(x);
    if (k.sex !== n.s) {
      k.sex = n.s; k.face = k.body = k.top = k.bottom = k.hair = k.ear = null; this.p = P; this.L.mouth.value.set(P.meta.mouthZ, P.meta.noseY);
      this.rig = new Rig(P.meta, shape); this.U.def.value = this.rig.def; this.U.pit.value = n.s === 'f' ? 1 : 0; { // 주름이 모이는 곳: 팔꿈치, 겨드랑이, 허리, 무릎
        const U = this.U, r = P.meta.rest, h = k => V(...r[k][0]), z = P.meta.z0, H = P.meta.ht; U.hem.value = z + H * 0.585; U.elbow.value.copy(h('lowerarm_l')); U.wrist.value.copy(h('hand_l')); U.shoulder.value.copy(h('upperarm_l')); U.mid.value = h('spine_02').y; U.side.value.set(h('thigh_l').y, Math.abs(h('thigh_l').x) + 0.03); U.chest.value = z + H * 0.705; const F = P.meta.fit; U.neck.value.set(...F.neck); U.topHem.value = F.hem; U.sleeve.value = F.sleeve; U.waist.value = F.leg[2]; U.crotch.value = F.leg[3];
        const at = (i, p, q) => U.bend.value.set([p.x, p.y, p.z, q], i * 4); at(0, h('lowerarm_l'), 0.085); const s = h('upperarm_l'); s.z -= 0.09; s.x *= 0.95; at(1, s, 0.07); at(2, V(0.09, U.mid.value, z + H * 0.6), 0.10); at(3, h('calf_l'), 0.09);
      } this.base = P.pos('body.p');
      const sz = this.rig.shM.z + 0.035; let y = 0; for (let i = 0; i < this.base.length; i += 3) if (Math.abs(this.base[i + 2] - sz) < 0.012 && Math.abs(this.base[i]) < 0.06) y = Math.max(y, this.base[i + 1]); this.rig.trap = [0, y + 0.032, sz];
      this.bones = P.meta.bones.map(() => { const b = new Bone(); b.matrixAutoUpdate = b.matrixWorldAutoUpdate = false; return b; }); this.skel = new Skeleton(this.bones, P.meta.bones.map(() => new Matrix4()));
      M.skin.map = T(`skin-${n.s}`); M.eye.map = T('eye'); for (const m of Object.values(M)) m.needsUpdate = true;
      this.part('shoes', 'shoes', M.shoe); 
    }
    this.rig.setShape(shape); this.wrist(band);
    M.skin.color.copy(lin(look.skin)); const av = lin(SKIN[n.s]); for (const c of ['r', 'g', 'b']) M.skin.color[c] = Math.min(1.25, M.skin.color[c] / av[c]) * { r: 0.98, g: 0.88, b: 0.83 }[c];
    M.skin.emissive.copy(lin(look.skin)).multiply(new Color(0.075, 0.035, 0.028)); // 살빛이 은은히 비쳐 그늘이 부드럽다
    for (const m of [M.top, M.hoodie, M.wind]) m.color.set(look.top); this.U.trim.value.copy(trimColor(look.top)); M.bottom.color.set(look.bottom); M.hat.color.set(look.hatColor || '#212529'); this.U.trim2.value.copy(stripeColor(look.bottom)); this.U.mark.value.copy(stripeColor(look.top));
    M.hair.color.copy(lin(look.hairColor)).multiplyScalar(0.72).addScalar(0.002); M.brow.color.copy(lin(look.hairColor)).multiplyScalar(0.8).addScalar(0.006);
    const puff = facePuff((shape || {}).fat, look.faceShape), face = ['faceShape', 'eyes', 'brows', 'nose', 'mouth'].map(x => look[x]).join() + puff, top = HIDE[look.upper] ? look.upper : 'tee', bot = HIDE[look.lower] ? look.lower : 'shorts', newFace = face !== k.face;
    if (newFace) { k.face = face; this.buildFace(look, puff); }
    if (newFace || k.body !== top + bot) { k.body = top + bot; this.buildBody(HIDE[top] | HIDE[bot], ['top.' + top, 'bot.' + bot].map(q => P.get(q + '.t'))); }
    const tri = q => { const v = P.get(q + '.v'), i = P.get(q + '.i'); return v ? i.map(a => v[a]) : i; }; // 옷 조각의 삼각형을 점 번호로
    if (k.top !== top) { k.top = top; const q = 'top.' + top; const cut = raisePits(P.pos(q + '.p'), tri(q), pitOf(P.pos('body.p'), tri('body'), P.meta.rest.upperarm_l[0]), P.meta.rest.upperarm_l[0]); this.part('top', q, M[top] || M.top, n.s === 'f' ? softBust(cut, P.meta.rest.upperarm_l[0], top === 'wind' ? 0.15 : 1) : cut); }
    this.U.legLo.value = P.meta.fit.leg[bot === 'pants' ? 1 : 0];
    if (k.bottom !== bot) { k.bottom = bot; const q = 'bot.' + bot, leg = P.meta.fit.leg; this.part('bottom', q, M.bottom, raiseCrotch(P.pos(q + '.p'), tri(q), leg[3], bot === 'pants' ? 0 : leg[0])); }
    const hat = look.hat === 'beanie' || look.hat === 'cap' ? look.hat : 'none', newHat = newFace || k.hat !== hat;
    if (newHat) { k.hat = hat; this.buildHat(hat); }
    if (newHat || k.hair !== n.h) { k.hair = n.h; this.buildHair(n.h && ready.get(`hair-${n.h}-${n.s}`)); }
    if (newFace || k.glasses !== look.glasses) { k.glasses = look.glasses; this.buildGlasses(look.glasses); }
    const ear = [look.ear, n.h, top, hat].join(); if (newFace || k.ear !== ear) { k.ear = ear; this.buildEar(look.ear); }
  }
  drop(name) { const m = this.meshes[name]; if (m) { if (m.userData.edge) this.group.remove(m.userData.edge); this.group.remove(m); m.geometry.dispose(); delete this.meshes[name]; } }
  skinned(name, g, mat) {
    this.drop(name); const m = new SkinnedMesh(g, mat); m.bindMode = 'detached'; m.bind(this.skel, new Matrix4()); m.frustumCulled = false;
    const thin = ['brow', 'lash', 'eyes'].includes(name); m.castShadow = !thin; m.receiveShadow = !thin && name !== 'hair'; /* 머리에 드리우는 그림자는 얼룩으로 보인다 */ if (thin) m.renderOrder = 0; this.meshes[name] = m; this.group.add(m);
    if (hasLine(name)) {
      const e = m.userData.edge = new SkinnedMesh(g, this.M.line); e.bindMode = 'detached'; e.bind(this.skel, new Matrix4()); e.frustumCulled = false; e.userData.line = true; e.castShadow = e.receiveShadow = false;
      e.onBeforeRender = r => { const s = r.getDrawingBufferSize(new Vector2()); this.L.lineW.value.set(2 / s.x, 2 / s.y, clamp(s.y * 0.0012, 0.7, 1.8)); }; // 화면 크기에 맞춘 굵기(점)
      this.group.add(e);
    }
    return m;
  }
  geo(pos, nor, uv, idx, j, w) {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', nor instanceof Int8Array ? new BufferAttribute(nor, 3, true) : new BufferAttribute(nor, 3));
    if (uv) g.setAttribute('uv', new BufferAttribute(uv, 2, true)); g.setIndex(new BufferAttribute(idx, 1));
    if (!j) { const n = pos.length / 3, h = this.rig.i.head; j = new Uint8Array(n * 4); w = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { j[i * 4] = h; w[i * 4] = 255; } }
    g.setAttribute('skinIndex', new BufferAttribute(j, 4)); g.setAttribute('skinWeight', new BufferAttribute(w, 4, true)); return g;
  }
  part(name, key, mat, p = this.p.pos(key + '.p')) {
    const P = this.p, v = P.get(key + '.v'), i = P.get(key + '.i'), all = i.map(x => v[x]), j = P.get(key + '.j'), u = P.get(key + '.u');
    const g = this.geo(pick(p, v, 3), pick(normals(p, all), v, 3), u, i, j && pick(j, v, 4), j && pick(P.get(key + '.w'), v, 4)), s = P.get(key + '.s'), c = P.get(key + '.c');
    if (s) { const q = new Float32Array(v.length * 3); for (let a = 0; a < v.length; a++) q.fill(0.16 + 0.84 * (s[v[a]] / 255) ** 1.6, a * 3, a * 3 + 3); g.setAttribute('color', new BufferAttribute(q, 3)); }
    const e = P.get(key + '.e'); if (e) g.setAttribute('rim', new BufferAttribute(pick(e, v, 1), 1, true));
    if (c) g.setAttribute('part', new BufferAttribute(pick(c, v, 4), 4, true));
    return this.skinned(name, g, mat);
  }
  buildFace(look, puff = 0) {
    const P = this.p, b = this.body = this.base.slice(), move = new Float32Array(b.length);
    for (const [part, val, amt] of [...['faceShape', 'eyes', 'brows', 'nose', 'mouth'].map(x => [x, look[x], 1]), ['faceShape', 'chubby', puff]]) {
      const a = `m.${part}.${val}`, id = P.get(a + '.i'); if (!id || !amt) continue;
      const d = P.get(a + '.d'), s = P.meta.a[a + '.d'].sc * amt; id.forEach((x, i) => { for (let c = 0; c < 3; c++) move[x * 3 + c] += d[i * 3 + c] * s; });
    }
    for (let i = 0; i < b.length; i++) b[i] += move[i];
    // 눈·눈썹은 눈가의 점들을 따라간다
    const eye = P.pos('eyes.p'), z = P.meta.eyeZ, from = [], mv = []; let ey = 9; for (let i = 1; i < eye.length; i += 3) ey = Math.min(ey, eye[i]);
    for (let i = 0; i < b.length; i += 3) if (Math.abs(this.base[i + 2] - z) < 0.045 && this.base[i + 1] < ey + 0.035 && Math.abs(this.base[i]) < 0.075) { from.push(this.base[i], this.base[i + 1], this.base[i + 2]); mv.push(move[i], move[i + 1], move[i + 2]); }
    // 눈알은 모양이 안 변하게 양쪽을 통째로 옮긴다
    for (const sx of [-1, 1]) { const c = [0, 0, 0]; let n = 0; for (let i = 0; i < from.length; i += 3) if (from[i] * sx > 0.015 && from[i] * sx < 0.05 && Math.abs(from[i + 2] - z) < 0.02) { n++; for (let q = 0; q < 3; q++) c[q] += mv[i + q]; } for (let i = 0; i < eye.length; i += 3) if (eye[i] * sx > 0) for (let q = 0; q < 3; q++) eye[i + q] += c[q] / Math.max(1, n) * (q === 1 ? 0.5 : 0.8); }
    const big = { big: 1.2, round: 1.05 }[look.eyes] || 1; // 왕눈은 눈동자도 크게
    if (big > 1) for (const sx of [-1, 1]) { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < eye.length; i += 3) if (eye[i] * sx > 0) for (let q = 0; q < 3; q++) { lo[q] = Math.min(lo[q], eye[i + q]); hi[q] = Math.max(hi[q], eye[i + q]); } for (let i = 0; i < eye.length; i += 3) if (eye[i] * sx > 0) for (let q = 0; q < 3; q++) { const m = q === 1 ? lo[1] : (lo[q] + hi[q]) / 2; eye[i + q] = m + (eye[i + q] - m) * big; } }
    this.part('eyes', 'eyes', this.M.eye, eye);
    // 눈썹: 고른 모양대로 굵기와 기울기를 바꾼다 (안쪽 끝이 처지면 화나 보인다). TILT = 이 얼굴의 눈썹을 순하게 편 만큼
    const brow = follow(P.pos('brow.p'), from, mv, 6), fem = this.rig.fem, [bz, tilt, lift] = { soft: [0.68, 0.06, 0.0015], straight: [0.66, 0.13, 0.001], thick: [0.88, 0.13, 0.0022], angry: [0.9, -0.16, -0.0015], worried: [0.68, 0.28, 0.0015] }[look.brows] || [0.68, 0.06, 0.0015];
    for (const sx of [-1, 1]) { let c = 0, cx = 0, n = 0; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) { c += brow[i + 2]; cx += Math.abs(brow[i]); n++; } c /= n; cx /= n; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) { const o = Math.abs(brow[i]) - cx, mid = this.browMid(o, sx); brow[i + 2] = c + mid + (brow[i + 2] - c - mid) * bz * (fem ? 0.85 : 0.74) - o * tilt + lift; } }
    if (look.brows === 'none') this.drop('brow'); else this.part('brow', 'brow', this.M.brow, brow);
    this.part('lash', 'lash', this.M.lash, follow(P.pos('lash.p'), from, mv, 6));
  }
  // 눈썹 한 줄의 가운데 높이 (눈썹 가운데에서 o 만큼 바깥): 굵기를 바꿔도 휘어진 모양은 그대로 두려고
  browMid(o, sx) {
    const P = this.p; if (!P.mid) { const p = P.pos('brow.p'), q = []; let cx = 0, c = 0; for (let i = 0; i < p.length; i += 3) if (p[i] > 0) q.push([p[i], p[i + 2]]); for (const a of q) { cx += a[0] / q.length; c += a[1] / q.length; }
      const S = [0, 0, 0, 0, 0, 0, 0]; for (const [x, z] of q) { const u = x - cx, w = z - c; S[0] += u * u; S[1] += u ** 3; S[2] += u ** 4; S[3] += u * w; S[4] += u * u * w; S[5] += w; S[6]++; } P.mid = [S, 0]; const D = S[0] * S[2] - S[1] * S[1]; P.mid = [(S[3] * S[2] - S[4] * S[1]) / D, (S[0] * S[4] - S[1] * S[3]) / D]; }
    return P.mid[0] * o + P.mid[1] * o * o;
  }
  buildBody(hide, under = []) {
    const P = this.p, v = P.get('body.v'), i = P.get('body.i'), h = P.get('body.h'), all = i.map(x => v[x]), keep = [];
    for (let t = 0; t < i.length; t += 3) if (!(h[v[i[t]]] & hide && h[v[i[t + 1]]] & hide && h[v[i[t + 2]]] & hide)) keep.push(i[t], i[t + 1], i[t + 2]);
    const N = normals(this.body, all), col = this.blush(), S = P.get('body.s'); this.softNormals(N, all); this.lipLight(N);
    for (let a = 0; a < S.length; a++) { const s = S[a] / 255; col[a * 3] *= s ** 0.4; col[a * 3 + 1] *= s ** 0.7; col[a * 3 + 2] *= s ** 0.8; } // 눈가·코 옆·귀·턱 밑의 은은한 그늘
    const g = this.geo(pick(tuckIn(this.body, N, under), v, 3), pick(N, v, 3), P.get('body.u'), new Uint16Array(keep), pick(P.get('body.j'), v, 4), pick(P.get('body.w'), v, 4));
    const cover = new Uint8Array(P.get('body.h').length); for (const m of under) if (m) for (let a = 0; a < cover.length; a++) cover[a] = Math.max(cover[a], m[a]);
    g.setAttribute('cover', new BufferAttribute(pick(cover, v, 1), 1, true)); g.setAttribute('color', new BufferAttribute(pick(col, v, 3), 3)); this.skinned('body', g, this.M.skin);
  }
  // 얼굴의 자잘한 굴곡을 빛에서만 편다 (모양은 그대로)
  softNormals(N, all) {
    const b = this.body, low = this.p.meta.eyeZ - 0.17;
    for (let k = 0; k < 5; k++) {
      const S = N.slice();
      for (let t = 0; t < all.length; t += 3) { if (b[all[t] * 3 + 2] < low) continue; for (let a = 0; a < 3; a++) for (const o of [all[t + (a + 1) % 3], all[t + (a + 2) % 3]]) for (let c = 0; c < 3; c++) S[all[t + a] * 3 + c] += N[o * 3 + c] * 0.35; }
      for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(S[i], S[i + 1], S[i + 2]) || 1; for (let c = 0; c < 3; c++) N[i + c] = S[i + c] / l; }
    }
  }
  // 입술은 위아래로 심하게 꺾여 윗입술만 새까매진다: 입가의 빛 방향을 앞쪽으로 눕혀 두 입술이 같은 색으로 보이게 (모양은 그대로)
  lipLight(N) {
    const b = this.body, { mouthZ: mz, noseY: ny } = this.p.meta;
    for (let i = 0; i < b.length; i += 3) {
      if (b[i + 1] > ny + 0.05) continue; const k = 0.72 * Math.exp(-((b[i] / 0.03) ** 4) - (((b[i + 2] - mz) / 0.012) ** 4)); if (k < 0.01) continue;
      const x = N[i] * (1 - k * 0.4), y = N[i + 1] * (1 - k) - k, z = N[i + 2] * (1 - k), l = Math.hypot(x, y, z) || 1; N[i] = x / l; N[i + 1] = y / l; N[i + 2] = z / l;
    }
  }
  // 볼을 점마다 번지듯 살짝 붉게
  blush() {
    const b = this.body, C = new Float32Array(b.length).fill(1), { eyeZ: ez, mouthZ: mz, noseY: ny } = this.p.meta, t = this.rig.fem ? [1, 0.86, 0.85] : [1, 0.95, 0.94];
    for (let i = 0; i < b.length; i += 3) { if (b[i + 1] > ny + 0.07) continue; const k = Math.exp(-(((Math.abs(b[i]) - 0.042) / 0.02) ** 2) - (((b[i + 2] - (ez * 0.6 + mz * 0.4)) / 0.017) ** 2)); for (let c = 0; c < 3; c++) C[i + c] = 1 + (t[c] - 1) * k;
      const l = Math.exp(-((b[i] / 0.021) ** 4) - (((b[i + 2] - mz + 0.0065) / 0.0065) ** 2)), q = this.rig.fem ? [1, 0.76, 0.76] : [0.98, 0.88, 0.87]; for (let c = 0; c < 3; c++) C[i + c] *= 1 + (q[c] - 1) * l; } // 아랫입술이 하얗게 뜨지 않게
    return C;
  }
  buildHat(kind) { // 두상을 재서 씌운다. 머리카락보다 먼저 만들어야 머리카락이 눌린다
    this.drop('hat'); this.head = null; if (kind === 'none') return;
    const h = makeHat(kind, this.head = headShape(this.body, this.p.meta.eyeZ)), p = new Float32Array(h.pos), i = new Uint32Array(h.idx), g = this.geo(p, normals(p, i), null, i);
    g.setAttribute('color', new Float32BufferAttribute(h.col, 3)); this.skinned('hat', g, this.M.hat);
  }
  buildHair(F) {
    if (!F) { this.drop('hair'); return; }
    const q = F.pos('p'); if (this.head) underHat(q, this.keys.hat, this.head);
    const N = q.length / 3, j = new Uint8Array(N * 4), w = new Uint8Array(N * 4), I = this.rig.i, ez = this.p.meta.eyeZ;
    for (let i = 0; i < N; i++) { const t = Math.round(clamp((ez - 0.14 - q[i * 3 + 2]) / 0.12, 0, 0.85) * 255); j[i * 4] = I.head; w[i * 4] = 255 - t; j[i * 4 + 1] = I.spine_03; w[i * 4 + 1] = t; } // 목 아래 머리카락은 등도 따라감
    const g = this.geo(q, F.get('n'), F.get('u'), F.get('i'), j, w);
    this.skinned('hair', g, this.M.hair);
  }
  buildGlasses(kind) {
    if (this.glass) { this.group.remove(this.glass); this.glass.traverse(o => o.geometry && o.geometry.dispose()); this.glass = null; }
    if (kind === 'none' || !kind) return;
    const G = this.glass = new Group(), M = this.M, pos = this.meshes.eyes.geometry.attributes.position, c = V(); let n = 0, front = 9;
    for (let i = 0; i < pos.count; i++) if (pos.getX(i) > 0) { c.x += pos.getX(i); c.z += pos.getZ(i); n++; front = Math.min(front, pos.getY(i)); }
    c.divideScalar(n); const y = front - 0.011, add = (g, m) => { const o = new Mesh(g, m); o.castShadow = false; G.add(o); return o; };
    // 귀 자리: 다리는 귀 위에 걸치고 뒤로 휘어 내려간다
    const B = this.body; let ear = 0; for (let i = 0; i < B.length; i += 3) if (Math.abs(B[i + 2] - c.z + 0.012) < 0.035) ear = Math.max(ear, B[i]);
    let y0 = 9, y1 = -9, zt = -9; for (let i = 0; i < B.length; i += 3) if (B[i] > ear - 0.013 && Math.abs(B[i + 2] - c.z + 0.012) < 0.05) { y0 = Math.min(y0, B[i + 1]); y1 = Math.max(y1, B[i + 1]); zt = Math.max(zt, B[i + 2]); }
    const side = (py, pz) => { let x = 0; for (let i = 0; i < B.length; i += 3) if (Math.hypot(B[i + 1] - py, B[i + 2] - pz) < 0.012) x = Math.max(x, B[i]); return x; }, root = Math.min(ear - 0.007, side(y0 - 0.012, zt)) + 0.002;
    const temple = (sx, front, w, t, mat, tip) => {
      const over = V(sx * root, (y0 + y1) / 2, zt + 0.001), f = front.at(-1), skin = k => { const q = f.clone().lerp(over, k); q.y = f.y + (y0 - 0.010 - f.y) * k; return V(sx * Math.max(Math.abs(q.x), side(q.y, q.z) + 0.0026), q.y, q.z); }, P = [...front, skin(0.35), skin(0.7), skin(1), over, V(sx * (root - 0.001), y1 + 0.003, zt - 0.006), V(sx * (root - 0.004), y1 + 0.009, zt - 0.026)];
      add(sweep(P, V(0, 0, 1), w, t, 40), mat); if (tip) add(sweep(P.slice(-3).map((p, i) => i ? p : p.clone().lerp(P.at(-2), 0.1)), V(0, 0, 1), 0.0044, 0.0034, 14), tip);
    };
    const pads = x => { for (const sx of [-1, 1]) { const o = add(new SphereGeometry(0.0032, 12, 8), M.gel); o.position.set(sx * x, y + 0.0065, c.z - 0.0075); o.scale.set(0.5, 0.75, 1.25); o.rotation.y = sx * 0.35; } };
    if (kind === 'round') {
      const r = 0.0215, ex = Math.max(c.x, r + 0.008), th = 0.0021;
      for (const sx of [-1, 1]) {
        for (const o of [add(new TorusGeometry(r, th / 2, 12, 56), M.gold), add(new CircleGeometry(r, 48), M.lens)]) { o.position.set(sx * ex, y, c.z - 0.002); o.rotation.set(Math.PI / 2, sx * 0.12, 0); o.scale.set(1.08, 1, 1); }
        const hx = ex + r * 1.06, hy = y + 0.0028; temple(sx, [V(sx * hx, hy, c.z + 0.005), V(sx * (hx + 0.0032), hy + 0.0028, c.z + 0.0055)], 0.0021, 0.0019, M.gold, M.frame);
      }
      const ix = ex - r * 1.04; add(sweep([V(-ix, y - 0.0012, c.z + 0.002), V(-ix * 0.5, y - 0.0028, c.z + 0.0066), V(ix * 0.5, y - 0.0028, c.z + 0.0066), V(ix, y - 0.0012, c.z + 0.002)], V(0, 0, 1), th, th, 20), M.gold); pads(ix * 0.86);
    } else { // 두툼한 판을 깎아 모서리를 둥글린 테 + 귀 뒤로 휘는 다리
      const { outer, inner, thick, arm, z } = rimOf(kind), lens = kind === 'sunglasses' ? M.shades : M.lens, ex = Math.max(c.x, -Math.min(...outer.map(p => p[0])) + 0.0065), out = Math.max(...outer.map(p => p[0]));
      for (const sx of [-1, 1]) {
        const g = new Group(); g.position.set(sx * ex, y, c.z - 0.002); g.rotation.z = sx * 0.1; G.add(g);
        const f = new Mesh(rim(outer, inner, thick, sx), M.frame), l = new Mesh(new ShapeGeometry(new Shape(inner.map(p => new Vector2(p[0] * sx, p[1])))), lens); l.rotation.x = Math.PI / 2; g.add(f, l);
        const hx = ex + out * 0.96, hy = y + out * 0.1; temple(sx, [V(sx * (hx - 0.004), hy, c.z - 0.002 + z), V(sx * (hx + 0.0012), hy + 0.0022, c.z - 0.002 + z), V(sx * (hx + 0.0026), hy + 0.010, c.z - 0.0015 + z)], u => arm * (1 - 0.42 * u), 0.0032, M.frame);
        const d = add(new SphereGeometry(0.0011, 10, 8), M.steel); d.position.set(sx * (hx - 0.0025), hy - thick / 2 - 0.0002, c.z - 0.002 + z); d.scale.set(1.5, 0.4, 0.8);
      }
      const ix = ex + Math.min(...inner.map(p => p[0])) + 0.0005, bz = c.z - 0.002 + z * 0.62; add(sweep([V(-ix, y - ix * 0.1, bz), V(-ix * 0.4, y - ix * 0.1 - 0.0012, bz + 0.0022), V(ix * 0.4, y - ix * 0.1 - 0.0012, bz + 0.0022), V(ix, y - ix * 0.1, bz)], V(0, 0, 1), u => 0.0058 + 0.0022 * Math.abs(u * 2 - 1) ** 2, thick * 0.82, 20), M.frame); pads(ix * 0.8);
    }
    G.matrixAutoUpdate = false; this.group.add(G);
  }
  // 헤드셋·무선 이어폰·줄 이어폰: 귀 자리를 몸에서 재고, 헤드셋은 머리카락 위로 얹는다
  buildEar(kind) {
    if (this.ear) { this.group.remove(this.ear); this.ear.traverse(o => o.geometry && o.geometry.dispose()); this.ear = null; } this.drop('wire');
    if (kind === 'none' || !kind) return;
    const b = this.body, M = this.M, ez = this.p.meta.eyeZ, G = this.ear = new Group(), add = (g, m, p) => { const o = new Mesh(g, m); o.castShadow = true; if (p) o.position.copy(p); G.add(o); return o; };
    let ex = 0; for (let i = 0; i < b.length; i += 3) if (Math.abs(b[i + 2] - ez + 0.015) < 0.03) ex = Math.max(ex, b[i]);
    const e = V(); let n = 0; for (let i = 0; i < b.length; i += 3) if (Math.abs(b[i + 2] - ez + 0.015) < 0.045 && b[i] > ex - 0.012) { e.y += b[i + 1]; e.z += b[i + 2]; n++; } e.multiplyScalar(1 / n); e.x = ex;
    const hair = this.meshes.hair && this.meshes.hair.geometry.attributes.position.array;
    if (kind === 'headset') {
      // 머리띠: 정수리 쪽 단면의 가장 바깥(모자·머리카락 포함)을 재서 매끈하게 두른다
      const c = cupOf(earBox(b, ez)), cy = c.y, cz = c.z, S = 24, R = new Float32Array(S + 1), hat = this.meshes.hat && this.meshes.hat.geometry.attributes.position.array; let cup = ex;
      for (const p of [b, hair, hat]) if (p) for (let i = 0; i < p.length; i += 3) {
        const dy = Math.abs(p[i + 1] - cy), z = p[i + 2] - cz; if (dy < 0.03 && Math.abs(z) < 0.034) cup = Math.max(cup, Math.abs(p[i]));
        if (dy < 0.016 && z > 0) { const a = Math.atan2(z, Math.abs(p[i])) / (Math.PI / 2) * S, r = Math.hypot(p[i], z); for (const q of [Math.floor(a), Math.ceil(a)]) R[q] = Math.max(R[q], r); }
      }
      cup = Math.min(cup, ex + 0.022); for (let i = 1; i <= S; i++) if (!R[i]) R[i] = R[i - 1] || cup;
      const top = Math.max(...R.slice(S - 4)) + 0.007, side = Math.max(cup + 0.010, ...R.slice(4, 14).map((r, i) => r * Math.cos((i + 4) / S * Math.PI / 2)).map(x => x + 0.007)), pts = [];
      for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40, k = Math.cos(a), q = Math.sin(a); pts.push(V(Math.sign(k) * Math.abs(k) ** 0.8 * side, cy, cz + q ** 0.8 * top)); }
      const Y = V(0, 1, 0), slim = u => 0.6 + 0.4 * Math.min(1, Math.sin(Math.PI * u) * 1.5);
      add(sweep(pts.slice(5, 36), Y, u => 0.024 * slim(u), 0.0062, 44), M.dark); add(sweep(pts.slice(10, 31).map(p => V(p.x * 0.968, p.y, cz + (p.z - cz) * 0.968)), Y, u => 0.021 * slim(u), 0.0062, 36), M.pad);
      // 귀덮개: r 은 1 이 가장 넓은 곳, h 는 머리에서 바깥으로. 쿠션은 머리 옆면까지 파고들어 귀 둘레에 틈이 없다
      const lathe = (L, x, sx, m) => { const o = add(new LatheGeometry(L.map(([r, h]) => new Vector2(Math.max(r, 1e-4), h)), 56), m, V(sx * x, cy, cz)); o.rotation.z = -sx * Math.PI / 2; o.scale.set(c.rz, 1, c.ry); return o; }, x = cup - 0.0045, deep = Math.min(-0.012, ex - 0.024 - x);
      for (const sx of [-1, 1]) {
        const k = sx > 0 ? pts.slice(0, 9) : pts.slice(32).reverse(); add(sweep(k.map((p, i) => i ? p : V(p.x, p.y, p.z + 0.012)), Y, 0.0082, 0.0038, 14), M.steel);
        lathe([[0.60, deep], [0.90, deep], [0.985, deep + 0.004], [1, deep + 0.010], [1, 0.0060], [0.975, 0.0105], [0.86, 0.0125]], x, sx, M.pad);
        lathe([[0.87, 0.0108], [0.965, 0.0118], [0.995, 0.0145], [0.975, 0.0190], [0.89, 0.0228], [0.76, 0.0246], [0.66, 0.0250]], x, sx, M.dark);
        lathe([[0.665, 0.0247], [0.652, 0.0258], [0.612, 0.0260], [0.588, 0.0248]], x, sx, M.steel); lathe([[0.594, 0.0247], [0.47, 0.0250], [0.25, 0.0256], [0, 0.0258]], x, sx, M.dark);
      }
    } else {
      // 귓구멍: 귀 가운데에서 조금 앞, 귓바퀴보다 안쪽
      let ox = 0; const at = V(ex - 0.010, e.y - 0.010, e.z - 0.004); for (let i = 0; i < b.length; i += 3) if (Math.hypot(b[i + 1] - at.y, b[i + 2] - at.z) < 0.009) ox = Math.max(ox, b[i]); if (ox) at.x = ox + 0.002;
      if (hair) { let h = 0; for (let i = 0; i < hair.length; i += 3) if (Math.hypot(hair[i + 1] - at.y, hair[i + 2] - at.z) < 0.012) h = Math.max(h, hair[i]); if (h > at.x) at.x = Math.min(h + 0.001, at.x + 0.03); } // 귀를 덮는 머리면 머리카락 밖으로 보이게
      for (const sx of [-1, 1]) {
        const p = V(sx * at.x, at.y, at.z), o = add(new SphereGeometry(0.0078, 20, 14), M.white, p); o.scale.set(0.8, 1, 1.05);
        const H = (kind === 'buds' ? 0.027 : 0.013) / 2, s = add(new LatheGeometry([[0, -H], [0.0018, -H + 0.0002], [0.0029, -H + 0.0014], [0.0034, H - 0.002], [0.002, H], [0, H]].map(p => new Vector2(...p)), 20), M.white, p.clone().add(V(sx * 0.002, -0.0045, kind === 'buds' ? -0.0145 : -0.009))); s.rotation.x = Math.PI / 2 + 0.16;
        if (kind === 'buds') { const t = add(new SphereGeometry(0.003, 12, 8), M.steel, p.clone().add(V(sx * 0.002, -0.0066, -0.028))); t.scale.z = 0.5; const d = add(new SphereGeometry(0.0032, 12, 8), M.pad, p.clone().add(V(sx * 0.0055, -0.0015, 0.001))); d.scale.x = 0.3; }
      }
      if (kind === 'wired') this.wire(at);
    }
    G.matrixAutoUpdate = false; this.group.add(G);
  }
  // 줄: 두 귀에서 내려와 가슴에서 만나 한 줄로 허리까지. 옷 겉면을 따라가고 가까운 옷과 같이 움직인다
  wire(at) {
    const g = this.meshes.top.geometry, P = g.attributes.position.array, J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, { z0, ht } = this.p.meta, I = this.rig.i, b = this.body, jz = z0 + ht * 0.735, neck = this.rig.h.neck_01, hem = z0 + ht * 0.53;
    const T = g.index.array, on = (x, z) => { // (x, z) 앞에서 쏜 선이 처음 닿는 옷
      let y = 9, k = -1; for (let t = 0; t < T.length; t += 3) { const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3, D = (P[b + 2] - P[c + 2]) * (P[a] - P[c]) + (P[c] - P[b]) * (P[a + 2] - P[c + 2]); if (Math.abs(D) < 1e-12) continue;
        const u = ((P[b + 2] - P[c + 2]) * (x - P[c]) + (P[c] - P[b]) * (z - P[c + 2])) / D, v = ((P[c + 2] - P[a + 2]) * (x - P[c]) + (P[a] - P[c]) * (z - P[c + 2])) / D, w = 1 - u - v; if (u < 0 || v < 0 || w < 0) continue;
        const q = u * P[a + 1] + v * P[b + 1] + w * P[c + 1]; if (q < y && q < neck.y) { y = q; k = (u > v && u > w ? a : v > w ? b : c) / 3; } } return k < 0 ? null : { y: y - 0.0035, k }; };
    const skin = (x, z) => { let y = 9; for (let i = 0; i < b.length; i += 3) if (Math.hypot(b[i] - x, b[i + 2] - z) < 0.016) y = Math.min(y, b[i + 1]); return y; };
    const lines = [-1, 1].map(sx => { const L = [V(sx * (at.x + 0.002), at.y - 0.006, at.z - 0.015)], a = L[0], z1 = neck.z + 0.012; L.push(V(sx * (at.x * 0.93), at.y - 0.012, (a.z * 1.3 + z1 * 0.7) / 2));
      for (let i = 0; i <= 8; i++) { const t = i / 8, z = z1 + (jz - z1) * t, x = sx * (0.052 * (1 - t) ** 0.8 + 0.0008), o = on(x, z), s = skin(x, z); L.push(V(x, Math.min(o ? o.y : 9, s < 8 ? s - 0.004 : 9, 0.5), z)); } return L; });
    let ly = 0; lines.push(Array.from({ length: 19 }, (_, i) => { const t = i / 18, z = jz + (hem - jz) * t, x = 0.09 * t * t, o = on(x, z); ly = o ? o.y : ly + 0.014; return V(x, ly, z); }));
    const pos = [], nor = [], idx = [], ji = [], wt = [];
    lines.forEach((L, li) => { const sm = L.map((p, i) => (i > 1 && i < L.length - 1 ? V(p.x, (L[i - 1].y + p.y * 2 + L[i + 1].y) / 4, p.z) : p)); sm.forEach((p, i) => { p.y = Math.min(p.y, L[i].y); });
      const t = new TubeGeometry(new CatmullRomCurve3(sm), 48, li === 2 ? 0.0017 : 0.0013, 6), q = t.attributes.position, m = pos.length / 3; pos.push(...q.array); nor.push(...t.attributes.normal.array); for (const x of t.index.array) idx.push(x + m);
      for (let i = 0; i < q.count; i++) { const r = Math.floor(i / 7), c = sm.length && t.parameters.path.getPointAt(r / 48), o = on(c.x, c.z), u = clamp((c.z - neck.z + 0.01) / (at.z - 0.03 - neck.z), 0, 1);
        if (u > 0 || !o) { ji.push(I.head, I.spine_03, 0, 0); const h = Math.round(u * 255); wt.push(h, 255 - h, 0, 0); } else for (let e = 0; e < 4; e++) { ji.push(J[o.k * 4 + e]); wt.push(W[o.k * 4 + e]); } }
      t.dispose(); });
    this.skinned('wire', this.geo(new Float32Array(pos), new Float32Array(nor), null, new Uint16Array(idx), new Uint8Array(ji), new Uint8Array(wt)), this.M.white);
  }
  // 등급 색 손목 밴드
  wrist(color) {
    this.M.band.color.set(color); if (this.bandSex === this.keys.sex) return; this.bandSex = this.keys.sex;
    if (this.bands) for (const g of this.bands) { this.group.remove(g); g.children[0].geometry.dispose(); }
    const h = this.rig.h; this.bands = ['r', 'l'].map(s => {
      const a = h['lowerarm_' + s], b = h['hand_' + s], g = new Group(), o = new Mesh(new CylinderGeometry(1, 1.06, 0.022, 24, 1, true), this.M.band), [wx, wy, wz, wr] = this.p.meta.wrist, r = wr + 0.0025;
      o.position.copy(a).lerp(b, 0.88).add(V(wx * (s === 'l' ? 1 : -1), wy, wz)); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.scale.set(r, 1, r); o.castShadow = true;
      g.add(o); g.matrixAutoUpdate = false; g.userData.bone = this.rig.i['lowerarm_' + s]; this.group.add(g); return g;
    });
  }
  pose(...a) {
    const r = this.last = this.rig.solve(...a); this.rig.m.forEach((m, i) => this.bones[i].matrixWorld.copy(m));
    for (const g of this.bands) { g.visible = this.keys.top === 'tee'; /* 긴소매 안에 가려진다 */ g.matrix.copy(this.rig.m[g.userData.bone]); g.matrixWorldNeedsUpdate = true; }
    for (const g of [this.glass, this.ear]) if (g) { g.matrix.copy(this.rig.m[this.rig.i.head]); g.matrixWorldNeedsUpdate = true; }
    return r;
  }
  dispose() { for (const n of Object.keys(this.meshes)) this.drop(n); this.buildGlasses('none'); this.buildEar('none'); this.skel?.dispose?.(); for (const m of Object.values(this.M)) m.dispose(); }
}
