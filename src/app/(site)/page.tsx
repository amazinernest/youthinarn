import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Seed } from '@/components/site/Seed';
import { Pathway } from '@/components/home/Pathway';
import { Voices } from '@/components/home/Voices';
import { getGallery, getLatestPosts, getPartners, getProjects, getSettings, getTestimonials } from '@/lib/queries';
import { CHANGE, MISSION, SDGS, STRATEGIES, VISION } from '@/lib/content/site';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

export default async function Home() {
  const [s, projects, posts, testimonials, gallery, partners] = await Promise.all([getSettings(), getProjects(), getLatestPosts(4), getTestimonials(), getGallery(), getPartners()]);
  const ordered = [...projects.filter((p) => p.stage === 'Current'), ...projects.filter((p) => p.stage !== 'Current')];
  const [lead, ...rest] = ordered;
  const logos = partners.filter((p) => p.logo);
  const mosaic = gallery.slice(0, 5);
  const [firstPost, ...morePosts] = posts;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper" data-header-theme="light">
        <div className="container-x grid gap-12 pb-16 pt-6 md:pt-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10 lg:pb-24">
          <div>
            <h1 className="max-w-[13ch] text-display font-[750] text-ink">{s.heroTitle}</h1>
            <p className="mt-7 max-w-xl text-lead text-slate">{s.heroIntro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/get-involved" variant="signal">Get involved</ButtonLink>
              <ButtonLink href="/projects" variant="light">See our projects</ButtonLink>
            </div>
            <p className="mt-12 flex max-w-xl gap-3 border-t border-rule pt-6 text-[1.02rem] leading-relaxed text-slate">
              <Seed className="mt-1 shrink-0 text-leaf" />
              <span>A network of <strong className="font-semibold text-ink">{s.statGroups} youth groups</strong> in <strong className="font-semibold text-ink">{s.statCountries} countries</strong>, with <strong className="font-semibold text-ink">{s.statYouth} young people</strong> in training and <strong className="font-semibold text-ink">{s.statPartners} member organisations</strong>.</span>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[34rem] lg:mr-0">
            <div className="arch relative aspect-[4/5] w-full">
              <Image src="/images/photos/hero.jpg" alt="YARN trainers and farmers preparing a field together" fill priority sizes="(min-width:1024px) 34rem, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 h-36 w-36 overflow-hidden rounded-full border-[6px] border-paper sm:h-44 sm:w-44 lg:-left-12">
              <Image src="/images/photos/compost.jpg" alt="Black soldier fly larvae turning farm waste into compost" fill sizes="180px" className="object-cover" />
            </div>
            <p className="absolute -bottom-3 right-2 flex items-center gap-1.5 rounded-full bg-card px-3.5 py-2 text-[0.85rem] font-medium shadow-card ring-1 ring-rule">
              <MapPin size={14} className="text-leaf" aria-hidden="true" /> Field training, Oyo State
            </p>
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="section-y border-t border-rule bg-card" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="kicker">Our mission</p>
            <p className="mt-4 text-statement font-[600] text-ink">{MISSION.replace(/^To mobilise/, 'We mobilise')}</p>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Sustainable Development Goals we work towards">
              {SDGS.map((g) => (
                <li key={g.n} className="inline-flex items-center gap-2 rounded-full bg-paper py-1.5 pl-1.5 pr-4 text-[0.95rem]">
                  <span className="num grid h-7 w-7 place-items-center rounded-full bg-navy text-[0.8rem] font-semibold text-white">{g.n}</span>
                  {g.label}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid content-start gap-8">
            <div>
              <dt className="text-h3">Our vision</dt>
              <dd className="mt-3 text-lead text-slate">{VISION}</dd>
            </div>
            <div className="border-t border-rule pt-8">
              <dt className="text-h3">The change we seek</dt>
              <dd className="mt-3 text-lead text-slate">{CHANGE}</dd>
            </div>
            <div><ButtonLink href="/about" variant="ink">About YARN</ButtonLink></div>
          </dl>
        </div>
      </section>

      {/* Pathway to impact, on adire cloth */}
      <section className="on-dark adire section-y" data-header-theme="dark" aria-labelledby="pathway-title">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="kicker">Our pathway to impact</p>
            <h2 id="pathway-title" className="mt-3 text-h2 text-white">Five ways we turn learning into harvests and policy.</h2>
          </div>
          <div className="mt-12 rounded-[var(--radius-xl)] bg-ink/80 p-3 backdrop-blur-sm sm:p-5">
            <Pathway items={STRATEGIES} />
          </div>
        </div>
      </section>

      {/* Projects */}
      {lead && (
        <section className="section-y bg-paper" data-header-theme="light" aria-labelledby="projects-title">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 id="projects-title" className="max-w-xl text-h2">Work happening in the field right now.</h2>
              <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline hover:underline-offset-4">All projects <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
              <article className="group relative">
                <div className="media-frame aspect-[16/11] !rounded-[var(--radius-xl)]">
                  {lead.coverImage && <Image src={mediaUrl(lead.coverImage)} alt="" fill sizes="(min-width:1024px) 50vw, 92vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />}
                </div>
                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem] text-slate">
                  <span className="rounded-full bg-leaf-soft px-3 py-1 font-semibold text-leaf">{lead.stage === 'Current' ? 'Current project' : 'Past project'}</span>
                  {lead.location && <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" />{lead.location}</span>}
                </p>
                <h3 className="mt-4 text-h2"><Link href={`/projects/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link></h3>
                <p className="mt-4 max-w-2xl text-lead text-slate">{lead.summary}</p>
                {lead.highlight && <p className="mt-5 text-lg font-semibold text-navy">{lead.highlight}</p>}
              </article>
              <ul className="grid content-start divide-y divide-rule border-y border-rule">
                {rest.slice(0, 4).map((p) => (
                  <li key={p.id} className="group relative flex gap-5 py-6">
                    <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-paper-2">
                      {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="80px" className="object-cover" />}
                    </span>
                    <span className="min-w-0">
                      <span className="text-[0.9rem] text-slate">{p.stage === 'Current' ? 'Current' : 'Past'}{p.location ? `, ${p.location}` : ''}</span>
                      <h3 className="mt-1 text-[1.25rem] font-semibold leading-snug tracking-[-0.015em] group-hover:text-navy"><Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                      <p className="mt-1 line-clamp-2 text-[0.98rem] text-slate">{p.summary}</p>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Voices */}
      {testimonials.length > 0 && (
        <section className="section-y border-t border-rule bg-leaf-soft/60" data-header-theme="light" aria-labelledby="voices-title">
          <div className="container-x">
            <h2 id="voices-title" className="kicker">Voices from the community</h2>
            <div className="mt-6">
              <Voices items={testimonials.map((t) => ({ id: t.id, name: t.name, role: t.role, quote: t.quote, photo: t.photo ? mediaUrl(t.photo) : null }))} />
            </div>
          </div>
        </section>
      )}

      {/* Gallery mosaic */}
      {mosaic.length >= 5 && (
        <section className="section-y bg-paper" data-header-theme="light" aria-labelledby="field-title">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 id="field-title" className="max-w-lg text-h2">Scenes from trainings, farms and dialogues.</h2>
              <Link href="/gallery" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline hover:underline-offset-4">Open the gallery <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="mt-12 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4">
              {mosaic.map((g, i) => (
                <li key={g.id} className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-paper-2 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                  <Image src={mediaUrl(g.image)} alt={g.caption ?? ''} fill sizes={i === 0 ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 25vw, 50vw'} className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Latest writing */}
      {firstPost && (
        <section className="section-y border-t border-rule bg-card" data-header-theme="light" aria-labelledby="posts-title">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 id="posts-title" className="max-w-xl text-h2">Opinions, open letters and news.</h2>
              <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline hover:underline-offset-4">Read the blog <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
              <article className="group relative">
                <div className="media-frame aspect-[16/10]">
                  <Image src={firstPost.coverImage ? mediaUrl(firstPost.coverImage) : '/images/photos/about.jpg'} alt={firstPost.coverAlt ?? ''} fill sizes="(min-width:1024px) 45vw, 92vw" />
                </div>
                <p className="mt-5 text-[0.95rem] text-slate">{firstPost.category}, {formatDate(firstPost.publishedAt)}</p>
                <h3 className="mt-2 text-h3 group-hover:text-navy"><Link href={`/blog/${firstPost.slug}`} className="after:absolute after:inset-0">{firstPost.title}</Link></h3>
                <p className="serif mt-3 text-[1.15rem] leading-relaxed text-slate">{firstPost.excerpt}</p>
              </article>
              <ul className="grid content-start divide-y divide-rule border-y border-rule">
                {morePosts.map((p) => (
                  <li key={p.id} className="group relative py-6">
                    <p className="text-[0.9rem] text-slate">{p.category}, {formatDate(p.publishedAt)}</p>
                    <h3 className="mt-1.5 text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] group-hover:text-navy"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                    <p className="mt-1.5 line-clamp-2 text-slate">{p.excerpt}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Partners */}
      {logos.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-paper" data-header-theme="light" aria-labelledby="partners-title">
          <div className="container-x">
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
              <h2 id="partners-title" className="text-h3">Working alongside {partners.length} members, partners and funders</h2>
              <Link href="/partners" className="inline-flex items-center gap-2 font-semibold text-navy hover:underline hover:underline-offset-4">Meet them <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {logos.slice(0, 12).map((p) => (
                <li key={p.id} className="grid h-24 place-items-center rounded-[var(--radius-md)] bg-white px-4 ring-1 ring-rule">
                  <Image src={mediaUrl(p.logo!)} alt={p.name} width={160} height={70} className="max-h-16 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
