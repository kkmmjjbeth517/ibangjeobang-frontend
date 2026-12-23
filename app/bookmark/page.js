// /bookmark 주소의 페이지 (폴더 이름 = 주소)
import '@/styles/bookmark.css';
import AppShell from '@/components/AppShell';
import BookmarkList from '@/components/bookmark/BookmarkList';
import { bookmarks } from '@/lib/data';

export const metadata = { title: '이방저방 북마크' };

export default function BookmarkPage() {
  return (
    <AppShell variant="bm">
      <main className="content">
        <h1>관심 단지 및 시세 변동</h1>
        <BookmarkList initialItems={bookmarks} />
      </main>
    </AppShell>
  );
}
