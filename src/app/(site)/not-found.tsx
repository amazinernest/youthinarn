import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="on-dark grid min-h-[80vh] place-items-center bg-ink px-6 pt-28 text-center" data-header-theme="dark">
      <div>
                <h1 className="mt-4 text-h2">Page not found</h1>
        
        <div className="mt-8 flex justify-center gap-3"><ButtonLink href="/">Home</ButtonLink><ButtonLink href="/contact" variant="light">Contact Us</ButtonLink></div>
      </div>
    </section>
  );
}
