import React, { useEffect, useRef } from 'react';

// Dot + trailing ring, only for mouse users who have not asked for reduced motion.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const ok = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!ok.matches) return undefined;

    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;

    const follow = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
    };

    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!root.classList.contains('has-cursor')) {
        rx = x;
        ry = y;
        root.classList.add('has-cursor');
      }
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const target = e.target instanceof Element ? e.target : null;
      root.classList.toggle('cursor-link', !!target?.closest('a, button'));
      root.classList.toggle('cursor-text', !!target?.closest('input, textarea'));
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const leave = () => root.classList.remove('has-cursor');

    window.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      root.removeEventListener('mouseleave', leave);
      cancelAnimationFrame(frame);
      root.classList.remove('has-cursor', 'cursor-link', 'cursor-text');
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
