// /history 주소의 페이지
// 버튼 클릭 같은 동작이 없어서 'use client' 없이 서버 컴포넌트로 둡니다.
import '@/styles/history.css';
import Link from 'next/link';
import AppShell from '@/components/AppShell';
import { ArrowRightIcon } from '@/components/icons';
import { historySessions } from '@/lib/data';

export const metadata = { title: '이방저방 대화 기록' };

export default function HistoryPage() {
  return (
    <AppShell variant="hist">
      <main className="content">
        <h1>AI 챗봇 대화 기록</h1>

        {historySessions.map((s) => (
          <article className="session" key={s.id}>
            <time dateTime={s.datetime}>{s.dateLabel}</time>
            <h2>{s.title}</h2>
            {/* 홈으로 가면서 #chat 을 붙이면 홈 화면이 챗봇을 바로 열어 줌 */}
            <Link className="cta" href="/#chat">
              상담 이어가기 <ArrowRightIcon />
            </Link>

            <section className="qa q">
              <h3>Q. 원본 질의</h3>
              <p>{s.question}</p>
            </section>

            <section className="qa a">
              <h3>{s.answerTitle}</h3>
              <p>{s.answer}</p>
            </section>

            <p className="result">{s.result}</p>
          </article>
        ))}
      </main>
    </AppShell>
  );
}
