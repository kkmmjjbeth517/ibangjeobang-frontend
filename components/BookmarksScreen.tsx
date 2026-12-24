"use client";

import Image from "next/image";
import { useState } from "react";
import { useApp } from "./AppProvider";
import EmptyState, { LoginNeeded } from "./EmptyState";
import HomeLink from "./HomeLink";
import Icon from "./Icon";
import ToggleGroup from "./ToggleGroup";
import { aiDiffOf } from "@/lib/aiPrice";
import { addressOf, formatPrice, getHome, imageOf, typeOf, type Home } from "@/lib/homes";

const filters = ["전체", "아파트", "분양권·재건축"];

/** 지도 말풍선과 같은 계산(lib/aiPrice.ts)을 써서 두 화면의 퍼센트가 항상 같습니다. */
function AiDiffText({ home }: { home: Home }) {
  const diff = aiDiffOf(home);
  if (!diff) return null;
  if (diff.kind === "same") return <span>AI 예상 시세와 비슷합니다.</span>;
  return <span>AI 예상 시세보다 <b className={`ai-diff ${diff.kind}`}>{diff.label}</b></span>;
}

export default function BookmarksScreen() {
  const { user, savedIds, toggleSave } = useApp();
  const [filter, setFilter] = useState(0);
  const list = savedIds.map(getHome).filter((home) => filter === 0 || typeOf(home) === filters[filter]);

  return (
    <section id="bookmarks" className="page">
      <h1 className="page-title">관심 단지 및 시세 변동</h1>
      {!user ? <LoginNeeded text="로그인하면 북마크한 아파트를 모아 볼 수 있어요." /> : !savedIds.length ? (
        <EmptyState title="아직 북마크한 아파트가 없어요" text="지도에서 마음에 드는 아파트를 골라 북마크를 눌러 보세요.">
          <HomeLink homeId={null} className="primary">지도에서 찾아보기</HomeLink>
        </EmptyState>
      ) : (
        <>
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
                  <div className="saved-row"><strong>{formatPrice(home.price)}</strong><AiDiffText home={home} /></div>
                </div>
                <button type="button" className="remove" aria-label={`${home.name} 북마크 삭제`} onClick={() => toggleSave(home.id)}><Icon name="x" size={30} /></button>
              </article>
            ))}
            {!list.length && <p className="empty">이 유형에 저장한 관심 단지가 없습니다. <HomeLink homeId={null}>단지 찾아보기</HomeLink></p>}
          </div>
        </>
      )}
    </section>
  );
}
