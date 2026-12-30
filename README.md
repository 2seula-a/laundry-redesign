# 세탁특공대 | 비공식 랜딩페이지 리디자인

LESS LAUNDRY, MORE LIFE. — 세탁은 맡기고, 일상은 가볍게.

사용자의 서비스 탐색과 이용 전환을 중심으로 구성한 개인 포트폴리오용 React/Vite 프로젝트입니다. 공식 사이트의 화면을 복제하지 않고 독자적인 레이아웃, 색상 및 생성 이미지로 설계했습니다.

## VS Code에서 실행

1. ZIP 압축을 풀고 `wash-swat-redesign` 폴더를 VS Code로 엽니다.
2. 터미널을 열고 아래 명령을 실행합니다. Node.js 20.19 이상(20.x) 또는 22.12 이상이 필요합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 로컬 주소(기본적으로 http://localhost:5173)를 브라우저에서 열면 됩니다.

빌드 및 빌드 미리보기:

```bash
npm run build
npm run preview
```

`vite.config.js`의 `base: './'`를 사용하여 일반적인 GitHub Pages의 저장소 하위 경로에서도 정적 에셋을 불러올 수 있도록 설정했습니다. 단일 페이지 앵커 이동 방식이므로 React Router를 사용하지 않습니다.

## 파일 구조

```
wash-swat-redesign/
├── public/
│   └── images/              # WEBP 이미지 7장
├── src/
│   ├── assets/fonts/       # 로컬 Pretendard Variable WOFF2 + 라이선스
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sections.jsx     # Hero / 서비스 / 과정 / 장점 / 가격 / 지역 / FAQ / CTA
│   │   ├── DownloadModal.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── content.js       # 텍스트, 이미지 파일명, 메뉴, 가격, 링크, FAQ
│   ├── styles/
│   │   ├── global.css       # CSS 변수, 폰트, 공통 버튼/레이아웃
│   │   ├── layout.css       # 헤더, 푸터, 모달
│   │   ├── sections.css     # 섹션별 스타일
│   │   └── responsive.css   # PC·태블릿·모바일 미디어쿼리
│   ├── App.jsx              # 섹션 연결과 공통 상태
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json       # 설치 버전 고정
└── README.md
```

## 구현 요소

- 앵커 내비게이션 및 모바일 펼침 메뉴
- 세탁 카테고리 필터와 선택 품목의 가격표 이동
- 서비스 이용 과정 스크롤 모션(미지원 또는 모션 축소 환경에서도 내용 유지)
- 서비스 장점 벤토 그리드
- 품목별 일반세탁 요금 필터
- 지역 검색 UI(시연용이며 실제 서비스 가능 조회를 수행하지 않음)
- FAQ 아코디언
- 모달 내 iOS/Android QR 전환 및 공식 앱 스토어 연결
- 모바일 고정 CTA, 키보드 접근 가능한 모달 및 버튼

## 수정 가이드

- 컬러, 글꼴, 공통 여백: `src/styles/global.css`의 `:root`
- 사진: `public/images` 내 WEBP 또는 `src/data/content.js`의 파일명
- 메인 카피 및 섹션 구조: `src/components/Sections.jsx`
- 헤더와 푸터: 각 JSX 컴포넌트 및 `layout.css`
- 필터, 가격, FAQ 데이터: `src/data/content.js`
- 화면 크기별 정렬 및 폰트: `src/styles/responsive.css`

Pretendard Variable 1.3.9 WOFF2 파일과 라이선스를 로컬에 포함했습니다. 외부 글꼴이나 원격 이미지 로딩을 필수로 사용하지 않습니다.

## 참고 및 유의

- 본 프로젝트는 공식 서비스가 아닌 비공식 개인 포트폴리오입니다.
- 참고: https://www.getwashswat.com/ 및 https://www.getwashswat.com/price
- 표시 요금은 2026-12-24 확인한 공식 일반 세탁 가격표의 일부이며 실제 요금·서비스 가능 여부는 공식 앱에서 확인해야 합니다.
- 생성 이미지와 독자적인 브랜드 워드마크는 본 리디자인 표현용이며 공식 사진이나 공식 로고가 아닙니다.
- 지역 검색은 백엔드/API 없이 입력한 지역을 확인하는 데모입니다. 주문·결제·실제 지역 조회 기능은 제공하지 않습니다.

## 검증

- Vite 프로덕션 빌드 성공
- Chromium 1440px, 900px, 768px, 390px, 320px에서 가로 넘침 및 JS 페이지 오류 없음
- 이미지 7장 로드 확인
- 서비스 필터, 품목별 요금 이동 및 전환, 지역 입력, FAQ 펼치기/닫기, 모바일 메뉴, QR 모달 및 Escape 닫기 동작 확인
