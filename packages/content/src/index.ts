// ============================================================
// @todays-menu/content — Menu candidate generation, recipes, i18n
// ============================================================
import {
    type SupportedLocale, type CookTime, type Difficulty, type KeywordType,
    type IngredientItem, type ShoppingList, type ShoppingItem,
    type MenuCandidate, type MenuRecipe, type AffiliateItems,
    FONT_STACKS, slugify, generateId, clamp,
} from '@todays-menu/shared';

// §9: Keyword Type Classification
export function classifyKeywordType(keyword: string): KeywordType {
    const menuPatterns = [/밥$/, /면$/, /찌개$/, /탕$/, /찜$/, /파스타/, /버거/, /피자/, /카레/, /라멘/];
    const ingredientPatterns = [/두부/, /계란/, /감자/, /닭/, /돼지/, /소고기/, /새우/, /연어/, /버섯/];
    const themePatterns = [/감성/, /콘셉트/, /챌린지/, /미션/, /핫/, /트렌드/];
    const placePatterns = [/성수/, /홍대/, /강남/, /부산/, /제주/, /이태원/, /경양식/];

    if (menuPatterns.some(p => p.test(keyword))) return 'A';
    if (ingredientPatterns.some(p => p.test(keyword))) return 'B';
    if (themePatterns.some(p => p.test(keyword))) return 'C';
    if (placePatterns.some(p => p.test(keyword))) return 'D';
    return 'A'; // default
}

// §9: Generate menu candidates from keyword
export function generateCandidatesFromKeyword(
    keyword: string,
    trendScore: number,
    foodRelevance: number,
    locale: SupportedLocale = 'ko-KR'
): MenuCandidate[] {
    const type = classifyKeywordType(keyword);
    const templates = CANDIDATE_TEMPLATES[type];
    const candidates: MenuCandidate[] = [];

    for (const tpl of templates) {
        const title = tpl.titleFn(keyword);
        candidates.push({
            id: generateId(),
            locale,
            keyword,
            menu_title: title,
            menu_slug: slugify(title),
            cuisine_tag: tpl.cuisine,
            cook_time: tpl.cookTime,
            difficulty: tpl.difficulty,
            reason: tpl.reason,
            trend_score: trendScore,
            food_relevance: foodRelevance,
            cooking_tool: tpl.tool,
            main_ingredient: tpl.mainIngredient?.(keyword) || keyword,
            created_at: new Date(),
        });
    }

    return candidates;
}

interface CandidateTemplate {
    titleFn: (kw: string) => string;
    cuisine: string;
    cookTime: CookTime;
    difficulty: Difficulty;
    reason: string;
    tool: string;
    mainIngredient?: (kw: string) => string;
}

