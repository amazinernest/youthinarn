import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { getProjects } from '@/lib/queries';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Projects', description: 'Current and past YARN projects on agroecology, seeds, climate voices and fair food systems.', alternates: { canonical: '/projects' } };

export default async function Projects() {
  const all = await getProjects();
  const current = all.filter((p) => p.stage === 'Current');
  const past = all.filter((p) => p.stage !== 'Current');
  return (
    <>
      <PageHero kicker="Projects" crumbs={[{ name: 'Projects', path: '/projects' }]} image="/images/photos/local-action.jpg" imageAlt="A YARN field session with farmers"
        title="From model farms to policy rooms"
        intro="Every project starts with a real need in a real community. Here is what we are working on now, and what came before." />
      {current.length > 0 && (
        <section className="section-y bg-card" data-header-theme="light" aria-labelledby="cur">
          <div className="container-x">
            <h2 id="cur" className="text-h2">Current projects</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{current.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light" aria-labelledby="past">
          <div className="container-x">
            <h2 id="past" className="text-h2">Past projects</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{past.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
      {all.length === 0 && <section className="section-y-sm bg-card"><p className="container-x text-slate">Projects will appear here soon.</p></section>}
    </>
  );
}
