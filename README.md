# EduMall React 프로젝트

교육용 스마트 패드 전문 쇼핑몰 React 애플리케이션

## 프로젝트 구조

```
edumall-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # 헤더 컴포넌트
│   │   ├── Footer.jsx       # 푸터 컴포넌트
│   │   ├── ProductCard.jsx  # 상품 카드 컴포넌트
│   │   └── Sidebar.jsx      # 사이드바 컴포넌트
│   ├── pages/
│   │   ├── ProductList.jsx  # 상품 목록 페이지
│   │   └── ProductDetail.jsx # 상품 상세 페이지
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 기능

- **상품 목록 페이지**: 교육용 태블릿 제품들을 그리드 형태로 표시
- **상품 상세 페이지**: 제품의 상세 정보, 사양, 포함된 앱 정보 표시
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 화면 크기 지원
- **다크 모드**: 다크/라이트 테마 지원
- **라우팅**: React Router를 사용한 페이지 간 이동

## 설치 방법

1. 의존성 패키지 설치:
```bash
npm install
```

2. 개발 서버 실행:
```bash
npm run dev
```

3. 프로덕션 빌드:
```bash
npm run build
```

4. 프로덕션 미리보기:
```bash
npm run preview
```

## 기술 스택

- **React 18**: UI 라이브러리
- **React Router**: 클라이언트 사이드 라우팅
- **Vite**: 빌드 도구 및 개발 서버
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크
- **Google Fonts**: Lexend, Noto Sans KR
- **Material Symbols**: 아이콘

## 주요 페이지

### 상품 목록 페이지 (`/`)
- 카테고리별 필터링 사이드바
- 상품 카드 그리드
- 페이지네이션
- 정렬 옵션

### 상품 상세 페이지 (`/product/:id`)
- 이미지 갤러리
- 가격 정보 및 할인율
- 제품 사양
- 포함된 학습 앱
- 추천 학년
- 워런티 정보

## 컴포넌트 설명

- **Header**: 로고, 네비게이션, 검색, 장바구니, 사용자 아이콘
- **Footer**: 회사 정보, 고객센터, 앱 다운로드 링크
- **ProductCard**: 개별 상품 표시 카드
- **Sidebar**: 카테고리 필터링 메뉴

## 커스터마이징

### 색상 변경
`tailwind.config.js`에서 색상 테마를 수정할 수 있습니다:

```javascript
colors: {
  "primary": "#135bec",
  "secondary-red": "#e11d48",
  // ...
}
```

### 폰트 변경
`index.html`에서 Google Fonts 링크를 수정하고, `tailwind.config.js`에서 폰트 패밀리를 업데이트합니다.

## 라이선스

MIT License
