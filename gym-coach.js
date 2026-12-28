// 짐랭크 트레이너 퀘스트: 기구를 하나씩 받아 놓고, 처음 쓸 때 운동 방법을 배운다.
// 브라우저(index.html)와 Node 테스트(tests/) 둘 다에서 쓴다. 저장은 gym.quest = { gift: 포인트를 받은 기구, learned: 배운 기구, seen } (gym-logic.js)
// 설명은 src의 글을 읽고 우리말로 새로 쓴 것이다. 그 사람이 한 말을 그대로 옮긴 게 아니므로 따옴표로 쓰지 말 것.
(function () {
  const G = typeof module !== 'undefined' && module.exports ? require('./gym-logic.js') : self.GymLogic;

  // 싼 기구부터. 스쿼트 랙은 등급이 올라야 열려서 마지막
  const ORDER = ['dumbbell', 'bike', 'treadmill', 'pullup', 'rower', 'bench', 'chestpress', 'latpull', 'shoulder', 'deadlift', 'legpress', 'squat'];

  const LESSONS = {
    dumbbell: {
      muscle: '팔 앞쪽(이두)',
      lines: [
        '덤벨 컬은 팔 앞쪽을 키우는 운동이에요. 팔꿈치를 옆구리 옆에 두고 똑바로 서요.',
        '위팔은 움직이지 말고, 팔꿈치만 굽혀서 덤벨을 어깨 쪽으로 올려요.',
        '맨 위에서 팔에 힘을 꽉 주고 잠깐 멈춰요.',
        '내릴 때가 중요해요. 툭 떨어뜨리지 말고 천천히 버티면서 내려요.',
        '몸을 뒤로 흔들어서 올리게 되면 무거운 거예요. 더 가벼운 덤벨로 바꿔요.',
      ],
      src: [{ name: '아널드 슈워제네거 (미스터 올림피아 7회 우승)의 팔 운동 글', url: 'https://fitnessvolt.com/12015/arnold-schwarzeneggers-secrets-building-arms/' }],
    },
    bike: {
      muscle: '하체 · 심폐',
      lines: [
        '실내 자전거는 안장 높이부터 맞춰요. 여기서 무릎이 편한지가 정해져요.',
        '페달이 맨 아래에 있을 때 무릎이 살짝 굽혀지면 딱 좋아요. 쭉 펴지면 안장이 높은 거예요.',
        '페달이 앞쪽에 왔을 때는 무릎이 발 앞꿈치 바로 위에 오게 앉아요.',
        '처음에는 손잡이를 조금 높게 두면 허리와 목이 편해요.',
        '첫날은 15분이면 충분해요. 몇 주에 걸쳐 조금씩 늘려 봐요!',
      ],
      src: [{ name: '캐런 피크스 (클리블랜드 클리닉 운동생리학자)', url: 'https://health.clevelandclinic.org/how-to-deal-with-cycling-pain/' }],
    },
    treadmill: {
      muscle: '심폐 · 하체',
      lines: [
        '러닝머신은 벨트가 완전히 멈췄을 때 오르고 내려요. 안전 클립도 옷에 꼭 끼워요.',
        '5분쯤 천천히 걸으면서 몸을 풀고, 그다음에 속도를 올려요.',
        '가슴을 펴고 앞을 봐요. 벨트를 내려다보면 목과 등이 굽어요.',
        '손잡이는 잡지 않아요. 잡아야 버틸 수 있으면 속도를 조금 낮춰요.',
        '발은 몸 가까이에 가볍게 내려놓고, 손과 어깨와 얼굴은 힘을 빼요.',
      ],
      src: [
        { name: 'ASICS 러닝머신 안내', url: 'https://www.asics.com/gb/en-gb/running-advice/running-on-a-treadmill/' },
        { name: '마라톤 선수 엘리우드 킵초게의 자세 분석 (제임스 던)', url: 'https://kinetic-revolution.com/eliud-kipchoge-running-technique' },
      ],
    },
    pullup: {
      muscle: '등 · 팔',
      lines: [
        '턱걸이는 어깨너비보다 조금 넓게, 손등이 보이게 바를 잡고 매달려요.',
        '바로 당기지 말고, 먼저 어깨를 귀에서 멀어지게 아래로 내려요. 등이 준비되는 느낌이에요.',
        '바를 가슴 쪽으로 끌어온다고 생각하면서 당겨요. 팔꿈치는 몸 가까이에 둬요.',
        '숨을 내쉬면서 턱이 바를 넘을 때까지 올라가고, 들이쉬면서 천천히 내려와요.',
        '다리를 흔들어서 올라가지 않아요. 아직 어려우면 밴드를 걸거나 랫풀다운부터 해요.',
      ],
      src: [
        { name: '플로르 베크만 (나이키 마스터 트레이너)', url: 'https://www.nike.com/a/how-and-why-to-do-a-pull-up' },
        { name: '스콧 말릭 (클리블랜드 클리닉 물리치료사)', url: 'https://health.clevelandclinic.org/pull-ups' },
      ],
    },
    rower: {
      muscle: '전신 · 심폐',
      lines: [
        '로잉머신은 팔보다 다리가 먼저예요. 순서만 외우면 반은 성공이에요!',
        '팔을 펴고 몸을 살짝 앞으로 기울여요. 정강이가 바닥과 수직이 되면 준비 끝이에요.',
        '당길 때는 다리, 몸, 팔 순서예요. 다리로 먼저 밀고, 몸을 세우고, 마지막에 팔을 당겨요.',
        '손잡이를 갈비뼈 아래까지 가볍게 당기고, 몸은 아주 조금만 뒤로 기울여요.',
        '돌아갈 때는 거꾸로 팔, 몸, 다리 순서예요. 쉬는 시간이니까 천천히 가요.',
      ],
      src: [{ name: 'Concept2 공식 로잉 자세 안내', url: 'https://www.concept2.com/training/rowing-technique' }],
    },
    bench: {
      muscle: '가슴 · 팔 뒤쪽',
      lines: [
        '벤치프레스는 눕는 자세가 절반이에요. 어깨뼈를 아래로 내리고 등을 벤치에 단단히 붙여요.',
        '발은 바닥을 꾹 밀고, 손목은 꺾이지 않게 세워요. 바가 손목 바로 위에 오면 돼요.',
        '바를 들기 전에 숨을 크게 들이쉬고 가슴을 높게 유지해요.',
        '팔꿈치는 손목 바로 아래에 두고, 바를 가슴까지 천천히 내렸다가 밀어 올려요.',
        '처음에는 빈 바로 연습해요. 무겁게 들 때는 꼭 옆에서 봐 줄 사람이 있어야 해요.',
      ],
      src: [{ name: '에런 호시그 박사와 젠 톰프슨 (세계 파워리프팅 챔피언)의 벤치프레스 실수 4가지', url: 'https://barbend.com/news/4-bench-press-mistakes/' }],
    },
    chestpress: {
      muscle: '가슴',
      lines: [
        '체스트프레스는 의자 높이부터 맞춰요. 손잡이가 가슴 가운데 높이에 오면 돼요.',
        '등을 등받이에 붙이고, 어깨뼈를 뒤로 모아서 아래로 내려요.',
        '숨을 내쉬면서 앞으로 밀어요. 팔꿈치는 펴되 끝까지 딱 잠그지 않아요.',
        '돌아올 때는 천천히요. 어깨가 앞으로 말리지 않게 등을 계속 붙여요.',
        '손목은 꺾지 말고 곧게 세워요. 가벼운 무게로 자세부터 익혀요.',
      ],
      src: [{ name: '미국운동협회(ACE) 운동 자료실', url: 'https://www.acefitness.org/resources/everyone/exercise-library/188/seated-chest-press/' }],
    },
    latpull: {
      muscle: '등',
      lines: [
        '랫풀다운은 넓은 등을 만드는 운동이에요. 앉아서 몸을 아주 조금만 뒤로 기울여요.',
        '누가 배를 툭 칠 것처럼 배에 힘을 줘요. 허리는 많이 꺾지 않아요.',
        '팔로 당기지 말고, 어깨를 먼저 내린 다음 팔꿈치를 골반 쪽으로 끌어내려요.',
        '올라갈 때는 버티면서 천천히 가요. 등이 길게 늘어나는 걸 느껴 봐요.',
        '맨 위에서 어깨가 귀까지 으쓱 올라가지 않게 해요.',
      ],
      src: [{ name: '존 주잇 (IFBB 프로 보디빌더)', url: 'https://www.aol.com/articles/pro-bodybuilder-reveals-simple-lat-223000949.html' }],
    },
    shoulder: {
      muscle: '어깨',
      lines: [
        '숄더프레스는 손잡이가 어깨 높이쯤 오게 의자를 맞춰요.',
        '등을 등받이에 붙이고 배에 힘을 줘요. 허리를 억지로 꺾지 않아요.',
        '팔꿈치는 옆으로 벌리지 말고 앞쪽을 보게 해요. 손목은 곧게 세워요.',
        '숨을 내쉬면서 위로 밀고, 팔꿈치는 끝까지 딱 잠그지 않아요.',
        '내릴 때는 천천히요. 어깨가 귀 쪽으로 올라가지 않게 해요.',
      ],
      src: [{ name: '미국운동협회(ACE) 운동 자료실', url: 'https://www.acefitness.org/resources/everyone/exercise-library/187/seated-machine-close-grip-shoulder-press/' }],
    },
    deadlift: {
      muscle: '등 · 엉덩이 · 허벅지 뒤쪽',
      lines: [
        '데드리프트는 바닥의 바를 온몸으로 드는 운동이에요. 바에 바짝 붙어서 서요.',
        '허리를 숙이지 말고 앉듯이 내려가서 바를 잡고, 가슴과 턱을 들어요. 엉덩이가 너무 낮아도 힘이 빠져요.',
        '바로 확 들지 말아요. 바를 살짝 당겨서 몸을 팽팽하게 만든 다음에 들어요.',
        '바가 무릎까지 오면 엉덩이를 앞으로 밀면서 일어서요. 끝에서 허리를 뒤로 젖히지 않아요.',
        '등이 둥글게 말리면 바로 멈추고 무게를 줄여요. 처음에는 가볍게 자세만 익혀요.',
      ],
      src: [{ name: '에드 코언과 데이브 테이트의 데드리프트 지도 (elitefts)', url: 'https://elitefts.com/blogs/training/watch-dave-tate-and-ed-coan-show-the-women-how-to-deadlift-at-omaha-barbell' }],
    },
    legpress: {
      muscle: '허벅지 · 엉덩이',
      lines: [
        '레그프레스는 등과 머리를 패드에 붙이고 앉아요. 손잡이도 꼭 잡아요.',
        '발은 골반 너비로 벌리고, 발끝은 살짝 바깥을 봐요.',
        '발 전체로 밀어요. 다 밀었을 때 무릎을 딱 잠그지 않는 게 중요해요.',
        '무릎이 직각쯤 될 때까지만 천천히 내려요. 더 내려서 엉덩이가 들리면 허리가 아파요.',
        '무릎이 안쪽으로 모이지 않게, 발끝과 같은 쪽을 보게 해요.',
      ],
      src: [{ name: 'NASM(미국 트레이너 자격 단체) 운동 자료실', url: 'https://www.nasm.org/resource-center/exercise-library/leg-press' }],
    },
    squat: {
      muscle: '허벅지 · 엉덩이',
      lines: [
        '스쿼트는 숨부터 시작해요. 배로 숨을 크게 들이쉬고, 배를 바깥으로 밀어서 단단하게 만들어요.',
        '발은 제자리 뛰기 할 때만큼 벌리고, 발끝은 살짝만 바깥을 봐요.',
        '엉덩이를 뒤로 빼면서 앉아요. 무릎은 안으로 모으지 말고 발끝 쪽으로 밀어요.',
        '할 수 있으면 엉덩이가 무릎보다 조금 낮아질 때까지 앉아요. 등은 곧게 펴요.',
        '바는 늘 발 한가운데 위에 있어야 해요. 처음에는 빈 바로 연습해요.',
      ],
      src: [{ name: '레인 노턴 박사의 스쿼트 안내', url: 'https://shop.bodybuilding.com/blogs/training/how-to-squat-layne-nortons-squat-tutorial' }],
    },
  };

  // 지금 할 퀘스트. step: gift(포인트 받기) → buy → place → use, locked(등급 기다리기). 다 배웠으면 null
  function quest(gym, rankIdx) {
    const learned = (gym.quest && gym.quest.learned) || [], gift = (gym.quest && gym.quest.gift) || [];
    const placed = k => gym.items.some(i => i.kind === k), bagged = k => (gym.bag || []).some(b => b.kind === k);
    const left = ORDER.filter(k => !learned.includes(k));
    if (!left.length) return null;
    const open = k => placed(k) || bagged(k) || G.unlocked(k, rankIdx);
    const kind = left.find(open) || left[0];
    const step = placed(kind) ? 'use' : bagged(kind) ? 'place' : !open(kind) ? 'locked' : gift.includes(kind) ? 'buy' : 'gift';
    return { kind, step, done: ORDER.length - left.length, total: ORDER.length };
  }

  // ---------- 트레이너 고르기 (2026-12-24): 첫 번째가 처음부터 있던 트레이너. 하는 말은 모두 같고 그림과 목소리만 다르다 ----------
  // pre: 그림(img/coach-<pre>hi.webp)과 소리(voice/<pre><이름>.mp3) 앞에 붙는 말. voice·pitch·rate 는 tools/make_voice.py 가 읽는다
  const TRAINERS = [
    { id: 'max', sex: 'm', name: '든든한 트레이너', note: '힘 있는 목소리', pre: '', voice: 'en-US-AndrewMultilingualNeural', pitch: '-4Hz', rate: '+4%' },
    { id: 'mia', sex: 'f', name: '활기찬 트레이너', note: '산뜻한 목소리', pre: 'mia-', voice: 'en-US-EmmaMultilingualNeural', pitch: '+0Hz', rate: '+4%' },
    { id: 'jun', sex: 'm', name: '친절한 트레이너', note: '또렷한 목소리', pre: 'jun-', voice: 'ko-KR-InJoonNeural', pitch: '+4Hz', rate: '+4%' },
    { id: 'rose', sex: 'f', name: '노련한 트레이너', note: '차분한 목소리', pre: 'rose-', voice: 'ko-KR-SunHiNeural', pitch: '-18Hz', rate: '-4%' },
  ];
  const trainer = id => TRAINERS.find(w => w.id === id) || TRAINERS[0];
  const picOf = (id, pic) => `coach-${trainer(id).pre}${pic}`;
  // 체육관에 들어왔을 때 먼저 할 일: 트레이너 고르기 → 캐릭터 만들기(건너뛸 수 있음: asked) → 인사 → 없음(null)
  const firstVisit = (gym, prof, asked) => {
    const q = (gym && gym.quest) || {};
    if (!TRAINERS.some(w => w.id === q.coach)) return 'trainer';
    return q.seen ? null : !(prof && prof.look) && !asked ? 'look' : 'hello';
  };

  // ---------- 트레이너 대사: [말, 그림]. 모든 대사는 목소리 파일이 있어야 해서 여기에 모아 둔다 ----------
  // 말을 바꾸거나 더하면 목소리를 다시 만든다: tools/make-voice.ps1
  const josa = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? a : b); // 받침이 있으면 a
  const name = k => G.item(k).name, gift = k => `살 수 있게 ${G.item(k).price}P를 줄게요!`;
  // 처음 만났을 때. q: 지금 할 퀘스트 (quest의 결과)
  const welcome = q => [
    ['어서 와요! 저는 이 체육관 트레이너예요. 만나서 반가워요!', 'hi'],
    ['기구를 하나씩 놓고, 그 기구로 운동하는 방법을 배워 볼 거예요. 제가 퀘스트로 알려 줄게요.', 'tip'],
    [!q ? '벌써 다 배웠네요. 정말 멋져요!' : q.step === 'gift' ? `첫 퀘스트는 ${josa(name(q.kind), '이에요', '예요')}. ${gift(q.kind)}` : q.step === 'locked' ? waitFor(q.kind) : `이미 ${josa(name(q.kind), '이', '가')} 있네요! 그 기구부터 같이 배워 봐요.`, 'good'],
  ];
  const waitFor = k => `남은 건 ${josa(name(k), '이에요', '예요')}. ${G.rankInfo(G.item(k).tier).n} 등급이 되면 또 알려 줄게요!`;
  const lesson = k => LESSONS[k].lines.map((t, i, a) => [i === a.length - 1 ? t + ' 아프면 바로 멈춰요!' : t, i ? 'tip' : 'hi']);
  // k를 배운 뒤. q: 다음 퀘스트
  const praise = (k, q) => [
    [`잘했어요! ${josa(name(k), '을', '를')} 쓰는 방법을 배웠어요.`, 'good'],
    !q ? ['모든 기구를 다 배웠어요! 이제 진짜 운동인이에요. 정말 멋져요!', 'good']
      : q.step === 'locked' ? [waitFor(q.kind), 'good']
      : [`다음은 ${josa(name(q.kind), '이에요', '예요')}. ${q.step === 'gift' ? gift(q.kind) : '이어서 해 볼까요?'}`, q.step === 'gift' ? 'tip' : 'good'],
  ];
  // ---------- 앱 사용 방법 (tour.js): 처음 들어오면 트레이너가 탭을 넘기며 알려 준다. at: 비출 곳(보이는 첫 번째) ----------
  const TOUR = [
    { tab: 'home', pic: 'hi', text: '반가워요! 짐랭크를 어떻게 쓰는지 제가 하나씩 보여 줄게요. 금방 끝나요!' },
    { tab: 'home', at: '#photoBtn', pic: 'tip', text: '여기는 홈이에요. 운동하러 가면 이 버튼으로 헬스장을 찍고 출석해요. 출석하면 10P를 받아요.' },
    { tab: 'home', at: '#chips', pic: 'tip', text: '오늘 운동한 부위를 고르고 운동 완료를 눌러도 출석이 돼요. 사진은 없어도 괜찮아요.' },
    { tab: 'home', at: '#s-home .hero', pic: 'good', text: '내 운동 등급이에요. 포인트와 출석을 쌓고, 3대 중량이 늘면 등급이 올라가요!' },
    { tab: 'home', at: '#dayBtn', pic: 'good', text: '매일 들어오면 출석 보상도 있어요. 하루에 한 번, 잊지 말고 받아 가세요!' },
    { tab: 'gym', at: '#stage', pic: 'hi', text: '여기는 내 체육관이에요. 기구를 놓아 두면 내 캐릭터가 운동하면서 근력이 올라가요.' },
    { tab: 'gym', at: '#s-gym [data-sheet=shop]', pic: 'tip', text: '기구는 이 상점에서 포인트로 사요. 기구마다 쓰는 방법은 체육관에서 따로 알려 줄게요.' },
    { tab: 'community', at: '#cmSeg, #cmMain > *', pic: 'hi', text: '커뮤니티에서는 친구를 추가하고 그룹도 만들어요. 친구 체육관에 놀러 갈 수도 있어요!' },
    { tab: 'log', at: '#cal', pic: 'tip', text: '기록에서는 언제 운동했는지 달력으로 한눈에 볼 수 있어요.' },
    { tab: 'me', at: '#lookBtn', pic: 'good', text: '내 정보에서는 캐릭터를 꾸미고, 몸 정보와 3대 중량을 적을 수 있어요.' },
    { tab: 'me', at: '#setBtn', pic: 'tip', text: '이 설명을 다시 듣거나 트레이너를 바꾸고 싶으면, 위에 있는 설정을 눌러 주세요.' },
    { tab: 'home', pic: 'good', text: '이제 준비가 다 됐어요! 내 체육관에 가서 첫 기구를 받아 볼까요?' },
  ];
  // 앱에 처음 들어왔을 때 먼저 할 일: 트레이너 고르기 → 앱 사용 방법 → 없음(null). 체육관 인사까지 마친 예전 사용자에게는 안 띄운다
  const firstOpen = gym => {
    const q = (gym && gym.quest) || {};
    return q.seen || q.tour ? null : TRAINERS.some(w => w.id === q.coach) ? 'tour' : 'trainer';
  };
  function allLines() {
    const qs = [null, ...ORDER.flatMap(kind => ['gift', 'use', ...(G.item(kind).tier ? ['locked'] : [])].map(step => ({ kind, step })))];
    return [...new Set([...TOUR.map(s => [s.text]), ...qs.flatMap(q => [...welcome(q), ...praise(ORDER[0], q)]), ...ORDER.flatMap(k => [...praise(k, null), ...lesson(k)])].map(l => l[0]))];
  }
  // 소리 내어 읽을 말: 120P → 백이십 포인트 (숫자로 두면 발음이 흐려짐)
  const sino = n => String(n).split('').map((d, i, a) => { const p = a.length - 1 - i; return +d ? (+d === 1 && p ? '' : '일이삼사오육칠팔구'[d - 1]) + ['', '십', '백', '천'][p] : ''; }).join('');
  const spoken = t => t.replace(/(\d{1,4})P/g, (_, n) => sino(n) + ' 포인트');
  // 대사 → 목소리 파일 이름 (FNV-1a)
  const voiceKey = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0; return h.toString(36); };

  const GymCoach = { TRAINERS, trainer, picOf, firstVisit, firstOpen, TOUR, ORDER, LESSONS, quest, welcome, lesson, praise, allLines, spoken, voiceKey };
  if (typeof module !== 'undefined' && module.exports) module.exports = GymCoach;
  else self.GymCoach = GymCoach;
})();
