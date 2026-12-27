import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Prose } from '@/components/site/Prose';
import { ButtonLink } from '@/components/ui/Button';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { JsonLd, breadcrumbLd } from '@/components/site/JsonLd';
import { getProject, getProjects } from '@/lib/queries';
import { OLD } from '@/lib/content/site';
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
  return (
    <>
      <section className="on-dark bg-night" data-header-theme="dark">
        <div className="container-x pb-12 pt-40 md:pt-48">
          <Link href="/projects" className="inline-flex items-center gap-2 text-[0.95rem] text-white/70 hover:text-white"><ArrowLeft size={16} /> {p.stage === 'Current' ? 'Projects' : 'Past Projects'}</Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              {p.location && <p className="inline-flex items-center gap-1.5 text-[0.95rem] text-paper/70"><MapPin size={15} aria-hidden="true" />{p.location}</p>}
              <h1 className={`${p.location ? 'mt-5' : ''} text-h1 text-paper`}>{p.title}</h1>
              {p.tagline && <p className="mt-5 text-lead text-paper/75">{p.tagline}</p>}
            </div>
          </div>
          <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-[var(--radius-xl)] bg-ink-2">
            <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/local-action.jpg'} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section-y-sm bg-white" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div className="max-w-[42rem]">
            <Prose body={p.body} />
          </div>
          <aside className="h-fit rounded-[16px] bg-paper p-6 lg:sticky lg:top-28">
            <p className="font-display text-[1.4rem] font-semibold text-ink">Get Involved</p>
            <p className="mt-2">{OLD.getInvolved}</p>
            <ButtonLink href="/get-involved?type=DONATE#form" variant="signal" className="mt-6 w-full">Donate to Us</ButtonLink>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section-y-sm bg-paper" data-header-theme="light">
          <div className="container-x">
            <h2 className="text-h3">Projects</h2>
            <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-3">{others.map((o) => <ProjectCard key={o.id} p={o} />)}</div>
          </div>
        </section>
      )}
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }, { name: p.title, path: `/projects/${p.slug}` }])} />
    </>
  );
}
