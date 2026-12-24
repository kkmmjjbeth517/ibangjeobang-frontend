"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useApp } from "./AppProvider";
import DealTable from "./DealTable";
import HeroRoadview from "./HeroRoadview";
import Icon from "./Icon";
import PriceChart from "./PriceChart";
import ToggleGroup from "./ToggleGroup";
import { aiDiffOf } from "@/lib/aiPrice";
import { chartModes } from "@/lib/chart";
import { addressOf, areaPrice, areas, formatPrice, homeHref, imageOf, type Area } from "@/lib/homes";
import { searchMapHomes, type MapHome } from "@/lib/mapApi";

type Props = {
  /** 보고 있는 단지. 백엔드를 쓰는데 아직 고른 단지가 없으면 null */
  home: MapHome | null;
  open: boolean;
  chartMode: number;
  onChartMode: (index: number) => void;
  onSelect: (id: string) => void;
};

const guide: CSSProperties = { padding: "40px 26px", lineHeight: 1.6, color: "#787878" };

/** 왼쪽 단지 정보 패널. 단지를 새로 열면 검색어·평형·스크롤이 처음으로 돌아갑니다(HomeScreen의 key). */
export default function DetailPanel({ home, open, chartMode, onChartMode, onSelect }: Props) {
  const { notice } = useApp();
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

  const matches = searchMapHomes(query);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    if (matches[0]) onSelect(matches[0].id);
    else notice("검색 결과가 없습니다. 다른 단지명으로 검색해 주세요.");
  }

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
            <button type="button" key={match.id} onClick={() => onSelect(match.id)}>{match.name}{match.district && <small>{addressOf(match)}</small>}</button>
          ))}
          {!matches.length && <p>검색 결과가 없습니다.</p>}
        </div>
      </form>

      {home ? <HomeDetail home={home} area={area} open={open} chartMode={chartMode} onChartMode={onChartMode} /> : (
        <div id="detail-scroll"><p style={guide}>지도에서 아파트 말풍선을 누르면<br />단지 정보가 여기에 나와요.</p></div>
      )}
    </aside>
  );
}

type HomeDetailProps = { home: MapHome; area: Area; open: boolean; chartMode: number; onChartMode: (index: number) => void };

/** 고른 단지의 사진·가격·그래프. 백엔드에서 받은 단지(home.live)는 아직 받지 않는 값(주소, 분양가, 그래프, 실거래 목록)을 보여 주지 않습니다. */
function HomeDetail({ home, area, open, chartMode, onChartMode }: HomeDetailProps) {
  const { notice, openPopup, savedIds, toggleSave } = useApp();
  const saved = savedIds.includes(home.id);
  const amount = home.live ? home.price : areaPrice(home, area);
  const diff = aiDiffOf(home);
  const districtName = home.district.split(" ")[0];
  const base = home.id === "tower" ? 3498 : Math.round(amount / 34 / 10) * 10;

  function save() {
    // 북마크 화면은 아직 예시 단지만 보여 줄 수 있습니다.
    if (home.live) notice("이 단지의 북마크는 아직 준비 중입니다.");
    else toggleSave(home.id);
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
    "--picture": home.live ? "none" : `url("${imageOf(home.hero)}")`,
    "--shade": home.shaded ? "linear-gradient(transparent, transparent)" : "linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.25))",
    position: "relative",
    paddingBottom: 44, // 로드뷰 아래쪽의 카카오 로고를 글자가 가리지 않게 띄웁니다.
  } as CSSProperties;

  // 글자는 로드뷰 위에 보이되, 마우스는 통과시켜 글자 위에서도 로드뷰를 돌릴 수 있게 합니다.
  const heroText: CSSProperties = { position: "relative", zIndex: 1, pointerEvents: "none", textShadow: "0 1px 6px rgba(0,0,0,.75)" };

  return (
    <div id="detail-scroll">
      <div className="hero" style={heroStyle}>
        <HeroRoadview lat={home.lat} lng={home.lng} open={open} />
        <h1 style={heroText}>{home.name}</h1>
        {home.district && <p style={heroText}>{addressOf(home)}</p>}
      </div>
      <div className="facts">
        <div className="actions">
          <button type="button" id="save" aria-label={saved ? "북마크 해제" : "북마크 추가"} aria-pressed={saved} onClick={save}><Icon name="bookmark" size={28} /></button>
          <button type="button" id="share" aria-label="단지 공유" onClick={share}><Icon name="upload" size={28} /></button>
        </div>
        <div id="summary">
          {home.rebuild ? (
            <>
              <div className="specs"><p>1979.8 입주</p><p>4,424세대</p><p>용적률 204% / 건폐율 20%</p></div>
              <button type="button" id="more" onClick={showMore}>자세히 보기</button>
            </>
          ) : (
            <>
              <p className="price-title">{home.live ? "최근 실거래가" : "최근 1개월 평균 실거래가"}</p>
              <p className="price">{formatPrice(amount)}원</p>
              {!home.live && <>
                <div className="pair"><span>{districtName} 최근 2년 평균 분양가</span><span>{base.toLocaleString("ko-KR")}만/3.3m²</span></div>
                <div className="pair"><span>{districtName} 최근 2년 입주 아파트 시세</span><span>{(base + 1930).toLocaleString("ko-KR")}만/3.3m²</span></div>
              </>}
            </>
          )}
        </div>
      </div>
      <div className={`analysis${home.rebuild ? " compact" : ""}`}>
        {!home.rebuild && diff && (
          <h2 id="insight">
            {diff.kind === "same" ? "최근 실거래가는 AI 예상 시세와 비슷합니다." : (
              <>최근 실거래가는 AI 예상 시세보다<br /><strong className={diff.kind}>{diff.percent}%</strong>{diff.kind === "cheap" ? "저렴하게" : "비싸게"} 측정되었습니다.</>
            )}
          </h2>
        )}
        {home.live ? <p style={guide}>시세 그래프와 실거래 목록은 준비 중이에요.</p> : <>
          <PriceChart key={`${chartMode}-${area}`} home={home} modeIndex={chartMode} />
          <ToggleGroup id="periods" className="periods" label="시세 그래프 기간" options={chartModes.map((mode) => mode.label)} value={chartMode} onChange={onChartMode} />
          <DealTable amount={amount} area={area} from={chartModes[chartMode].from} />
        </>}
      </div>
    </div>
  );
}
