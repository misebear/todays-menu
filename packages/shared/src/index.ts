// ============================================================
// @todays-menu/shared — Types, Constants, i18n, Utils
// ============================================================

// ---- Locale & i18n ----
export const SUPPORTED_LOCALES = ['ko-KR', 'en-US', 'ja-JP', 'zh-CN', 'es-ES', 'fr-FR'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: SupportedLocale = 'ko-KR';

export const FONT_STACKS: Record<SupportedLocale, string> = {
  'ko-KR': '"Pretendard", "Noto Sans KR", system-ui, sans-serif',
  'en-US': '"Inter", system-ui, sans-serif',
  'ja-JP': '"Noto Sans JP", system-ui, sans-serif',
  'zh-CN': '"Noto Sans SC", system-ui, sans-serif',
  'es-ES': '"Inter", system-ui, sans-serif',
  'fr-FR': '"Inter", system-ui, sans-serif',
};

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  'ko-KR': '한국어',
  'en-US': 'English',
  'ja-JP': '日本語',
  'zh-CN': '中文',
  'es-ES': 'Español',
  'fr-FR': 'Français',
};

// ---- Scoring Weights (§8) ----
export const TREND_SCORE_WEIGHTS = {
  S: 0.35, // 급상승률
  M: 0.25, // 모멘텀
  L: 0.15, // 지속성
  C: 0.10, // 크기
  R: 0.15, // FoodRelevance
} as const;

export const SOURCE_BOOST = {
  BOTH_UP: 1.12,
  SINGLE: 1.00,
  MIXED: 0.92,
} as const;

export const TREND_CUTOFFS = {
  TREND_POOL: 0.62,
  RESERVE_POOL: 0.55,
} as const;

// ---- Food Relevance (§7) ----
export const FOOD_RELEVANCE_CUTOFFS = {
  PASS: 0.60,
  RESERVE: 0.45,
} as const;

// ---- Menu Score Weights (§10) ----
export const MENU_SCORE_WEIGHTS = {
  T: 0.30,
  E: 0.25,
  A: 0.15,
  D: 0.10,
  P: 0.10,
  Q: 0.10,
} as const;

export const MENU_CUTOFFS = {
  E_MIN: 0.45,
  Q_MIN: 0.70,
  P_MIN_TREND: 0.20,
} as const;

// ---- Diversity Constraints (§11) ----
export const CUISINE_CATEGORIES = ['면', '밥', '국물', '샐러드', '간식', '야식', '디저트'] as const;
export type CuisineCategory = (typeof CUISINE_CATEGORIES)[number];

export const COOKING_TOOLS = ['프라이팬', '냄비', '에어프라이어', '오븐', '전자레인지'] as const;
export type CookingTool = (typeof COOKING_TOOLS)[number];

export const DIVERSITY_CONSTRAINTS = {
  MIN_CATEGORIES: 4,
  MIN_TOOLS: 2,
  MIN_QUICK_MENUS: 2, // 15분
  MIN_EASY_MENUS: 3,  // 난이도 1~2
} as const;

// ---- Selection Penalties (§11.3) ----
export const SELECTION_PENALTIES = {
  SAME_CATEGORY: 0.88,
  SAME_INGREDIENT: 0.92,
  SAME_TOOL: 0.95,
} as const;

// ---- Steady Score Weights (§11.2) ----
export const STEADY_SCORE_WEIGHTS = {
  E: 0.35,
  A: 0.20,
  SEASON_FIT: 0.15,
  USER_FIT: 0.10,
  D: 0.10,
  P: 0.10,
} as const;

// ---- Video Score Weights (§14.2) ----
export const VIDEO_SCORE_WEIGHTS = {
  TITLE_MATCH: 0.35,
  CHANNEL_FOODNESS: 0.20,
  RECENCY: 0.15,
  DURATION_FIT: 0.15,
  ENGAGEMENT: 0.15,
} as const;

export const VIDEO_TTL_DAYS = 7;

// ---- Cook Time / Difficulty ----
export type CookTime = 15 | 30 | 60;
export type Difficulty = 1 | 2 | 3 | 4 | 5;

// ---- Trend Source ----
export type TrendSource = 'naver' | 'google';

// ---- Keyword Type (§9) ----
export type KeywordType = 'A' | 'B' | 'C' | 'D';

// ---- Event Names (§17) ----
export const EVENT_NAMES = [
  'impression',
  'click',
  'save',
  'cook_complete',
  'video_play',
  'affiliate_click',
  'locale_change',
] as const;
export type EventName = (typeof EVENT_NAMES)[number];

