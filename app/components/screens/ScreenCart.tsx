'use client';

import React, { useState } from 'react';
import { Shop, Bouquet } from '../../data';
import { ScreenFrame, TopBar, ImagePlaceholder, CTA, ORANGE, INK, MUTED, BG, HAIR } from '../primitives';

export interface CartItem {
  id: string;
  bouquetId: string;
  size: string;
  qty: number;
}

interface ScreenCartProps {
  items: CartItem[];
  bouquetsById: Record<string, Bouquet>;
  shop: Shop;
  onBack: () => void;
  onCheckout: () => void;
  onUpdateQty: (id: string, qty: number) => void;
}

export function ScreenCart({ items, bouquetsById, shop, onBack, onCheckout, onUpdateQty }: ScreenCartProps) {
  const subtotal = items.reduce((s, it) => s + (bouquetsById[it.bouquetId]?.price || 0) * it.qty, 0);
  const delivery = subtotal > 0 ? 99 : 0;
  const [card, setCard] = useState('Дякую, що ти є.');

  return (
    <ScreenFrame>
      <TopBar onBack={onBack} title="Кошик" />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 130px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: '0 0 4px' }}>Ваше замовлення</h1>
        <div style={{ color: MUTED, fontSize: 14, marginBottom: 16 }}>
          {shop.name} · {items.length} {items.length === 1 ? 'позиція' : 'позиції'}
        </div>

        <div style={{ background: '#fff', borderRadius: 22, padding: 4 }}>
          {items.map((it, i) => {
            const b = bouquetsById[it.bouquetId];
            if (!b) return null;
            return (
              <div
                key={it.id}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: 12,
                  borderBottom: i < items.length - 1 ? `1px solid ${HAIR}` : 'none',
                }}
              >
                <ImagePlaceholder bg={b.bg} height={72} radius={14} style={{ width: 72, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>{b.name}</div>
                  <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>Розмір {it.size}</div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 8,
                    }}
                  >
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{b.price * it.qty} ₴</div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        background: BG,
                        borderRadius: 999,
                        padding: '4px 8px',
                      }}
                    >
                      <button
                        onClick={() => onUpdateQty(it.id, Math.max(0, it.qty - 1))}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          width: 22,
                          height: 22,
                          cursor: 'pointer',
                          color: INK,
                          fontSize: 16,
                        }}
                      >
                        −
                      </button>
                      <span style={{ fontSize: 14, fontWeight: 600, minWidth: 14, textAlign: 'center' }}>
                        {it.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(it.id, it.qty + 1)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          width: 22,
                          height: 22,
                          cursor: 'pointer',
                          color: ORANGE,
                          fontSize: 16,
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 16, background: '#fff', borderRadius: 22, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
              <path d="M2 4h12v8H2zM2 4l6 4 6-4" />
            </svg>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Листівка</div>
          </div>
          <textarea
            value={card}
            onChange={(e) => setCard(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: BG,
              borderRadius: 14,
              padding: 12,
              fontFamily: 'inherit',
              fontSize: 14,
              color: INK,
              resize: 'none',
              outline: 'none',
              boxSizing: 'border-box',
              minHeight: 60,
            }}
          />
        </div>

        <div style={{ marginTop: 16, background: '#fff', borderRadius: 22, padding: '14px 16px' }}>
          {[
            ['Букети', `${subtotal} ₴`],
            ['Доставка', `${delivery} ₴`],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                fontSize: 14,
                color: MUTED,
              }}
            >
              <span>{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: HAIR, margin: '8px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
            <span style={{ fontSize: 16, fontWeight: 600 }}>Разом</span>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>{subtotal + delivery} ₴</span>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <CTA onClick={onCheckout}>До адреси доставки</CTA>
      </div>
    </ScreenFrame>
  );
}
