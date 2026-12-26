import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '@/lib/db/schema';
import { mediaUrl } from '@/lib/media';

export function ProjectCard({ p, large }: { p: Project; large?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm bg-card ring-1 ring-rule" data-reveal>
      <div className={`relative overflow-hidden bg-paper-2 ${large ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="(min-width:1024px) 33vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />}
        <span className={`absolute left-3 top-3 rounded-[3px] px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] ${p.stage === 'Current' ? 'bg-signal text-ink' : 'bg-ink/80 text-white'}`}>{p.stage === 'Current' ? 'Current project' : 'Past project'}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {p.location && <p className="flex items-center gap-1.5 text-[0.8125rem] text-slate"><MapPin size={14} aria-hidden="true" /> {p.location}</p>}
        <h3 className="mt-2 text-[1.35rem] leading-snug tracking-[-0.025em]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-slate">{p.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          {p.highlight ? <span className="font-medium text-emerald">{p.highlight}</span> : <span />}
          <span className="grid h-9 w-9 place-items-center rounded-sm bg-paper transition-colors group-hover:bg-signal"><ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
      </div>
    </article>
  );
}
