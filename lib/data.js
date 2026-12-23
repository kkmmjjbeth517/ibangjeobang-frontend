// 화면에 보여줄 데모 데이터
// 지금은 HTML에 직접 적혀 있던 값을 그대로 옮겨 두었습니다.
// 백엔드 API가 준비되면 lib/api.js 에서 이 값을 대신 서버 응답으로 바꾸면 됩니다.

// 지도 위 가격 말풍선
export const pins = [
  { key: 'pin0', name: '삼성아파트', price: '11억 2,000만', change: '+1.1%', listings: 2, x: 272, y: 177, w: 209 },
  { key: 'pin1', name: '강동자이 아파트', price: '13억 2,000만', change: '+1.1%', listings: 2, x: 766, y: 245, w: 209 },
  { key: 'pin2', name: '래미안 강동팰리스', price: '15억 3,000만', change: '+1.1%', listings: 2, x: 139, y: 275, w: 219 },
  { key: 'pin3', name: '둔촌푸르지오 아파트', price: '10억 6,000만', change: '+1.1%', listings: 2, x: 664, y: 399, w: 219 },
];

// 왼쪽 패널에 띄울 단지 정보
// layout: 'price' → 시세 요약(요약 A), 'detail' → 단지 상세(요약 B)
export const complexes = {
  hyosung: {
    name: '천호역효성해링턴타워',
    addr: '서울특별시  송파구 풍납1동',
    short: '효성해링턴타워',
    layout: 'price',
    avgPrice: '4억 2,000',
    stats: [
      ['송파구 최근 2년 평균 분양가', '3,498만/3.3m²'],
      ['송파구 최근 2년 입주 아파트 시세', '5,428만/3.3m²'],
    ],
    aiDiff: '15.3%',
  },
  eunma: {
    name: '은마아파트',
    addr: '서울특별시 강남구 대치동',
    short: '은마아파트',
    layout: 'detail',
    info: ['1979.8 입주', '4,424세대', '용적률 204% / 건폐율 20%'],
    listings: 77,
  },
  // 지도 말풍선 단지: 말풍선 값으로 상세 요약을 채움
  ...Object.fromEntries(
    pins.map((p) => [
      p.key,
      {
        name: p.name,
        addr: '',
        short: p.name.replace(/ 아파트$/, ''),
        layout: 'detail',
        info: [`최근 실거래 ${p.price}`, `변동률 ${p.change}`, `매물 ${p.listings}건`],
        listings: p.listings,
      },
    ])
  ),
};

// 문장 속에 단지 이름이 들어 있으면 그 단지의 key를 돌려줌 (챗봇 데모용)
export function findComplexKey(text) {
  const hit = Object.entries(complexes).find(
    ([, c]) => text.includes(c.short) || text.includes(c.name)
  );
  return hit ? hit[0] : null;
}

// 평형 선택 목록
export const sizes = ['10평', '20평', '30평', '40평'];

// 북마크(관심 단지)
// type: 'apartment' | 'rebuild'
export const bookmarks = [
  {
    id: 1, type: 'apartment', name: '마포래미안푸르지오', area: '84.89㎡ (34평)',
    addr: '서울특별시 마포구 아현동', households: '3,885세대',
    price: '21억 2,000만', change: '+2.5%', comment: '주변 시세에 비해 1.2% 가격이 높습니다.',
    photo: '/assets/apt-mapo.jpg', bgPos: '-32.9px -0.34px', bgSize: '156.74% 110.83%',
  },
  {
    id: 2, type: 'apartment', name: '헬리오시티', area: '84.89㎡ (34평)',
    addr: '서울특별시 마포구 아현동', households: '3,885세대',
    price: '21억 2,000만', change: '+2.5%', comment: '주변 시세에 비해 1.2% 가격이 높습니다.',
    photo: '/assets/apt-helio.jpg', bgPos: '-32.5px -10.6px', bgSize: '155.97% 118.31%',
  },
  {
    id: 3, type: 'rebuild', name: '은마아파트', area: '84.89㎡ (34평)',
    addr: '서울특별시 강남구 대치동', households: '3,885세대',
    price: '21억 2,000만', change: '+2.5%', comment: '주변 시세에 비해 1.2% 가격이 높습니다.',
    photo: '/assets/apt-eunma.jpg', bgPos: '-28.2px 3.2px', bgSize: '180.02% 106.86%',
  },
];

// AI 챗봇 대화 기록
export const historySessions = [
  {
    id: 1,
    datetime: '2026-12-07T13:21',
    dateLabel: '2026년 12월 7일 (월) 오후 13:21 상담',
    title: '예산 15억 ~ 18억 마포·여의도 출퇴근 30평대 단지 추천',
    question:
      '"예산 15억~18억 원으로 마포나 여의도 출퇴근 편하고, 초등학생 자녀 한 명 있는 3인 가족 살기 좋은 30평대 아파트 추천해줘. 아이 안심통학이 가능하고 향후 5년 환금성 높은 대단지 위주로 검토해줘."',
    answerTitle: 'A. 프롭스팟 AI 어드바이저 모델 진단 결과',
    answer:
      '마포구 아현·공덕 생활권 및 신수·대흥동 일대 총 42개 단지 중, 초등총학 안정성(통학로 보행로 확보)과 5호선/공항철도 기반 여의도 15분 도당성을 충족하는 단지 3곳을 최종 매칭하였습니다. 현 기준 매매가 및 6개월 예측 시세를 종합 브리핑합니다.',
    result: 'AI 빅데이터 종합 매칭 결과: 최적 단지 3곳',
  },
];
