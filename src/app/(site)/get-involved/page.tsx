import Image from 'next/image';
import type { Metadata } from 'next';
import { HandHeart, Handshake, Sprout } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { MessageForm } from '@/components/forms/MessageForm';
import { getSettings } from '@/lib/queries';
import { OLD } from '@/lib/content/site';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Get Involved', description: OLD.getInvolved, alternates: { canonical: '/get-involved' } };

const WAYS = [
  { k: 'VOLUNTEER', icon: Sprout, title: 'Volunteer' },
  { k: 'PARTNER', icon: Handshake, title: 'YARN Partners' },
  { k: 'DONATE', icon: HandHeart, title: 'Donate to Us' },
];

export default async function GetInvolved({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [s, { type }] = await Promise.all([getSettings(), searchParams]);
  const kind = WAYS.some((w) => w.k === type) ? type! : 'VOLUNTEER';
  return (
    <>
      <PageHero kicker="Get Involved" crumbs={[{ name: 'Get Involved', path: '/get-involved' }]} image="/images/photos/seeds.jpg" imageAlt="A farmer receiving seeds from a YARN team member" title="Be Part of the Change" intro={OLD.getInvolved} />
      <section className="section-y-sm bg-white" data-header-theme="light">
        <ul className="container-x grid gap-4 md:grid-cols-3">
          {WAYS.map((w) => (
            <li key={w.k}>
              <a href={`?type=${w.k}#form`} aria-current={kind === w.k ? 'true' : undefined} className={`flex items-center gap-4 rounded-[16px] p-6 transition-colors ${kind === w.k ? 'bg-night text-paper' : 'bg-paper text-ink hover:bg-sand'}`}>
                <w.icon size={22} strokeWidth={1.6} className={kind === w.k ? 'text-brand' : 'text-ink'} aria-hidden="true" />
                <span className="text-[1.15rem] font-semibold">{w.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="form" className="section-y-sm bg-white pt-0" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-6">
            {s.donateText && s.donateText !== OLD.getInvolved && <p className="whitespace-pre-line text-lead">{s.donateText}</p>}
            <div className="media-frame aspect-[4/3]"><Image src="/images/photos/supporting.jpg" alt="Farmers receiving farm inputs from YARN" fill sizes="(min-width:1024px) 40vw, 92vw" /></div>
          </div>
          <MessageForm key={kind} defaultKind={kind} title="Get Involved" email={s.email} />
        </div>
      </section>
    </>
  );
}
