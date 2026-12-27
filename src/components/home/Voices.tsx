'use client';

import { useEffect, useState } from 'react';

type T = { id: string; quote: string; name: string; role: string | null };

/** One quote at a time, with a line per speaker that fills while it is shown. */
export function Voices({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || items.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), 8000);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);
  const cur = items[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <blockquote key={cur.id} className="swap-in mt-12 max-w-4xl font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink" aria-live="polite">
        “{cur.quote}”
      </blockquote>
      <ul className="mt-14 grid gap-6 sm:grid-cols-3">
        {items.map((t, n) => (
          <li key={t.id}>
            <button type="button" onClick={() => setI(n)} aria-pressed={n === i} className="group w-full text-left">
              <span className="relative block h-px bg-ink/25">
                <span key={n === i ? `on-${i}` : 'off'} className={`absolute inset-y-[-0.5px] left-0 h-[2px] bg-brand ${n === i ? (paused ? 'w-full' : 'voice-fill') : 'w-0'}`} />
              </span>
              <span className={`mt-4 block text-[0.95rem] font-semibold transition-colors ${n === i ? 'text-ink' : 'text-mist group-hover:text-slate'}`}>{t.name}</span>
              {t.role && <span className={`block text-[0.88rem] ${n === i ? 'text-slate' : 'text-mist'}`}>{t.role}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
