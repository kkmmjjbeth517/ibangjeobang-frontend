'use client';
// 홈 화면 전체를 관리하는 컴포넌트
// 여러 부분이 함께 쓰는 상태(어떤 단지를 보고 있는지, 패널·챗봇이 열렸는지)는
// 공통 부모인 여기에 두고, 자식에게 props 로 내려줍니다.
import { useEffect, useState } from 'react';
import ComplexPanel from './ComplexPanel';
import MapView from './MapView';
import ChatPanel from './ChatPanel';
import { complexes, pins } from '@/lib/data';

export default function HomeView() {
  const [complexKey, setComplexKey] = useState('hyosung');
  const [panelOpen, setPanelOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);

  // 기존 showComplex(): 단지를 바꾸고, 패널이 접혀 있으면 펼침
  const showComplex = (key) => {
    if (!complexes[key]) return;
    setComplexKey(key);
    setPanelOpen(true);
  };

  // 주소가 /#chat 이면 챗봇을 바로 열기 (기록 페이지의 '상담 이어가기')
  useEffect(() => {
    const check = () => {
      if (window.location.hash === '#chat') setChatOpen(true);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  return (
    <>
      <ComplexPanel
        complexKey={complexKey}
        complex={complexes[complexKey]}
        open={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
      />
      <MapView
        pins={pins}
        onSelectPin={showComplex}
        chatOpen={chatOpen}
        onOpenChat={() => setChatOpen(true)}
      />
      <ChatPanel
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        onSelectComplex={showComplex}
      />
    </>
  );
}
