'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    SUPPORTED_LOCALES, LOCALE_LABELS, DEFAULT_LOCALE,
    type SupportedLocale, type CookTime, type Difficulty,
} from '@todays-menu/shared';
import { getMenuCards } from '@/data/seed';

function DifficultyStars({ level }: { level: Difficulty }) {
    return (
        <span className="difficulty-stars">
            {[1, 2, 3, 4, 5].map(i => (
                <span key={i} className={`star ${i <= level ? 'filled' : 'empty'}`}>★</span>
            ))}
        </span>
    );
}

function CookTimeLabel({ time }: { time: CookTime }) {
    return (
        <span className="meta-tag">
            <span className="meta-icon">⏱️</span>
            {time}분
        </span>
    );
}

const EMOJI_MAP: Record<string, string> = {
    '면': '🍝',
    '밥': '🍚',
    '국물': '🍲',
    '샐러드': '🥗',
    '간식': '🥪',
    '야식': '🌙',
    '디저트': '🍰',
};

export default function HomePage() {
    const [locale, setLocale] = useState<SupportedLocale>(DEFAULT_LOCALE);
    const [showCards, setShowCards] = useState(false);
    const [useAltCopy, setUseAltCopy] = useState(false);

    const cards = getMenuCards(locale);

    const handleReveal = () => {
        setShowCards(true);
        setUseAltCopy(Math.random() > 0.5); // A/B test
    };

    const UI_TEXT: Record<SupportedLocale, { title: string; subtitle: string; button: string; trend: string; steady: string }> = {
        'ko-KR': { title: '오늘 뭐먹지?', subtitle: '오늘 뭐 해먹지? 고민 끝, 맛있는 한 끼', button: '오늘의 메뉴 보기', trend: '🔥 트렌드', steady: '⭐ 추천' },
        'en-US': { title: "What's for Today?", subtitle: 'End the daily dilemma — discover something delicious', button: "Show Today's Menu", trend: '🔥 Trending', steady: '⭐ Pick' },
        'ja-JP': { title: '今日何食べる？', subtitle: '迷ったらここ！美味しい一食を見つけよう', button: '今日のメニューを見る', trend: '🔥 トレンド', steady: '⭐ おすすめ' },
        'zh-CN': { title: '今天吃什么？', subtitle: '别纠结了，美味就在这里', button: '查看今日菜单', trend: '🔥 热门', steady: '⭐ 推荐' },
        'es-ES': { title: '¿Mué como hoy?', subtitle: 'Sin más dudas — descubre algo delicioso', button: 'Ver menú de hoy', trend: '🔥 Tendencia', steady: '⭐ Recomendado' },
        'fr-FR': { title: "Qu'est-ce qu'on mange?", subtitle: 'Fini les hésitations — trouvez un plat savoureux', button: 'Voir le menu du jour', trend: '🔥 Tendance', steady: '⭐ Recommandé' },
    };

    const t = UI_TEXT[locale];

    return (
        <>
            {/* Header */}
            <header className="app-header">
                <div className="header-inner">
                    <span className="logo">🍽️ {t.title}</span>
                    <div className="locale-switcher">
                        {SUPPORTED_LOCALES.map(loc => (
                            <button
                                key={loc}
                                className={`locale-btn ${loc === locale ? 'active' : ''}`}
                                onClick={() => setLocale(loc)}
                            >
                                {LOCALE_LABELS[loc]}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <main className="main-content">
                {/* Hero */}
                <section className="hero-section">
                    <h1 className="hero-title">{t.title}</h1>
                    <p className="hero-subtitle">{t.subtitle}</p>
                    <button className="big-button" onClick={handleReveal}>
                        <span className="big-button-shimmer" />
                        <span className="big-button-icon">🍳</span>
                        <span>{t.button}</span>
                    </button>
                </section>

                {/* Menu Cards */}
                {showCards && (
                    <section className="menu-grid">
                        {cards.map((card, index) => (
                            <div key={card.id}>
                                <Link href={`/m/${card.slug}`}>
                                    <article className="menu-card">
                                        <div className="menu-card-image">
                                            {card.imageUrl && card.imageUrl.startsWith('http') ? (
                                                <img src={card.imageUrl} alt={card.title} loading="lazy" />
                                            ) : (
                                                <span className="emoji-placeholder">
                                                    {EMOJI_MAP[card.cuisineTag] || '🍽️'}
                                                </span>
                                            )}
                                        </div>
                                        <div className="menu-card-content">
                                            <div>
                                                <div className="menu-card-header">
                                                    <h2 className="menu-card-title">{card.title}</h2>
                                                    <span className={`badge ${card.isTrend ? 'badge-trend' : 'badge-steady'}`}>
                                                        {card.isTrend ? t.trend : t.steady}
                                                    </span>
                                                </div>
                                                <p className="menu-card-oneliner">
                                                    {useAltCopy ? card.oneLinerB : card.oneLinerA}
                                                </p>
                                            </div>
                                            <div className="menu-card-meta">
                                                <CookTimeLabel time={card.cookTime} />
                                                <span className="meta-tag">
                                                    <DifficultyStars level={card.difficulty} />
                                                </span>
                                                <span className="meta-tag">
                                                    <span className="meta-icon">{EMOJI_MAP[card.cuisineTag] || '🍽️'}</span>
                                                    {card.cuisineTag}
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                </Link>

                                {/* Native ad after 3rd card */}
                                {index === 2 && (
                                    <div className="ad-slot" id="ad-home-native-1">
                                        📢 Advertisement Slot
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Bottom ad */}
                        <div className="ad-slot" id="ad-home-native-2">
                            📢 Advertisement Slot
                        </div>
                    </section>
                )}

                {/* Footer */}
                <footer style={{
                    textAlign: 'center',
                    padding: 'var(--space-2xl) 0 var(--space-lg)',
                    borderTop: '1px solid var(--border-subtle)',
                    marginTop: 'var(--space-2xl)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    flexDirection: 'column' as const,
                    gap: 'var(--space-sm)',
                    alignItems: 'center',
                }}>
                    <div style={{ display: 'flex', gap: 'var(--space-lg)' }}>
                        <Link href="/about" style={{ color: 'var(--text-secondary)' }}>서비스 소개</Link>
                        <Link href="/privacy" style={{ color: 'var(--text-secondary)' }}>개인정보처리방침</Link>
                    </div>
                    <p>© 2026 오늘 뭐먹지? All rights reserved.</p>
                </footer>
            </main>
        </>
    );
}
