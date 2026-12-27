import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, GraduationCap, Megaphone, Sprout, Users } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Voices } from '@/components/home/Voices';
import { HeroSlides } from '@/components/home/HeroSlides';
import { Reveal } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';
import { getGallery, getLatestPosts, getPartners, getProjects, getSettings, getTeam, getTestimonials } from '@/lib/queries';
import { CHANGE, MISSION, OLD, STRATEGIES, telHref } from '@/lib/content/site';
import { STOCK } from '@/lib/content/stock';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

const STRATEGY_ICONS = [GraduationCap, Sprout, Megaphone, Briefcase, Users];

export default async function Home() {
  const [s, projects, posts, testimonials, partners, team, gallery] = await Promise.all([getSettings(), getProjects(), getLatestPosts(4), getTestimonials(), getPartners(), getTeam(), getGallery()]);
  const ordered = [...projects.filter((p) => p.stage === 'Current'), ...projects.filter((p) => p.stage !== 'Current')];
  const logos = partners.filter((p) => p.logo);
  const people = team.filter((m) => m.photo).slice(0, 4);
  const [lead, ...rest] = posts;
  const words = s.heroTitle.trim().split(' ');
  const cut = Math.max(1, words.length - 2);
  const photos = gallery.filter((g) => g.image);
  const rowA = photos.filter((_, i) => i % 2 === 0).slice(0, 12);
  const rowB = photos.filter((_, i) => i % 2 === 1).slice(0, 12);
  const stats = [
    { v: s.statGroups, k: 'youth groups' },
    { v: s.statCountries, k: 'countries' },
    { v: s.statPartners, k: 'YARN Partners' },
    { v: s.statYouth, k: 'young people' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-night" data-header-theme="dark">
        <HeroSlides slides={[
          { src: STOCK.hero, alt: 'A farmer tending young crops in a green field', flip: true },
          { src: '/images/photos/hero.jpg', alt: 'YARN trainers and farmers preparing a field together' },
          { src: STOCK.planting, alt: 'A woman planting seedlings' },
          { src: '/images/photos/green-jobs.jpg', alt: 'A young woman preparing soil on a model farm' },
        ]} />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/50 to-night/10" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent to-night/30" aria-hidden="true" />
        <div className="container-x relative flex flex-1 flex-col justify-end gap-10 pb-20 pt-40 lg:flex-row lg:items-end lg:justify-between lg:pb-24">
          <div className="max-w-3xl">
            <Reveal as="p" className="pill-note max-w-full">
              <span aria-hidden="true"><Sprout size={13} strokeWidth={2} /></span>
              <span>{OLD.welcome}</span>
            </Reveal>
            <Reveal as="h1" delay={120} className="mt-6 text-display text-paper">
              {words.slice(0, cut).join(' ')} <span className="text-sun">{words.slice(cut).join(' ')}</span>
            </Reveal>
            <Reveal as="p" delay={240} className="mt-6 max-w-xl text-lead text-paper/85">{s.heroIntro}</Reveal>
            <Reveal delay={360} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/about" variant="sun">About Us</ButtonLink>
              <Link href="/contact" className="arrow-link">Contact Us <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </Reveal>
          </div>
          <Reveal delay={480} className="floaty w-fit shrink-0 rounded-[16px] bg-white px-6 py-5 shadow-pop">
            <p className="num text-[2.4rem] font-medium leading-none text-forest"><CountUp value={s.statGroups} /></p>
            <p className="mt-2 text-[0.9rem] text-slate">youth groups across</p>
            <p className="text-[0.9rem] font-semibold text-brand-deep">{s.statCountries} countries</p>
          </Reveal>
        </div>
      </section>

      {/* Partner strip */}
      {logos.length > 0 && (
        <section className="overflow-hidden bg-forest py-7" aria-label="YARN Members and Partners">
          <ul className="marquee gap-4">
            {[...logos, ...logos].map((p, i) => (
              <li key={`${p.id}-${i}`} aria-hidden={i >= logos.length} className="grid h-16 w-40 shrink-0 place-items-center rounded-[10px] bg-white px-4">
                <Image src={mediaUrl(p.logo!)} alt={i < logos.length ? p.name : ''} width={140} height={56} className="max-h-11 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Vision */}
      <section className="section-y relative overflow-hidden bg-paper" data-header-theme="light">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sun/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <div className="container-x relative text-center">
          <Reveal as="p" className="kicker">Our Vision</Reveal>
          <Reveal as="p" delay={100} className="mx-auto mt-8 max-w-6xl font-display text-statement font-semibold text-ink">
            Our vision is a world with an agrifood systems based on agroecology,
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"><Image src="/images/photos/green-jobs.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            food sovereignty,
            <span className="text-brand-deep"> and sustainable land use
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"><Image src="/images/photos/training.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            that bolsters social and environmental justice.</span>
          </Reveal>
        </div>
      </section>

      {/* Mission with a photo collage */}
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative grid h-[30rem] grid-cols-2 gap-4 sm:h-[36rem]">
            <div className="relative overflow-hidden rounded-[24px]"><Image src="/images/photos/local-action.jpg" alt="Farmers at a YARN field session" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>
            <div className="grid gap-4 pt-12">
              <div className="relative overflow-hidden rounded-[24px]"><Image src="/images/photos/seeds.jpg" alt="A farmer receiving seeds" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>
              <div className="relative overflow-hidden rounded-[24px]"><Image src="/images/photos/about-2.jpg" alt="A trainer showing compost to young farmers" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>
            </div>
            <div className="floaty absolute -bottom-6 left-6 rounded-[16px] bg-sun px-5 py-4 shadow-pop">
              <p className="num text-[1.8rem] font-medium leading-none text-ink"><CountUp value={s.statCountries} /></p>
              <p className="mt-1 text-[0.85rem] font-semibold text-ink">countries</p>
            </div>
          </Reveal>
          <div>
            <Reveal as="h2" className="text-h2">Our Mission</Reveal>
            <Reveal as="p" delay={100} className="mt-6 text-lead text-ink/80">{MISSION}</Reveal>
            <Reveal delay={200} className="mt-8 rounded-[20px] border-l-4 border-sun bg-white p-6 shadow-card md:p-7">
              <h3 className="font-sans text-[1.1rem] font-semibold">The Change we seek</h3>
              <p className="mt-2">{CHANGE}</p>
            </Reveal>
            <Reveal delay={300}><ButtonLink href="/about" variant="signal" className="mt-8">About Us</ButtonLink></Reveal>
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="on-dark relative overflow-hidden bg-brand-deep py-16" data-header-theme="dark">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(circle_at_15%_20%,#f6c445_0,transparent_40%),radial-gradient(circle_at_85%_80%,#4da535_0,transparent_45%)]" aria-hidden="true" />
        <dl className="container-x relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((x, i) => (
            <Reveal key={x.k} delay={i * 100} className={`flex flex-col-reverse px-2 text-center ${i ? 'lg:border-l lg:border-paper/20' : ''}`}>
              <dt className="mt-3 text-[0.98rem] text-paper/85">{x.k}</dt>
              <dd className="num text-[clamp(2.6rem,5vw,4rem)] font-medium leading-none text-sun"><CountUp value={x.v} /></dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Pathway to Impact as photo cards */}
      <section className="on-dark section-y overflow-hidden bg-night" data-header-theme="dark">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <Reveal as="p" className="kicker">Our STRATEGIES</Reveal>
            <Reveal as="h2" delay={100} className="mt-4 max-w-2xl text-h2">Our Pathway to Impact</Reveal>
          </div>
          <Reveal delay={200}>
            <p className="text-paper/70">{OLD.strategiesHome}</p>
            <ButtonLink href="/about" variant="sun" className="mt-8">Learn More</ButtonLink>
          </Reveal>
        </div>
        <div className="container-x mt-14">
          <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2">
            {STRATEGIES.map((st, i) => {
              const Icon = STRATEGY_ICONS[i];
              return (
                <Reveal as="li" key={st.title} delay={i * 90} className="group relative h-[30rem] w-[82vw] shrink-0 snap-start overflow-hidden rounded-[24px] sm:w-[23rem]">
                  <Image src={st.image} alt="" fill sizes="368px" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/0 transition-colors duration-500 group-hover:via-night/80" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-sun text-ink"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                    <h3 className="mt-4 font-sans text-[1.25rem] font-semibold leading-snug text-paper">{st.title}</h3>
                    <p className="mt-2 line-clamp-3 text-[0.92rem] leading-relaxed text-paper/75 group-hover:line-clamp-none">{st.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Projects */}
      {ordered.length > 0 && (
        <section className="section-y overflow-hidden bg-paper" data-header-theme="light" aria-labelledby="projects-title">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal as="h2" id="projects-title" className="max-w-xl text-h2">Projects</Reveal>
            <Link href="/projects" className="arrow-link w-fit">Learn More <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
          </div>
          <div className="container-x mt-12">
            <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-4">
              {ordered.map((p, i) => (
                <Reveal as="li" key={p.id} delay={Math.min(i, 4) * 90} className="group relative w-[80vw] shrink-0 snap-start overflow-hidden rounded-[24px] bg-white shadow-card sm:w-[24rem]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="384px" className="object-cover transition-transform duration-700 group-hover:scale-110" />}
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans text-[1.2rem] font-semibold leading-snug"><Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                    <p className="mt-2 line-clamp-3 text-[0.93rem]">{p.summary}</p>
                    <p className="mt-5 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-brand-deep">Learn More <ArrowRight size={15} strokeWidth={2} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Gallery strips */}
      {rowA.length > 3 && (
        <section className="overflow-hidden bg-white py-[clamp(4rem,8vw,7rem)]" data-header-theme="light" aria-labelledby="gallery-title">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal as="h2" id="gallery-title" className="text-h2">Gallery</Reveal>
            <Link href="/gallery" className="arrow-link w-fit">Gallery <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
          </div>
          <div className="mt-12 grid gap-4">
            {[rowA, rowB].map((row, r) => (
              <div key={r} className="overflow-hidden">
                <ul className={`strip ${r ? 'strip-right' : 'strip-left'}`}>
                  {[...row, ...row].map((g, i) => (
                    <li key={`${g.id}-${i}`} aria-hidden={i >= row.length} className="relative h-48 w-72 shrink-0 overflow-hidden rounded-[18px] sm:h-60 sm:w-[22rem]">
                      <Image src={mediaUrl(g.image)} alt={i < row.length ? (g.caption ?? '') : ''} fill sizes="352px" className="object-cover transition-transform duration-700 hover:scale-110" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Team */}
      {people.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal as="h2" className="max-w-xl text-h2">Our Team</Reveal>
              <Link href="/team" className="arrow-link w-fit">Learn More <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {people.map((m, i) => (
                <Reveal as="li" key={m.id} delay={i * 100} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-sand">
                    <Image src={mediaUrl(m.photo!)} alt={m.name} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-sun transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-semibold text-ink">{m.name}</p>
                  <p className="mt-0.5 text-[0.92rem]">{m.role}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-y relative overflow-hidden bg-mint" data-header-theme="light">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sun/30 blur-3xl" aria-hidden="true" />
          <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
            <Reveal className="relative hidden aspect-[4/5] overflow-hidden rounded-[28px] lg:block">
              <Image src={STOCK.grain} alt="" fill sizes="35vw" className="object-cover" />
            </Reveal>
            <div>
              <Reveal as="p" className="kicker">Testimonials</Reveal>
              <Reveal as="h2" delay={100} className="mt-4 max-w-2xl text-h2">Harvesting Smiles, Growing Together</Reveal>
              <Voices items={testimonials.slice(0, 3).map((t) => ({ id: t.id, quote: t.quote, name: t.name, role: t.role }))} />
            </div>
          </div>
        </section>
      )}

      {/* Blog */}
      {lead && (
        <section className="section-y bg-white" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal as="h2" className="max-w-xl text-h2">Our Articles</Reveal>
              <Link href="/blog" className="arrow-link w-fit">Blog <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
              <Reveal as="article" className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-sand">
                  <Image src={lead.coverImage ? mediaUrl(lead.coverImage) : '/images/photos/about.jpg'} alt={lead.coverAlt ?? ''} fill sizes="(min-width:1024px) 55vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-sans text-[1.45rem] font-semibold leading-snug"><Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link></h3>
                <p className="mt-2 line-clamp-2 max-w-2xl">{lead.excerpt}</p>
                <p className="mt-3 text-[0.88rem] font-medium text-brand-deep">{formatDate(lead.publishedAt)}</p>
              </Reveal>
              {rest.length > 0 && (
                <ul className="divide-y divide-rule self-start">
                  {rest.map((p, i) => (
                    <Reveal as="li" key={p.id} delay={i * 100} className="group relative flex gap-5 py-5 first:pt-0">
                      <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[14px] bg-sand sm:w-36">
                        <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/about.jpg'} alt="" fill sizes="144px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div>
                        <h3 className="font-sans text-[1.08rem] font-semibold leading-snug"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                        <p className="mt-2 text-[0.85rem] font-medium text-brand-deep">{formatDate(p.publishedAt)}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Closing */}
      <section className="bg-white pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <Reveal className="relative grid overflow-hidden rounded-[28px] bg-forest lg:grid-cols-2">
            <div className="on-dark relative flex flex-col justify-center px-7 py-14 md:px-14 md:py-20">
              <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sun/20 blur-3xl" aria-hidden="true" />
              <p className="kicker relative">Get Involved</p>
              <h2 className="relative mt-4 max-w-md text-h2">Be Part of the Change</h2>
              <p className="relative mt-6 max-w-md text-paper/80">{OLD.getInvolved}</p>
              <div className="relative mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/get-involved?type=DONATE#form" variant="sun">Donate to Us</ButtonLink>
                <ButtonLink href={telHref(s.phone)} variant="ghost-dark" arrow={false}>{s.phone}</ButtonLink>
              </div>
            </div>
            <div className="relative min-h-80 overflow-hidden">
              <Image src={STOCK.planting} alt="A woman planting seedlings" fill sizes="(min-width:1024px) 45vw, 100vw" className="kenburns object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
