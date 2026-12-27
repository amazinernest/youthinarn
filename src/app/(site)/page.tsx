import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, GraduationCap, HandHeart, Megaphone, Phone, Sprout, Users, Handshake, Mail } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Faq } from '@/components/home/Faq';
import { Voices } from '@/components/home/Voices';
import { getLatestPosts, getPartners, getProjects, getSettings, getTeam, getTestimonials } from '@/lib/queries';
import { FAQS, STRATEGIES, telHref } from '@/lib/content/site';
import { STOCK } from '@/lib/content/stock';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

const PILLARS = [
  { t: 'Educate', d: 'Field schools, bootcamps and model farms that teach regenerative farming in local languages.' },
  { t: 'Connect', d: 'Farmers, researchers, officials and seed groups shaping solutions in the same room.' },
  { t: 'Elevate', d: 'Young African voices for food sovereignty in front of policy makers, media and funders.' },
  { t: 'Support', d: 'Seeds, compost inputs and cooperative registration for farmers making the switch.' },
];

const STEPS = [
  { t: 'Tell us who you are', d: 'Send the Get involved form as a volunteer, a youth group or an organisation. It takes a few minutes.', icon: Mail },
  { t: 'Talk with our team', d: 'We reply to learn what you do, where you are based and what you would like to give or gain.', icon: Phone },
  { t: 'Find your place', d: 'Join a training, a local action project or a campaign that fits your skills and your community.', icon: Sprout },
  { t: 'Grow with the network', d: 'Share what you learn, meet young people doing the same work elsewhere, and help shape what comes next.', icon: Users },
];

const STRATEGY_ICONS = [GraduationCap, Sprout, Megaphone, Briefcase, Users];

