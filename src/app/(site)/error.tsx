'use client';

import { Button } from '@/components/ui/Button';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-paper px-6 pt-[var(--header-h)] text-center" data-header-theme="light">
      <div>
        <h1 className="text-h2">Something went wrong.</h1>
        <p className="mx-auto mt-4 max-w-md text-slate">Please try again. If the problem continues, email info@youthinarn.org.</p>
        <div className="mt-8 flex justify-center"><Button onClick={reset}>Try again</Button></div>
      </div>
    </section>
  );
}
