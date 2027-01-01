// 짐랭크 서버(Firebase) 연결. Firebase 호출은 모두 여기를 거친다. 다 되면 self.Cloud 를 만들고 'cloud-ready' 를 보낸다.
// firebase-config.js 가 비어 있으면 ready=false: 앱은 지금처럼 이 기기에만 저장한다.
// 주소가 127.0.0.1·localhost 이고 끝에 ?emu 가 붙으면 이 컴퓨터의 에뮬레이터(tools\emulators.ps1)에 붙는다 (시험용).
const host = location.hostname;
const emu = (host === '127.0.0.1' || host === 'localhost') && new URLSearchParams(location.search).has('emu');
const config = emu ? { apiKey: 'demo-key', authDomain: 'demo-gymrank.firebaseapp.com', projectId: 'demo-gymrank' } : self.FIREBASE_CONFIG;
const ready = !!(config && config.apiKey && config.projectId);

const ERR = {
  'auth/email-already-in-use': '이미 가입한 이메일이에요.',
  'auth/invalid-credential': '이메일이나 비밀번호가 맞지 않아요.',
  'auth/wrong-password': '이메일이나 비밀번호가 맞지 않아요.',
  'auth/user-not-found': '이메일이나 비밀번호가 맞지 않아요.',
  'auth/invalid-email': '이메일 주소를 확인해 주세요.',
  'auth/weak-password': '비밀번호는 8자 이상으로 적어 주세요.',
  'auth/network-request-failed': '인터넷 연결을 확인해 주세요.',
  'unavailable': '인터넷 연결을 확인해 주세요.',
  'auth/too-many-requests': '잠시 후 다시 해 주세요.',
  'no-code': '없는 코드예요.',
  'group-full': '그룹이 가득 찼어요 (20명).',
  'already': '이미 들어간 그룹이에요.',
  'permission-denied': '이 그룹을 볼 수 없어요.',
  'reported': '이미 신고된 글이에요. 관리자가 확인할 거예요.',
};
const errText = err => ERR[err && err.code] || '잠시 후 다시 해 주세요.';
const fail = code => Object.assign(new Error(code), { code });

