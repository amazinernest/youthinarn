import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { CHANGE, MISSION, SDGS, THEORY_OF_CHANGE, VISION } from '@/lib/content/site';
import { getSettings, getTeam } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'About us', description: 'Who YARN is: a network of young people, farmers, scientists and activists working for agroecology and landscape restoration.', alternates: { canonical: '/about' } };

export default async function About() {
  const [s, team] = await Promise.all([getSettings(), getTeam()]);
  return (
    <>
      <PageHero kicker="About YARN" crumbs={[{ name: 'About', path: '/about' }]} image="/images/photos/training.jpg" imageAlt="Farmers and young people at a training under the trees"
        title="Growing with heart and earth"
        intro="We are a network of youth and youth led groups, farmers, scientists and activists from the Global South, working for healthy food, healthy soil and a stable climate." />

      <section className="section-y bg-card" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="text-h2">A youth movement for food that heals the land.</h2>
          <div className="grid gap-5 text-lead text-slate">
            <p>YARN started in Ibadan, Nigeria, with a simple belief: young people should not only inherit the food system, they should help design it. Today the network brings together more than {s.statGroups} youth groups in {s.statCountries} countries, mostly in Africa and the Asia Pacific.</p>
            <p>Together we work on agroecology, the right to healthy food, soil health and indigenous seed, and on bringing food and farming in line with the global goals on climate, biodiversity and sustainable development.</p>
            <p>We train young farmers, run local projects, carry out research, and take the voices of smallholder farmers, especially women and youth, into policy debates at home and abroad.</p>
          </div>
        </div>
        <div className="container-x mt-16 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <div className="media-frame aspect-[16/10]"><Image src="/images/photos/local-action.jpg" alt="Farmers and trainers at a YARN field session" fill sizes="(min-width:768px) 58vw, 92vw" /></div>
          <div className="media-frame aspect-[16/10] md:aspect-auto"><Image src="/images/photos/about-2.jpg" alt="A trainer showing compost to young farmers" fill sizes="(min-width:768px) 38vw, 92vw" /></div>
        </div>
      </section>

      <section className="on-dark adire section-y" data-header-theme="dark">
        <div className="container-x">
          <h2 className="max-w-2xl text-h2 text-white">What guides us</h2>
          <dl className="mt-12 grid gap-4 md:grid-cols-3">
            {[{ t: 'Our vision', d: VISION }, { t: 'Our mission', d: MISSION }, { t: 'The change we seek', d: CHANGE }].map((x) => (
              <div key={x.t} className="rounded-[var(--radius-lg)] bg-ink/85 p-8 backdrop-blur-sm">
                <dt className="text-h3 text-maize">{x.t}</dt>
                <dd className="mt-4 text-[1.08rem] leading-relaxed text-white/85">{x.d}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 flex flex-wrap items-center gap-2" aria-label="Sustainable Development Goals we work towards">
            {SDGS.map((g) => <li key={g.n} className="inline-flex items-center gap-2 rounded-full bg-ink/85 py-1.5 pl-1.5 pr-4 text-white"><span className="num grid h-7 w-7 place-items-center rounded-full bg-maize text-[0.8rem] font-semibold text-ink">{g.n}</span>{g.label}</li>)}
          </ul>
        </div>
      </section>

      <section id="theory-of-change" className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="kicker">Theory of change</p>
              <h2 className="mt-3 text-h2">How our work adds up to lasting change</h2>
            </div>
            <p className="text-lead text-slate">We work through inclusive, community led strategies that give young people power, strengthen local food systems and spread sustainable farming. Each step below builds on the one before it.</p>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {THEORY_OF_CHANGE.map((x, i) => (
              <li key={x.title} className="relative rounded-[var(--radius-lg)] bg-card p-7 ring-1 ring-rule">
                <span className="num grid h-10 w-10 place-items-center rounded-full bg-navy font-semibold text-white">{i + 1}</span>
                <h3 className="mt-6 text-[1.3rem] font-semibold tracking-[-0.015em]">{x.title}</h3>
                <p className="mt-3 text-slate">{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {team.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-card" data-header-theme="light">
          <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-h3">The people who keep the network growing</h2>
              <div className="mt-6 flex -space-x-3">
                {team.slice(0, 8).map((m) => m.photo && <span key={m.id} className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-card"><Image src={mediaUrl(m.photo)} alt={m.name} fill sizes="56px" className="object-cover" /></span>)}
              </div>
            </div>
            <Link href="/team" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline hover:underline-offset-4">Meet the team <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      )}
    </>
  );
}
