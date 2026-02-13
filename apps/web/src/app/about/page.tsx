import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About — 오늘 뭐먹지?',
    description: '서비스 소개, 정책, YouTube ToS 안내',
};

export default function AboutPage() {
    return (
        <>
            <header className="app-header">
                <div className="header-inner">
                    <Link href="/" className="logo">🍽️ 오늘 뭐먹지?</Link>
                </div>
            </header>
            <main className="main-content about-page">
                <h1>About — 오늘 뭐먹지?</h1>

                <section className="about-section glass-section">
                    <h2>🍽️ 서비스 소개</h2>
                    <p>
                        &quot;오늘 뭐먹지?&quot;는 트렌드 데이터를 기반으로 매일 새로운 메뉴 7가지를 추천해주는 서비스입니다.
                        네이버 데이터랩의 검색 트렌드를 분석하여 지금 가장 인기 있는 음식과
                        항상 맛있는 스테디 메뉴를 조합하여 추천합니다.
                    </p>
                    <p>
                        모든 레시피와 콘텐츠는 자체 생성된 것이며, 외부 웹사이트나 블로그의
                        콘텐츠를 무단으로 스크래핑하지 않습니다.
                    </p>
                </section>

                <section className="about-section glass-section">
                    <h2>📺 YouTube 정책 안내</h2>
                    <p>
                        본 서비스는 YouTube Data API v3를 사용하여 관련 레시피 영상을 검색하고,
                        YouTube 공식 임베드 플레이어를 통해 영상을 제공합니다.
                    </p>
                    <p>
                        YouTube 영상은 호스팅하지 않으며, YouTube 임베드 정책을 준수합니다.
                    </p>
                    <ul>
                        <li>
                            <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
                                YouTube Terms of Service
                            </a>
                        </li>
                        <li>
                            <a href="https://developers.google.com/youtube/terms/developer-policies" target="_blank" rel="noopener noreferrer">
                                YouTube Developer Policies
                            </a>
                        </li>
                        <li>
                            <a href="https://developers.google.com/youtube/terms/api-services-terms-of-service" target="_blank" rel="noopener noreferrer">
                                YouTube API Services Terms of Service
                            </a>
                        </li>
                        <li>
                            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                Google Privacy Policy
                            </a>
                        </li>
                    </ul>
                </section>

                <section className="about-section glass-section">
                    <h2>🔒 개인정보 처리</h2>
                    <p>
                        본 서비스는 사용자 경험 개선을 위해 최소한의 이벤트 데이터(페이지 조회,
                        클릭 등)를 익명으로 수집할 수 있습니다. 개인 식별 정보는 수집하지 않습니다.
                    </p>
                </section>

                <section className="about-section glass-section">
                    <h2>🛍️ 제휴 안내</h2>
                    <p>
                        장보기 바로가기 링크는 쿠팡 파트너스 제휴 링크를 포함하고 있으며,
                        이를 통해 구매 시 소정의 수수료를 받을 수 있습니다.
                        이는 서비스 운영에 도움이 됩니다.
                    </p>
                </section>

                <section className="about-section glass-section">
                    <h2>📊 데이터 소스</h2>
                    <ul>
                        <li>
                            <a href="https://developers.naver.com/docs/serviceapi/datalab/search/search.md" target="_blank" rel="noopener noreferrer">
                                네이버 데이터랩 통합검색어 트렌드 API
                            </a>
                        </li>
                        <li>
                            <a href="https://developers.google.com/youtube/v3/docs/search/list" target="_blank" rel="noopener noreferrer">
                                YouTube Data API v3
                            </a>
                        </li>
                    </ul>
                </section>

                <section className="about-section glass-section">
                    <h2>📧 문의</h2>
                    <p>
                        서비스 관련 문의: <a href="mailto:contact@todaysmenu.app">contact@todaysmenu.app</a>
                    </p>
                </section>
            </main>
        </>
    );
}
