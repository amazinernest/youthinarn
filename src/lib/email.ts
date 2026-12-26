import 'server-only';
import nodemailer from 'nodemailer';
import type { Message } from './db/schema';
import { SITE, MESSAGE_KINDS } from './content/site';

const esc = (s: string | null | undefined) => (s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.NOTIFY_TO);
}

/** Emails staff about a new message. Returns false when email is not set up or sending fails. */
export async function notifyNewMessage(m: Message): Promise<boolean> {
  if (!mailConfigured()) return false;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  const rows: [string, string | null][] = [
    ['Reference', m.reference], ['Type', MESSAGE_KINDS[m.kind]], ['Name', m.name], ['Email', m.email], ['Phone', m.phone],
    ['Organisation', m.organisation], ['Subject', m.subject], ['Message', m.message], ['Sent from', m.sourcePath],
  ];
  const filled = rows.filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;color:#0f1f16"><h2 style="margin:0 0 12px">New ${esc(MESSAGE_KINDS[m.kind].toLowerCase())} from ${esc(m.name || m.email)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">${filled.map(([k, v]) => `<tr><td style="color:#5b6474;vertical-align:top">${k}</td><td><strong>${esc(v).replace(/\n/g, '<br>')}</strong></td></tr>`).join('')}</table>
    <p style="margin-top:16px"><a href="${SITE.url}/admin/messages/${m.id}">Open in the website admin</a></p></div>`;
  try {
    await transport.sendMail({
      from: process.env.MAIL_FROM ?? 'YARN Website <no-reply@youthinarn.org>',
      to: process.env.NOTIFY_TO,
      replyTo: m.email,
      subject: `[${m.reference}] ${MESSAGE_KINDS[m.kind]}: ${m.name || m.email}`,
      text: filled.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html,
    });
    return true;
  } catch (err) {
    console.error(`[email] could not send alert for ${m.reference}:`, err);
    return false;
  }
}
