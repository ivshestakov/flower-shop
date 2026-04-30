'use client';

import React from 'react';
import { Shop, Bouquet } from '../../data';
import { ScreenFrame, TopBar, Pill, ImagePlaceholder, ORANGE, INK, MUTED } from '../primitives';

interface ScreenCatalogProps {
  shop: Shop;
  bouquets: Bouquet[];
  onBack: () => void;
  onOpenBouquet: (id: string) => void;
}

export function ScreenCatalog({ shop, bouquets, onBack, onOpenBouquet }: ScreenCatalogProps) {
  return (
    <ScreenFrame>
      <TopBar onBack={onBack} title="Букети" />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 24px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: '0 0 4px' }}>{shop.name}</h1>
        <div style={{ color: MUTED, fontSize: 14, marginBottom: 14 }}>{bouquets.length} букетів · оновлено сьогодні</div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflow: 'hidden' }}>
          {['Усі', 'Романтика', 'День народження', 'Подарунок', "Інтер'єр"].map((t, i) => (
            <Pill key={t} active={i === 0}>
              {t}
            </Pill>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {bouquets.map((b) => (
            <button
              key={b.id}
              onClick={() => onOpenBouquet(b.id)}
              style={{
                border: 'none',
                background: '#fff',
                borderRadius: 22,
                padding: 8,
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                minWidth: 0,
                width: '100%',
              }}
            >
              <ImagePlaceholder bg={b.bg} height={140} radius={16}>
                <div
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
                    <path d="M7 12s-4.5-3-4.5-6.3A2.5 2.5 0 017 4.2a2.5 2.5 0 014.5 1.5C11.5 9 7 12 7 12z" />
                  </svg>
                </div>
              </ImagePlaceholder>
              <div style={{ padding: '10px 6px 6px' }}>
                <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>{b.name}</div>
                <div
                  style={{
                    fontSize: 11,
                    color: MUTED,
                    marginTop: 2,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {b.desc}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.3 }}>{b.price} ₴</div>
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 13,
                      background: ORANGE,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M6 2v8M2 6h8" />
                    </svg>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ScreenFrame>
  );
}
