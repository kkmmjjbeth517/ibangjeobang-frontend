// 백엔드와 통신하는 함수는 전부 이 파일에 모읍니다.
// 컴포넌트는 fetch 주소를 몰라도 되고, 백엔드 주소·형식이 바뀌면 여기만 고치면 됩니다.
import { complexes, findComplexKey } from './data';

const API_URL = process.env.NEXT_PUBLIC_API_URL; // .env.local 에서 설정

/**
 * 챗봇에게 질문하고 답변을 받음
 * @returns {Promise<{ text: string, complexKey: string | null }>}
 */
export async function askChatbot(question) {
  // 1) 백엔드 주소가 있으면 실제 API 호출
  //    (요청·응답 형식은 백엔드 담당 팀원과 맞춘 뒤 이 부분을 수정하세요)
  if (API_URL) {
    const res = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question }),
    });
    if (!res.ok) throw new Error(`챗봇 API 오류: ${res.status}`);
    const data = await res.json(); // 예: { answer: "...", complex_key: "eunma" }
    return { text: data.answer, complexKey: data.complex_key ?? null };
  }

  // 2) 백엔드가 없을 때는 데모 답변 (기존 home.js 동작과 동일)
  await new Promise((r) => setTimeout(r, 900));
  const key = findComplexKey(question);
  if (key) {
    return {
      text: `${complexes[key].name} 정보를 찾았어요. 왼쪽 패널에서 단지 요약과 시세 추이를 확인해 보세요.`,
      complexKey: key,
    };
  }
  return {
    text: '말씀하신 내용을 확인했어요. 관심 있는 단지 이름(예: 은마아파트, 삼성아파트)을 알려주시면 시세와 매물 정보를 정리해 드릴게요.',
    complexKey: null,
  };
}
