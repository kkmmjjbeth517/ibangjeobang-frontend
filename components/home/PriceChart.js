'use client';
// 3.3㎡당 평균가격 차트 (지금은 디자인 그대로의 고정 이미지)
// 나중에 실제 데이터로 그리려면 recharts 같은 차트 라이브러리로 이 파일만 바꾸면 됩니다.
import { useEffect, useState } from 'react';

const W = 433;
const H = 239;

export default function PriceChart({ shortName, scrollerRef }) {
  const [fit, setFit] = useState({});

  // 패널이 좁으면 차트를 줄여서 맞춤 (기존 fit() 함수)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const s = Math.min(1, (el.clientWidth - 32) / W);
      setFit(s < 1 ? { transform: `scale(${s})`, marginBottom: `${40 - H * (1 - s)}px` } : {});
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [scrollerRef]);

  return (
    <div className="chart" aria-label="3.3㎡당 평균가격 추이 차트" style={fit}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} fontSize="16" letterSpacing="-.64">
        <g fill="#000">
          <text x="0" y="39">5천</text>
          <text x="0" y="91">4천</text>
          <text x="0" y="143">3천</text>
          <text x="0" y="195">2천</text>
        </g>
        <g fill="#696969">
          <text x="61" y="235">2024</text>
          <text x="167" y="235">2025</text>
          <text x="272" y="235">2026</text>
        </g>
        <text x="336" y="48" fontSize="14" fill="#868686">3.3㎡당 평균가격</text>
        <text x="318" y="81" fontSize="14" fontWeight="500" fill="#2e6bee">{shortName}</text>
        <text x="318" y="103" fontSize="14" fontWeight="500" fill="#696969">송파구</text>
        <line x1="167" y1="67" x2="167" y2="189" stroke="#696969" strokeWidth="1" />
        <image href="/assets/line-songpa.svg" x="61" y="97.5" width="246.588" height="52.5256" />
        <image href="/assets/line-hyosung.svg" x="59.5" y="76.5" width="248.115" height="57.9867" />
        <circle cx="166.5" cy="134.5" r="3.5" fill="#696969" />
        <circle cx="166.5" cy="115.5" r="3.5" fill="#2e6bee" />
      </svg>
      <div className="tip">
        <b>2024.12</b>
        <p className="a">{shortName} 3680만</p>
        <p className="s">송파구 3,402만</p>
      </div>
    </div>
  );
}
