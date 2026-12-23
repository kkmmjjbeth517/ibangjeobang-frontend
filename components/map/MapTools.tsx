import Icon from "../Icon";

type Props = { onReset: () => void; onZoomIn: () => void; onZoomOut: () => void; canZoomIn: boolean; canZoomOut: boolean };

export default function MapTools({ onReset, onZoomIn, onZoomOut, canZoomIn, canZoomOut }: Props) {
  return (
    <div className="map-tools">
      <button type="button" aria-label="지도 처음 위치로" onClick={onReset}><Icon name="target" size={32} /></button>
      <button type="button" aria-label="지도 확대" onClick={onZoomIn} disabled={!canZoomIn}><Icon name="plus" size={32} /></button>
      <button type="button" aria-label="지도 축소" onClick={onZoomOut} disabled={!canZoomOut}><Icon name="minus" size={32} /></button>
    </div>
  );
}
