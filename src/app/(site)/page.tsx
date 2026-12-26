import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, MapPin, Quote } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Faq } from '@/components/home/Faq';
import { getGallery, getLatestPosts, getPartners, getProjects, getSettings, getTeam, getTestimonials } from '@/lib/queries';
import { FAQS, MISSION, STRATEGIES, VISION, WHAT_WE_DO, telHref } from '@/lib/content/site';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

export default async function Home() {
  const [s, projects, posts, testimonials, gallery, partners, team] = await Promise.all([getSettings(), getProjects(), getLatestPosts(4), getTestimonials(), getGallery(), getPartners(), getTeam()]);
  const current = projects.filter((p) => p.stage === 'Current');
  const featured = current[0] ?? projects[0];
  const campaign = current.slice(0, 3);
  const logos = partners.filter((p) => p.logo);
  const words = s.heroTitle.split(' ');
  const cut = Math.max(1, Math.ceil(words.length / 2) - 1);
  const stats = [
    { v: s.statGroups, k: 'Youth groups in the network' },
    { v: s.statCountries, k: 'Countries reached' },
    { v: s.statYouth, k: 'Young people in training' },
    { v: s.statPartners, k: 'Member organisations' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-ink" data-header-theme="dark">
        <Image src="/images/photos/hero.jpg" alt="YARN trainers and farmers preparing a field together" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" aria-hidden="true" />
        <div className="container-x relative flex flex-1 flex-col justify-center pb-10 pt-40">
          <h1 className="max-w-[17ch] text-display text-white">
            {words.slice(0, cut).join(' ')} <span className="text-brand">{words.slice(cut).join(' ')}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lead text-white/80">{s.heroIntro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/about" variant="white">About YARN</ButtonLink>
            <ButtonLink href="/get-involved?type=VOLUNTEER#form" variant="ghost-dark">Join as a volunteer</ButtonLink>
          </div>
          <div className="mt-auto grid gap-8 pt-16 lg:grid-cols-[1fr_auto] lg:items-end">
            {team.length > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {team.slice(0, 4).map((m) => m.photo && <span key={m.id} className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-ink"><Image src={mediaUrl(m.photo)} alt="" fill sizes="48px" className="object-cover" /></span>)}
                </div>
                <p className="text-white/80">Led by young people, trusted by <strong className="text-white">{s.statGroups} youth groups</strong></p>
              </div>
            )}
            {featured && (
              <Link href={`/projects/${featured.slug}`} className="group flex max-w-xl gap-4 rounded-[var(--radius-lg)] bg-ink/55 p-3 ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-ink/70">
                <span className="relative aspect-[4/3] w-40 shrink-0 overflow-hidden rounded-[var(--radius-md)] sm:w-48">
                  {featured.coverImage && <Image src={mediaUrl(featured.coverImage)} alt="" fill sizes="192px" className="object-cover" />}
                </span>
                <span className="flex flex-col py-1 pr-2">
                  <span className="text-[1.25rem] font-semibold leading-snug text-white">{featured.title}</span>
                  <span className="mt-1.5 line-clamp-2 text-[0.92rem] text-white/70">{featured.summary}</span>
                  <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[0.9rem] font-semibold text-white">View project <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" aria-hidden="true" /></span>
                </span>
              </Link>
            )}
          </div>
        </div>
        <div className="relative border-t border-white/12">
          <div className="container-x flex flex-col gap-2 py-5 text-[0.95rem] text-white/80 md:flex-row md:items-center md:justify-between">
            <a href={`mailto:${s.email}`} className="hover:text-white">{s.email}</a>
            <span className="hidden lg:inline">{s.address.split(',').slice(-3).join(',').trim()}</span>
            <a href={telHref(s.phone)} className="num hover:text-white">{s.phone}</a>
          </div>
        </div>
      </section>

      {/* Statement and figures */}
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x">
          <p className="mx-auto max-w-5xl text-center text-statement font-semibold text-ink">
            We help young people grow food that heals the land
            <span className="relative mx-2 inline-block h-[0.95em] w-[2.6em] translate-y-[0.12em] overflow-hidden rounded-full align-baseline"><Image src="/images/photos/green-jobs.jpg" alt="" fill sizes="120px" className="object-cover" /></span>
            by training farmers, building model farms and carrying community voices
            <span className="relative mx-2 inline-block h-[0.95em] w-[2.6em] translate-y-[0.12em] overflow-hidden rounded-full align-baseline"><Image src="/images/photos/dialogue.jpg" alt="" fill sizes="120px" className="object-cover" /></span>
            into the rooms where policy is made.
          </p>
          <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((x) => (
              <div key={x.k} className="flex flex-col-reverse rounded-[var(--radius-lg)] bg-paper px-6 py-8 text-center">
                <dt className="mt-3 text-[0.95rem]">{x.k}</dt>
                <dd className="num text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-none text-ink">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our story */}
      <section className="textured section-y" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="kicker">Our story</p>
              <h2 className="mt-5 text-h2">The mission of our network</h2>
            </div>
            <div className="lg:pt-12">
              <p className="text-lead">{MISSION} {VISION}</p>
              <ButtonLink href="/about" variant="signal" className="mt-8">More about us</ButtonLink>
            </div>
          </div>
          <div className="relative mt-14 aspect-[16/8] overflow-hidden rounded-[var(--radius-xl)] bg-paper-2">
            <Image src="/images/photos/local-action.jpg" alt="Farmers and trainers at a YARN field session in Oyo State" fill sizes="(min-width:1300px) 1300px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      {campaign.length > 0 && (
        <section className="textured section-y border-t border-rule" data-header-theme="light">
          <div className="container-x">
            <div className="text-center">
              <p className="kicker">Featured projects</p>
              <h2 className="mx-auto mt-5 max-w-xl text-h2">Where your support makes a difference</h2>
            </div>
            <ul className="mt-14 grid gap-6">
              {campaign.map((p) => (
                <li key={p.id} className="grid gap-6 rounded-[var(--radius-xl)] bg-white p-6 ring-1 ring-rule md:grid-cols-[1.6fr_1fr] md:p-8">
                  <div className="flex flex-col">
                    {p.location && <p className="flex items-center gap-1.5 text-[0.92rem]"><MapPin size={15} className="text-brand" aria-hidden="true" /> {p.location}</p>}
                    <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight">{p.title}</h3>
                    <p className="mt-3 max-w-2xl">{p.summary}</p>
                    {p.highlight && (
                      <div className="mt-6 max-w-2xl rounded-[var(--radius-md)] bg-brand-soft px-4 py-3">
                        <p className="font-semibold text-ink">{p.highlight}</p>
                        {p.partners && <p className="text-[0.9rem]">{p.partners}</p>}
                      </div>
                    )}
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <ButtonLink href="/get-involved?type=DONATE#form" variant="signal">Support this project</ButtonLink>
                      <ButtonLink href={`/projects/${p.slug}`} variant="light">View details</ButtonLink>
                    </div>
                  </div>
                  <div className="relative min-h-60 overflow-hidden rounded-[var(--radius-lg)] bg-paper-2">
                    {p.coverImage && <Image src={mediaUrl(p.coverImage)} alt="" fill sizes="(min-width:768px) 36vw, 92vw" className="object-cover" />}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* What we do, dark */}
      <section className="on-dark section-y bg-ink" data-header-theme="dark">
        <div className="container-x">
          <div className="grid gap-6 border-y border-white/10 py-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
            <p className="kicker kicker-dark w-fit">What we do</p>
            <h2 className="max-w-xl text-h2">Rooted in communities, guided by science</h2>
            <ButtonLink href="/what-we-do" variant="signal" className="w-fit">See our work</ButtonLink>
          </div>
          <div className="grid lg:grid-cols-2">
            <div className="border-white/10 py-10 lg:border-r lg:pr-12">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[var(--radius-lg)]">
                <Image src="/images/photos/training.jpg" alt="A YARN training session under the trees" fill sizes="(min-width:1024px) 40vw, 92vw" className="object-cover" />
              </div>
            </div>
            <ul className="divide-y divide-white/10 lg:pl-12">
              {WHAT_WE_DO.map((w) => (
                <li key={w.title} className="flex gap-5 py-8">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[var(--radius-md)] bg-white/[0.06] text-brand"><BadgeCheck size={28} aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-[1.35rem] font-semibold">{w.title}</h3>
                    <p className="mt-2 text-white/65">{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pathway to impact */}
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-xl)] bg-paper-2">
            <Image src="/images/photos/green-jobs.jpg" alt="A young woman preparing soil on a model farm" fill sizes="(min-width:1024px) 40vw, 92vw" className="object-cover" />
          </div>
          <div>
            <p className="kicker">Pathway to impact</p>
            <h2 className="mt-5 text-h2">Five ways we turn learning into harvests and policy</h2>
            <ul className="mt-10 divide-y divide-dashed divide-rule">
              {STRATEGIES.map((st, i) => (
                <li key={st.title} className="flex gap-4 py-5">
                  <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${['bg-brand', 'bg-ink', 'bg-brand-deep', 'bg-slate', 'bg-mist'][i]}`} aria-hidden="true" />
                  <div>
                    <h3 className="text-[1.15rem] font-semibold">{st.title}</h3>
                    <p className="mt-1">{st.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-y bg-white" data-header-theme="light">
          <div className="container-x">
            <div className="text-center">
              <p className="kicker">Testimonials</p>
              <h2 className="mx-auto mt-5 max-w-md text-h2">Stories that inspire action</h2>
            </div>
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.id} className="flex flex-col rounded-[var(--radius-lg)] bg-paper p-7">
                  <Quote size={34} className="fill-brand/30 text-brand" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <div className="mt-8 flex items-center gap-3">
                    {t.photo ? <span className="relative h-12 w-12 overflow-hidden rounded-full"><Image src={mediaUrl(t.photo)} alt="" fill sizes="48px" className="object-cover" /></span> : <span className="grid h-12 w-12 place-items-center rounded-full bg-ink font-semibold text-brand" aria-hidden="true">{t.name[0]}</span>}
                    <span><span className="block font-semibold text-ink">{t.name}</span>{t.role && <span className="block text-[0.92rem]">{t.role}</span>}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length >= 4 && (
        <section className="textured section-y" data-header-theme="light">
          <div className="container-x">
            <div className="text-center">
              <p className="kicker">Gallery</p>
              <h2 className="mx-auto mt-5 max-w-xl text-h2">Moments from the field</h2>
            </div>
            <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
              {gallery.slice(0, 8).map((g, i) => (
                <li key={g.id} className={`relative overflow-hidden rounded-[var(--radius-lg)] bg-paper-2 ${i === 0 || i === 5 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`}>
                  <Image src={mediaUrl(g.image)} alt={g.caption ?? ''} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center"><ButtonLink href="/gallery" variant="light">Open the gallery</ButtonLink></div>
          </div>
        </section>
      )}

      {/* Blog */}
      {posts.length > 0 && (
        <section className="section-y bg-white" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="kicker">Latest blog</p>
                <h2 className="mt-5 text-h2">Insights from the field</h2>
              </div>
              <ButtonLink href="/blog" variant="light" className="w-fit">View all posts</ButtonLink>
            </div>
            <ul className="mt-12 grid gap-5 lg:grid-cols-2">
              {posts.map((p) => (
                <li key={p.id} className="group relative flex gap-5 rounded-[var(--radius-lg)] bg-paper p-4">
                  <span className="relative aspect-[4/4.6] w-36 shrink-0 overflow-hidden rounded-[var(--radius-md)] sm:w-44">
                    <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/about.jpg'} alt="" fill sizes="176px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-col py-2">
                    <span className="text-[0.9rem]">{formatDate(p.publishedAt)}</span>
                    <h3 className="mt-2 text-[1.2rem] font-semibold leading-snug"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                    <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.9rem] font-semibold text-ink">Read more <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" aria-hidden="true" /></span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Partners */}
      {logos.length > 0 && (
        <section className="border-t border-rule bg-white py-14" data-header-theme="light" aria-labelledby="partners-title">
          <div className="container-x">
            <h2 id="partners-title" className="text-center text-[1.05rem] font-medium text-slate">Working alongside members, partners and funders</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {logos.slice(0, 12).map((p) => (
                <li key={p.id} className="grid h-24 place-items-center rounded-[var(--radius-md)] bg-paper px-4">
                  <Image src={mediaUrl(p.logo!)} alt={p.name} width={160} height={70} className="max-h-14 w-auto object-contain mix-blend-multiply" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="textured py-16" data-header-theme="light">
        <div className="container-x">
          <div className="grid gap-10 rounded-[var(--radius-xl)] bg-white px-6 py-12 md:px-14 md:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <p className="kicker">FAQ</p>
              <h2 className="mt-5 text-h2">Frequently asked questions</h2>
              <p className="mt-5">Still have a question? <Link href="/contact" className="link-u font-semibold text-ink">Send us a message</Link>.</p>
            </div>
            <Faq items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
