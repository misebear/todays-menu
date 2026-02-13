// ============================================================
// @todays-menu/scoring — FoodRelevance, TrendScore, MenuScore, Selection
// ============================================================
import {
    clamp, normalize, percentile,
    TREND_SCORE_WEIGHTS, SOURCE_BOOST, TREND_CUTOFFS,
    FOOD_RELEVANCE_CUTOFFS,
    MENU_SCORE_WEIGHTS, MENU_CUTOFFS,
    SELECTION_PENALTIES, DIVERSITY_CONSTRAINTS,
    STEADY_SCORE_WEIGHTS,
    type MenuCandidate, type CuisineCategory,
} from '@todays-menu/shared';

// ---- Food Tokens for Korean keywords ----
const FOOD_TOKENS = [
    '밥', '면', '국', '탕', '찌개', '볶음', '구이', '조림', '찜', '튀김', '전', '무침',
    '비빔', '덮밥', '죽', '카레', '파스타', '스테이크', '샐러드', '샌드위치', '피자',
    '치킨', '햄버거', '초밥', '라멘', '우동', '소바', '떡볶이', '김밥', '만두',
    '두부', '계란', '달걀', '돼지', '소고기', '닭', '새우', '연어', '참치', '오징어',
    '감자', '고구마', '양파', '마늘', '고추', '토마토', '버섯', '브로콜리', '아보카도',
    '에어프라이어', '오븐', '프라이팬', '전자레인지', '냄비',
    '레시피', '요리', '맛집', '배달', '먹방', '맛있', '간식', '야식', '디저트', '케이크',
    '빵', '쿠키', '브런치', '간편식', '밀키트', '다이어트', '건강식', '한식', '중식',
    '일식', '양식', '분식', '안주',
];

const EXCLUDED_PATTERNS = [
    /연예/, /스캔들/, /사건/, /사고/, /논란/, /정치/, /선거/, /주식/, /코인/,
    /부동산/, /이혼/, /결혼/, /열애/, /성폭력/, /범죄/, /살인/, /자살/,
];

// §7: FoodRelevance
export function calculateFoodRelevance(keyword: string): number {
    const lower = keyword.toLowerCase();

    // Exclusion check
    for (const pattern of EXCLUDED_PATTERNS) {
        if (pattern.test(lower)) return 0;
    }

    let score = 0;
    let tokenMatches = 0;

    for (const token of FOOD_TOKENS) {
        if (lower.includes(token)) {
            tokenMatches++;
        }
    }

    // Menu/ingredient/cooking token bonus
    if (tokenMatches >= 1) score += 0.3;
    if (tokenMatches >= 2) score += 0.15;
    if (tokenMatches >= 3) score += 0.1;

    // 맛집/배달 context
    if (lower.includes('맛집') || lower.includes('배달')) score += 0.1;

    // Show/meme check (standalone = reserve, with food = pass)
    const memePatterns = [/먹방/, /챌린지/, /asmr/, /리뷰/];
    const isMeme = memePatterns.some(p => p.test(lower));
    if (isMeme && tokenMatches === 0) score = Math.max(score, 0.5); // reserve
    if (isMeme && tokenMatches > 0) score += 0.1;

    return clamp(score, 0, 1);
}

export function filterByFoodRelevance(keywords: Array<{ keyword: string; relevance: number }>) {
    return {
        passed: keywords.filter(k => k.relevance >= FOOD_RELEVANCE_CUTOFFS.PASS),
        reserve: keywords.filter(k => k.relevance >= FOOD_RELEVANCE_CUTOFFS.RESERVE && k.relevance < FOOD_RELEVANCE_CUTOFFS.PASS),
        rejected: keywords.filter(k => k.relevance < FOOD_RELEVANCE_CUTOFFS.RESERVE),
    };
}

// §8: TrendScoreFinal
export interface TrendFeatures {
    S: number; // surge rate
    M: number; // momentum
    L: number; // persistence
    C: number; // magnitude
    R: number; // food relevance
}

export function calculateTrendScore(features: TrendFeatures, allFeatures: TrendFeatures[]): number {
    // Calculate p20/p80 for normalization from the batch
    const getValues = (key: keyof TrendFeatures) => allFeatures.map(f => f[key]);

    const normS = normalize(features.S, percentile(getValues('S'), 20), percentile(getValues('S'), 80));
    const normM = normalize(features.M, percentile(getValues('M'), 20), percentile(getValues('M'), 80));
    const normL = normalize(features.L, percentile(getValues('L'), 20), percentile(getValues('L'), 80));
    const normC = normalize(features.C, percentile(getValues('C'), 20), percentile(getValues('C'), 80));

    return (
        TREND_SCORE_WEIGHTS.S * normS +
        TREND_SCORE_WEIGHTS.M * normM +
        TREND_SCORE_WEIGHTS.L * normL +
        TREND_SCORE_WEIGHTS.C * normC +
        TREND_SCORE_WEIGHTS.R * features.R
    );
}

