'use client';

import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Shop, KYIV_CENTER } from '../data';

interface RealMapProps {
  shops: Shop[];
  selectedId: string | null;
  onSelectShop: (id: string | null) => void;
}

function pinHtml(rating: number, active: boolean) {
  const bg = active ? '#FF7A2E' : '#FFFFFF';
  const fg = active ? '#FFFFFF' : '#FF7A2E';
  const shadow = active
    ? '0 8px 22px rgba(255,122,46,0.45), 0 2px 6px rgba(0,0,0,0.12)'
    : '0 4px 12px rgba(0,0,0,0.18), 0 1px 2px rgba(0,0,0,0.08)';
  const tailShadow = active
    ? 'drop-shadow(0 3px 4px rgba(255,122,46,0.4))'
    : 'drop-shadow(0 2px 2px rgba(0,0,0,0.12))';
  return `
    <div style="transform: translate(-50%, -100%) ${active ? 'scale(1.08)' : 'scale(1)'}; transition: transform 200ms cubic-bezier(.2,.7,.3,1); display: inline-block;">
      <div style="background:${bg};color:${fg};border-radius:14px;padding:6px 9px 6px 7px;display:flex;align-items:center;gap:5px;box-shadow:${shadow};font-family:-apple-system,system-ui;font-size:11px;font-weight:600;letter-spacing:-0.1px;white-space:nowrap;">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="${fg}"><path d="M6 0L7.4 4.2L11.7 4.5L8.4 7.3L9.5 11.5L6 9.2L2.5 11.5L3.6 7.3L0.3 4.5L4.6 4.2Z"/></svg>
        <span>${rating.toFixed(1)}</span>
      </div>
      <div style="width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid ${bg};margin:0 auto;filter:${tailShadow};"></div>
    </div>
  `;
}

function FitToShops({ shops }: { shops: Shop[] }) {
  const map = useMap();
  useEffect(() => {
    if (shops.length === 0) return;
    const lats = shops.map((s) => s.coords[0]);
    const lngs = shops.map((s) => s.coords[1]);
    const center: [number, number] = [
      (Math.min(...lats) + Math.max(...lats)) / 2,
      (Math.min(...lngs) + Math.max(...lngs)) / 2,
    ];
    map.setView(center, 13);
  }, [shops, map]);
  return null;
}

function FlyToSelected({ shops, selectedId }: { shops: Shop[]; selectedId: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (!selectedId) return;
    const shop = shops.find((s) => s.id === selectedId);
    if (shop) map.flyTo(shop.coords, Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [selectedId, shops, map]);
  return null;
}

export default function RealMap({ shops, selectedId, onSelectShop }: RealMapProps) {
  const icons = useMemo(() => {
    const map: Record<string, { active: L.DivIcon; inactive: L.DivIcon }> = {};
    for (const shop of shops) {
      map[shop.id] = {
        active: L.divIcon({
          html: pinHtml(shop.rating, true),
          className: '',
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        }),
        inactive: L.divIcon({
          html: pinHtml(shop.rating, false),
          className: '',
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        }),
      };
    }
    return map;
  }, [shops]);

  return (
    <MapContainer
      center={KYIV_CENTER}
      zoom={13}
      zoomControl={false}
      attributionControl={false}
      style={{ width: '100%', height: '100%', background: '#F2EDE5' }}
      fadeAnimation={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        subdomains={['a', 'b', 'c', 'd']}
        maxZoom={19}
      />
      <FitToShops shops={shops} />
      <FlyToSelected shops={shops} selectedId={selectedId} />
      {shops.map((shop) => (
        <Marker
          key={shop.id}
          position={shop.coords}
          icon={selectedId === shop.id ? icons[shop.id].active : icons[shop.id].inactive}
          eventHandlers={{
            click: () => onSelectShop(shop.id),
          }}
          zIndexOffset={selectedId === shop.id ? 1000 : 0}
        />
      ))}
    </MapContainer>
  );
}
