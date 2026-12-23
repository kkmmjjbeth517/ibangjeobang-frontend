"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import HomeLink from "./HomeLink";
import Icon from "./Icon";

export function Topbar() {
  const { openPopup } = useApp();
  return (
    <header className="topbar">
      <HomeLink homeId={null} className="brand">
        <Image src="/images/logo.svg" width={105} height={34} alt="이방저방" />
      </HomeLink>
      <button
        type="button"
        id="login"
        className="login"
        onClick={() =>
          openPopup("이방저방", <>
            <p>현재는 로그인 없이 둘러볼 수 있는 시안입니다.</p>
            <p>북마크는 이 브라우저에, 대화는 현재 탭에만 저장됩니다.</p>
          </>)
        }
      >
        로그인하세요
      </button>
    </header>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const current = (path: string) => (pathname === path ? "page" : undefined);
  return (
    <nav className="sidebar" aria-label="주 메뉴">
      <HomeLink homeId={null} aria-current={current("/")}><Icon name="home" size={20} /><span>홈</span></HomeLink>
      <Link href="/bookmarks" aria-current={current("/bookmarks")}><Icon name="bookmark" size={20} /><span>북마크</span></Link>
      <Link href="/history" aria-label="대화기록" aria-current={current("/history")}><Icon name="clock" size={20} /><span>기록</span></Link>
    </nav>
  );
}
