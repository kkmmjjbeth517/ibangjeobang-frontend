"use client";

import type { ReactNode } from "react";
import { useApp } from "./AppProvider";

/** 보여 줄 내용이 없을 때의 안내. children에는 버튼이나 링크를 넣습니다. */
export default function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
}

/** 로그인해야 볼 수 있는 화면의 안내. 로그인하면 그 자리에서 원래 내용으로 바뀝니다. */
export function LoginNeeded({ text }: { text: string }) {
  const { user, openLogin } = useApp();
  if (user === undefined) return null; // 로그인했는지 확인하는 동안은 비워 둡니다.
  return (
    <EmptyState title="로그인이 필요해요" text={text}>
      <button type="button" className="primary" onClick={() => openLogin()}>로그인하기</button>
    </EmptyState>
  );
}