export function getSourceBoost(naverTrending: boolean, googleTrending: boolean | null): number {
    if (googleTrending === null) return SOURCE_BOOST.SINGLE; // Google unavailable
    if (naverTrending && googleTrending) return SOURCE_BOOST.BOTH_UP;
    if (naverTrending !== googleTrending) return SOURCE_BOOST.MIXED;
    return SOURCE_BOOST.SINGLE;
}

export function calculateTrendScoreFinal(
    trendScore: number,
    naverTrending: boolean,
    googleTrending: boolean | null
): number {
    return trendScore * getSourceBoost(naverTrending, googleTrending);
}

export function categorizeTrend(scoreFinal: number): 'trend' | 'reserve' | 'reject' {
    if (scoreFinal >= TREND_CUTOFFS.TREND_POOL) return 'trend';
    if (scoreFinal >= TREND_CUTOFFS.RESERVE_POOL) return 'reserve';
    return 'reject';
}

// §10: MenuScore
export interface MenuFeatures {
    T: number; // trend fit
    E: number; // ease of execution
    A: number; // accessibility
    D: number; // diversity contribution
    P: number; // partner fit
    Q: number; // validation quality
}

// §10.2: E calculation (rule-fixed)
export function calculateEaseScore(ingredientCount: number, stepCount: number, cookTimeMinutes: number): number {
    let score = 0.30; // base
    // Ingredients
    if (ingredientCount <= 6) score += 0.30;
    else if (ingredientCount <= 10) score += 0.15;
    // Steps
    if (stepCount >= 6 && stepCount <= 10) score += 0.20;
    else if (stepCount >= 11 && stepCount <= 14) score += 0.10;
    // Time
    if (cookTimeMinutes >= 15 && cookTimeMinutes <= 30) score += 0.20;
    else if (cookTimeMinutes >= 31 && cookTimeMinutes <= 45) score += 0.10;

    return clamp(score, 0, 1);
}

export function calculateMenuScore(features: MenuFeatures): number {
    return (
        MENU_SCORE_WEIGHTS.T * features.T +
        MENU_SCORE_WEIGHTS.E * features.E +
        MENU_SCORE_WEIGHTS.A * features.A +
        MENU_SCORE_WEIGHTS.D * features.D +
        MENU_SCORE_WEIGHTS.P * features.P +
        MENU_SCORE_WEIGHTS.Q * features.Q
    );
}

// §10.4: Forced cutoffs
export function shouldRejectMenu(features: MenuFeatures): { reject: boolean; reason?: string } {
    if (features.E < MENU_CUTOFFS.E_MIN) return { reject: true, reason: 'E < 0.45' };
    if (features.Q < MENU_CUTOFFS.Q_MIN) return { reject: true, reason: 'Q < 0.70' };
    return { reject: false };
}

export function canBeTrendSlot(features: MenuFeatures): boolean {
    return features.P >= MENU_CUTOFFS.P_MIN_TREND;
}

// §11: Selection Algorithm (Trend 3 + Steady 4)
export interface ScoredCandidate extends MenuCandidate {
    menuScore: number;
    features: MenuFeatures;
}

export function selectTrend3(
    pool: ScoredCandidate[]
): ScoredCandidate[] {
    const sorted = [...pool].sort((a, b) => b.menuScore - a.menuScore);
    const selected: ScoredCandidate[] = [];

    for (const candidate of sorted) {
        if (selected.length >= 3) break;

        let adjustedScore = candidate.menuScore;
        for (const s of selected) {
            if (s.cuisine_tag === candidate.cuisine_tag) adjustedScore *= SELECTION_PENALTIES.SAME_CATEGORY;
            if (s.main_ingredient === candidate.main_ingredient) adjustedScore *= SELECTION_PENALTIES.SAME_INGREDIENT;
            if (s.cooking_tool === candidate.cooking_tool) adjustedScore *= SELECTION_PENALTIES.SAME_TOOL;
        }

        if (adjustedScore > 0) {
            selected.push({ ...candidate, menuScore: adjustedScore });
        }
    }

    return selected;
}

export interface SteadyCandidate extends MenuCandidate {
    steadyScore: number;
    features: MenuFeatures;
    seasonFit: number;
    userFit: number;
}

