three-lite.js = three.js 0.187.0 (MIT, three-LICENSE.txt) 에서 char3d.js 가 쓰는 부분만 묶은 파일.
char3d.js 맨 위 import 목록을 바꾸면 다시 만들어야 한다 (Claude에게 "three-lite 다시 만들어" 라고 하면 됨):
  npm pack three@0.187.0 → 풀어서 node_modules/three 로 두고
  entry.js: export { (char3d.js import 목록) } from 'three';
  (RoomEnvironment 은 three/examples/jsm/environments/RoomEnvironment.js 에서 같이 export)
  2026-12-19: 실제 사람 비율 캐릭터로 TubeGeometry·ShapeGeometry·BufferGeometry·Float32BufferAttribute·CatmullRomCurve3·Shape·Raycaster·MeshPhysicalMaterial 등이 늘어남 (모두 36개)
  npx esbuild@0.25.0 entry.js --bundle --format=esm --minify --legal-comments=inline --outfile=vendor/three-lite.js

firebase-lite.js = Firebase JS SDK 13.5.1 (Apache 2.0, firebase-LICENSE.txt) 에서 cloud.js 가 쓰는 부분만 묶은 파일 (37개, 약 855KB).
cloud.js 가 쓰는 이름을 바꾸면 tools\firebase-entry.js 목록을 고치고 다시 만든다:
  powershell -ExecutionPolicy Bypass -File tools\build-firebase.ps1
  (개발 도구는 %USERPROFILE%\.cache\gymrank-dev 에 깔림, 없으면 저절로 설치)

📸 헬스장 사진 인증 (카메라를 처음 열 때만 받음, 바꾸면 sw.js 의 EYE 숫자를 올린다)
  ort-lite.mjs, ort-wasm.gz = onnxruntime-web 1.31.1 (MIT, onnxruntime-LICENSE.txt). AI를 브라우저에서 돌리는 부품.
    다시 만들기: powershell -ExecutionPolicy Bypass -File tools\build-eye.ps1
  gym-eye.onnx = TinyCLIP ViT-8M/16 (MIT, tinyclip-LICENSE.txt) 의 그림 쪽 + 우리가 가르친 "헬스장인지" 판단. 만드는 법 tools\gym-eye\README.txt
