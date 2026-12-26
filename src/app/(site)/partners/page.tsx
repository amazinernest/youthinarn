import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { getPartners } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';
import type { Partner } from '@/lib/db/schema';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Members and partners', description: 'The youth groups, farmer organisations and funders that make up and support the YARN network.', alternates: { canonical: '/partners' } };

function Item({ p }: { p: Partner }) {
  const inner = (
    <>
      <span className="grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-[var(--radius-sm)] bg-white ring-1 ring-rule">
        {p.logo ? <Image src={mediaUrl(p.logo)} alt="" width={80} height={56} className="max-h-11 w-auto object-contain" /> : <span className="text-sm font-bold text-leaf">{p.name.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 4).toUpperCase()}</span>}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug">{p.name}</span>
        {p.country && <span className="block text-[0.92rem] text-slate">{p.country}</span>}
      </span>
      {p.website && <ArrowUpRight size={17} className="shrink-0 text-slate group-hover:text-navy" aria-hidden="true" />}
    </>
  );
  return (
    <li>
      {p.website ? <a href={p.website} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-[var(--radius-md)] p-3 hover:bg-paper" aria-label={`${p.name}, opens their website`}>{inner}</a> : <div className="flex items-center gap-4 p-3">{inner}</div>}
    </li>
  );
}

export default async function Partners() {
  const all = await getPartners();
  const members = all.filter((p) => p.kind === 'Member');
  const partners = all.filter((p) => p.kind !== 'Member');
  const countries = new Set(members.map((m) => m.country).filter(Boolean)).size;
  return (
    <>
      <PageHero kicker="Members and partners" crumbs={[{ name: 'Partners', path: '/partners' }]} title="A network that spans continents"
        intro={`${members.length} member organisations in ${countries} countries, supported by funders and partners who share our belief in agroecology.`} />
      {members.length > 0 && (
        <section className="section-y-sm bg-card" data-header-theme="light" aria-labelledby="mem">
          <div className="container-x">
            <h2 id="mem" className="text-h2">Network members</h2>
            <ul className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">{members.map((p) => <Item key={p.id} p={p} />)}</ul>
          </div>
        </section>
      )}
      {partners.length > 0 && (
        <section className="section-y-sm bg-paper" data-header-theme="light" aria-labelledby="par">
          <div className="container-x">
            <h2 id="par" className="text-h2">Partners and funders</h2>
            <ul className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">{partners.map((p) => <Item key={p.id} p={p} />)}</ul>
          </div>
        </section>
      )}
      <section className="on-dark adire" data-header-theme="dark">
        <div className="container-x flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-h3 text-white">Is your youth group working on food and land?</h2>
            <p className="mt-2 text-white/80">Join the network to share knowledge, run joint projects and add your voice to our advocacy.</p>
          </div>
          <ButtonLink href="/get-involved?type=PARTNER#form" variant="signal">Ask to join the network</ButtonLink>
        </div>
      </section>
    </>
  );
}
