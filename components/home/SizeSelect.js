'use client';
// 평형 선택 드롭다운 (바깥을 클릭하면 닫힘)
import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from '../icons';
import { sizes } from '@/lib/data';

export default function SizeSelect() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('20평');
  const ref = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick); // 컴포넌트가 사라질 때 정리
  }, []);

  return (
    <div className={`size${open ? ' open' : ''}`} ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{value}</span>
        <ChevronDownIcon />
      </button>
      <ul role="listbox">
        {sizes.map((s) => (
          <li key={s}>
            <button
              type="button"
              role="option"
              aria-selected={s === value}
              onClick={() => {
                setValue(s);
                setOpen(false);
              }}
            >
              {s}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
