import Script from 'next/script';

export default function Home() {
  return (
    <div style={{
      padding: '60px 20px',
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      maxWidth: '600px',
      margin: '0 auto',
      color: '#333'
    }}>
      {/* 1. 서비스 메인 헬로우월드 영역 */}
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>👋 Hello World!</h1>
      <p style={{ color: '#666', fontSize: '1.1rem' }}>
        맥미니 기본형 로컬 서버에서 MVP 템플릿 구동에 성공했습니다.
      </p>

      {/* 구분선 */}
      <hr style={{ margin: '40px 0', border: '0', borderTop: '1px solid #eaeaea' }} />

      {/* 2. 구글 애드센스 광고 데모 박스 */}
      <div style={{
        background: '#f9f9f9',
        padding: '30px 20px',
        border: '2px dashed #b4b4b4',
        borderRadius: '12px',
        position: 'relative'
      }}>
        <span style={{
          position: 'absolute',
          top: '-10px',
          left: '20px',
          background: '#fff',
          padding: '0 8px',
          fontSize: '12px',
          color: '#888',
          fontWeight: 'bold'
        }}>
          구글 애드센스 광고 영역
        </span>

        {/* 실제 구글 애드센스 광고가 노출될 인라인 태그 */}
        <ins className="adsbygoogle"
          style={{ display: 'block', minHeight: '100px' }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // 추후 발급받을 본인 광고 ID 입력
          data-ad-slot="XXXXXXXXXX"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>

      {/* 3. Next.js 제공 광고용 비동기 스크립트 인젝션 */}
      <Script
        async
        src="https://googlesyndication.com"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </div>
  );
}
