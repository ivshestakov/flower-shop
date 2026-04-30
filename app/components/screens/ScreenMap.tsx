'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Shop } from '../../data';
import { ScreenFrame, Pill, ImagePlaceholder, ORANGE, ORANGE_SOFT, INK, MUTED } from '../primitives';

const RealMap = dynamic(() => import('../RealMap'), {
  ssr: false,
  loading: () => <div style={{ width: '100%', height: '100%', background: '#F2EDE5' }} />,
});

interface ScreenMapProps {
  shops: Shop[];
  selectedId: string | null;
  onSelectShop: (id: string | null) => void;
  onOpenShop: (id: string) => void;
}

export function ScreenMap({ shops, selectedId, onSelectShop, onOpenShop }: ScreenMapProps) {
  const selected = shops.find((s) => s.id === selectedId);
  return (
    <ScreenFrame style={{ background: '#F2EDE5' }}>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, zIndex: 0 }}>
        <RealMap shops={shops} selectedId={selectedId} onSelectShop={onSelectShop} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, padding: '4px 16px 0' }}>
        <div
          style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: 18,
            padding: '12px 14px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="8" cy="8" r="5.5" stroke={MUTED} strokeWidth="1.6" />
            <path d="M12.5 12.5L16 16" stroke={MUTED} strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            placeholder="Знайти квіти у Києві"
            readOnly
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              flex: 1,
              fontFamily: 'inherit',
              fontSize: 15,
              color: INK,
              letterSpacing: -0.2,
            }}
          />
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              background: ORANGE_SOFT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 4h10M4 7h6M6 10h2" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, overflow: 'hidden' }}>
          {['Усі', 'Поруч', 'Відкрито', 'Топ', '24/7'].map((t, i) => (
            <Pill
              key={t}
              active={i === 0}
              style={{
                background: i === 0 ? ORANGE : 'rgba(255,255,255,0.92)',
                color: i === 0 ? '#fff' : INK,
                boxShadow: i === 0 ? '0 4px 12px rgba(255,122,46,0.35)' : '0 2px 6px rgba(0,0,0,0.06)',
              }}
            >
              {t}
            </Pill>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 14,
          top: 200,
          zIndex: 8,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {[
          ['locate', 'M9 1v2M9 15v2M1 9h2M15 9h2M9 5a4 4 0 100 8 4 4 0 000-8z'],
          ['layers', 'M9 1L1 5l8 4 8-4-8-4zM1 9l8 4 8-4M1 13l8 4 8-4'],
        ].map(([k, p]) => (
          <div
            key={k}
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              background: '#fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={p} />
            </svg>
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 28, zIndex: 10 }}>
        {selected ? (
          <ShopMapCard shop={selected} onOpen={() => onOpenShop(selected.id)} />
        ) : (
          <div
            style={{
              margin: '0 16px',
              padding: 14,
              borderRadius: 22,
              background: '#fff',
              boxShadow: '0 -4px 20px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ width: 4, height: 36, borderRadius: 2, background: ORANGE }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>
                {shops.length} магазинів поруч
              </div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 2 }}>Натисніть пін, щоб відкрити</div>
            </div>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: ORANGE_SOFT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round">
                <path d="M3 5l4 4 4-4" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </ScreenFrame>
  );
}

function ShopMapCard({ shop, onOpen }: { shop: Shop; onOpen: () => void }) {
  return (
    <div
      onClick={onOpen}
      style={{
        margin: '0 14px',
        padding: 14,
        borderRadius: 24,
        background: '#fff',
        cursor: 'pointer',
        boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.06)',
        display: 'flex',
        gap: 12,
      }}
    >
      <ImagePlaceholder
        bg="linear-gradient(160deg,#FFE0CC,#FFB890)"
        height={84}
        radius={18}
        style={{ width: 84, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <circle cx="17" cy="17" r="3.2" fill="#fff" />
          <ellipse cx="17" cy="11" rx="3.2" ry="4.2" fill="rgba(255,255,255,0.85)" />
          <ellipse cx="22.5" cy="14.5" rx="3.2" ry="4.2" transform="rotate(60 22.5 14.5)" fill="rgba(255,255,255,0.85)" />
          <ellipse cx="22.5" cy="19.5" rx="3.2" ry="4.2" transform="rotate(120 22.5 19.5)" fill="rgba(255,255,255,0.85)" />
          <ellipse cx="17" cy="23" rx="3.2" ry="4.2" fill="rgba(255,255,255,0.85)" />
          <ellipse cx="11.5" cy="19.5" rx="3.2" ry="4.2" transform="rotate(60 11.5 19.5)" fill="rgba(255,255,255,0.85)" />
          <ellipse cx="11.5" cy="14.5" rx="3.2" ry="4.2" transform="rotate(120 11.5 14.5)" fill="rgba(255,255,255,0.85)" />
        </svg>
      </ImagePlaceholder>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: -0.3 }}>{shop.name}</div>
          <div
            style={{
              fontSize: 12,
              color: MUTED,
              marginTop: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {shop.tagline} · {shop.distance}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill={ORANGE}>
              <path d="M6 0L7.4 4.2L11.7 4.5L8.4 7.3L9.5 11.5L6 9.2L2.5 11.5L3.6 7.3L0.3 4.5L4.6 4.2Z" />
            </svg>
            {shop.rating} <span style={{ color: MUTED, fontWeight: 500 }}>({shop.reviews})</span>
          </div>
          <div
            style={{
              background: ORANGE,
              color: '#fff',
              borderRadius: 999,
              padding: '6px 12px',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Відкрити
          </div>
        </div>
      </div>
    </div>
  );
}
