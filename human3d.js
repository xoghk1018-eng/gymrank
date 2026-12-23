// 짐랭크 사실적인 캐릭터 (2026-12-22). char3d.js 의 동작(손·발이 갈 자리)을 그대로 받아 진짜 사람 뼈대를 움직인다.
// 재료: human/*.bin.gz (만드는 법 blender/human/appexport.py). 좌표는 char3d.js 와 같다: z가 위, 앞 = -y.
import {
  BufferGeometry, BufferAttribute, Float32BufferAttribute, SkinnedMesh, Skeleton, Bone, Group, Mesh, TorusGeometry, CylinderGeometry, CircleGeometry,
  MeshBasicMaterial, MeshStandardMaterial, MeshPhysicalMaterial, Texture, SRGBColorSpace, Color, DoubleSide, Vector2, Vector3, Matrix4, Quaternion,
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
const DROP = 0.13;                               // 어깨를 내리는 각도(라디안)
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
    for (const s of ['l', 'r']) { // 어깨: 팔을 내리고 있을 때는 힘을 빼고 내려온다
      const q = M[I['clavicle_' + s]].copy(M[I.spine_03]), c0 = h['clavicle_' + s];
      if (FREE.includes(kind) || kind === 'rest') q.multiply(new Matrix4().makeTranslation(c0.x, c0.y, c0.z)).multiply(new Matrix4().makeRotationY((s === 'l' ? 1 : -1) * DROP)).multiply(new Matrix4().makeTranslation(-c0.x, -c0.y, -c0.z));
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
      const S = at('clavicle_' + s, up), target = H[i];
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
const HAIR = { layered: 'layered', short: 'short', twoblock: 'twoblock', dandy: 'dandy', slick: 'slick', buzz: 'buzz', spiky: 'spiky', perm: 'perm', bob: 'bob', sidebob: 'sidebob', long: 'long', ponytail: 'ponytail', bun: 'bun', pigtails: 'pigtails', bald: null };
export const hairFile = id => (id in HAIR ? HAIR[id] : 'short');
const OUTFIT = { 'varsity-jeans': ['varsity', 'jeans'], 'tee-jeans': ['tee', 'jeans'], 'hoodie-jeans': ['hoodie', 'jeans'], 'tee-shorts': ['tee', 'shorts'], 'tank-shorts': ['tank', 'shorts'], 'tee-pants': ['tee', 'pants'], 'hoodie-joggers': ['hoodie', 'joggers'] };
const HIDE = { tee: 1, tank: 2, hoodie: 4, varsity: 64, shorts: 8, pants: 16, jeans: 16, joggers: 32 };
export const tuckCollar = (hair, top) => hair === 'long' && top === 'varsity'; // 긴 머리는 깃 바깥으로 내려온다: 머리를 뚫고 나오는 뒷깃은 안 그린다
export const wearOf = id => OUTFIT[id] || OUTFIT['tee-shorts']; // 옷 종류 → [윗옷, 아래옷]
// 골지(목·손목·밑단)·주머니에 쓰는 짝색: 밝은 옷은 어둡게, 어두운 옷은 밝게
export function trimColor(hex) { const c = new Color(hex), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; return l > 0.05 ? c.multiplyScalar(0.34) : c.lerp(new Color(0.55, 0.56, 0.6), 0.45); }

// ---------- 천 (2026-12-22): 주름·골지·올을 그림 파일 없이 빛으로 그린다 ----------
// vP = 안 움직인 몸에서의 자리. 자세가 바뀌어도 무늬가 옷에 붙어 있다
const NOISE = `
  float cH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float cN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(cH(i),cH(i+vec3(1,0,0)),f.x),mix(cH(i+vec3(0,1,0)),cH(i+vec3(1,1,0)),f.x),f.y),mix(mix(cH(i+vec3(0,0,1)),cH(i+vec3(1,0,1)),f.x),mix(cH(i+vec3(0,1,1)),cH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const FOLD = `
  vec3 cP=vec3(abs(vP.x),vP.yz); float cJ=0.; for(int i=0;i<4;i++){vec3 d=(cP-bend[i].xyz)/bend[i].w;cJ+=exp(-dot(d,d));}
  float cW=cN(vP*6.+3.),cA=cN(vec3(vP.x*8.,vP.y*8.,vP.z*13.)+cW*2.6),cB=cN(vec3(vP.x*17.,vP.y*17.,vP.z*9.)+cW*3.);
  float cF=(1.-smoothstep(0.,.26,abs(cA-.5)))*(.45+1.5*cJ)*.0085+(1.-smoothstep(0.,.2,abs(cB-.5)))*(.25+cJ)*.0034+cW*.012;
  float cS=max(length(dFdx(vP)),length(dFdy(vP))),cT=clamp(1.-cS*420.,0.,1.),cY=cN(vP*WEAVE);`;
const BUMP = `
  { vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),r1=cross(sY,normal),r2=cross(normal,sX);float dt=dot(sX,r1);dt*=faceDirection;
    vec2 g=vec2(dFdx(cF),dFdy(cF))*1.42;normal=normalize(abs(dt)*normal-sign(dt)*(g.x*r1+g.y*r2)); }`;
function cloth(m, U, { lite, part, top, weave = 620 }) {
  m.vertexColors = true; m.customProgramCacheKey = () => ['cloth', lite, part, top, weave].join();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    const put = (k, a, b) => { s[k] = s[k].replace(a, a + b); };
    s.vertexShader = `uniform float hem; varying vec3 vP; ${part ? 'attribute vec4 part; varying vec4 vPart;' : ''}\n` + s.vertexShader;
    put('vertexShader', '#include <begin_vertex>', `\n vP=position; ${part ? 'vPart=part;' : ''}`);
    // 윗옷 밑단은 바지보다 조금 앞에 그린다: 숙이거나 앉아도 바지가 뚫고 나오지 않게
    if (top) put('vertexShader', '#include <project_vertex>', `
        { vec4 q = projectionMatrix * (mvPosition + vec4(0., 0., .008 * length(modelMatrix[0].xyz) * (1. - smoothstep(hem - .02, hem + .02, position.z)), 0.)); gl_Position.z = q.z / q.w * gl_Position.w; }`);
    s.fragmentShader = `uniform vec4 bend[4]; uniform vec3 trim,tee,elbow,wrist; uniform float mid,chest,tuck; uniform sampler2D print; varying vec3 vP; ${part ? 'varying vec4 vPart;' : ''}\n#define WEAVE ${weave.toFixed(1)}\n${NOISE}\n` + s.fragmentShader;
    if (part) {
      put('fragmentShader', '#include <color_fragment>', `
        if(tuck>.5&&vPart.y>.02&&vP.y>mid+.005&&vP.z>chest+.1) discard;
        vec3 cC=mix(mix(diffuse,trim,vPart.x),tee,vPart.z);
        { vec2 q=vec2((vP.x+.09)/.18,(vP.z-chest)/.10); if(vPart.z>.5&&vP.y<mid&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) cC=mix(cC,vec3(.045,.05,.065),texture2D(print,q).r*.86); }
        diffuseColor.rgb=mix(cC,vec3(.5,.5,.52),vPart.w)*vColor.rgb;`);
      put('fragmentShader', '#include <roughnessmap_fragment>', '\n roughnessFactor=mix(roughnessFactor,.32,vPart.w);');
      put('fragmentShader', '#include <metalnessmap_fragment>', '\n metalnessFactor=vPart.w*.85;');
    }
    if (lite) return; // 체육관처럼 작게 보일 때는 색만
    put('fragmentShader', '#include <normal_fragment_maps>', FOLD + (part ? `
      cF*=1.-.8*vPart.y; cF*=1.-vPart.w;
      { vec3 ax=normalize(wrist-elbow),r=cP-elbow;float al=dot(r,ax);vec3 k=r-ax*al;float arm=step(length(k),.1)*step(.1,al);
        vec3 e1=normalize(cross(ax,vec3(0,1,0))),e2=cross(ax,e1);float an=mix(atan(vP.x,vP.y-mid)*(vP.z>chest?74.:132.),atan(dot(k,e1),dot(k,e2))*34.,arm);
        float rb=vPart.y*clamp(1.6-fwidth(an)*.9,0.,1.)*step(fwidth(an),3.);cF+=rb*(.5+.5*cos(an))*.0016;diffuseColor.rgb*=1.-rb*.3*(.5-.5*cos(an)); }` : '') + `
      cF+=cT*(cY-.5)*.00022; diffuseColor.rgb*=1.+cT*(cY-.5)*.14;` + BUMP);
  };
}
// ---------- 입술 (2026-12-22) ----------
// 얼굴 그물은 입가가 성겨서 점마다 칠하면 윤곽이 뭉개진다 → 다문 선과 두께만 재고, 색은 화면 픽셀마다 곡선으로 그린다
// tris = 입술 삼각형의 점 번호. 다문 선 높이 = z + bend·x² + curl·x⁴, gap = 벌어진 폭의 절반, up·low = 윗·아랫입술 두께 (미터)
export function lipLine(b, tris, fem) {
  let half = 0, end = 0, front = 9, lo = 9, hi = -9; for (const i of tris) { if (b[i * 3] > half) { half = b[i * 3]; end = b[i * 3 + 2]; } front = Math.min(front, b[i * 3 + 1]); lo = Math.min(lo, b[i * 3 + 2]); hi = Math.max(hi, b[i * 3 + 2]); }
  // 세로로 자른 단면에서 앞에서 보이는 겉면(가장 앞쪽)을 0.2mm 간격으로 잰다
  const step = 0.0002, M = Math.ceil((hi - lo) / step) + 1, cut = x => {
    const Y = new Float32Array(M).fill(9);
    for (let t = 0; t < tris.length; t += 3) {
      const h = []; for (let a = 0; a < 3; a++) { const p = tris[t + a] * 3, q = tris[t + (a + 1) % 3] * 3, u = (x - b[p]) / (b[q] - b[p]); if (u >= 0 && u <= 1) h.push([b[p + 2] + (b[q + 2] - b[p + 2]) * u, b[p + 1] + (b[q + 1] - b[p + 1]) * u]); }
      if (h.length < 2) continue; h.sort((p, q) => p[0] - q[0]); const [A, B] = [h[0], h[h.length - 1]];
      for (let k = Math.ceil((A[0] - lo) / step); k <= (B[0] - lo) / step; k++) { const w = B[0] > A[0] ? (lo + k * step - A[0]) / (B[0] - A[0]) : 0; Y[k] = Math.min(Y[k], A[1] + (B[1] - A[1]) * w); }
    }
    // 골 = 위아래 어느 쪽으로 가도 더 앞으로 나오는 자리 (얼마나 깊은지 = deep)
    let first = Y.findIndex(y => y < 9), last = M - 1; while (last > 0 && Y[last] >= 9) last--;
    const near = Math.min(...Y) + 0.0092, dn = [], up = []; for (let k = first, m = 9; k <= last; k++) dn[k] = m = Math.min(m, Y[k]); for (let k = last, m = 9; k >= first; k--) up[k] = m = Math.min(m, Y[k]);
    let deep = 0, z = 0, open = [9, -9]; for (let k = first; k <= last; k++) { const y = Math.min(Y[k], near), d = y - Math.max(dn[k], up[k]), Z = lo + k * step; if (d > deep) { deep = d; z = Z; } if (Y[k] >= near && Math.max(dn[k], up[k]) < near - 0.002) open = [Math.min(open[0], Z), Math.max(open[1], Z)]; }
    const gap = Math.max(0, open[1] - open[0]) / 2; return { deep, gap: gap > 0.0015 ? gap : 0, z: gap > 0.0015 ? (open[0] + open[1]) / 2 : z, top: lo + last * step, low: lo + first * step };
  };
  const mid = cut(0.0002), S = [0, 0, 0, 0, 0]; // 가운데 높이에서 시작해 z - z0 = bend·x² + curl·x⁴ 로 맞춘다
  for (let k = 1; k < 11; k++) { const x = k > 9 ? half : half * k * 0.095, c = k > 9 ? { deep: 0.001, z: end } : cut(x), w = Math.min(1, c.deep / 0.002), p = (x / half) ** 2, q = p * p, d = c.z - mid.z; if (c.deep < 0.0004) continue; S[0] += w * p * p; S[1] += w * p * q; S[2] += w * q * q; S[3] += w * p * d; S[4] += w * q * d; }
  const D = S[0] * S[2] - S[1] * S[1], ok = D > 1e-9, A = ok ? (S[3] * S[2] - S[4] * S[1]) / D : 0, B = ok ? (S[0] * S[4] - S[1] * S[3]) / D : 0;
  // 앞에서 봤을 때 입술 사이 골이 사라지는 자리 = 입꼬리. 색 테두리는 그 바로 밖에서 끝난다
  let corner = 0.56; while (corner < 0.88 && (cut(half * corner).deep > 0.0013 || cut(half * (corner + 0.02)).deep > 0.0016)) corner += 0.01;
  corner *= half; const edge = Math.min(corner + 0.0031, half * 0.97);
  const tall = (mid.top - mid.low - mid.gap * 2) * (fem ? 0.80 : 0.72); // 그물의 입술은 폭에 비해 두껍다
  return { half, corner, edge, front, z: mid.z, bend: A / half ** 2, curl: B / half ** 4, gap: mid.gap, up: tall * 0.46, low: tall * 0.54 };
}
// 입술 고리(lips 번째부터)를 빼면 살은 바깥 피부와 입속 두 덩어리로 나뉜다. 작은 쪽이 입속
export function mouthInside(all, lips) {
  const ring = new Set(all.slice(lips)), up = new Map(), top = k => { while (up.get(k) !== k) { up.set(k, up.get(up.get(k))); k = up.get(k); } return k; };
  for (let t = 0; t < lips; t += 3) { let a = -1; for (let c = 0; c < 3; c++) { const k = all[t + c]; if (ring.has(k)) continue; if (!up.has(k)) up.set(k, k); if (a < 0) a = top(k); else up.set(top(k), a); } }
  const G = new Map(); for (const k of up.keys()) { const g = top(k); if (!G.has(g)) G.set(g, new Set()); G.get(g).add(k); }
  const S = [...G.values()].sort((a, b) => b.size - a.size); return S[1] || new Set();
}
// 살색에 곱하는 입술 색 (안쪽·바깥쪽·다문 선). 어두운 피부는 이미 붉은 기가 많아서 덜 붉게
export function lipTone(skin, fem) {
  const c = lin(skin), dark = clamp((0.42 - (c.r * 0.3 + c.g * 0.6 + c.b * 0.1)) / 0.36, 0, 1), mix = (a, b) => a.map((v, i) => v + (b[i] - v) * dark);
  return { in: mix(fem ? [0.66, 0.23, 0.28] : [0.74, 0.45, 0.43], fem ? [0.70, 0.50, 0.55] : [0.72, 0.58, 0.60]), out: mix(fem ? [0.87, 0.52, 0.54] : [0.90, 0.71, 0.67], fem ? [0.95, 0.76, 0.82] : [0.92, 0.80, 0.84]), seam: mix([0.42, 0.27, 0.27], [0.40, 0.38, 0.40]) };
}
// 입술결: 칸마다 굵기·깊이·길이가 다른 세로 잔주름 (u = 칸 번호가 되는 가로 자리, v = 다문 선 0 → 테두리 1)
const LIP_LINES = `
float lipHash(float n){ return fract(sin(n*12.9898)*43758.5453); }
// 테두리 모양: r = 가운데 0 → 끝 1, s > 0 윗입술, o = 벌린 입이면 둥글게. 입꼬리 쪽은 가늘게 스며들고, 윗입술 가운데는 입술산
float lipShape(float r,float s,float o){
  float a=.5+.5*cos(3.14159*pow(r,s>0.?1.35:1.75)),b=pow(max(0.,1.-pow(r,s>0.?1.7:2.3)),.9),t=mix(mix(a,b,s>0.?.70:.60),pow(max(0.,1.-pow(r,s>0.?2.4:3.0)),s>0.?.60:.55),o*.9);
  return s>0.?t*(1.-.16*exp(-r*r/.014)+.06*exp(-(r-.26)*(r-.26)/.014)):t; }
float lipLines(float u,float v,float s){ float i=floor(u),f=u-i,a=lipHash(i+s),b=lipHash(i+s+31.7),c=lipHash(i+s+77.1),g=(f-.36-.28*a)/(.09+.07*b),e=.42+.58*c; return (.35+.65*b)*exp(-g*g)*(1.-smoothstep(e-.38,e,v)); }
`;
// 살결과 입술 재질에 같이 붙인다: 입술산·도톰한 가운데·번지는 테두리·다문 금·입꼬리 그늘
function lips(m, U) {
  m.customProgramCacheKey = () => 'lips';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;');
    s.fragmentShader = 'uniform vec4 lipA,lipB,eyeC; uniform float lipQ,lipK,lipWet,lipCo,lipEd; uniform vec3 lipIn,lipOut,lipSeam; varying vec3 vP;\n' + LIP_LINES + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float lM=0.,lG=0.,lH=0.,lC=0.,lW=0.,lS=smoothstep(.12,.26,vColor.r); vec3 lD=mix(vec3(.30,.22,.24),vec3(1.),lS);
      { float q=abs(vP.x)/lipA.x; if(q<1.3&&vP.y<lipB.z+.05&&abs(vP.z-lipA.y)<.032){
        float r=min(q,1.),r2=r*r,xx=r2*lipA.x*lipA.x,z=vP.z-lipA.y-(lipA.z+lipQ*xx)*xx,ax=abs(vP.x),rc=ax/lipCo,ro=min(ax/lipEd,1.),op=lipA.w*max(0.,1.-rc*rc),o=smoothstep(0.,.002,lipA.w);
        float T=z>0.?lipB.x:lipB.y,H=T*lipShape(ro,z,o),h=abs(z)-op,d=h-H,v=clamp(h/max(H,.0004),0.,1.);
        float dH=(T*lipShape(min(ro+.02,1.),z,o)-H)/(.02*lipEd)-(rc<1.?2.*lipA.w*rc/lipCo:0.),sl=(2.*lipA.z+4.*lipQ*xx)*ax+(z>0.?dH:-dH); // 비스듬한 곳도 테두리 굵기가 같게 직각 거리로 잰다
        float dn=ax>lipEd?length(vec2(ax-lipEd,h)):d/sqrt(1.+sl*sl),we=mix(.0012,.0022,smoothstep(.40,1.,ro));                        // 가운데는 또렷하게, 입꼬리는 스며들게
        dn+=.00003*(sin(vP.x*700.)+sin(vP.x*1150.+1.3));
        lM=1.-smoothstep(-.65*we,.45*we,dn);
        vec3 c=mix(lipIn,lipOut,max(smoothstep(.05,.95,v),smoothstep(.50,.86,ro))); if(z>0.)c*=vec3(.93,.90,.90);
        // 결: 가운데는 곧고 입꼬리로 갈수록 바깥으로 눕는다. 멀리서 보면 자글거리지 않게 사라진다
        float u=vP.x*(1.-.20*v*r)/.0021+.16*sin(v*5.+vP.x*900.)+(z>0.?40.:0.),w=fwidth(vP.x)/.0021,in1=lM*smoothstep(.02,.20,v)*(1.-smoothstep(.72,1.,v))*(1.-smoothstep(.60,.90,ro));
        float a1=in1*(1.-smoothstep(.22,.60,w)),a2=in1*(1.-smoothstep(.10,.28,w)),l1=lipLines(u,v,3.),l2=lipLines(u*2.3+.4,v,11.);
        lC=(l1*a1+.5*l2*a2)*lipK;
        lH=-(.00015*l1*a1+.00006*l2*a2)*lipK;
        // 볼륨: 윗입술 가운데 방울·양옆, 아랫입술 두 봉우리와 가운데 홈, 테두리의 얇은 턱
        float vv=smoothstep(0.,.25,v)*lM,sx=vP.x/lipA.x;
        lH+=z>0.?vv*(.00075*exp(-sx*sx/.018-(v-.38)*(v-.38)/.10)+.00035*exp(-(q-.42)*(q-.42)/.03-(v-.45)*(v-.45)/.10)):vv*.00085*exp(-(q-.27)*(q-.27)/.035-(v-.48)*(v-.48)/.10);
        { float g=(dn-.0004)/.0007; lH+=.00013*exp(-g*g)*(z>0.?1.:.12)*(1.-smoothstep(.50,.85,ro)); }
        c*=1.-.17*lC; c*=mix(vec3(1.),vec3(.94,.86,.87),smoothstep(.62,.92,v)*(1.-smoothstep(.95,1.,v))*.6); // 결 사이는 짙게, 테두리 바로 안쪽은 살짝 진하게
        lG=z<0.?exp(-(v-.52)*(v-.52)/.05-r2/.16)*lM:.35*exp(-(v-.42)*(v-.42)/.05-r2/.05)*lM; lG*=1.-.6*min(1.,lC); c*=1.+.12*lG;
        lW=z<0.?exp(-(q-.24)*(q-.24)/.030-(v-.40)*(v-.40)/.022)+.45*exp(-(q-.55)*(q-.55)/.020-(v-.42)*(v-.42)/.020):.40*exp(-sx*sx/.010-(v-.45)*(v-.45)/.020)+.25*exp(-(q-.34)*(q-.34)/.012-(v-.72)*(v-.72)/.012); lW*=lM*(1.-.75*min(1.,lC));
        lD*=mix(vec3(1.),c,lM);
        float e=1.-smoothstep(.97,1.15,rc),cl=smoothstep(.87,1.08,rc),kn=exp(-h*h/8.1e-7),k=z>0.?kn:mix(1.-smoothstep(.0008,.0029,h),kn,cl);
        k=clamp(k,0.,1.); lD*=mix(vec3(1.),mix(lipSeam,vec3(.70,.60,.56),smoothstep(.80,1.02,rc)),k*e*.9); lS*=mix(1.,smoothstep(.0012,z>0.?.003:.0062,h),1.-smoothstep(1.1,1.3,rc));                                   // 다문 금
        lD*=1.-.30*exp(-max(h,0.)/.0022)*(z<0.?mix(1.,.3,cl):.3)*e;                                        // 윗입술이 드리우는 그늘
        if(h<0.)lD*=mix(1.,.16,smoothstep(0.,.0014,-h));                                        // 벌어진 틈
        { vec2 w=vec2((ax-lipCo-.0014)/.0026,z/.0024); lD*=mix(vec3(1.),vec3(.84,.74,.70),exp(-dot(w,w))*.6); } // 입꼬리
        if(z<0.){ float g=(d-.0042)/.0030; lD*=mix(vec3(1.),vec3(.90,.83,.80),exp(-g*g)*exp(-r2/.22)*.75); }   // 아랫입술 밑
        else { float g=(dn-.0012)/.0009; lD*=1.+.05*exp(-g*g)*(1.-smoothstep(.55,.85,r)); }       // 윗입술 테두리 빛
        float in_=smoothstep(.0115,.0170,vP.y-lipB.z-.011*q*q)*(1.-smoothstep(1.,1.1,q))*(1.-smoothstep(.009,.013,abs(z))); lD=mix(lD,vec3(.34,.14,.14),in_); lS*=1.-in_; lM*=1.-in_; // 입술 안쪽 면 (얼굴 곡선보다 깊은 곳)
      } }
      { // 눈가 그늘: 아래 눈꺼풀 바로 밑, 눈 밑 고랑(안쪽에서 바깥 아래로), 쌍꺼풀 자리
        float eu=(abs(vP.x)-eyeC.x)/eyeC.w,ew=(vP.z-eyeC.z)/eyeC.w,eG=step(vP.y,eyeC.y+eyeC.w)*exp(-pow(abs(eu)/1.5,4.));
        float e1=ew+.62-.20*eu*eu,e2=ew+1.12-.24*eu*eu+.10*eu,e3=ew-.86+.26*eu*eu;
        lD*=mix(vec3(1.),vec3(.70,.55,.53),eG*min(1.,.55*exp(-e1*e1/.030)+.78*exp(-e2*e2/(e2>0.?.10:.035))*smoothstep(1.4,-.6,eu)));
        lD*=mix(vec3(1.),vec3(.72,.60,.57),eG*.40*exp(-e3*e3/.020)); }
      if(vP.z>lipA.y-.09&&vP.y<eyeC.y+.085){ // 얼굴 입체 그늘: fy = 입 0 → 눈 1, fx = 같은 자로 잰 옆 거리
        float fd=eyeC.z-lipA.y,fx=abs(vP.x)/fd,fy=(vP.z-lipA.y)/fd,fs=0.;
        float n1=(fx-mix(.27,.165,smoothstep(.35,1.05,fy)))/.055; fs+=.55*exp(-n1*n1)*smoothstep(.30,.48,fy)*(1.-smoothstep(1.05,1.30,fy)); // 콧대 옆
        float n2=(fy-.255)/.050; fs+=.45*exp(-n2*n2-fx*fx/.030);                                                                          // 코 밑
        float n3=(fy-.36-.42*(fx-.62))/.17; fs+=.62*exp(-n3*n3)*smoothstep(.42,.74,fx)*(1.-smoothstep(1.02,1.16,fx));                     // 광대 밑
        fs+=.55*smoothstep(.58,.92,fx+.30*max(0.,-fy))*(1.-smoothstep(-.10,.25,fy))*(1.-smoothstep(1.02,1.16,fx));                      // 턱선
        fs+=.45*smoothstep(.74,.98,fx)*smoothstep(.95,1.25,fy)*(1.-smoothstep(1.02,1.2,fx));                                            // 관자놀이
        float n4=(fy-1.16)/.10,n5=(fx-.30)/.13; fs+=.35*exp(-n4*n4-n5*n5);                                                              // 눈썹 밑 안쪽
        lD*=mix(vec3(1.),vec3(.52,.37,.33),min(.85,fs));
        float g1=(fx-.0)/.055,g2=(fx-.62)/.16,g3=(fy-.72)/.13; lD*=1.+.14*exp(-g1*g1)*smoothstep(.42,.55,fy)*(1.-smoothstep(1.1,1.4,fy))+.12*exp(-g2*g2-g3*g3); // 콧등·광대는 밝게
      }
      diffuseColor.rgb*=lD;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,lipB.w,lM*(.45+.55*lG));')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),R1=cross(py,normal),R2=cross(normal,px); float dt=dot(px,R1),k=dt*faceDirection; vec3 G=sign(k)*(dFdx(lH)*R1+dFdy(lH)*R2); if(abs(dt)>0.)normal=normalize(abs(k)*normal-G); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance*=lD;')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.directSpecular*=lS; reflectedLight.indirectSpecular*=lS; reflectedLight.directSpecular+=lipWet*lW*(.35*reflectedLight.directDiffuse+.65*dot(reflectedLight.directDiffuse+.5*reflectedLight.indirectDiffuse,vec3(.4,.4,.2)));') // 입술 틈에는 반사광이 안 든다;
  };
}
// 머리카락: 앞뒤 면이 아니라 '머리에서 바깥쪽'을 기준으로 빛을 받는다 (뒷면이 보여도 검은 얼룩이 안 생김). 안쪽에서 보이는 머리는 어둡게
function strands(m) {
  m.customProgramCacheKey = () => 'strands';
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
      { vec3 hN=normalize(vNormal); float hS=dot(hN,normalize(vViewPosition)); vec3 hF=hS<-.12?-hN:hN; diffuseColor.rgb*=mix(.35,1.,smoothstep(-.25,.05,hS)); normal=hF; nonPerturbedNormal=hF;
      #ifdef USE_NORMALMAP_TANGENTSPACE
        tbn[0]*=faceDirection; tbn[1]*=faceDirection; tbn[2]=hF;
      #endif
      }`);
  };
}
// ---------- 연한 테두리 (2026-12-23) ----------
// 같은 모양을 화면에서 조금 부풀려 몸 뒤에 한 번 더 그린다. 뒤로 물려 두어서 바깥 윤곽과 몸 앞의 팔처럼 떨어진 곳에만 선이 보인다
export const hasLine = name => !['eyes', 'brow', 'lash'].includes(name);
const LINE = 0xe4dcdf;
function outline(hair, U) {
  const m = new MeshBasicMaterial({ color: LINE, side: hair ? DoubleSide : 1, toneMapped: false, ...(hair ? { alphaTest: 0.75 } : {}) }); // 1 = 뒷면만
  m.customProgramCacheKey = () => 'line' + hair;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    if (hair) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.a*=texture2D(map,vMapUv).a;'); // 머리 그림은 빈 곳을 아는 데만 쓴다
    else s.fragmentShader = 'varying vec3 vP; uniform vec4 lipA,lipB;\n' + s.fragmentShader.replace('#include <map_fragment>', `{ float q=abs(vP.x)/lipA.x; if(q<1.15&&abs(vP.z-lipA.y)<.028&&vP.y<lipB.z+.09&&vP.y>lipB.z+.0035+.011*q*q) discard; }`); // 입술 사이·입속에는 선이 없다
    s.vertexShader = 'uniform vec3 lineW; varying vec3 vP;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vP=position; { vec4 far=projectionMatrix*(mvPosition-vec4(0.,0.,${hair ? '.05' : '.03'}*length(modelMatrix[0].xyz),0.)); vec3 lN=${hair ? '' : '-'}normalize(transformedNormal); // 뒷면만 그리면 법선이 뒤집혀 온다
        gl_Position.z=far.z/far.w*gl_Position.w; gl_Position.xy+=lN.xy*lineW.xy*lineW.z*gl_Position.w; }`);
  };
  return m;
}
let printTex = null; // 안에 입은 티셔츠의 글자 (글꼴로 직접 찍음)
function print() {
  if (printTex) return printTex;
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = '900 104px Arial Black, Arial, sans-serif'; x.fillText('GYM', 256, 104, 470); x.fillText('RANK', 256, 200, 470); x.font = '700 26px Arial, sans-serif'; x.fillText('T R A I N I N G   C L U B', 256, 240, 460);
  printTex = new Texture(c); printTex.anisotropy = 4; printTex.needsUpdate = true; return printTex;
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
const denimOf = s => (s === 'f' ? 'denim-f' : 'denim');
const needs = look => { const s = look.gender === 'female' ? 'f' : 'm', h = hairFile(look.hair); return { s, h, bins: [`human-${s}`, ...(h ? [`hair-${h}`] : [])], tex: [`skin-${s}`, `brow-${s}`, 'eye', 'shoe', 'hair', ...(s === 'f' ? ['lash'] : []), ...(wearOf(look.outfit)[1] === 'jeans' ? [denimOf(s)] : [])] }; };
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
// 사진관 조명 (2026-12-22): 주 조명은 보는 사람 왼쪽 옆 위에서, 테두리 빛은 오른쪽 뒤에서. 그늘이 또렷해야 얼굴·옷이 입체로 보인다.
// 돌려 볼 때도 빛이 카메라를 따라와서 얼굴이 늘 잘 보인다. 좌표는 블렌더식(z가 위). half = 그림자를 그리는 범위(좁을수록 촘촘)
export function studioLight(mode, orbit) {
  const iso = mode === 'iso' || mode === 'splash', view = iso ? Math.PI / 4 : orbit.yaw, near = !iso && orbit.dist < 3;
  const dir = (a, e) => [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)], t = orbit.target;
  return { key: dir(view - (iso ? 1.2 : 0.95), iso ? 0.85 : 0.7), rim: dir(view + 2.45, 0.5), at: iso ? [0, 0, 0.8] : near ? [t.x, t.y, t.z] : [0, 0, 1.2], half: iso ? 2.4 : near ? Math.max(0.7, orbit.dist * 0.42) : 2.3, bias: near ? 0.004 : 0.012 };
}
export class Human {
  constructor(lite = false) {
    this.light = studioLight; this.lite = lite; this.group = new Group(); this.meshes = {}; this.keys = {};
    const std = o => new MeshStandardMaterial(o), M = this.M = {
      skin: std({ roughness: 0.62, vertexColors: true }), lip: std({ roughness: 0.62, vertexColors: true }), eye: std({ roughness: 0.12, alphaTest: 0.6 }), brow: std({ transparent: true, depthWrite: false, roughness: 0.8, side: DoubleSide }), lash: std({ transparent: true, depthWrite: false, color: 0x2a1a14, opacity: 0.85, side: DoubleSide }),
      shoe: std({ roughness: 0.55 }), top: std({ roughness: 0.85, side: DoubleSide }), varsity: std({ roughness: 0.92, side: DoubleSide }), bottom: std({ roughness: 0.88, side: DoubleSide }), jeans: std({ roughness: 0.9, side: DoubleSide }), hair: std({ roughness: 0.56, alphaTest: 0.42, alphaToCoverage: true, side: DoubleSide, blending: 5, blendSrc: 201, blendDst: 200, blendSrcAlpha: 201, blendDstAlpha: 201 }),
      band: std({ roughness: 0.5, side: DoubleSide }), frame: std({ color: 0x1e1c22, roughness: 0.3 }), gold: std({ color: 0xcaa24a, roughness: 0.28, metalness: 0.9 }), lens: new MeshPhysicalMaterial({ color: 0xdfe9ff, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false }), shades: new MeshPhysicalMaterial({ color: 0x0d0f14, roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.94 }),
    };
    const v3 = () => ({ value: V() }), U = this.U = { hem: { value: 0 }, bend: { value: new Float32Array(16) }, trim: { value: new Color() }, tee: { value: new Color(0xe9e4da) }, elbow: v3(), wrist: v3(), mid: { value: 0 }, chest: { value: 0 }, tuck: { value: 0 }, print: { value: null } };
    const v4 = () => ({ value: new Float32Array(4) }), W = this.W = { lipA: v4(), lipB: v4(), lipQ: { value: 0 }, lipK: { value: 1 }, lipCo: { value: 0.017 }, lipEd: { value: 0.02 }, lipWet: { value: 0.3 }, lipIn: v3(), lipOut: v3(), lipSeam: v3(), eyeC: v4() }; lips(M.skin, W); lips(M.lip, W);
    cloth(M.top, U, { lite, top: true }); cloth(M.varsity, U, { lite, top: true, part: true, weave: 380 }); cloth(M.bottom, U, { lite, weave: 700 }); cloth(M.jeans, U, { lite, weave: 900 });
    this.L = { lineW: { value: V() }, lipA: W.lipA, lipB: W.lipB }; M.line = outline(false, this.L); M.lineHair = outline(true, this.L);
    strands(M.hair); M.hair.envMapIntensity = 0.45;
    if (!lite) M.hair.normalScale = new Vector2(0.25, 0.25);
  }
  // 준비된 재료로 겉모습을 맞춘다 (바뀐 부분만 새로 만듦)
  set(look, shape, band = '#2f9e44') {
    const n = needs(look), P = ready.get(`human-${n.s}`), M = this.M, k = this.keys, T = x => ready.get(x);
    if (k.sex !== n.s) {
      k.sex = n.s; k.face = k.body = k.top = k.bottom = k.hair = null; this.p = P; if (P.meta.sole === undefined) { const q = P.pos('shoes.p'); let z = 9; for (let i = 2; i < q.length; i += 3) z = Math.min(z, q[i]); P.meta.sole = z; }
      this.rig = new Rig(P.meta, shape); { // 주름이 모이는 곳: 팔꿈치, 겨드랑이, 허리, 무릎
        const U = this.U, r = P.meta.rest, h = k => V(...r[k][0]), z = P.meta.z0, H = P.meta.ht; U.hem.value = z + H * 0.585; U.elbow.value.copy(h('lowerarm_l')); U.wrist.value.copy(h('hand_l')); U.mid.value = h('spine_02').y; U.chest.value = z + H * 0.705;
        const at = (i, p, q) => U.bend.value.set([p.x, p.y, p.z, q], i * 4); at(0, h('lowerarm_l'), 0.085); const s = h('upperarm_l'); s.z -= 0.09; s.x *= 0.95; at(1, s, 0.07); at(2, V(0.09, U.mid.value, z + H * 0.6), 0.10); at(3, h('calf_l'), 0.09); if (!U.print.value && typeof document !== 'undefined') U.print.value = print();
      } this.base = P.pos('body.p');
      const sz = this.rig.shM.z + 0.035; let y = 0; for (let i = 0; i < this.base.length; i += 3) if (Math.abs(this.base[i + 2] - sz) < 0.012 && Math.abs(this.base[i]) < 0.06) y = Math.max(y, this.base[i + 1]); this.rig.trap = [0, y + 0.02, sz];
      this.bones = P.meta.bones.map(() => { const b = new Bone(); b.matrixAutoUpdate = b.matrixWorldAutoUpdate = false; return b; }); this.skel = new Skeleton(this.bones, P.meta.bones.map(() => new Matrix4()));
      M.skin.map = M.lip.map = T(`skin-${n.s}`); M.brow.map = T(`brow-${n.s}`); M.eye.map = T('eye'); M.shoe.map = T('shoe'); if (n.s === 'f') M.lash.map = T('lash'); for (const m of Object.values(M)) m.needsUpdate = true;
      this.part('shoes', 'shoes', M.shoe); if (this.meshes.lash) this.drop('lash');
    }
    this.rig.setShape(shape); this.wrist(band);
    M.skin.color.copy(lin(look.skin)); const av = lin(SKIN[n.s]); for (const c of ['r', 'g', 'b']) M.skin.color[c] = Math.min(1.25, M.skin.color[c] / av[c]) * { r: 0.98, g: 0.88, b: 0.83 }[c];
    M.lip.color.copy(M.skin.color); for (const m of [M.skin, M.lip]) m.emissive.copy(lin(look.skin)).multiply(new Color(0.075, 0.035, 0.028)); // 살빛이 은은히 비쳐 그늘이 부드럽다
    const tone = lipTone(look.skin, n.s === 'f'); this.W.lipIn.value.set(...tone.in); this.W.lipOut.value.set(...tone.out); this.W.lipSeam.value.set(...tone.seam);
    M.top.color.set(look.top); M.varsity.color.set(look.top); this.U.trim.value.copy(trimColor(look.top)); M.bottom.color.set(look.bottom); M.jeans.color.set(look.bottom).multiplyScalar(4.2); M.hair.map = M.lineHair.map = T('hair'); if (!this.lite) M.hair.normalMap = T('hair-n');
    M.hair.color.copy(lin(look.hairColor)).multiplyScalar(2.3).addScalar(0.006); M.brow.color.copy(lin(look.hairColor)).multiplyScalar(1.6).addScalar(0.028);
    const face = ['faceShape', 'eyes', 'brows', 'nose', 'mouth'].map(x => look[x]).join(), [top, bot] = wearOf(look.outfit), newFace = face !== k.face;
    if (newFace) { k.face = face; this.buildFace(look); }
    if (newFace || k.body !== top + bot) { k.body = top + bot; this.buildBody(HIDE[top] | HIDE[bot]); }
    this.U.tuck.value = tuckCollar(n.h, top) ? 1 : 0;
    if (k.top !== top) { k.top = top; this.part('top', 'top.' + top, top === 'varsity' ? M.varsity : M.top); }
    if (k.bottom !== bot) { k.bottom = bot; if (bot === 'jeans') { M.jeans.map = T(denimOf(n.s)); M.jeans.needsUpdate = true; } this.part('bottom', 'bot.' + bot, bot === 'jeans' ? M.jeans : M.bottom); }
    if (newFace || k.hair !== n.h) { k.hair = n.h; this.buildHair(n.h && ready.get(`hair-${n.h}`)); }
    if (newFace || k.glasses !== look.glasses) { k.glasses = look.glasses; this.buildGlasses(look.glasses); }
  }
  drop(name) { const m = this.meshes[name]; if (m) { if (m.userData.edge) this.group.remove(m.userData.edge); this.group.remove(m); m.geometry.dispose(); delete this.meshes[name]; } }
  skinned(name, g, mat) {
    this.drop(name); const m = new SkinnedMesh(g, mat); m.bindMode = 'detached'; m.bind(this.skel, new Matrix4()); m.frustumCulled = false;
    const thin = ['brow', 'lash', 'eyes'].includes(name); m.castShadow = !thin && !(this.lite && name === 'hair'); m.receiveShadow = !thin && name !== 'hair'; /* 머리 다발끼리 드리우는 그림자는 얼룩으로 보인다 */ if (thin) m.renderOrder = name === 'eyes' ? 0 : 2; this.meshes[name] = m; this.group.add(m);
    if (hasLine(name)) {
      const e = m.userData.edge = new SkinnedMesh(g, name === 'hair' ? this.M.lineHair : this.M.line); e.bindMode = 'detached'; e.bind(this.skel, new Matrix4()); e.frustumCulled = false; e.userData.line = true; e.castShadow = e.receiveShadow = false;
      e.onBeforeRender = r => { const s = r.getDrawingBufferSize(new Vector2()); this.L.lineW.value.set(2 / s.x, 2 / s.y, clamp(s.y * 0.0018, 0.9, 2.8)); }; // 화면 크기에 맞춘 굵기(점)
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
    if (c) g.setAttribute('part', new BufferAttribute(pick(c, v, 4), 4, true));
    return this.skinned(name, g, mat);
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
    this.part('eyes', 'eyes', this.M.eye, eye); { const e = this.ball()[1]; this.W.eyeC.value.set([e.c[0], e.c[1], e.c[2], e.r]); }
    const brow = follow(P.pos('brow.p'), from, mv, 6), bz = { thick: 1.4, straight: 0.8 }[look.brows] || 1;
    const tilt = { angry: -0.06, worried: 0.09 }[look.brows] ?? 0; // 안쪽 끝이 처지면 화나 보인다
    this.M.brow.opacity = this.rig.fem ? 0.86 : 0.94;
    for (const sx of [-1, 1]) { let c = 0, cx = 0, n = 0; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) { c += brow[i + 2]; cx += Math.abs(brow[i]); n++; } c /= n; cx /= n; for (let i = 0; i < brow.length; i += 3) if (brow[i] * sx > 0) brow[i + 2] = c + (brow[i + 2] - c) * bz - (Math.abs(brow[i]) - cx) * tilt; }
    if (look.brows === 'none') this.drop('brow'); else this.part('brow', 'brow', this.M.brow, brow);
    if (P.get('lash.v')) { const q = follow(P.pos('lash.p'), from, mv, 6), c = this.ball(); for (let i = 0; i < q.length; i += 3) { const e = c[q[i] > 0 ? 1 : 0].c; if (q[i + 2] < e[2] - 0.001) { q[i] = e[0]; q[i + 1] = e[1]; q[i + 2] = e[2]; continue; } const r = c[q[i] > 0 ? 1 : 0].r, d = Math.hypot(q[i] - e[0], q[i + 1] - e[1], q[i + 2] - e[2]), s = d > r ? (r + (d - r) * 0.55) / d : 1; for (let a = 0; a < 3; a++) q[i + a] = e[a] + (q[i + a] - e[a]) * s; } this.part('lash', 'lash', this.M.lash, q); } // 아래 속눈썹은 안 그린다 else this.drop('lash');
  }
  buildBody(hide) {
    const P = this.p, v = P.get('body.v'), i = P.get('body.i'), h = P.get('body.h'), all = i.map(x => v[x]), lips = i.length - P.meta.lips * 3, keep = [], lip = [];
    for (let t = 0; t < i.length; t += 3) if (!(h[v[i[t]]] & hide && h[v[i[t + 1]]] & hide && h[v[i[t + 2]]] & hide)) (t >= lips ? lip : keep).push(i[t], i[t + 1], i[t + 2]);
    const N = normals(this.body, all), col = this.makeup(all, lips, N), f = this.rig.fem, l = lipLine(this.body, all.slice(lips), f), W = this.W; this.softNormals(N, all);
    W.lipA.value.set([l.half, l.z, l.bend, l.gap]); W.lipQ.value = l.curl; W.lipCo.value = l.corner; W.lipEd.value = l.edge; W.lipK.value = f ? 0.85 : 0.7; W.lipWet.value = f ? 0.42 : 0.2; W.lipB.value.set([l.up, l.low, l.front, f ? 0.31 : 0.46]);
    const S = P.get('body.s'); if (S) for (let a = 0; a < S.length; a++) { const s = S[a] / 255; col[a * 3] *= s ** 0.55; col[a * 3 + 1] *= s ** 0.95; col[a * 3 + 2] *= s ** 1.05; } // 눈가·코 옆·귀·턱 밑의 은은한 그늘
    const g = this.geo(pick(this.body, v, 3), pick(N, v, 3), P.get('body.u'), new Uint16Array([...keep, ...lip]), pick(P.get('body.j'), v, 4), pick(P.get('body.w'), v, 4));
    g.setAttribute('color', new BufferAttribute(pick(col, v, 3), 3));
    g.addGroup(0, keep.length, 0); g.addGroup(keep.length, lip.length, 1); this.skinned('body', g, [this.M.skin, this.M.lip]);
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
  ball() { // 눈알 두 개의 가운데와 반지름
    const eye = this.meshes.eyes.geometry.attributes.position;
    return [-1, 1].map(s => { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < eye.count; i++) if (eye.getX(i) * s > 0) [eye.getX(i), eye.getY(i), eye.getZ(i)].forEach((q, c) => { lo[c] = Math.min(lo[c], q); hi[c] = Math.max(hi[c], q); }); return { c: lo.map((q, c) => (q + hi[c]) / 2), r: (hi[0] - lo[0]) / 2 }; });
  }
  // 볼·눈매 색을 점마다 번지듯 칠한다 (입술은 lips 셰이더가 그린다)
  makeup(all, lips, N) {
    const b = this.body, f = this.rig.fem, C = new Float32Array(b.length).fill(1), L = new Set(all.slice(lips)), inside = this.p.inside ||= mouthInside(all, lips), pts = [...L].map(i => [b[i * 3], b[i * 3 + 1], b[i * 3 + 2]]), ez = this.p.meta.eyeZ;
    const mz = pts.reduce((s, p) => s + p[2], 0) / pts.length, wide = Math.max(...pts.map(p => p[0]));
    const ball = this.ball();
    const blush = f ? [1, 0.72, 0.70] : [1, 0.9, 0.87], put = (i, m, t) => { for (let c = 0; c < 3; c++) C[i + c] *= 1 + (m[c] - 1) * t; };
    for (let i = 0; i < b.length; i += 3) {
      const [x, y, z] = [b[i], b[i + 1], b[i + 2]]; if (inside.has(i / 3)) { put(i, [0.09, 0.045, 0.045], 1); continue; } // 벌어진 입술 사이로 보이는 입속
      if (L.has(i / 3)) { const q = Math.abs(x) / wide, t = clamp((Math.max(N[i + 1], -N[i] * Math.sign(x) * clamp((q - 0.55) / 0.2, 0, 1)) - 0.05) / 0.35, 0, 1); put(i, [0.09, 0.045, 0.045], t); } // 안으로 말려 들어간 입술 면
      if (z < mz - 0.06 || z > ez + 0.05 || y > ball[0].c[1] + 0.05) continue;
      put(i, blush, Math.exp(-(((Math.abs(x) - 0.043) / 0.019) ** 2) - (((z - (ez * 0.58 + mz * 0.42)) / 0.015) ** 2)));
      for (const e of ball) { // 눈매: 위는 또렷한 속눈썹 선, 아래 눈꺼풀은 하얗게 뜨지 않게 살짝 그늘
        const d = Math.hypot(x - e.c[0], y - e.c[1], z - e.c[2]) - e.r; if (y > e.c[1] || Math.abs(d) > 0.007) continue;
        if (z > e.c[2]) put(i, [0.36, 0.25, 0.22], Math.exp(-(((d + 0.0022) / 0.0016) ** 2))); else put(i, [0.8, 0.63, 0.58], 0.85 * Math.exp(-(((d + 0.003) / 0.0018) ** 2)));
      }
    }
    return C;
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
    for (const g of this.bands) { g.visible = !['varsity', 'hoodie'].includes(this.keys.top); /* 긴소매 안에 가려진다 */ g.matrix.copy(this.rig.m[g.userData.bone]); g.matrixWorldNeedsUpdate = true; }
    if (this.glass) { this.glass.matrix.copy(this.rig.m[this.rig.i.head]); this.glass.matrixWorldNeedsUpdate = true; }
    return r;
  }
  dispose() { for (const n of Object.keys(this.meshes)) this.drop(n); this.buildGlasses('none'); this.skel?.dispose?.(); for (const m of Object.values(this.M)) m.dispose(); }
}
