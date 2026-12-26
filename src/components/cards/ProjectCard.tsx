import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { Project } from '@/lib/db/schema';
import { mediaUrl } from '@/lib/media';

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="media-frame aspect-[4/3]">
        {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="(min-width:1024px) 30vw, 92vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />}
      </div>
      {p.location && <p className="mt-5 flex items-center gap-1.5 text-[0.92rem] text-slate"><MapPin size={15} aria-hidden="true" /> {p.location}</p>}
      <h3 className="mt-2 text-[1.35rem] font-semibold leading-snug tracking-[-0.018em] group-hover:text-navy">
        <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-slate">{p.summary}</p>
      {p.highlight && <p className="mt-auto pt-4 font-semibold text-navy">{p.highlight}</p>}
    </article>
  );
}
