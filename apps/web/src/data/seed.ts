// Mock data service — provides complete seed data for development
// In production, this is replaced by Prisma DB queries
import {
    type MenuCard, type MenuDetail, type MenuRecipe, type MenuVideo,
    type AffiliateItems, type SupportedLocale, type RecommendationSnapshot,
    FONT_STACKS, generateId,
} from '@todays-menu/shared';

// ---- Seed Menu Data ----
export interface SeedMenu {
    card: MenuCard;
    detail: MenuDetail;
}

const SEED_MENUS: SeedMenu[] = [
    {
        card: {
            id: 'menu-1', slug: 'rose-tteokbokki-15min', title: '로제떡볶이 15분 버전',
            oneLinerA: '크리미한 로제소스에 쫄깃한 떡 — 15분이면 충분해요',
            oneLinerB: '퇴근 후 15분, 카페보다 맛있는 로제떡볶이',
            imageUrl: 'https://images.pexels.com/photos/5409015/pexels-photo-5409015.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '면', isTrend: true,
        },
        detail: {
            id: 'menu-1', slug: 'rose-tteokbokki-15min', title: '로제떡볶이 15분 버전',
            oneLinerA: '크리미한 로제소스에 쫄깃한 떡 — 15분이면 충분해요',
            oneLinerB: '퇴근 후 15분, 카페보다 맛있는 로제떡볶이',
            imageUrl: 'https://images.pexels.com/photos/5409015/pexels-photo-5409015.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '면', isTrend: true,
            description: '지금 가장 핫한 로제떡볶이! 크림소스와 고추장의 황금비율로, 카페 못지않은 맛을 집에서 15분 만에 완성하세요.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r1', menu_id: 'menu-1',
                ingredients_json: [
                    { name: '떡볶이떡', amount: '200', unit: 'g' },
                    { name: '소시지', amount: '2', unit: '개' },
                    { name: '우유', amount: '1', unit: '컵' },
                    { name: '고추장', amount: '1', unit: '큰술' },
                    { name: '슬라이스치즈', amount: '2', unit: '장' },
                    { name: '설탕', amount: '1', unit: '작은술' },
                ],
                steps_json: [
                    '떡볶이떡은 물에 5분 불려주세요.',
                    '소시지는 먹기 좋게 어슷 썰어줍니다.',
                    '팬에 우유와 고추장을 넣고 중불에서 끓여주세요.',
                    '소스가 끓으면 떡과 소시지를 넣고 5분 조려줍니다.',
                    '치즈를 넣고 녹을 때까지 저어주세요.',
                    '접시에 담고 파슬리를 뿌려 완성합니다.',
                ],
                tips_json: [
                    '우유 대신 생크림을 쓰면 더 진한 맛!',
                    '고추장 양으로 매운맛을 조절하세요.',
                    '떡이 부족하면 펜네 파스타로 대체 가능해요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '떡볶이떡 200g', amount: '1팩', estimatedPrice: '2,500원' }, { name: '소시지', amount: '1팩', estimatedPrice: '3,000원' }],
                    substitute: [{ name: '펜네 파스타', amount: '200g', estimatedPrice: '2,000원' }],
                    budget: [{ name: '떡볶이 밀키트', amount: '1세트', estimatedPrice: '4,500원' }],
                },
                nutrition_json: { calories: 480, protein: 15, carbs: 65, fat: 18 },
                validation_score: 0.92,
            },
            video: {
                id: 'v1', menu_id: 'menu-1', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EB%A1%9C%EC%A0%9C%EB%96%A1%EB%B3%B6%EC%9D%B4+%EB%A0%88%EC%8B%9C%ED%94%BC',
                title: '로제떡볶이 레시피', channel: 'YouTube 검색',
                duration_sec: 480, score: 0.88,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '떡볶이떡 (필수)', url: 'https://www.coupang.com/np/search?q=떡볶이떡', price: '2,500원' },
                substitute: { name: '펜네 파스타 (대체)', url: 'https://www.coupang.com/np/search?q=펜네', price: '2,000원' },
                budget: { name: '로제떡볶이 밀키트', url: 'https://www.coupang.com/np/search?q=로제떡볶이+밀키트', price: '4,500원' },
            },
        },
    },
    {
        card: {
            id: 'menu-2', slug: 'mala-tang-homestyle', title: '마라탕 집에서 30분',
            oneLinerA: '얼얼한 마라의 매력, 집에서도 가능해요',
            oneLinerB: '마라 쏘는 맛이 그리울 때, 30분 홈마라탕',
            imageUrl: 'https://images.pexels.com/photos/6646069/pexels-photo-6646069.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 30, difficulty: 2,
            cuisineTag: '국물', isTrend: true,
        },
        detail: {
            id: 'menu-2', slug: 'mala-tang-homestyle', title: '마라탕 집에서 30분',
            oneLinerA: '얼얼한 마라의 매력, 집에서도 가능해요',
            oneLinerB: '마라 쏘는 맛이 그리울 때, 30분 홈마라탕',
            imageUrl: 'https://images.pexels.com/photos/6646069/pexels-photo-6646069.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 30, difficulty: 2,
            cuisineTag: '국물', isTrend: true,
            description: '마라탕 전문점 부럽지 않은 홈메이드 레시피. 마라소스 하나면 30분 안에 얼얼+매콤한 한 그릇이 완성됩니다.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r2', menu_id: 'menu-2',
                ingredients_json: [
                    { name: '마라소스', amount: '3', unit: '큰술' },
                    { name: '물', amount: '3', unit: '컵' },
                    { name: '두부', amount: '1/2', unit: '모' },
                    { name: '청경채', amount: '2', unit: '포기' },
                    { name: '팽이버섯', amount: '1', unit: '봉' },
                    { name: '당면', amount: '1', unit: '줌' },
                ],
                steps_json: [
                    '당면은 미리 찬물에 15분 불려주세요.',
                    '두부는 한 입 크기로, 청경채는 반으로 잘라줍니다.',
                    '냄비에 물과 마라소스를 넣고 끓여주세요.',
                    '끓으면 두부, 버섯, 청경채를 넣고 10분 끓입니다.',
                    '불린 당면을 넣고 5분 더 끓여주세요.',
                    '그릇에 담아 완성합니다.',
                ],
                tips_json: [
                    '마라소스 양으로 매운맛을 조절하세요.',
                    '숙주나 배추도 함께 넣으면 더 풍성해요.',
                    '남은 국물에 면을 넣어 마라면으로 즐기세요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '마라소스', amount: '1병', estimatedPrice: '5,500원' }, { name: '두부', amount: '1모', estimatedPrice: '1,500원' }],
                    substitute: [{ name: '칠리오일', amount: '2큰술', estimatedPrice: '4,000원' }],
                    budget: [{ name: '마라탕 밀키트', amount: '1세트', estimatedPrice: '6,000원' }],
                },
                nutrition_json: { calories: 350, protein: 18, carbs: 40, fat: 14 },
                validation_score: 0.90,
            },
            video: {
                id: 'v2', menu_id: 'menu-2', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EB%A7%88%EB%9D%BC%ED%83%95+%EB%A7%8C%EB%93%A4%EA%B8%B0+%EB%A0%88%EC%8B%9C%ED%94%BC',
                title: '마라탕 레시피', channel: 'YouTube 검색',
                duration_sec: 600, score: 0.82,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '마라소스 (필수)', url: 'https://www.coupang.com/np/search?q=마라소스', price: '5,500원' },
                substitute: { name: '칠리오일 (대체)', url: 'https://www.coupang.com/np/search?q=칠리오일', price: '4,000원' },
                budget: { name: '마라탕 밀키트', url: 'https://www.coupang.com/np/search?q=마라탕+밀키트', price: '6,000원' },
            },
        },
    },
    {
        card: {
            id: 'menu-3', slug: 'salmon-donburi', title: '연어덮밥 한끼뚝딱',
            oneLinerA: '신선한 연어 위에 와사비 한 점, 완벽한 한 그릇',
            oneLinerB: '일식집 안 가도 OK, 5분 연어덮밥',
            imageUrl: 'https://images.pexels.com/photos/8951199/pexels-photo-8951199.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '밥', isTrend: true,
        },
        detail: {
            id: 'menu-3', slug: 'salmon-donburi', title: '연어덮밥 한끼뚝딱',
            oneLinerA: '신선한 연어 위에 와사비 한 점, 완벽한 한 그릇',
            oneLinerB: '일식집 안 가도 OK, 5분 연어덮밥',
            imageUrl: 'https://images.pexels.com/photos/8951199/pexels-photo-8951199.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '밥', isTrend: true,
            description: '밥 위에 연어회를 올리고 간장소스를 뿌리면, 일식집 부럽지 않은 연어덮밥이 5분 만에 완성됩니다.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r3', menu_id: 'menu-3',
                ingredients_json: [
                    { name: '연어회', amount: '150', unit: 'g' },
                    { name: '밥', amount: '1', unit: '공기' },
                    { name: '간장', amount: '2', unit: '큰술' },
                    { name: '와사비', amount: '약간', unit: '' },
                    { name: '참기름', amount: '1', unit: '작은술' },
                    { name: '김가루', amount: '1', unit: '큰술' },
                ],
                steps_json: [
                    '따뜻한 밥을 그릇에 담아주세요.',
                    '간장과 와사비, 참기름을 섞어 소스를 만듭니다.',
                    '밥 위에 연어회를 예쁘게 올려주세요.',
                    '소스를 골고루 뿌려줍니다.',
                    '김가루를 올려 완성합니다.',
                    '아보카도가 있다면 슬라이스해서 곁들여도 좋아요.',
                ],
                tips_json: [
                    '연어는 냉동이라면 냉장에서 천천히 해동하세요.',
                    '간장소스에 맛술을 넣으면 풍미가 올라가요.',
                    '아보카도를 함께 넣으면 더 크리미해져요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '연어회', amount: '150g', estimatedPrice: '8,000원' }, { name: '와사비', amount: '1튜브', estimatedPrice: '2,000원' }],
                    substitute: [{ name: '참치회', amount: '150g', estimatedPrice: '6,000원' }],
                    budget: [{ name: '연어 초밥 세트', amount: '1팩', estimatedPrice: '9,900원' }],
                },
                nutrition_json: { calories: 420, protein: 30, carbs: 45, fat: 12 },
                validation_score: 0.95,
            },
            video: {
                id: 'v3', menu_id: 'menu-3', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EC%97%B0%EC%96%B4%EB%8D%AE%EB%B0%A5+%EC%82%AC%EC%BC%80%EB%8F%99+%EB%A0%88%EC%8B%9C%ED%94%BC',
                title: '연어덮밥 사케동 레시피', channel: 'YouTube 검색',
                duration_sec: 420, score: 0.85,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '연어회 (필수)', url: 'https://www.coupang.com/np/search?q=연어회', price: '8,000원' },
                substitute: { name: '참치회 (대체)', url: 'https://www.coupang.com/np/search?q=참치회', price: '6,000원' },
                budget: { name: '연어 초밥 세트', url: 'https://www.coupang.com/np/search?q=연어초밥', price: '9,900원' },
            },
        },
    },
    {
        card: {
            id: 'menu-4', slug: 'doenjang-jjigae', title: '된장찌개 한 냄비',
            oneLinerA: '엄마 손맛 그대로, 구수한 된장찌개',
            oneLinerB: '추운 날 딱! 구수한 된장찌개 한 그릇',
            imageUrl: 'https://images.pexels.com/photos/7363741/pexels-photo-7363741.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 30, difficulty: 2,
            cuisineTag: '국물', isTrend: false,
        },
        detail: {
            id: 'menu-4', slug: 'doenjang-jjigae', title: '된장찌개 한 냄비',
            oneLinerA: '엄마 손맛 그대로, 구수한 된장찌개',
            oneLinerB: '추운 날 딱! 구수한 된장찌개 한 그릇',
            imageUrl: 'https://images.pexels.com/photos/7363741/pexels-photo-7363741.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 30, difficulty: 2,
            cuisineTag: '국물', isTrend: false,
            description: '한국인의 소울푸드! 두부, 호박, 고추가 어우러진 구수한 된장찌개. 30분이면 식탁이 따뜻해집니다.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r4', menu_id: 'menu-4',
                ingredients_json: [
                    { name: '된장', amount: '2', unit: '큰술' },
                    { name: '두부', amount: '1/2', unit: '모' },
                    { name: '감자', amount: '1', unit: '개' },
                    { name: '호박', amount: '1/3', unit: '개' },
                    { name: '양파', amount: '1/2', unit: '개' },
                    { name: '고추', amount: '1', unit: '개' },
                ],
                steps_json: [
                    '물 3컵을 넣고 멸치육수를 우려주세요 (또는 물만 사용OK).',
                    '된장을 풀어 넣고 끓여줍니다.',
                    '감자와 호박은 먹기 좋게 깍둑 썰기합니다.',
                    '감자를 먼저 넣고 5분간 끓여주세요.',
                    '두부, 호박, 양파를 넣고 10분 더 끓입니다.',
                    '고추와 대파를 넣어 마무리합니다.',
                ],
                tips_json: [
                    '멸치육수를 쓰면 깊은 맛이 나요.',
                    '고춧가루를 약간 넣으면 칼칼한 맛이 추가됩니다.',
                    '버섯이나 어묵을 넣어도 맛있어요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '된장', amount: '1통', estimatedPrice: '3,000원' }, { name: '두부', amount: '1모', estimatedPrice: '1,500원' }],
                    substitute: [{ name: '쌈장', amount: '1통', estimatedPrice: '2,500원' }],
                    budget: [{ name: '된장찌개 키트', amount: '1세트', estimatedPrice: '4,000원' }],
                },
                nutrition_json: { calories: 280, protein: 16, carbs: 30, fat: 10 },
                validation_score: 0.94,
            },
            video: {
                id: 'v4', menu_id: 'menu-4', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EB%90%9C%EC%9E%A5%EC%B0%8C%EA%B0%9C+%EB%A0%88%EC%8B%9C%ED%94%BC+%EB%A7%8C%EB%93%A4%EA%B8%B0',
                title: '된장찌개 레시피', channel: 'YouTube 검색',
                duration_sec: 540, score: 0.90,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '된장 (필수)', url: 'https://www.coupang.com/np/search?q=된장', price: '3,000원' },
                substitute: { name: '쌈장 (대체)', url: 'https://www.coupang.com/np/search?q=쌈장', price: '2,500원' },
                budget: { name: '된장찌개 키트', url: 'https://www.coupang.com/np/search?q=된장찌개+키트', price: '4,000원' },
            },
        },
    },
    {
        card: {
            id: 'menu-5', slug: 'gyeranmari-simple', title: '계란말이 15분',
            oneLinerA: '폭신폭신 계란말이, 반찬의 왕',
            oneLinerB: '계란 3개면 충분! 황금 계란말이',
            imageUrl: 'https://images.pexels.com/photos/6294369/pexels-photo-6294369.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '간식', isTrend: false,
        },
        detail: {
            id: 'menu-5', slug: 'gyeranmari-simple', title: '계란말이 15분',
            oneLinerA: '폭신폭신 계란말이, 반찬의 왕',
            oneLinerB: '계란 3개면 충분! 황금 계란말이',
            imageUrl: 'https://images.pexels.com/photos/6294369/pexels-photo-6294369.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '간식', isTrend: false,
            description: '아침 반찬으로도, 안주로도 완벽한 폭신폭신 계란말이. 재료 3개면 충분합니다!',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r5', menu_id: 'menu-5',
                ingredients_json: [
                    { name: '계란', amount: '3', unit: '개' },
                    { name: '대파', amount: '1/2', unit: '대' },
                    { name: '소금', amount: '약간', unit: '' },
                    { name: '당근', amount: '약간', unit: '', optional: true },
                ],
                steps_json: [
                    '계란을 풀어 소금을 넣고 잘 섞어주세요.',
                    '대파(와 당근)를 잘게 다져 넣어줍니다.',
                    '팬에 기름을 두르고 중약불로 달궈주세요.',
                    '계란물의 1/3을 부어 고르게 펴줍니다.',
                    '반숙 상태에서 한쪽으로 돌돌 말아주세요.',
                    '남은 계란물을 부어 같은 과정을 반복하며 완성합니다.',
                ],
                tips_json: [
                    '반드시 중약불! 센불이면 겉만 타고 속은 안 익어요.',
                    '우유를 1큰술 넣으면 더 부드러워져요.',
                    '김밥용 대나무발로 모양을 잡으면 예뻐요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '계란', amount: '10구', estimatedPrice: '3,500원' }],
                    substitute: [{ name: '메추리알', amount: '1팩', estimatedPrice: '3,000원' }],
                    budget: [{ name: '계란 30구', amount: '1판', estimatedPrice: '6,500원' }],
                },
                nutrition_json: { calories: 220, protein: 18, carbs: 2, fat: 16 },
                validation_score: 0.96,
            },
            video: {
                id: 'v5', menu_id: 'menu-5', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EA%B3%84%EB%9E%80%EB%A7%90%EC%9D%B4+%EB%A7%8C%EB%93%A4%EA%B8%B0+%EB%A0%88%EC%8B%9C%ED%94%BC',
                title: '계란말이 레시피', channel: 'YouTube 검색',
                duration_sec: 360, score: 0.86,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '계란 (필수)', url: 'https://www.coupang.com/np/search?q=계란', price: '3,500원' },
                substitute: { name: '메추리알 (대체)', url: 'https://www.coupang.com/np/search?q=메추리알', price: '3,000원' },
                budget: { name: '계란 대량', url: 'https://www.coupang.com/np/search?q=계란+30구', price: '6,500원' },
            },
        },
    },
    {
        card: {
            id: 'menu-6', slug: 'kimchi-fried-rice', title: '김치볶음밥 한끼뚝딱',
            oneLinerA: '묵은지의 마법, 고소한 김치볶음밥',
            oneLinerB: '냉장고 정리 끝판왕! 김치볶음밥',
            imageUrl: 'https://images.pexels.com/photos/5409020/pexels-photo-5409020.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '밥', isTrend: false,
        },
        detail: {
            id: 'menu-6', slug: 'kimchi-fried-rice', title: '김치볶음밥 한끼뚝딱',
            oneLinerA: '묵은지의 마법, 고소한 김치볶음밥',
            oneLinerB: '냉장고 정리 끝판왕! 김치볶음밥',
            imageUrl: 'https://images.pexels.com/photos/5409020/pexels-photo-5409020.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '밥', isTrend: false,
            description: '냉장고에 김치와 밥만 있으면 OK! 묵은지로 만든 김치볶음밥은 언제 먹어도 맛있는 한식 대표 메뉴입니다.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r6', menu_id: 'menu-6',
                ingredients_json: [
                    { name: '밥', amount: '1', unit: '공기' },
                    { name: '김치', amount: '1', unit: '컵' },
                    { name: '계란', amount: '1', unit: '개' },
                    { name: '참기름', amount: '1', unit: '큰술' },
                    { name: '김가루', amount: '적당량', unit: '' },
                ],
                steps_json: [
                    '김치를 잘게 썰어주세요.',
                    '팬에 참기름을 두르고 김치를 볶아줍니다.',
                    '밥을 넣고 센불에서 볶습니다.',
                    '간을 맞추고 그릇에 담아주세요.',
                    '계란 프라이를 올려주세요.',
                    '김가루를 뿌려 완성합니다.',
                ],
                tips_json: [
                    '묵은지를 쓰면 더 깊은 맛이 나요.',
                    '스팸이나 참치를 넣으면 더 풍성해져요.',
                    '마지막에 버터 한 조각 올리면 고소함 UP!',
                ],
                shopping_list_json: {
                    essential: [{ name: '김치', amount: '적당량', estimatedPrice: '5,000원' }],
                    substitute: [{ name: '총각김치', amount: '1통', estimatedPrice: '4,000원' }],
                    budget: [{ name: '김치볶음밥 세트', amount: '1세트', estimatedPrice: '3,500원' }],
                },
                nutrition_json: { calories: 380, protein: 12, carbs: 55, fat: 12 },
                validation_score: 0.93,
            },
            video: {
                id: 'v6', menu_id: 'menu-6', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EA%B9%80%EC%B9%98%EB%B3%B6%EC%9D%8C%EB%B0%A5+%EB%A0%88%EC%8B%9C%ED%94%BC+%EB%A7%8C%EB%93%A4%EA%B8%B0',
                title: '김치볶음밥 레시피', channel: 'YouTube 검색',
                duration_sec: 420, score: 0.85,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '김치 (필수)', url: 'https://www.coupang.com/np/search?q=김치', price: '5,000원' },
                substitute: { name: '총각김치 (대체)', url: 'https://www.coupang.com/np/search?q=총각김치', price: '4,000원' },
                budget: { name: '김치볶음밥 세트', url: 'https://www.coupang.com/np/search?q=김치볶음밥', price: '3,500원' },
            },
        },
    },
    {
        card: {
            id: 'menu-7', slug: 'egg-toast-cafe', title: '에그토스트 카페 스타일',
            oneLinerA: '바삭 식빵 + 폭신 계란 = 완벽 아침',
            oneLinerB: '카페 토스트 집에서 5분이면 끝!',
            imageUrl: 'https://images.pexels.com/photos/1833337/pexels-photo-1833337.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '간식', isTrend: false,
        },
        detail: {
            id: 'menu-7', slug: 'egg-toast-cafe', title: '에그토스트 카페 스타일',
            oneLinerA: '바삭 식빵 + 폭신 계란 = 완벽 아침',
            oneLinerB: '카페 토스트 집에서 5분이면 끝!',
            imageUrl: 'https://images.pexels.com/photos/1833337/pexels-photo-1833337.jpeg?auto=compress&cs=tinysrgb&w=600', cookTime: 15, difficulty: 1,
            cuisineTag: '간식', isTrend: false,
            description: '카페에서 파는 에그토스트를 집에서 더 맛있게! 식빵, 계란, 치즈만 있으면 5분 만에 완성됩니다.',
            fontStack: FONT_STACKS['ko-KR'],
            recipe: {
                id: 'r7', menu_id: 'menu-7',
                ingredients_json: [
                    { name: '식빵', amount: '2', unit: '장' },
                    { name: '계란', amount: '2', unit: '개' },
                    { name: '슬라이스치즈', amount: '1', unit: '장' },
                    { name: '버터', amount: '1', unit: '큰술' },
                    { name: '소금/후추', amount: '약간', unit: '' },
                ],
                steps_json: [
                    '계란을 풀어 소금과 후추로 간합니다.',
                    '팬에 버터를 녹이고 계란물을 부어 스크램블합니다.',
                    '식빵을 토스트기나 팬에 바삭하게 구워주세요.',
                    '식빵 위에 치즈와 스크램블을 올립니다.',
                    '다른 식빵으로 덮어 완성합니다.',
                    '반으로 잘라 접시에 담아주세요.',
                ],
                tips_json: [
                    '마요네즈를 살짝 바르면 더 촉촉해요.',
                    '햄이나 베이컨을 추가하면 든든해져요.',
                    '케첩 대신 허니머스터드를 곁들여보세요.',
                ],
                shopping_list_json: {
                    essential: [{ name: '식빵', amount: '1봉', estimatedPrice: '2,500원' }, { name: '계란', amount: '10구', estimatedPrice: '3,500원' }],
                    substitute: [{ name: '잉글리쉬 머핀', amount: '1팩', estimatedPrice: '3,000원' }],
                    budget: [{ name: '토스트 세트', amount: '1세트', estimatedPrice: '5,000원' }],
                },
                nutrition_json: { calories: 350, protein: 20, carbs: 30, fat: 18 },
                validation_score: 0.94,
            },
            video: {
                id: 'v7', menu_id: 'menu-7', youtube_video_id: 'search',
                embed_url: 'https://www.youtube.com/embed?listType=search&list=%EC%97%90%EA%B7%B8%ED%86%A0%EC%8A%A4%ED%8A%B8+%EB%A7%8C%EB%93%A4%EA%B8%B0+%EB%A0%88%EC%8B%9C%ED%94%BC',
                title: '에그토스트 레시피', channel: 'YouTube 검색',
                duration_sec: 300, score: 0.84,
                created_at: new Date(), ttl_expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            affiliateLinks: {
                essential: { name: '식빵 (필수)', url: 'https://www.coupang.com/np/search?q=식빵', price: '2,500원' },
                substitute: { name: '잉글리쉬 머핀 (대체)', url: 'https://www.coupang.com/np/search?q=잉글리쉬머핀', price: '3,000원' },
                budget: { name: '토스트 세트', url: 'https://www.coupang.com/np/search?q=토스트세트', price: '5,000원' },
            },
        },
    },
];

