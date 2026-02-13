'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getMenuDetail, getAllSlugs } from '@/data/seed';
import { type Difficulty } from '@todays-menu/shared';

function DifficultyStars({ level }: { level: Difficulty }) {
    return (
        <span className="difficulty-stars">
            {[1, 2, 3, 4, 5].map(i => (
                <span key={i} className={`star ${i <= level ? 'filled' : 'empty'}`}>★</span>
            ))}
        </span>
    );
}

const EMOJI_MAP: Record<string, string> = {
    '면': '🍝', '밥': '🍚', '국물': '🍲', '샐러드': '🥗',
    '간식': '🥪', '야식': '🌙', '디저트': '🍰',
};

const INGREDIENT_EMOJI: Record<string, string> = {
    '떡볶이떡': '🍞', '떡': '🍞', '소시지': '🌭', '우유': '🥛', '고추장': '🌶️',
    '슬라이스치즈': '🧀', '치즈': '🧀', '마라소스': '🌶️', '근대': '🍜',
    '배추': '🥬', '표고버섯': '🍄', '팝이버섯': '🍄', '두부': '⬜',
    '연어회': '🍣', '밥': '🍚', '간장': '🫙', '참기름': '🫔',
    '양파': '🧅', '대파': '🧅', '감자': '🥔', '호박': '🥒',
    '고추': '🌶️', '마늘': '🧄', '된장': '🍲',
    '계란': '🥚', '당근': '🥕', '파슬리': '🌿',
    '식빵': '🍞', '버터': '🧈', '김치': '🥬',
    '설탕': '🍬', '식용유': '🫔', '참치': '🐟',
    '소금': '🧂', '후추': '🌶️', '켩화수': '🌻',
};

