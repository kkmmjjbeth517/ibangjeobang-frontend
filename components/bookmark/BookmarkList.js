'use client';
// 북마크 목록: 분류 필터 + 삭제 (기존 bookmark.js 를 React 상태로 바꾼 것)
// 기존: DOM을 찾아서 hidden 을 바꾸고 .remove() 로 지움
// 지금: 상태(filter, items)만 바꾸면 화면은 React가 알아서 다시 그림
import { useState } from 'react';
import { CloseIcon } from '../icons';

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'apartment', label: '아파트' },
  { value: 'rebuild', label: '분양권·재건축' },
];

export default function BookmarkList({ initialItems }) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(initialItems);

  const shown = items.filter((it) => filter === 'all' || it.type === filter);

  const remove = (id) => {
    // TODO: 로그인 기능이 생기면 여기서 서버에도 삭제 요청 보내기
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <>
      <div className="filters" role="group" aria-label="단지 분류">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="list">
        {shown.map((it) => (
          <li className="item" key={it.id}>
            <div
              className="ph"
              role="img"
              aria-label={`${it.name} 사진`}
              style={{
                backgroundImage: `url(${it.photo})`,
                backgroundPosition: it.bgPos,
                backgroundSize: it.bgSize,
              }}
            />
            <div className="info">
              <b>{it.name}</b>
              <span>{it.area}</span>
              <span>{it.addr}</span>
              <span>{it.households}</span>
            </div>
            <div className="deal">
              <span>최근 실거래가</span>
              <p>
                <strong>{it.price}</strong>
                <em>{it.change}</em>
              </p>
            </div>
            <p className="cmt">{it.comment}</p>
            <button
              className="rm"
              type="button"
              aria-label={`${it.name} 관심 단지에서 삭제`}
              onClick={() => remove(it.id)}
            >
              <CloseIcon />
            </button>
          </li>
        ))}
      </ul>

      {shown.length === 0 && <p className="empty">이 분류에 저장된 관심 단지가 없습니다.</p>}
    </>
  );
}
