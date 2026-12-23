import { Fragment } from "react";
import HomeLink from "./HomeLink";
import { getHome } from "@/lib/homes";
import type { Turn } from "@/lib/consultations";

function HomeLinks({ ids, flush, onOpen }: { ids: string[]; flush?: boolean; onOpen?: () => void }) {
  return (
    <div className={`home-links${flush ? " flush" : ""}`}>
      {ids.map((id) => <HomeLink key={id} homeId={id} className="home-link" onOpen={onOpen}>{getHome(id).name}</HomeLink>)}
    </div>
  );
}

/** 챗봇 답변. 챗봇 패널과 대화기록 화면에서 함께 씁니다. */
export default function Answer({ turn, onOpenHome }: { turn: Turn; onOpenHome?: () => void }) {
  if (!turn.eunma) {
    return <><p>{turn.a}</p><HomeLinks ids={turn.ids} flush onOpen={onOpenHome} /></>;
  }
  return (
    <>
      <p>{turn.a.split("은마아파트").map((text, i) => <Fragment key={i}>{i > 0 && <b>은마아파트</b>}{text}</Fragment>)}</p>
      <h3>주요 고려사항</h3>
      <ul>
        <li><b>토지거래허가구역 지정 유지: 은마아파트는 2025년 10월 20일부터 2026년 12월 31일까지</b> 토지거래허가구역으로 지정되어 있어요. 이 기간 동안에는 실거주 목적이 아니면 매수 자체가 어렵고, 실거주 목적이라도 관할 구청의 허가를 받아야 해요.</li>
        <li><b>재건축 진행 상황: 1979년 준공된 4,424세대 대단지로, </b>현재 조합원 분양신청을 마쳤고 관리처분 인가가 임박했다는 매물 설명이 있어요. 재건축 사업이 본궤도에 오르면 가치 상승을 기대할 수 있지만, 초기 단계는 아니더라도 사업 기간이 길고 추가 분담금 등 변수가 많다는 점을 염두에 두셔야 해요.</li>
      </ul>
      <HomeLinks ids={turn.ids} onOpen={onOpenHome} />
    </>
  );
}
