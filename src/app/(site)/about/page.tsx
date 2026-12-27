import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { Voices } from '@/components/home/Voices';
import { CHANGE, MISSION, OLD, STRATEGIES, THEORY_OF_CHANGE, VISION } from '@/lib/content/site';
import { getPartners, getTestimonials } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'About', description: OLD.whoWeAre.split('. ')[0] + '.', alternates: { canonical: '/about' } };

export default async function About() {
  const [testimonials, partners] = await Promise.all([getTestimonials(), getPartners()]);
  const logos = partners.filter((p) => p.logo);
  return (
    <>
      <PageHero crumbs={[{ name: 'About', path: '/about' }]} image="/images/photos/training.jpg" imageAlt="Farmers and young people at a training under the trees" title="About" />

      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="text-h2">Who we are</h2>
          <p className="text-lead">{OLD.whoWeAre}</p>
        </div>
        <div className="container-x mt-16 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <div className="media-frame aspect-[16/10]"><Image src="/images/photos/local-action.jpg" alt="Farmers and trainers at a YARN field session" fill sizes="(min-width:768px) 58vw, 92vw" /></div>
          <div className="media-frame aspect-[16/10] md:aspect-auto"><Image src="/images/photos/about-2.jpg" alt="A trainer showing compost to young farmers" fill sizes="(min-width:768px) 38vw, 92vw" /></div>
        </div>
      </section>

      <section className="on-dark section-y bg-night" data-header-theme="dark">
        <div className="container-x">
          <dl className="grid gap-4 md:grid-cols-3">
            {[{ t: 'Our Vision', d: VISION }, { t: 'Our Mission', d: MISSION }, { t: 'The Change we seek', d: CHANGE }].map((x) => (
              <div key={x.t} className="rounded-[16px] bg-paper/[0.06] p-8 ring-1 ring-paper/10">
                <dt className="font-display text-[1.5rem] font-semibold text-paper">{x.t}</dt>
                <dd className="mt-4 leading-relaxed text-paper/70">{x.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="kicker">Our Process</p>
              <h2 className="mt-4 text-h2">Our Strategies</h2>
            </div>
            <p className="text-lead">{OLD.strategiesAbout}</p>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STRATEGIES.map((st, i) => (
              <li key={st.title} className="rounded-[16px] bg-white p-7 ring-1 ring-rule">
                <span className="tag">{i + 1}</span>
                <h3 className="mt-10 font-sans text-[1.2rem] font-semibold">{st.title}</h3>
                <p className="mt-2">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="theory-of-change" className="section-y bg-white" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="kicker">Theory of Change</p>
            <h2 className="mt-4 text-h2">What we are set to achieve</h2>
          </div>
          <div>
            <ul className="divide-y divide-rule border-y border-rule">
              {THEORY_OF_CHANGE.map((x) => (
                <li key={x.title} className="py-7">
                  <h3 className="font-sans text-[1.15rem] font-semibold">{x.title}</h3>
                  <p className="mt-2">{x.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-lead text-ink">{OLD.success}</p>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <p className="kicker">Testimonials</p>
            <h2 className="mt-4 max-w-2xl text-h2">Real stories from youth transforming food systems.</h2>
            <Voices items={testimonials.slice(0, 3).map((t) => ({ id: t.id, quote: t.quote, name: t.name, role: t.role }))} />
          </div>
        </section>
      )}

      {logos.length > 0 && (
        <section className="section-y-sm bg-white" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="text-h2">Partners and Members</h2>
              <Link href="/partners" className="arrow-link w-fit">YARN Partners <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {logos.map((p) => (
                <li key={p.id} className="grid h-24 place-items-center rounded-[12px] bg-paper px-4">
                  <Image src={mediaUrl(p.logo!)} alt={p.name} width={150} height={64} className="max-h-14 w-auto object-contain mix-blend-multiply" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
