import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { SectionTag } from '@/components/ui/SectionTag';
import { ButtonLink } from '@/components/ui/Button';
import { STRATEGIES, WHAT_WE_DO } from '@/lib/content/site';

export const metadata: Metadata = { title: 'What we do', description: 'Fighting hunger, poverty and climate change by educating, connecting, elevating and supporting young farmers.', alternates: { canonical: '/what-we-do' } };

export default function WhatWeDo() {
  return (
    <>
      <PageHero tag="What we do" crumbs={[{ name: 'What we do', path: '/what-we-do' }]} image="/images/photos/educating.jpg"
        title={<>Fighting hunger, poverty <span className="serif-accent text-signal">and climate change.</span></>}
        intro="Our work rests on four simple verbs. Each one is built around young people and the farmers they work with." />
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x grid gap-24">
          {WHAT_WE_DO.map((w, i) => (
            <article key={w.title} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="media-frame aspect-[4/3]" data-mask-reveal><Image src={w.image} alt="" fill sizes="(min-width:768px) 46vw, 92vw" /></div>
              <div>
                <span className="num text-sm text-emerald" data-reveal>0{i + 1}</span>
                <h2 className="mt-3 text-h2" data-split>{w.title}</h2>
                <p className="mt-6 max-w-lg text-lead text-slate" data-reveal>{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="on-dark section-y bg-ink" data-header-theme="dark">
        <div className="container-x">
          <SectionTag dark>How we deliver</SectionTag>
          <h2 className="mt-6 max-w-[20ch] text-h2 text-white" data-split>Our pathway <span className="serif-accent text-signal">to impact.</span></h2>
          <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {STRATEGIES.map((st, i) => (
              <li key={st.title} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr_1.4fr] md:items-baseline" data-reveal>
                <span className="num text-signal">0{i + 1}</span>
                <h3 className="text-h3 text-white">{st.title}</h3>
                <p className="text-white/75">{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3" data-reveal>
            <ButtonLink href="/projects" variant="signal">See the projects</ButtonLink>
            <ButtonLink href="/get-involved" variant="ghost-dark">Work with us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
