'use client';

import React from 'react';
import { Shop } from '../data';

type MapStyle = 'flat' | 'apple' | 'iso';

interface KyivMapProps {
  style?: MapStyle;
  shops: Shop[];
  selectedId: string | null;
  onSelectShop: (id: string | null) => void;
  onMapTap?: () => void;
}

const palette: Record<MapStyle, Record<string, string>> = {
  flat: { land: '#F5F1EB', land2: '#EFE8DD', water: '#DCE9EF', road: '#FFFFFF', park: '#E5EBD8', label: '#9E8E7A' },
  apple: { land: '#F2EDE5', land2: '#E9E1D2', water: '#CFE2EB', road: '#FFFFFF', park: '#DDE6CB', label: '#8C7B65' },
  iso: { land: '#EFE7D8', land2: '#E2D5BD', water: '#BFD8E2', road: '#FFFFFF', park: '#D2DEB9', label: '#7A6A52' },
};

export function KyivMap({ style = 'apple', shops, selectedId, onSelectShop, onMapTap }: KyivMapProps) {
  const c = palette[style] || palette.apple;

  const Body = () => (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <pattern id="mapgrid" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M6 0H0V6" fill="none" stroke="rgba(0,0,0,0.025)" strokeWidth="0.2" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100" height="100" fill={c.land} />
      <rect x="0" y="0" width="100" height="100" fill="url(#mapgrid)" />

      <path d="M 78 -5 C 72 18, 88 32, 80 48 C 74 60, 86 72, 78 92 L 105 92 L 105 -5 Z" fill={c.water} />
      <ellipse cx="76" cy="38" rx="3.2" ry="1.4" fill={c.land2} />
      <ellipse cx="80" cy="60" rx="2.6" ry="1.6" fill={c.land2} />

      <path d="M 60 36 Q 66 34, 68 42 Q 64 48, 58 46 Z" fill={c.park} />
      <path d="M 36 58 Q 44 56, 46 64 Q 40 70, 32 66 Z" fill={c.park} />
      <path d="M 22 76 Q 32 72, 36 82 Q 28 90, 18 86 Z" fill={c.park} />

      <path d="M 30 18 Q 50 20, 62 28 Q 56 38, 38 36 Q 28 30, 30 18 Z" fill={c.land2} opacity="0.5" />

      <g stroke={c.road} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 5 50 Q 30 48, 50 50 Q 65 52, 78 50" strokeWidth="2.4" />
        <path d="M 50 5 Q 52 30, 50 50 Q 48 70, 50 95" strokeWidth="2.4" />
        <path d="M 10 20 Q 30 28, 48 40 Q 60 48, 76 60" strokeWidth="1.6" />
        <path d="M 5 80 Q 30 70, 50 64 Q 64 60, 76 56" strokeWidth="1.6" />
        <path d="M 30 5 Q 28 30, 32 50 Q 36 72, 40 95" strokeWidth="1.4" />
        <path d="M 65 5 Q 64 25, 60 40 Q 58 55, 60 70" strokeWidth="1.4" />
        <path
          d="M 20 35 L 60 38 M 25 55 L 65 58 M 18 65 L 58 68 M 35 25 L 38 75 M 45 15 L 47 85 M 55 18 L 57 82"
          strokeWidth="0.7"
          opacity="0.7"
        />
      </g>

      <g fill={c.label} fontFamily="-apple-system, system-ui" fontSize="2.6" fontWeight="500" letterSpacing="0.15">
        <text x="38" y="22" opacity="0.7">ПОДІЛ</text>
        <text x="50" y="44" opacity="0.7">ЦЕНТР</text>
        <text x="56" y="56" opacity="0.7">ПЕЧЕРСЬК</text>
        <text x="40" y="78" opacity="0.7">ГОЛОСІЇВ</text>
        <text x="14" y="44" opacity="0.55">СВЯТОШИН</text>
        <text x="82" y="44" opacity="0.55" fill="#7BA0B0">ДНІПРО</text>
      </g>
    </svg>
  );

  const buildings = (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'multiply', opacity: 0.5 }}
    >
      <g fill="#D9C9AC">
        {[
          [28, 32, 3, 2], [34, 30, 2, 2], [40, 28, 3, 3], [46, 34, 2, 2], [52, 30, 3, 2], [58, 32, 2, 3],
          [32, 46, 2, 2], [38, 44, 3, 2], [44, 46, 2, 2], [50, 44, 3, 3], [56, 46, 2, 2],
          [28, 58, 3, 2], [36, 60, 2, 2], [42, 58, 3, 2], [48, 60, 2, 3], [54, 58, 3, 2],
        ].map((b, i) => (
          <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="0.3" />
        ))}
      </g>
    </svg>
  );

  return (
    <div
      onClick={onMapTap}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: c.land,
        perspective: style === 'iso' ? '900px' : 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: style === 'iso' ? 'rotateX(38deg) rotateZ(-12deg) scale(1.1)' : 'none',
          transformOrigin: 'center center',
          transition: 'transform 400ms cubic-bezier(.2,.7,.3,1)',
        }}
      >
        <Body />
        {style === 'iso' && buildings}
      </div>

      {shops.map((s) => (
        <Pin
          key={s.id}
          shop={s}
          active={s.id === selectedId}
          onClick={(e) => {
            e.stopPropagation();
            onSelectShop(s.id);
          }}
        />
      ))}
    </div>
  );
}

function Pin({
  shop,
  active,
  onClick,
}: {
  shop: Shop;
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
}) {
  const left = `${shop.pin.x * 100}%`;
  const top = `${shop.pin.y * 100}%`;
  return (
    <button
      onClick={onClick}
      style={{
        position: 'absolute',
        left,
        top,
        transform: `translate(-50%, -100%) ${active ? 'scale(1.08)' : 'scale(1)'}`,
        border: 'none',
        background: 'transparent',
        padding: 0,
        cursor: 'pointer',
        transition: 'transform 200ms cubic-bezier(.2,.7,.3,1)',
        zIndex: active ? 5 : 2,
      }}
    >
      <div
        style={{
          background: active ? '#FF7A2E' : '#FFFFFF',
          color: active ? '#fff' : '#FF7A2E',
          borderRadius: 14,
          padding: '6px 9px 6px 7px',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          boxShadow: active
            ? '0 8px 22px rgba(255,122,46,0.45), 0 2px 6px rgba(0,0,0,0.12)'
            : '0 4px 12px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
          fontFamily: '-apple-system, system-ui',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: -0.1,
          whiteSpace: 'nowrap',
        }}
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill={active ? '#fff' : '#FF7A2E'}>
          <path d="M6 0L7.4 4.2L11.7 4.5L8.4 7.3L9.5 11.5L6 9.2L2.5 11.5L3.6 7.3L0.3 4.5L4.6 4.2Z" />
        </svg>
        <span>{shop.rating.toFixed(1)}</span>
      </div>
      <div
        style={{
          width: 0,
          height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderTop: `7px solid ${active ? '#FF7A2E' : '#FFFFFF'}`,
          margin: '0 auto',
          filter: active
            ? 'drop-shadow(0 3px 4px rgba(255,122,46,0.4))'
            : 'drop-shadow(0 2px 2px rgba(0,0,0,0.08))',
        }}
      />
    </button>
  );
}