export function calculateSteadyScore(candidate: SteadyCandidate): number {
    return (
        STEADY_SCORE_WEIGHTS.E * candidate.features.E +
        STEADY_SCORE_WEIGHTS.A * candidate.features.A +
        STEADY_SCORE_WEIGHTS.SEASON_FIT * candidate.seasonFit +
        STEADY_SCORE_WEIGHTS.USER_FIT * candidate.userFit +
        STEADY_SCORE_WEIGHTS.D * candidate.features.D +
        STEADY_SCORE_WEIGHTS.P * candidate.features.P
    );
}

export function selectSteady4(
    pool: SteadyCandidate[],
    alreadySelected: ScoredCandidate[]
): SteadyCandidate[] {
    const scored = pool.map(c => ({
        ...c,
        steadyScore: calculateSteadyScore(c),
    }));
    const sorted = scored.sort((a, b) => b.steadyScore - a.steadyScore);
    const selected: SteadyCandidate[] = [];
    const allSelected = [...alreadySelected];

    for (const candidate of sorted) {
        if (selected.length >= 4) break;

        let adjustedScore = candidate.steadyScore;
        for (const s of allSelected) {
            if (s.cuisine_tag === candidate.cuisine_tag) adjustedScore *= SELECTION_PENALTIES.SAME_CATEGORY;
            if (s.main_ingredient === candidate.main_ingredient) adjustedScore *= SELECTION_PENALTIES.SAME_INGREDIENT;
            if (s.cooking_tool === candidate.cooking_tool) adjustedScore *= SELECTION_PENALTIES.SAME_TOOL;
        }

        if (adjustedScore > 0) {
            selected.push({ ...candidate, steadyScore: adjustedScore });
            allSelected.push(candidate as unknown as ScoredCandidate);
        }
    }

    return selected;
}

// §11.2: Diversity constraint check
export function checkDiversityConstraints(
    menus: MenuCandidate[]
): { valid: boolean; violations: string[] } {
    const violations: string[] = [];
    const categories = new Set(menus.map(m => m.cuisine_tag));
    const tools = new Set(menus.map(m => m.cooking_tool).filter(Boolean));
    const quickCount = menus.filter(m => m.cook_time === 15).length;
    const easyCount = menus.filter(m => m.difficulty <= 2).length;

    if (categories.size < DIVERSITY_CONSTRAINTS.MIN_CATEGORIES) {
        violations.push(`Categories: ${categories.size} < ${DIVERSITY_CONSTRAINTS.MIN_CATEGORIES}`);
    }
    if (tools.size < DIVERSITY_CONSTRAINTS.MIN_TOOLS) {
        violations.push(`Tools: ${tools.size} < ${DIVERSITY_CONSTRAINTS.MIN_TOOLS}`);
    }
    if (quickCount < DIVERSITY_CONSTRAINTS.MIN_QUICK_MENUS) {
        violations.push(`Quick(15min): ${quickCount} < ${DIVERSITY_CONSTRAINTS.MIN_QUICK_MENUS}`);
    }
    if (easyCount < DIVERSITY_CONSTRAINTS.MIN_EASY_MENUS) {
        violations.push(`Easy(1-2): ${easyCount} < ${DIVERSITY_CONSTRAINTS.MIN_EASY_MENUS}`);
    }

    return { valid: violations.length === 0, violations };
}

// §11.4: Home display order (re-ranking)
export function rerank(
    trend3: ScoredCandidate[],
    steady4: SteadyCandidate[]
): (ScoredCandidate | SteadyCandidate)[] {
    const result: (ScoredCandidate | SteadyCandidate)[] = [];

    // 1st: Trend with highest E (easiest trend)
    const trendByE = [...trend3].sort((a, b) => b.features.E - a.features.E);
    const easiestTrend = trendByE[0];
    if (easiestTrend) result.push(easiestTrend);

    // 2nd: Trend with highest TrendScoreFinal (most viral)
    const trendByScore = [...trend3].sort((a, b) => b.trend_score - a.trend_score);
    const hottestTrend = trendByScore.find(t => t.id !== easiestTrend?.id);
    if (hottestTrend) result.push(hottestTrend);

    // 3rd: 15-min steady (immediacy)
    const quickSteady = steady4.find(s => s.cook_time === 15);
    if (quickSteady) result.push(quickSteady);

    // Remaining
    const remaining = [
        ...trend3.filter(t => !result.find(r => r.id === t.id)),
        ...steady4.filter(s => !result.find(r => r.id === s.id)),
    ].sort((a, b) => {
        const scoreA = 'menuScore' in a ? a.menuScore : (a as SteadyCandidate).steadyScore;
        const scoreB = 'menuScore' in b ? b.menuScore : (b as SteadyCandidate).steadyScore;
        return scoreB - scoreA;
    });
    result.push(...remaining);

    return result;
}
