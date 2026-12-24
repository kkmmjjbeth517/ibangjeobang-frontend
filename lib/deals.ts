import type { Area } from "./homes";

// 실거래 목록 예시. 날짜와 위치는 임의의 값이고, 가격은 지금 보고 있는 단지·평형의 가격(만원)에 맞춰 계산합니다.
const areaSize: Record<Area, string> = { "20평": "49.87㎡", "30평": "84.89㎡", "40평": "114.75㎡" };
const sampleDeals = [
  { date: "2026.11.08", ratio: 1.02, place: "20동 2층" },
  { date: "2026.05.22", ratio: 0.98, place: "20동 2층" },
  { date: "2025.09.13", ratio: 0.95, place: "11동 7층" },
  { date: "2023.04.02", ratio: 0.83, place: "7동 15층" },
  { date: "2020.10.27", ratio: 0.7, place: "3동 9층" },
];
export const dealsOf = (amount: number, area: Area) =>
  sampleDeals.map(({ date, ratio, place }) => ({ date, place, size: areaSize[area], price: Math.round((amount * ratio) / 100) * 100 }));
