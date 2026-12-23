'use client';
// AI 챗봇 패널
// 메시지 목록을 상태(messages)로 들고 있고, 질문을 보내면 lib/api.js 의 askChatbot() 을 부릅니다.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { askChatbot } from '@/lib/api';
import { complexes } from '@/lib/data';
import { CloseIcon, MenuIcon, SendIcon } from '../icons';

// 처음 보여줄 이전 대화 (디자인 시안 내용)
const INITIAL_MESSAGES = [
  { id: 'm1', role: 'me', text: '서울시 강남구 대치동 은마아파트를 지금 매수해도 될까?', initial: true },
  { id: 'm2', role: 'ai', kind: 'intro', complexKey: 'eunma' },
];

function IntroAnswer() {
  return (
    <>
      <p>
        <b>은마아파트</b> 매수를 고민하고 계시는군요.
        <br />
        현재 상황을 종합적으로 고려했을 때, <b>은마아파트</b>는 재건축이라는 큰 호재를 가지고 있지만,
        토지거래허가구역 지정과 높은 가격, 그리고 재건축 사업의 불확실성이라는 리스크도 함께 안고 있어
        신중한 접근이 필요해요.
      </p>
      <h3>주요 고려사항</h3>
      <ul>
        <li>
          <b>토지거래허가구역 지정 유지: 은마아파트는 2025년 10월 20일부터 2026년 12월 31일까지</b>{' '}
          토지거래허가구역으로 지정되어 있어요. 이 기간 동안에는 실거주 목적이 아니면 매수 자체가
          어렵고, 실거주 목적이라도 관할 구청의 허가를 받아야 해요.
        </li>
        <li>
          <b>재건축 진행 상황: 1979년 준공된 4,424세대 대단지로,</b> 현재 조합원 분양신청을 마쳤고
          관리처분 인가가 임박했다는 매물 설명이 있어요. 재건축 사업이 본궤도에 오르면 가치 상승을
          기대할 수 있지만, 초기 단계는 아니더라도 사업 기간이 길고 추가 분담금 등 변수가 많다는 점을
          염두에 두셔야 해요.
        </li>
      </ul>
    </>
  );
}

export default function ChatPanel({ open, onClose, onSelectComplex }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  // 열릴 때 입력창에 포커스
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // 새 메시지가 생기거나 패널이 열리면 맨 아래로 스크롤
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, open]);

  // ESC로 닫기
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const send = async (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || sending) return;
    setInput('');
    setSending(true);

    const typingId = `t${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: `q${Date.now()}`, role: 'me', text: q },
      { id: typingId, role: 'ai', typing: true },
    ]);

    let answer;
    try {
      answer = await askChatbot(q);
    } catch {
      answer = { text: '답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요.', complexKey: null };
    }

    // '작성 중' 말풍선을 실제 답변으로 교체
    setMessages((prev) =>
      prev.map((m) => (m.id === typingId ? { id: typingId, role: 'ai', ...answer } : m))
    );
    if (answer.complexKey) onSelectComplex(answer.complexKey);
    setSending(false);
  };

  return (
    <section className="chat" id="chat" aria-label="AI 이방저방 중개사" hidden={!open}>
      <header className="chat-hd">
        <button type="button" aria-label="챗봇 닫기" onClick={onClose}>
          <CloseIcon />
        </button>
        <h2>AI 이방저방 중개사</h2>
        <Link href="/history" aria-label="대화 기록 보기">
          <MenuIcon />
        </Link>
      </header>

      <div className="chat-log" ref={logRef} aria-live="polite">
        {messages.map((m) =>
          m.role === 'me' ? (
            <p key={m.id} className={m.initial ? 'me' : 'me new'}>{m.text}</p>
          ) : (
            <div key={m.id} className={`ai-msg${m.typing ? ' typing' : ''}`}>
              {m.typing ? (
                <p>답변을 작성하고 있어요…</p>
              ) : m.kind === 'intro' ? (
                <IntroAnswer />
              ) : (
                <p>{m.text}</p>
              )}
              {m.complexKey && complexes[m.complexKey] && (
                <button type="button" className="c-link" onClick={() => onSelectComplex(m.complexKey)}>
                  {complexes[m.complexKey].name}
                </button>
              )}
            </div>
          )
        )}
      </div>

      <footer className="chat-ft">
        <p className="when">3일 전 대화</p>
        <form className="chat-in" onSubmit={send}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="관심 있는 단지 이름을 입력해 주세요"
            aria-label="메시지 입력"
            autoComplete="off"
          />
          <button type="submit" aria-label="보내기" disabled={sending}>
            <SendIcon />
          </button>
        </form>
        <p className="disc">AI 학습 데이터 기반의 답변으로, 실제와 차이가 있을 수 있습니다.</p>
      </footer>
    </section>
  );
}
