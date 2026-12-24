"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
        <button type="button" id="login" className="login" onClick={openLogin}>로그인하세요</button>
      )}
    </header>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  if (isBare(pathname)) return null;
  const current = (path: string) => (pathname === path ? "page" : undefined);
  return (
    <nav className="sidebar" aria-label="주 메뉴">
      <HomeLink homeId={null} aria-current={current("/")}><Icon name="home" size={20} /><span>홈</span></HomeLink>
      <Link href="/bookmarks" aria-current={current("/bookmarks")}><Icon name="bookmark" size={20} /><span>북마크</span></Link>
      <Link href="/history" aria-label="대화기록" aria-current={current("/history")}><Icon name="clock" size={20} /><span>기록</span></Link>
    </nav>
  );
}
