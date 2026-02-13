# 🍽️ 오늘 뭐먹지? — What Should I Eat Today?

> 트렌드 기반 AI 메뉴 추천 서비스 | Trend-based daily menu recommendation app

## ✨ Features

- **오늘의 추천 7개**: 트렌드 3 + 스테디 4 메뉴 조합
- **자동 업데이트**: 하루 4회 트렌드 분석 (KST 06/11/17/22시)
- **레시피/장보기/팁**: 자체 생성 콘텐츠 (스크래핑 없음)
- **YouTube 영상 임베드**: 관련 레시피 영상 자동 부착
- **쿠팡 파트너스**: 장보기 바로가기 (필수/대체/가성비)
- **i18n 6개 언어**: 🇰🇷 🇺🇸 🇯🇵 🇨🇳 🇪🇸 🇫🇷
- **A/B 카피 테스트**: 원라이너 A/B 자동 교대 노출

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

## 📁 Project Structure

```
/apps/web           Next.js App Router (frontend + API)
/packages/shared    Types, constants, i18n config, utils
/packages/trends    Naver Datalab + Google Trends connectors
/packages/scoring   FoodRelevance, TrendScore, MenuScore algorithms
/packages/content   Menu/recipe/tip generation + validation
/packages/video     YouTube search, VideoScore, embed URL builder
/infra              Env vars, deployment, cron documentation
```

## 🔑 Environment Variables

See [.env.example](.env.example) for the full list. Key variables:

| Variable | Required | Description |
|----------|----------|-------------|
| `NAVER_CLIENT_ID/SECRET` | ✅ | 네이버 데이터랩 API |
| `YOUTUBE_API_KEY` | ✅ | YouTube Data API v3 |
| `DATABASE_URL` | ✅ | Supabase PostgreSQL |
| `CRON_SECRET` | ✅ | Cron endpoint auth |
| `COUPANG_PARTNER_TAG` | 권장 | 쿠팡 파트너스 |

> **Note**: The app runs in **demo mode** without API keys, using built-in seed data.

## 🔄 Cron Pipeline

Automated 4x daily (KST 06:00, 11:00, 17:00, 22:00):

1. Trend collection (Naver Datalab)
2. FoodRelevance filtering (§7)
3. TrendScoreFinal calculation (§8)
4. Menu candidate generation (§9)
5. MenuScore + cutoffs (§10)
6. Trend 3 + Steady 4 selection (§11)
7. Recipe/shopping/tip generation (§12)
8. Hero image creation (§13)
9. YouTube video search & cache (§14)
10. i18n localization (§15)
11. Snapshot save

## 🧪 Test Cron Locally

```bash
curl http://localhost:3000/api/cron/update
```

## 🌐 Deployment (Vercel)

1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy → Cron auto-activates

## 📋 Next Improvements

- User accounts & personalized recommendations
- Push notifications for daily menus
- Community recipe sharing
- Mobile app (React Native)
- A/B copy analytics dashboard
- ML-based food preference learning
