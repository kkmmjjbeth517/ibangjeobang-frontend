"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { useApp } from "./AppProvider";
import ChatPanel from "./ChatPanel";
import DetailPanel from "./DetailPanel";
import Icon from "./Icon";
import MapBackground from "./map/MapBackground";
import { homes } from "@/lib/homes";
import { hasApi, useMapHome } from "@/lib/mapApi";

/** 홈: 맨 뒤에 지도, 그 위에 단지 정보(왼쪽)와 챗봇(오른쪽). 보고 있는 단지는 주소의 ?home=단지id 로 정해집니다. */
export default function HomeScreen() {
  const params = useSearchParams();
  const { homeRequest, openHome, setUnread, unread } = useApp();
  const target = useMapHome(params.get("home"));
  const targetId = target?.id ?? null;

  const [chatOpen, setChatOpen] = useState(params.get("chat") === "1");
  const [detailOpen, setDetailOpen] = useState(!chatOpen);
  const [chartMode, setChartMode] = useState(1); // 처음에는 5년
  const [seen, setSeen] = useState({ seq: homeRequest.seq, targetId });

  // 단지를 새로 열면(링크·말풍선·뒤로 가기) 정보 패널을 펼칩니다. 링크로 열었을 때는 챗봇을 닫습니다.
  if (seen.seq !== homeRequest.seq || seen.targetId !== targetId) {
    setSeen({ seq: homeRequest.seq, targetId });
    if (seen.seq !== homeRequest.seq) {
      if (homeRequest.id) setDetailOpen(true);
      if (!homeRequest.keepChat) setChatOpen(false);
    } else if (targetId) {
      setDetailOpen(true);
    }
  }

  const select = (id: string) => openHome(id, { keepChat: true });

  function openChat() {
    setDetailOpen(false);
    setUnread(false);
    setChatOpen(true);
  }
  const closeChat = useCallback(() => {
    setChatOpen(false);
    // '상담 이어가기'로 붙은 ?chat=1 을 지워, 새로고침해도 닫힌 채로 있게 합니다.
    if (location.search === "?chat=1") window.history.replaceState(null, "", "/");
  }, []);

  const focusKey = `${homeRequest.seq}-${targetId}`;
  return (
    <section id="home" aria-label="단지 지도">
      <MapBackground target={target} focusKey={focusKey} leftOpen={detailOpen} rightOpen={chatOpen} onSelect={select} />

      <DetailPanel key={focusKey} home={target ?? (hasApi ? null : homes[0])} open={detailOpen} chartMode={chartMode} onChartMode={setChartMode} onSelect={select} />
      <button
        type="button" id="fold" aria-controls="detail" aria-expanded={detailOpen}
        aria-label={detailOpen ? "단지 정보 접기" : "단지 정보 펼치기"} onClick={() => setDetailOpen(!detailOpen)}
      >
        <Icon name="chevron" className="chev" />
      </button>

      {chatOpen ? <ChatPanel onClose={closeChat} /> : (
        <button type="button" id="launch" aria-label={unread ? "챗봇 열기, 확인하지 않은 대화 있음" : "챗봇 열기"} onClick={openChat}>
          <svg width="36" height="47" viewBox="0 0 36 47" aria-hidden="true"><path fill="#fff" d="M0 31.41a4.07 4.07 0 0 1 4.07-4.06h26.9a4.07 4.07 0 0 1 4.07 4.06C35.04 40.02 28.06 47 19.45 47h-3.86C6.98 47 0 40.02 0 31.41Z" /><path fill="#fff" fillRule="evenodd" d="M25.62 4.27a6 6 0 0 1 6 6v6.8a6 6 0 0 1-6 6H9.42a6 6 0 0 1-6-6v-6.8a6 6 0 0 1 6-6h16.2ZM12.39 11.96a2.14 2.14 0 1 0 0 4.28 2.14 2.14 0 0 0 0-4.28Zm10.26 0a2.14 2.14 0 1 0 0 4.28 2.14 2.14 0 0 0 0-4.28Z" /><path fill="#fff" d="M15.38 2.14a2.14 2.14 0 0 1 4.27 0v2.13h-4.27V2.14Z" /></svg>
          {unread && <span className="unread-dot" />}
        </button>
      )}
    </section>
  );
}
