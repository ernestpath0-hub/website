import { NextResponse } from 'next/server';
import { EMAIL_RE, clean, deliverLead, isRateLimited, type ConfirmationEmail, type LeadRecord } from '@/lib/leads';
import { RESPONSE_PROMISE, REVIEW_CALL, SERVICES, SITE_URL } from '@/lib/site';

interface FailedCheck { category?: string; label?: string; detail?: string; fix?: string; severity?: string }
interface Strength { label?: string }

function list<T>(v: unknown, max = 12): T[] {
  return Array.isArray(v) ? (v.slice(0, max) as T[]) : [];
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many submissions. Please try again later or email us.' }, { status: 429 });
  }

  try {
    const body = await request.json();

    // Honeypot: real people never see or fill this field.
    if (clean(body?.company_fax)) return NextResponse.json({ success: true });

    const email = clean(body?.email, 200);
    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    const name = clean(body?.name, 120);
    const phone = clean(body?.phone, 40);
    const source = clean(body?.source, 60) ?? 'unknown';
    const landingPage = clean(body?.landingPage);
    const referrer = clean(body?.referrer);

    let lead: LeadRecord;
    let subject: string;
    let confirmation: ConfirmationEmail | undefined;

    if (source === 'admission-score') {
      const score = typeof body?.score === 'number' ? body.score : undefined;
      const site = clean(body?.scannedUrl);
      const failed = list<FailedCheck>(body?.failedChecks);
      const strengths = list<Strength>(body?.strengths, 8);
      const categoryScores = list<{ label?: string; score?: number | null }>(body?.categoryScores, 8);

      lead = {
        source, name, email, phone, landingPage, referrer,
        fields: [
          ['Scanned site', site],
          ['Admission Score', score !== undefined ? `${score}/100` : undefined],
          ['City', clean(body?.city, 80)],
          ['Exam / course focus', clean(body?.examFocus, 80)],
        ],
        sections: [
          ['Category scores', categoryScores.map((c) => `- ${c.label}: ${c.score ?? 'not measured'}`).join('\n')],
          ['Issues found (most urgent first)', failed.map((c) => `- [${c.severity ?? '-'}] ${c.label} — ${c.detail ?? ''}`).join('\n')],
          ['Working well', strengths.map((s) => `- ${s.label}`).join('\n')],
        ],
      };
      subject = `New Admission Score lead — ${site ?? 'unknown site'}${score !== undefined ? ` (${score}/100)` : ''}`;
      confirmation = {
        subject: `Your Admission Score report${site ? ` for ${site}` : ''}`,
        text: [
          `Hi ${name ?? 'there'},`,
          '',
          `Here is your Admission Score report${site ? ` for ${site}` : ''}${score !== undefined ? `: ${score}/100` : ''}.`,
          '',
          strengths.length ? `WHAT'S WORKING\n${strengths.map((s) => `✓ ${s.label}`).join('\n')}\n` : '',
          failed.length
            ? `FIX THESE FIRST\n${failed
                .map((c, i) => `${i + 1}. ${c.label}${c.severity ? ` (${c.severity})` : ''}\n   Why it matters: ${c.detail ?? ''}${c.fix ? `\n   How to fix: ${c.fix}` : ''}`)
                .join('\n\n')}\n`
            : 'We found no major issues on the page we scanned.\n',
          `Want a second pair of eyes? Reply to this email or book ${REVIEW_CALL}: ${SITE_URL}/contact?service=not-sure${site ? `&site=${encodeURIComponent(site)}` : ''}`,
          '',
          'Note: the score checks your homepage automatically. A human review also looks at course pages, Google Business Profile and how enquiries are followed up.',
        ].join('\n'),
      };
    } else if (source === 'contact') {
      const serviceIds = list<string>(body?.services, 4).filter((id) => SERVICES.some((s) => s.id === id));
      const serviceLabels = serviceIds.map((id) => SERVICES.find((s) => s.id === id)!.label);
      const institute = clean(body?.institute, 150);
      lead = {
        source, name, email, phone, landingPage, referrer,
        fields: [
          ['Interested in', serviceLabels.join(', ') || 'Not specified'],
          ['Institute', institute],
          ['City', clean(body?.city, 80)],
          ['Website', clean(body?.website, 200)],
          ['Courses / exams', clean(body?.courses, 200)],
          ['Branches', clean(body?.branches, 20)],
          ['Monthly budget', clean(body?.budget, 60)],
          ['Timeline', clean(body?.timeline, 60)],
          ['Preferred contact', clean(body?.contactPref, 30)],
          ['Admission Score context', clean(body?.scoreContext, 120)],
        ],
        sections: [['Message', clean(body?.message, 3000) ?? '']],
      };
      subject = `New project enquiry — ${serviceLabels.join(' + ') || 'general'}${institute ? ` · ${institute}` : ''}`;
      confirmation = {
        subject: 'We received your enquiry — here is what happens next',
        text: [
          `Hi ${name ?? 'there'},`,
          '',
          `Thanks for contacting ErnestPath${institute ? ` about ${institute}` : ''}. We've received your enquiry${serviceLabels.length ? ` about ${serviceLabels.join(', ')}` : ''}.`,
          '',
          'What happens next:',
          `1. We review your website and current search presence before we speak, so the call is useful.`,
          `2. We contact you ${RESPONSE_PROMISE} to arrange ${REVIEW_CALL}.`,
          '3. If there is a fit, you get a written scope with deliverables, timeline and price — no obligation.',
          '',
          `In the meantime, you can run a free Admission Score on your site: ${SITE_URL}/tools/admission-score`,
        ].join('\n'),
      };
    } else {
      // Academy and any other forms.
      const course = clean(body?.course, 80);
      lead = {
        source, name, email, phone, landingPage, referrer,
        fields: [['Course', course], ['Track', clean(body?.track, 40)]],
      };
      subject = `New Academy enquiry — ${course ?? source}`;
      confirmation = {
        subject: 'Your ErnestPath Academy spot request',
        text: [
          `Hi ${name ?? 'there'},`,
          '',
          `Thanks for your interest in the ErnestPath Academy${course ? ` ${course.replace(/-/g, ' ')}` : ''} live classes.`,
          `We'll contact you ${RESPONSE_PROMISE} with batch dates, fees and next steps.`,
          '',
          `Meanwhile, the free lessons are open: ${SITE_URL}/academy`,
        ].join('\n'),
      };
    }

    const result = await deliverLead(lead, subject, confirmation);
    // Even if delivery failed, the lead is in the server logs; never dead-end the visitor.
    return NextResponse.json({ success: true, emailedCopy: result.confirmationSent });
  } catch (err) {
    console.error('Leads route error:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again or email us.' }, { status: 500 });
  }
}