export default function MenuDetailPage({ params }: { params: { slug: string } }) {
    const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
    const menu = getMenuDetail(params.slug);

    if (!menu) {
        return (
            <main className="main-content" style={{ textAlign: 'center', paddingTop: '100px' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>메뉴를 찾을 수 없어요 😢</h1>
                <Link href="/" className="detail-back">← 홈으로 돌아가기</Link>
            </main>
        );
    }

    const toggleIngredient = (idx: number) => {
        setCheckedIngredients(prev => {
            const next = new Set(prev);
            if (next.has(idx)) next.delete(idx);
            else next.add(idx);
            return next;
        });
    };

    return (
        <>
            <header className="app-header">
                <div className="header-inner">
                    <Link href="/" className="logo">🍽️ 오늘 뭐먹지?</Link>
                </div>
            </header>

            <main className="main-content detail-page">
                <Link href="/" className="detail-back">← 뒤로가기</Link>

                {/* Hero Image */}
                <div className="detail-hero">
                    {menu.imageUrl && menu.imageUrl.startsWith('http') ? (
                        <img src={menu.imageUrl} alt={menu.title} />
                    ) : (
                        <span className="emoji-placeholder">{EMOJI_MAP[menu.cuisineTag] || '🍽️'}</span>
                    )}
                </div>

                {/* Title & Meta */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <h1 className="detail-title">{menu.title}</h1>
                    <span className={`badge ${menu.isTrend ? 'badge-trend' : 'badge-steady'}`}>
                        {menu.isTrend ? '🔥 트렌드' : '⭐ 추천'}
                    </span>
                </div>
                <p className="detail-description">{menu.description}</p>

                <div className="detail-meta">
                    <div className="detail-meta-item">
                        <div className="detail-meta-label">조리시간</div>
                        <div className="detail-meta-value">⏱️ {menu.cookTime}분</div>
                    </div>
                    <div className="detail-meta-item">
                        <div className="detail-meta-label">난이도</div>
                        <div className="detail-meta-value"><DifficultyStars level={menu.difficulty} /></div>
                    </div>
                    <div className="detail-meta-item">
                        <div className="detail-meta-label">카테고리</div>
                        <div className="detail-meta-value">{EMOJI_MAP[menu.cuisineTag]} {menu.cuisineTag}</div>
                    </div>
                    {menu.recipe.nutrition_json && (
                        <div className="detail-meta-item">
                            <div className="detail-meta-label">칼로리</div>
                            <div className="detail-meta-value">🔥 {menu.recipe.nutrition_json.calories}kcal</div>
                        </div>
                    )}
                </div>

                {/* Ingredients */}
                <section className="glass-section">
                    <h2 className="section-title"><span className="icon">🥘</span> 재료</h2>
                    <ul className="ingredients-list">
                        {menu.recipe.ingredients_json.map((ing, idx) => (
                            <li key={idx} className="ingredient-item" onClick={() => toggleIngredient(idx)}>
                                <span className={`ingredient-check ${checkedIngredients.has(idx) ? 'checked' : ''}`} />
                                <span className="ingredient-emoji">{INGREDIENT_EMOJI[ing.name] || '🫘'}</span>
                                <span>{ing.name}</span>
                                {ing.optional && <span className="ingredient-optional">(선택)</span>}
                                <span className="ingredient-amount">{ing.amount} {ing.unit}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Steps */}
                <section className="glass-section">
                    <h2 className="section-title"><span className="icon">👨‍🍳</span> 조리 순서</h2>
                    <ol className="steps-list">
                        {menu.recipe.steps_json.map((step, idx) => (
                            <li key={idx} className="step-item">
                                <span className="step-number">{idx + 1}</span>
                                <span className="step-text">{step}</span>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Tips */}
                <section className="glass-section">
                    <h2 className="section-title"><span className="icon">💡</span> 꿀팁</h2>
                    <ul className="tips-list">
                        {menu.recipe.tips_json.map((tip, idx) => (
                            <li key={idx} className="tip-item">
                                <span className="tip-icon">💡</span>
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Nutrition */}
                {menu.recipe.nutrition_json && (
                    <section className="glass-section">
                        <h2 className="section-title"><span className="icon">📊</span> 영양정보</h2>
                        <div className="nutrition-grid">
                            <div className="nutrition-item">
                                <div className="nutrition-value">{menu.recipe.nutrition_json.calories}</div>
                                <div className="nutrition-label">칼로리 (kcal)</div>
                            </div>
                            <div className="nutrition-item">
                                <div className="nutrition-value">{menu.recipe.nutrition_json.protein}g</div>
                                <div className="nutrition-label">단백질</div>
                            </div>
                            <div className="nutrition-item">
                                <div className="nutrition-value">{menu.recipe.nutrition_json.carbs}g</div>
                                <div className="nutrition-label">탄수화물</div>
                            </div>
                            <div className="nutrition-item">
                                <div className="nutrition-value">{menu.recipe.nutrition_json.fat}g</div>
                                <div className="nutrition-label">지방</div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Shopping List */}
                <section className="glass-section">
                    <h2 className="section-title"><span className="icon">🛒</span> 장보기 리스트</h2>
                    <div className="shopping-group">
                        <div className="shopping-group-title">✅ 필수 재료</div>
                        {menu.recipe.shopping_list_json.essential.map((item, idx) => (
                            <div key={idx} className="shopping-item">
                                <span>{item.name} ({item.amount})</span>
                                <span className="shopping-price">{item.estimatedPrice}</span>
                            </div>
                        ))}
                    </div>
                    <div className="shopping-group">
                        <div className="shopping-group-title">🔄 대체 재료</div>
                        {menu.recipe.shopping_list_json.substitute.map((item, idx) => (
                            <div key={idx} className="shopping-item">
                                <span>{item.name} ({item.amount})</span>
                                <span className="shopping-price">{item.estimatedPrice}</span>
                            </div>
                        ))}
                    </div>
                    <div className="shopping-group">
                        <div className="shopping-group-title">💰 가성비 옵션</div>
                        {menu.recipe.shopping_list_json.budget.map((item, idx) => (
                            <div key={idx} className="shopping-item">
                                <span>{item.name} ({item.amount})</span>
                                <span className="shopping-price">{item.estimatedPrice}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Coupang Affiliate Links */}
                {menu.affiliateLinks && (
                    <section className="glass-section">
                        <h2 className="section-title"><span className="icon">🛍️</span> 장보기 바로가기</h2>
                        <div className="affiliate-grid">
                            <a href={menu.affiliateLinks.essential.url} target="_blank" rel="noopener noreferrer nofollow" className="affiliate-card">
                                <span className="affiliate-label">필수 재료</span>
                                <span className="affiliate-name">{menu.affiliateLinks.essential.name}</span>
                                <span className="affiliate-price">{menu.affiliateLinks.essential.price}</span>
                                <span className="affiliate-btn">쿠팡에서 보기 →</span>
                            </a>
                            <a href={menu.affiliateLinks.substitute.url} target="_blank" rel="noopener noreferrer nofollow" className="affiliate-card">
                                <span className="affiliate-label">대체 재료</span>
                                <span className="affiliate-name">{menu.affiliateLinks.substitute.name}</span>
                                <span className="affiliate-price">{menu.affiliateLinks.substitute.price}</span>
                                <span className="affiliate-btn">쿠팡에서 보기 →</span>
                            </a>
                            <a href={menu.affiliateLinks.budget.url} target="_blank" rel="noopener noreferrer nofollow" className="affiliate-card">
                                <span className="affiliate-label">가성비</span>
                                <span className="affiliate-name">{menu.affiliateLinks.budget.name}</span>
                                <span className="affiliate-price">{menu.affiliateLinks.budget.price}</span>
                                <span className="affiliate-btn">쿠팡에서 보기 →</span>
                            </a>
                        </div>
                    </section>
                )}

                {/* YouTube Embed */}
                {menu.video && (
                    <section className="glass-section video-section">
                        <h2 className="section-title"><span className="icon">▶️</span> 영상으로 보기</h2>
                        <div className="video-container">
                            <iframe
                                src={menu.video.embed_url}
                                title={menu.video.title}
                                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                        <div className="video-info">
                            <strong>{menu.video.title}</strong> · {menu.video.channel}
                        </div>
                    </section>
                )}

                {/* Bottom Ad */}
                <div className="ad-slot" id="ad-detail-bottom">
                    📢 Advertisement Slot
                </div>
            </main>
        </>
    );
}
