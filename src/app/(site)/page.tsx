import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, GraduationCap, Megaphone, Sprout, Users } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Voices } from '@/components/home/Voices';
import { getLatestPosts, getPartners, getProjects, getSettings, getTeam, getTestimonials } from '@/lib/queries';
import { CHANGE, MISSION, OLD, STRATEGIES, telHref } from '@/lib/content/site';
import { STOCK } from '@/lib/content/stock';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

const STRATEGY_ICONS = [GraduationCap, Sprout, Megaphone, Briefcase, Users];

export default async function Home() {
  const [s, projects, posts, testimonials, partners, team] = await Promise.all([getSettings(), getProjects(), getLatestPosts(4), getTestimonials(), getPartners(), getTeam()]);
  const ordered = [...projects.filter((p) => p.stage === 'Current'), ...projects.filter((p) => p.stage !== 'Current')];
  const logos = partners.filter((p) => p.logo);
  const people = team.filter((m) => m.photo).slice(0, 4);
  const [lead, ...rest] = posts;
  const words = s.heroTitle.trim().split(' ');
  const cut = Math.max(1, words.length - 2);

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-night" data-header-theme="dark">
        <Image src={STOCK.hero} alt="A farmer tending young crops in a green field" fill priority sizes="100vw" className="-scale-x-100 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/45 to-night/5" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent to-night/30" aria-hidden="true" />
        <div className="container-x relative flex flex-1 flex-col justify-end gap-10 pb-14 pt-40 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <div className="max-w-3xl">
            <p className="pill-note max-w-full">
              <span aria-hidden="true"><Sprout size={13} strokeWidth={2} /></span>
              <span>{OLD.welcome}</span>
            </p>
            <h1 className="mt-6 text-display text-paper">
              {words.slice(0, cut).join(' ')} <span className="text-brand">{words.slice(cut).join(' ')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lead text-paper/80">{s.heroIntro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/about" variant="signal">About Us</ButtonLink>
              <Link href="/contact" className="arrow-link">Contact Us <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="w-fit shrink-0 rounded-[12px] bg-white px-6 py-5 shadow-pop">
            <p className="num text-[2.1rem] font-medium leading-none text-ink">{s.statGroups}</p>
            <p className="mt-2 text-[0.88rem] text-slate">youth groups across</p>
            <p className="text-[0.88rem] font-medium text-brand-deep">{s.statCountries} countries</p>
          </div>
        </div>
      </section>

      {/* Partner strip */}
      {logos.length > 0 && (
        <section className="overflow-hidden border-t border-white/5 bg-night py-8" aria-label="YARN Members and Partners">
          <ul className="marquee gap-4">
            {[...logos, ...logos].map((p, i) => (
              <li key={`${p.id}-${i}`} aria-hidden={i >= logos.length} className="grid h-16 w-40 shrink-0 place-items-center rounded-[8px] bg-paper px-4">
                <Image src={mediaUrl(p.logo!)} alt={i < logos.length ? p.name : ''} width={140} height={56} className="max-h-11 w-auto object-contain mix-blend-multiply" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Vision */}
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x text-center">
          <p className="kicker">Our Vision</p>
          <p className="mx-auto mt-8 max-w-6xl font-display text-statement font-semibold text-ink">
            Our vision is a world with an agrifood systems based on agroecology,
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-[0.18em] align-baseline"><Image src="/images/photos/green-jobs.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            food sovereignty,
            <span className="text-slate/80"> and sustainable land use
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-[0.18em] align-baseline"><Image src="/images/photos/training.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            that bolsters social and environmental justice.</span>
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <div className="on-dark relative overflow-hidden rounded-[var(--radius-xl)] bg-night">
            <Image src={STOCK.soil} alt="" fill sizes="(min-width:1440px) 1300px, 100vw" className="scale-105 object-cover opacity-60 blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-night/80" aria-hidden="true" />
            <div className="relative px-6 pb-8 pt-16 md:px-14 md:pb-14 md:pt-24">
              <h2 className="text-h2 text-paper">Our Mission</h2>
              <p className="mt-6 max-w-4xl text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed text-paper/85">{MISSION}</p>
              <div className="mt-16 max-w-3xl rounded-[12px] bg-night/45 p-6 ring-1 ring-paper/15 backdrop-blur-md md:mt-28 md:p-8">
                <h3 className="font-sans text-[1.1rem] font-semibold text-paper">The Change we seek</h3>
                <p className="mt-3 leading-relaxed text-paper/75">{CHANGE}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      {ordered.length > 0 && (
        <section className="overflow-hidden bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light" aria-labelledby="projects-title">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="projects-title" className="max-w-xl text-h2">Projects</h2>
            <Link href="/projects" className="arrow-link w-fit">Learn More <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
          </div>
          <div className="container-x mt-12">
            <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2">
              {ordered.map((p) => (
                <li key={p.id} className="group relative w-[78vw] shrink-0 snap-start rounded-[16px] bg-sand p-3 sm:w-[22rem]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-stone">
                    {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="352px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
                  </div>
                  <div className="px-2 pb-3 pt-5">
                    <h3 className="text-[1.3rem] leading-snug"><Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                    <p className="mt-1.5 line-clamp-3 text-[0.92rem]">{p.summary}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink">Learn More <ArrowRight size={15} strokeWidth={1.8} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Pathway, dark */}
      <section className="on-dark section-y bg-night" data-header-theme="dark">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="kicker">Our STRATEGIES</p>
              <h2 className="mt-4 max-w-2xl text-h2">Our Pathway to Impact</h2>
            </div>
            <div>
              <p className="text-paper/70">{OLD.strategiesHome}</p>
              <ButtonLink href="/about" variant="signal" className="mt-8">Learn More</ButtonLink>
            </div>
          </div>
          <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[16px] md:aspect-[21/8]">
            <Image src="/images/photos/hero.jpg" alt="YARN trainers and farmers preparing a field together" fill sizes="(min-width:1440px) 1300px, 100vw" className="object-cover" />
          </div>
          <ul className="mt-14 grid gap-10 border-t border-paper/15 pt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
            {STRATEGIES.map((st, i) => {
              const Icon = STRATEGY_ICONS[i];
              return (
                <li key={st.title}>
                  <Icon size={20} strokeWidth={1.6} className="text-brand" aria-hidden="true" />
                  <h3 className="mt-4 font-sans text-[1.05rem] font-semibold text-paper">{st.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-paper/60">{st.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Team */}
      {people.length > 0 && (
        <section className="section-y bg-white" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-h2">Our Team</h2>
              <Link href="/team" className="arrow-link w-fit">Learn More <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
              {people.map((m) => (
                <li key={m.id}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-sand">
                    <Image src={mediaUrl(m.photo!)} alt={m.name} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
                  </div>
                  <p className="mt-4 font-semibold text-ink">{m.name}</p>
                  <p className="mt-0.5 text-[0.92rem]">{m.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <p className="kicker">Testimonials</p>
            <h2 className="mt-4 max-w-2xl text-h2">Harvesting Smiles, Growing Together</h2>
            <Voices items={testimonials.slice(0, 3).map((t) => ({ id: t.id, quote: t.quote, name: t.name, role: t.role }))} />
          </div>
        </section>
      )}

      {/* Blog */}
      {lead && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-h2">Our Articles</h2>
              <Link href="/blog" className="arrow-link w-fit">Blog <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
              <article className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-sand">
                  <Image src={lead.coverImage ? mediaUrl(lead.coverImage) : '/images/photos/about.jpg'} alt={lead.coverAlt ?? ''} fill sizes="(min-width:1024px) 55vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                
                <h3 className="mt-1.5 font-sans text-[1.45rem] font-semibold leading-snug"><Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link></h3>
                <p className="mt-2 line-clamp-2 max-w-2xl">{lead.excerpt}</p>
                <p className="mt-3 text-[0.88rem]">{formatDate(lead.publishedAt)}</p>
              </article>
              {rest.length > 0 && (
                <ul className="divide-y divide-rule self-start">
                  {rest.map((p) => (
                    <li key={p.id} className="group relative flex gap-5 py-5 first:pt-0">
                      <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[8px] bg-sand sm:w-36">
                        <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/about.jpg'} alt="" fill sizes="144px" className="object-cover" />
                      </div>
                      <div>
                                                <h3 className="mt-1 font-sans text-[1.08rem] font-semibold leading-snug"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                        <p className="mt-2 text-[0.85rem]">{formatDate(p.publishedAt)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Closing */}
      <section className="bg-white py-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[var(--radius-xl)] bg-night lg:grid-cols-2">
            <div className="on-dark flex flex-col justify-center px-7 py-14 md:px-14 md:py-20">
              <p className="kicker">Get Involved</p>
              <h2 className="mt-4 max-w-md text-h2">Be Part of the Change</h2>
              <p className="mt-6 max-w-md text-paper/70">{OLD.getInvolved}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/get-involved?type=DONATE#form" variant="signal">Donate to Us</ButtonLink>
                <ButtonLink href={telHref(s.phone)} variant="ghost-dark" arrow={false}>{s.phone}</ButtonLink>
              </div>
            </div>
            <div className="relative min-h-80">
              <Image src={STOCK.planting} alt="A smiling woman planting seedlings" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
