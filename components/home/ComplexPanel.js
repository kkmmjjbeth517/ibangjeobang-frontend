'use client';
// 왼쪽 단지 정보 패널 (검색, 단지 사진, 시세 요약 또는 단지 상세, 차트)
import { useEffect, useRef, useState } from 'react';
import SizeSelect from './SizeSelect';
import PriceChart from './PriceChart';
import { SearchIcon, BookmarkIcon, ShareIcon, ChevronLeftIcon } from '../icons';

const TABS = ['최근 3년', '전체 기간', '매매/전세', '비교'];

export default function ComplexPanel({ complexKey, complex: c, open, onToggle }) {
  const [tab, setTab] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const scrollerRef = useRef(null);

  // 다른 단지를 고르면 패널 스크롤을 맨 위로
  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
  }, [complexKey]);

  return (
    <aside className={`panel${open ? '' : ' closed'}`} aria-label="단지 정보">
      <div className="scroller" ref={scrollerRef}>
        <div className="searchrow">
          <label className="search">
            <SearchIcon />
            <input type="search" placeholder="지역, 지하철역, 아파트 단지명 검색" aria-label="검색" />
          </label>
          <SizeSelect />
        </div>

        <section className="hero" aria-label="단지 사진">
          <h1>{c.name}</h1>
          <p>{c.addr}</p>
        </section>

        {c.layout === 'price' ? (
          // 요약 A: 시세 요약
          <div>
            <section className="price">
              <p className="k">최근 실거래 기준 1개월 평균</p>
              <p className="v">{c.avgPrice}</p>
              <div className="acts">
                <button
                  type="button"
                  aria-pressed={bookmarked}
                  aria-label="북마크"
                  onClick={() => setBookmarked((b) => !b)}
                >
                  <BookmarkIcon size={28} style={{ strokeWidth: 1.6 }} />
                </button>
                <button type="button" aria-label="공유">
                  <ShareIcon />
                </button>
              </div>
            </section>
            <div className="stats">
              {c.stats.map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
            <div className="divider" />
            <section className="ai">
              <p className="t">현 매매가는 AI 예상 시세보다</p>
              <p className="r">
                <b>{c.aiDiff}</b>
                <span>높게 측정되었습니다.</span>
              </p>
            </section>
          </div>
        ) : (
          // 요약 B: 단지 상세
          <div id="sumDetail">
            <section className="detail">
              <ul>
                {c.info.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <button type="button" className="more">자세히 보기</button>
            </section>
            <button type="button" className="listings">
              이 단지 매물 {c.listings}개 보기
            </button>
            <div className="divider" />
          </div>
        )}

        <div className="tabs" role="tablist">
          {TABS.map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>

        <PriceChart shortName={c.short} scrollerRef={scrollerRef} />
      </div>

      <button
        className="fold"
        type="button"
        aria-label={open ? '패널 접기' : '패널 펼치기'}
        aria-expanded={open}
        onClick={onToggle}
      >
        <ChevronLeftIcon />
      </button>
    </aside>
  );
}
