"use client";

import Image from "next/image";
import { useState } from "react";
import { useApp } from "./AppProvider";
import HomeLink from "./HomeLink";
import Icon from "./Icon";
import ToggleGroup from "./ToggleGroup";
import { addressOf, formatPrice, getHome, imageOf, typeOf } from "@/lib/homes";

const filters = ["전체", "아파트", "분양권·재건축"];

export default function BookmarksScreen() {
  const { savedIds, toggleSave } = useApp();
  const [filter, setFilter] = useState(0);
  const list = savedIds.map(getHome).filter((home) => filter === 0 || typeOf(home) === filters[filter]);

  return (
    <section id="bookmarks" className="page">
      <h1 className="page-title">관심 단지 및 시세 변동</h1>
      <ToggleGroup id="filters" className="filters" label="단지 유형" options={filters} value={filter} onChange={setFilter} />
      <div id="saved-list">
        {list.map((home) => (
          <article className="saved" key={home.id}>
            <HomeLink homeId={home.id} tabIndex={-1} aria-hidden="true"><Image src={imageOf(home.thumb)} width={116} height={116} alt="" /></HomeLink>
            <HomeLink homeId={home.id} className="saved-link saved-info">
              <b>{home.name}</b><span className="area">84.89㎡ (34평)</span>
              <span>{addressOf(home)}</span><span>{home.units ? `${home.units}세대` : typeOf(home)}</span>
            </HomeLink>
            <div className="saved-data">
              최근 실거래가
              <div className="saved-row"><strong>{formatPrice(home.price)}</strong><span className="rate">+{home.rate}%</span><span>주변 시세에 비해 1.2% 가격이 높습니다.</span></div>
            </div>
            <button type="button" className="remove" aria-label={`${home.name} 북마크 삭제`} onClick={() => toggleSave(home.id)}><Icon name="x" size={30} /></button>
          </article>
        ))}
        {!list.length && <p className="empty">이 유형에 저장한 관심 단지가 없습니다. <HomeLink homeId={null}>단지 찾아보기</HomeLink></p>}
      </div>
    </section>
  );
}
