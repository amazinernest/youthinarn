import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { Prose } from '@/components/site/Prose';
import { ButtonLink } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { getProject, getProjects } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return { title: 'Project not found' };
  return { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { images: p.coverImage ? [mediaUrl(p.coverImage)] : undefined } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const others = (await getProjects()).filter((x) => x.id !== p.id).slice(0, 3);
  const facts = [['Status', p.stage === 'Current' ? 'Current project' : 'Past project'], ['Where', p.location], ['When', p.period], ['Partners', p.partners], ['Target', p.highlight]].filter(([, v]) => v) as [string, string][];
  return (
    <>
      <PageHero tag={p.stage === 'Current' ? 'Current project' : 'Past project'} crumbs={[{ name: 'Projects', path: '/projects' }, { name: p.title, path: `/projects/${p.slug}` }]} image={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/local-action.jpg'} title={p.title} intro={p.tagline || p.summary} />
      <section className="section-y-sm bg-paper" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div className="max-w-3xl">
            {p.tagline && <p className="mb-10 text-lead text-slate">{p.summary}</p>}
            <Prose body={p.body} />
          </div>
          <aside className="h-fit rounded-sm bg-card p-6 ring-1 ring-rule lg:sticky lg:top-28">
            <dl className="divide-y divide-rule">
              {facts.map(([k, v]) => <div key={k} className="py-3"><dt className="kicker">{k}</dt><dd className="mt-1">{v}</dd></div>)}
            </dl>
            <div className="mt-6 grid gap-2">
              <ButtonLink href="/get-involved" variant="signal" className="w-full">Support this work</ButtonLink>
              <Link href="/projects" className="mt-2 inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><ArrowLeft size={15} /> All projects</Link>
            </div>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-paper" data-header-theme="light">
          <div className="container-x">
            <h2 className="text-h3">More projects</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">{others.map((o) => <ProjectCard key={o.id} p={o} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
