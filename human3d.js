// 짐랭크 사실적인 캐릭터 (2026-12-22). char3d.js 의 동작(손·발이 갈 자리)을 그대로 받아 진짜 사람 뼈대를 움직인다.
// 재료: human/*.bin.gz (만드는 법 blender/human/appexport.py). 좌표는 char3d.js 와 같다: z가 위, 앞 = -y.
import {
  BufferGeometry, BufferAttribute, Float32BufferAttribute, SkinnedMesh, Skeleton, Bone, Group, Mesh, TorusGeometry, CylinderGeometry, CircleGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, Texture, SRGBColorSpace, Color, DoubleSide, Vector2, Vector3, Matrix4, Quaternion,
} from './vendor/three-lite.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const X = V(1, 0, 0), TALL = 2.465;              // 예전 캐릭터의 머리 꼭대기 높이
const OLD = { hipZ: -0.5, shZ: 0.3, arm: 0.96, stand: 1.02 }; // 예전 몸: 엉덩이·어깨 높이, 팔 길이, 서 있을 때 엉덩이~발목

// ---------- 재료 파일 ----------
export function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), T = { uint8: Uint8Array, uint16: Uint16Array, int8: Int8Array };
  const get = k => { const a = meta.a[k]; return a && new T[a.t](buf, 4 + n + a.o, a.n); };
  const pos = k => { const a = meta.a[k], q = get(k), o = new Float32Array(q.length); for (let i = 0; i < q.length; i++) o[i] = a.lo[i % 3] + q[i] * a.sc[i % 3]; return o; };
  return { meta, get, pos };
}

// ---------- 체형: 부위마다 굵기 [좌우, 앞뒤] ----------
export function girth({ wide = 1, fat = 0, muscle = 0.2 } = {}, fem = false) {
  const g = 1 + (wide - 1) * 0.75, f = Math.max(0, fat), thin = Math.min(0, fat), m = muscle, l = 0.85 + 0.15 * wide, c = v => clamp(v, 0.74, 1.7);
  return {
    chest: [c(g * (0.965 + 0.07 * m + 0.03 * fat)), c(g * (0.95 + 0.12 * m + 0.05 * fat))],
    waist: [c(g * (0.99 + 0.14 * f + 0.05 * thin - 0.09 * m)), c(g * (0.98 + 0.3 * f + 0.05 * thin))],
    hip: [c(g * (0.99 + 0.08 * f + 0.03 * thin)), c(g * (0.99 + 0.12 * f))],
    arm: c(l * (0.9 + (fem ? 0.22 : 0.32) * m + 0.12 * f)), fore: c(l * (0.94 + 0.18 * m + 0.08 * f)),
    leg: c(l * (0.95 + 0.16 * m + 0.14 * f)), calf: c(l * (0.96 + 0.14 * m + 0.07 * f)), neck: c(0.95 + 0.12 * m + 0.12 * f),
  };
}

