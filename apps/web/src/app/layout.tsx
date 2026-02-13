import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: '오늘 뭐먹지? | What Should I Eat Today?',
    description: '트렌드 기반 AI 메뉴 추천 — 매일 새로운 7가지 요리를 추천받으세요. Trend-based daily menu recommendations.',
    keywords: '오늘 뭐먹지, 메뉴 추천, 레시피, food recommendation, daily menu',
    openGraph: {
        title: '오늘 뭐먹지?',
        description: '트렌드 기반 AI 메뉴 추천',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"
                    rel="stylesheet"
                />
                {/* PWA */}
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#c8553d" />
                <link rel="apple-touch-icon" href="/icons/icon-192.png" />
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="default" />
                {/* Google AdSense — ca-pub-XXXXXXXXXX를 실제 퍼블리셔 ID로 교체 */}
                {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" /> */}
            </head>
            <body style={{ fontFamily: '"Noto Sans KR", "Inter", system-ui, sans-serif' }}>
                <div className="bg-orbs">
                    <div className="bg-orb bg-orb-1" />
                    <div className="bg-orb bg-orb-2" />
                    <div className="bg-orb bg-orb-3" />
                </div>
                <div className="app-container">
                    {children}
                </div>
            </body>
        </html>
    );
}
