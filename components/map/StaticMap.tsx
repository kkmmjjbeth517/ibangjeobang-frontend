"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState, type PointerEvent } from "react";
import MapTools from "./MapTools";
import Marker from "./Marker";
import { LEFT_PANEL, MOBILE_MAX, type MapProps } from "./types";
import { useMapHomes } from "@/lib/mapApi";

// 지도 이미지는 피그마와 같이 main 기준 (-742, -87)에 2822×1357px로 배치됩니다.
const ART = { left: -742, top: -87, width: 2822, height: 1357 };
const MAX_ZOOM = 2.5;

type View = { w: number; h: number; wide: boolean; zoom: number; tx: number; ty: number };
type Action =
  | { type: "resize"; w: number; h: number; wide: boolean; leftOpen: boolean }
  | { type: "reset"; leftOpen: boolean }
  | { type: "zoom"; by: number }
  | { type: "pan"; tx: number; ty: number };

/** 지도 그림 밖의 빈 곳이 보이지 않게 이동 범위를 제한합니다. */
function clamp(view: View): View {
  const limit = (value: number, start: number, size: number, length: number) => {
    const center = length / 2;
    const min = length - center - (start + size - center) * view.zoom;
    const max = -center - (start - center) * view.zoom;
    return min > max ? (min + max) / 2 : Math.min(max, Math.max(min, value));
  };
  return { ...view, tx: limit(view.tx, ART.left, ART.width, view.w), ty: limit(view.ty, ART.top, ART.height, view.h) };
}

function startView(view: View, leftOpen: boolean): View {
  const visibleCenter = leftOpen && view.wide ? (LEFT_PANEL + view.w) / 2 : view.w / 2;
  return clamp({ ...view, zoom: 1, tx: view.w < 1700 ? visibleCenter - 1010 : 0, ty: 0 });
}

function reducer(view: View, action: Action): View {
  switch (action.type) {
    case "resize": {
      const next = { ...view, w: action.w, h: action.h, wide: action.wide };
      return view.w ? clamp(next) : startView(next, action.leftOpen);
    }
    case "reset":
      return view.w ? startView(view, action.leftOpen) : view;
    case "zoom":
      return clamp({ ...view, zoom: Math.min(MAX_ZOOM, Math.max(1, view.zoom + action.by)) });
    case "pan":
      return clamp({ ...view, tx: action.tx, ty: action.ty });
  }
}

/** 카카오 키가 없을 때 쓰는 지도 그림. 실제 좌표가 없어 단지를 눌러도 처음 위치로만 이동합니다. */
export default function StaticMap({ focusKey, leftOpen, onSelect }: MapProps) {
  const [view, dispatch] = useReducer(reducer, { w: 0, h: 0, wide: true, zoom: 1, tx: 0, ty: 0 });
  const homes = useMapHomes();
  const [dragging, setDragging] = useState(false);
  const [shownKey, setShownKey] = useState(focusKey);
  const container = useRef<HTMLDivElement>(null);
  const dragStart = useRef({ x: 0, y: 0 });

  if (shownKey !== focusKey) {
    setShownKey(focusKey);
    dispatch({ type: "reset", leftOpen });
  }

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      dispatch({
        type: "resize", w: element.clientWidth, h: element.clientHeight, wide: window.innerWidth > MOBILE_MAX,
        leftOpen: !document.getElementById("detail")?.hidden,
      }),
    );
    observer.observe(element);
    // React의 onWheel은 페이지 스크롤을 막을 수 없어 직접 연결합니다.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      dispatch({ type: "zoom", by: -Math.sign(event.deltaY) * 0.25 });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      observer.disconnect();
      element.removeEventListener("wheel", onWheel);
    };
  }, []);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as Element).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX - view.tx, y: event.clientY - view.ty };
    setDragging(true);
  }

  const { zoom, tx, ty } = view;
  const cx = view.w / 2;
  const cy = view.h / 2;
  return (
    <div
      ref={container}
      className={`map${dragging ? " dragging" : ""}`}
      onPointerDown={startDrag}
      onPointerMove={(event) => {
        if (dragging) dispatch({ type: "pan", tx: event.clientX - dragStart.current.x, ty: event.clientY - dragStart.current.y });
      }}
      onLostPointerCapture={() => setDragging(false)}
    >
      <div
        className="map-art"
        style={{ transformOrigin: `${cx - ART.left}px ${cy - ART.top}px`, transform: `translate(${tx}px, ${ty}px) scale(${zoom})` }}
      >
        <Image src="/images/map.png" width={ART.width} height={ART.height} alt="단지 위치 지도" draggable={false} unoptimized loading="eager" />
      </div>
      <div id="markers">
        {homes.map((home) => {
          if (!home.art) return null;
          const { x, y, w } = home.art;
          const left = (x + w / 2 - cx) * zoom + cx + tx - w / 2;
          const top = (y + 100 - cy) * zoom + cy + ty - 100;
          return <Marker key={home.id} home={home} onSelect={onSelect} transform={`translate(${left}px, ${top}px)`} />;
        })}
      </div>
      <MapTools
        onReset={() => dispatch({ type: "reset", leftOpen })}
        onZoomIn={() => dispatch({ type: "zoom", by: 0.25 })}
        onZoomOut={() => dispatch({ type: "zoom", by: -0.25 })}
        canZoomIn={zoom < MAX_ZOOM}
        canZoomOut={zoom > 1}
      />
    </div>
  );
}
