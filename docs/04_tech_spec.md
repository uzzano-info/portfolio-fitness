# 기술 스펙 — 바디포지 피트니스

## 기술 스택

| 항목 | 선택 | 이유 |
|:---|:---|:---|
| **HTML** | HTML5 Semantic | 접근성 + SEO |
| **CSS** | Vanilla CSS (Custom Properties) | 의존성 없음, 경량 |
| **JavaScript** | Vanilla JS (ES6+) | 프레임워크 불필요, 번들 최소화 |
| **폰트** | Pretendard (CDN) + Inter (Google Fonts) | 한글 최적화 + 숫자 전용 |
| **배포** | Cloudflare Pages | 무료, 글로벌 CDN, HTTPS |
| **도메인** | `bodyforge-fitness.pages.dev` | 기본 제공 |

---

## 파일 구조

```
portfolio-fitness/
├── index.html              # 메인 페이지
├── css/
│   └── style.css           # 전체 스타일 (디자인 토큰 + 컴포넌트)
├── js/
│   ├── main.js             # 메인 인터랙션
│   ├── typing.js           # 타이핑 효과 모듈
│   ├── counter.js          # 카운트업 애니메이션 모듈
│   └── parallax.js         # 시차 스크롤 모듈
├── images/
│   ├── hero-bg.webp        # 히어로 Parallax 배경
│   ├── cta-bg.webp         # 최종 CTA Parallax 배경
│   ├── gallery/            # 시설 갤러리 (6장)
│   │   ├── gym-01.webp
│   │   ├── gym-02.webp
│   │   ├── gym-03.webp
│   │   ├── gym-04.webp
│   │   ├── gym-05.webp
│   │   └── gym-06.webp
│   ├── trainers/           # 트레이너 프로필 (3장)
│   │   ├── trainer-01.webp
│   │   ├── trainer-02.webp
│   │   └── trainer-03.webp
│   ├── favicon.png
│   └── og-image.webp
├── docs/                   # 기획 문서 (배포 제외)
│   ├── 01_project_brief.md
│   ├── 02_content_outline.md
│   ├── 03_design_spec.md
│   └── 04_tech_spec.md
└── README.md
```

---

## HTML 구조 (시맨틱)

```html
<body>
  <!-- 로고 인트로 -->
  <div id="splash">
    <span class="logo-text">BodyForge</span>
  </div>

  <!-- Sticky Navigation -->
  <header id="header">
    <nav>
      <a class="logo">BodyForge</a>
      <ul class="nav-menu">
        <li><a href="#programs">프로그램</a></li>
        <li><a href="#gallery">시설</a></li>
        <li><a href="#trainers">트레이너</a></li>
        <li><a href="#location">오시는 길</a></li>
        <li><a href="tel:..." class="nav-cta">📞 상담</a></li>
      </ul>
      <button class="hamburger">☰</button>
    </nav>
  </header>

  <main>
    <!-- 섹션 1: 히어로 -->
    <section id="hero" class="parallax-bg">
      <div class="hero-overlay">
        <h1 class="typing-target">당신의 한계는, 아직 시작도 안 했습니다.</h1>
        <p>서브 카피</p>
        <div class="hero-cta-group">
          <a href="tel:..." class="btn-primary">🏋️ 무료 체험 PT 신청</a>
          <a href="tel:..." class="btn-outline">📞 전화 상담</a>
        </div>
      </div>
    </section>

    <!-- 섹션 2: 실적 카운터 -->
    <section id="stats">
      <div class="counter-grid">
        <div class="counter-item" data-target="3000" data-suffix="+">
          <span class="counter-number">0</span>
          <span class="counter-label">누적 회원 수</span>
        </div>
        <!-- ... x4 -->
      </div>
    </section>

    <!-- 섹션 3: 프로그램 -->
    <section id="programs">
      <h2>나에게 맞는 트레이닝을 선택하세요</h2>
      <div class="card-grid">
        <article class="program-card">카드1</article>
        <article class="program-card">카드2</article>
        <article class="program-card">카드3</article>
      </div>
    </section>

    <!-- 섹션 4: 시설 갤러리 -->
    <section id="gallery">
      <h2>프리미엄 시설을 직접 확인하세요</h2>
      <div class="gallery-grid">
        <figure class="gallery-item">
          <img loading="lazy" src="..." alt="...">
          <figcaption>캡션</figcaption>
        </figure>
        <!-- ... x6 -->
      </div>
    </section>

    <!-- 섹션 5: 트레이너 -->
    <section id="trainers">
      <h2>당신의 변화를 함께할 트레이너</h2>
      <div class="trainer-grid">
        <article class="trainer-card">프로필1</article>
        <article class="trainer-card">프로필2</article>
        <article class="trainer-card">프로필3</article>
      </div>
    </section>

    <!-- 섹션 6: 오시는 길 -->
    <section id="location">
      <h2>오시는 길</h2>
      <div class="info-grid">
        <div class="location-info">위치 정보</div>
        <div class="hours-info">영업시간표</div>
      </div>
    </section>

    <!-- 섹션 7: 최종 CTA -->
    <section id="final-cta" class="parallax-bg">
      <div class="cta-overlay">
        <h2>첫 PT 1회, 무료로 체험해 보세요.</h2>
        <p>서브 카피</p>
        <a href="tel:..." class="btn-primary btn-lg">📞 무료 체험 PT 신청</a>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer>
    <p>© 2026 BodyForge Fitness.</p>
  </footer>

  <!-- 맨 위로 버튼 -->
  <button id="scroll-top" aria-label="맨 위로">↑</button>
</body>
```

