'use client';
// 왼쪽 메뉴. 지금 주소(usePathname)를 보고 해당 메뉴에 class="on"을 자동으로 붙입니다.
// usePathname 같은 훅은 브라우저에서만 동작하므로 맨 위에 'use client'가 필요합니다.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, BookmarkIcon, HistoryIcon } from './icons';

const MENU = [
  { href: '/', label: '홈', Icon: HomeIcon },
  { href: '/bookmark', label: '북마크', Icon: BookmarkIcon },
  { href: '/history', label: '기록', Icon: HistoryIcon },
];

export default function SideNav() {
  const pathname = usePathname();

  return (
    <nav className="nav" aria-label="주 메뉴">
      {MENU.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={active ? 'on' : undefined}
            aria-current={active ? 'page' : undefined}
          >
            <Icon />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
