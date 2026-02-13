'use client';

import Link from 'next/link';

export default function PrivacyPolicyPage() {
    return (
        <>
            <header className="app-header">
                <div className="header-inner">
                    <Link href="/" className="logo">🍽️ 오늘 뭐먹지?</Link>
                </div>
            </header>

            <main className="main-content about-page">
                <Link href="/" className="detail-back">← 홈으로</Link>

                <h1>개인정보처리방침</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>시행일: 2026년 2월 12일</p>

                <section className="about-section">
                    <h2>1. 수집하는 개인정보</h2>
                    <p>"오늘 뭐먹지?" 서비스(이하 "서비스")는 <strong>별도의 회원가입 없이</strong> 이용 가능하며,
                        다음의 정보만 자동으로 수집됩니다:</p>
                    <ul>
                        <li>서비스 이용 기록 (방문 페이지, 클릭 데이터)</li>
                        <li>기기 정보 (브라우저 종류, 화면 크기, OS)</li>
                        <li>IP 주소 (접속 국가/지역 파악 목적)</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>2. 개인정보 이용 목적</h2>
                    <ul>
                        <li>서비스 제공 및 개선</li>
                        <li>트렌드 분석을 통한 메뉴 추천 최적화</li>
                        <li>사용 통계 분석</li>
                        <li>광고 제공 (Google AdSense)</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>3. 광고 및 쿠키</h2>
                    <p>본 서비스는 Google AdSense를 통해 광고를 제공하며,
                        Google은 쿠키를 사용하여 이전 방문 기록을 기반으로 관련 광고를 게재합니다.</p>
                    <ul>
                        <li>Google 광고 쿠키 관리: <a href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a></li>
                        <li>쿠키 비활성화: 브라우저 설정에서 쿠키를 비활성화할 수 있으나, 일부 기능이 제한될 수 있습니다.</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>4. 제3자 제공</h2>
                    <p>수집된 정보는 다음 서비스 제공에 필요한 범위 내에서만 제3자와 공유됩니다:</p>
                    <ul>
                        <li><strong>Google Analytics</strong> — 사용 통계 분석</li>
                        <li><strong>Google AdSense</strong> — 맞춤형 광고 제공</li>
                        <li><strong>Vercel</strong> — 서비스 호스팅 및 운영</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>5. 보유 기간</h2>
                    <p>자동 수집된 이용 기록은 최대 <strong>1년</strong>간 보관 후 파기합니다.</p>
                </section>

                <section className="about-section">
                    <h2>6. 이용자 권리</h2>
                    <ul>
                        <li>쿠키 수집 거부: 브라우저 설정에서 언제든 가능</li>
                        <li>광고 개인화 해제: Google 광고 설정에서 가능</li>
                        <li>문의: 아래 연락처로 요청</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>7. 연락처</h2>
                    <p>개인정보 관련 문의사항은 아래로 연락해 주세요:</p>
                    <p>📧 이메일: privacy@todaysmenu.app</p>
                </section>

                <section className="about-section">
                    <h2>8. 변경 사항</h2>
                    <p>본 개인정보처리방침은 관련 법령 또는 서비스 변경에 따라 수정될 수 있으며,
                        변경 시 서비스 내 공지합니다.</p>
                </section>
            </main>
        </>
    );
}
