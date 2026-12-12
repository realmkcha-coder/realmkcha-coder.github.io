# Minkyu Cha — personal site

빌드 도구 없이 HTML/CSS만으로 된 정적 사이트입니다. GitHub Pages에 그대로 올리면 됩니다.

## 구조

```
index.html        홈: 소개 + 연구/예술 요약
research.html     제어공학 연구 (관심사, 프로젝트, 논문, 경력, 학력)
art.html          예술 활동 (작가 노트, 작품, 전시)
other.html        기타 (노트, 발표, 배경)
assets/css/style.css   공통 스타일 (색과 글꼴은 맨 위 :root 에서 변경)
assets/js/plotter.js   홈 화면의 위상 평면 그림 (감쇠 진동자 궤적)
assets/img/            작품 이미지 넣는 곳
```

## 배포 (GitHub Pages)

1. GitHub에서 `realmkcha-coder.github.io` 라는 이름의 공개 저장소를 만듭니다.
2. 이 폴더의 파일을 전부 저장소 루트에 올립니다 (`index.html`이 루트에 있어야 함).
3. 저장소 Settings → Pages → Source를 `Deploy from a branch`, 브랜치 `main`, 폴더 `/ (root)`로 둡니다.
4. 1~2분 뒤 `https://realmkcha-coder.github.io` 에서 확인합니다.

개인 도메인을 쓰려면 Settings → Pages → Custom domain에 도메인을 넣고, 도메인 업체 DNS에 GitHub 안내대로 레코드를 추가하면 됩니다.

## 채워야 할 곳

`[대괄호]`로 된 부분이 모두 자리표시자입니다. 터미널에서 아래 명령으로 남은 곳을 찾을 수 있습니다.

```
grep -n "\[" *.html
```

- 연락처: 모든 페이지 하단 footer의 이메일, GitHub, Google Scholar 주소
- research.html: EAAI 논문의 저자 순서, 연도, DOI
- art.html / index.html: 작가 소개, 작품, 전시

## 새 항목 추가

논문, 작품, 전시는 모두 같은 형식의 `<li>` 블록입니다. 기존 블록 하나를 복사해 내용만 바꾸면 됩니다.
작품 이미지는 `assets/img/`에 넣고 `<div class="frame">[Image]</div>`를
`<div class="frame"><img src="assets/img/파일명.jpg" alt="작품 설명"></div>`로 바꿉니다.

## 로컬 미리보기

```
python3 -m http.server 8000
```
후 브라우저에서 `http://localhost:8000`.
