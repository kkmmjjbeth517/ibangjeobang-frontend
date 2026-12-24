import type { MapHome } from "./mapApi";

// AI 예상 시세(만원) 예시 값입니다. homes.ts의 예시 단지에만 쓰고, 백엔드에서 받은 단지는 받은 aiPrice를 씁니다.
const sampleAiPrices: Record<string, number> = {
  tower: 37400,
  mapo: 218600,
  helio: 223000,
  eunma: 205000,
  samsung: 108700,
  xi: 143500,
  raemian: 161000,
  prugio: 100000,
};

export type AiDiff = {
  kind: "cheap" | "expensive" | "same";
  /** 부호 없는 차이(%). 소수 첫째 자리까지 */
  percent: number;
  /** 말풍선에 쓰는 짧은 문구 */
  label: string;
};

/** 실제 가격이 AI 예상 시세보다 몇 % 싸거나 비싼지 계산합니다. 예상 시세가 없으면 null입니다. */
export function aiDiffOf(home: MapHome): AiDiff | null {
  const aiPrice = home.live ? home.aiPrice : sampleAiPrices[home.id];
  if (!aiPrice) return null;
  const diff = ((home.price - aiPrice) / aiPrice) * 100;
  const percent = Math.round(Math.abs(diff) * 10) / 10;
  if (percent === 0) return { kind: "same", percent, label: "시세와 비슷" };
  return diff < 0
    ? { kind: "cheap", percent, label: `${percent}% 저렴` }
    : { kind: "expensive", percent, label: `${percent}% 비쌈` };
}
