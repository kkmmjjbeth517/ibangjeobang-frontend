// 기록 화면의 추천 단지 카드(적합도, 추천 사유)에 쓰는 데이터

export type Recommendation = {
  id: string;
  name: string;
  /** 적합도(1~100). 챗봇 AI가 주는 값이고, 없으면 null이라 화면에서 문구를 숨깁니다. */
  score: number | null;
  address: string;
  /** 전용면적(㎡) */
  area: number | null;
  /** 평형 (예: 34) */
  pyeong: number | null;
  /** 세대수 */
  units: number | null;
  /** 최근 1개월 평균 실거래가(만원) */
  avgPrice: number | null;
  reasons: { title: string; text: string }[];
};

// ───────────── 백엔드와 맞추는 곳 ─────────────
/** 백엔드가 준 추천 단지 하나(row)를 화면에서 쓰는 모양으로 바꿉니다. 오른쪽의 row.이름을 백엔드가 쓰는 이름으로 맞춰 주세요. */
function toRecommendation(row: Record<string, unknown>): Recommendation | null {
  if (row.complexId == null || !row.name) return null; // 어느 단지인지 모르면 카드를 만들지 않습니다.
  return {
    id: String(row.complexId),
    name: String(row.name),
    score: toScore(row.score),
    address: String(row.address ?? ""),
    area: toPositive(row.area),
    pyeong: toPositive(row.pyeong),
    units: toPositive(row.households),
    avgPrice: toPositive(row.avgPrice),
    reasons: Array.isArray(row.reasons)
      ? row.reasons.filter((reason) => reason?.title).map((reason) => ({ title: String(reason.title), text: String(reason.text ?? "") }))
      : [],
  };
}
// ──────────────────────────────────────────

/** 백엔드 응답의 추천 목록을 바꿉니다. 순서는 백엔드가 준 그대로입니다. */
export function toRecommendations(data: unknown): Recommendation[] {
  return Array.isArray(data) ? data.map(toRecommendation).filter((item) => item !== null) : [];
}

/** 0보다 큰 숫자만 받습니다. "34" 같은 숫자 글자도 됩니다. */
function toPositive(value: unknown): number | null {
  const number = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(number) && number > 0 ? number : null;
}

/** 적합도는 1~100만 받아 정수로 반올림합니다. 0.98처럼 범위를 벗어난 값은 잘못 보여 주지 않도록 숨깁니다. */
function toScore(value: unknown): number | null {
  const number = toPositive(value);
  return number !== null && number >= 1 && number <= 100 ? Math.round(number) : null;
}

// 예시 추천 단지. 백엔드에 제안한 응답과 같은 모양입니다. 챗봇 API를 연결하면 지워도 됩니다.
export const sampleRecommendations = toRecommendations([
  {
    complexId: "mapo", name: "마포래미안푸르지오", score: 98,
    address: "서울특별시 마포구 아현동", area: 84.89, pyeong: 34, households: 3885, avgPrice: 185000,
    reasons: [
      { title: "한서초 초품아 단지", text: "단지 내 전용 보행육교 및 차량통제 안심등굣길 구비로 초등 저학년 최적." },
      { title: "더블 역세권", text: "2호선 아현역(도보 5분), 5호선 애오개역(도보 6분), 여의도역 대중교통 12분." },
      { title: "커뮤니티 및 상권", text: "대단지 피트니스, 독서실 완비 및 아현시장/이마트 마포점 인접." },
    ],
  },
  {
    complexId: "helio", name: "헬리오시티", score: 94,
    address: "서울특별시 송파구 가락동", area: 84.89, pyeong: 34, households: 9510, avgPrice: 179000,
    reasons: [
      { title: "대단지 생활권", text: "단지 내 산책로와 어린이 놀이터, 커뮤니티 시설을 함께 이용할 수 있습니다." },
      { title: "교통 접근성", text: "8호선 송파역과 인접해 잠실·강남 방면 이동이 편리합니다." },
      { title: "학교 및 상권", text: "단지 내 초등학교와 대형 상가가 가까워 생활 편의성이 높습니다." },
    ],
  },
  {
    complexId: "eunma", name: "은마아파트", score: 91,
    address: "서울특별시 강남구 대치동", area: 84.89, pyeong: 34, households: 4424, avgPrice: 182000,
    reasons: [
      { title: "교육 환경", text: "대치동 학원가와 학교가 가까운 단지입니다." },
      { title: "교통 접근성", text: "3호선 대치역과 학여울역을 이용할 수 있습니다." },
      { title: "재건축 고려사항", text: "사업 진행 단계와 추가 분담금 여부를 함께 확인하세요." },
    ],
  },
]);
