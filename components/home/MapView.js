'use client';
// 지도 영역: 가격 말풍선, 지도 컨트롤, 챗봇 버튼
// 지금은 지도 이미지 배경이고, 나중에 카카오·네이버 지도 SDK로 바꿀 자리입니다.
import { useEffect, useRef } from 'react';
import { LocateIcon, PlusIcon, MinusIcon } from '../icons';

export default function MapView({ pins, onSelectPin, chatOpen, onOpenChat }) {
  const botRef = useRef(null);
  const wasOpen = useRef(chatOpen);

  // 챗봇을 닫으면 키보드 포커스를 챗봇 버튼으로 되돌림
  useEffect(() => {
    if (wasOpen.current && !chatOpen) botRef.current?.focus();
    wasOpen.current = chatOpen;
  }, [chatOpen]);

  return (
    <main className="map" aria-label="지도">
      <div>
        {pins.map((p) => (
          <button
            key={p.key}
            type="button"
            className="pin"
            style={{ left: p.x, top: p.y, width: p.w }}
            onClick={() => onSelectPin(p.key)}
          >
            <span className="n">{p.name}</span>
            <span className="c">매물 {p.listings}건</span>
            <span className="p">{p.price}</span>
            <span className="d">{p.change}</span>
          </button>
        ))}
      </div>

      <div className="ctrl" hidden={chatOpen}>
        <button type="button" aria-label="내 위치"><LocateIcon /></button>
        <button type="button" aria-label="확대"><PlusIcon /></button>
        <button type="button" aria-label="축소"><MinusIcon /></button>
      </div>

      <button
        ref={botRef}
        className="bot"
        type="button"
        aria-label="AI 챗봇 열기"
        aria-controls="chat"
        aria-expanded={chatOpen}
        hidden={chatOpen}
        onClick={onOpenChat}
      >
        <img src="/assets/robot.svg" width={35} height={47} alt="" />
        {/* 이어갈 대화가 있다는 노란 점 */}
        <span className="dot" />
      </button>
    </main>
  );
}
