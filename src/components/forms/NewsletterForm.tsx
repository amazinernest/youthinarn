'use client';

import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Honeypot, submitForm } from './Field';

export function NewsletterForm({ light }: { light?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const started = useRef(Date.now());
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await submitForm('/api/newsletter', e.currentTarget, started.current);
      if (res.ok) setState('done');
      else { setMsg(res.data.errors?.email ?? res.data.message ?? 'Please check your email address.'); setState('error'); }
    } catch { setMsg('We could not reach the server. Please try again.'); setState('error'); }
  }
  if (state === 'done') return <p className={`mt-4 flex items-center gap-2 text-sm ${light ? 'text-emerald' : 'text-signal'}`} role="status"><Check size={16} /> Thank you. You are on the list.</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="relative mt-4">
      <Honeypot />
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <div className={`flex rounded-full p-1.5 ${light ? 'bg-white ring-1 ring-rule' : 'bg-white/[0.07] ring-1 ring-white/15'}`}>
        <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className={`min-w-0 flex-1 bg-transparent px-4 text-sm outline-none ${light ? 'placeholder:text-slate' : 'text-white placeholder:text-white/50'}`} />
        <button type="submit" disabled={state === 'sending'} aria-label="Subscribe" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-maize text-ink transition-colors hover:bg-[#f7d052] disabled:opacity-60"><ArrowRight size={17} /></button>
      </div>
      {state === 'error' && <p className="field-error" role="alert">{msg}</p>}
    </form>
  );
}
