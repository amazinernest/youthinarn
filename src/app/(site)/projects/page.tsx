import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { getProjects } from '@/lib/queries';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Projects', description: 'Seeds of Change, Amplifying Climate Voices, Food Without Harm and past YARN projects.', alternates: { canonical: '/projects' } };

export default async function Projects() {
  const all = await getProjects();
  const current = all.filter((p) => p.stage === 'Current');
  const past = all.filter((p) => p.stage !== 'Current');
  return (
    <>
      <PageHero crumbs={[{ name: 'Projects', path: '/projects' }]} image="/images/photos/local-action.jpg" imageAlt="A YARN field session with farmers" title="Projects" />
      {current.length > 0 && (
        <section className="section-y bg-white" data-header-theme="light" aria-labelledby="cur">
          <div className="container-x">
            <h2 id="cur" className="text-h2">Projects</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{current.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light" aria-labelledby="past">
          <div className="container-x">
            <h2 id="past" className="text-h2">Past Projects</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{past.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
      {all.length === 0 && <section className="section-y-sm bg-white"><p className="container-x">No projects yet.</p></section>}
    </>
  );
}
