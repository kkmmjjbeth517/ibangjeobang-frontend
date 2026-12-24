import type { CSSProperties } from "react";
import { aiDiffOf } from "@/lib/aiPrice";
import { formatPrice } from "@/lib/homes";
import type { MapHome } from "@/lib/mapApi";

type Props = { home: MapHome; onSelect: (id: string) => void; transform?: string };

// 단지 이름이 말풍선보다 길면 끝을 "…"로 줄입니다.
const longName: CSSProperties = { right: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };

/** 지도 위 말풍선. 지도 그림과 카카오 지도에서 함께 씁니다. */
export default function Marker({ home, onSelect, transform }: Props) {
  const price = formatPrice(home.price);
  const diff = aiDiffOf(home);
  // "12.3% 저렴"처럼 문구가 길면 가격과 겹치지 않게 말풍선을 넓힙니다.
  const width = Math.max(home.art?.w ?? 219, diff && diff.label.length > 6 ? 240 : 0);
  return (
    <button
      type="button"
      className="marker"
      style={{ width, transform, "--tip": `${width / 2}px` } as CSSProperties}
      aria-label={`${home.name} ${price}${diff ? ` AI 예상 시세 대비 ${diff.label}` : ""}`}
      onClick={() => onSelect(home.id)}
    >
      <span className="m-name" style={longName}>{home.name}</span>
      <span className="m-price">{price}</span>{diff && <span className={`m-rate ${diff.kind}`}>{diff.label}</span>}
    </button>
  );
}