let Cloud;
if (!ready) {
  const no = () => Promise.reject(fail('not-ready'));
  Cloud = {
    ready: false, emu, errText,
    onUser(cb) { cb(null); return () => {}; },
    signUp: no, signIn: no, signOut: no, resetPw: no, putAll: no, saveMe: no, claimFriendCode: no,
    sendVerify: no, checkVerified: no, dropNew: no, isAdmin: no, saveEmail: no,
    watchMe() { return () => {}; }, watchBan() { return () => {}; }, watchNotice() { return () => {}; },
    _net() {},
  };
} else {
  const F = await import('./vendor/firebase-lite.js');
  const app = F.initializeApp(config);
  const auth = F.initializeAuth(app, { persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence] });
  const fs = F.initializeFirestore(app, {
    localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }),
    ignoreUndefinedProperties: true,
  });
  // 에뮬레이터는 127.0.0.1 에만 열려 있으므로 localhost 로 연 화면도 127.0.0.1 로 붙는다
  if (emu) { F.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(fs, '127.0.0.1', 8080); }
  auth.languageCode = 'ko'; // 확인 메일·비밀번호 재설정 메일을 한국어로
  const user = u => (u ? { uid: u.uid, email: u.email, verified: !!u.emailVerified } : null);
  // 서버 규칙은 출입증(토큰) 속의 인증 표시를 본다. 메일 링크를 누른 뒤에도 예전 출입증이 남아 있으면 새로 받는다
  const freshToken = async u => { if (!(await u.getIdTokenResult()).claims.email_verified) await u.getIdToken(true); };
  const d = (...p) => F.doc(fs, ...p);

  Cloud = {
    ready: true, emu, errText,
    onUser(cb) {
      return F.onAuthStateChanged(auth, async u => {
        if (u && u.emailVerified) await Promise.race([freshToken(u).catch(() => {}), new Promise(r => setTimeout(r, 3000))]); // 인터넷이 없어도 앱은 열린다
        if (auth.currentUser === u) cb(user(u));
      });
    },
    signUp: (email, pw) => F.createUserWithEmailAndPassword(auth, String(email).trim(), pw).then(c => user(c.user)),
    signIn: (email, pw) => F.signInWithEmailAndPassword(auth, String(email).trim(), pw).then(c => user(c.user)),
    signOut: () => F.signOut(auth),
    token: () => auth.currentUser.getIdToken(), // 알림 서버(push.js)에 나라고 알릴 때
    // 이메일 주인인지 확인하는 메일. 링크를 누르면 인증되고, [계속]을 누르면 앱으로 돌아온다
    sendVerify: () => F.sendEmailVerification(auth.currentUser, { url: location.origin + location.pathname }),
    // 링크를 눌렀는지 서버에 묻는다 → true/false
    async checkVerified() {
      const u = auth.currentUser;
      if (!u) return false;
      await u.reload();
      if (!u.emailVerified) return false;
      await freshToken(u);
      return true;
    },
    // 이메일을 잘못 적은 새 계정을 없앤다 (이 기기 기록은 그대로). 못 지우면 로그아웃만 한다
    async dropNew(uid) {
      const u = auth.currentUser;
      if (!u || u.uid !== uid || u.emailVerified) return F.signOut(auth);
      try {
        const b = F.writeBatch(fs); b.delete(d('users', uid)); b.delete(d('cards', uid)); await b.commit();
        await F.deleteUser(u);
      } catch (e) { await F.signOut(auth); }
    },
    resetPw: email => F.sendPasswordResetEmail(auth, String(email).trim()),

    // 내 계정 문서. 이 기기 저장소(캐시)에 아직 아무것도 없을 때의 '없음'은 서버 답을 기다린다.
    watchMe(uid, cb, onErr) {
      return F.onSnapshot(d('users', uid), s => {
        if (!s.exists() && s.metadata.fromCache) return;
        cb(s.exists() ? s.data() : null);
      }, e => onErr && onErr(e));
    },
    putAll(uid, S, card) {
      const b = F.writeBatch(fs);
      b.set(d('users', uid), { logs: S.logs || {}, prof: S.prof || {}, gym: S.gym || { items: [] }, body: S.body || {} });
      b.set(d('cards', uid), card);
      return b.commit();
    },
    // patch.logs 의 날짜는 한 칸씩 고친다 (null 이면 지움). 카드도 같은 batch 로 같이 쓴다.
    saveMe(uid, patch, card) {
      const args = [];
      for (const [date, log] of Object.entries(patch.logs || {})) args.push(new F.FieldPath('logs', date), log === null ? F.deleteField() : log);
      if (patch.prof) args.push('prof', patch.prof);
      if (patch.gym) args.push('gym', patch.gym);
      const b = F.writeBatch(fs);
      if (args.length) b.update(d('users', uid), ...args);
      if (card) b.set(d('cards', uid), card);
      return b.commit();
    },
    // 나의 기록: 숫자는 내 계정 문서(body.<날짜>), 사진은 나만 읽는 칸에 따로. img: undefined 그대로 / null 지움 / 글자 새 사진
    saveBody(uid, day, rec, img) {
      const b = F.writeBatch(fs), ref = d('users', uid, 'bodyPics', day);
      b.update(d('users', uid), new F.FieldPath('body', day), rec === null ? F.deleteField() : rec);
      if (img === null) b.delete(ref); else if (img) b.set(ref, { img, at: rec.pic });
      return b.commit();
    },
    bodyPic: (uid, day) => F.getDoc(d('users', uid, 'bodyPics', day)).then(s => (s.exists() ? s.data().img : null)),
    // ---------- 친구 ----------
    // 내 친구 코드. 없으면 아무도 안 쓰는 코드를 하나 맡는다 (코드 문서와 내 계정 문서를 한 번에, 겹치면 새 코드로)
    async claimFriendCode(uid) {
      const CL = self.CommunityLogic, wait = ms => new Promise(r => setTimeout(r, ms));
      for (let i = 0; i < 12; i++) {
        const code = CL.makeFriendCode();
        const got = await F.runTransaction(fs, async t => {
          const mine = await t.get(d('users', uid));
          if (!mine.exists()) return 'later'; // 계정 문서가 아직 서버에 올라가는 중
          if (mine.data().friendCode) return mine.data().friendCode;
          if ((await t.get(d('friendCodes', code))).exists()) return '';
          t.set(d('friendCodes', code), { uid });
          t.update(d('users', uid), { friendCode: code });
          return code;
        });
        if (got === 'later') await wait(700);
        else if (got) return got;
      }
      throw fail('unavailable');
    },
    // 코드 주인 찾기 → {uid, card} 또는 null
    async findFriend(code) {
      const s = await F.getDoc(d('friendCodes', self.CommunityLogic.normCode(code)));
      if (!s.exists()) return null;
      const uid = s.data().uid, c = await F.getDoc(d('cards', uid));
      return { uid, card: c.exists() ? c.data() : null };
    },
    watchFriends(uid, cb, onErr) {
      const q = F.query(F.collection(fs, 'friends'), F.where('uids', 'array-contains', uid));
      return F.onSnapshot(q, s => cb(s.docs.map(x => x.data())), e => onErr && onErr(e));
    },
    askFriend(uid, other, code) {
      const CL = self.CommunityLogic;
      return F.setDoc(d('friends', CL.friendId(uid, other)), { uids: [uid, other].sort(), from: uid, ok: false, code: CL.normCode(code), at: F.serverTimestamp() });
    },
    // 같은 체육관에 지금 둘 다 있을 때: 코드 없이 요청
    askFriendHere: (uid, other, room) => F.setDoc(d('friends', self.CommunityLogic.friendId(uid, other)), { uids: [uid, other].sort(), from: uid, ok: false, room, at: F.serverTimestamp() }),
    acceptFriend: (uid, other) => F.updateDoc(d('friends', self.CommunityLogic.friendId(uid, other)), { ok: true }),
    dropFriend: (uid, other) => F.deleteDoc(d('friends', self.CommunityLogic.friendId(uid, other))), // 거절·요청 취소·친구 끊기
    // ---------- 그룹 ----------
    // 내가 멤버인 그룹들 (들어온 순서가 아니라 서버 순서) → cb([{gid,name,emoji,owner,members,code,at}])
    watchMyGroups(uid, cb, onErr) {
      const q = F.query(F.collection(fs, 'groups'), F.where('members', 'array-contains', uid));
      return F.onSnapshot(q, s => cb(s.docs.map(x => ({ gid: x.id, ...x.data() }))), e => onErr && onErr(e));
    },
    // 그룹과 초대 코드를 한 번에 만든다. 코드가 이미 있으면 새 코드로 (최대 5번)
    async createGroup(uid, { name, emoji }) {
      const CL = self.CommunityLogic;
      for (let i = 0; i < 5; i++) {
        const code = CL.makeCode();
        if ((await F.getDoc(d('codes', code))).exists()) continue;
        const gref = F.doc(F.collection(fs, 'groups'));
        const b = F.writeBatch(fs);
        b.set(gref, { name: String(name).trim(), emoji, owner: uid, members: [uid], code, at: F.serverTimestamp() });
        b.set(d('codes', code), { gid: gref.id, name: String(name).trim(), emoji, count: 1 });
        try { await b.commit(); return { gid: gref.id, code }; } catch (e) { if (e.code !== 'permission-denied') throw e; }
      }
      throw fail('unavailable');
    },
    async peekCode(code) {
      const s = await F.getDoc(d('codes', self.CommunityLogic.normCode(code)));
      return s.exists() ? { gid: s.data().gid, name: s.data().name, emoji: s.data().emoji, count: s.data().count } : null;
    },
    // 초대 코드로 들어가기: 그룹 멤버에 나를 더하고 같은 batch 로 코드의 인원 +1 (규칙이 둘을 같이 확인)
    async joinGroup(uid, code) {
      const c = self.CommunityLogic.normCode(code), s = await F.getDoc(d('codes', c));
      if (!s.exists()) throw fail('no-code');
      const { gid, count } = s.data();
      // 그룹 문서는 멤버만 읽을 수 있다: 읽히면 이미 들어간 그룹
      const mine = await F.getDoc(d('groups', gid)).then(g => g.exists() && (g.data().members || []).includes(uid), () => false);
      if (mine) throw fail('already');
      if (count >= self.CommunityLogic.LIMITS.groupMax) throw fail('group-full');
      const b = F.writeBatch(fs);
      b.update(d('groups', gid), { members: F.arrayUnion(uid) });
      b.update(d('codes', c), { count: F.increment(1) });
      await b.commit();
      return gid;
    },
    // ---------- 그룹 관리 ----------
    // 나가기: 나를 빼고 코드 인원도 맞춘다. 방장이 나가면 남은 사람 중 먼저 들어온 사람이 방장. 마지막 사람이면 그룹을 지운다
    async leaveGroup(uid, gid) {
      const s = await F.getDoc(d('groups', gid));
      if (!s.exists()) return;
      const g = s.data(), members = g.members || [];
      if (members.length <= 1) return Cloud.deleteGroup(gid);
      const rest = members.filter(u => u !== uid), patch = { members: rest };
      if (g.owner === uid) patch.owner = self.CommunityLogic.nextOwner(members, uid);
      const b = F.writeBatch(fs);
      b.update(d('groups', gid), patch);
      b.update(d('codes', g.code), { count: rest.length });
      return b.commit();
    },
    // 방장이 멤버 한 명을 내보낸다
    async kick(gid, who) {
      const s = await F.getDoc(d('groups', gid));
      if (!s.exists()) return;
      const g = s.data(), rest = (g.members || []).filter(u => u !== who);
      const b = F.writeBatch(fs);
      b.update(d('groups', gid), { members: rest });
      b.update(d('codes', g.code), { count: rest.length });
      return b.commit();
    },
    // 그룹 지우기 (방장): 글·댓글 → 초대 코드 → 그룹 순서로. 한 batch 는 400개까지 나눠서
    async deleteGroup(gid) {
      const s = await F.getDoc(d('groups', gid));
      if (!s.exists()) return;
      const refs = [];
      for (const p of (await F.getDocs(F.collection(fs, 'groups', gid, 'posts'))).docs) {
        for (const c of (await F.getDocs(F.collection(fs, 'groups', gid, 'posts', p.id, 'comments'))).docs) refs.push(c.ref);
        refs.push(p.ref);
      }
      for (let i = 0; i < refs.length; i += 400) {
        const b = F.writeBatch(fs);
        refs.slice(i, i + 400).forEach(r => b.delete(r));
        await b.commit();
      }
      const b = F.writeBatch(fs);
      b.delete(d('codes', s.data().code));
      b.delete(d('groups', gid));
      return b.commit();
    },
    // ---------- 신고·공지·관리 (막는 일은 firestore.rules) ----------
    report(uid, { gid, pid, cid, author, text }) {
      return F.setDoc(d('reports', self.CommunityLogic.reportId(gid, pid, cid)), { gid, pid, cid: cid || '', author, text, by: uid, at: F.serverTimestamp() })
        .catch(e => { throw e.code === 'permission-denied' ? fail('reported') : e; }); // 이미 있는 신고에 쓰면 '고치기'라서 막힌다
    },
    // 가입 이메일을 관리자만 보는 칸에 적는다 (emails/{uid}). 못 적었으면 다음에 켤 때 다시
    saveEmail: (uid, email) => F.setDoc(d('emails', uid), { email }),
    emailOf: uid => F.getDoc(d('emails', uid)).then(s => (s.exists() ? s.data().email : '')),
    isAdmin: uid => F.getDoc(d('admins', uid)).then(s => s.exists()),
    watchBan: (uid, cb) => F.onSnapshot(d('bans', uid), s => cb(s.exists()), () => {}),
    watchNotice: cb => F.onSnapshot(d('notice', 'now'), s => { const n = s.data({ serverTimestamps: 'estimate' }); cb(n ? { text: n.text, at: n.at.toMillis() } : null); }, () => {}),
    setNotice: text => F.setDoc(d('notice', 'now'), { text, at: F.serverTimestamp() }),
    clearNotice: () => F.deleteDoc(d('notice', 'now')),
    watchBans: (cb, onErr) => F.onSnapshot(F.query(F.collection(fs, 'bans'), F.limit(200)), s => cb(s.docs.map(x => ({ uid: x.id, name: x.data().name }))), onErr),
    ban: (uid, name) => F.setDoc(d('bans', uid), { name: String(name || '').slice(0, 12), at: F.serverTimestamp() }),
    unban: uid => F.deleteDoc(d('bans', uid)),
    // 회원 50명씩: 출석 많은 순서, 이름을 적으면 그 글자로 시작하는 사람
    async members(name, after) {
      const c = F.collection(fs, 'cards');
      const how = name ? [F.where('id', '>=', name), F.where('id', '<', name + '\uf8ff'), F.orderBy('id')] : [F.orderBy('count', 'desc')];
      const s = await F.getDocs(F.query(c, ...how, ...(after ? [F.startAfter(after)] : []), F.limit(50)));
      return { list: s.docs.map(x => ({ uid: x.id, card: x.data() })), next: s.docs.length === 50 ? s.docs[49] : null };
    },
    async memberCounts(today) {
      const c = F.collection(fs, 'cards');
      const [a, t] = await Promise.all([F.getCountFromServer(c), F.getCountFromServer(F.query(c, F.where('dates', 'array-contains', today)))]);
      return { all: a.data().count, today: t.data().count };
    },
    watchReports: (cb, onErr) => F.onSnapshot(F.query(F.collection(fs, 'reports'), F.orderBy('at', 'desc'), F.limit(50)), s => cb(s.docs.map(x => ({ rid: x.id, ...x.data() }))), onErr),
    dropReport: rid => F.deleteDoc(d('reports', rid)),
    // 신고된 글(댓글까지) 또는 댓글 하나를 지우고 신고도 지운다
    async removeReported({ rid, gid, pid, cid }) {
      if (gid === 'room') { const b = F.writeBatch(fs); b.delete(d('rooms', pid, 'chat', cid)); b.delete(d('reports', rid)); return b.commit(); } // 체육관 채팅
      const board = gid === 'board', post = board ? ['board', pid] : ['groups', gid, 'posts', pid];
      if (cid) {
        const b = F.writeBatch(fs);
        b.delete(d(...post, 'comments', cid)); b.update(d(...post), { n: F.increment(-1), ...(board ? { c: cid } : {}) }); b.delete(d('reports', rid));
        return b.commit().catch(async e => { // 글이 그 사이에 지워졌으면 댓글 수는 고칠 곳이 없다
          if (e.code !== 'not-found' && e.code !== 'permission-denied') throw e;
          const c = F.writeBatch(fs); c.delete(d(...post, 'comments', cid)); c.delete(d('reports', rid)); await c.commit();
        });
      }
      const refs = (await F.getDocs(F.collection(fs, ...post, 'comments'))).docs.map(x => x.ref);
      for (let i = 0; i < refs.length; i += 400) { const b = F.writeBatch(fs); refs.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); }
      const b = F.writeBatch(fs); b.delete(d(...post)); b.delete(d('reports', rid));
      return b.commit();
    },
    // ---------- 자유게시판 (board/{pid}, 댓글 board/{pid}/comments) ----------
    // 새 글부터 20개. 말머리를 고르면 그 말머리 시각(by.<말머리>)이 있는 글만 → 따로 색인을 만들지 않아도 된다
    async boardPage(cat, after) {
      const max = self.CommunityLogic.LIMITS.bPage;
      const s = await F.getDocs(F.query(F.collection(fs, 'board'), F.orderBy(cat ? 'by.' + cat : 'at', 'desc'), ...(after ? [F.startAfter(after)] : []), F.limit(max)));
      return { list: s.docs.map(x => ({ pid: x.id, ...x.data({ serverTimestamps: 'estimate' }) })), next: s.docs.length === max ? s.docs[max - 1] : null };
    },
    addBoard(uid, cat, text) {
      const ref = F.doc(F.collection(fs, 'board')), t = F.serverTimestamp(), b = F.writeBatch(fs);
      b.set(ref, { author: uid, cat, text, likes: [], n: 0, c: '', at: t, by: { [cat]: t } });
      b.set(d('boardLast', uid), { at: t, pid: ref.id }); // 30초에 글 하나 (규칙이 확인)
      return b.commit();
    },
    watchBoardPost: (pid, cb, onErr) => F.onSnapshot(d('board', pid), s => cb(s.exists() ? { pid, ...s.data({ serverTimestamps: 'estimate' }) } : null), onErr),
    // 최근 댓글 100개를 쓴 순서로
    watchBoardComments: (pid, cb) => F.onSnapshot(F.query(F.collection(fs, 'board', pid, 'comments'), F.orderBy('at', 'desc'), F.limit(100)), s => cb(s.docs.map(x => ({ cid: x.id, ...x.data({ serverTimestamps: 'estimate' }) })).reverse()), () => {}),
    likeBoard: (pid, uid, on) => F.updateDoc(d('board', pid), { likes: on ? F.arrayUnion(uid) : F.arrayRemove(uid) }),
    addBoardComment(pid, uid, text) {
      const ref = F.doc(F.collection(fs, 'board', pid, 'comments')), b = F.writeBatch(fs);
      b.set(ref, { author: uid, text, at: F.serverTimestamp() }); b.update(d('board', pid), { n: F.increment(1), c: ref.id });
      return b.commit();
    },
    deleteBoardComment(pid, cid) {
      const b = F.writeBatch(fs);
      b.delete(d('board', pid, 'comments', cid)); b.update(d('board', pid), { n: F.increment(-1), c: cid });
      return b.commit();
    },
    // 댓글을 먼저 지우고(400개씩) 글을 지운다
    async deleteBoard(pid) {
      const refs = (await F.getDocs(F.collection(fs, 'board', pid, 'comments'))).docs.map(x => x.ref);
      for (let i = 0; i < refs.length; i += 400) { const b = F.writeBatch(fs); refs.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); }
      return F.deleteDoc(d('board', pid));
    },
    // ---------- 같은 체육관 채팅 (room = 체육관 주인 uid) ----------
    // 들어가기 → 서버가 적은 들어온 시각(Timestamp)
    async enterRoom(room, uid, via) {
      const ref = d('rooms', room, 'here', uid);
      await F.setDoc(ref, { via, in: F.serverTimestamp(), at: F.serverTimestamp() });
      const t0 = Date.now(); // 연결이 된 다음에 한 번 더 써서, 오가는 시간의 가운데로 서버 시계와의 차이를 잰다
      await F.updateDoc(ref, { at: F.serverTimestamp() });
      const mid = (t0 + Date.now()) / 2, h = (await F.getDoc(ref)).data();
      if (!h?.in) throw fail('unavailable');
      return { since: h.in, skew: h.at.toMillis() - mid };
    },
    beatRoom: (room, uid) => F.updateDoc(d('rooms', room, 'here', uid), { at: F.serverTimestamp() }),
    actRoom: (room, uid, act) => F.updateDoc(d('rooms', room, 'here', uid), { act, at: F.serverTimestamp() }),
    leaveRoom: (room, uid) => F.deleteDoc(d('rooms', room, 'here', uid)),
    watchHere: (room, cb, onErr) => F.onSnapshot(F.query(F.collection(fs, 'rooms', room, 'here'), F.limit(50)), { includeMetadataChanges: true }, s => s.metadata.fromCache || cb(s.docs.map(x => { const h = x.data({ serverTimestamps: 'estimate' }); return { uid: x.id, in: h.in.toMillis(), at: h.at.toMillis(), act: h.act }; })), onErr),
    watchChat(room, since, cb, onErr) {
      const q = F.query(F.collection(fs, 'rooms', room, 'chat'), F.where('at', '>', since), F.orderBy('at', 'desc'), F.limit(50));
      return F.onSnapshot(q, s => cb(s.docs.map(x => { const m = x.data({ serverTimestamps: 'estimate' }); return { mid: x.id, author: m.author, text: m.text, at: m.at.toMillis() }; })), onErr);
    },
    sendChat: (room, uid, text) => F.setDoc(F.doc(F.collection(fs, 'rooms', room, 'chat')), { author: uid, text, at: F.serverTimestamp() }),
    deleteChat: (room, mid) => F.deleteDoc(d('rooms', room, 'chat', mid)),
    // ---------- 미니게임 (체육관마다 대결 하나: rooms/{room}/game/now) ----------
    // 서버가 받아 준 것만 알린다 (모두 같은 때에 시작하게)
    watchGame: (room, cb, onErr) => F.onSnapshot(d('rooms', room, 'game', 'now'), { includeMetadataChanges: true }, s => {
      if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
      const g = s.data(); cb(g ? { ...g, at: g.at.toMillis() } : null);
    }, onErr),
    openGame: (room, uid, ex) => F.setDoc(d('rooms', room, 'game', 'now'), { gid: F.doc(F.collection(fs, 'rooms')).id, ex, by: uid, players: [uid], state: 'wait', scores: {}, at: F.serverTimestamp() }),
    joinGame: (room, uid) => F.updateDoc(d('rooms', room, 'game', 'now'), { players: F.arrayUnion(uid) }),
    quitGame: (room, uid, by) => (by === uid ? F.deleteDoc(d('rooms', room, 'game', 'now')) : F.updateDoc(d('rooms', room, 'game', 'now'), { players: F.arrayRemove(uid) })),
    startGame: room => F.updateDoc(d('rooms', room, 'game', 'now'), { state: 'go', at: F.serverTimestamp() }),
    scoreGame: (room, uid, n) => F.updateDoc(d('rooms', room, 'game', 'now'), { ['scores.' + uid]: n }),
    // 하루 지난 채팅 치우기: 주인은 모두, 손님은 자기 것 (들어올 때 한 번)
    async sweepChat(room, uid) {
      const c = F.collection(fs, 'rooms', room, 'chat'), old = new Date(Date.now() - 864e5);
      const s = await F.getDocs(room === uid ? F.query(c, F.where('at', '<', old), F.limit(100)) : F.query(c, F.where('author', '==', uid), F.limit(50)));
      const b = F.writeBatch(fs); let n = 0;
      for (const x of s.docs) if (x.data().at?.toMillis() < +old) { b.delete(x.ref); n++; }
      if (n) await b.commit();
    },
    // ---------- 그룹 화면 ----------
    // 그룹 문서가 없어지거나 못 읽게 되면(내보내짐·그룹 지움) gone()
    watchGroup(gid, cb, gone) {
      return F.onSnapshot(d('groups', gid), s => (s.exists() ? cb({ gid: s.id, ...s.data() }) : gone()), () => gone());
    },
    // 최근 글 30개. 아직 서버에 안 올라간 글의 시각은 이 기기 시각으로 어림한다
    watchPosts(gid, cb, gone) {
      const q = F.query(F.collection(fs, 'groups', gid, 'posts'), F.orderBy('at', 'desc'), F.limit(self.CommunityLogic.LIMITS.feed));
      return F.onSnapshot(q, s => cb(s.docs.map(x => ({ pid: x.id, ...x.data({ serverTimestamps: 'estimate' }) }))), () => gone && gone());
    },
    addPost(gid, uid, { date, parts, text, shot }) {
      return F.setDoc(F.doc(F.collection(fs, 'groups', gid, 'posts')), {
        author: uid, date, parts: self.CommunityLogic.postParts(parts), text: String(text || '').trim(),
        cheers: { muscle: [], fire: [], clap: [] }, n: 0, at: F.serverTimestamp(), ...(shot ? { shot: true } : {}),
      });
    },
    // 댓글을 먼저 지우고 글을 지운다 (한 batch)
    async deletePost(gid, pid) {
      const cs = await F.getDocs(F.collection(fs, 'groups', gid, 'posts', pid, 'comments'));
      const b = F.writeBatch(fs);
      cs.docs.forEach(x => b.delete(x.ref));
      b.delete(d('groups', gid, 'posts', pid));
      return b.commit();
    },
    cheer(gid, pid, uid, kind, on) {
      return F.updateDoc(d('groups', gid, 'posts', pid), { ['cheers.' + kind]: on ? F.arrayUnion(uid) : F.arrayRemove(uid) });
    },
    watchComments(gid, pid, cb) {
      const q = F.query(F.collection(fs, 'groups', gid, 'posts', pid, 'comments'), F.orderBy('at'));
      return F.onSnapshot(q, s => cb(s.docs.map(x => ({ cid: x.id, ...x.data({ serverTimestamps: 'estimate' }) }))), () => {});
    },
    addComment(gid, pid, uid, text) {
      const b = F.writeBatch(fs);
      b.set(F.doc(F.collection(fs, 'groups', gid, 'posts', pid, 'comments')), { author: uid, text: String(text).trim(), at: F.serverTimestamp() });
      b.update(d('groups', gid, 'posts', pid), { n: F.increment(1) });
      return b.commit();
    },
    deleteComment(gid, pid, cid) {
      const b = F.writeBatch(fs);
      b.delete(d('groups', gid, 'posts', pid, 'comments', cid));
      b.update(d('groups', gid, 'posts', pid), { n: F.increment(-1) });
      return b.commit();
    },
    // 카드 하나를 계속 봄 (같은 체육관에 있는 사람: 기구 배치와 모습이 바뀌면 바로)
    watchCard: (uid, cb) => F.onSnapshot(d('cards', uid), s => s.exists() && cb(s.data()), () => {}),
    // ---------- 온라인 (나와 수락한 친구만 봄) ----------
    setOnline: uid => F.setDoc(d('online', uid), { at: F.serverTimestamp() }),
    setOffline: uid => F.deleteDoc(d('online', uid)),
    // cb(마지막으로 알린 시각 또는 null). 서버에서 온 것만
    watchOnline: (uid, cb) => F.onSnapshot(d('online', uid), { includeMetadataChanges: true }, s => s.metadata.fromCache || cb(s.exists() ? s.data({ serverTimestamps: 'estimate' }).at.toMillis() : null), () => {}),
    // 카드 여러 장 (한 번에 30개씩 묻는다) → {uid: card}
    // 시즌 리그에서 점수가 높은 카드 (gym.sea.k 범위, 규칙은 season-logic.js)
    async topCards([lo, hi], max) {
      const s = await F.getDocs(F.query(F.collection(fs, 'cards'), F.where('gym.sea.k', '>=', lo), F.where('gym.sea.k', '<', hi), F.orderBy('gym.sea.k', 'desc'), F.limit(max)));
      return s.docs.map(x => ({ ...x.data(), uid: x.id }));
    },
    async getCards(uids) {
      const out = {}, list = [...new Set(uids)].filter(Boolean);
      for (let i = 0; i < list.length; i += 30) {
        const q = F.query(F.collection(fs, 'cards'), F.where(F.documentId(), 'in', list.slice(i, i + 30)));
        for (const x of (await F.getDocs(q)).docs) out[x.id] = x.data();
      }
      return out;
    },
    // 오프라인 시험용 (에뮬레이터에서만)
    _net: on => (emu ? (on ? F.enableNetwork(fs) : F.disableNetwork(fs)) : undefined),
  };
}
self.Cloud = Cloud;
self.dispatchEvent(new Event('cloud-ready'));
