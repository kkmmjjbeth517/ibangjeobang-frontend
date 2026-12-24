"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Answer from "./Answer";
import { useApp } from "./AppProvider";
import Icon from "./Icon";

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { active, ask, consultations, notice, openLogin, user, setActive, setSelected, setUnread } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const head = useRef<HTMLDivElement>(null);
  const messages = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const consultation = consultations[active];
  const turnCount = consultation?.turns.length ?? 0;

  useEffect(() => input.current?.focus(), []);

  useEffect(() => {
    const element = messages.current;
    if (element) element.scrollTop = turnCount > 1 ? element.scrollHeight : 0;
  }, [active, turnCount]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!head.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      if (menuOpen) setMenuOpen(false);
      else onClose();
    };
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, onClose]);

  function openConsultation(index: number) {
    setActive(index);
    if (index >= 0) setSelected(index);
    setMenuOpen(false);
    setQuestion("");
    input.current?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const text = question.trim();
    if (!text) return notice("질문을 입력해 주세요.");
    ask(text);
    setQuestion("");
  }

  return (
    <aside id="chat" aria-label="AI 이방저방 중개사">
      <div className="chat-head" ref={head}>
        <button type="button" id="close-chat" aria-label="챗봇 닫기" onClick={onClose}><Icon name="x" size={30} /></button>
        <h2>AI 이방저방 중개사</h2>
        <button type="button" id="chat-menu" aria-label="대화 메뉴" aria-expanded={menuOpen} aria-controls="threads" onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" size={24} /></button>
        <div id="threads" hidden={!menuOpen}>
          <button type="button" onClick={() => openConsultation(-1)}>+ 새 대화</button>
          <Link href="/history" onClick={() => { if (user === null) openLogin("로그인이 필요해요. 로그인하면 내 상담 기록을 볼 수 있어요."); }}>대화 기록 전체 보기</Link>
          {consultations.map((item, i) => (
            <button type="button" key={i} aria-current={i === active || undefined} onClick={() => openConsultation(i)}>{item.title}</button>
          )).reverse()}
        </div>
      </div>
      <div id="messages" role="log" aria-label="대화 내용" ref={messages}>
        {consultation ? consultation.turns.map((turn, i) => (
          <div key={i}>
            <p className="question">{turn.q.replace(/^"|"$/g, "")}</p>
            {/* 답변의 단지 링크로 챗봇을 벗어나면 챗봇 버튼에 노란 알림이 깜빡입니다. */}
            <div className="reply"><Answer turn={turn} onOpenHome={() => setUnread(true)} /></div>
          </div>
        )) : (
          <div className="reply"><p>{"어떤 단지를 알아보고 계신가요?\n단지 이름이나 지역을 입력해 주세요."}</p></div>
        )}
      </div>
      <div className="chat-foot">
        <p id="when">{consultation ? `${consultation.date} 대화` : "새 대화"}</p>
        <form id="compose" onSubmit={submit}>
          <input
            id="question" ref={input} required maxLength={400} aria-label="질문 입력" placeholder="관심 있는 단지 이름을 입력해 주세요" autoComplete="off"
            value={question} onChange={(event) => setQuestion(event.target.value)}
          />
          <button type="submit" aria-label="질문 보내기"><Icon name="send" size={30} /></button>
        </form>
        <p className="note">AI 학습 데이터 기반의 답변으로, 실제와 차이가 있을 수 있습니다.</p>
      </div>
    </aside>
  );
}
