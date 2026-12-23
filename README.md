# 이방저방

**AI가 계산한 예상 시세와 실제 가격을 비교해, 싸게 나온 아파트를 찾아 주는 웹 서비스입니다.**

주변 시세와 교통, 학교 같은 인프라를 바탕으로 AI가 예상 시세를 계산하고, 실제 가격이 그보다 몇 % 싸거나 비싼지 지도에서 보여 주는 것을 목표로 합니다. 이 저장소에는 웹 화면(프론트엔드) 코드가 있습니다.

> **개발 중입니다.** 현재 가격, AI 예상 시세, 챗봇 답변은 예시 데이터이며 백엔드와 연결할 예정입니다.

## 주요 기능

- **지도 탐색:** 카카오맵 위에서 아파트 위치와 가격 확인
- **AI 시세 비교:** 실제 가격과 AI 예상 시세의 차이, 시세 차트
- **AI 챗봇:** 예산, 지역 등 원하는 조건으로 아파트 상담
- **북마크:** 관심 단지 저장
- **대화기록:** 지난 챗봇 상담 다시 보기

## 기술 스택

- Next.js 16, React 19, TypeScript
- 카카오맵 API (react-kakao-maps-sdk)

## 실행 방법

### 1. 준비

- Node.js 20.9 이상
- [카카오디벨로퍼스](https://developers.kakao.com)에서 발급한 JavaScript 키
  - 카카오맵 사용 설정을 ON으로 변경
  - JavaScript SDK 도메인에 `http://localhost:3000` 등록

### 2. 설치

```bash
git clone https://github.com/kkmmjjbeth517/ibangjeobang-frontend.git
cd ibangjeobang-frontend
npm install
```

### 3. 환경 변수

`package.json`이 있는 폴더에 `.env.local` 파일을 만듭니다.

```
NEXT_PUBLIC_KAKAO_MAP_KEY=카카오_JavaScript_키
```

키가 없으면 카카오맵 대신 지도 이미지가 표시됩니다. `.env.local`은 저장소에 올리지 마세요.

### 4. 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 폴더 구조

```
app/              페이지 (홈, 북마크, 대화기록)
components/       화면 컴포넌트
components/map/   지도와 가격 말풍선
lib/              예시 데이터, 카카오맵 연결
public/images/    이미지
```

## 앞으로 할 일

- [ ] 지도 영역에 맞춰 실제 아파트 데이터 표시
- [ ] AI 예상 시세 API 연결, 저렴한 집 필터
- [ ] 회원가입, 로그인
- [ ] 북마크와 대화기록을 계정에 저장
