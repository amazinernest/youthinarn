import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { getPublications } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Publications', description: 'Explore research, policy analysis, practical guides and perspectives supporting agroecology, food sovereignty and a just transition toward sustainable food systems.', alternates: { canonical: '/publications' } };

export default async function Publications() {
  const items = await getPublications();
  return (
    <>
      <PageHero kicker="Publications" crumbs={[{ name: 'Publications', path: '/publications' }]} title="Publications & Resources" intro="Explore research, policy analysis, practical guides and perspectives supporting agroecology, food sovereignty and a just transition toward sustainable food systems." />
      <section className="section-y-sm bg-white" data-header-theme="light">
        <div className="container-x">
          {items.length === 0 ? <p>No publications yet.</p> : (
            <ul className="grid gap-4 md:grid-cols-2">
              {items.map((p) => {
                const href = p.file ? mediaUrl(p.file) : p.url;
                return (
                  <li key={p.id} className="group relative flex gap-5 rounded-[16px] bg-paper p-6 transition-colors hover:bg-sand">
                    <span className="grid h-14 w-12 shrink-0 place-items-center rounded-[8px] bg-ink text-paper"><FileText size={22} aria-hidden="true" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.92rem] text-slate"><span className="font-medium text-brand-deep">{p.kind}</span>{p.year ? `, ${p.year}` : ''}</p>
                      <h2 className="mt-1.5 font-sans text-[1.15rem] font-semibold leading-snug">
                        {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{p.title}</a> : p.title}
                      </h2>
                      {p.description && <p className="mt-2 text-[0.9375rem] text-slate">{p.description}</p>}
                      {href && <span className="mt-4 inline-flex items-center gap-1 text-[0.95rem] font-medium text-ink">View publication <ArrowUpRight size={15} aria-hidden="true" /></span>}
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
