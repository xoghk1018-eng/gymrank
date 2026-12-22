// Firebase 설정. Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹 앱)의 설정값을 여기 붙여넣기.
// 예: self.FIREBASE_CONFIG = { apiKey: '...', authDomain: '...', projectId: '...', appId: '...' };
// 이 값은 원래 공개되는 값이라 GitHub Pages에 올라가도 된다 (보안은 firestore.rules 가 지킴).
// null 이면 커뮤니티 없이 지금처럼 이 기기에만 저장한다. 자세한 방법: docs/firebase-setup.md
self.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAX5_aORYCxiatFu7p8GecqdHtAZq2KX1c',
  authDomain: 'gymrank-fff65.firebaseapp.com',
  projectId: 'gymrank-fff65',
  storageBucket: 'gymrank-fff65.firebasestorage.app',
  messagingSenderId: '957748314800',
  appId: '1:957748314800:web:0fd34eef51c8afced6f175',
};
// 방문 알림 서버 (올리는 법은 CLAUDE.md '방문 알림'): { url: 서버 주소, key: 공개 열쇠 }. null 이면 알림 스위치가 안 보인다
self.PUSH_CONFIG = { url: 'https://gymrank-push.gymrank-app.workers.dev', key: 'BBzMkejDuxqyTJooOzKMow-yBRLUHxe6EY0fsmIYS4YiFL-ynEgzzSBHimFitB2FJKmm3-wDKpYuL44ZAeuN7H0' };
