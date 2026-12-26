'use client';

import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Field, Honeypot, Consent, submitForm } from './Field';

const KINDS = [
  { v: 'CONTACT', l: 'A general question' },
  { v: 'VOLUNTEER', l: 'I want to volunteer' },
  { v: 'PARTNER', l: 'Partnership or membership' },
  { v: 'DONATE', l: 'Donation or funding' },
];

export function MessageForm({ defaultKind = 'CONTACT', title = 'Send us a message', email }: { defaultKind?: string; title?: string; email: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [ref, setRef] = useState('');
  const [message, setMessage] = useState('');
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setErrors({});
    try {
      const res = await submitForm('/api/contact', e.currentTarget, startedAt.current);
      if (res.ok) { setRef(res.data.reference ?? ''); setState('done'); }
      else {
        setErrors(res.data.errors ?? {});
        setMessage(res.data.message ?? 'Please check the highlighted fields.');
        setState('error');
        requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      }
    } catch {
      setMessage(`We could not reach the server. Please email ${email}.`);
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="rounded-[var(--radius-lg)] bg-paper p-8 md:p-12" role="status" aria-live="polite">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-maize"><Check size={22} /></div>
        <h2 className="mt-6 text-h3">Thank you. Your message has reached our team.</h2>
        <p className="mt-3 max-w-lg text-slate">We read every message and will reply by email. If you write again, please mention this reference:</p>
        <p className="num mt-4 inline-block rounded-full bg-card px-4 py-2 text-lg font-semibold">{ref}</p>
        <div className="mt-8"><Button variant="light" onClick={() => { setState('idle'); startedAt.current = Date.now(); }}>Send another message</Button></div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-6 rounded-[var(--radius-lg)] bg-paper p-6 md:p-10" aria-labelledby="msg-form-title">
      <h2 id="msg-form-title" className="text-h3">{title}</h2>
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="kind" label="What is this about?" required error={errors.kind} className="sm:col-span-2">
          {(p) => (
            <select {...p} className="field" defaultValue={defaultKind}>
              {KINDS.map((k) => <option key={k.v} value={k.v}>{k.l}</option>)}
            </select>
          )}
        </Field>
        <Field name="name" label="Your name" required error={errors.name}>{(p) => <input {...p} className="field" autoComplete="name" />}</Field>
        <Field name="email" label="Email" required error={errors.email}>{(p) => <input {...p} type="email" className="field" autoComplete="email" />}</Field>
        <Field name="phone" label="Phone" error={errors.phone}>{(p) => <input {...p} type="tel" className="field" autoComplete="tel" placeholder="+234" />}</Field>
        <Field name="organisation" label="Organisation or group" error={errors.organisation}>{(p) => <input {...p} className="field" autoComplete="organization" />}</Field>
        <Field name="subject" label="Subject" error={errors.subject} className="sm:col-span-2">{(p) => <input {...p} className="field" />}</Field>
        <Field name="message" label="Message" required error={errors.message} className="sm:col-span-2">{(p) => <textarea {...p} rows={5} className="field resize-y" />}</Field>
      </div>
      <Consent error={errors.consent} />
      {state === 'error' && <p className="rounded-[var(--radius-sm)] bg-[#fbe9e4] px-4 py-3 text-sm text-down" role="alert">{message}</p>}
      <div><Button type="submit" variant="ink" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</Button></div>
    </form>
  );
}
