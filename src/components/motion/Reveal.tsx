'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

/** Fades its content up into place the first time it scrolls into view. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', ...rest }: { children: ReactNode; as?: ElementType; delay?: number; className?: string; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { el.classList.add('is-in'); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ ['--d' as string]: `${delay}ms` }} {...rest}>{children}</Tag>;
}
