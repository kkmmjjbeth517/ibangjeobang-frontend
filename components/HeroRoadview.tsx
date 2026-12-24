"use client";

import { useEffect, useRef, useState } from "react";
import { useKakaoSdk } from "@/lib/kakaoSdk";

type Props = {
  lat: number;
  lng: number;
  /** 패널이 펼쳐져 있는지. 접혀 있으면 크기가 0이라 로드뷰를 그릴 수 없습니다. */
  open: boolean;
};

/** 단지 좌표에서 이 거리(m) 안에 있는 가장 가까운 로드뷰를 찾습니다. */
const RADIUS = 300;
/** 단지의 이 높이(m)쯤을 바라봅니다. */
const LOOK_HEIGHT = 30;
/** 단지가 바로 앞에 있어도 하늘만 보이지 않게 올려다보는 각도를 제한합니다. 음수일수록 위쪽입니다. */
const MAX_LOOK_UP = -20;

/**
 * 다른 위치로 이동하는 표시를 숨깁니다: 방향 화살표(_al_)와 바닥의 이동 위치 표시(_rns_, _rfs_).
 * 카카오에 공식 옵션이 없어 로드뷰 내부 요소의 id로 찾습니다. 카카오가 id를 바꾸면 다시 보일 수 있습니다.
 */
const HIDE_MOVE_MARKS = `
.hero-roadview [id^="_al_"], .hero-roadview [id^="_rns_"], .hero-roadview [id^="_rfs_"] { display: none !important; }
`;

/** 카카오 공식 예제에 있지만 타입 패키지(kakao.maps.d.ts)에는 빠져 있는 함수 */
type RoadviewProjection = {
  viewpointFromCoords(coords: kakao.maps.LatLng, altitude: number): kakao.maps.Viewpoint;
};

/** 단지 근처의 카카오 로드뷰. 준비되기 전이나 근처에 로드뷰가 없을 때는 투명해서 뒤에 있는 사진이 보입니다. */
export default function HeroRoadview({ lat, lng, open }: Props) {
  const status = useKakaoSdk();
  const container = useRef<HTMLDivElement>(null);
  const roadview = useRef<kakao.maps.Roadview | null>(null);
  const [started, setStarted] = useState(open);
  const [visible, setVisible] = useState(false);

  // 패널을 처음 펼칠 때 로드뷰를 준비합니다.
  if (open && !started) setStarted(true);

  useEffect(() => {
    const parent = container.current;
    if (status !== "ready" || !started || !parent) return;

    let cancelled = false;
    const box = document.createElement("div");
    box.style.cssText = "width:100%;height:100%";
    parent.append(box);

    const position = new kakao.maps.LatLng(lat, lng);
    new kakao.maps.RoadviewClient().getNearestPanoId(position, RADIUS, (panoId) => {
      if (cancelled || !panoId) return;
      const view = new kakao.maps.Roadview(box);
      roadview.current = view;
      const onInit = () => {
        kakao.maps.event.removeListener(view, "init", onInit);
        if (cancelled) return;
        const projection = view.getProjection() as unknown as RoadviewProjection;
        const toHome = projection.viewpointFromCoords(position, LOOK_HEIGHT);
        view.setViewpoint(new kakao.maps.Viewpoint(toHome.pan, Math.max(toHome.tilt, MAX_LOOK_UP), 0));
        setVisible(true);
      };
      kakao.maps.event.addListener(view, "init", onInit);
      view.setPanoId(panoId, position);
    });

    return () => {
      cancelled = true;
      roadview.current = null;
      setVisible(false);
      box.remove();
    };
  }, [status, started, lat, lng]);

  // 접었다 펼치거나 화면 크기가 바뀌면 로드뷰 크기를 다시 맞춥니다.
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      if (element.clientWidth) roadview.current?.relayout();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // 로드뷰 위에서 휠을 굴리면 확대 대신 패널이 스크롤되게 합니다.
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const keepScroll = (event: WheelEvent) => event.stopPropagation();
    element.addEventListener("wheel", keepScroll, { capture: true, passive: true });
    return () => element.removeEventListener("wheel", keepScroll, { capture: true });
  }, []);

  // 바닥 클릭과 키보드로 다른 위치로 이동하지 않게 합니다. 끌어서 둘러보기는 그대로 됩니다.
  // (카카오는 마우스가 로드뷰에 들어왔을 때(mouseenter)부터 키보드 이동을 받습니다.)
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const blockMove = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[id^="_view_"]')) event.stopPropagation();
    };
    element.addEventListener("click", blockMove, true);
    element.addEventListener("mouseenter", blockMove, true);
    return () => {
      element.removeEventListener("click", blockMove, true);
      element.removeEventListener("mouseenter", blockMove, true);
    };
  }, []);

  return (
    <div
      ref={container}
      className="hero-roadview"
      role="group"
      aria-label="단지 주변 로드뷰"
      aria-hidden={!visible}
      style={{ position: "absolute", inset: 0, zIndex: 0, visibility: visible ? "visible" : "hidden" }}
    >
      <style>{HIDE_MOVE_MARKS}</style>
    </div>
  );
}
