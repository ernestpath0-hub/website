import 'server-only';
import { Resend } from 'resend';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site';

/**
 * One delivery path for every form on the site.
 *
 * 1. Email to you via Resend. If ernestpath.com isn't verified in Resend yet, it
 *    automatically retries from onboarding@resend.dev (which only delivers to the
 *    email address that owns your Resend account).
 * 2. Backup copy to a Google Sheet (or any webhook) when LEAD_WEBHOOK_URL is set,
 *    so a lead is never lost even if email fails.
 * 3. A confirmation email to the person who enquired, only when your domain is
 *    verified (Resend refuses to send to other people from the test address).
 */

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const NOTIFY_EMAIL = process.env.LEAD_NOTIFY_EMAIL || CONTACT_EMAIL;
const FROM_EMAIL = process.env.LEAD_FROM_EMAIL || 'ErnestPath <leads@ernestpath.com>';
const FALLBACK_FROM = 'ErnestPath Leads <onboarding@resend.dev>';
const WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL;

export interface LeadRecord {
  source: string;
  name?: string;
  email: string;
  phone?: string;
  /** Short label → value pairs shown in the notification email and sheet. */
  fields: [string, string | number | undefined][];
  /** Longer free-text blocks (e.g. failed checks, message). */
  sections?: [string, string][];
  landingPage?: string;
  referrer?: string;
}

export interface ConfirmationEmail {
  subject: string;
  text: string;
}

export interface DeliveryResult {
  notified: boolean;
  backedUp: boolean;
  confirmationSent: boolean;
}

function isUnverifiedDomainError(error: unknown) {
  const e = error as { statusCode?: number; message?: string } | null;
  return !!e && (e.statusCode === 403 || /not verified/i.test(e.message ?? ''));
}

function leadText(lead: LeadRecord) {
  const lines = [
    `Source: ${lead.source}`,
    lead.name && `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.phone && `Phone / WhatsApp: ${lead.phone}`,
    ...lead.fields.filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `${k}: ${v}`),
    lead.landingPage && `First page visited: ${lead.landingPage}`,
    lead.referrer && `Came from: ${lead.referrer}`,
  ].filter(Boolean) as string[];
  const blocks = (lead.sections ?? []).filter(([, v]) => v).map(([k, v]) => `\n${k}:\n${v}`);
  return [...lines, ...blocks, '\nReply within 1 hour for the best chance of booking a call.'].join('\n');
}

async function sendNotification(lead: LeadRecord, subject: string): Promise<{ ok: boolean; domainVerified: boolean }> {
  if (!resend) {
    console.warn('RESEND_API_KEY not set — lead received but not emailed:\n' + leadText(lead));
    return { ok: false, domainVerified: false };
  }
  const payload = { to: NOTIFY_EMAIL, replyTo: lead.email, subject, text: leadText(lead) };
  const first = await resend.emails.send({ from: FROM_EMAIL, ...payload });
  if (!first.error) return { ok: true, domainVerified: true };

  if (isUnverifiedDomainError(first.error)) {
    const retry = await resend.emails.send({ from: FALLBACK_FROM, ...payload });
    if (!retry.error) return { ok: true, domainVerified: false };
    console.error('Lead email failed (fallback sender too). Verify ernestpath.com in Resend, or make sure LEAD_NOTIFY_EMAIL is your Resend account email.', retry.error);
  } else {
    console.error('Lead email failed:', first.error);
  }
  console.error('UNSENT LEAD:\n' + leadText(lead));
  return { ok: false, domainVerified: false };
}

async function sendToWebhook(lead: LeadRecord): Promise<boolean> {
  if (!WEBHOOK_URL) return false;
  try {
    const row: Record<string, string> = {
      timestamp: new Date().toISOString(),
      source: lead.source,
      name: lead.name ?? '',
      email: lead.email,
      phone: lead.phone ?? '',
      landingPage: lead.landingPage ?? '',
      referrer: lead.referrer ?? '',
    };
    for (const [k, v] of lead.fields) if (v !== undefined) row[k] = String(v);
    for (const [k, v] of lead.sections ?? []) row[k] = v;
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('Lead webhook returned', res.status);
    return res.ok;
  } catch (err) {
    console.error('Lead webhook failed:', err);
    return false;
  }
}

export async function deliverLead(
  lead: LeadRecord,
  subject: string,
  confirmation?: ConfirmationEmail,
): Promise<DeliveryResult> {
  const [notification, backedUp] = await Promise.all([
    sendNotification(lead, subject).catch((err) => {
      console.error('Lead email crashed:', err, '\nUNSENT LEAD:\n' + leadText(lead));
      return { ok: false, domainVerified: false };
    }),
    sendToWebhook(lead),
  ]);

  let confirmationSent = false;
  if (confirmation && resend && notification.domainVerified) {
    try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: lead.email,
      replyTo: CONTACT_EMAIL,
      subject: confirmation.subject,
      text: `${confirmation.text}\n\n—\nErnestPath · ${SITE_URL}\nReply to this email any time; it reaches us directly.`,
    });
    confirmationSent = !error;
    if (error) console.error('Confirmation email failed:', error);
  } catch (err) {
    console.error('Confirmation email crashed:', err);
  }
  }

  return { notified: notification.ok, backedUp, confirmationSent };
}

// ---------- light abuse protection (per serverless instance) ----------
const hits = new Map<string, { count: number; resetAt: number }>();
export function isRateLimited(ip: string, limit = 8, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function clean(v: unknown, max = 300): string | undefined {
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : undefined;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
