import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { SectionTag } from '@/components/ui/SectionTag';
import { ButtonLink } from '@/components/ui/Button';
import { getPartners } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';
import type { Partner } from '@/lib/db/schema';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Members and partners', description: 'The youth groups, farmer organisations and funders that make up and support the YARN network.', alternates: { canonical: '/partners' } };

function Card({ p }: { p: Partner }) {
  const inner = (
    <>
      <div className="grid h-24 place-items-center rounded-sm bg-white p-3 ring-1 ring-rule">
        {p.logo ? <Image src={mediaUrl(p.logo)} alt="" width={200} height={90} className="max-h-[4.5rem] w-auto object-contain" /> : <span className="font-medium tracking-[-0.02em] text-emerald">{p.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 4).toUpperCase()}</span>}
      </div>
      <h3 className="mt-4 font-medium leading-snug tracking-[-0.015em]">{p.name}</h3>
      <p className="mt-1 flex items-center justify-between text-sm text-slate">{p.country ?? ''}{p.website && <ArrowUpRight size={15} className="opacity-50 transition-opacity group-hover:opacity-100" aria-hidden="true" />}</p>
    </>
  );
  return (
    <li className="group rounded-sm bg-card p-4 ring-1 ring-rule transition-shadow hover:shadow-card" data-reveal>
      {p.website ? <a href={p.website} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} website`}>{inner}</a> : inner}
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
      <PageHero tag="Members and partners" crumbs={[{ name: 'Partners', path: '/partners' }]}
        title={<>A network that spans <span className="serif-accent text-emerald">continents.</span></>}
        intro={`${members.length} member organisations in ${countries} countries, supported by funders and partners who share our belief in agroecology.`} />
      {members.length > 0 && (
        <section className="section-y-sm bg-paper pt-0" data-header-theme="light">
          <div className="container-x">
            <SectionTag>Network members</SectionTag>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">{members.map((p) => <Card key={p.id} p={p} />)}</ul>
          </div>
        </section>
      )}
      {partners.length > 0 && (
        <section className="section-y-sm border-t border-rule bg-paper" data-header-theme="light">
          <div className="container-x">
            <SectionTag>Partners and funders</SectionTag>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">{partners.map((p) => <Card key={p.id} p={p} />)}</ul>
          </div>
        </section>
      )}
      <section className="section-y-sm bg-paper" data-header-theme="light">
        <div className="container-x flex flex-col gap-6 rounded-sm bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-h3">Is your youth group working on food and land?</h2>
            <p className="mt-2 max-w-xl text-white/75">Join the network to share knowledge, run joint projects and add your voice to our advocacy.</p>
          </div>
          <ButtonLink href="/get-involved?type=PARTNER" variant="signal">Become a member</ButtonLink>
        </div>
      </section>
    </>
  );
}
