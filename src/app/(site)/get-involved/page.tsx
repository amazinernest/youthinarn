import Image from 'next/image';
import type { Metadata } from 'next';
import { HandHeart, Handshake, Sprout } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { SectionTag } from '@/components/ui/SectionTag';
import { MessageForm } from '@/components/forms/MessageForm';
import { getSettings } from '@/lib/queries';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Get involved', description: 'Volunteer, join the network as a member organisation, partner with us or support YARN with a donation.', alternates: { canonical: '/get-involved' } };

const WAYS = [
  { k: 'VOLUNTEER', icon: Sprout, title: 'Volunteer', text: 'Help at trainings, model farms, research and campaigns, in Ibadan or online. Students and young professionals are welcome.' },
  { k: 'PARTNER', icon: Handshake, title: 'Join or partner', text: 'Youth groups can join the network as members. Organisations and funders can partner with us on projects and research.' },
  { k: 'DONATE', icon: HandHeart, title: 'Donate', text: 'Fund seed banks, compost and bio input kits, bootcamps for young farmers and the cost of taking farmer voices to policy makers.' },
];

export default async function GetInvolved({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [s, { type }] = await Promise.all([getSettings(), searchParams]);
  const kind = WAYS.some((w) => w.k === type) ? type! : 'VOLUNTEER';
  return (
    <>
      <PageHero tag="Get involved" crumbs={[{ name: 'Get involved', path: '/get-involved' }]} image="/images/photos/seeds.jpg"
        title={<>Be part of <span className="serif-accent text-signal">the change.</span></>}
        intro="Help us build resilient communities and healthier food systems. There is a place for you, whatever you can give." />
      <section className="section-y-sm bg-paper" data-header-theme="light">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-3">
            {WAYS.map((w) => (
              <li key={w.k} className="rounded-sm bg-card p-7 ring-1 ring-rule" data-reveal>
                <span className="grid h-12 w-12 place-items-center rounded-sm bg-signal text-ink"><w.icon size={22} aria-hidden="true" /></span>
                <h2 className="mt-6 text-h3">{w.title}</h2>
                <p className="mt-3 text-slate">{w.text}</p>
                <a href={`?type=${w.k}#form`} className="link-u mt-5 inline-block text-sm font-medium">{w.k === 'DONATE' ? 'Ask about giving' : w.k === 'PARTNER' ? 'Start a conversation' : 'Sign up to volunteer'}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="form" className="section-y-sm bg-paper pt-0" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-6">
            <div>
              <SectionTag>Supporting our work</SectionTag>
              <p className="mt-6 whitespace-pre-line text-lead text-slate">{s.donateText}</p>
            </div>
            <div className="media-frame aspect-[4/3]"><Image src="/images/photos/supporting.jpg" alt="Farmers receiving farm inputs from YARN" fill sizes="(min-width:1024px) 40vw, 92vw" /></div>
          </div>
          <MessageForm key={kind} defaultKind={kind} title="Tell us how you would like to help" email={s.email} />
        </div>
      </section>
    </>
  );
}
