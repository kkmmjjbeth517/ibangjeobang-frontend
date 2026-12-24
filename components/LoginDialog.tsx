"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "./AppProvider";
import Icon from "./Icon";
import { login } from "@/lib/auth";

/** 로그인 팝업. 로그인 버튼을 누르거나 Enter를 치면 로그인합니다. */
export default function LoginDialog({ reason: guide, onClose }: { reason?: string; onClose: () => void }) {
  const { setUser, notice } = useApp();
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus(); // 닫기 버튼 대신 아이디 칸에서 시작합니다.
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return; // 두 번 눌러도 한 번만 보냅니다.
    const data = new FormData(event.currentTarget);
    const id = String(data.get("id")).trim();
    const password = String(data.get("password"));
    if (!id || !password) return setError("아이디와 비밀번호를 모두 입력해 주세요.");
    setSending(true);
    try {
      const user = await login({ id, password });
      setUser(user);
      notice(`${user.name} 님, 환영합니다.`);
      dialog.current?.close();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "로그인하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog id="login-dialog" ref={dialog} aria-labelledby="login-title" aria-describedby={guide ? "login-reason" : undefined} onClose={onClose}>
      <div className="login-head">
        <h2 id="login-title">로그인</h2>
        <button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}><Icon name="x" size={30} /></button>
      </div>
      {guide && <p id="login-reason" className="login-reason">{guide}</p>}
      <form onSubmit={submit} onChange={() => setError("")} noValidate>
        <div className="login-fields">
          <input className="field" name="id" placeholder="아이디" aria-label="아이디" autoComplete="username" autoCapitalize="none" />
          <input className="field" name="password" type="password" placeholder="비밀번호" aria-label="비밀번호" autoComplete="current-password" />
          {error && <p className="field-error" role="alert">{error}</p>}
        </div>
        <button type="submit" className="login-submit" aria-disabled={sending}>{sending ? "로그인 중…" : "로그인"}</button>
      </form>
      <p className="login-foot">
        <span>아직 회원이 아니신가요?</span>
        <Link href="/signup" onClick={() => dialog.current?.close()}>회원가입</Link>
      </p>
    </dialog>
  );
}
