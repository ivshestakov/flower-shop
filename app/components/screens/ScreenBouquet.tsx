'use client';

import React, { useState } from 'react';
import { Shop, Bouquet } from '../../data';
import { ScreenFrame, TopBar, PhotoCarousel, CTA, ORANGE, ORANGE_SOFT, INK, MUTED } from '../primitives';

interface ScreenBouquetProps {
  bouquet: Bouquet;
  shop: Shop;
  onBack: () => void;
  onAddToCart: (bouquetId: string, size: string) => void;
}

export function ScreenBouquet({ bouquet, shop, onBack, onAddToCart }: ScreenBouquetProps) {
  const [size, setSize] = useState(bouquet.size);
  return (
    <ScreenFrame>
      <TopBar
        onBack={onBack}
        title="Букет"
        trailing={
          <button
            style={{
              width: 40,
              height: 40,
              borderRadius: 14,
              border: 'none',
              background: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
              <path d="M7 1v8M3 5l4-4 4 4M2 10v3h10v-3" />
            </svg>
          </button>
        }
      />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 130px' }}>
        <PhotoCarousel
          images={[
            bouquet.bg,
            'linear-gradient(135deg,#FFE0C2 0%,#E89B6A 100%)',
            'linear-gradient(160deg,#FFEAD0 0%,#F4A878 100%)',
            'linear-gradient(150deg,#FFD8B0 0%,#E08850 100%)',
          ]}
          height={300}
          radius={24}
          label="фото букета"
        />

        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: 0 }}>{bouquet.name}</h1>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, color: ORANGE }}>{bouquet.price} ₴</div>
          </div>
          <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>{shop.name} · доставка від 30 хв</div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: MUTED,
              marginBottom: 8,
              letterSpacing: 0.3,
              textTransform: 'uppercase',
            }}
          >
            Склад
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.5 }}>{bouquet.flowers}</div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: MUTED,
              marginBottom: 8,
              letterSpacing: 0.3,
              textTransform: 'uppercase',
            }}
          >
            Розмір
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { k: 'S', n: '21 см', p: 0 },
              { k: 'M', n: '28 см', p: 200 },
              { k: 'L', n: '36 см', p: 500 },
            ].map((o) => (
              <button
                key={o.k}
                onClick={() => setSize(o.k)}
                style={{
                  flex: 1,
                  border: 'none',
                  cursor: 'pointer',
                  padding: '12px 8px',
                  borderRadius: 16,
                  background: size === o.k ? INK : '#fff',
                  color: size === o.k ? '#fff' : INK,
                  textAlign: 'center',
                  fontFamily: 'inherit',
                  boxShadow: size === o.k ? 'none' : '0 2px 6px rgba(0,0,0,0.04)',
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 700 }}>{o.k}</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>
                  {o.n}
                  {o.p > 0 ? ` · +${o.p}₴` : ''}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 18, background: '#fff', borderRadius: 22, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                <path d="M2 4h12v8H2zM2 4l6 4 6-4" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Підпис до букета</div>
              <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>Безкоштовно · до 200 символів</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round">
              <path d="M1 1l6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <CTA onClick={() => onAddToCart(bouquet.id, size)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h2l1.5 8h7L14 5H5" />
            <circle cx="6" cy="14" r="1" />
            <circle cx="12" cy="14" r="1" />
          </svg>
          Додати в кошик · {bouquet.price} ₴
        </CTA>
      </div>
    </ScreenFrame>
  );
}
