import { addressOf, findHome, formatPrice, homes, searchHomes } from "./homes";
import { sampleRecommendations, type Recommendation } from "./recommendations";

export type Turn = {
  q: string;
  a: string;
  ids: string[];
  report?: boolean;
  eunma?: boolean;
  /** 이 질문에 AI가 추천한 단지. 적합도는 질문마다 달라서 답변과 함께 보관합니다. */
  recommendations?: Recommendation[];
};
export type Consultation = { title: string; date: string; turns: Turn[] };

const recommendationIds = sampleRecommendations.map((item) => item.id);

export const initialConsultations: Consultation[] = [
  {
    title: "예산 15억 ~ 18억 마포·여의도 출퇴근 30평대 단지 추천",
    date: "2026년 12월 7일 (월) 오후 13:21",
    turns: [
      {
        q: "\"예산 15억~18억 원으로 마포나 여의도 출퇴근 편하고, 초등학생 자녀 한 명 있는 3인 가족 살기 좋\n은 30평대 아파트 추천해줘. 아이 안심통학이 가능하고 향후 5년 환금성 높은 대단지 위주로 검토해\n줘.\"",
        a: "마포구 아현·공덕 생활권 및 신수·대흥동 일대 총 42개 단지 중, 초등통학 안정성(통학로 보행로 확보)과 \n5호선/공항철도 기반 여의도 15분 도달성을 충족하는 단지 3곳을 최종 매칭하였습니다. 현 기준 실거래가 \n및 6개월 예측 시세를 종합 브리핑합니다.",
        ids: recommendationIds,
        report: true,
        recommendations: sampleRecommendations,
      },
    ],
  },
  {
    title: "은마아파트 매수 상담",
    date: "3일 전",
    turns: [
      {
        q: "서울시 강남구 대치동\n은마아파트를 지금 매수\n해도 될까?",
        a: "은마아파트 매수를 고민하고 계시는군요. \n현재 상황을 종합적으로 고려했을 때, 은마아파트는 \n재건축이라는 큰 호재를 가지고 있지만, 토지거래허가구역 \n지정과 높은 가격, 그리고 재건축 사업의 불확실성이라는 \n리스크도 함께 안고 있어 신중한 접근이 필요해요.",
        ids: ["eunma"],
        eunma: true,
      },
    ],
  },
];

/** 저장소에서 읽은 값이 상담 기록 형식인지 확인합니다. */
export function isConsultation(value: unknown): value is Consultation {
  const item = value as Consultation | null;
  return (
    !!item && typeof item.title === "string" && typeof item.date === "string" &&
    Array.isArray(item.turns) && item.turns.length > 0 &&
    item.turns.every(
      (turn) =>
        turn && typeof turn.q === "string" && typeof turn.a === "string" &&
        Array.isArray(turn.ids) && turn.ids.every((id) => !!findHome(id)) &&
        (!turn.report || Array.isArray(turn.recommendations)),
    )
  );
}

// 예시 답변입니다. RAG 챗봇 API가 준비되면 이 함수를 API 호출로 바꾸면 됩니다.
export function respond(question: string): Turn {
  const matches = homes.filter(
    (home) => question.includes(home.name) || home.district.split(" ").some((part) => question.includes(part)),
  );
  if (question.includes("추천") && !matches.length) {
    return { q: question, a: "예시 추천 단지 3곳입니다. 대화 기록에서 추천 사유와 실거래가를 비교해 보세요.", ids: recommendationIds, report: true, recommendations: sampleRecommendations };
  }
  const options = matches.length ? matches : searchHomes(question);
  if (!options.length) {
    return { q: question, a: "예시 단지에서 일치하는 결과를 찾지 못했어요.\n'강동구', '은마아파트'처럼 지역이나 단지 이름으로 다시 질문해 주세요.", ids: ["tower", "eunma", "mapo"] };
  }
  return {
    q: question,
    a: options.map((home) => `${home.name} · ${addressOf(home)}\n예시 실거래가 ${formatPrice(home.price)}원`).join("\n\n"),
    ids: options.map((home) => home.id),
  };
}
