/** @type {import('next').NextConfig} */
const nextConfig = {
  // 쿠버네티스(EKS)·도커 배포용: 실행에 필요한 파일만 .next/standalone 에 모아줌
  output: 'standalone',
};

export default nextConfig;
