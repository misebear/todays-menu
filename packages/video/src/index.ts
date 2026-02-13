// ============================================================
// @todays-menu/video — YouTube Search, VideoScore, Embed URL
// ============================================================
import {
    type SupportedLocale, type MenuVideo,
    VIDEO_SCORE_WEIGHTS, VIDEO_TTL_DAYS,
    YOUTUBE_SEARCH_TEMPLATES, generateId, clamp,
} from '@todays-menu/shared';

export interface YouTubeSearchResult {
    videoId: string;
    title: string;
    channelTitle: string;
    publishedAt: string;
    duration?: number; // seconds
    viewCount?: number;
    likeCount?: number;
}

// §14.1: Build search query per locale
export function buildSearchQuery(menuTitle: string, locale: SupportedLocale): string {
    const template = YOUTUBE_SEARCH_TEMPLATES[locale] || YOUTUBE_SEARCH_TEMPLATES['ko-KR'];
    return template.replace('{title}', menuTitle);
}

// §14.2: VideoScore calculation
export function calculateVideoScore(
    result: YouTubeSearchResult,
    menuTitle: string
): number {
    const titleMatch = calculateTitleMatch(result.title, menuTitle);
    const channelFoodness = estimateChannelFoodness(result.channelTitle);
    const recency = calculateRecency(result.publishedAt);
    const durationFit = calculateDurationFit(result.duration || 300);
    const engagement = estimateEngagement(result.viewCount, result.likeCount);

    return (
        VIDEO_SCORE_WEIGHTS.TITLE_MATCH * titleMatch +
        VIDEO_SCORE_WEIGHTS.CHANNEL_FOODNESS * channelFoodness +
        VIDEO_SCORE_WEIGHTS.RECENCY * recency +
        VIDEO_SCORE_WEIGHTS.DURATION_FIT * durationFit +
        VIDEO_SCORE_WEIGHTS.ENGAGEMENT * engagement
    );
}

function calculateTitleMatch(videoTitle: string, menuTitle: string): number {
    const vt = videoTitle.toLowerCase();
    const mt = menuTitle.toLowerCase();
    const words = mt.split(/\s+/);
    const matchCount = words.filter(w => vt.includes(w)).length;
    return clamp(matchCount / Math.max(words.length, 1), 0, 1);
}

function estimateChannelFoodness(channelTitle: string): number {
    const foodChannelKeywords = ['요리', '쿡', 'cook', 'recipe', '레시피', '먹방', '키친', 'kitchen', '밥', '맛'];
    const ct = channelTitle.toLowerCase();
    const matches = foodChannelKeywords.filter(k => ct.includes(k)).length;
    return clamp(matches * 0.3, 0, 1);
}

function calculateRecency(publishedAt: string): number {
    const published = new Date(publishedAt);
    const now = new Date();
    const daysDiff = (now.getTime() - published.getTime()) / (1000 * 60 * 60 * 24);
    if (daysDiff <= 30) return 1.0;
    if (daysDiff <= 90) return 0.8;
    if (daysDiff <= 365) return 0.5;
    return 0.2;
}

// §14.2: DurationFit — 3~12min optimal, >20min penalized
function calculateDurationFit(durationSec: number): number {
    const min = durationSec / 60;
    if (min >= 3 && min <= 12) return 1.0;
    if (min > 12 && min <= 20) return 0.6;
    if (min > 20) return 0.3;
    if (min < 3) return 0.5;
    return 0.5;
}

function estimateEngagement(viewCount?: number, likeCount?: number): number {
    if (!viewCount) return 0.5;
    if (viewCount > 1000000) return 1.0;
    if (viewCount > 100000) return 0.8;
    if (viewCount > 10000) return 0.6;
    return 0.4;
}

// §14.4: Build embed URL with official parameters
export function buildEmbedUrl(videoId: string): string {
    const params = new URLSearchParams({
        autoplay: '0',
        rel: '0',
        modestbranding: '1',
        enablejsapi: '1',
    });
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

// YouTube Data API v3 search
export async function searchYouTubeVideos(
    apiKey: string | undefined,
    query: string,
    maxResults: number = 5
): Promise<YouTubeSearchResult[]> {
    if (!apiKey) {
        console.log('[Video] YouTube API key not configured, using mock data');
        return getMockYouTubeResults(query);
    }

    try {
        const params = new URLSearchParams({
            part: 'snippet',
            q: query,
            type: 'video',
            maxResults: String(maxResults),
            order: 'relevance',
            videoDuration: 'medium',
            key: apiKey,
        });

        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?${params.toString()}`
        );

        if (!response.ok) {
            console.error(`[Video] YouTube API error: ${response.status}`);
            return getMockYouTubeResults(query);
        }

        const data = await response.json();
        return (data.items || []).map((item: any) => ({
            videoId: item.id?.videoId || '',
            title: item.snippet?.title || '',
            channelTitle: item.snippet?.channelTitle || '',
            publishedAt: item.snippet?.publishedAt || new Date().toISOString(),
        }));
    } catch (error) {
        console.error('[Video] YouTube API fetch failed:', error);
        return getMockYouTubeResults(query);
    }
}

// Find best video for a menu
export async function findBestVideo(
    apiKey: string | undefined,
    menuTitle: string,
    locale: SupportedLocale
): Promise<MenuVideo | null> {
    const query = buildSearchQuery(menuTitle, locale);
    const results = await searchYouTubeVideos(apiKey, query);

    if (results.length === 0) return null;

    const scored = results.map(r => ({
        ...r,
        score: calculateVideoScore(r, menuTitle),
    }));

    scored.sort((a, b) => b.score - a.score);
    const best = scored[0];

    const now = new Date();
    const ttlExpires = new Date(now.getTime() + VIDEO_TTL_DAYS * 24 * 60 * 60 * 1000);

    return {
        id: generateId(),
        menu_id: '',
        youtube_video_id: best.videoId,
        embed_url: buildEmbedUrl(best.videoId),
        title: best.title,
        channel: best.channelTitle,
        duration_sec: best.duration || 300,
        score: best.score,
        created_at: now,
        ttl_expires_at: ttlExpires,
    };
}

// Mock data
function getMockYouTubeResults(query: string): YouTubeSearchResult[] {
    const mockVideos: YouTubeSearchResult[] = [
        { videoId: 'dQw4w9WgXcQ', title: `${query} 초간단 레시피`, channelTitle: '백종원의 요리비책', publishedAt: '2025-12-01T00:00:00Z', duration: 480, viewCount: 2500000 },
        { videoId: '9bZkp7q19f0', title: `${query} 10분 완성`, channelTitle: '자취요리 신보스', publishedAt: '2025-11-15T00:00:00Z', duration: 600, viewCount: 800000 },
        { videoId: 'kJQP7kiw5Fk', title: `${query} 만들기`, channelTitle: '요리하는 남자', publishedAt: '2025-10-20T00:00:00Z', duration: 420, viewCount: 350000 },
    ];
    return mockVideos;
}
