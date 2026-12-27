import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { getTeam } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Our Team', description: 'Our Team: the people behind the Youth in Agroecology and Restoration Network.', alternates: { canonical: '/team' } };

export default async function Team() {
  const team = await getTeam();
  return (
    <>
      <PageHero crumbs={[{ name: 'About', path: '/about' }, { name: 'Our Team', path: '/team' }]} title="Our Team" />
      <section className="section-y bg-white" data-header-theme="light">
        <div className="container-x">
          {team.length === 0 ? <p>No team members yet.</p> : (
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.id}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-sand">
                    {m.photo && <Image src={mediaUrl(m.photo)} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover object-top" />}
                  </div>
                  <h2 className="mt-4 font-sans text-[1.1rem] font-semibold">{m.name}</h2>
                  <p className="mt-0.5 text-[0.95rem]">{m.role}</p>
                  {m.bio && <p className="mt-3 text-[0.98rem] leading-relaxed text-slate">{m.bio}</p>}
                  {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-[0.95rem]">LinkedIn</a>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
