# 디자인 스펙 — 바디포지 피트니스

## 1. 컬러 시스템

| 용도 | HEX | 사용 위치 |
|:---|:---:|:---|
| **Primary** | `#FF6B35` | CTA 버튼, 강조 텍스트, 카운터 숫자 |
| **Primary Hover** | `#E55A2B` | 버튼 호버 |
| **Primary Glow** | `rgba(255,107,53,0.3)` | 버튼 글로우 효과 |
| **BG Dark** | `#1A1A2E` | 페이지 전체 배경 |
| **BG Alt** | `#16213E` | 교차 섹션 배경 (섹션 2, 4, 6) |
| **BG Card** | `#0F3460` | 카드 배경 |
| **Text Primary** | `#FFFFFF` | 본문 텍스트 (다크 배경 위) |
| **Text Secondary** | `#B0B8C8` | 서브 텍스트, 설명문 |
| **Text Muted** | `#6B7280` | 푸터, 보조 정보 |
| **Border** | `rgba(255,255,255,0.1)` | 카드 테두리 |
| **Overlay** | `rgba(26,26,46,0.7)` | 히어로/CTA Parallax 오버레이 |

---

## 2. 타이포그래피

| 구분 | 폰트 | 두께 | 크기 | 행간 |
|:---|:---|:---:|:---:|:---:|
| **H1 (히어로)** | Pretendard | 800 | 48px (mo: 32px) | 1.2 |
| **H2 (섹션 제목)** | Pretendard | 700 | 36px (mo: 26px) | 1.3 |
| **H3 (카드 제목)** | Pretendard | 600 | 22px (mo: 18px) | 1.4 |
| **Counter Number** | Inter | 800 | 56px (mo: 40px) | 1.0 |
| **Counter Label** | Pretendard | 400 | 16px (mo: 14px) | 1.5 |
| **Body** | Pretendard | 400 | 16px (mo: 15px) | 1.7 |
| **Price** | Inter | 700 | 20px | 1.0 |
| **Caption** | Pretendard | 400 | 14px (mo: 13px) | 1.5 |
| **Button** | Pretendard | 700 | 18px | 1.0 |
| **Nav** | Pretendard | 500 | 15px | 1.0 |

---

## 3. 간격 시스템 (Spacing)

| 토큰 | 값 | 사용 위치 |
|:---|:---:|:---|
| `--space-xs` | 4px | 아이콘-텍스트 간격 |
| `--space-sm` | 8px | 카드 내부 패딩 |
| `--space-md` | 16px | 요소 간 기본 간격 |
| `--space-lg` | 32px | 카드 패딩, 요소 그룹 간격 |
| `--space-xl` | 64px | 섹션 내부 패딩 |
| `--space-2xl` | 100px | 섹션 간 상하 패딩 |
| `--space-3xl` | 120px | 히어로/CTA 상하 패딩 |

---

## 4. 컴포넌트 스펙

### 로고 인트로 (Splash)
- 전체 화면 오버레이: `#1A1A2E`
- 로고: "BodyForge" 텍스트 (Inter, 700, 48px, `#FF6B35`)
- 애니메이션: opacity 0→1 + scale 0.8→1 (0.8s ease-out)
- 유지: 1초
- 퇴장: translateY(-100%) (0.6s)
- 총 소요 시간: ~2.5초

### 내비게이션 바 (Sticky)
- 높이: 72px
- 배경: `rgba(26,26,46,0.95)` + `backdrop-filter: blur(10px)`
- 로고: "BodyForge" (Primary 컬러)
- 메뉴: 5개 (프로그램 | 시설 | 트레이너 | 오시는 길 | 📞 상담)
- CTA 버튼: Primary 배경, 흰색 텍스트, border-radius 8px, 글로우 효과
- 모바일: 햄버거 메뉴 (슬라이드인 사이드바)
- 스크롤 시: box-shadow + 배경 opacity 증가

### CTA 버튼 (메인)
- 배경: `#FF6B35`
- 텍스트: `#FFFFFF`, 700 weight
- 패딩: 16px 40px
- border-radius: 12px
- 호버: 배경 `#E55A2B` + `translateY(-3px)` + `box-shadow: 0 8px 25px rgba(255,107,53,0.4)`
- 전환: `transition: all 0.3s ease`

### CTA 버튼 (보조/아웃라인)
- 배경: transparent
- 테두리: `2px solid #FF6B35`
- 텍스트: `#FF6B35`
- 호버: 배경 `#FF6B35`, 텍스트 `#FFFFFF`

### 카운트업 숫자
- 폰트: Inter, 800, 56px
- 색상: `#FF6B35`
- 라벨: Pretendard, 400, 16px, `#B0B8C8`
- 구분선: `rgba(255,255,255,0.1)` 세로 라인 (데스크톱)

