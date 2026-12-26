import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { getGallery } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Gallery', description: 'Photos from YARN trainings, field visits, dialogues and campaigns.', alternates: { canonical: '/gallery' } };

export default async function Gallery() {
  const items = await getGallery();
  return (
    <>
      <PageHero tag="Gallery" crumbs={[{ name: 'Gallery', path: '/gallery' }]} title={<>Moments from <span className="serif-accent text-emerald">the field.</span></>} intro="Trainings, farm visits, seed exchanges, dialogues and campaigns. Tap any photo to see it larger." />
      <section className="section-y-sm bg-paper pt-0" data-header-theme="light">
        <div className="container-x">
          {items.length === 0 ? <p className="text-slate">Photos are coming soon.</p> : <GalleryGrid items={items.map((g) => ({ src: mediaUrl(g.image), caption: g.caption ?? '' }))} />}
        </div>
      </section>
    </>
  );
}
