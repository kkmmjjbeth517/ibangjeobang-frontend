"use client";

import { useCallback, useEffect, useEffectEvent, useState } from "react";
import { CustomOverlayMap, Map } from "react-kakao-maps-sdk";
import MapTools from "./MapTools";
import Marker from "./Marker";
import { LEFT_PANEL, MOBILE_MAX, RIGHT_PANEL, type MapProps } from "./types";
import { homes } from "@/lib/homes";
import { requestHomesInBounds } from "@/lib/mapApi";


// 처음 화면은 피그마 시안처럼 강동역 일대를 보여줍니다. level은 숫자가 작을수록 확대입니다.
const START = { lat: 37.5365, lng: 127.1345 };
const START_LEVEL = 4;
const MAX_LEVEL = 9;
function sendBounds(map: kakao.maps.Map) {
  const bounds = map.getBounds();
  const sw = bounds.getSouthWest();
  const ne = bounds.getNorthEast();
  requestHomesInBounds(
    { swLat: sw.getLat(), swLng: sw.getLng(), neLat: ne.getLat(), neLng: ne.getLng(), level: map.getLevel() },
    (data) => console.log("백엔드 응답", data),
  );
}

export default function KakaoMap({ target, focusKey, leftOpen, rightOpen, onSelect }: MapProps) {
  const [map, setMap] = useState<kakao.maps.Map | null>(null);
  const [level, setLevel] = useState(START_LEVEL);

  const handleCreate = useCallback((created: kakao.maps.Map) => {
    // react-kakao-maps-sdk 1.2.2는 maxLevel과 minLevel 속성이 서로 바뀌어 있어 직접 설정합니다.
    created.setMaxLevel(MAX_LEVEL);
    setMap(created);
    sendBounds(created);
  }, []);

  // 패널이 지도를 덮고 있으므로, 실제로 보이는 영역의 가운데에 위치가 오도록 보정합니다.
  function centerOn(created: kakao.maps.Map, position: { lat: number; lng: number }) {
    const wide = window.innerWidth > MOBILE_MAX;
    const shift = wide ? ((leftOpen ? LEFT_PANEL : 0) - (rightOpen ? RIGHT_PANEL : 0)) / 2 : 0;
    const projection = created.getProjection();
    const point = projection.pointFromCoords(new kakao.maps.LatLng(position.lat, position.lng));
    created.panTo(projection.coordsFromPoint(new kakao.maps.Point(point.x - shift, point.y)));
  }

  function reset() {
    if (!map) return;
    map.setLevel(START_LEVEL);
    centerOn(map, START);
  }

  const focus = useEffectEvent((created: kakao.maps.Map) => {
    if (target) centerOn(created, target);
    else reset();
  });
  useEffect(() => {
    if (map) focus(map);
  }, [map, focusKey]);

  return (
    <div className="map live">
      <Map
        id="kakao-map"
        center={START}
        level={START_LEVEL}
        onCreate={handleCreate}
        onIdle={sendBounds}
        onZoomChanged={(changed) => setLevel(changed.getLevel())}
      >
        {homes.map((home) => (
          <CustomOverlayMap key={home.id} position={home} yAnchor={1} zIndex={3} clickable>
            {/* 말풍선 꼬리까지 포함한 상자의 아래 끝이 단지 좌표를 가리킵니다. */}
            <div className="marker-anchor"><Marker home={home} onSelect={onSelect} /></div>
          </CustomOverlayMap>
        ))}
      </Map>
      <MapTools
        onReset={reset}
        onZoomIn={() => map?.setLevel(map.getLevel() - 1)}
        onZoomOut={() => map?.setLevel(map.getLevel() + 1)}
        canZoomIn={level > 1}
        canZoomOut={level < MAX_LEVEL}
      />
    </div>
  );
}
