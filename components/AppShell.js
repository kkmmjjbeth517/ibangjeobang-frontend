// 공통 틀: 헤더 + 왼쪽 메뉴 + 페이지 내용
// 기존에는 HTML 파일 3개에 같은 헤더·메뉴를 복사해 두었는데, 이제 이 컴포넌트 하나만 고치면 됩니다.
import Link from 'next/link';
import SideNav from './SideNav';

export default function AppShell({ variant, children }) {
  return (
    <div className={`page ${variant}`}>
      <header className="top">
        <Link className="logo" href="/" aria-label="이방저방 홈">
          <img src="/assets/logo-mark.svg" width={34} height={34} alt="" />
          <img src="/assets/logo-text.svg" width={61} height={18} alt="이방저방" />
        </Link>
        <button className="login" type="button">로그인하세요</button>
      </header>

      <div className="app">
        <SideNav />
        {children}
      </div>
    </div>
  );
}
