'use client';

import React from 'react';
import { Shop } from '../../data';
import { ScreenFrame, TopBar, ImagePlaceholder, CTA, ORANGE, ORANGE_SOFT, INK, MUTED } from '../primitives';
import { KyivMap } from '../KyivMap';

interface ScreenStatusProps {
  shop: Shop;
  onBack: () => void;
  onReturnHome: () => void;
}

export function ScreenStatus({ shop, onBack, onReturnHome }: ScreenStatusProps) {
  const stages: Array<{ k: string; t: string; done: true | false | 'active' }> = [
    { k: 'Прийнято', t: '14:32', done: true },
    { k: 'Збираємо букет', t: '14:38', done: true },
    { k: "Кур'єр у дорозі", t: '~14:55', done: 'active' },
    { k: 'Доставлено', t: '~15:10', done: false },
  ];
  return (
    <ScreenFrame>
      <TopBar onBack={onBack} title="Замовлення #2871" />
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 130px' }}>
        <div style={{ borderRadius: 22, overflow: 'hidden', height: 200, position: 'relative', marginBottom: 16 }}>
          <KyivMap style="apple" shops={[shop]} selectedId={shop.id} onSelectShop={() => {}} onMapTap={() => {}} />
          <div style={{ position: 'absolute', top: '70%', left: '60%', transform: 'translate(-50%,-100%)' }}>
            <svg width="26" height="34" viewBox="0 0 32 42">
              <path d="M16 0c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26c0-9-7-16-16-16z" fill="#1A1A1F" />
              <circle cx="16" cy="16" r="5" fill="#fff" />
            </svg>
          </div>
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d={`M ${shop.pin.x * 100} ${shop.pin.y * 100} Q 55 60, 60 70`} stroke={ORANGE} strokeWidth="0.8" strokeDasharray="2 1.5" fill="none" />
          </svg>
        </div>

        <div style={{ background: '#fff', borderRadius: 22, padding: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: ORANGE, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            В дорозі · 18 хв
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, margin: '6px 0 4px' }}>
            Кур&apos;єр прямує до вас
          </h1>
          <div style={{ fontSize: 14, color: MUTED }}>Орієнтовний час: 14:55–15:10</div>

          <div style={{ marginTop: 18, position: 'relative' }}>
            {stages.map((st, i) => (
              <div
                key={st.k}
                style={{
                  display: 'flex',
                  gap: 14,
                  paddingBottom: i < stages.length - 1 ? 22 : 0,
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      background: st.done === true ? ORANGE : st.done === 'active' ? '#fff' : '#F0EDE7',
                      border: st.done === 'active' ? `2px solid ${ORANGE}` : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: st.done === 'active' ? `0 0 0 6px ${ORANGE_SOFT}` : 'none',
                    }}
                  >
                    {st.done === true && (
                      <svg width="12" height="12" viewBox="0 0 12 12" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.5 6l2.5 2.5L9.5 3.5" />
                      </svg>
                    )}
                    {st.done === 'active' && <div style={{ width: 8, height: 8, borderRadius: 4, background: ORANGE }} />}
                  </div>
                  {i < stages.length - 1 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 28,
                        bottom: -22,
                        width: 2,
                        left: '50%',
                        marginLeft: -1,
                        background: st.done === true ? ORANGE : '#F0EDE7',
                      }}
                    />
                  )}
                </div>
                <div style={{ flex: 1, paddingTop: 4 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: st.done === false ? MUTED : INK,
                    }}
                  >
                    {st.k}
                  </div>
                  <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{st.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            background: '#fff',
            borderRadius: 22,
            padding: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <ImagePlaceholder bg="linear-gradient(140deg,#FFD0A6,#E89058)" height={48} radius={24} style={{ width: 48 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Андрій · кур&apos;єр</div>
            <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>Електросамокат · 320 м</div>
          </div>
          {(['phone', 'message'] as const).map((ic) => (
            <button
              key={ic}
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                background: ORANGE_SOFT,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {ic === 'phone' ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M3 3h3l1.5 3.5L6 8c1 2 2.5 3.5 4.5 4.5L12 11l3.5 1.5V15h-2A11 11 0 013 5V3z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M2 3h12v9H6l-4 3z" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 36, zIndex: 5 }}>
        <CTA secondary onClick={onReturnHome}>
          Повернутися до карти
        </CTA>
      </div>
    </ScreenFrame>
  );
}