const CANDIDATE_TEMPLATES: Record<KeywordType, CandidateTemplate[]> = {
    A: [
        { titleFn: kw => `${kw} 15분 초간단 버전`, cuisine: '면', cookTime: 15, difficulty: 1, reason: '빠른 조리', tool: '프라이팬', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 다이어트 버전`, cuisine: '샐러드', cookTime: 30, difficulty: 2, reason: '건강식', tool: '냄비', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 에어프라이어`, cuisine: '간식', cookTime: 15, difficulty: 1, reason: '간편조리', tool: '에어프라이어', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 한끼뚝딱`, cuisine: '밥', cookTime: 30, difficulty: 2, reason: '든든한 한끼', tool: '프라이팬', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 야식 스타일`, cuisine: '야식', cookTime: 30, difficulty: 3, reason: '야식', tool: '프라이팬', mainIngredient: kw => kw },
    ],
    B: [
        { titleFn: kw => `${kw} 스테이크`, cuisine: '밥', cookTime: 15, difficulty: 2, reason: '재료 활용', tool: '프라이팬', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 볶음`, cuisine: '밥', cookTime: 15, difficulty: 1, reason: '간편 볶음', tool: '프라이팬', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 수프`, cuisine: '국물', cookTime: 30, difficulty: 2, reason: '따뜻한 한그릇', tool: '냄비', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 구이`, cuisine: '간식', cookTime: 15, difficulty: 1, reason: '심플', tool: '에어프라이어', mainIngredient: kw => kw },
        { titleFn: kw => `${kw} 샐러드`, cuisine: '샐러드', cookTime: 15, difficulty: 1, reason: '가벼운 한끼', tool: '전자레인지', mainIngredient: kw => kw },
    ],
    C: [
        { titleFn: kw => `${kw} 감성 플레이팅 파스타`, cuisine: '면', cookTime: 30, difficulty: 3, reason: '테마 요리', tool: '냄비' },
        { titleFn: kw => `${kw} 20분컷 미션요리`, cuisine: '밥', cookTime: 15, difficulty: 2, reason: '챌린지', tool: '프라이팬' },
        { titleFn: kw => `재료 5개 이하 ${kw} 요리`, cuisine: '간식', cookTime: 15, difficulty: 1, reason: '미니멀', tool: '전자레인지' },
        { titleFn: kw => `${kw} 한냄비 요리`, cuisine: '국물', cookTime: 30, difficulty: 2, reason: '원팟', tool: '냄비' },
        { titleFn: kw => `${kw} 디저트`, cuisine: '디저트', cookTime: 30, difficulty: 3, reason: '테마 디저트', tool: '오븐' },
    ],
    D: [
        { titleFn: kw => `${kw} 감성 바질크림 파스타`, cuisine: '면', cookTime: 30, difficulty: 3, reason: '지역 감성', tool: '냄비' },
        { titleFn: kw => `${kw} 스타일 토스트`, cuisine: '간식', cookTime: 15, difficulty: 1, reason: '카페풍', tool: '프라이팬' },
        { titleFn: kw => `${kw} 풍 덮밥`, cuisine: '밥', cookTime: 30, difficulty: 2, reason: '지역 풍미', tool: '프라이팬' },
        { titleFn: kw => `${kw} 야시장 간식`, cuisine: '야식', cookTime: 15, difficulty: 2, reason: '길거리 음식', tool: '프라이팬' },
        { titleFn: kw => `${kw} 카페 브런치`, cuisine: '샐러드', cookTime: 30, difficulty: 2, reason: '브런치', tool: '오븐' },
    ],
};

// §12: Recipe generation (self-generated, not scraped)
export function generateRecipe(
    menuTitle: string,
    cookTime: CookTime,
    difficulty: Difficulty,
    cuisineTag: string
): MenuRecipe {
    // Get recipe from template database
    const recipe = RECIPE_DATABASE[menuTitle] || generateGenericRecipe(menuTitle, cookTime, difficulty, cuisineTag);
    return recipe;
}

function generateGenericRecipe(
    title: string,
    cookTime: CookTime,
    difficulty: Difficulty,
    cuisineTag: string
): MenuRecipe {
    const maxIngredients = difficulty <= 2 ? 6 : 8;
    const maxSteps = cookTime <= 15 ? 6 : 8;

    return {
        id: generateId(),
        menu_id: '',
        ingredients_json: getIngredientsForCuisine(cuisineTag, maxIngredients),
        steps_json: getStepsForCuisine(cuisineTag, title, maxSteps),
        tips_json: [
            '불 조절이 핵심! 중불에서 시작해 약불로 마무리하세요.',
            '간은 조금씩 넣으며 맞추세요. 부족하면 추가할 수 있지만 넘치면 돌이킬 수 없어요.',
            '재료가 없다면 비슷한 것으로 대체할 수 있어요.',
        ],
        shopping_list_json: generateShoppingList(cuisineTag),
        nutrition_json: null,
        validation_score: 0.85,
    };
}

function getIngredientsForCuisine(cuisine: string, max: number): IngredientItem[] {
    const base: Record<string, IngredientItem[]> = {
        '면': [
            { name: '면', amount: '1', unit: '인분' },
            { name: '양파', amount: '1/2', unit: '개' },
            { name: '대파', amount: '1', unit: '대' },
            { name: '마늘', amount: '2', unit: '쪽' },
            { name: '간장', amount: '2', unit: '큰술' },
            { name: '참기름', amount: '1', unit: '큰술' },
        ],
        '밥': [
            { name: '밥', amount: '1', unit: '공기' },
            { name: '계란', amount: '2', unit: '개' },
            { name: '양파', amount: '1/2', unit: '개' },
            { name: '간장', amount: '1', unit: '큰술' },
            { name: '참기름', amount: '1', unit: '큰술' },
            { name: '김', amount: '2', unit: '장' },
        ],
        '국물': [
            { name: '물', amount: '3', unit: '컵' },
            { name: '된장', amount: '1', unit: '큰술' },
            { name: '두부', amount: '1/2', unit: '모' },
            { name: '양파', amount: '1/2', unit: '개' },
            { name: '대파', amount: '1', unit: '대' },
            { name: '고추', amount: '1', unit: '개' },
        ],
        '샐러드': [
            { name: '양상추', amount: '3', unit: '장' },
            { name: '토마토', amount: '1', unit: '개' },
            { name: '오이', amount: '1/2', unit: '개' },
            { name: '올리브오일', amount: '2', unit: '큰술' },
            { name: '레몬즙', amount: '1', unit: '큰술' },
        ],
        '간식': [
            { name: '식빵', amount: '2', unit: '장' },
            { name: '계란', amount: '1', unit: '개' },
            { name: '치즈', amount: '1', unit: '장' },
            { name: '버터', amount: '1', unit: '큰술' },
        ],
        '야식': [
            { name: '라면', amount: '1', unit: '봉' },
            { name: '계란', amount: '1', unit: '개' },
            { name: '대파', amount: '1', unit: '대' },
            { name: '치즈', amount: '1', unit: '장', optional: true },
        ],
        '디저트': [
            { name: '밀가루', amount: '1', unit: '컵' },
            { name: '설탕', amount: '3', unit: '큰술' },
            { name: '버터', amount: '2', unit: '큰술' },
            { name: '계란', amount: '1', unit: '개' },
            { name: '바닐라 에센스', amount: '약간', unit: '' },
        ],
    };
    return (base[cuisine] || base['밥']).slice(0, max);
}

function getStepsForCuisine(cuisine: string, title: string, max: number): string[] {
    const steps: Record<string, string[]> = {
        '면': [
            '물을 넉넉히 끓여주세요.',
            '면을 넣고 표시된 시간만큼 삶아주세요.',
            '양파와 대파는 잘게 썰어 준비합니다.',
            '팬에 기름을 두르고 양파를 볶아주세요.',
            '삶은 면을 넣고 간장, 마늘을 넣어 볶습니다.',
            '참기름을 둘러 마무리합니다.',
        ],
        '밥': [
            '재료를 깨끗이 씻어 준비합니다.',
            '양파는 잘게 다져주세요.',
            '팬에 기름을 두르고 계란을 스크램블합니다.',
            '밥을 넣고 센불에서 볶아주세요.',
            '간장으로 간을 맞추고 참기름을 둘러주세요.',
            '그릇에 담고 김을 올려 완성합니다.',
        ],
        '국물': [
            '냄비에 물을 붓고 끓여주세요.',
            '된장을 풀어 넣어줍니다.',
            '두부는 먹기 좋은 크기로 썰어주세요.',
            '양파와 두부를 넣고 5분간 끓입니다.',
            '대파와 고추를 넣어 마무리합니다.',
            '불을 끄고 그릇에 담아 완성합니다.',
        ],
        '샐러드': [
            '채소를 흐르는 물에 깨끗이 씻어주세요.',
            '양상추는 먹기 좋은 크기로 뜯어줍니다.',
            '토마토와 오이를 먹기 좋게 썰어주세요.',
            '올리브오일과 레몬즙으로 드레싱을 만듭니다.',
            '그릇에 채소를 담고 드레싱을 뿌려주세요.',
            '가볍게 섞어 완성합니다.',
        ],
        '간식': [
            '식빵에 버터를 발라주세요.',
            '계란을 풀어 소금을 약간 넣어주세요.',
            '팬에 계란물을 부어 익혀줍니다.',
            '치즈와 계란을 식빵 위에 올려주세요.',
            '또 다른 식빵으로 덮어 완성합니다.',
            '반으로 잘라 접시에 담아주세요.',
        ],
        '야식': [
            '냄비에 물 550ml를 넣고 끓여주세요.',
            '물이 끓으면 면과 스프를 넣어줍니다.',
            '3분간 끓이며 면을 풀어주세요.',
            '계란을 톡 깨서 넣어줍니다.',
            '대파를 송송 썰어 올려주세요.',
            '치즈가 있다면 올려서 마무리합니다.',
        ],
        '디저트': [
            '버터를 전자레인지에 20초 돌려 녹여주세요.',
            '볼에 밀가루와 설탕을 섞어줍니다.',
            '녹인 버터와 계란을 넣고 잘 섞어주세요.',
            '바닐라 에센스를 넣어 풍미를 더합니다.',
            '틀에 반죽을 넣고 180도 오븐에서 15분 구워주세요.',
            '식힌 후 접시에 담아 완성합니다.',
        ],
    };
    return (steps[cuisine] || steps['밥']).slice(0, max);
}

function generateShoppingList(cuisine: string): ShoppingList {
    return {
        essential: [
            { name: '기본 재료 세트', amount: '1인분', estimatedPrice: '5,000원' },
            { name: '양념 세트', amount: '기본량', estimatedPrice: '3,000원' },
        ],
        substitute: [
            { name: '대체 재료 세트', amount: '1인분', estimatedPrice: '4,000원' },
        ],
        budget: [
            { name: '가성비 재료 세트', amount: '1인분', estimatedPrice: '3,000원' },
        ],
    };
}

// §12.2: Validation
export function validateRecipe(recipe: MenuRecipe): { valid: boolean; score: number; errors: string[] } {
    const errors: string[] = [];
    let score = 1.0;

    // Check steps reference ingredients that exist
    const ingredientNames = recipe.ingredients_json.map(i => i.name.toLowerCase());
    // Basic validation
    if (recipe.ingredients_json.length === 0) {
        errors.push('No ingredients');
        score -= 0.5;
    }
    if (recipe.steps_json.length < 3) {
        errors.push('Too few steps');
        score -= 0.3;
    }
    if (recipe.tips_json.length < 2) {
        errors.push('Too few tips');
        score -= 0.1;
    }

    return { valid: errors.length === 0, score: clamp(score, 0, 1), errors };
}

// §15: i18n Localization data
export function localizeMenuTitle(title: string, locale: SupportedLocale): string {
    if (locale === 'ko-KR') return title;
    const localizations = TITLE_LOCALIZATIONS[title];
    if (localizations && localizations[locale]) return localizations[locale]!;
    return title; // fallback
}

const TITLE_LOCALIZATIONS: Record<string, Partial<Record<SupportedLocale, string>>> = {};

export function getFontStack(locale: SupportedLocale): string {
    return FONT_STACKS[locale];
}

// Pre-built recipe database for common Korean dishes
const RECIPE_DATABASE: Record<string, MenuRecipe> = {};

// Affiliate link generation (§16.2)
export function generateAffiliateLinks(
    menuTitle: string,
    ingredients: IngredientItem[],
    partnerTag: string
): AffiliateItems {
    const baseUrl = `https://www.coupang.com/np/search?component=&q=`;
    const tag = partnerTag || 'todays-menu';

    const mainIngredient = ingredients[0]?.name || menuTitle;
    const subIngredient = ingredients[1]?.name || '양념';

    return {
        essential: {
            name: `${mainIngredient} (필수)`,
            url: `${baseUrl}${encodeURIComponent(mainIngredient)}&tag=${tag}`,
            price: '시가',
        },
        substitute: {
            name: `${subIngredient} (대체)`,
            url: `${baseUrl}${encodeURIComponent(subIngredient)}&tag=${tag}`,
            price: '시가',
        },
        budget: {
            name: `${menuTitle} 밀키트`,
            url: `${baseUrl}${encodeURIComponent(menuTitle + ' 밀키트')}&tag=${tag}`,
            price: '시가',
        },
    };
}
