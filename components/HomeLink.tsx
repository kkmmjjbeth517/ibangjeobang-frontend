"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useApp } from "./AppProvider";
import { homeHref } from "@/lib/homes";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  /** 단지 id. null이면 홈 첫 화면 */
  homeId: string | null;
  onOpen?: () => void;
};

/** 홈 지도에서 단지를 여는 링크 */
export default function HomeLink({ homeId, onOpen, ...props }: Props) {
  const { openHome } = useApp();
  return (
    <Link
      {...props}
      href={homeId ? homeHref(homeId) : "/"}
      onClick={(event) => {
        // 새 탭으로 열기(Ctrl·Cmd·Shift+클릭)는 브라우저에 맡깁니다.
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onOpen?.();
        openHome(homeId);
      }}
    />
  );
}
