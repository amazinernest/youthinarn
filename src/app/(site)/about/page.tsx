import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { SectionTag } from '@/components/ui/SectionTag';
import { ButtonLink } from '@/components/ui/Button';
import { CHANGE, MISSION, SDGS, THEORY_OF_CHANGE, VISION } from '@/lib/content/site';
import { getSettings, getTeam } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'About us', description: 'Who YARN is: a network of young people, farmers, scientists and activists working for agroecology and landscape restoration.', alternates: { canonical: '/about' } };

export default async function About() {
  const [s, team] = await Promise.all([getSettings(), getTeam()]);
  return (
    <>
      <PageHero tag="About YARN" crumbs={[{ name: 'About', path: '/about' }]} image="/images/photos/training.jpg"
        title={<>Growing with heart <span className="serif-accent text-signal">and earth.</span></>}
        intro="We are a network of youth and youth led groups, farmers, scientists and activists from the Global South, working for healthy food, healthy soil and a stable climate." />

      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionTag>Our story</SectionTag>
            <h2 className="mt-6 text-h2" data-split>A youth movement for <span className="serif-accent text-emerald">food that heals.</span></h2>
          </div>
          <div className="grid gap-5 text-lead text-slate" data-reveal>
            <p>YARN started in Ibadan, Nigeria, with a simple belief: young people should not only inherit the food system, they should help design it. Today the network brings together more than {s.statGroups} youth groups in {s.statCountries} countries, mostly in Africa and the Asia Pacific.</p>
            <p>Together we work on agroecology, the right to healthy food, soil health and indigenous seed, and on bringing food and farming in line with the global goals on climate, biodiversity and sustainable development.</p>
            <p>We do this by training young farmers, running local projects, carrying out research, and taking the voices of smallholder farmers, especially women and youth, into policy debates at home and abroad.</p>
          </div>
        </div>
        <div className="container-x mt-16 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="media-frame aspect-[16/10]" data-mask-reveal><Image src="/images/photos/local-action.jpg" alt="Farmers and trainers at a YARN field session" fill sizes="(min-width:768px) 58vw, 92vw" /></div>
          <div className="media-frame aspect-[16/10] md:aspect-auto" data-mask-reveal><Image src="/images/photos/about-2.jpg" alt="A trainer showing compost to young farmers" fill sizes="(min-width:768px) 40vw, 92vw" /></div>
        </div>
      </section>

      <section className="on-dark section-y bg-ink" data-header-theme="dark">
        <div className="container-x">
          <SectionTag dark>What guides us</SectionTag>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm bg-white/10 md:grid-cols-3">
            {[{ t: 'Our vision', d: VISION }, { t: 'Our mission', d: MISSION }, { t: 'The change we seek', d: CHANGE }].map((x, i) => (
              <li key={x.t} className="bg-ink p-8 md:p-10" data-reveal>
                <span className="num text-sm text-signal">0{i + 1}</span>
                <h3 className="mt-4 text-h3 text-white">{x.t}</h3>
                <p className="mt-4 leading-relaxed text-white/75">{x.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3" data-reveal>
            <span className="text-sm text-white/70">Our work supports the Sustainable Development Goals:</span>
            {SDGS.map((g) => <span key={g.n} className="inline-flex items-center gap-2 rounded-sm bg-white/[0.07] px-3 py-2 text-sm text-white ring-1 ring-white/12"><span className="num grid h-6 w-6 place-items-center rounded-[3px] bg-signal text-xs text-ink">{g.n}</span>{g.label}</span>)}
          </div>
        </div>
      </section>

      <section id="theory-of-change" className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <SectionTag>Theory of change</SectionTag>
              <h2 className="mt-6 text-h2" data-split>Why we exist and <span className="serif-accent text-emerald">how change happens.</span></h2>
            </div>
            <p className="text-lead text-slate" data-reveal>We drive change through inclusive, community led strategies that give young people power, strengthen local food systems and spread sustainable farming. The network makes the voices of smallholder farmers, especially youth and women, visible to the people who shape policy.</p>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {THEORY_OF_CHANGE.map((x, i) => (
              <li key={x.title} className="relative rounded-sm bg-card p-7 ring-1 ring-rule" data-reveal>
                <span className="num grid h-10 w-10 place-items-center rounded-sm bg-emerald text-sm text-white">{i + 1}</span>
                <h3 className="mt-6 text-xl tracking-[-0.02em]">{x.title}</h3>
                <p className="mt-3 text-slate">{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {team.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-paper" data-header-theme="light">
          <div className="container-x flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionTag>Our team</SectionTag>
              <h2 className="mt-6 text-h3">The people who keep the network growing.</h2>
              <div className="mt-6 flex -space-x-3">
                {team.slice(0, 8).map((m) => m.photo && <span key={m.id} className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-paper"><Image src={mediaUrl(m.photo)} alt={m.name} fill sizes="56px" className="object-cover" /></span>)}
              </div>
            </div>
            <ButtonLink href="/team" variant="ink">Meet the team</ButtonLink>
          </div>
        </section>
      )}
    </>
  );
}
