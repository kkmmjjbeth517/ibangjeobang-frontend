// 단지 예시 데이터. 백엔드(NestJS) API가 준비되면 이 배열을 API 응답으로 바꾸면 됩니다.
export type Home = {
  id: string;
  name: string;
  district: string;
  station: string;
  /** 만원 단위 */
  price: number;
  units: string;
  rate: string;
  lat: number;
  lng: number;
  hero?: string;
  thumb?: string;
  /** 사진 자체가 어두워 음영을 더 깔지 않는 단지 */
  shaded?: boolean;
  rebuild?: boolean;
  /** 지도 그림(map.png) 위의 말풍선 위치와 너비. 카카오 지도에서는 lat, lng를 씁니다. */
  art?: { x: number; y: number; w: number };
};

// lat, lng는 근처 역 기준의 예시 좌표입니다. 실제 서비스에서는 백엔드가 주는 좌표로 바꿔 주세요.
export const homes: Home[] = [
  { id: "tower", name: "천호역효성해링턴타워", district: "송파구 풍납1동", station: "천호역", price: 42000, units: "498", hero: "tower.jpg", shaded: true, thumb: "tower.jpg", rate: "1.1", lat: 37.5393, lng: 127.1243 },
  { id: "mapo", name: "마포래미안푸르지오", district: "마포구 아현동", station: "아현역 애오개역", price: 212000, units: "3,885", hero: "mapo-hero.jpg", thumb: "mapo.jpg", rate: "2.5", lat: 37.5534, lng: 126.9563 },
  { id: "helio", name: "헬리오시티", district: "송파구 가락동", station: "송파역", price: 212000, units: "9,510", hero: "helio-hero.jpg", thumb: "helio.jpg", rate: "2.5", lat: 37.4972, lng: 127.1076 },
  { id: "eunma", name: "은마아파트", district: "강남구 대치동", station: "대치역 학여울역", price: 212000, units: "4,424", hero: "eunma-hero.jpg", thumb: "eunma.jpg", rate: "2.5", rebuild: true, lat: 37.4994, lng: 127.0646 },
  { id: "samsung", name: "삼성아파트", district: "강동구 천호동", station: "천호역", price: 112000, units: "", rate: "1.1", art: { x: 791, y: 177, w: 209 }, lat: 37.5405, lng: 127.13 },
  { id: "xi", name: "강동자이 아파트", district: "강동구 길동", station: "길동역", price: 132000, units: "", rate: "1.1", art: { x: 1285, y: 245, w: 209 }, lat: 37.539, lng: 127.1425 },
  { id: "raemian", name: "래미안 강동팰리스", district: "강동구 천호동", station: "강동역", price: 153000, units: "", rate: "1.1", art: { x: 658, y: 275, w: 219 }, lat: 37.5368, lng: 127.1285 },
  { id: "prugio", name: "둔촌푸르지오 아파트", district: "강동구 둔촌동", station: "둔촌동역", price: 106000, units: "", rate: "1.1", art: { x: 1183, y: 399, w: 219 }, lat: 37.53, lng: 127.1385 },
];

export const findHome = (id: string | null | undefined) => homes.find((home) => home.id === id);

export const getHome = (id: string) => {
  const home = findHome(id);
  if (!home) throw new Error(`없는 단지입니다: ${id}`);
  return home;
};

export const formatPrice = (amount: number) =>
  `${Math.floor(amount / 10000)}억${amount % 10000 ? ` ${(amount % 10000).toLocaleString("ko-KR")}만` : ""}`;

export const addressOf = (home: Home) => `서울특별시 ${home.district}`;
export const typeOf = (home: Home) => (home.rebuild ? "분양권·재건축" : "아파트");
export const homeHref = (id: string) => `/?home=${id}`;
export const imageOf = (file = "tower.jpg") => `/images/${file}`;

export const areas = ["20평", "30평", "40평"] as const;
export type Area = (typeof areas)[number];
const areaRatio: Record<Area, number> = { "20평": 1, "30평": 1.36, "40평": 1.71 };
export const areaPrice = (home: Home, area: Area) => Math.round((home.price * areaRatio[area]) / 100) * 100;

export function searchHomes(value: string) {
  const key = value.replace(/\s/g, "");
  if (!key) return [];
  return homes.filter((home) =>
    [home.name, addressOf(home), home.station].some((text) => text.replace(/\s/g, "").includes(key)),
  );
}
