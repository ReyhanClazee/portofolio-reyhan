'use client';
// ScrollVelocity ala React Bits (https://reactbits.dev/text-animations/scroll-velocity):
// teks berjalan yang kecepatan/distorsinya mengikuti scroll, halus.
import {useEffect, useRef} from 'react';

export default function ScrollVelocity({text, reverse = false}) {
  const trackRef = useRef(null);
  useEffect(() => {
    let x = 0, vel = 0, lastY = window.scrollY, raf;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      const y = window.scrollY;
      vel += ((y - lastY) * 0.35 - vel) * 0.08;
      lastY = y;
      const dir = reverse ? 1 : -1;
      x += dir * (reduced ? 0.4 : 1.1 + Math.min(Math.abs(vel), 14));
      const w = trackRef.current ? trackRef.current.scrollWidth / 2 : 1200;
      if (x <= -w) x += w; if (x >= 0) x -= w;
      if (trackRef.current) {
        const skew = reduced ? 0 : Math.max(-6, Math.min(6, vel * 0.35));
        trackRef.current.style.transform = `translateX(${x}px) skewX(${skew}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="velocity" aria-hidden="true">
      <div className="velocity-track" ref={trackRef}>
        <span>{text.repeat(3)}</span><span>{text.repeat(3)}</span>
      </div>
    </div>
  );
}
