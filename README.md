# 이방저방 프론트엔드

이방저방은 지도에서 아파트 단지와 시세를 살펴보고, AI 챗봇에게 조건에 맞는 집을 물어볼 수 있는 웹 서비스입니다. 이 저장소에는 사용자가 보는 웹 화면(프론트엔드) 코드가 있습니다.

> **현재 상태 (v1):** 화면은 예시 데이터로 동작합니다. 지도는 배경 이미지이고, 백엔드 주소를 설정하지 않으면 챗봇은 예시 답변을 보여 줍니다.

## 주요 화면

| 화면 | 주소 | 설명 |
|---|---|---|
| 홈 | `/` | 지도 위 가격 표시, 단지 정보, 평형별 시세 차트, AI 챗봇 |
| 북마크 | `/bookmark` | 저장한 항목을 분류별로 보고 삭제 |
| 대화기록 | `/history` | 챗봇과 나눈 대화 기록 |

## 기술 스택

- Next.js (App Router), React, JavaScript
- CSS
- Docker

## 시작하기

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 |
| `npm start` | 빌드한 결과 실행 |

## 환경 변수

백엔드 없이 화면만 볼 때는 설정하지 않아도 됩니다. 연결하려면 `.env.example`을 복사해 `.env.local`을 만들고 값을 넣으세요.

| 이름 | 필수 | 설명 |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | 선택 | 백엔드 API 주소. 비워 두면 챗봇이 예시 답변을 보여 줍니다. |

- `.env.local`은 저장소에 올리지 마세요.
- `NEXT_PUBLIC_`으로 시작하는 값은 브라우저에 공개되므로 비밀번호나 비밀 키를 넣지 마세요.

## 폴더 구조

```
app/                  페이지 (폴더 이름이 곧 주소)
  layout.js           모든 페이지의 공통 틀
  page.js             홈
  bookmark/page.js    북마크
  history/page.js     대화기록
components/           화면을 이루는 컴포넌트
  AppShell.js         헤더와 왼쪽 메뉴
  SideNav.js          현재 페이지를 표시하는 메뉴
  icons.js            SVG 아이콘
  home/               홈 화면 (HomeView.js가 전체 상태 관리)
  bookmark/           북마크 목록
lib/
  data.js             예시 데이터
  api.js              백엔드 호출 함수
styles/               CSS
public/assets/        이미지, SVG
```

## 백엔드 연결

- 챗봇 요청과 응답 형식은 `lib/api.js`의 `askChatbot()`에서 정합니다.
- 단지와 시세 데이터는 `lib/data.js`의 예시 데이터를 API 응답으로 바꾸면 됩니다.
- 프론트엔드와 백엔드의 주소가 다르면 백엔드에서 CORS를 허용해야 합니다.

## Docker로 실행

```bash
docker build --build-arg NEXT_PUBLIC_API_URL=백엔드_주소 -t ibangjeobang-frontend .
docker run -p 3000:3000 ibangjeobang-frontend
```

`NEXT_PUBLIC_API_URL`은 빌드할 때 코드에 포함되므로, 주소가 바뀌면 이미지를 다시 빌드해야 합니다.

## 앞으로 할 일

- [ ] 배경 이미지를 카카오맵으로 교체
- [ ] 시세 차트를 실제 데이터로 연결
- [ ] 로그인과 북마크 저장 기능 추가