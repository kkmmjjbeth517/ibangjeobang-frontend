// 시세 그래프 예시 데이터. 2022~2026년 선은 피그마 Vector 7(파랑)·Vector 6(회색) 모양을 옮긴 것이고, 2022년 이전은 임의의 값입니다.
// 백엔드가 준비되면 seriesA, seriesB를 [연도(소수), 3.3㎡당 만원] 목록으로 바꾸면 됩니다.
type Point = [at: number, value: number];

/** 가로선의 가격(만원)과 그래프 위에서의 y 위치(px) */
export const axis = [
  { label: "5천", value: 5000, y: 34 },
  { label: "4천", value: 4000, y: 67 },
  { label: "3천", value: 3000, y: 106 },
  { label: "2천", value: 2000, y: 145 },
];
/** '거래량' 가로선의 y 위치(px) */
export const baseline = 183;
/** 가로선과 시세 선이 시작하는 x 위치와 너비(px) */
export const plot = { left: 73.5, width: 289 };

const seriesA: Point[] = [
  [2018, 1540], [2018.6, 1610], [2019.2, 1590], [2019.9, 1760], [2020.5, 1900], [2021, 2090], [2021.5, 2240],
  [2022, 2282], [2022.28, 2282], [2022.46, 2462], [2022.63, 2654], [2022.8, 2462], [2023.06, 2654], [2023.25, 2654], [2023.4, 2769], [2023.56, 2769], [2023.65, 2654], [2023.81, 2949], [2023.99, 2949], [2024.12, 3090], [2024.33, 3090], [2024.41, 2949], [2024.51, 3090], [2024.68, 3346], [2024.84, 3423], [2025.07, 3577], [2025.22, 3577], [2025.46, 3846], [2026, 4045],
];
const seriesB: Point[] = [
  [2018, 1400], [2018.7, 1450], [2019.4, 1440], [2020.1, 1580], [2020.8, 1690], [2021.4, 1830],
  [2022, 1885], [2022.33, 1987], [2022.39, 2051], [2022.63, 1987], [2022.8, 2231], [2022.91, 2192], [2023.11, 2295], [2023.29, 2192], [2023.45, 2295], [2023.68, 2192], [2023.82, 2295], [2024.04, 2295], [2024.1, 2423], [2024.35, 2462], [2024.41, 2538], [2024.49, 2590], [2024.66, 3000], [2024.79, 3000], [2025.07, 3205], [2025.19, 3128], [2025.29, 3205], [2025.67, 3500], [2026, 3500],
];

const end = 2026;
export const chartModes = [
  { label: "3년", from: 2024, years: [2024, 2025, 2026] },
  { label: "5년", from: 2022, years: [2022, 2023, 2024, 2025, 2026] },
  { label: "전체", from: 2018, years: [2018, 2020, 2022, 2024, 2026] },
];

export const xOf = (from: number, at: number) => plot.left + ((at - from) / (end - from)) * plot.width;

/** 가격을 y 위치로. 가로선 사이는 일정한 비율로 나누고, 2천 아래는 같은 간격으로 이어 갑니다. */
function yOf(value: number) {
  const index = Math.min(axis.length - 2, Math.max(0, axis.findIndex((line) => value >= line.value) - 1));
  const [top, bottom] = value < 2000 ? axis.slice(-2) : [axis[index], axis[index + 1]];
  return top.y + ((top.value - value) / (top.value - bottom.value)) * (bottom.y - top.y);
}

function valueAt(points: Point[], at: number) {
  const next = points.findIndex(([time]) => time >= at);
  if (next === 0) return points[0][1];
  if (next === -1) return points[points.length - 1][1];
  const [t0, v0] = points[next - 1];
  const [t1, v1] = points[next];
  return v0 + ((v1 - v0) * (at - t0)) / (t1 - t0);
}

function line(points: Point[], from: number) {
  const visible: Point[] = [[from, valueAt(points, from)], ...points.filter(([at]) => at > from)];
  return visible.map(([at, value]) => `${xOf(from, at).toFixed(1)},${yOf(value).toFixed(1)}`).join(" ");
}

export const linesOf = (modeIndex: number) => ({ a: line(seriesA, chartModes[modeIndex].from), b: line(seriesB, chartModes[modeIndex].from) });

/** 그래프에서 고를 수 있는 마지막 달 번호 (0부터) */
export const lastStep = (modeIndex: number) => (end - chartModes[modeIndex].from) * 12;

export function readChart(modeIndex: number, step: number) {
  const { from } = chartModes[modeIndex];
  const at = from + step / 12;
  const valueA = Math.round(valueAt(seriesA, at));
  const valueB = Math.round(valueAt(seriesB, at));
  const date = `${from + Math.floor(step / 12)}.${String((step % 12) + 1).padStart(2, "0")}`;
  return { x: xOf(from, at), ya: yOf(valueA), yb: yOf(valueB), date, valueA, valueB };
}
