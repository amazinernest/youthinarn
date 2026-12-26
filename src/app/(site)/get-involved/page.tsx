import Image from 'next/image';
import type { Metadata } from 'next';
import { HandHeart, Handshake, Sprout } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { MessageForm } from '@/components/forms/MessageForm';
import { getSettings } from '@/lib/queries';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Get involved', description: 'Volunteer, join the network as a member organisation, partner with us or support YARN with a donation.', alternates: { canonical: '/get-involved' } };

const WAYS = [
  { k: 'VOLUNTEER', icon: Sprout, title: 'Volunteer', text: 'Help at trainings, model farms, research and campaigns, in Ibadan or online. Students and young professionals are welcome.', cta: 'Sign up to volunteer' },
  { k: 'PARTNER', icon: Handshake, title: 'Join or partner', text: 'Youth groups can join the network as members. Organisations and funders can partner with us on projects and research.', cta: 'Start a conversation' },
  { k: 'DONATE', icon: HandHeart, title: 'Donate', text: 'Fund seed banks, compost and bio input kits, bootcamps for young farmers and the cost of taking farmer voices to policy makers.', cta: 'Ask about giving' },
];

export default async function GetInvolved({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [s, { type }] = await Promise.all([getSettings(), searchParams]);
  const kind = WAYS.some((w) => w.k === type) ? type! : 'VOLUNTEER';
  return (
    <>
      <PageHero kicker="Get involved" crumbs={[{ name: 'Get involved', path: '/get-involved' }]} image="/images/photos/seeds.jpg" imageAlt="A farmer receiving seeds from a YARN team member"
        title="Be part of the change"
        intro="Help us build resilient communities and healthier food systems. There is a place for you, whatever you can give." />
      <section className="section-y-sm bg-card" data-header-theme="light">
        <ul className="container-x grid gap-4 md:grid-cols-3">
          {WAYS.map((w) => (
            <li key={w.k} className={`flex flex-col rounded-[var(--radius-lg)] p-7 ${kind === w.k ? 'bg-indigo-soft ring-2 ring-navy' : 'bg-paper'}`}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white"><w.icon size={22} aria-hidden="true" /></span>
              <h2 className="mt-6 text-h3">{w.title}</h2>
              <p className="mt-3 flex-1 text-slate">{w.text}</p>
              <a href={`?type=${w.k}#form`} className="link-u mt-5 font-semibold text-navy">{w.cta}</a>
            </li>
          ))}
        </ul>
      </section>
      <section id="form" className="section-y-sm bg-card pt-0" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-6">
            <div>
              <h2 className="text-h3">Supporting our work</h2>
              <p className="mt-4 whitespace-pre-line text-lead text-slate">{s.donateText}</p>
            </div>
            <div className="media-frame aspect-[4/3]"><Image src="/images/photos/supporting.jpg" alt="Farmers receiving farm inputs from YARN" fill sizes="(min-width:1024px) 40vw, 92vw" /></div>
          </div>
          <MessageForm key={kind} defaultKind={kind} title="Tell us how you would like to help" email={s.email} />
        </div>
      </section>
    </>
  );
}
