'use client';

import React, { CSSProperties, ReactNode, useRef, useState } from 'react';

export const ORANGE = '#FF7A2E';
export const ORANGE_SOFT = '#FFF1E6';
export const INK = '#1A1A1F';
export const MUTED = '#8C8A87';
export const HAIR = 'rgba(0,0,0,0.06)';
export const SURFACE = '#FFFFFF';
export const BG = '#F7F4EF';

export function Pill({
  children,
  active,
  onClick,
  style,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        border: 'none',
        cursor: 'pointer',
        background: active ? ORANGE : 'transparent',
        color: active ? '#fff' : INK,
        padding: '8px 14px',
        borderRadius: 999,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: -0.1,
        fontFamily: '-apple-system, system-ui',
        whiteSpace: 'nowrap',
        transition: 'background 150ms',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function CTA({
  children,
  onClick,
  secondary,
  style,
}: {
  children: ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  style?: CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        border: 'none',
        cursor: 'pointer',
        width: '100%',
        background: secondary ? '#F0EDE7' : ORANGE,
        color: secondary ? INK : '#fff',
        height: 54,
        borderRadius: 18,
        fontSize: 16,
        fontWeight: 600,
        letterSpacing: -0.2,
        fontFamily: '-apple-system, system-ui',
        boxShadow: secondary ? 'none' : '0 8px 22px rgba(255,122,46,0.32)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function ImagePlaceholder({
  bg,
  label,
  height = 200,
  radius = 22,
  children,
  style,
}: {
  bg: string;
  label?: string;
  height?: number;
  radius?: number;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        height,
        borderRadius: radius,
        background: bg,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {label && (
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 12,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 10,
            color: 'rgba(0,0,0,0.35)',
            letterSpacing: 0.4,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

export function StatusBar({ time = '9:41' }: { time?: string }) {
  return (
    <div
      style={{
        height: 54,
        padding: '0 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 5,
        flexShrink: 0,
        paddingTop: 14,
      }}
    >
      <span
        style={{
          fontFamily: '-apple-system, "SF Pro", system-ui',
          fontWeight: 600,
          fontSize: 16,
          color: INK,
        }}
      >
        {time}
      </span>
      <div style={{ width: 90 }} />
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11">
          <rect x="0" y="6.5" width="3" height="4.5" rx="0.7" fill={INK} />
          <rect x="4.5" y="4.5" width="3" height="6.5" rx="0.7" fill={INK} />
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.7" fill={INK} />
          <rect x="13.5" y="0" width="3" height="11" rx="0.7" fill={INK} />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11">
          <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke={INK} strokeOpacity="0.4" fill="none" />
          <rect x="2" y="2" width="17" height="7" rx="1.5" fill={INK} />
        </svg>
      </div>
    </div>
  );
}

export function HomeIndicator() {
  return (
    <div
      style={{
        height: 28,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: 8,
        flexShrink: 0,
      }}
    >
      <div style={{ width: 124, height: 4.5, borderRadius: 100, background: 'rgba(0,0,0,0.85)' }} />
    </div>
  );
}

export function ScreenFrame({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: BG,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '-apple-system, system-ui, "SF Pro", sans-serif',
        color: INK,
        WebkitFontSmoothing: 'antialiased',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
        {children}
      </div>
      <HomeIndicator />
    </div>
  );
}

export function TopBar({
  onBack,
  title,
  trailing,
}: {
  onBack?: () => void;
  title: string;
  trailing?: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '4px 16px 12px',
        flexShrink: 0,
      }}
    >
      <button
        onClick={onBack}
        style={{
          width: 40,
          height: 40,
          borderRadius: 14,
          border: 'none',
          background: '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 2L3 7l6 5" />
        </svg>
      </button>
      <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
      <div style={{ width: 40 }}>{trailing}</div>
    </div>
  );
}

export function PhotoCarousel({
  images,
  height = 220,
  radius = 22,
  label,
}: {
  images: string[];
  height?: number;
  radius?: number;
  label?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [drag, setDrag] = useState(0);
  const startX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current != null) setDrag(e.clientX - startX.current);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    if (dx < -40 && idx < images.length - 1) setIdx(idx + 1);
    else if (dx > 40 && idx > 0) setIdx(idx - 1);
    startX.current = null;
    setDrag(0);
  };

  const PEEK = 28;
  const cardW = `calc(100% - ${PEEK}px)`;

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        position: 'relative',
        height,
        overflow: 'hidden',
        borderRadius: radius,
        touchAction: 'pan-y',
        cursor: 'grab',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 10,
          height: '100%',
          transform: `translateX(calc(${-idx} * (100% - ${PEEK - 10}px) + ${drag}px))`,
          transition: startX.current == null ? 'transform 350ms cubic-bezier(.2,.7,.3,1)' : 'none',
        }}
      >
        {images.map((bg, i) => (
          <div
            key={i}
            style={{
              flex: `0 0 ${cardW}`,
              height: '100%',
              background: bg,
              borderRadius: radius,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {label && i === idx && (
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 12,
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: 10,
                  color: 'rgba(0,0,0,0.35)',
                  letterSpacing: 0.4,
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 14, left: 14, display: 'flex', gap: 6, zIndex: 2 }}>
        {images.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === idx ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === idx ? '#fff' : 'rgba(255,255,255,0.55)',
              transition: 'width 200ms',
            }}
          />
        ))}
      </div>
    </div>
  );
}
