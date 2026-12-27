import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { WHAT_WE_DO } from '@/lib/content/site';

export const metadata: Metadata = { title: 'What We Do', description: 'Fighting Hunger, Poverty & Climate: educating, connecting, elevating and supporting.', alternates: { canonical: '/what-we-do' } };

export default function WhatWeDo() {
  return (
    <>
      <PageHero kicker="What We Do" crumbs={[{ name: 'What We Do', path: '/what-we-do' }]} image="/images/photos/educating.jpg" imageAlt="Participants at a YARN workshop" title="Fighting Hunger, Poverty & Climate" />
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x grid gap-20">
          {WHAT_WE_DO.map((w, i) => (
            <article key={w.title} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-sand"><Image src={w.image} alt="" fill sizes="(min-width:768px) 46vw, 92vw" className="object-cover" /></div>
              <div>
                <h2 className="text-h2">{w.title}</h2>
                <p className="mt-6 max-w-lg text-lead">{w.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container-x mt-20 flex flex-wrap gap-3">
          <ButtonLink href="/projects" variant="signal">Projects</ButtonLink>
          <ButtonLink href="/about#theory-of-change" variant="light">Theory of Change</ButtonLink>
        </div>
      </section>
    </>
  );
}
