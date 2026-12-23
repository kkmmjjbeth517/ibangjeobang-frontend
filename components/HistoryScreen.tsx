"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import Answer from "./Answer";
import { useApp } from "./AppProvider";
import HomeLink from "./HomeLink";
import Icon from "./Icon";
import Listings, { listingCount } from "./Listings";
import { recommendations } from "@/lib/consultations";
import { addressOf, getHome } from "@/lib/homes";

function Recommendation({ item }: { item: (typeof recommendations)[number] }) {
  const { openPopup } = useApp();
  const home = getHome(item.id);
  const count = listingCount(home);
  return (
    <article className="match">
      <div>
        <p className="match-score">적합도 {item.score}% 일치</p>
        <h4>{home.name}</h4>
        <p className="match-meta"><span>{addressOf(home)}</span><span>84.89㎡ (34평)</span><span>{home.units}세대</span></p>
      </div>
      <div className="match-body">
        <div className="reasons">
          <b>AI 선정 핵심 사유</b>
          <ol>{item.reasons.map(([title, text]) => <li key={title}>{title}<span>{text}</span></li>)}</ol>
        </div>
        <div className="match-side">
          <div className="match-price">최근 1개월 평균 실거래가<strong>{item.price}</strong></div>
          <div className="match-actions">
            <HomeLink homeId={home.id} className="dark"><Icon name="pin" size={20} />지도에서 보기</HomeLink>
            <button type="button" className="primary" onClick={() => openPopup(`${home.name} 매물 ${count}건`, <Listings home={home} />)}>매물 {count}건 확인</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HistoryScreen() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const { consultations, selected, setActive, setSelected, setUnread } = useApp();
  const consultation = consultations[selected] ?? consultations[0];

  function resume() {
    setActive(selected);
    setUnread(false);
    router.push("/?chat=1");
  }

  return (
    <section id="history" className="page" ref={section}>
      <h1 className="page-title">AI 챗봇 대화 기록</h1>
      <div id="report">
        <time className="report-date">{consultation.date} 상담</time>
        <h2 className="report-title">{consultation.title}</h2>
        <button type="button" id="resume" className="primary" onClick={resume}>상담 이어가기<Icon name="arrow" size={24} /></button>
        {consultation.turns.map((turn, i) => (
          <div className="transcript" key={i}>
            <div className="q"><h3>Q. 원본 질의</h3><p>{turn.q}</p></div>
            <div className="a">
              <h3>A. 이방저방 AI 어드바이저 모델 진단 결과</h3>
              {turn.report ? <p>{turn.a}</p> : <div className="reply"><Answer turn={turn} /></div>}
            </div>
          </div>
        ))}
        {consultation.turns.some((turn) => turn.report) && (
          <>
            <h3 className="match-title">AI 빅데이터 종합 매칭 결과: 최적 단지 3곳</h3>
            {recommendations.map((item) => <Recommendation key={item.id} item={item} />)}
          </>
        )}
        <p className="report-note">예시 상담 화면입니다. 새 대화는 현재 브라우저 탭에만 저장됩니다.</p>
      </div>
    </section>
  );
}
