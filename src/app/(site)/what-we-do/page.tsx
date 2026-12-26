import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { Seed } from '@/components/site/Seed';
import { STRATEGIES, WHAT_WE_DO } from '@/lib/content/site';

export const metadata: Metadata = { title: 'What we do', description: 'Fighting hunger, poverty and climate change by educating, connecting, elevating and supporting young farmers.', alternates: { canonical: '/what-we-do' } };

export default function WhatWeDo() {
  return (
    <>
      <PageHero kicker="What we do" crumbs={[{ name: 'What we do', path: '/what-we-do' }]} image="/images/photos/educating.jpg" imageAlt="Participants at a YARN workshop"
        title="Fighting hunger, poverty and climate change"
        intro="Our work rests on four simple verbs. Each one is built around young people and the farmers they work with." />
      <section className="section-y bg-card" data-header-theme="light">
        <div className="container-x grid gap-20">
          {WHAT_WE_DO.map((w, i) => (
            <article key={w.title} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className={`relative aspect-[4/3] overflow-hidden ${i % 2 ? 'rounded-[var(--radius-xl)]' : 'arch !aspect-[4/4.2] md:max-w-md'}`}><Image src={w.image} alt="" fill sizes="(min-width:768px) 46vw, 92vw" className="object-cover" /></div>
              <div>
                <h2 className="text-h2">{w.title}</h2>
                <p className="mt-6 max-w-lg text-lead text-slate">{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <p className="kicker">How we deliver</p>
          <h2 className="mt-3 max-w-2xl text-h2">Our pathway to impact</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {STRATEGIES.map((st) => (
              <li key={st.title} className="flex gap-4 border-t border-rule pt-6">
                <Seed className="mt-1.5 shrink-0 text-leaf" />
                <div><h3 className="text-[1.3rem] font-semibold tracking-[-0.015em]">{st.title}</h3><p className="mt-2 text-slate">{st.text}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/projects" variant="ink">See the projects</ButtonLink>
            <ButtonLink href="/get-involved" variant="light">Work with us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
