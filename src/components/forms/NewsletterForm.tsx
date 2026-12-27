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
      <div className="flex items-end gap-3">
        <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Enter your email" className={`min-w-0 flex-1 border-b bg-transparent py-2.5 text-[0.95rem] outline-none transition-colors ${light ? 'border-ink/30 text-ink placeholder:text-slate focus:border-ink' : 'border-paper/30 text-paper placeholder:text-paper/45 focus:border-paper'}`} />
        <button type="submit" disabled={state === 'sending'} className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[0.9rem] font-medium transition-colors disabled:opacity-60 ${light ? 'bg-ink text-paper hover:bg-navy-3' : 'bg-paper/10 text-paper hover:bg-paper/20'}`}>Subscribe <ArrowRight size={15} aria-hidden="true" /></button>
      </div>
      {state === 'error' && <p className="field-error" role="alert">{msg}</p>}
    </form>
  );
}
