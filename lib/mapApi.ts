import { useSyncExternalStore } from "react";
import { findHome, homes, searchHomes, type Home } from "./homes";

// ───────────── 백엔드와 맞추는 곳 ─────────────
// 백엔드 응답 예시가 오면 아래 두 군데(COMPLEXES_PATH, toHome)만 고치면 됩니다.

/** 지도 영역 안의 단지 목록을 주는 주소. NEXT_PUBLIC_API_URL 뒤에 붙습니다. */
const COMPLEXES_PATH = "/complexes";

/** 백엔드가 준 단지 하나(row)를 화면에서 쓰는 모양으로 바꿉니다. 오른쪽의 row.이름을 백엔드가 쓰는 이름으로 맞춰 주세요. */
function toHome(row: Record<string, unknown>): MapHome | null {
  const id = row.id;
  const name = row.name;
  const lat = toNumber(row.lat); // 위도
  const lng = toNumber(row.lng); // 경도
  const price = toNumber(row.price); // 실거래가(만원)
  const aiPrice = toNumber(row.aiPrice); // AI 예상 시세(만원). 없으면 null

  // 이름, 위치, 실거래가 중 하나라도 없으면 말풍선을 띄우지 않습니다.
  if (id == null || !name || lat === null || lng === null || !price) return null;
  return { id: String(id), name: String(name), lat, lng, price, aiPrice, live: true, district: "", station: "", units: "", rate: "" };
}
// ──────────────────────────────────────────

export type MapHome = Home & {
  /** 백엔드에서 받은 단지면 true. homes.ts의 예시 단지에는 없습니다. */
  live?: boolean;
  aiPrice?: number | null;
};

export type MapBounds = {
  swLat: number; // 남서쪽(왼쪽 아래) 위도
  swLng: number; // 남서쪽 경도
  neLat: number; // 북동쪽(오른쪽 위) 위도
  neLng: number; // 북동쪽 경도
  level: number; // 확대 단계 (작을수록 확대)
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").trim().replace(/\/+$/, "");

/** 백엔드 주소가 있으면 true. 없으면 homes.ts의 예시 단지로 동작합니다. */
export const hasApi = API_URL !== "";

/** 숫자나 "37.53" 같은 숫자 글자를 숫자로 바꿉니다. 값이 없으면 null입니다. */
function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// 지금 지도에 띄울 단지와, 지금까지 받은 모든 단지(누른 단지를 지도 밖에서도 찾기 위해 보관)
const nothing: MapHome[] = [];
let shown: MapHome[] = hasApi ? nothing : homes;
const received = new Map<string, MapHome>();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

function show(data: unknown) {
  if (!Array.isArray(data)) throw new Error("단지 API 응답이 목록([ ... ])이 아닙니다.");
  shown = data.map(toHome).filter((home) => home !== null);
  if (shown.length < data.length) console.warn(`단지 ${data.length}개 중 ${data.length - shown.length}개는 이름, 위치, 실거래가가 없어 띄우지 않았습니다.`);
  shown.forEach((home) => received.set(home.id, home));
  listeners.forEach((listener) => listener());
}

/** 지도에 말풍선으로 띄울 단지 목록. 새 목록을 받으면 화면이 저절로 바뀝니다. */
export const useMapHomes = () => useSyncExternalStore(subscribe, () => shown, () => (hasApi ? nothing : homes));

/** id로 단지를 찾습니다. 백엔드에서 받은 단지를 먼저 보고, 없으면 예시 단지에서 찾습니다. */
export const useMapHome = (id: string | null): MapHome | null =>
  useSyncExternalStore(subscribe, () => (id ? received.get(id) : undefined) ?? findHome(id) ?? null, () => findHome(id) ?? null);

/** 단지 검색. 백엔드를 쓰면 지금까지 지도에서 받은 단지 중에서 찾습니다. */
export function searchMapHomes(value: string): MapHome[] {
  if (!hasApi) return searchHomes(value);
  const key = value.replace(/\s/g, "");
  return key ? [...received.values()].filter((home) => home.name.replace(/\s/g, "").includes(key)).slice(0, 20) : [];
}

let timer: ReturnType<typeof setTimeout> | undefined;
let controller: AbortController | undefined;
let failed = false;

/** 지도가 멈추고 0.3초 뒤에 그 영역의 단지를 한 번만 요청합니다. 실패하면 떠 있던 말풍선을 그대로 둡니다. */
export function requestHomesInBounds(bounds: MapBounds, onError: () => void) {
  if (!hasApi) return;
  clearTimeout(timer);
  controller?.abort(); // 이전 요청은 취소
  timer = setTimeout(async () => {
    const { signal } = (controller = new AbortController());
    const query = new URLSearchParams(Object.entries(bounds).map(([key, value]) => [key, String(value)]));
    try {
      const response = await fetch(`${API_URL}${COMPLEXES_PATH}?${query}`, { signal });
      if (!response.ok) throw new Error(`단지 API 오류: ${response.status}`);
      show(await response.json());
      failed = false;
    } catch (error) {
      if (signal.aborted) return;
      console.error(error);
      if (!failed) onError(); // 지도를 움직일 때마다 알림이 반복되지 않게 처음 한 번만 알립니다.
      failed = true;
    }
  }, 300);
}
