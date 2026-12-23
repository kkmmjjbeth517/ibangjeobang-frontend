import type { Home } from "@/lib/homes";

export type MapProps = {
  /** 지도가 보여 줄 단지. null이면 처음 위치 */
  target: Home | null;
  /** 값이 바뀌면 같은 단지라도 다시 그 위치로 이동합니다. */
  focusKey: string;
  /** 지도를 가리는 왼쪽(단지 정보)·오른쪽(챗봇) 패널이 열려 있는지 */
  leftOpen: boolean;
  rightOpen: boolean;
  onSelect: (id: string) => void;
};

/** globals.css의 --detail, --chat, 모바일 기준 너비와 같은 값 */
export const LEFT_PANEL = 515;
export const RIGHT_PANEL = 517;
export const MOBILE_MAX = 830;
