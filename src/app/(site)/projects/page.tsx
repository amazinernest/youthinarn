import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { SectionTag } from '@/components/ui/SectionTag';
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
      <PageHero tag="Projects" crumbs={[{ name: 'Projects', path: '/projects' }]} image="/images/photos/local-action.jpg"
        title={<>From model farms <span className="serif-accent text-signal">to policy rooms.</span></>}
        intro="Every project starts with a real need in a real community. Here is what we are working on now, and what came before." />
      {current.length > 0 && (
        <section className="section-y-sm bg-paper" data-header-theme="light">
          <div className="container-x">
            <SectionTag>Current projects</SectionTag>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{current.map((p) => <ProjectCard key={p.id} p={p} large />)}</div>
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-paper" data-header-theme="light">
          <div className="container-x">
            <SectionTag>Past projects</SectionTag>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{past.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
      {all.length === 0 && <section className="section-y-sm bg-paper"><p className="container-x text-slate">Projects are coming soon.</p></section>}
    </>
  );
}
