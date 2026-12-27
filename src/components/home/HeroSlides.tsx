'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Slide = { src: string; alt: string; flip?: boolean };

/** Full screen photographs that cross fade with a slow zoom. */
export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  useEffect(() => { setSeen((old) => (old.has(i) && old.has((i + 1) % slides.length) ? old : new Set([...old, i, (i + 1) % slides.length]))); }, [i, slides.length]);
  useEffect(() => {
    if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <>
      {slides.map((s, n) => !seen.has(n) ? null : (
        <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ${n === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={n !== i}>
          <div className={`absolute inset-0 ${n === i ? 'kenburns' : ''}`}>
            <Image src={s.src} alt={s.alt} fill priority={n === 0} sizes="100vw" className={`object-cover ${s.flip ? '-scale-x-100' : ''}`} />
          </div>
        </div>
      ))}
      <div className="absolute bottom-6 right-[var(--gutter)] z-10 flex gap-2 lg:bottom-8">
        {slides.map((s, n) => (
          <button key={s.src} type="button" onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} aria-pressed={n === i} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-8 bg-sun' : 'w-3 bg-paper/50 hover:bg-paper'}`} />
        ))}
      </div>
    </>
  );
}