### 프로그램 카드
- 배경: `#0F3460`
- 테두리: `1px solid rgba(255,255,255,0.1)`
- border-radius: 20px
- 패딩: 40px 32px
- 호버: border-color `#FF6B35` + `translateY(-6px)` + 오렌지 글로우
- 가격 태그: Primary 컬러, Inter 700

### 시설 갤러리 이미지
- border-radius: 16px
- 호버: `transform: scale(1.05)` + 캡션 오버레이 등장
- 캡션 오버레이: `rgba(26,26,46,0.8)` + 흰색 텍스트
- transition: 0.4s ease

### 트레이너 프로필 카드
- 배경: `#0F3460`
- 프로필 사진: 원형 (200×200px), border `3px solid #FF6B35`
- 이름: H3 스타일 (흰색)
- 직책: Primary 컬러 소문자
- 자격/전문: `#B0B8C8`

### 맨 위로 버튼
- 위치: 우하단 (right: 24px, bottom: 24px)
- 크기: 52×52px
- 배경: `#FF6B35`
- 아이콘: ↑ 화살표 (흰색)
- border-radius: 50%
- 글로우: `box-shadow: 0 4px 15px rgba(255,107,53,0.3)`
- 표시 조건: 스크롤 300px 이상

---

## 5. 애니메이션 스펙

| 효과 | 트리거 | CSS 속성 | 지속 시간 |
|:---|:---|:---|:---:|
| **로고 인트로** | 페이지 로드 | scale 0.8→1, opacity 0→1 → translateY(-100%) | 2.5s (총) |
| **타이핑 효과** | 인트로 종료 후 | 히어로 헤드라인 한 글자씩 타이핑 | 2.0s |
| **커서 깜빡** | 타이핑 종료 후 | border-right 깜빡 (커서 모양) | infinite |
| **Parallax** | 스크롤 | backgroundPositionY = scrollY * 0.5 | 실시간 |
| **페이드인 업** | Intersection Observer (0.1) | opacity 0→1, translateY(40px→0) | 0.7s |
| **순차 페이드인** | 카드 3개 delay | 카드1: 0s, 카드2: 0.2s, 카드3: 0.4s | 0.7s |
| **카운트업** | Intersection Observer | 0 → 목표 숫자 (easeOutCubic) | 2.0s |
| **블러→선명** | 이미지 로드 | filter: blur(10px)→blur(0) | 0.6s |
| **갤러리 호버** | :hover | scale(1.05) + 캡션 오버레이 등장 | 0.4s |
| **버튼 호버** | :hover | translateY(-3px), 글로우 강화 | 0.3s |
| **맨위로 버튼** | scrollY > 300px | opacity 0→1 | 0.3s |

---

## 6. 반응형 브레이크포인트

| 구분 | 범위 | 레이아웃 변화 |
|:---|:---|:---|
| **Desktop** | 1200px 이상 | 3열 카드, 4열 카운터, 3열 갤러리 |
| **Tablet** | 768px ~ 1199px | 2열 카드, 2열 카운터, 2열 갤러리 |
| **Mobile** | 767px 이하 | 1열 전체, 햄버거 메뉴, 폰트 축소 |

---

## 7. 이미지 에셋 목록

| # | 용도 | 사양 | 비고 |
|:---|:---|:---|:---|
| 1 | 히어로 Parallax 배경 | 1920×1080px, WebP | 체육관/운동 장면 (AI 생성) |
| 2 | 최종 CTA Parallax 배경 | 1920×800px, WebP | 역동적 운동 장면 (AI 생성) |
| 3 | 시설 갤러리 ×6 | 800×600px, WebP | 장비/인테리어 (AI 생성) |
| 4 | 트레이너 프로필 ×3 | 400×400px, WebP | 프로필 사진 (AI 생성) |
| 5 | 프로그램 아이콘 ×3 | 48×48px, SVG | 🎯👥🏋️ 아이콘 |
| 6 | 파비콘 | 32×32px, PNG | BodyForge 심볼 |
| 7 | OG 이미지 | 1200×630px, WebP | 카톡 공유 썸네일 |

---

## 8. SEO 메타 데이터 (옵션 4 선택)

```html
<title>바디포지 피트니스 | 마포 홍대 PT 전문 헬스장</title>
<meta name="description" content="홍대입구역 3분, PT 전문 트레이너 12명의 1:1 맞춤 퍼스널 트레이닝. 무료 체험 PT 제공. 월 10만원부터.">
<meta name="keywords" content="홍대 헬스장, 마포 PT, 퍼스널트레이닝, 피트니스, 홍대 피트니스">
<meta property="og:title" content="바디포지 피트니스 | 마포 홍대 PT 전문">
<meta property="og:description" content="첫 PT 1회 무료! 전문 트레이너가 만드는 1:1 맞춤 프로그램">
<meta property="og:image" content="/images/og-image.webp">
<meta property="og:type" content="website">
<link rel="canonical" href="https://bodyforge-fitness.pages.dev">
```
