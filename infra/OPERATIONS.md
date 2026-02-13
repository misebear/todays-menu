# 운영 환경 설정 가이드

## 환경변수 체크리스트

| 변수 | 필수 | 설명 |
|------|------|------|
| `DATABASE_URL` | ✅ | PostgreSQL 연결 문자열 (Supabase) |
| `SUPABASE_URL` | ✅ | Supabase 프로젝트 URL |
| `SUPABASE_ANON_KEY` | ✅ | Supabase 익명 키 |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Supabase 서비스 롤 키 |
| `NAVER_CLIENT_ID` | ✅ | 네이버 개발자 센터 앱 Client ID |
| `NAVER_CLIENT_SECRET` | ✅ | 네이버 개발자 센터 앱 Client Secret |
| `YOUTUBE_API_KEY` | ✅ | Google Cloud YouTube Data API v3 키 |
| `CRON_SECRET` | ✅ | Cron 엔드포인트 보안 토큰 |
| `COUPANG_PARTNER_TAG` | 권장 | 쿠팡 파트너스 태그 |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | 권장 | Google AdSense 클라이언트 ID |
| `GOOGLE_TRENDS_API_KEY` | 선택 | Google Trends API (알파) |

## Cron 스케줄

Vercel Cron이 UTC 기준으로 실행됩니다:
- `0 21 * * *` → KST 06:00
- `0 2 * * *` → KST 11:00
- `0 8 * * *` → KST 17:00
- `0 13 * * *` → KST 22:00

## Cron 실행 로그 확인 방법

1. **Vercel Dashboard** → Functions → `/api/cron/update` 로그
2. **직접 호출 테스트**: `curl -X POST https://your-domain.vercel.app/api/cron/update -H "Authorization: Bearer YOUR_CRON_SECRET"`
3. **로컬 테스트**: `curl http://localhost:3000/api/cron/update`

## 배포 절차

1. Vercel에 프로젝트 연결
2. 환경변수 설정
3. `npm run build` 성공 확인
4. 배포 → Cron 자동 활성화