// ---------- 뼈대 ----------
const STANDING = ['idle', 'walk', 'run', 'squat', 'deadlift', 'curl', 'rest', 'drink'], HANG = ['pullup', 'pullbar'];
const FREE = ['idle', 'walk', 'run', 'drink'];   // 손이 아무것도 안 잡고 있는 동작
const basis = (dir, side) => { const z = dir.clone().normalize(), y = side.clone().addScaledVector(z, -side.dot(z)).normalize(); return new Matrix4().makeBasis(new Vector3().crossVectors(y, z), y, z); };
const rot = (d0, s0, d1, s1) => basis(d1, s1).multiply(basis(d0, s0).transpose());
const about = (axis, a) => new Matrix4().makeRotationAxis(axis, a);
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
  setShape(shape) { this.g = girth(shape || {}, this.fem); }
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
    // 1) 몸 놓기: 서 있으면 다리 길이에 맞춰, 매달리면 손에 맞춰, 앉거나 누우면 엉덩이 자리에
    const hip = oldHip.clone();
    if (STANDING.includes(kind)) { const base = 0.08; hip.z = this.ankleZ + (oldHip.z - base) * legK; }
    else if (HANG.includes(kind)) { const b = H[0].clone().add(H[1]).multiplyScalar(0.5); hip.copy(b).add(oldSh.sub(b).multiplyScalar(armK)).sub(torso); F.forEach(f => f.sub(oldHip).multiplyScalar(1.12).add(hip)); }
    // 2) 몸통: 허리는 기울기를 나눠 갖는다
    const trunk = (name, gg) => { const c = this.hipM, d = V(gg[0] * k, gg[1] * k, k); M[I[name]].makeTranslation(hip.x, hip.y, hip.z).multiply(Rp).scale(d).multiply(new Matrix4().makeTranslation(-c.x, -c.y, -c.z)); };
    const w = g.waist, c = g.chest, mix = t => [w[0] + (c[0] - w[0]) * t, w[1] + (c[1] - w[1]) * t];
    trunk('pelvis', g.hip); trunk('spine_01', w); trunk('spine_02', mix(0.45)); trunk('spine_03', c);
    for (const s of ['l', 'r']) M[I['clavicle_' + s]].copy(M[I.spine_03]);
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
      const S = at('spine_03', up), target = H[i];
      if (FREE.includes(kind) && !(kind === 'drink' && i === 1)) { const os = old(sx * 0.3, 0, OLD.shZ); target.sub(os).multiplyScalar(armK * 0.985).add(S); target.x = S.x + sx * (0.1 + 0.05 * Math.max(0, g.waist[0] - 1)); }
      if (kind === 'rest') target.copy(L.joint).add(V(sx * 0.01, 0.02, 0.09));
      if (kind === 'drink' && i === 1) target.y += 0.07;
      const A = Rig.ik(S, target, this.ua, this.fa, V(elbowPole[0] * sx, elbowPole[1], elbowPole[2])), flex = A.pole.clone().negate();
      const u0 = lo.clone().sub(up), f0 = hd.clone().sub(lo), f1 = A.end.clone().sub(A.joint).normalize();
      this.put('upperarm_' + s, S, rot(u0, fwd, A.joint.clone().sub(S), flex), u0, fwd, g.arm, A.f);
      // 손: 잡는 방향에 맞춰 돌리고, 아래팔이 절반을 나눠 돈다
      const hd0 = h['middle_01_' + s].clone().sub(hd), ac0 = h['index_01_' + s].clone().sub(h['pinky_01_' + s]);
      const want = kind === 'curl' ? V(sx, 0, 0) : FREE.includes(kind) ? V(-sx * 0.35, -1, 0) : V(-sx, 0, 0);
      const Rh = rot(hd0, ac0, f1, want), Rf = rot(f0, fwd, f1, flex);
      const q0 = ac0.clone().applyMatrix4(rot(hd0, fwd, f1, flex)), q1 = ac0.clone().applyMatrix4(Rh); for (const q of [q0, q1]) q.addScaledVector(f1, -q.dot(f1)).normalize();
      const tw = Math.atan2(new Vector3().crossVectors(q0, q1).dot(f1), q0.dot(q1));
      this.put('lowerarm_' + s, A.joint, about(f1, tw * 0.5).multiply(Rf), f0, fwd, g.fore, A.f);
      const wrist = A.end.clone().addScaledVector(f1, -this.palmLen * k);
      const hm = M[I['hand_' + s]].makeTranslation(wrist.x, wrist.y, wrist.z).multiply(Rh).scale(V(k, k, k)).multiply(new Matrix4().makeTranslation(-hd.x, -hd.y, -hd.z));
      this.fingers(s, hm, hd0, ac0, FREE.includes(kind) && !(kind === 'drink' && i === 1) ? 0.3 : kind === 'rest' ? 0.35 : 1);
      out.palm[i] = A.end; out.elbow[i] = A.joint; out.fore[i] = [A.joint, wrist];
    });
    return out;
  }
  // 발바닥이 향하는 방향
  sole(kind, f) {
    const a = kind === 'legpress' ? -2.07 : kind === 'rower' ? -0.87 : HANG.includes(kind) ? 0.95 : kind === 'walk' || kind === 'run' ? clamp((f.z - 0.08) * 3.2 + Math.max(0, f.y - 0.12) * 0.8, 0, 0.7) - Math.max(0, -f.y - 0.18) * 1.2 : 0;
    return new Matrix4().makeRotationX(a);
  }
  // 손가락 오므리기 (amount 1 = 봉을 쥠)
  fingers(s, hm, d0, a0, amount) {
    const h = this.h, axis = a0.clone().addScaledVector(d0, -a0.dot(d0) / d0.lengthSq()).normalize(), thumb = h['thumb_03_' + s].clone().sub(h['hand_' + s]);
    const palm = new Vector3().crossVectors(d0, axis).normalize(), side = Math.sign(thumb.dot(palm)) || 1, sign = Math.sign(d0.clone().applyMatrix4(about(axis, 0.1)).dot(palm)) * side;
    const turn = (p, a, ax) => new Matrix4().makeTranslation(p.x, p.y, p.z).multiply(about(ax, a)).multiply(new Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    for (const f of ['index', 'middle', 'ring', 'pinky']) { let m = hm; ['01', '02', '03'].forEach((j, i) => { m = m.clone().multiply(turn(h[`${f}_${j}_${s}`], sign * amount * [1.2, 1.35, 0.8][i], axis)); this.m[this.i[`${f}_${j}_${s}`]].copy(m); }); }
    let m = hm; ['01', '02', '03'].forEach((j, i) => { m = m.clone().multiply(turn(h[`thumb_${j}_${s}`], sign * amount * [0.35, 0.35, 0.5][i], axis)); this.m[this.i[`thumb_${j}_${s}`]].copy(m); });
  }
}

