import { useEffect, useSyncExternalStore } from "react";

export const kakaoKey = (process.env.NEXT_PUBLIC_KAKAO_MAP_KEY ?? "").trim();

type Status = "loading" | "ready" | "error";
let status: Status = "loading";
let requested = false;
const listeners = new Set<() => void>();

function finish(next: Status) {
  status = next;
  listeners.forEach((listener) => listener());
}

function loadSdk() {
  if (requested) return;
  requested = true;
  const fail = () => {
    console.error("카카오맵을 불러오지 못했습니다. JavaScript 키, 등록한 도메인, 카카오맵 사용 설정(ON)을 확인하세요.");
    finish("error");
  };
  const script = document.createElement("script");
  script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(kakaoKey)}&autoload=false`;
  script.onload = () => {
    if (window.kakao?.maps?.load) window.kakao.maps.load(() => finish("ready"));
    else fail();
  };
  script.onerror = fail;
  document.head.append(script);
}

/** 카카오맵 SDK를 한 번만 불러오고 상태를 알려 줍니다. 키가 없으면 불러오지 않습니다. */
export function useKakaoSdk(): Status | "no-key" {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    () => status,
    () => "loading" as Status,
  );
  useEffect(() => {
    if (kakaoKey) loadSdk();
  }, []);
  return kakaoKey ? current : "no-key";
}
