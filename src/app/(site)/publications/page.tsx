import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { getPublications } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Publications', description: 'Reports, manuals, research and policy analysis on agroecology and food systems in Africa.', alternates: { canonical: '/publications' } };

export default async function Publications() {
  const items = await getPublications();
  return (
    <>
      <PageHero tag="Publications" crumbs={[{ name: 'Publications', path: '/publications' }]} title={<>Research, manuals <span className="serif-accent text-emerald">and policy briefs.</span></>} intro="Documents we have written, contributed to or rely on in our work. Free to read and share." />
      <section className="section-y-sm bg-paper pt-0" data-header-theme="light">
        <div className="container-x">
          {items.length === 0 ? <p className="text-slate">Publications are coming soon.</p> : (
            <ul className="grid gap-4 md:grid-cols-2">
              {items.map((p) => {
                const href = p.file ? mediaUrl(p.file) : p.url;
                return (
                  <li key={p.id} className="group relative flex gap-5 rounded-sm bg-card p-6 ring-1 ring-rule transition-shadow hover:shadow-card" data-reveal>
                    <span className="grid h-14 w-12 shrink-0 place-items-center rounded-sm bg-emerald/10 text-emerald"><FileText size={22} aria-hidden="true" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap gap-2 text-[0.8125rem] text-slate"><span className="rounded-[3px] bg-paper-2 px-2 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">{p.kind}</span>{p.year}</p>
                      <h2 className="mt-2 text-lg leading-snug tracking-[-0.02em]">
                        {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{p.title}</a> : p.title}
                      </h2>
                      {p.description && <p className="mt-2 text-[0.9375rem] text-slate">{p.description}</p>}
                      {href && <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-emerald">{p.file || /\.pdf/i.test(p.url ?? '') ? 'Open the PDF' : 'Read it'} <ArrowUpRight size={15} aria-hidden="true" /></span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
