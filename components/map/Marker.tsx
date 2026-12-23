import type { CSSProperties } from "react";
import { formatPrice, type Home } from "@/lib/homes";

type Props = { home: Home; onSelect: (id: string) => void; transform?: string };

/** 지도 위 말풍선. 지도 그림과 카카오 지도에서 함께 씁니다. */
export default function Marker({ home, onSelect, transform }: Props) {
  const width = home.art?.w ?? 219;
  const price = formatPrice(home.price);
  return (
    <button
      type="button"
      className="marker"
      style={{ width, transform, "--tip": `${width / 2}px` } as CSSProperties}
      aria-label={`${home.name} 매물 2건 ${price} +${home.rate}%`}
      onClick={() => onSelect(home.id)}
    >
      <span className="m-name">{home.name}</span><span className="m-count">매물 2건</span>
      <span className="m-price">{price}</span><span className="m-rate">+{home.rate}%</span>
    </button>
  );
}
