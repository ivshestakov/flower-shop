'use client';

import React from 'react';
import { Shop } from '../../data';
import { ScreenFrame, TopBar, PhotoCarousel, CTA, ORANGE, ORANGE_SOFT, MUTED, HAIR } from '../primitives';

interface ScreenShopProps {
  shop: Shop;
  onBack: () => void;
  onOpenCatalog: () => void;
}

export function ScreenShop({ shop, onBack, onOpenCatalog }: ScreenShopProps) {
  return (
    <ScreenFrame>
      <TopBar
        onBack={onBack}
        title="Магазин"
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
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
              <path d="M8 14s-5-3.2-5-7a3 3 0 015-2.2A3 3 0 0113 7c0 3.8-5 7-5 7z" />
            </svg>
          </button>
        }
      />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 16px' }}>
        <PhotoCarousel
          images={[
            'linear-gradient(160deg,#FFE5D0 0%,#FFB489 100%)',
            'linear-gradient(140deg,#FFD6B4 0%,#E89058 100%)',
            'linear-gradient(170deg,#FFEAD2 0%,#F4A472 100%)',
            'linear-gradient(150deg,#FFDDB8 0%,#FFAA73 100%)',
          ]}
          height={220}
          label="фото магазину"
        />

        <div style={{ marginTop: 18 }}>
          <div
            style={{
              display: 'inline-block',
              background: ORANGE_SOFT,
              color: ORANGE,
              fontSize: 12,
              fontWeight: 600,
              padding: '5px 10px',
              borderRadius: 999,
            }}
          >
            Квіти · {shop.district}
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: '10px 0 6px' }}>{shop.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: MUTED, fontSize: 14 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={MUTED} strokeWidth="1.6">
              <path d="M7 13s-5-4-5-8a5 5 0 0110 0c0 4-5 8-5 8z" />
              <circle cx="7" cy="5" r="1.6" />
            </svg>
            {shop.address}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {[
            {
              v: shop.rating,
              l: 'рейтинг',
              s: (
                <svg width="12" height="12" viewBox="0 0 12 12" fill={ORANGE}>
                  <path d="M6 0L7.4 4.2L11.7 4.5L8.4 7.3L9.5 11.5L6 9.2L2.5 11.5L3.6 7.3L0.3 4.5L4.6 4.2Z" />
                </svg>
              ),
            },
            { v: shop.distance, l: 'відстань' },
            { v: '30 хв', l: 'доставка' },
          ].map((m, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: '#fff',
                borderRadius: 18,
                padding: '12px 12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: -0.4,
                }}
              >
                {m.s}
                {m.v}
              </div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{m.l}</div>
            </div>
          ))}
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
            Опис
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.5, color: '#3a3936' }}>{shop.desc}</div>
        </div>

        <div style={{ marginTop: 18, background: '#fff', borderRadius: 22, padding: 4 }}>
          {(
            [
              ['Графік роботи', shop.hours, 'clock'],
              ['Телефон', shop.phone, 'phone'],
              ['Сайт', shop.site, 'globe'],
            ] as const
          ).map(([k, v, ic], i, a) => (
            <div
              key={k}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '14px 14px',
                borderBottom: i < a.length - 1 ? `1px solid ${HAIR}` : 'none',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: ORANGE_SOFT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                {ic === 'clock' && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 4.5V8l2.5 1.5" />
                  </svg>
                )}
                {ic === 'phone' && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                    <path d="M3 3h3l1.5 3.5L6 8c1 2 2.5 3.5 4.5 4.5L12 11l3.5 1.5V15h-2A11 11 0 013 5V3z" />
                  </svg>
                )}
                {ic === 'globe' && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" />
                  </svg>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: MUTED }}>{k}</div>
                <div style={{ fontSize: 15, fontWeight: 500, marginTop: 1 }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 90 }} />
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <CTA onClick={onOpenCatalog}>Обрати букет</CTA>
      </div>
    </ScreenFrame>
  );
}