// ---------- 고르는 값 → 재료 ----------
const HAIR = { short: 'short', twoblock: 'short', dandy: 'dandy', slick: 'slick', buzz: 'buzz', spiky: 'slick', perm: 'perm', bob: 'bob', sidebob: 'sidebob', long: 'long', ponytail: 'ponytail', bun: 'bun', pigtails: 'ponytail', bald: null };
export const hairFile = id => (id in HAIR ? HAIR[id] : 'short');
const OUTFIT = { 'tee-shorts': ['tee', 'shorts'], 'tank-shorts': ['tank', 'shorts'], 'tee-pants': ['tee', 'pants'], 'hoodie-joggers': ['hoodie', 'joggers'] };
const HIDE = { tee: 1, tank: 2, hoodie: 4, shorts: 8, pants: 16, joggers: 32 };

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
const needs = look => { const s = look.gender === 'female' ? 'f' : 'm', h = hairFile(look.hair); return { s, h, bins: [`human-${s}`, ...(h ? [`hair-${h}`] : [])], tex: [`skin-${s}`, `brow-${s}`, 'eye', 'shoe', 'hair', ...(s === 'f' ? ['lash'] : [])] }; };
export const isReady = look => { const n = needs(look); return [...n.bins, ...n.tex, 'hair-n'].every(k => ready.has(k)); };
export const load = look => { const n = needs(look); return Promise.all([...n.bins.map(bin), ...n.tex.map(t => tex(t)), tex('hair-n', false)]); };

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
export class Human {
  constructor(lite = false) {
    this.lite = lite; this.group = new Group(); this.meshes = {}; this.keys = {};
    const std = o => new MeshStandardMaterial(o), M = this.M = {
      skin: std({ roughness: 0.6 }), lip: std({ roughness: 0.42 }), eye: std({ roughness: 0.12, alphaTest: 0.6 }), brow: std({ transparent: true, depthWrite: false, roughness: 0.8, side: DoubleSide }), lash: std({ transparent: true, depthWrite: false, color: 0x0c0907, side: DoubleSide }),
      shoe: std({ roughness: 0.55 }), top: std({ roughness: 0.85, side: DoubleSide }), bottom: std({ roughness: 0.88, side: DoubleSide }), hair: std({ roughness: 0.6, alphaTest: 0.5, side: DoubleSide }),
      band: std({ roughness: 0.5, side: DoubleSide }), frame: std({ color: 0x1e1c22, roughness: 0.3 }), gold: std({ color: 0xcaa24a, roughness: 0.28, metalness: 0.9 }), lens: new MeshPhysicalMaterial({ color: 0xdfe9ff, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false }), shades: new MeshPhysicalMaterial({ color: 0x0d0f14, roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.94 }),
    };
    // 윗옷 밑단은 바지보다 조금 앞에 그린다: 숙이거나 앉아도 바지가 뚫고 나오지 않게
    this.hem = { value: 0 };
    M.top.onBeforeCompile = s => {
      s.uniforms.hem = this.hem;
      s.vertexShader = 'uniform float hem;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 q = projectionMatrix * (mvPosition + vec4(0., 0., .085 * length(modelMatrix[0].xyz) * (1. - smoothstep(hem - .02, hem + .02, position.z)), 0.)); gl_Position.z = q.z / q.w * gl_Position.w; }`);
    };
    if (!lite) M.hair.normalScale = new Vector2(0.8, 0.8);
  }
  // 준비된 재료로 겉모습을 맞춘다 (바뀐 부분만 새로 만듦)
  set(look, shape, band = '#2f9e44') {
    const n = needs(look), P = ready.get(`human-${n.s}`), M = this.M, k = this.keys, T = x => ready.get(x);
    if (k.sex !== n.s) {
      k.sex = n.s; k.face = k.body = k.top = k.bottom = k.hair = null; this.p = P; if (P.meta.sole === undefined) { const q = P.pos('shoes.p'); let z = 9; for (let i = 2; i < q.length; i += 3) z = Math.min(z, q[i]); P.meta.sole = z; }
      this.rig = new Rig(P.meta, shape); this.hem.value = P.meta.z0 + P.meta.ht * 0.585; this.base = P.pos('body.p');
      const sz = this.rig.shM.z + 0.035; let y = 0; for (let i = 0; i < this.base.length; i += 3) if (Math.abs(this.base[i + 2] - sz) < 0.012 && Math.abs(this.base[i]) < 0.06) y = Math.max(y, this.base[i + 1]); this.rig.trap = [0, y + 0.02, sz];
      this.bones = P.meta.bones.map(() => { const b = new Bone(); b.matrixAutoUpdate = b.matrixWorldAutoUpdate = false; return b; }); this.skel = new Skeleton(this.bones, P.meta.bones.map(() => new Matrix4()));
      M.skin.map = M.lip.map = T(`skin-${n.s}`); M.brow.map = T(`brow-${n.s}`); M.eye.map = T('eye'); M.shoe.map = T('shoe'); if (n.s === 'f') M.lash.map = T('lash'); for (const m of Object.values(M)) m.needsUpdate = true;
      this.part('shoes', 'shoes', M.shoe); if (this.meshes.lash) this.drop('lash');
    }
    this.rig.setShape(shape); this.wrist(band);
    M.skin.color.copy(lin(look.skin)); const av = lin(SKIN[n.s]); for (const c of ['r', 'g', 'b']) M.skin.color[c] = Math.min(1.25, M.skin.color[c] / av[c]) * 0.86;
    M.lip.color.copy(M.skin.color).multiply(new Color(1, n.s === 'f' ? 0.7 : 0.9, n.s === 'f' ? 0.72 : 0.88));
    M.top.color.set(look.top); M.bottom.color.set(look.bottom); M.hair.map = T('hair'); if (!this.lite) M.hair.normalMap = T('hair-n');
    M.hair.color.copy(lin(look.hairColor)).multiplyScalar(4.2).addScalar(0.02); M.brow.color.copy(lin(look.hairColor)).multiplyScalar(1.6).addScalar(0.01);
    const face = ['faceShape', 'eyes', 'brows', 'nose', 'mouth'].map(x => look[x]).join(), [top, bot] = OUTFIT[look.outfit] || OUTFIT['tee-shorts'], newFace = face !== k.face;
    if (newFace) { k.face = face; this.buildFace(look); }
    if (newFace || k.body !== top + bot) { k.body = top + bot; this.buildBody(HIDE[top] | HIDE[bot]); }
    if (k.top !== top) { k.top = top; this.part('top', 'top.' + top, M.top); }
    if (k.bottom !== bot) { k.bottom = bot; this.part('bottom', 'bot.' + bot, M.bottom); }
    if (newFace || k.hair !== n.h) { k.hair = n.h; this.buildHair(n.h && ready.get(`hair-${n.h}`)); }
    if (newFace || k.glasses !== look.glasses) { k.glasses = look.glasses; this.buildGlasses(look.glasses); }
  }
  drop(name) { const m = this.meshes[name]; if (m) { this.group.remove(m); m.geometry.dispose(); delete this.meshes[name]; } }
  skinned(name, g, mat) {
    this.drop(name); const m = new SkinnedMesh(g, mat); m.bindMode = 'detached'; m.bind(this.skel, new Matrix4()); m.frustumCulled = false;
    const thin = ['brow', 'lash', 'eyes'].includes(name); m.castShadow = !thin && !(this.lite && name === 'hair'); m.receiveShadow = !thin; if (thin) m.renderOrder = name === 'eyes' ? 0 : 2; this.meshes[name] = m; this.group.add(m); return m;
  }
  geo(pos, nor, uv, idx, j, w) {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', nor instanceof Int8Array ? new BufferAttribute(nor, 3, true) : new BufferAttribute(nor, 3));
    if (uv) g.setAttribute('uv', new BufferAttribute(uv, 2, true)); g.setIndex(new BufferAttribute(idx, 1));
    if (!j) { const n = pos.length / 3, h = this.rig.i.head; j = new Uint8Array(n * 4); w = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { j[i * 4] = h; w[i * 4] = 255; } }
    g.setAttribute('skinIndex', new BufferAttribute(j, 4)); g.setAttribute('skinWeight', new BufferAttribute(w, 4, true)); return g;
  }
  part(name, key, mat, p = this.p.pos(key + '.p')) {
    const P = this.p, v = P.get(key + '.v'), i = P.get(key + '.i'), all = i.map(x => v[x]), j = P.get(key + '.j'), u = P.get(key + '.u');
    return this.skinned(name, this.geo(pick(p, v, 3), pick(normals(p, all), v, 3), u, i, j && pick(j, v, 4), j && pick(P.get(key + '.w'), v, 4)), mat);
  }
  buildFace(look) {
    const P = this.p, b = this.body = this.base.slice(), move = new Float32Array(b.length);
    for (const part of ['faceShape', 'eyes', 'brows', 'nose', 'mouth']) {
      const a = `m.${part}.${look[part]}`, id = P.get(a + '.i'); if (!id) continue;
      const d = P.get(a + '.d'), s = P.meta.a[a + '.d'].sc; id.forEach((x, i) => { for (let c = 0; c < 3; c++) move[x * 3 + c] += d[i * 3 + c] * s; });
    }
    for (let i = 0; i < b.length; i++) b[i] += move[i];
    // 눈·눈썹은 눈가의 점들을 따라간다
    const eye = P.pos('eyes.p'), z = P.meta.eyeZ, from = [], mv = []; let ey = 9; for (let i = 1; i < eye.length; i += 3) ey = Math.min(ey, eye[i]);
    for (let i = 0; i < b.length; i += 3) if (Math.abs(this.base[i + 2] - z) < 0.045 && this.base[i + 1] < ey + 0.035 && Math.abs(this.base[i]) < 0.075) { from.push(this.base[i], this.base[i + 1], this.base[i + 2]); mv.push(move[i], move[i + 1], move[i + 2]); }
    // 눈알은 모양이 안 변하게 양쪽을 통째로 옮긴다
    for (const sx of [-1, 1]) { const c = [0, 0, 0]; let n = 0; for (let i = 0; i < from.length; i += 3) if (from[i] * sx > 0.015 && from[i] * sx < 0.05 && Math.abs(from[i + 2] - z) < 0.02) { n++; for (let q = 0; q < 3; q++) c[q] += mv[i + q]; } for (let i = 0; i < eye.length; i += 3) if (eye[i] * sx > 0) for (let q = 0; q < 3; q++) eye[i + q] += c[q] / Math.max(1, n) * (q === 1 ? 0.5 : 0.8); }
    this.part('eyes', 'eyes', this.M.eye, eye);
    const brow = follow(P.pos('brow.p'), from, mv, 6), bz = ({ thick: 1.45, straight: 0.8 }[look.brows] || 1) * (this.rig.fem ? 0.78 : 1);
    this.M.brow.opacity = this.rig.fem ? 0.78 : 1;
    for (const sx of [-1, 1]) { let c = 0, n = 0; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) { c += brow[i + 2]; n++; } c /= n; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) brow[i + 2] = c + (brow[i + 2] - c) * bz; }
    if (look.brows === 'none') this.drop('brow'); else this.part('brow', 'brow', this.M.brow, brow);
    if (P.get('lash.v')) this.part('lash', 'lash', this.M.lash, follow(P.pos('lash.p'), from, mv, 6)); else this.drop('lash');
  }
  buildBody(hide) {
    const P = this.p, v = P.get('body.v'), i = P.get('body.i'), h = P.get('body.h'), all = i.map(x => v[x]), lips = i.length - P.meta.lips * 3, keep = [], lip = [];
    for (let t = 0; t < i.length; t += 3) if (!(h[v[i[t]]] & hide && h[v[i[t + 1]]] & hide && h[v[i[t + 2]]] & hide)) (t >= lips ? lip : keep).push(i[t], i[t + 1], i[t + 2]);
    const g = this.geo(pick(this.body, v, 3), pick(normals(this.body, all), v, 3), P.get('body.u'), new Uint16Array([...keep, ...lip]), pick(P.get('body.j'), v, 4), pick(P.get('body.w'), v, 4));
    g.addGroup(0, keep.length, 0); g.addGroup(keep.length, lip.length, 1); this.skinned('body', g, [this.M.skin, this.M.lip]);
  }
  buildHair(F) {
    if (!F) { this.drop('hair'); return; }
    const p = F.pos('p'), from = F.pos('cp'), id = F.get('ci'), mv = new Float32Array(from.length);
    id.forEach((x, i) => { for (let c = 0; c < 3; c++) mv[i * 3 + c] = this.body[x * 3 + c] - from[i * 3 + c]; });
    const q = follow(p, from, mv), N = q.length / 3, j = new Uint8Array(N * 4), w = new Uint8Array(N * 4), I = this.rig.i, ez = this.p.meta.eyeZ;
    for (let i = 0; i < N; i++) { const t = Math.round(clamp((ez - 0.14 - q[i * 3 + 2]) / 0.12, 0, 0.85) * 255); j[i * 4] = I.head; w[i * 4] = 255 - t; j[i * 4 + 1] = I.spine_03; w[i * 4 + 1] = t; } // 목 아래 머리카락은 등도 따라감
    const g = this.geo(q, F.get('n'), F.get('u'), F.get('i'), j, w), cap = F.meta.cap * 3, n = F.get('i').length;
    if (this.lite) g.setDrawRange(0, cap + Math.floor((n - cap) * 0.55 / 3) * 3);   // 체육관: 머리 다발을 절반쯤만
    this.skinned('hair', g, this.M.hair);
  }
  buildGlasses(kind) {
    if (this.glass) { this.group.remove(this.glass); this.glass.traverse(o => o.geometry && o.geometry.dispose()); this.glass = null; }
    if (kind === 'none' || !kind) return;
    const G = this.glass = new Group(), M = this.M, pos = this.meshes.eyes.geometry.attributes.position, c = V(); let n = 0, front = 9;
    for (let i = 0; i < pos.count; i++) if (pos.getX(i) > 0) { c.x += pos.getX(i); c.z += pos.getZ(i); n++; front = Math.min(front, pos.getY(i)); }
    c.divideScalar(n); const [r, tube, flat, fm, lm] = { round: [0.0215, 0.0009, 1, M.gold, M.lens], sunglasses: [0.025, 0.0016, 0.8, M.frame, M.shades] }[kind] || [0.0235, 0.0016, 0.82, M.frame, M.lens], y = front - 0.011;
    const add = (g, m) => { const o = new Mesh(g, m); o.castShadow = false; G.add(o); return o; }, bar = (a, b, t) => { const d = b.clone().sub(a), o = add(new CylinderGeometry(t, t, d.length(), 8), fm); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
    let ear = 0; for (let i = 0; i < this.body.length; i += 3) if (Math.abs(this.body[i + 2] - c.z) < 0.012) ear = Math.max(ear, this.body[i]);
    for (const sx of [-1, 1]) {
      const e = V(sx * Math.max(c.x, r + 0.008), y, c.z - 0.002), t = add(new TorusGeometry(r, tube, 8, 40), fm), l = add(new CircleGeometry(r, 40), lm);
      for (const o of [t, l]) { o.position.copy(e); o.rotation.set(Math.PI / 2, sx * 0.12, 0); o.scale.set(1.08, flat, 1); }
      bar(V(e.x + sx * r * 1.06, y + 0.003, c.z + 0.004), V(sx * (ear * 0.97), y + 0.095, c.z + 0.006), tube);
    }
    const ix = Math.max(c.x, r + 0.008) - r * 1.05; bar(V(-ix, y, c.z + 0.004), V(ix, y, c.z + 0.004), tube);
    G.matrixAutoUpdate = false; this.group.add(G);
  }
  // 등급 색 손목 밴드
  wrist(color) {
    this.M.band.color.set(color); if (this.bandSex === this.keys.sex) return; this.bandSex = this.keys.sex;
    if (this.bands) for (const g of this.bands) { this.group.remove(g); g.children[0].geometry.dispose(); }
    const h = this.rig.h; this.bands = ['r', 'l'].map(s => {
      const a = h['lowerarm_' + s], b = h['hand_' + s], g = new Group(), o = new Mesh(new CylinderGeometry(1, 1.06, 0.022, 24, 1, true), this.M.band), r = this.rig.fem ? 0.0265 : 0.0305;
      o.position.copy(a).lerp(b, 0.9); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.scale.set(r, 1, r); o.castShadow = true;
      g.add(o); g.matrixAutoUpdate = false; g.userData.bone = this.rig.i['lowerarm_' + s]; this.group.add(g); return g;
    });
  }
  pose(...a) {
    const r = this.last = this.rig.solve(...a); this.rig.m.forEach((m, i) => this.bones[i].matrixWorld.copy(m));
    for (const g of this.bands) { g.matrix.copy(this.rig.m[g.userData.bone]); g.matrixWorldNeedsUpdate = true; }
    if (this.glass) { this.glass.matrix.copy(this.rig.m[this.rig.i.head]); this.glass.matrixWorldNeedsUpdate = true; }
    return r;
  }
  dispose() { for (const n of Object.keys(this.meshes)) this.drop(n); this.buildGlasses('none'); this.skel?.dispose?.(); for (const m of Object.values(this.M)) m.dispose(); }
}
