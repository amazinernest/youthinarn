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
      <PageHero tag="Our team" crumbs={[{ name: 'About', path: '/about' }, { name: 'Team', path: '/team' }]}
        title={<>The people behind <span className="serif-accent text-emerald">the network.</span></>}
        intro="Farmers, researchers, organisers and finance people who keep YARN growing, from Ibadan to our partners across the continent." />
      <section className="section-y-sm bg-paper pt-0" data-header-theme="light">
        <div className="container-x">
          {team.length === 0 ? <p className="text-slate">Team profiles are coming soon.</p> : (
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.id} className="group" data-reveal>
                  <div className="media-frame aspect-[4/5]">
                    {m.photo && <Image src={mediaUrl(m.photo)} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw" className="object-top grayscale-[35%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />}
                  </div>
                  <h2 className="mt-5 text-xl tracking-[-0.02em]">{m.name}</h2>
                  <p className="mt-1 text-sm text-emerald">{m.role}</p>
                  {m.bio && <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{m.bio}</p>}
                  {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-sm">LinkedIn profile</a>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
