import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { getTeam } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Our team', description: 'Meet the people who lead and run the Youth in Agroecology and Restoration Network.', alternates: { canonical: '/team' } };

export default async function Team() {
  const team = await getTeam();
  return (
    <>
      <PageHero kicker="Our team" crumbs={[{ name: 'About', path: '/about' }, { name: 'Team', path: '/team' }]} title="The people behind the network"
        intro="Farmers, researchers, organisers and finance people who keep YARN growing, from Ibadan to our partners across the continent." />
      <section className="section-y bg-card" data-header-theme="light">
        <div className="container-x">
          {team.length === 0 ? <p className="text-slate">Team profiles will appear here soon.</p> : (
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.id}>
                  <div className="arch relative aspect-[4/5] bg-paper-2">
                    {m.photo && <Image src={mediaUrl(m.photo)} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover object-top" />}
                  </div>
                  <h2 className="mt-5 text-[1.3rem] font-semibold tracking-[-0.015em]">{m.name}</h2>
                  <p className="mt-1 text-leaf">{m.role}</p>
                  {m.bio && <p className="mt-3 text-[0.98rem] leading-relaxed text-slate">{m.bio}</p>}
                  {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-[0.95rem]">LinkedIn profile</a>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
