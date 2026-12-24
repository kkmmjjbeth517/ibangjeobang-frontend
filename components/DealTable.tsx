import { dealsOf } from "@/lib/deals";
import { formatPrice, type Area } from "@/lib/homes";

type Props = {
  amount: number;
  area: Area;
  /** 그래프 기간의 시작 연도. 표는 기간과 상관없이 전체를 보여 주므로 쓰지 않습니다. */
  from?: number;
};

/** 그래프 아래 실거래 목록 (예시 거래). 3년·5년·전체 버튼과 상관없이 항상 전체를 보여 줍니다. */
export default function DealTable({ amount, area }: Props) {
  return (
    <table className="deals" aria-label="실거래 목록">
      <thead><tr><th scope="col">날짜</th><th scope="col">실거래가</th><th scope="col">전용면적</th><th scope="col">위치</th></tr></thead>
      <tbody>
        {dealsOf(amount, area).map((deal) => (
          <tr key={deal.date}>
            <td>{deal.date}</td><td className="deal-price">{formatPrice(deal.price)}</td><td>{deal.size}</td><td>{deal.place}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
