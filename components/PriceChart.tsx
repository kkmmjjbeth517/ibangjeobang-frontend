"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { axis, baseline, chartModes, lastStep, linesOf, readChart, xOf } from "@/lib/chart";
import type { Home } from "@/lib/homes";

const gridLeft = 72;
const gridRight = 369;

export default function PriceChart({ home, modeIndex }: { home: Home; modeIndex: number }) {
  const last = lastStep(modeIndex);
  const [step, setStep] = useState(Math.round(last * 0.375));
  const tooltip = useRef<HTMLDivElement>(null);
  const { from, years } = chartModes[modeIndex];
  const { x, ya, yb, date, valueA, valueB } = readChart(modeIndex, step);
  const lines = linesOf(modeIndex);

  const nameA = home.id === "tower" ? "효성해링턴타워" : home.name;
  const nameB = home.district.split(" ")[0];
  const won = (value: number) => `${value.toLocaleString("ko-KR")}만`;

  // 말풍선은 기본으로 세로선 위에 놓고, 점을 가릴 만큼 선이 높으면 왼쪽으로 비켜 놓습니다. 그래프 밖으로는 나가지 않습니다.
  useLayoutEffect(() => {
    const element = tooltip.current;
    if (!element?.parentElement) return;
    const room = element.parentElement.clientWidth - element.offsetWidth;
    const wanted = Math.min(ya, yb) < element.offsetHeight + 6 ? x - element.offsetWidth - 10 : x - 49;
    element.style.left = `${Math.max(0, Math.min(room, wanted))}px`;
  });

  return (
    <div className="chart" role="group" aria-label="3.3㎡당 평균가격 추이">
      {axis.map(({ label, y }) => <span key={label} className="y" style={{ top: y }}>{label}</span>)}
      <span className="y" style={{ top: baseline }}>거래량</span>
      {years.map((year) => (
        // 글자의 가운데를 그 해 1월 위치에 맞춥니다. 연도 사이 간격이 모두 같고, 선·말풍선의 날짜와도 맞습니다.
        <span key={year} className="x" style={{ left: xOf(from, year), transform: "translateX(-50%)", fontVariantNumeric: "tabular-nums" }}>{year}</span>
      ))}
      <span className="legend-title">3.3㎡당 평균가격</span>
      <span className="legend-a">{nameA}</span>
      <span className="legend-b">{nameB}</span>
      <svg className="plot" viewBox="0 0 480 217" aria-hidden="true">
        {[...axis.map((line) => line.y), baseline].map((y) => <line key={y} x1={gridLeft} x2={gridRight} y1={y - 0.5} y2={y - 0.5} stroke="#dbdbdb" />)}
        <polyline points={lines.b} fill="none" stroke="#696969" />
        <polyline points={lines.a} fill="none" stroke="#2e6bee" />
        <line x1={x} x2={x} y1="67" y2={baseline} stroke="#808080" />
        <circle cx={x} cy={yb} r="3" fill="#fff" stroke="#696969" />
        <circle cx={x} cy={ya} r="3" fill="#fff" stroke="#2e6bee" />
      </svg>
      <div className="tooltip" ref={tooltip}>
        <b>{date}</b>
        <span id="tip-a">{nameA} {won(valueA)}</span>
        <span id="tip-b">{nameB} {won(valueB)}</span>
      </div>
      <input
        id="point" type="range" min="0" max={last} value={step} aria-label="시세 기준 월"
        aria-valuetext={`${date} ${nameA} ${valueA}만, ${nameB} ${valueB}만`}
        onChange={(event) => setStep(Number(event.target.value))}
      />
    </div>
  );
}
