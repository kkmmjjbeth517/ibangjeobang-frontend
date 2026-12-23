import HomeLink from "./HomeLink";
import { addressOf, formatPrice, type Home } from "@/lib/homes";

export const listingCount = (home: Home) => (home.rebuild ? 77 : 2);

/** 매물 팝업 내용 (예시 매물) */
export default function Listings({ home, amount = home.price, area = "34평" }: { home: Home; amount?: number; area?: string }) {
  return (
    <>
      <p>{addressOf(home)} · 예시 매물</p>
      {Array.from({ length: listingCount(home) }, (_, i) => (
        <div className="pair" key={i}>
          <span>{101 + i}동 · {area} · {[7, 12, 19][i % 3]}층</span>
          <b>매매 {formatPrice(amount + i * 100)}원</b>
        </div>
      ))}
      <HomeLink homeId={home.id} className="primary">단지 정보 보기</HomeLink>
    </>
  );
}