---

## JavaScript 기능 명세

### 1. 로고 인트로 (splash)
```
- 페이지 로드 시 #splash 전체 화면 표시
- 로고 텍스트: opacity 0→1, scale 0.8→1 (0.8s)
- 1초 유지
- #splash: translateY(-100%) (0.6s)
- 완료 후 #splash를 display:none 처리
- 인트로 종료 후 타이핑 효과 시작
```

### 2. 타이핑 효과 (typing.js)
```
- 대상: .typing-target 요소의 텍스트
- 동작: 텍스트를 한 글자씩 추가 (60ms 간격)
- 완료 후: 커서(border-right) 깜빡 효과 (CSS animation)
- 인트로 종료 콜백에서 호출
```

### 3. 카운트업 (counter.js)
```
- 대상: .counter-number 요소
- data-target: 목표 숫자
- data-suffix: "+" 등 접미사
- 트리거: Intersection Observer (threshold 0.3)
- 알고리즘: easeOutCubic으로 0 → target까지 2초 동안 카운트
- 1회만 실행 (once: true)
```

### 4. Parallax 배경 (parallax.js)
```
- 대상: .parallax-bg 요소
- 동작: scroll 이벤트에서 backgroundPositionY 조정
- 공식: backgroundPositionY = (scrollY - sectionTop) * 0.4 + "px"
- 성능: requestAnimationFrame 활용
- 모바일에서는 Parallax 비활성화 (성능 이유)
```

### 5. 스크롤 페이드인 (main.js)
```
- Intersection Observer API (threshold: 0.1)
- 대상: .fade-in 클래스
- 동작: viewport 진입 시 .visible 클래스 추가
- CSS: opacity 0→1, translateY(40px→0), transition 0.7s
- 카드 순차: .fade-in-delay-1 ~ .fade-in-delay-3 (delay 0.2s씩)
```

### 6. 고정 내비 + 배경 변화 (main.js)
```
- scrollY > 0 → .scrolled 클래스 (배경 opacity 증가 + shadow)
- throttle(16ms) 적용
```

### 7. 부드러운 스크롤 + 모바일 메뉴 (main.js)
```
- nav 링크 클릭 → scrollIntoView({ behavior: 'smooth', block: 'start' })
- offset: header 높이(72px) 보정
- 모바일: 햄버거 클릭 → .nav-menu.active (slideIn)
- 메뉴 항목 클릭 시 자동 닫힘
```

### 8. 이미지 Lazy Load + 블러 (main.js)
```
- <img loading="lazy"> 네이티브 활용
- 초기: filter: blur(10px), transform: scale(1.05)
- img.onload → .loaded 클래스 → blur(0), scale(1)
```

### 9. 갤러리 호버 효과 (CSS only)
```
- .gallery-item:hover img { transform: scale(1.05) }
- .gallery-item:hover figcaption { opacity: 1 }
```

### 10. 맨 위로 버튼 (main.js)
```
- scrollY > 300 → #scroll-top 표시
- 클릭 → window.scrollTo({ top: 0, behavior: 'smooth' })
```

---

## 성능 목표

| 지표 | 목표 | 비고 |
|:---|:---:|:---|
| Lighthouse Performance | 90+ | Parallax + 이미지가 많아 Standard보다 약간 낮음 |
| First Contentful Paint | < 1.5s | 인트로 종료 후 측정 |
| Largest Contentful Paint | < 2.5s | 히어로 이미지 기준 |
| Total Bundle Size (HTML+CSS+JS) | < 50KB | 이미지 제외 |
| 이미지 총 용량 | < 2MB | WebP 변환, 압축 |
| 모바일 Parallax | 비활성화 | 성능 최적화 |

---

## SEO 체크리스트 (옵션 4 선택)

- [ ] `<title>`: "바디포지 피트니스 | 마포 홍대 PT 전문 헬스장"
- [ ] `<meta description>`: 핵심 키워드 포함 155자
- [ ] Open Graph 메타 (og:title, og:description, og:image)
- [ ] `<link rel="canonical">`
- [ ] 시맨틱 HTML: header, nav, main, section, article, footer
- [ ] Heading 구조: H1 1개 → H2 × 6 →H3
- [ ] 이미지 alt 텍스트 전부 작성
- [ ] lang="ko" 설정
- [ ] robots.txt, sitemap.xml 생성
- [ ] JSON-LD 구조화 데이터 (LocalBusiness)

---

## OG 썸네일 체크리스트 (옵션 5 선택)

- [ ] `og:image` (1200×630px)
- [ ] `og:title` (30자 이내)
- [ ] `og:description` (80자 이내)
- [ ] `<link rel="icon">` 파비콘
- [ ] `<link rel="apple-touch-icon">` iOS 아이콘
- [ ] Twitter Card 메타 태그도 함께 세팅

---

## 배포 절차

1. GitHub 저장소 생성: `portfolio-fitness`
2. 이미지 에셋 AI 생성 → WebP 변환 → `/images/` 배치
3. 개발 완료 후 push
4. Cloudflare Pages 연결: GitHub 저장소 선택
5. 빌드 설정: 프레임워크 없음 (Static HTML)
6. 배포 완료 → `bodyforge-fitness.pages.dev`
7. Lighthouse 성능 테스트 실행
8. 포트폴리오 썸네일 촬영 (맥북 + 아이폰 목업)
