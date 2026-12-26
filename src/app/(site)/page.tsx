import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { SectionTag } from '@/components/ui/SectionTag';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { PostCard } from '@/components/cards/PostCard';
import { getGallery, getLatestPosts, getPartners, getProjects, getSettings, getTestimonials } from '@/lib/queries';
import { CHANGE, MISSION, SDGS, STRATEGIES, VISION } from '@/lib/content/site';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;

export default async function Home() {
  const [s, projects, posts, testimonials, gallery, partners] = await Promise.all([getSettings(), getProjects(), getLatestPosts(3), getTestimonials(), getGallery(), getPartners()]);
  const featured = [...projects.filter((p) => p.stage === 'Current'), ...projects.filter((p) => p.stage !== 'Current')].slice(0, 3);
  const logos = partners.filter((p) => p.logo);
  const strip = gallery.slice(0, 12);
  const words = s.heroTitle.split(' ');
  const cut = Math.ceil(words.length / 2);
  const stats = [
    { v: s.statGroups, k: 'youth groups in the network' },
    { v: s.statCountries, k: 'countries, mostly in Africa and Asia Pacific' },
    { v: s.statYouth, k: 'young people to be trained in four countries' },
    { v: s.statPartners, k: 'member organisations' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-ink" data-header-theme="dark">
        <Image src="/images/photos/hero.jpg" alt="YARN trainers and farmers preparing a field together" fill priority sizes="100vw" className="object-cover" data-parallax="0.1" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" aria-hidden="true" />
        <div className="container-x relative flex flex-1 flex-col justify-end pb-12 pt-[calc(var(--header-h)+4rem)] md:pb-16">
          <span className="tag tag-dark tag-dot hero-fade w-fit" style={{ ['--d' as string]: '0.05s' }}>Ibadan, Nigeria · Working across Africa and the Global South</span>
          <h1 className="mt-7 max-w-[16ch] text-display text-white">
            <span className="hero-line line-mask"><span>{words.slice(0, cut).join(' ')}</span></span>
            <span className="hero-line line-mask"><span className="serif-accent text-signal">{words.slice(cut).join(' ')}</span></span>
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="hero-fade max-w-xl text-lead text-white/85" style={{ ['--d' as string]: '0.3s' }}>{s.heroIntro}</p>
            <div className="hero-fade flex flex-wrap gap-3" style={{ ['--d' as string]: '0.45s' }}>
              <ButtonLink href="/get-involved" variant="signal" magnetic>Get involved</ButtonLink>
              <ButtonLink href="/projects" variant="ghost-dark">See our projects</ButtonLink>
            </div>
          </div>
          <dl className="hero-fade mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-white/10 ring-1 ring-white/10 lg:grid-cols-4" style={{ ['--d' as string]: '0.6s' }}>
            {stats.map((x) => (
              <div key={x.k} className="bg-ink/55 p-5 backdrop-blur-md md:p-6">
                <dt className="sr-only">{x.k}</dt>
                <dd className="num text-[clamp(2rem,4vw,3rem)] leading-none text-white">{x.v}</dd>
                <dd className="mt-2 text-sm text-white/70">{x.k}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div>
              <SectionTag>Who we are</SectionTag>
              <h2 className="mt-6 text-h2" data-split>Young people growing <span className="serif-accent text-emerald">food, soil and hope.</span></h2>
              <p className="mt-6 max-w-xl text-lead text-slate" data-reveal>YARN is a coalition of youth groups, farmers, scientists and activists. We give young people a platform to create and lead the change towards agroecology and regenerative farming, for food systems that are fair to people and kind to the planet.</p>
              <div className="mt-8 flex flex-wrap gap-2" data-reveal>
                {SDGS.map((g) => <span key={g.n} className="inline-flex items-center gap-2 rounded-sm bg-card px-3 py-2 text-sm ring-1 ring-rule"><span className="num grid h-6 w-6 place-items-center rounded-[3px] bg-emerald text-xs text-white">{g.n}</span>{g.label}</span>)}
              </div>
              <div className="mt-10" data-reveal><ButtonLink href="/about" variant="ink">More about YARN</ButtonLink></div>
            </div>
            <div className="grid gap-4">
              <div className="media-frame aspect-[16/10]" data-mask-reveal>
                <Image src="/images/photos/about.jpg" alt="Community members gathered outdoors for a YARN meeting" fill sizes="(min-width:1024px) 50vw, 92vw" />
              </div>
              <ol className="grid gap-3 sm:grid-cols-3">
                {[{ t: 'Vision', d: VISION }, { t: 'Mission', d: MISSION }, { t: 'The change we seek', d: CHANGE }].map((x, i) => (
                  <li key={x.t} className="rounded-sm bg-card p-5 ring-1 ring-rule" data-reveal>
                    <span className="num text-xs text-emerald">0{i + 1}</span>
                    <h3 className="mt-2 text-lg font-medium tracking-[-0.02em]">{x.t}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{x.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Pathway to impact */}
      <section className="on-dark section-y bg-ink" data-header-theme="dark">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div>
              <SectionTag dark>Our pathway to impact</SectionTag>
              <h2 className="mt-6 text-h2 text-white" data-split>Five ways we turn ideas into <span className="serif-accent text-signal">harvests and policy.</span></h2>
            </div>
            <p className="max-w-md text-white/70 md:justify-self-end" data-reveal>We combine training, grassroots action, advocacy, green jobs and dialogue between generations, so change starts on the farm and reaches the halls where decisions are made.</p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STRATEGIES.map((st, i) => (
              <li key={st.title} className={`group relative overflow-hidden rounded-sm bg-ink-2 ring-1 ring-white/10 ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`} data-reveal>
                <div className={`relative ${i === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[30rem]' : 'aspect-[4/3]'}`}>
                  <Image src={st.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover opacity-80 transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <span className="num text-xs text-signal">0{i + 1}</span>
                    <h3 className={`mt-2 text-white ${i === 0 ? 'text-h3' : 'text-lg font-medium tracking-[-0.02em]'}`}>{st.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed text-white/75 ${i === 0 ? 'max-w-md' : ''}`}>{st.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      {featured.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionTag>Projects</SectionTag>
                <h2 className="mt-6 max-w-[18ch] text-h2" data-split>Work happening <span className="serif-accent text-emerald">in the field.</span></h2>
              </div>
              <div data-reveal><ButtonLink href="/projects" variant="light">All projects</ButtonLink></div>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => <ProjectCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Statement band */}
      <section className="on-dark relative overflow-hidden bg-ink" data-header-theme="dark">
        <Image src="/images/photos/green-jobs.jpg" alt="" fill sizes="100vw" className="object-cover opacity-45" data-parallax="0.15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden="true" />
        <div className="container-x relative section-y">
          <p className="max-w-[24ch] text-statement text-white" data-split>
            The goal is not just to produce more food. <span className="serif-accent text-signal">It is to produce better,</span> for people, planet and prosperity.
          </p>
          <div className="mt-10" data-reveal><ButtonLink href="/what-we-do" variant="ghost-dark">What we do</ButtonLink></div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-y bg-paper-2/60" data-header-theme="light">
          <div className="container-x">
            <SectionTag>Voices from the community</SectionTag>
            <h2 className="mt-6 max-w-[20ch] text-h2" data-split>What farmers and activists <span className="serif-accent text-emerald">tell us.</span></h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <li key={t.id} className="flex flex-col rounded-sm bg-card p-7 ring-1 ring-rule" data-reveal>
                  <Quote size={28} className="text-emerald" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 text-[1.125rem] leading-relaxed tracking-[-0.01em]">{t.quote}</blockquote>
                  <div className="mt-7 flex items-center gap-3 border-t border-rule pt-5">
                    {t.photo ? (
                      <span className="relative h-11 w-11 overflow-hidden rounded-full"><Image src={mediaUrl(t.photo)} alt="" fill sizes="44px" className="object-cover" /></span>
                    ) : (
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald font-medium text-white" aria-hidden="true">{t.name[0]}</span>
                    )}
                    <span><span className="block font-medium">{t.name}</span>{t.role && <span className="block text-sm text-slate">{t.role}</span>}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Gallery strip */}
      {strip.length > 4 && (
        <section className="overflow-hidden bg-paper py-16" data-header-theme="light" aria-labelledby="gallery-strip">
          <div className="container-x mb-8 flex items-end justify-between gap-6">
            <h2 id="gallery-strip" className="text-h3">From the field</h2>
            <Link href="/gallery" className="link-u flex items-center gap-1 text-sm">Open the gallery <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="mask-fade-x">
            <ul className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]" style={{ ['--marquee-duration' as string]: '70s' }}>
              {[...strip, ...strip].map((g, i) => (
                <li key={`${g.id}-${i}`} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-sm bg-paper-2 md:h-72 md:w-[26rem]" aria-hidden={i >= strip.length}>
                  <Image src={mediaUrl(g.image)} alt={g.caption ?? ''} fill sizes="420px" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Latest posts */}
      {posts.length > 0 && (
        <section className="section-y-sm bg-paper" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionTag>Blog and news</SectionTag>
                <h2 className="mt-6 text-h2" data-split>Latest from <span className="serif-accent text-emerald">YARN.</span></h2>
              </div>
              <div data-reveal><ButtonLink href="/blog" variant="light">Read the blog</ButtonLink></div>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <PostCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Partners */}
      {logos.length > 0 && (
        <section className="overflow-hidden border-t border-rule bg-paper py-16" data-header-theme="light" aria-labelledby="partners-strip">
          <div className="container-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 id="partners-strip" className="kicker">Members, partners and funders</h2>
            <Link href="/partners" className="link-u flex items-center gap-1 text-sm">See all {partners.length} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="mask-fade-x mt-8">
            <ul className="flex w-max animate-marquee items-center gap-6" style={{ ['--marquee-duration' as string]: '55s' }}>
              {[...logos, ...logos].map((p, i) => (
                <li key={`${p.id}-${i}`} className="grid h-24 w-48 shrink-0 place-items-center rounded-sm bg-white p-4 ring-1 ring-rule" aria-hidden={i >= logos.length}>
                  <Image src={mediaUrl(p.logo!)} alt={p.name} width={180} height={80} className="max-h-16 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
