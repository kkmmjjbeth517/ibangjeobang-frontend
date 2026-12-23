# 이방저방 프론트엔드

퍼블리싱 파일(HTML·CSS·JS)을 Next.js로 옮긴 프로젝트입니다. 카카오 지도가 화면 맨 뒤에 깔립니다.

## 실행하기

Node.js 20.9 이상이 필요합니다. 이 폴더에서 터미널을 열고 실행하세요.

1. `npm install` (처음 한 번만)
2. `package.json` 옆에 `.env.local` 파일을 만들고 카카오 **JavaScript 키**를 넣습니다.
   ```
   NEXT_PUBLIC_KAKAO_MAP_KEY=복사한_JavaScript_키
   ```
3. `npm run dev` 실행 후 http://localhost:3000 을 엽니다. `.env.local`을 고치면 껐다가 다시 켜세요.

키가 없거나 지도를 불러오지 못하면 지도 그림(`map.png`)이 대신 보입니다.
`.env.local`은 GitHub에 올라가지 않게 설정되어 있습니다.

## 어디를 고치면 되나요

| 고칠 것 | 파일 |
|---|---|
| 색, 크기, 간격 | `app/globals.css` (퍼블리싱 `style.css` 그대로) |
| 홈 화면 배치 | `components/HomeScreen.tsx` |
| 단지 정보 패널 / 그래프 | `components/DetailPanel.tsx` / `components/PriceChart.tsx` |
| 챗봇 | `components/ChatPanel.tsx` |
| 북마크 / 대화기록 | `components/BookmarksScreen.tsx` / `components/HistoryScreen.tsx` |
| 카카오 지도, 지도 위 말풍선 | `components/map/KakaoMap.tsx`, `components/map/Marker.tsx` |

## 백엔드와 연결할 곳

지금은 모두 예시 데이터입니다.

- 단지 목록, 가격, 좌표: `lib/homes.ts`
- 챗봇 답변: `lib/consultations.ts`의 `respond`
- 시세 그래프: `lib/chart.ts`
- 북마크와 대화는 브라우저에만 저장됩니다: `components/AppProvider.tsx`
