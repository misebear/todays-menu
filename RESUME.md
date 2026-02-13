# 🔄 재시작 체크포인트 (2026-02-13)

## 프로젝트 개요
- **이름**: 오늘 뭐먹지? (Today's Menu)
- **구조**: npm 모노레포 — `apps/web` (Next.js) + `packages/*` (content, scoring, shared, trends, video)
- **배포 방식**: Vercel (클라우드) 또는 ngrok (자체 서버)

## 완료된 작업

### UI 리디자인
- `globals.css` — 따뜻한 크림/테라코타 컬러 팔레트, CSS 버그 수정 (미정의 변수 3개 추가, 중복 셀렉터 150줄 제거)
- `seed.ts` — 7개 메뉴 Pexels 이미지 + YouTube 검색 임베드
- `page.tsx` (홈) — img 태그 + 아날로그 카피 + footer (서비스소개/개인정보 링크)
- `m/[slug]/page.tsx` (상세) — 재료 이모지 + img 태그

### 배포 준비
- `vercel.json` — Vercel 빌드/크론 설정 (하루 1회 KST 06:00)
- `apps/web/public/manifest.json` — PWA 매니페스트
- `deploy/` — **독립 실행형 PWA** (ngrok/PWABuilder용)
  - `index.html` (893줄, 모든 메뉴 내장)
  - `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`
- `layout.tsx` — PWA 메타태그 + AdSense placeholder (주석 상태)
- `privacy/page.tsx` — 개인정보처리방침

## 다음 단계

### 방법 A: ngrok 자체 서버 → Play Store
1. `deploy/` 폴더를 로컬 서버로 실행 (예: `npx serve deploy`)
2. ngrok으로 HTTPS 공개 URL 생성 (`ngrok http 3000`)
3. PWABuilder(pwabuilder.com)에서 ngrok URL 입력 → `.aab` 생성
4. Play Console → `.aab` 업로드 → 출시

### 방법 B: Vercel 클라우드 배포
1. GitHub 레포 생성 + push
2. Vercel에서 프로젝트 import (Root: `.`)
3. 환경변수 설정 (CRON_SECRET, NAVER_*, YOUTUBE_API_KEY)
4. 배포 후 PWABuilder로 `.aab` 생성

### 수익화
- Google AdSense 가입 → `layout.tsx` 주석 해제 + 퍼블리셔 ID 교체
- 네이버/YouTube API 키 발급

## 상세 가이드
- 배포 가이드: `brain/09eef3ae.../deployment_guide.md`
- 빌드 가이드: `brain/aadeee3a.../build_guide.md`
- 워크스루: `brain/dcca17e3.../walkthrough.md`

## 열려있던 파일
- `packages/scoring/package.json`
- `apps/web/package.json`
- `packages/video/src/index.ts`
- `packages/content/src/index.ts`
- `packages/trends/src/index.ts`
