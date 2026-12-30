import React, { useCallback, useRef, useState } from 'react';
import baBefore from './photos/ba-before.jpg';
import baAfter from './photos/ba-after.jpg';

// Drag-to-reveal comparison: «قبل» on the right, «بعد» on the left.
// touch-action: pan-y on the frame keeps vertical page scrolling working on phones;
// only the horizontal drag is captured here.
const clampPct = (n: number) => Math.min(94, Math.max(6, n));

export function BeforeAfter({ compact = false }: { compact?: boolean }) {
  const [pct, setPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const live = useRef(false);

  const place = useCallback((clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width < 1) return;
    setPct(clampPct(((clientX - r.left) / r.width) * 100));
  }, []);

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    live.current = true;
    setDragging(true);
    setTouched(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* no capture support */ }
    place(e.clientX);
  };

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!live.current) return;
    place(e.clientX);
  };

  const stop = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!live.current) return;
    live.current = false;
    setDragging(false);
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already released */ }
  };

  const cancel = () => {
    live.current = false;
    setDragging(false);
  };

  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    setTouched(true);
    setPct((p) => clampPct(p + (e.key === 'ArrowLeft' ? -4 : 4)));
  };

  return (
    <div
      ref={boxRef}
      className={'kapp-ba' + (compact ? ' kapp-ba--strip' : '') + (dragging ? ' is-drag' : '')}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
    >
      <img className="kapp-ba-img" src={baAfter} alt="بعد التشطيب — تصور تصميمي لصالة مودرن" draggable={false} />
      <img
        className="kapp-ba-img"
        src={baBefore}
        alt="قبل التشطيب — شقة على الطوب الأحمر"
        draggable={false}
        style={{ clipPath: `inset(0 0 0 ${pct}%)`, WebkitClipPath: `inset(0 0 0 ${pct}%)` }}
      />
      <span className="kapp-ba-tag" style={{ right: 10 }}>قبل</span>
      <span className="kapp-ba-tag" style={{ left: 10 }}>بعد</span>
      <div className="kapp-ba-line" style={{ left: `${pct}%` }} aria-hidden="true" />
      <div
        className="kapp-ba-grip"
        style={{ left: `${pct}%` }}
        role="slider"
        tabIndex={0}
        aria-label="اسحب للمقارنة بين قبل وبعد"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        onKeyDown={key}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6-4 6 4 6" />
          <path d="m15 6 4 6-4 6" />
        </svg>
      </div>
      <span className={'kapp-ba-hint' + (touched ? ' is-hidden' : '')}>اسحب للمقارنة</span>
    </div>
  );
}
