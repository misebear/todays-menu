import { NextRequest, NextResponse } from 'next/server';
import { calculateFoodRelevance, filterByFoodRelevance } from '@todays-menu/scoring';
import { fetchNaverTrends, extractTrendFeatures, DEFAULT_TREND_KEYWORDS } from '@todays-menu/trends';
import { generateCandidatesFromKeyword } from '@todays-menu/content';
import { findBestVideo } from '@todays-menu/video';
import {
    calculateTrendScore, calculateTrendScoreFinal, categorizeTrend,
    calculateEaseScore, calculateMenuScore, shouldRejectMenu, canBeTrendSlot,
    selectTrend3, selectSteady4, rerank, checkDiversityConstraints,
    type TrendFeatures, type MenuFeatures, type ScoredCandidate, type SteadyCandidate,
} from '@todays-menu/scoring';
import { generateId, type SupportedLocale } from '@todays-menu/shared';

// §6: Cron Pipeline — POST /api/cron/update
// Schedule: KST 06:00, 11:00, 17:00, 22:00
export async function POST(request: NextRequest) {
    // Verify cron secret
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET;

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const locale: SupportedLocale = 'ko-KR';
    const startTime = Date.now();
    const log: string[] = [];

    try {
        // ---- Step 1: Trend Collection ----
        log.push('Step 1: Collecting trends...');
        const naverData = await fetchNaverTrends(
            process.env.NAVER_CLIENT_ID,
            process.env.NAVER_CLIENT_SECRET,
            DEFAULT_TREND_KEYWORDS
        );
        log.push(`  Collected ${naverData.length} keywords from Naver`);

        // Google Trends: optional (alpha access), skip if not available
        // const googleData = await fetchGoogleTrends(...);

        // ---- Step 2: Keyword Refinement + FoodRelevance ----
        log.push('Step 2: Calculating FoodRelevance...');
        const keywordsWithRelevance = naverData.map(d => ({
            keyword: d.keyword,
            relevance: calculateFoodRelevance(d.keyword),
            trendData: d,
        }));

        const { passed, reserve } = filterByFoodRelevance(keywordsWithRelevance);
        log.push(`  Passed: ${passed.length}, Reserve: ${reserve.length}`);

        // ---- Step 3: TrendScoreFinal ----
        log.push('Step 3: Calculating TrendScoreFinal...');
        const features = passed.map((p, i) => {
            const trendData = keywordsWithRelevance[keywordsWithRelevance.findIndex(k => k.keyword === p.keyword)];
            const extracted = extractTrendFeatures(trendData.trendData);
            return {
                ...p,
                features: {
                    S: extracted.S,
                    M: extracted.M,
                    L: extracted.L,
                    C: extracted.C,
                    R: p.relevance,
                } as TrendFeatures,
            };
        });

        const allFeatures = features.map(f => f.features);
        const scoredKeywords = features.map(f => {
            const trendScore = calculateTrendScore(f.features, allFeatures);
            const scoreFinal = calculateTrendScoreFinal(trendScore, true, null); // Naver only
            return { ...f, trendScore, scoreFinal, category: categorizeTrend(scoreFinal) };
        });

        const trendKeywords = scoredKeywords.filter(k => k.category === 'trend');
        const reserveKeywords = scoredKeywords.filter(k => k.category === 'reserve');
        log.push(`  TrendPool: ${trendKeywords.length}, ReservePool: ${reserveKeywords.length}`);

        // ---- Step 4: Generate Menu Candidates ----
        log.push('Step 4: Generating menu candidates...');
        const trendCandidates = trendKeywords.flatMap(k =>
            generateCandidatesFromKeyword(k.keyword, k.scoreFinal, k.relevance, locale)
        );
        log.push(`  Generated ${trendCandidates.length} trend candidates`);

        // ---- Step 5: MenuScore + Cutoff ----
        log.push('Step 5: Calculating MenuScore...');
        const scoredCandidates: ScoredCandidate[] = trendCandidates
            .map(c => {
                const E = calculateEaseScore(
                    c.cook_time === 15 ? 5 : c.cook_time === 30 ? 7 : 10,
                    6,
                    c.cook_time
                );
                const mf: MenuFeatures = {
                    T: c.trend_score,
                    E,
                    A: 0.7,
                    D: 0.6,
                    P: 0.65,
                    Q: 0.85,
                };
                const menuScore = calculateMenuScore(mf);
                const rejection = shouldRejectMenu(mf);
                if (rejection.reject) return null;
                if (!canBeTrendSlot(mf)) return null;
                return { ...c, menuScore, features: mf };
            })
            .filter((c): c is ScoredCandidate => c !== null)
            .sort((a, b) => b.menuScore - a.menuScore)
            .slice(0, 60);

        log.push(`  After cutoff: ${scoredCandidates.length} candidates`);

        // ---- Step 6: Select Trend 3 + Steady 4 ----
        log.push('Step 6: Selecting final 7...');

        // Fallback if not enough trend candidates
        let trend3 = selectTrend3(scoredCandidates);
        if (trend3.length < 3 && reserveKeywords.length > 0) {
            log.push('  Fallback: Using reserve pool for trend slots');
            const reserveCandidates: ScoredCandidate[] = reserveKeywords
                .flatMap(k => generateCandidatesFromKeyword(k.keyword, k.scoreFinal, k.relevance, locale))
                .map(c => {
                    const E = calculateEaseScore(5, 6, c.cook_time);
                    const mf: MenuFeatures = { T: c.trend_score, E, A: 0.7, D: 0.6, P: 0.65, Q: 0.85 };
                    return { ...c, menuScore: calculateMenuScore(mf), features: mf };
                });
            trend3 = selectTrend3([...scoredCandidates, ...reserveCandidates]);
        }

        // Steady pool (built-in templates)
        const steadyPool: SteadyCandidate[] = generateSteadyPool(locale);
        const steady4 = selectSteady4(steadyPool, trend3);

        log.push(`  Selected: ${trend3.length} trend + ${steady4.length} steady`);

        // ---- Step 7: Rerank for home display ----
        const orderedMenus = rerank(trend3, steady4);
        const allMenus = [...trend3, ...steady4];
        const diversity = checkDiversityConstraints(allMenus);
        log.push(`  Diversity check: ${diversity.valid ? 'PASSED' : 'VIOLATIONS: ' + diversity.violations.join(', ')}`);

        // ---- Step 8-10 would be: image gen, YouTube search, i18n ----
        // These require external APIs (Supabase Storage, YouTube)
        log.push('Steps 8-10: Image gen, YouTube search, i18n (requires API keys)');

        // ---- Step 11: Save Snapshot ----
        const snapshot = {
            id: generateId(),
            locale,
            snapshot_date: new Date().toISOString().split('T')[0],
            version: 1, // Would increment from DB
            trend_menu_ids_json: trend3.map(m => m.id),
            steady_menu_ids_json: steady4.map(m => m.id),
            ordered_menu_ids_json: orderedMenus.map(m => m.id),
            created_at: new Date(),
        };

        log.push(`Snapshot created: ${snapshot.id}`);
        log.push(`Duration: ${Date.now() - startTime}ms`);

        return NextResponse.json({
            success: true,
            snapshot,
            stats: {
                totalKeywords: naverData.length,
                foodRelevantKeywords: passed.length,
                trendKeywords: trendKeywords.length,
                candidatesGenerated: trendCandidates.length,
                candidatesAfterCutoff: scoredCandidates.length,
                finalTrend: trend3.length,
                finalSteady: steady4.length,
                diversityCheck: diversity,
                durationMs: Date.now() - startTime,
            },
            log,
        });
    } catch (error) {
        console.error('[Cron] Pipeline error:', error);
        return NextResponse.json(
            { error: 'Pipeline failed', details: String(error), log },
            { status: 500 }
        );
    }
}

