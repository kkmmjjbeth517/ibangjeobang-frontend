// 루트 레이아웃: 모든 페이지를 감싸는 <html>, <body>
// 기존 HTML 파일마다 반복되던 <head> 내용이 여기로 한 번만 들어갑니다.
import '@/styles/common.css';

export const metadata = {
  title: '이방저방',
  description: 'AI 시세 분석과 챗봇 상담을 제공하는 지도형 부동산 서비스',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
