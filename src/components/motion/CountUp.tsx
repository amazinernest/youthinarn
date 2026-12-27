'use client';

import { useEffect, useRef, useState } from 'react';

/** Counts a figure such as "20+" or "1,150" up from zero when it comes into view. */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, '')) : NaN;
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!m || Number.isNaN(target) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    setShown(`${m[1]}0${m[3]}`);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1600);
        const n = Math.round(target * (1 - Math.pow(1 - p, 3)));
        setShown(`${m[1]}${n.toLocaleString('en-US')}${m[3]}`);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref} className={className}>{shown}</span>;
}