// Also allow GET for easy testing
export async function GET(request: NextRequest) {
    return POST(request);
}

// Generate steady pool candidates
function generateSteadyPool(locale: SupportedLocale): SteadyCandidate[] {
    const steadyMenus = [
        { title: '된장찌개', cuisine: '국물', cookTime: 30 as const, difficulty: 2 as const, tool: '냄비' },
        { title: '김치볶음밥', cuisine: '밥', cookTime: 15 as const, difficulty: 1 as const, tool: '프라이팬' },
        { title: '계란말이', cuisine: '간식', cookTime: 15 as const, difficulty: 1 as const, tool: '프라이팬' },
        { title: '에그토스트', cuisine: '간식', cookTime: 15 as const, difficulty: 1 as const, tool: '프라이팬' },
        { title: '참치김밥', cuisine: '밥', cookTime: 30 as const, difficulty: 2 as const, tool: '프라이팬' },
        { title: '비빔밥', cuisine: '밥', cookTime: 30 as const, difficulty: 2 as const, tool: '냄비' },
        { title: '잡채', cuisine: '면', cookTime: 30 as const, difficulty: 3 as const, tool: '프라이팬' },
        { title: '부대찌개', cuisine: '국물', cookTime: 30 as const, difficulty: 2 as const, tool: '냄비' },
        { title: '카레라이스', cuisine: '밥', cookTime: 30 as const, difficulty: 2 as const, tool: '냄비' },
        { title: '오이냉국', cuisine: '국물', cookTime: 15 as const, difficulty: 1 as const, tool: '냄비' },
    ];

    return steadyMenus.map(m => {
        const ingredientCount = m.difficulty <= 2 ? 5 : 8;
        const E = calculateEaseScore(ingredientCount, 6, m.cookTime);
        const features: MenuFeatures = { T: 0.3, E, A: 0.8, D: 0.5, P: 0.6, Q: 0.9 };
        return {
            id: generateId(),
            locale,
            keyword: m.title,
            menu_title: m.title,
            menu_slug: m.title.toLowerCase().replace(/\s/g, '-'),
            cuisine_tag: m.cuisine,
            cook_time: m.cookTime,
            difficulty: m.difficulty,
            reason: 'steady',
            trend_score: 0.3,
            food_relevance: 0.9,
            cooking_tool: m.tool,
            main_ingredient: m.title,
            created_at: new Date(),
            steadyScore: 0,
            features,
            seasonFit: 0.6,
            userFit: 0.5, // default when no user data
        };
    });
}
