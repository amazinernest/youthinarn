'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function GalleryGrid({ items }: { items: { src: string; caption: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, go]);
  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 xl:columns-4">
        {items.map((it, i) => (
          <li key={it.src + i} className="mb-3 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-[var(--radius-md)] bg-paper-2" aria-label={`Open photo ${i + 1}${it.caption ? `: ${it.caption}` : ''}`}>
              <Image src={it.src} alt={it.caption} width={800} height={600} sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 48vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
              {it.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">{it.caption}</span>}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[200] flex flex-col bg-ink/95 text-white" data-lenis-prevent onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between p-4">
            <span className="num text-sm text-white/70">{open + 1} / {items.length}</span>
            <button type="button" onClick={() => setOpen(null)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label="Close"><X size={20} /></button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={items[open].src} alt={items[open].caption} fill sizes="100vw" className="object-contain" />
            <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous photo"><ChevronLeft /></button>
            <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Next photo"><ChevronRight /></button>
          </div>
          <p className="min-h-14 p-4 text-center text-sm text-white/80">{items[open].caption}</p>
        </div>
      )}
    </>
  );
}
