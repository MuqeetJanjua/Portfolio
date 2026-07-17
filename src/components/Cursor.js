import React, { useEffect, useRef, useState } from 'react';
import '../styles/Cursor.css';

const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, .projects-filter, .btn';

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rafRef = useRef(0);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(finePointer.matches && !reduceMotion.matches);
    };

    sync();
    finePointer.addEventListener('change', sync);
    reduceMotion.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reduceMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('cursor-custom');
      return undefined;
    }

    document.documentElement.classList.add('cursor-custom');

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target;
      const isInteractive = Boolean(target.closest?.(INTERACTIVE));
      const isTyping = Boolean(target.closest?.('input, textarea, [contenteditable="true"]'));
      setHovering(isInteractive && !isTyping);
      setTyping(isTyping);
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseenter', onEnter);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('cursor-custom');
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const className = [
    'cursor',
    visible ? 'is-visible' : '',
    hovering ? 'is-hover' : '',
    clicking ? 'is-click' : '',
    typing ? 'is-type' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className} aria-hidden="true">
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-cross cursor-cross--h" />
        <span className="cursor-cross cursor-cross--v" />
      </div>
      <div className="cursor-dot" ref={dotRef} />
    </div>
  );
};

export default Cursor;
