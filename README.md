# Minkyu Cha — personal site

빌드 도구 없이 HTML/CSS만으로 된 정적 사이트입니다. GitHub Pages에 그대로 올리면 됩니다.

## 구조

```
index.html        홈: 소개 + 연구/예술 요약
research.html     제어공학 연구 (관심사, 프로젝트, 논문, 경력, 학력)
art.html          예술 활동 (시)
poem-kkeut.html   시 「끝」 (원고 쪽 배치 그대로)
notes.html        수학 노트 목록 (Notes on Mathematics and Its Applications)
notes/            노트 본문 (한국어, KaTeX로 수식 렌더링: $...$, $$...$$)
ko/               한국어판 (같은 파일 이름, 각 페이지 상단에서 English ↔ 한국어 전환)
assets/css/style.css   공통 스타일 (색과 글꼴은 맨 위 :root 에서 변경)
assets/js/plotter.js   홈 화면의 위상 평면 그림 (감쇠 진동자 궤적)
assets/img/            작품 이미지 넣는 곳 (notes/ 아래는 노트 그림)
assets/js/math.js      노트 페이지 수식 렌더링 설정 (KaTeX 매크로)
assets/vendor/katex/   KaTeX 0.16 (외부 CDN 없이 사이트에 포함)
```

## 배포 (GitHub Pages)

1. GitHub에서 `realmkcha-coder.github.io` 라는 이름의 공개 저장소를 만듭니다.
2. 이 폴더의 파일을 전부 저장소 루트에 올립니다 (`index.html`이 루트에 있어야 함).
3. 저장소 Settings → Pages → Source를 `Deploy from a branch`, 브랜치 `main`, 폴더 `/ (root)`로 둡니다.
4. 1~2분 뒤 `https://realmkcha-coder.github.io` 에서 확인합니다.

개인 도메인을 쓰려면 Settings → Pages → Custom domain에 도메인을 넣고, 도메인 업체 DNS에 GitHub 안내대로 레코드를 추가하면 됩니다.

## 새 항목 추가

논문, 시 등 목록 항목은 모두 같은 형식의 `<li>` 블록입니다. 기존 블록 하나를 복사해 내용만 바꾸면 됩니다.
내용을 바꿀 때는 영어판(루트)과 한국어판(`ko/`)의 같은 이름 파일을 함께 고쳐 주세요.

## 로컬 미리보기

```
python3 -m http.server 8000
```
후 브라우저에서 `http://localhost:8000`.
