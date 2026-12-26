import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd, breadcrumbLd } from './JsonLd';

type Props = {
  tag: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  image?: string;
  children?: React.ReactNode;
};

/** Interior page header. With an image it becomes a dark photo banner. */
export function PageHero({ tag, title, intro, crumbs, image, children }: Props) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs];
  const dark = Boolean(image);
  return (
    <section className={`relative overflow-hidden ${dark ? 'on-dark bg-ink' : 'bg-paper'}`} data-header-theme={dark ? 'dark' : 'light'}>
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" data-parallax="0.12" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/35" aria-hidden="true" />
        </>
      )}
      <div className={`container-x relative pt-[calc(var(--header-h)+3.5rem)] md:pt-[calc(var(--header-h)+5rem)] ${dark ? 'pb-16 md:pb-24' : 'pb-12 md:pb-16'}`}>
        <nav aria-label="Breadcrumb">
          <ol className={`flex flex-wrap items-center gap-1.5 text-[0.8125rem] ${dark ? 'text-white/70' : 'text-slate'}`}>
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i < all.length - 1 ? <Link href={c.path} className="link-u inline-block py-2">{c.name}</Link> : <span aria-current="page" className={dark ? 'text-white' : 'text-ink'}>{c.name}</span>}
                {i < all.length - 1 && <ChevronRight size={13} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </nav>
        <div className={dark ? 'mt-16 md:mt-28' : 'mt-10'}>
          <span className={`tag hero-fade ${dark ? 'tag-dark tag-dot' : 'tag-dot tag-light-dot'}`} style={{ ['--d' as string]: '0.05s' }}>{tag}</span>
          <h1 className={`title-in mt-6 max-w-[20ch] text-h1 ${dark ? 'text-white' : ''}`}>{title}</h1>
          {intro && <div className={`hero-fade mt-7 max-w-2xl text-lead ${dark ? 'text-white/80' : 'text-slate'}`} style={{ ['--d' as string]: '0.25s' }}>{intro}</div>}
        </div>
        {children}
      </div>
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
