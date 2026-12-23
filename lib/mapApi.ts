const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type MapBounds = {
  swLat: number; // 남서쪽(왼쪽 아래) 위도
  swLng: number; // 남서쪽 경도
  neLat: number; // 북동쪽(오른쪽 위) 위도
  neLng: number; // 북동쪽 경도
  level: number; // 확대 단계 (작을수록 확대)
};

let timer: ReturnType<typeof setTimeout> | undefined;
let controller: AbortController | undefined;

/** 지도가 멈추고 0.3초 뒤에 한 번만 요청합니다. */
export function requestHomesInBounds(bounds: MapBounds, onResult: (data: unknown) => void) {
  clearTimeout(timer);
  controller?.abort(); // 이전 요청은 취소
  timer = setTimeout(async () => {
    console.log("지도 영역", bounds);
    if (!API_URL) return; // 백엔드 주소가 없으면 확인만 하고 끝
    controller = new AbortController();
    const query = new URLSearchParams(
      Object.entries(bounds).map(([key, value]) => [key, String(value)]),
    );
    try {
      const res = await fetch(`${API_URL}/complexes?${query}`, { signal: controller.signal });
      if (!res.ok) throw new Error(`단지 API 오류: ${res.status}`);
      onResult(await res.json());
    } catch (error) {
      if ((error as Error).name !== "AbortError") console.error(error);
    }
  }, 300);
}