// ---- Public API ----
export function getLatestSnapshot(locale: SupportedLocale = 'ko-KR'): RecommendationSnapshot {
    return {
        id: 'snap-seed-1',
        locale,
        snapshot_date: new Date().toISOString().split('T')[0],
        version: 1,
        trend_menu_ids_json: ['menu-1', 'menu-2', 'menu-3'],
        steady_menu_ids_json: ['menu-4', 'menu-5', 'menu-6', 'menu-7'],
        ordered_menu_ids_json: ['menu-1', 'menu-2', 'menu-5', 'menu-4', 'menu-3', 'menu-6', 'menu-7'],
        created_at: new Date(),
    };
}

export function getMenuCards(locale: SupportedLocale = 'ko-KR'): MenuCard[] {
    const snapshot = getLatestSnapshot(locale);
    return snapshot.ordered_menu_ids_json
        .map(id => SEED_MENUS.find(m => m.card.id === id)?.card)
        .filter((c): c is MenuCard => c !== undefined);
}

export function getMenuDetail(slug: string): MenuDetail | null {
    const menu = SEED_MENUS.find(m => m.card.slug === slug);
    return menu?.detail ?? null;
}

export function getAllSlugs(): string[] {
    return SEED_MENUS.map(m => m.card.slug);
}