export default async function Home() {
  const [s, projects, posts, testimonials, partners, team] = await Promise.all([getSettings(), getProjects(), getLatestPosts(4), getTestimonials(), getPartners(), getTeam()]);
  const ordered = [...projects.filter((p) => p.stage === 'Current'), ...projects.filter((p) => p.stage !== 'Current')];
  const logos = partners.filter((p) => p.logo);
  const people = team.filter((m) => m.photo).slice(0, 4);
  const [lead, ...rest] = posts;
  const words = s.heroTitle.trim().split(' ');
  const cut = Math.max(1, words.length - 2);
  const stats = [
    { v: s.statGroups, k: 'Youth groups in the network' },
    { v: s.statCountries, k: 'Countries reached' },
    { v: s.statYouth, k: 'Young people in training' },
    { v: s.statPartners, k: 'Member organisations' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-night" data-header-theme="dark">
        <Image src={STOCK.hero} alt="A farmer tending young crops in a green field" fill priority sizes="100vw" className="-scale-x-100 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/45 to-night/5" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent to-night/30" aria-hidden="true" />
        <div className="container-x relative flex flex-1 flex-col justify-end gap-10 pb-14 pt-40 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <div className="max-w-3xl">
            {lead && (
              <Link href={`/blog/${lead.slug}`} className="pill-note max-w-full">
                <span aria-hidden="true"><Sprout size={13} strokeWidth={2} /></span>
                <span className="truncate">New on the blog: {lead.title}</span>
              </Link>
            )}
            <h1 className="mt-6 text-display text-paper">
              {words.slice(0, cut).join(' ')} <span className="text-brand">{words.slice(cut).join(' ')}.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lead text-paper/80">{s.heroIntro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/get-involved" variant="signal">Join the network</ButtonLink>
              <Link href="/what-we-do" className="arrow-link">Explore our work <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="w-fit shrink-0 rounded-[12px] bg-white px-6 py-5 shadow-pop">
            <p className="text-[0.88rem] text-slate">Young people in training</p>
            <p className="num mt-1 text-[2.1rem] font-medium leading-none text-ink">{s.statYouth}</p>
            <p className="mt-2 text-[0.85rem] font-medium text-brand-deep">Across {s.statCountries} countries</p>
          </div>
        </div>
      </section>

      {/* Partner strip */}
      {logos.length > 0 && (
        <section className="overflow-hidden border-t border-white/5 bg-night py-8" aria-label="Members, partners and funders">
          <ul className="marquee gap-4">
            {[...logos, ...logos].map((p, i) => (
              <li key={`${p.id}-${i}`} aria-hidden={i >= logos.length} className="grid h-16 w-40 shrink-0 place-items-center rounded-[8px] bg-paper px-4">
                <Image src={mediaUrl(p.logo!)} alt={i < logos.length ? p.name : ''} width={140} height={56} className="max-h-11 w-auto object-contain mix-blend-multiply" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Statement */}
      <section className="section-y bg-paper" data-header-theme="light">
        <div className="container-x">
          <p className="mx-auto max-w-6xl text-center font-display text-statement font-semibold text-ink">
            Young people growing food
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-[0.18em] align-baseline"><Image src="/images/photos/green-jobs.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            that heals the land, training farmers
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-[0.18em] align-baseline"><Image src="/images/photos/training.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            <span className="text-slate/80"> and carrying community voices
            <span className="relative mx-[0.2em] inline-block h-[0.82em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-[0.18em] align-baseline"><Image src="/images/photos/dialogue.jpg" alt="" fill sizes="160px" className="object-cover" /></span>
            into the rooms where food policy is made.</span>
          </p>
        </div>
      </section>

      {/* Approach card */}
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <div className="on-dark relative overflow-hidden rounded-[var(--radius-xl)] bg-night">
            <Image src={STOCK.soil} alt="" fill sizes="(min-width:1440px) 1300px, 100vw" className="scale-105 object-cover opacity-60 blur-[2px]" />
            <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-night/80" aria-hidden="true" />
            <div className="relative px-6 pb-8 pt-16 md:px-14 md:pb-14 md:pt-24">
              <h2 className="max-w-3xl text-h2 text-paper">We start with the soil, not with a slogan.</h2>
              <p className="mt-6 max-w-xl text-lead text-paper/75">Agroecology begins on the farm and ends in policy. Everything YARN does follows the same four steps.</p>
              <ul className="mt-16 grid gap-3 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
                {PILLARS.map((p) => (
                  <li key={p.t} className="rounded-[12px] bg-night/45 p-6 ring-1 ring-paper/15 backdrop-blur-md">
                    <h3 className="font-sans text-[1.05rem] font-semibold text-paper">{p.t}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-paper/70">{p.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <h2 className="max-w-2xl text-h2">Youth led, rooted in Ibadan, reaching {s.statCountries} countries.</h2>
          <dl className="mt-14 grid grid-cols-2 border-t border-rule lg:grid-cols-4">
            {stats.map((x, i) => (
              <div key={x.k} className={`flex flex-col-reverse gap-2 py-8 pr-6 ${i % 2 ? 'border-l border-rule pl-6' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''} ${i > 1 ? 'border-t border-rule lg:border-t-0' : ''}`}>
                <dt className="text-[0.92rem]">{x.k}</dt>
                <dd className="num text-[clamp(2.4rem,4.4vw,3.6rem)] font-medium leading-none text-ink">{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Projects */}
      {ordered.length > 0 && (
        <section className="overflow-hidden bg-paper pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light" aria-labelledby="projects-title">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="projects-title" className="max-w-xl text-h2">Projects that turn learning into harvests.</h2>
            <Link href="/projects" className="arrow-link w-fit">All projects <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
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
                    <p className="mt-1.5 line-clamp-2 text-[0.92rem]">{p.location || p.summary}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink">{p.stage === 'Current' ? 'View project' : 'Read the story'} <ArrowRight size={15} strokeWidth={1.8} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Steps */}
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="max-w-md text-h2">Joining the network takes four steps.</h2>
            <p className="mt-6 max-w-md text-lead">Volunteers, youth groups and organisations all start the same way, with one message to our team in Ibadan.</p>
            <ButtonLink href="/get-involved#form" variant="signal" className="mt-9">Start with step one</ButtonLink>
          </div>
          <ol className="grid gap-5">
            {STEPS.map((st, i) => (
              <li key={st.t} className="rounded-[16px] bg-paper p-7 ring-1 ring-rule md:sticky md:p-9" style={{ top: `${7.5 + i * 1.5}rem` }}>
                <div className="flex items-start justify-between gap-6">
                  <span className="tag">Step {i + 1}</span>
                  <st.icon size={22} strokeWidth={1.5} className="text-ink" aria-hidden="true" />
                </div>
                <h3 className="mt-14 font-sans text-[1.3rem] font-semibold">{st.t}</h3>
                <p className="mt-2 max-w-md">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pathway, dark */}
      <section className="on-dark section-y bg-night" data-header-theme="dark">
        <div className="container-x">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="max-w-2xl text-h2">Five ways we turn learning into harvests and policy.</h2>
              <p className="mt-6 text-[0.95rem] text-paper/60">Our pathway to impact, from the first workshop to the policy room.</p>
            </div>
            <div className="lg:text-right">
              <p className="num text-[clamp(3.5rem,7vw,6rem)] font-medium leading-none text-brand">{s.statYouth}</p>
              <p className="mt-2 text-[0.92rem] text-paper/60">Young people in training</p>
            </div>
          </div>
          <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[16px] md:aspect-[21/8]">
            <Image src="/images/photos/hero.jpg" alt="YARN trainers and farmers preparing a field together" fill sizes="(min-width:1440px) 1300px, 100vw" className="object-cover" />
          </div>
          <ul className="mt-14 grid gap-10 border-t border-paper/15 pt-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {STRATEGIES.map((st, i) => {
              const Icon = STRATEGY_ICONS[i];
              return (
                <li key={st.title}>
                  <Icon size={20} strokeWidth={1.6} className="text-brand" aria-hidden="true" />
                  <h3 className="mt-4 font-sans text-[1.02rem] font-semibold text-paper">{st.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-paper/60">{st.text}</p>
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
              <h2 className="max-w-xl text-h2">Meet the people behind the network.</h2>
              <Link href="/team" className="arrow-link w-fit">Meet the full team <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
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
            <h2 className="text-h2">In their own words.</h2>
            <Voices items={testimonials.slice(0, 3).map((t) => ({ id: t.id, quote: t.quote, name: t.name, role: t.role }))} />
          </div>
        </section>
      )}

      {/* Ways to support */}
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl text-h2">Three ways to stand with YARN.</h2>
            <Link href="/get-involved" className="arrow-link w-fit">See every option <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.45fr_1fr]">
            <div className="on-dark flex flex-col rounded-[16px] bg-night p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <HandHeart size={22} strokeWidth={1.5} className="text-brand" aria-hidden="true" />
                <h3 className="font-sans text-[1.3rem] font-semibold">Give</h3>
                <span className="rounded-full bg-brand px-2.5 py-0.5 text-[0.78rem] font-semibold text-ink">Most needed</span>
              </div>
              <p className="mt-4 max-w-md text-paper/70">A gift to YARN goes straight into the field. Our team will share bank details or ways to fund a full programme.</p>
              <ul className="mt-10 divide-y divide-paper/12 border-y border-paper/12 text-[0.95rem]">
                {[['Training for young farmers', 'Field schools and bootcamps'], ['Indigenous seed banks', 'Kept running and shared'], ['Community voices in policy', 'Research, letters, dialogue']].map(([a, b]) => (
                  <li key={a} className="flex flex-wrap justify-between gap-2 py-3.5"><span className="text-paper">{a}</span><span className="text-paper/55">{b}</span></li>
                ))}
              </ul>
              <ButtonLink href="/get-involved?type=DONATE#form" variant="signal" className="mt-10 w-fit">Make a gift</ButtonLink>
            </div>
            <div className="grid gap-4">
              {[
                { t: 'Volunteer', d: 'Give your time to research, outreach, photography, events or farm work.', href: '/get-involved?type=VOLUNTEER#form', cta: 'Volunteer with us', icon: Users },
                { t: 'Partner', d: 'Youth groups, NGOs and funders can join the network or co-run a project.', href: '/get-involved?type=PARTNER#form', cta: 'Become a partner', icon: Handshake },
              ].map((c) => (
                <div key={c.t} className="flex flex-col rounded-[16px] bg-paper p-7 md:p-9">
                  <div className="flex items-center gap-3">
                    <c.icon size={20} strokeWidth={1.5} className="text-ink" aria-hidden="true" />
                    <h3 className="font-sans text-[1.2rem] font-semibold">{c.t}</h3>
                  </div>
                  <p className="mt-3 max-w-sm">{c.d}</p>
                  <Link href={c.href} className="arrow-link mt-8">{c.cta} <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      {lead && (
        <section className="section-y bg-paper" data-header-theme="light">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-h2">Notes from the field and the policy room.</h2>
              <Link href="/blog" className="arrow-link w-fit">All posts <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
              <article className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-sand">
                  <Image src={lead.coverImage ? mediaUrl(lead.coverImage) : '/images/photos/about.jpg'} alt={lead.coverAlt ?? ''} fill sizes="(min-width:1024px) 55vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                <p className="mt-5 text-[0.88rem]">{lead.category}</p>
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
                        <p className="text-[0.85rem]">{p.category}</p>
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

      {/* FAQ */}
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="max-w-sm text-h2">Questions we hear most.</h2>
            <p className="mt-6 max-w-sm">Short answers about joining, volunteering and supporting the network.</p>
            <div className="mt-10 max-w-sm rounded-[12px] bg-paper p-6">
              <p className="font-semibold text-ink">Still have a question?</p>
              <p className="mt-1 text-[0.95rem]">Write to us and a member of the team will reply.</p>
              <Link href="/contact" className="arrow-link mt-5 text-[0.95rem]">Send us a message <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" /></Link>
            </div>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      {/* Closing */}
      <section className="bg-white pb-[clamp(4.5rem,9vw,8rem)]" data-header-theme="light">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[var(--radius-xl)] bg-night lg:grid-cols-2">
            <div className="on-dark flex flex-col justify-center px-7 py-14 md:px-14 md:py-20">
              <h2 className="max-w-md text-h2">Let us grow something together.</h2>
              <p className="mt-6 max-w-md text-paper/70">Tell us about your group, your farm or your idea. We read every message and reply with the next steps.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/get-involved" variant="signal">Get involved</ButtonLink>
                <ButtonLink href={telHref(s.phone)} variant="ghost-dark" arrow={false}>Call {s.phone}</ButtonLink>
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
