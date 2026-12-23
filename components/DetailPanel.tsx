"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useApp } from "./AppProvider";
import Icon from "./Icon";
import Listings, { listingCount } from "./Listings";
import PriceChart from "./PriceChart";
import ToggleGroup from "./ToggleGroup";
import { chartModes } from "@/lib/chart";
import { addressOf, areaPrice, areas, formatPrice, homeHref, imageOf, searchHomes, type Area, type Home } from "@/lib/homes";

type Props = {
  home: Home;
  open: boolean;
  chartMode: number;
  onChartMode: (index: number) => void;
  onSelect: (id: string) => void;
};

/** 왼쪽 단지 정보 패널. 단지를 새로 열면 검색어·평형·스크롤이 처음으로 돌아갑니다(HomeScreen의 key). */
export default function DetailPanel({ home, open, chartMode, onChartMode, onSelect }: Props) {
  const { notice, openPopup, savedIds, toggleSave } = useApp();
  const [query, setQuery] = useState("");
  const [showMatches, setShowMatches] = useState(false);
  const [area, setArea] = useState<Area>("20평");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!form.current?.contains(event.target as Node)) setShowMatches(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const saved = savedIds.includes(home.id);
  const amount = areaPrice(home, area);
  const districtName = home.district.split(" ")[0];
  const base = home.id === "tower" ? 3498 : Math.round(amount / 34 / 10) * 10;
  const matches = searchHomes(query);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    if (matches[0]) onSelect(matches[0].id);
    else notice("예시 단지명, 역 이름 또는 지역을 입력해 주세요.");
  }

  function share() {
    openPopup("단지 공유", <>
      <p>아래 주소를 복사해 공유하세요. localhost 주소는 같은 PC에서만 열립니다.</p>
      <input readOnly aria-label="단지 주소" value={`${location.origin}${homeHref(home.id)}`} onFocus={(event) => event.target.select()} />
    </>);
  }

  function showMore() {
    openPopup(home.name, <>
      <p>{addressOf(home)}</p>
      <p>1979년 8월 입주 · 4,424세대<br />용적률 204% · 건폐율 20%</p>
      <p>{area} 최근 실거래가(예시): {formatPrice(amount)}원</p>
    </>);
  }

  const heroStyle = {
    "--picture": `url("${imageOf(home.hero)}")`,
    "--shade": home.shaded ? "linear-gradient(transparent, transparent)" : "linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.25))",
  } as CSSProperties;

  return (
    <aside id="detail" aria-label="단지 정보" hidden={!open}>
      <form
        id="search-form" role="search" ref={form} onSubmit={submitSearch}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !showMatches) return;
          event.stopPropagation(); // 챗봇까지 함께 닫히지 않게 합니다.
          setShowMatches(false);
        }}
      >
        <label className="search-box">
          <Icon name="search" size={24} />
          <input
            id="query" type="search" placeholder="지역, 지하철역, 아파트 단지명 검색" aria-label="단지 검색" autoComplete="off"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setShowMatches(!!event.target.value.trim()); }}
          />
        </label>
        <select id="area" aria-label="평형 선택" value={area} onChange={(event) => setArea(event.target.value as Area)}>
          {areas.map((option) => <option key={option}>{option}</option>)}
        </select>
        <div id="matches" hidden={!showMatches}>
          {matches.map((match) => (
            <button type="button" key={match.id} onClick={() => onSelect(match.id)}>{match.name}<small>{addressOf(match)}</small></button>
          ))}
          {!matches.length && <p>검색 결과가 없습니다.</p>}
        </div>
      </form>

      <div id="detail-scroll">
        <div className="hero" style={heroStyle}>
          <h1>{home.name}</h1>
          <p>{addressOf(home)}</p>
        </div>
        <div className="facts">
          <div className="actions">
            <button type="button" id="save" aria-label={saved ? "북마크 해제" : "북마크 추가"} aria-pressed={saved} onClick={() => toggleSave(home.id)}><Icon name="bookmark" size={28} /></button>
            <button type="button" id="share" aria-label="단지 공유" onClick={share}><Icon name="upload" size={28} /></button>
          </div>
          <div id="summary">
            {home.rebuild ? (
              <>
                <div className="specs"><p>1979.8 입주</p><p>4,424세대</p><p>용적률 204% / 건폐율 20%</p></div>
                <button type="button" id="more" onClick={showMore}>자세히 보기</button>
                <button
                  type="button" className="listing-button"
                  onClick={() => openPopup(`${home.name} 매물 ${listingCount(home)}건`, <Listings home={home} amount={amount} area={area} />)}
                >
                  이 단지 매물 {listingCount(home)}개 보기
                </button>
              </>
            ) : (
              <>
                <p className="price-title">최근 실거래 기준 1개월 평균</p>
                <p className="price">{formatPrice(amount).replace(/만$/, "")}</p>
                <div className="pair"><span>{districtName} 최근 2년 평균 분양가</span><span>{base.toLocaleString("ko-KR")}만/3.3m²</span></div>
                <div className="pair"><span>{districtName} 최근 2년 입주 아파트 시세</span><span>{(base + 1930).toLocaleString("ko-KR")}만/3.3m²</span></div>
              </>
            )}
          </div>
        </div>
        <div className={`analysis${home.rebuild ? " compact" : ""}`}>
          {!home.rebuild && <h2 id="insight">현 매매가는 AI 예상 시세보다<br /><strong>15.3%</strong>높게 측정되었습니다.</h2>}
          <ToggleGroup id="periods" className="periods" label="시세 그래프 기간" options={chartModes.map((mode) => mode.label)} value={chartMode} onChange={onChartMode} />
          <PriceChart key={`${chartMode}-${area}`} home={home} modeIndex={chartMode} />
        </div>
      </div>
    </aside>
  );
}
