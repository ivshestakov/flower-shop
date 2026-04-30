'use client';

import React, { useState } from 'react';
import { ScreenFrame, TopBar, ORANGE, ORANGE_SOFT, MUTED, HAIR } from '../primitives';

interface ScreenPaymentProps {
  total: number;
  onBack: () => void;
  onPay: () => void;
}

export function ScreenPayment({ total, onBack, onPay }: ScreenPaymentProps) {
  const [paying, setPaying] = useState(false);
  return (
    <ScreenFrame>
      <TopBar onBack={onBack} title="Оплата" />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 160px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: '0 0 16px' }}>Оплата</h1>

        <div style={{ background: '#fff', borderRadius: 22, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14, color: MUTED }}>
            <span>Сума замовлення</span>
            <span>{total - 99} ₴</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14, color: MUTED }}>
            <span>Доставка</span>
            <span>99 ₴</span>
          </div>
          <div style={{ height: 1, background: HAIR, margin: '8px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 16, fontWeight: 600 }}>До сплати</span>
            <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.6 }}>{total} ₴</span>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 13,
            fontWeight: 600,
            color: MUTED,
            marginBottom: 8,
            letterSpacing: 0.3,
            textTransform: 'uppercase',
          }}
        >
          Спосіб оплати
        </div>

        <button
          style={{
            width: '100%',
            border: 'none',
            background: '#fff',
            borderRadius: 22,
            padding: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="24" height="14" viewBox="0 0 24 14" fill="#fff">
              <path d="M5.4 2.5c.3-.4.5-1 .5-1.5 0-.1 0-.2 0-.3-.5 0-1.1.4-1.5.8-.3.3-.6.9-.5 1.5.6 0 1.1-.3 1.5-.5zm.5.6c-.8 0-1.4.5-1.8.5-.4 0-1-.4-1.6-.4-.8 0-1.6.5-2 1.2-.9 1.5-.2 3.7.6 4.9.4.6.9 1.3 1.5 1.3.6 0 .8-.4 1.6-.4.7 0 .9.4 1.6.4.7 0 1.1-.6 1.5-1.2.5-.7.7-1.4.7-1.4-.1 0-1.4-.5-1.4-2 0-1.2 1-1.8 1-1.8-.6-.8-1.4-.9-1.7-.9zM11.6 1H10v8h1.6V6.5h2c1.6 0 2.7-1.1 2.7-2.7C16.3 2.1 15.2 1 13.6 1h-2zm0 1.4h1.7c1 0 1.5.5 1.5 1.4s-.5 1.4-1.5 1.4h-1.7V2.4zM18 9.1c1 0 1.9-.5 2.3-1.3v1.2H22V5.2c0-1.4-1.1-2.3-2.8-2.3s-2.8.9-2.9 2.2h1.5c.1-.6.7-1 1.4-1 .9 0 1.4.4 1.4 1.2v.5l-1.9.1c-1.7.1-2.6.8-2.6 2 0 1.3 1 2.2 2.4 2.2zm.5-1.2c-.8 0-1.3-.4-1.3-1 0-.6.5-.9 1.4-1l1.7-.1V6c0 .9-.8 1.6-1.8 1.6z" />
            </svg>
          </div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Apple Pay</div>
            <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>Visa · 1234</div>
          </div>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: ORANGE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="11" height="11" viewBox="0 0 11 11" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 5.5l2 2 5-5" />
            </svg>
          </div>
        </button>

        <div
          style={{
            marginTop: 14,
            padding: 14,
            background: ORANGE_SOFT,
            borderRadius: 18,
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke={ORANGE} strokeWidth="1.8">
            <circle cx="9" cy="9" r="7" />
            <path d="M9 5v5M9 13h0" />
          </svg>
          <div style={{ fontSize: 13, color: '#5C3F26', lineHeight: 1.5 }}>
            Тримайте телефон поруч з рукою — Face ID підтвердить оплату автоматично.
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <button
          onClick={() => {
            setPaying(true);
            setTimeout(onPay, 900);
          }}
          style={{
            width: '100%',
            height: 54,
            border: 'none',
            borderRadius: 18,
            background: '#000',
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: 16,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {paying ? (
            <>
              <span
                style={{
                  width: 14,
                  height: 14,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: '#fff',
                  borderRadius: 7,
                  animation: 'spin 0.8s linear infinite',
                }}
              />
              Підтвердження…
            </>
          ) : (
            <>
              <svg width="16" height="20" viewBox="0 0 16 20" fill="#fff">
                <path d="M11.6 5c.6-.7.9-1.7.9-2.7 0-.1 0-.2 0-.3-.9.1-1.9.7-2.6 1.4-.5.5-.9 1.5-.8 2.6 1 .1 1.9-.5 2.5-1zm.8 1c-1.4-.1-2.5.8-3.2.8s-1.6-.8-2.7-.7c-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.1 2.6 2.1s1.5-.7 2.7-.7 1.6.7 2.7.7c1.1 0 1.9-1 2.6-2.1.8-1.2 1.1-2.4 1.2-2.4-.1 0-2.4-.9-2.4-3.5 0-2.2 1.8-3.2 1.8-3.2-1-1.5-2.5-1.5-2.9-1.5z" />
              </svg>
              Pay {total} ₴
            </>
          )}
        </button>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </ScreenFrame>
  );
}
