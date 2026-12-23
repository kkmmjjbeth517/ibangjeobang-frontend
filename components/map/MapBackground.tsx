"use client";

import { useEffect } from "react";
import { useApp } from "../AppProvider";
import KakaoMap from "./KakaoMap";
import StaticMap from "./StaticMap";
import type { MapProps } from "./types";
import { useKakaoSdk } from "@/lib/kakaoSdk";

/** 화면 맨 뒤에 깔리는 지도. 카카오 키가 없거나 불러오지 못하면 지도 그림(map.png)을 대신 보여 줍니다. */
export default function MapBackground(props: MapProps) {
  const { notice } = useApp();
  const status = useKakaoSdk();

  useEffect(() => {
    if (status === "error") notice("카카오맵을 불러오지 못해 지도 그림으로 표시합니다.");
  }, [status, notice]);

  return status === "ready" ? <KakaoMap {...props} /> : <StaticMap {...props} />;
}
