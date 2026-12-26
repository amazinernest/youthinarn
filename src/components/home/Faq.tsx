'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** Accordion: one answer open at a time. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.2rem] font-semibold text-ink">
                <span>{i + 1}. {it.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${on ? 'bg-brand text-ink' : 'bg-paper'}`}><ChevronDown size={18} className={`transition-transform duration-300 ${on ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!on} className="pb-6 pr-14 text-[1.02rem] leading-relaxed">{it.a}</div>
          </li>
        );
      })}
    </ul>
  );
}
