// ============================================================
// @todays-menu/trends — Naver Datalab + Google Trends Connectors
// ============================================================
import { type TrendSource, type SupportedLocale, generateId } from '@todays-menu/shared';

export interface RawTrendData {
    keyword: string;
    source: TrendSource;
    locale: SupportedLocale;
    dailyValues: number[]; // last 7 days
    capturedAt: Date;
}

export interface TrendFeatureExtraction {
    keyword: string;
    S: number; // surge rate
    M: number; // momentum
    L: number; // persistence
    C: number; // magnitude
}

// ---- Feature Extraction from daily values ----
export function extractTrendFeatures(data: RawTrendData): TrendFeatureExtraction {
    const vals = data.dailyValues;
    if (vals.length < 3) {
        return { keyword: data.keyword, S: 0, M: 0, L: 0, C: 0 };
    }

    // S: surge rate = recent 1-2 days avg / previous 5 days avg
    const recent = vals.slice(-2);
    const previous = vals.slice(0, -2);
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const prevAvg = previous.length > 0 ? previous.reduce((a, b) => a + b, 0) / previous.length : 1;
    const S = prevAvg > 0 ? recentAvg / prevAvg : recentAvg;

    // M: momentum = linear slope of last 3 days (normalized)
    const last3 = vals.slice(-3);
    const slope = (last3[last3.length - 1] - last3[0]) / (last3.length - 1);
    const M = slope;

    // L: persistence = ratio of up days in last 7
    let upDays = 0;
    for (let i = 1; i < vals.length; i++) {
        if (vals[i] > vals[i - 1]) upDays++;
    }
    const L = vals.length > 1 ? upDays / (vals.length - 1) : 0;

    // C: magnitude (average of absolute values)
    const C = vals.reduce((a, b) => a + b, 0) / vals.length;

    return { keyword: data.keyword, S, M, L, C };
}

// ---- Naver Datalab API Connector ----
export async function fetchNaverTrends(
    clientId: string | undefined,
    clientSecret: string | undefined,
    keywords: string[]
): Promise<RawTrendData[]> {
    if (!clientId || !clientSecret) {
        console.log('[Trends] Naver API keys not configured, using mock data');
        return getMockNaverTrends();
    }

    try {
        // Naver Datalab API: POST https://openapi.naver.com/v1/datalab/search
        // Group up to 5 keywords per request
        const results: RawTrendData[] = [];
        const groups = [];
        for (let i = 0; i < keywords.length; i += 5) {
            groups.push(keywords.slice(i, i + 5));
        }

        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 7);

        for (const group of groups) {
            const body = {
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0],
                timeUnit: 'date',
                keywordGroups: group.map(kw => ({
                    groupName: kw,
                    keywords: [kw],
                })),
            };

            const response = await fetch('https://openapi.naver.com/v1/datalab/search', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Naver-Client-Id': clientId,
                    'X-Naver-Client-Secret': clientSecret,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                console.error(`[Trends] Naver API error: ${response.status}`);
                continue;
            }

            const data = await response.json();
            if (data.results) {
                for (const result of data.results) {
                    const dailyValues = (result.data || []).map((d: { ratio: number }) => d.ratio);
                    results.push({
                        keyword: result.title,
                        source: 'naver',
                        locale: 'ko-KR',
                        dailyValues,
                        capturedAt: new Date(),
                    });
                }
            }
        }

        return results;
    } catch (error) {
        console.error('[Trends] Naver API fetch failed:', error);
        return getMockNaverTrends();
    }
}

// ---- Google Trends (stub — requires alpha access) ----
export async function fetchGoogleTrends(
    _apiKey: string | undefined,
    _keywords: string[]
): Promise<RawTrendData[] | null> {
    // Google Trends API is alpha-only; return null to signal unavailability
    console.log('[Trends] Google Trends API not available (alpha access required)');
    return null;
}

// ---- Mock Data for Development ----
function getMockNaverTrends(): RawTrendData[] {
    const mockKeywords = [
        '크로플', '마라탕', '로제떡볶이', '연어덮밥', '감자전',
        '소떡소떡', '참치김밥', '두부조림', '계란말이', '불닭볶음면',
        '오이냉국', '된장찌개', '김치볶음밥', '비빔밥', '잡채',
        '닭갈비', '부대찌개', '카레라이스', '김치찜', '감바스',
        '명란파스타', '떡국', '수제버거', '스키야키', '에그타르트',
        '연예인', '주식시세', '정치뉴스', '날씨서울', '축구결과',
    ];

    return mockKeywords.map(keyword => {
        // Generate realistic-looking trend data
        const base = Math.random() * 60 + 20;
        const trending = Math.random() > 0.5;
        const dailyValues = Array.from({ length: 7 }, (_, i) => {
            const noise = (Math.random() - 0.5) * 15;
            if (trending) {
                return Math.max(0, base + i * (Math.random() * 12) + noise);
            }
            return Math.max(0, base + noise);
        });

        return {
            keyword,
            source: 'naver' as TrendSource,
            locale: 'ko-KR' as SupportedLocale,
            dailyValues,
            capturedAt: new Date(),
        };
    });
}

// ---- Default Trend Keywords (seed for initial run) ----
export const DEFAULT_TREND_KEYWORDS = [
    '크로플', '마라탕', '로제떡볶이', '연어덮밥', '감자전',
    '소떡소떡', '참치김밥', '두부조림', '계란말이', '불닭볶음면',
    '오이냉국', '된장찌개', '김치볶음밥', '비빔밥', '잡채',
    '닭갈비', '부대찌개', '카레라이스', '김치찜', '감바스',
    '명란파스타', '에그타르트', '수제버거', '궁중떡볶이', '치킨마요덮밥',
];
