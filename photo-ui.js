// 짐랭크 📸 헬스장 사진 인증 화면: 카메라 창을 열고, 찍은 사진을 휴대폰 안의 작은 AI(vendor/gym-eye.onnx)로 확인한다.
// 사진은 어디로도 보내지 않고 저장하지도 않는다. index.html 이 PhotoUI.mount({$, sound}) 후 PhotoUI.open(통과하면 부를 함수: 보여 줄 글을 돌려줌).
(function () {
  const L = self.PhotoLogic;
  const url = f => new URL(f, document.baseURI).href;
  let D = null, stream = null, onOk = null, turn = 0; // turn: 창을 닫았다 다시 열면 앞의 일을 버린다
  let eye = null; // AI 준비 (한 번만, 실패하면 다시)

  async function load() {
    const [ort, wasm, model] = await Promise.all([
      import(url('vendor/ort-lite.mjs')),
      fetchOk('vendor/ort-wasm.gz').then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),
      fetchOk('vendor/gym-eye.onnx').then(r => r.arrayBuffer()),
    ]);
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmBinary = wasm;
    const s = await ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'] });
    return async rgba => {
      const out = await s.run({ rgb: new ort.Tensor('float32', L.toInput(rgba), [1, 3, L.SIZE, L.SIZE]) });
      return out.score.data[0];
    };
  }
  async function fetchOk(f) { const r = await fetch(url(f)); if (!r.ok) throw new Error(f + ' ' + r.status); return r; }
  function ready() {
    if (!eye) { const p = eye = load(); p.then(() => { p.done = true; }, () => { if (eye === p) eye = null; }); }
    return eye;
  }

  function stopCam() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } D.$('phVideo').srcObject = null; }

  // 화면 모양: wait(여는 중) live(찍기) check(확인 중) ok(통과) no(다시) err(카메라·AI 문제)
  function view(k, msg) {
    const $ = D.$;
    $('photoDlg').dataset.view = k; $('phMsg').textContent = msg;
    $('phShot').hidden = !(k === 'wait' || k === 'live' || k === 'check'); $('phShot').disabled = k !== 'live';
    $('phAgain').hidden = !(k === 'no' || k === 'err');
    $('phClose').textContent = k === 'ok' ? '확인' : '사진 없이 출석';
  }

  async function start() {
    const my = ++turn, $ = D.$;
    stopCam(); $('phPic').hidden = true; $('phVideo').hidden = false;
    view('wait', "카메라를 여는 중… 휴대폰이 물어보면 '허용'을 눌러 주세요.");
    ready().catch(() => {}); // AI는 미리 준비해 둔다
    let st;
    try {
      if (!navigator.mediaDevices?.getUserMedia || !self.DecompressionStream || !location.protocol.startsWith('http')) throw { name: 'Unsupported' };
      st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false });
      if (my !== turn) { st.getTracks().forEach(t => t.stop()); return; } // 그 사이 창을 닫음
      stream = st; $('phVideo').srcObject = st;
      await $('phVideo').play();
      if (my === turn) view('live', '운동 기구가 잘 보이게 찍어 주세요.');
    } catch (e) {
      if (my !== turn) return;
      stopCam(); view('err', L.camError(e && e.name));
    }
  }

  async function shoot() {
    const $ = D.$, v = $('phVideo'), my = turn;
    if ($('photoDlg').dataset.view !== 'live' || !v.videoWidth) return;
    const { x, y, s } = L.square(v.videoWidth, v.videoHeight), pic = $('phPic');
    pic.width = pic.height = 448;
    pic.getContext('2d').drawImage(v, x, y, s, s, 0, 0, 448, 448);
    pic.hidden = false; v.hidden = true; stopCam(); D.sound('tap');
    const small = document.createElement('canvas'); small.width = small.height = L.SIZE;
    const g = small.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high'; g.drawImage(pic, 0, 0, L.SIZE, L.SIZE);
    const rgba = g.getImageData(0, 0, L.SIZE, L.SIZE).data;
    view('check', ready().done ? '확인 중…' : '처음 한 번만 AI를 받고 있어요 (약 13MB)…');
    try {
      const look = await ready();
      if (my !== turn) return;
      $('phMsg').textContent = '확인 중…';
      await new Promise(r => setTimeout(r, 30)); // 글씨가 먼저 보이게
      const score = await look(rgba);
      if (my !== turn) return;
      if (!L.passed(score)) { view('no', '헬스장인지 잘 모르겠어요. 운동 기구가 잘 보이게 다시 찍어 주세요.'); return; }
      D.sound('big'); view('ok', (onOk && onOk()) || '헬스장 확인! 📸');
    } catch (e) {
      if (my === turn) view('err', 'AI를 준비하지 못했어요. 인터넷 연결을 확인하고 다시 찍어 주세요.');
    }
  }

  function mount(deps) {
    D = deps; const $ = D.$, dlg = $('photoDlg');
    $('phShot').addEventListener('click', shoot);
    $('phAgain').addEventListener('click', start);
    $('phClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => { turn++; stopCam(); const p = $('phPic'); p.width = p.width; }); // 카메라를 끄고 사진도 지움
    document.addEventListener('visibilitychange', () => { // 다른 앱으로 가면 카메라를 끈다
      if (document.hidden && dlg.open && stream) { turn++; stopCam(); view('err', '카메라를 껐어요. 다시 찍으려면 아래를 눌러 주세요.'); }
    });
  }
  function open(done) { onOk = done; D.$('photoDlg').showModal(); start(); }

  self.PhotoUI = { mount, open, _ready: ready };
})();
