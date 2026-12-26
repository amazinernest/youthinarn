'use client';

import Image from 'next/image';
import { useState } from 'react';

type Item = { title: string; text: string; image: string };

/** The five strategies on adire cloth. Choosing one swaps the photograph. */
export function Pathway({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
      <ul role="tablist" aria-label="Our strategies" aria-orientation="vertical" className="grid content-start gap-2">
        {items.map((it, k) => {
          const on = k === i;
          return (
            <li key={it.title} role="presentation">
              <button
                type="button" role="tab" id={`tab-${k}`} aria-selected={on} aria-controls="pathway-panel"
                onClick={() => setI(k)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setI((k + 1) % items.length); document.getElementById(`tab-${(k + 1) % items.length}`)?.focus(); }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (k - 1 + items.length) % items.length; setI(n); document.getElementById(`tab-${n}`)?.focus(); }
                }}
                tabIndex={on ? 0 : -1}
                className={`w-full rounded-[var(--radius-md)] px-5 py-4 text-left transition-colors ${on ? 'bg-paper text-ink' : 'text-white hover:bg-white/10'}`}
              >
                <span className="block text-[1.2rem] font-semibold tracking-[-0.015em]">{it.title}</span>
                <span className={`mt-1 block text-[0.98rem] leading-relaxed ${on ? 'text-slate' : 'hidden'}`}>{it.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="pathway-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-ink-2 lg:aspect-auto lg:min-h-[30rem]">
        <Image key={cur.image} src={cur.image} alt={cur.title} fill sizes="(min-width:1024px) 45vw, 92vw" className="swap-in object-cover" />
      </div>
    </div>
  );
}
