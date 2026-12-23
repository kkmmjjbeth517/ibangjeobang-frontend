// / (홈) 주소의 페이지
import '@/styles/home.css';
import AppShell from '@/components/AppShell';
import HomeView from '@/components/home/HomeView';

export const metadata = { title: '이방저방 메인' };

export default function HomePage() {
  return (
    <AppShell variant="home">
      <HomeView />
    </AppShell>
  );
}
