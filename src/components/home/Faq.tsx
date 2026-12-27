'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

/** Accordion: one answer open at a time. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="divide-y divide-rule border-b border-rule">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-[1.08rem] font-semibold text-ink">
                <span>{it.q}</span>
                <Plus size={18} strokeWidth={1.8} className={`shrink-0 transition-transform duration-300 ${on ? 'rotate-45' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!on} className="max-w-2xl pb-6 pr-10 leading-relaxed">{it.a}</div>
          </li>
        );
      })}
    </ul>
  );
}
