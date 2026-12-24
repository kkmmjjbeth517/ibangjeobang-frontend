import type { NextConfig } from "next";

// 백엔드(NestJS) 주소. 정하지 않으면 내 컴퓨터의 4000번을 씁니다.
// 배포할 때는 빌드하기 전에 BACKEND_URL 환경 변수로 실제 주소를 넣어 주세요.
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000";

const nextConfig: NextConfig = {
  // 화면이 /api/... 로 요청하면 Next.js가 백엔드로 대신 전달합니다. 예: /api/user/login → 백엔드의 /user/login
  // 브라우저에게는 주소가 하나로 보여서 CORS 설정이 필요 없고, 로그인 쿠키도 그대로 저장됩니다.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/:path*` }];
  },
};

export default nextConfig;
