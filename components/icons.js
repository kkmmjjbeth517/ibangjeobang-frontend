// 여러 화면에서 쓰는 SVG 아이콘 모음
// (HTML의 stroke-width 같은 속성은 JSX에서 strokeWidth 처럼 카멜 표기로 씁니다)

function Icon({ size = 20, viewBox = '0 0 24 24', style, children }) {
  return (
    <svg className="i" width={size} height={size} viewBox={viewBox} style={style}>
      {children}
    </svg>
  );
}

export const HomeIcon = (p) => (
  <Icon {...p}>
    <path d="M9 21v-7.4c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C9.76 12 10.04 12 10.6 12h2.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C15 12.76 15 13.04 15 13.6V21M11.018 2.764 4.235 8.039c-.453.353-.68.53-.843.75a2 2 0 0 0-.318.65C3 9.704 3 9.991 3 10.565V17.8c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874C4.52 21 5.08 21 6.2 21h11.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874C21 19.48 21 18.92 21 17.8v-7.235c0-.574 0-.861-.074-1.126a2.002 2.002 0 0 0-.318-.65c-.163-.22-.39-.397-.843-.75l-6.783-5.275c-.351-.273-.527-.41-.72-.462a1 1 0 0 0-.523 0c-.194.052-.37.189-.721.462Z" />
  </Icon>
);

export const BookmarkIcon = (p) => (
  <Icon {...p}>
    <path d="M5 7.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C7.28 3 8.12 3 9.8 3h4.4c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C19 5.28 19 6.12 19 7.8V21l-7-4-7 4V7.8Z" />
  </Icon>
);

export const HistoryIcon = (p) => (
  <Icon {...p}>
    <path d="m22.7 11.5-2 2-2-2m2.245 1.5A9 9 0 1 0 19 17.657M12 7v5l3 2" />
  </Icon>
);

export const CloseIcon = (p) => (
  <Icon size={30} style={{ strokeWidth: 1.6 }} {...p}>
    <path d="M17 7 7 17M7 7l10 10" />
  </Icon>
);

export const SearchIcon = (p) => (
  <Icon size={24} {...p}>
    <path d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
  </Icon>
);

export const ChevronDownIcon = () => (
  <svg className="i" width="12" height="6" viewBox="6 9 12 6" style={{ strokeWidth: 1.5 }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeftIcon = (p) => (
  <Icon size={14} {...p}>
    <path d="m15 18-6-6 6-6" />
  </Icon>
);

export const ShareIcon = (p) => (
  <Icon size={28} style={{ strokeWidth: 1.6 }} {...p}>
    <path d="M21 15v1.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C3 18.72 3 17.88 3 16.2V15m14-7-5-5m0 0L7 8m5-5v12" />
  </Icon>
);

export const LocateIcon = () => (
  <Icon size={32} style={{ strokeWidth: 1.5 }}>
    <path d="M22 12h-4M6 12H2m10-6V2m0 20v-4m8-6a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </Icon>
);

export const PlusIcon = () => (
  <Icon size={32} style={{ strokeWidth: 1.5 }}>
    <path d="M12 5v14m-7-7h14" />
  </Icon>
);

export const MinusIcon = () => (
  <Icon size={32} style={{ strokeWidth: 1.5 }}>
    <path d="M5 12h14" />
  </Icon>
);

export const MenuIcon = () => (
  <Icon size={24} style={{ color: '#696969' }}>
    <path d="M3 12h18M3 6h18M3 18h18" />
  </Icon>
);

export const ArrowRightIcon = () => (
  <Icon size={24}>
    <path d="M5 12h14m0 0-7-7m7 7-7 7" />
  </Icon>
);

export const SendIcon = () => (
  <Icon size={30} style={{ color: '#fff' }}>
    <path d="M7 17 17 7m0 0H7m10 0v10" />
  </Icon>
);
