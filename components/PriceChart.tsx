"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { chartModes, readChart } from "@/lib/chart";
import type { Home } from "@/lib/homes";

export default function PriceChart({ home, modeIndex }: { home: Home; modeIndex: number }) {
  const [step, setStep] = useState(11);
  const tooltip = useRef<HTMLDivElement>(null);
  const mode = chartModes[modeIndex];
  const { x, ya, yb, date, valueA, valueB } = readChart(modeIndex, step);

  const homeName = home.id === "tower" ? "효성해링턴타워" : home.name;
  const [nameA, nameB] =
    modeIndex === 2 ? ["매매", "전세"] : [homeName, modeIndex === 3 ? "서울시 평균" : home.district.split(" ")[0]];
  const won = (value: number) => `${value.toLocaleString("ko-KR")}만`;

  // 글자 길이에 따라 넓어진 말풍선이 그래프 영역 밖으로 나가지 않게 실제 너비로 위치를 제한합니다.
  useLayoutEffect(() => {
    const element = tooltip.current;
    if (!element?.parentElement) return;
    const room = element.parentElement.clientWidth - element.offsetWidth;
    element.style.left = `${Math.max(0, Math.min(room, 60 + x - 49))}px`;
  });

  return (
    <div className="chart" role="group" aria-label="3.3㎡당 평균가격 추이">
      {["5천", "4천", "3천", "2천"].map((label, i) => <span key={label} className="y" style={{ top: 24 + i * 52 }}>{label}</span>)}
      {mode.years.map((year, i) => <span key={year} className="x" style={{ left: [61, 167, 272][i] }}>{year}</span>)}
      <span className="legend-title">3.3㎡당 평균가격</span>
      <span className="legend-a">{nameA}</span>
      <span className="legend-b">{nameB}</span>
      <svg className="plot" viewBox="0 0 249 125" aria-hidden="true">
        <polyline points={mode.b.join(" ")} fill="none" stroke="#696969" />
        <polyline points={mode.a.join(" ")} fill="none" stroke="#2e6bee" />
        <line x1={x} x2={x} y1="0" y2="122" stroke="#808080" />
        <circle cx={x} cy={yb} r="3" fill="#fff" stroke="#696969" />
        <circle cx={x} cy={ya} r="3" fill="#fff" stroke="#2e6bee" />
      </svg>
      <div className="tooltip" ref={tooltip}>
        <b>{date}</b>
        <span id="tip-a">{nameA} {won(valueA)}</span>
        <span id="tip-b">{nameB} {won(valueB)}</span>
      </div>
      <input
        id="point" type="range" min="0" max="27" value={step} aria-label="시세 기준 월"
        aria-valuetext={`${date} ${nameA} ${valueA}만, ${nameB} ${valueB}만`}
        onChange={(event) => setStep(Number(event.target.value))}
      />
    </div>
  );
}
