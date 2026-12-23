// 시세 그래프 예시 데이터. '최근 3년'은 피그마 Vector 7(파랑)·Vector 6(회색) 경로를 그대로 사용합니다.
type Point = [x: number, y: number];

const designA: Point[] = [[0, 57], [20, 57], [33, 50], [45.5, 42.5], [57.5, 50], [76.5, 42.5], [90.5, 42.5], [101.5, 38], [113, 38], [119.5, 42.5], [130.5, 31], [143.5, 31], [153, 25], [168, 25], [174, 31], [181.5, 25], [193.5, 15], [205, 12], [221.5, 6], [232.5, 6], [239.5, 2], [248, 0]];
const designB: Point[] = [[0, 51.5], [22.5, 47.5], [27, 45], [44, 47.5], [56, 38], [64, 39.5], [79, 35.5], [91.5, 39.5], [103.5, 35.5], [120, 39.5], [130, 35.5], [146, 35.5], [150, 30.5], [168.5, 29], [172.5, 26], [178.5, 24], [191, 8], [200, 8], [220.5, 0], [229, 3], [236, 0], [246.5, 0]];

const move = (points: Point[], fn: (x: number, y: number) => Point) => points.map(([x, y]) => fn(x, y));
const lineA = move(designA, (x, y) => [x, y + 10]);
const lineB = move(designB, (x, y) => [x + 1, y + 31]);

export const chartModes = [
  { label: "최근 3년", years: [2024, 2025, 2026], startYear: 2024, stepMonths: 1, a: lineA, b: lineB },
  {
    label: "전체 기간", years: [2020, 2023, 2026], startYear: 2020, stepMonths: 3,
    a: move(lineA, (x, y) => [x, Math.min(118, y + 34 - x / 7.3)]),
    b: move(lineB, (x, y) => [x, Math.min(120, y + 30 - x / 8.3)]),
  },
  { label: "매매/전세", years: [2024, 2025, 2026], startYear: 2024, stepMonths: 1, a: lineA, b: move(lineA, (x, y) => [x, y + 44 + Math.sin(x / 19) * 3]) },
  { label: "비교", years: [2024, 2025, 2026], startYear: 2024, stepMonths: 1, a: lineA, b: move(lineB, (x, y) => [x, y + 14 + Math.cos(x / 23) * 4]) },
];

function yAt(points: Point[], x: number) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i];
    if (x <= x1) {
      const [x0, y0] = points[i - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return points[points.length - 1][1];
}

// 기본 위치(2024.12)에서 피그마 툴팁 값 3,680만 / 3,402만이 나오도록 맞춘 환산식입니다.
const toValue = (y: number) => Math.round(3680 - (y - 48) * 14.643);

export function readChart(modeIndex: number, step: number) {
  const mode = chartModes[modeIndex];
  const x = Math.min(248, (step + 1) * 8.875);
  const ya = yAt(mode.a, x);
  const yb = yAt(mode.b, x);
  const month = step * mode.stepMonths;
  const date = `${mode.startYear + Math.floor(month / 12)}.${String((month % 12) + 1).padStart(2, "0")}`;
  return { x, ya, yb, date, valueA: toValue(ya), valueB: toValue(yb) };
}
