'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type V = { id: string; name: string; role: string | null; quote: string; photo: string | null };

/** One community voice at a time, large, with previous and next. */
export function Voices({ items }: { items: V[] }) {
  const [i, setI] = useState(0);
  const v = items[i];
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  return (
    <figure className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
      <div aria-live="polite">
        <blockquote key={v.id} className="swap-in serif max-w-4xl text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.25] text-ink">“{v.quote}”</blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          {v.photo ? (
            <span className="relative h-14 w-14 overflow-hidden rounded-full"><Image src={v.photo} alt="" fill sizes="56px" className="object-cover" /></span>
          ) : (
            <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf text-xl font-semibold text-white" aria-hidden="true">{v.name[0]}</span>
          )}
          <span><span className="block text-lg font-semibold">{v.name}</span>{v.role && <span className="block text-slate">{v.role}</span>}</span>
        </figcaption>
      </div>
      {items.length > 1 && (
        <div className="flex items-center gap-3">
          <span className="num mr-2 text-slate">{i + 1} of {items.length}</span>
          <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full ring-1.5 ring-1 ring-ink/25 hover:bg-ink hover:text-white" aria-label="Previous voice"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white hover:bg-navy-3" aria-label="Next voice"><ChevronRight size={20} /></button>
        </div>
      )}
    </figure>
  );
}