// ---- YouTube Search Queries by Locale (§14.1) ----
export const YOUTUBE_SEARCH_TEMPLATES: Record<SupportedLocale, string> = {
  'ko-KR': '{title} 레시피 (초간단 OR 15분)',
  'en-US': '{title} recipe quick easy',
  'ja-JP': '{title} レシピ 簡単',
  'zh-CN': '{title} 食谱 简单',
  'es-ES': '{title} receta fácil rápida',
  'fr-FR': '{title} recette facile rapide',
};

// ---- Utility Functions ----
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function normalize(x: number, p20: number, p80: number): number {
  if (p80 === p20) return 0.5;
  return clamp((x - p20) / (p80 - p20), 0, 1);
}

export function percentile(arr: number[], p: number): number {
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(idx);
  const upper = Math.ceil(idx);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (idx - lower);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s가-힣ぁ-ん一-龯a-zA-Z0-9-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 80);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

// ---- DB Model Interfaces ----
export interface TrendKeyword {
  id: string;
  source: TrendSource;
  locale: SupportedLocale;
  keyword: string;
  score_raw: Record<string, unknown>;
  score_final: number;
  captured_at: Date;
}

export interface MenuCandidate {
  id: string;
  locale: SupportedLocale;
  keyword: string;
  menu_title: string;
  menu_slug: string;
  cuisine_tag: string;
  cook_time: CookTime;
  difficulty: Difficulty;
  reason: string;
  trend_score: number;
  food_relevance: number;
  cooking_tool?: string;
  main_ingredient?: string;
  created_at: Date;
}

export interface MenuAsset {
  id: string;
  menu_id: string;
  hero_image_url: string;
  image_prompt: string;
  image_provider: string;
  created_at: Date;
}

export interface MenuVideo {
  id: string;
  menu_id: string;
  youtube_video_id: string;
  embed_url: string;
  title: string;
  channel: string;
  duration_sec: number;
  score: number;
  created_at: Date;
  ttl_expires_at: Date;
}

export interface MenuRecipe {
  id: string;
  menu_id: string;
  ingredients_json: IngredientItem[];
  steps_json: string[];
  tips_json: string[];
  shopping_list_json: ShoppingList;
  nutrition_json: NutritionInfo | null;
  validation_score: number;
}

export interface MenuI18n {
  id: string;
  menu_id: string;
  locale: SupportedLocale;
  title: string;
  one_liner_a: string;
  one_liner_b: string;
  description: string;
  ingredients_json: IngredientItem[];
  steps_json: string[];
  tips_json: string[];
  shopping_list_json: ShoppingList;
  font_stack: string;
  created_at: Date;
}

export interface AffiliateLink {
  id: string;
  menu_id: string;
  locale: SupportedLocale;
  items_json: AffiliateItems;
  created_at: Date;
}

export interface RecommendationSnapshot {
  id: string;
  locale: SupportedLocale;
  snapshot_date: string;
  version: number;
  trend_menu_ids_json: string[];
  steady_menu_ids_json: string[];
  ordered_menu_ids_json: string[];
  created_at: Date;
}

export interface AppEvent {
  id: string;
  user_id?: string;
  locale: SupportedLocale;
  event_name: EventName;
  payload_json: Record<string, unknown>;
  created_at: Date;
}

// ---- Sub-Types ----
export interface IngredientItem {
  name: string;
  amount: string;
  unit: string;
  optional?: boolean;
}

export interface ShoppingList {
  essential: ShoppingItem[];
  substitute: ShoppingItem[];
  budget: ShoppingItem[];
}

export interface ShoppingItem {
  name: string;
  amount: string;
  estimatedPrice?: string;
  coupangUrl?: string;
}

export interface AffiliateItems {
  essential: AffiliateLinkItem;
  substitute: AffiliateLinkItem;
  budget: AffiliateLinkItem;
}

export interface AffiliateLinkItem {
  name: string;
  url: string;
  price?: string;
  image?: string;
}

export interface NutritionInfo {
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}

// ---- Menu Card (for frontend) ----
export interface MenuCard {
  id: string;
  slug: string;
  title: string;
  oneLinerA: string;
  oneLinerB: string;
  imageUrl: string;
  cookTime: CookTime;
  difficulty: Difficulty;
  cuisineTag: string;
  isTrend: boolean;
}

export interface MenuDetail extends MenuCard {
  description: string;
  recipe: MenuRecipe;
  video?: MenuVideo;
  affiliateLinks?: AffiliateItems;
  fontStack: string;
}
