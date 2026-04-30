'use client';

import React, { useState } from 'react';
import { ScreenFrame, TopBar, CTA, ORANGE, ORANGE_SOFT, INK, MUTED, HAIR } from '../primitives';
import { KyivMap } from '../KyivMap';

interface ScreenAddressProps {
  onBack: () => void;
  onContinue: () => void;
  setAddress: (a: string) => void;
}

export function ScreenAddress({ onBack, onContinue, setAddress }: ScreenAddressProps) {
  const [active, setActive] = useState(0);
  const opts = [
    { name: 'Дім', addr: 'вул. Антоновича, 14, кв. 22', icon: 'home' as const },
    { name: 'Робота', addr: 'БЦ Гулівер, 3 поверх', icon: 'work' as const },
  ];
  return (
    <ScreenFrame>
      <TopBar onBack={onBack} title="Доставка" />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 130px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, margin: '0 0 12px' }}>Куди везти?</h1>

        <div style={{ borderRadius: 22, overflow: 'hidden', height: 160, position: 'relative', marginBottom: 16 }}>
          <KyivMap style="apple" shops={[]} selectedId={null} onSelectShop={() => {}} onMapTap={() => {}} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-100%)' }}>
            <svg width="32" height="42" viewBox="0 0 32 42">
              <path d="M16 0c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26c0-9-7-16-16-16z" fill={ORANGE} />
              <circle cx="16" cy="16" r="6" fill="#fff" />
            </svg>
          </div>
        </div>

        <div style={{ background: '#fff', borderRadius: 22, padding: 4 }}>
          {opts.map((o, i) => (
            <button
              key={o.name}
              onClick={() => {
                setActive(i);
                setAddress(o.addr);
              }}
              style={{
                width: '100%',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 12,
                borderBottom: i < opts.length - 1 ? `1px solid ${HAIR}` : 'none',
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: ORANGE_SOFT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {o.icon === 'home' ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                    <path d="M2 7l6-5 6 5v7H2z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                    <rect x="2" y="5" width="12" height="9" />
                    <path d="M6 5V3h4v2" />
                  </svg>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{o.name}</div>
                <div style={{ fontSize: 13, color: MUTED, marginTop: 2 }}>{o.addr}</div>
              </div>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  border: `2px solid ${active === i ? ORANGE : '#D5D2CD'}`,
                  background: active === i ? ORANGE : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {active === i && (
                  <svg width="10" height="10" viewBox="0 0 10 10" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 5l2 2 4-4" />
                  </svg>
                )}
              </div>
            </button>
          ))}
        </div>

        <button
          style={{
            marginTop: 12,
            width: '100%',
            border: `1.5px dashed #D5D2CD`,
            background: 'transparent',
            padding: '14px',
            borderRadius: 18,
            fontFamily: 'inherit',
            fontSize: 14,
            fontWeight: 600,
            color: INK,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
            <path d="M7 2v10M2 7h10" />
          </svg>
          Нова адреса
        </button>

        <div style={{ marginTop: 16, background: '#fff', borderRadius: 22, padding: '4px' }}>
          {[
            ['Час', 'Якнайшвидше · 30–45 хв'],
            ['Отримувач', 'Я сам(-а)'],
            ['Телефон', '+380 67 123 45 67'],
          ].map(([k, v], i, a) => (
            <div
              key={k}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 12px',
                borderBottom: i < a.length - 1 ? `1px solid ${HAIR}` : 'none',
              }}
            >
              <span style={{ fontSize: 13, color: MUTED }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <CTA onClick={onContinue}>Перейти до оплати</CTA>
      </div>
    </ScreenFrame>
  );
}
