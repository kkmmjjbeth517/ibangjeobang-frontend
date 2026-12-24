"use client";

import { useRouter } from "next/navigation";
import { Fragment, useRef } from "react";
import Answer from "./Answer";
import { useApp } from "./AppProvider";
import EmptyState, { LoginNeeded } from "./EmptyState";
import HomeLink from "./HomeLink";
import Icon from "./Icon";
import { formatPrice } from "@/lib/homes";
import type { Recommendation } from "@/lib/recommendations";

function RecommendationCard({ item }: { item: Recommendation }) {
  const size = [item.area && `${item.area}㎡`, item.pyeong && (item.area ? `(${item.pyeong}평)` : `${item.pyeong}평`)].filter(Boolean).join(" ");
  return (
    <article className="match">
      <div>
        {/* 적합도는 챗봇 AI가 준 값만 보여 줍니다. 값이 없으면 이 줄을 숨깁니다. */}
        {item.score !== null && <p className="match-score">적합도 {item.score}% 일치</p>}
        <h4>{item.name}</h4>
        <p className="match-meta">
          {item.address && <span>{item.address}</span>}
          {size && <span>{size}</span>}
          {item.units !== null && <span>{item.units.toLocaleString("ko-KR")}세대</span>}
        </p>
      </div>
      <div className="match-body">
        <div className="reasons">
          {item.reasons.length > 0 && (
            <>
              <b>AI 선정 핵심 사유</b>
              <ol>{item.reasons.map(({ title, text }) => <li key={title}>{title}<span>{text}</span></li>)}</ol>
            </>
          )}
        </div>
        <div className="match-side">
          {item.avgPrice !== null && <div className="match-price">최근 1개월 평균 실거래가<strong>{formatPrice(item.avgPrice)}원</strong></div>}
          <div className="match-actions">
            <HomeLink homeId={item.id} className="dark" style={{ flex: 1 }}><Icon name="pin" size={20} />지도에서 보기</HomeLink>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HistoryScreen() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const { user, consultations, selected, setActive, setSelected, setUnread } = useApp();
  const consultation = consultations[selected] ?? consultations.at(0); // 상담이 하나도 없으면 undefined

  /** 챗봇을 엽니다. index가 -1이면 새 대화 */
  function openChat(index: number) {
    setActive(index);
    setUnread(false);
    router.push("/?chat=1");
  }

  return (
    <section id="history" className="page" ref={section}>
      <h1 className="page-title">AI 챗봇 대화 기록</h1>
      {!user ? <LoginNeeded text="로그인하면 지난 상담 기록을 볼 수 있어요." /> : !consultation ? (
        <EmptyState title="아직 상담 기록이 없어요" text="AI 이방저방 중개사와 나눈 대화가 여기에 모여요.">
          <button type="button" className="primary" onClick={() => openChat(-1)}>상담 시작하기</button>
        </EmptyState>
      ) : (
        <div id="report">
          <time className="report-date">{consultation.date} 상담</time>
          <h2 className="report-title">{consultation.title}</h2>
          <button type="button" id="resume" className="primary" onClick={() => openChat(selected)}>상담 이어가기<Icon name="arrow" size={24} /></button>
          {consultation.turns.map((turn, i) => (
            <Fragment key={i}>
              <div className="transcript">
                <div className="q"><h3>Q. 원본 질의</h3><p>{turn.q}</p></div>
                <div className="a">
                  <h3>A. 이방저방 AI 어드바이저 모델 진단 결과</h3>
                  {turn.report ? <p>{turn.a}</p> : <div className="reply"><Answer turn={turn} /></div>}
                </div>
              </div>
              {!!turn.recommendations?.length && (
                <>
                  <h3 className="match-title">AI 빅데이터 종합 매칭 결과: 최적 단지 {turn.recommendations.length}곳</h3>
                  {turn.recommendations.map((item) => <RecommendationCard key={item.id} item={item} />)}
                </>
              )}
            </Fragment>
          ))}
          <p className="report-note">예시 상담 화면입니다. 새 대화는 현재 브라우저 탭에만 저장됩니다.</p>
        </div>
      )}
    </section>
  );
}
