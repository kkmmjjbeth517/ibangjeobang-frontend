"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useApp } from "./AppProvider";
import HomeLink from "./HomeLink";
import Icon from "./Icon";
import { logout } from "@/lib/auth";

/** 회원가입 화면에는 상단 바와 왼쪽 메뉴가 없습니다. */
const isBare = (pathname: string) => pathname === "/signup";

export function Topbar() {
  const pathname = usePathname();
  const { user, setUser, notice, openLogin, openPopup, closePopup } = useApp();
  if (isBare(pathname)) return null;

  async function handleLogout() {
    closePopup();
    try {
      await logout();
      setUser(null);
      notice("로그아웃했습니다.");
    } catch (reason) {
      notice(reason instanceof Error ? reason.message : "로그아웃하지 못했습니다. 다시 시도해 주세요.");
    }
  }

  return (
    <header className="topbar">
      <HomeLink homeId={null} className="brand">
        <Image src="/images/logo.svg" width={105} height={34} alt="이방저방" />
      </HomeLink>
      {user ? (
        <button
          type="button" className="user"
          onClick={() => openPopup(`${user.name} 님`, <button type="button" className="primary" onClick={handleLogout}>로그아웃</button>)}
        >
          <Image src="/images/user.svg" width={34} height={34} alt="" />
          {user.name} 님
        </button>
      ) : user === null && (
        <button type="button" id="login" className="login" onClick={() => openLogin()}>로그인하세요</button>
      )}
    </header>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { user, openLogin } = useApp();
  if (isBare(pathname)) return null;
  const current = (path: string) => (pathname === path ? "page" : undefined);
  // 로그인하지 않고 누르면 화면을 옮기면서 로그인 팝업도 띄웁니다. 로그인하면 바로 그 화면이 보입니다.
  const askLogin = (event: MouseEvent, reason: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // 새 탭으로 여는 경우
    if (user === null) openLogin(reason);
  };
  return (
    <nav className="sidebar" aria-label="주 메뉴">
      <HomeLink homeId={null} aria-current={current("/")}><Icon name="home" size={20} /><span>홈</span></HomeLink>
      <Link href="/bookmarks" aria-current={current("/bookmarks")} onClick={(event) => askLogin(event, "로그인이 필요해요. 로그인하면 내 북마크를 볼 수 있어요.")}><Icon name="bookmark" size={20} /><span>북마크</span></Link>
      <Link href="/history" aria-label="대화기록" aria-current={current("/history")} onClick={(event) => askLogin(event, "로그인이 필요해요. 로그인하면 내 상담 기록을 볼 수 있어요.")}><Icon name="clock" size={20} /><span>기록</span></Link>
    </nav>
  );
}
