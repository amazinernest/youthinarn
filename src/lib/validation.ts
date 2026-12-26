import { z } from 'zod';

const clean = (max: number) => z.string().trim().max(max).transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ''));
const optional = (max: number) => clean(max).optional().or(z.literal(''));
const antiSpam = { company_website: z.string().max(500).optional(), startedAt: z.coerce.number().optional() };

export const messageSchema = z.object({
  kind: z.enum(['CONTACT', 'VOLUNTEER', 'PARTNER', 'DONATE'], { message: 'Choose what this is about' }),
  name: clean(120).pipe(z.string().min(2, 'Your name is required')),
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(160),
  phone: optional(40),
  organisation: optional(160),
  subject: optional(200),
  message: clean(4000).pipe(z.string().min(10, 'Please write a few words')),
  consent: z.literal(true, { message: 'Please confirm we may contact you' }),
  ...antiSpam,
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(160),
  name: optional(120),
  ...antiSpam,
});

export type MessageInput = z.infer<typeof messageSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const fieldErrors = (err: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? 'form');
    if (!out[k]) out[k] = issue.message;
  }
  return out;
};
