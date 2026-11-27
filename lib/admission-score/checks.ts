import type { CheerioAPI } from 'cheerio';
import type { CategoryResult, CheckResult } from './types';
import { jsonLdNodes, nodeTypes, scoreFromChecks, visibleText } from './scoring';

/*
 * All checks run on the homepage HTML. Content checks are pattern-based, so their
 * wording says "we couldn't find" rather than claiming something definitely doesn't exist.
 */

const ORG_TYPES = [
  'Organization', 'EducationalOrganization', 'School', 'CollegeOrUniversity', 'LocalBusiness',
  'ProfessionalService', 'Corporation', 'NGO', 'HighSchool', 'MiddleSchool', 'ElementarySchool',
];
const LOCAL_TYPES = ['LocalBusiness', 'EducationalOrganization', 'School', 'CollegeOrUniversity', 'ProfessionalService', 'HighSchool'];

// Indian mobile (+91 optional) or landline with STD code.
const PHONE_RE = /(?:\+91[\s-]?|\b0)?[6-9]\d{4}[\s-]?\d{5}\b|\b0\d{2,4}[\s-]?\d{6,8}\b/;
const PINCODE_RE = /\b[1-9]\d{2}\s?\d{3}\b/;

export function analyzeOnPageSEO($: CheerioAPI): CategoryResult {
  const checks: CheckResult[] = [];
  const text = visibleText($);

  const robotsMeta = ($('meta[name="robots"]').attr('content') ?? '').toLowerCase()
    + ' ' + ($('meta[name="googlebot"]').attr('content') ?? '').toLowerCase();
  const isNoindexed = robotsMeta.includes('noindex');
  checks.push({
    id: 'noindex-check',
    label: 'Google is allowed to show your homepage',
    severity: 'critical',
    passed: !isNoindexed,
    detail: isNoindexed
      ? 'Your homepage has a "noindex" tag — it is telling Google NOT to show it in search results.'
      : 'Your homepage is allowed to appear in Google search results.',
    impact: 'A noindexed page never appears on Google, however good it is. Usually a "discourage search engines" setting left on by mistake.',
    diyFix: 'Remove the noindex tag (in WordPress: Settings → Reading → untick "Discourage search engines").',
    ernestPathFix: 'Checking indexing blocks is the first step of every engagement.',
  });

  const title = $('title').first().text().trim();
  const titleLen = title.length;
  const titlePassed = titleLen >= 15 && titleLen <= 65;
  checks.push({
    id: 'title-tag',
    label: 'Clear page title for Google',
    severity: 'high',
    passed: titlePassed,
    detail: !title
      ? 'No page title found.'
      : titleLen < 15
        ? `Your title "${title}" is too short to tell searchers what you offer.`
        : titleLen > 65
          ? `Your title is ${titleLen} characters — Google cuts it off around 60: "${title.slice(0, 60)}…"`
          : `Your title "${title}" is a good length.`,
    impact: 'The title is the blue headline people click in Google. Vague or cut-off titles lose clicks to competitors.',
    diyFix: 'Write a 40–60 character title with your main course and city, e.g. "NEET Coaching in Kukatpally | Your Institute".',
    ernestPathFix: 'We write and test titles for every page we optimise.',
  });

  const metaDesc = $('meta[name="description"]').attr('content')?.trim() ?? '';
  const metaLen = metaDesc.length;
  checks.push({
    id: 'meta-description',
    label: 'Persuasive search description',
    severity: 'medium',
    passed: metaLen >= 70 && metaLen <= 165,
    detail: !metaDesc
      ? 'No meta description — Google will pick random text from your page.'
      : metaLen < 70
        ? `Your description is only ${metaLen} characters — too short to persuade.`
        : metaLen > 165
          ? `Your description is ${metaLen} characters and will be cut off.`
          : `Your description is a good length (${metaLen} characters).`,
    impact: 'This is your two-line pitch under the title in Google. A strong one wins the click over the institute above you.',
    diyFix: 'Write 120–155 characters naming your course, city, a proof point (results, years) and a call to action.',
    ernestPathFix: 'Every page we build ships with a written meta description.',
  });

  const h1Count = $('h1').length;
  checks.push({
    id: 'h1-structure',
    label: 'One main heading (H1)',
    severity: 'medium',
    passed: h1Count === 1,
    detail: h1Count === 0 ? 'No main heading (H1) found.' : h1Count > 1 ? `${h1Count} main headings (H1) found — there should be one.` : 'Exactly one main heading (H1).',
    impact: 'The H1 tells Google what the page is about. None, or several, blurs that signal.',
    diyFix: 'Use one H1 per page that names what you teach and where, e.g. "NEET & JEE Coaching in Hyderabad".',
    ernestPathFix: 'We structure headings correctly on every page.',
  });

  const words = text.split(' ').filter(Boolean).length;
  checks.push({
    id: 'content-depth',
    label: 'Enough useful content',
    severity: 'medium',
    passed: words >= 300,
    detail: `About ${words} words of visible text on your homepage.`,
    impact: 'Thin pages look low-effort to Google and give parents too little to decide on — fuller pages from competitors outrank you.',
    diyFix: 'Add real detail: courses and batches, faculty, results, location, fees approach and FAQs.',
    ernestPathFix: 'We write full page content as part of every build.',
  });

  const images = $('img');
  const missingAlt = images.filter((_, el) => !$(el).attr('alt')?.trim()).length;
  checks.push({
    id: 'image-alt-text',
    label: 'Images are described for Google',
    severity: 'low',
    passed: images.length === 0 || missingAlt / images.length < 0.2,
    detail: images.length === 0 ? 'No images found on the page.' : `${missingAlt} of ${images.length} images have no description (alt text).`,
    impact: 'Undescribed campus, faculty and topper photos are invisible to Google Images and screen readers.',
    diyFix: 'Add short descriptive alt text, e.g. "NEET 2025 toppers at our Kukatpally branch".',
    ernestPathFix: 'We add alt text to every image during the build.',
  });

  return { key: 'onpage', label: 'Google search basics', score: scoreFromChecks(checks), checks };
}

export function analyzeLocalSEO($: CheerioAPI, city: string, examFocus: string): CategoryResult {
  const checks: CheckResult[] = [];
  const text = visibleText($).toLowerCase();
  const html = $.html();
  const nodes = jsonLdNodes($);

  if (city.trim()) {
    const found = text.includes(city.trim().toLowerCase());
    checks.push({
      id: 'city-keyword',
      label: `Mentions ${city.trim()}`,
      severity: 'high',
      passed: found,
      detail: found ? `${city.trim()} is mentioned on your homepage.` : `We couldn't find "${city.trim()}" in your homepage text.`,
      impact: `Students search "${examFocus.trim() || 'coaching'} in ${city.trim()}". If your page never says ${city.trim()}, Google has little reason to show you for it.`,
      diyFix: `Mention ${city.trim()} (and your area, e.g. the locality) in the main heading and first paragraph, not only in the address.`,
      ernestPathFix: 'We build location pages for each city and branch you serve.',
    });
  }

  if (examFocus.trim()) {
    const found = text.includes(examFocus.trim().toLowerCase());
    checks.push({
      id: 'exam-keyword',
      label: `Mentions ${examFocus.trim()}`,
      severity: 'high',
      passed: found,
      detail: found ? `${examFocus.trim()} is mentioned on your homepage.` : `We couldn't find "${examFocus.trim()}" in your homepage text.`,
      impact: 'You end up ranking for vague searches instead of the specific course searches that turn into admissions.',
      diyFix: `Put ${examFocus.trim()} in your homepage heading and link to a dedicated ${examFocus.trim()} course page.`,
      ernestPathFix: 'We create a dedicated, search-ready page for each course and exam.',
    });
  }

  const hasPhone = /href=["']tel:/i.test(html) || PHONE_RE.test(visibleText($));
  checks.push({
    id: 'nap-consistency',
    label: 'Phone number visible',
    severity: 'high',
    passed: hasPhone,
    detail: hasPhone ? 'A phone number is visible on your homepage.' : "We couldn't find a phone number on your homepage.",
    impact: 'Parents want to call before they visit. No number means lost calls and a weaker local signal for Google Maps.',
    diyFix: 'Show your phone number in plain text in the header and footer, as a tap-to-call link.',
    ernestPathFix: 'We keep name, address and phone consistent across your site and listings.',
  });

  const hasAddress = /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(html) || PINCODE_RE.test(visibleText($))
    || nodes.some((n) => !!n.address);
  checks.push({
    id: 'address-map',
    label: 'Address or map shown',
    severity: 'medium',
    passed: hasAddress,
    detail: hasAddress ? 'An address, pincode or Google Maps link was found.' : "We couldn't find an address, pincode or map on your homepage.",
    impact: 'Offline coaching is chosen by distance. Without a clear address, parents can\'t judge if you are near them.',
    diyFix: 'Add each branch address with pincode and a "Get directions" Google Maps link.',
    ernestPathFix: 'We build branch sections and pages with maps, directions and timings.',
  });

  const hasLocalSchema = nodes.some((n) => nodeTypes(n).some((t) => LOCAL_TYPES.includes(t)) && !!n.address);
  checks.push({
    id: 'local-schema',
    label: 'Location data for Google (schema)',
    severity: 'medium',
    passed: hasLocalSchema,
    detail: hasLocalSchema ? 'Structured location data (address) found.' : 'No structured location data (LocalBusiness / EducationalOrganization with address) found.',
    impact: 'This hidden data helps Google connect your website to your Maps listing and show your branch for local searches.',
    diyFix: 'Add LocalBusiness or EducationalOrganization JSON-LD with name, address, phone and opening hours.',
    ernestPathFix: 'We add structured data for every branch.',
  });

  return { key: 'local', label: 'Local visibility', score: scoreFromChecks(checks), checks };
}

export function analyzeAeoVisibility($: CheerioAPI, robotsTxt: string | null, llmsTxtExists: boolean): CategoryResult {
  const checks: CheckResult[] = [];
  const nodes = jsonLdNodes($);
  const types = new Set(nodes.flatMap(nodeTypes));

  const hasOrg = [...types].some((t) => ORG_TYPES.includes(t));
  checks.push({
    id: 'org-schema',
    label: 'Identity data for Google & AI (schema)',
    severity: 'medium',
    passed: hasOrg,
    detail: hasOrg ? `Found structured data: ${[...types].slice(0, 6).join(', ')}.` : types.size ? `Structured data found (${[...types].slice(0, 4).join(', ')}) but nothing that identifies your institute.` : 'No structured data found on your homepage.',
    impact: 'Search engines and AI assistants use this to confirm who you are, what you teach and where.',
    diyFix: 'Add Organization or EducationalOrganization JSON-LD with your name, logo, phone and social profiles.',
    ernestPathFix: 'We add identity schema site-wide.',
  });

  const hasFaqSchema = types.has('FAQPage');
  const hasFaqContent = /\bfaq|frequently asked/i.test(visibleText($));
  checks.push({
    id: 'faq-schema',
    label: 'Answers to common questions',
    severity: 'medium',
    passed: hasFaqSchema || hasFaqContent,
    detail: hasFaqSchema ? 'FAQ section with FAQ schema found.' : hasFaqContent ? 'An FAQ section was found (adding FAQ schema would make it stronger).' : "We couldn't find an FAQ section.",
    impact: 'Parents ask the same questions (fees, batch size, timings, online vs offline). Clear answers win AI and Google answer boxes — and save your counsellors time.',
    diyFix: 'Add 6–8 real questions parents ask, with short direct answers, and mark them up with FAQPage schema.',
    ernestPathFix: 'We write FAQ sections from your counsellors\' real questions.',
  });

  // Only flag when a dedicated AI-crawler group disallows the whole site.
  const blocksAi = robotsTxt ? aiCrawlersBlocked(robotsTxt) : false;
  checks.push({
    id: 'ai-crawler-access',
    label: 'AI assistants can read your site',
    severity: 'medium',
    passed: !blocksAi,
    detail: blocksAi ? 'Your robots.txt blocks AI crawlers (e.g. GPTBot) from the whole site.' : 'AI crawlers are not blocked.',
    impact: 'Students increasingly ask ChatGPT and Google AI for coaching recommendations. Blocked sites can\'t be described accurately.',
    diyFix: 'Remove "Disallow: /" rules for GPTBot / Google-Extended in robots.txt, unless you blocked them on purpose.',
    ernestPathFix: 'We configure crawler access deliberately.',
  });

  checks.push({
    id: 'llms-txt',
    label: 'AI summary file (llms.txt)',
    severity: 'low',
    passed: llmsTxtExists,
    detail: llmsTxtExists ? 'llms.txt found.' : 'No llms.txt — few sites have one yet, so this is a quick edge, not a problem.',
    impact: 'A short plain-text summary helps AI tools describe your courses and locations correctly.',
    diyFix: 'Add /llms.txt listing your courses, branches and key pages.',
    ernestPathFix: 'We add llms.txt as standard.',
  });

  return { key: 'aeo', label: 'AI search readiness', score: scoreFromChecks(checks), checks };
}

export function analyzeConversionFriction($: CheerioAPI): CategoryResult {
  const checks: CheckResult[] = [];
  const html = $.html();
  const text = visibleText($);

  const forms = $('form');
  // Count what a visitor actually fills in: skip hidden/honeypot inputs, count each radio/checkbox group once.
  const radioGroups = new Set<string>();
  const fieldCount = $('form input, form select, form textarea').filter((_, el) => {
    const $el = $(el);
    const type = ($el.attr('type') ?? '').toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(type)) return false;
    if ($el.attr('tabindex') === '-1' || $el.attr('aria-hidden') === 'true' || /\b(hidden|sr-only)\b/.test($el.attr('class') ?? '') && type !== 'radio' && type !== 'checkbox') return false;
    if (type === 'radio' || type === 'checkbox') {
      const group = $el.attr('name') ?? $el.attr('id') ?? '';
      if (radioGroups.has(group)) return false;
      radioGroups.add(group);
    }
    return true;
  }).length;
  const hasForm = forms.length > 0 && fieldCount > 0;
  checks.push({
    id: 'enquiry-form',
    label: 'Enquiry form on the homepage',
    severity: 'high',
    passed: hasForm,
    detail: hasForm ? 'An enquiry form is on your homepage.' : "We couldn't find an enquiry form on your homepage (forms loaded inside pop-ups or third-party widgets may not be detected).",
    impact: 'Many parents enquire late at night. Without a form they must call during office hours — or they move on.',
    diyFix: 'Add a short form near the top: name, phone, course. Send submissions to WhatsApp or email instantly.',
    ernestPathFix: 'We build enquiry forms that notify your counsellors within seconds.',
  });

  if (hasForm) {
    checks.push({
      id: 'form-friction',
      label: 'Short form (5 fields or fewer)',
      severity: 'medium',
      passed: fieldCount <= 5,
      detail: fieldCount <= 5 ? `Your form asks for ${fieldCount} fields — nice and short.` : `Your form asks for about ${fieldCount} fields.`,
      impact: 'Every extra field loses submissions. Ask for the minimum; counsellors can collect the rest on the call.',
      diyFix: 'Cut the form to name, phone and course interest.',
      ernestPathFix: 'We design and test forms for completion rate.',
    });
  }

  const hasWhatsApp = /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(html);
  const hasTel = /href=["']tel:/i.test(html);
  checks.push({
    id: 'direct-contact',
    label: 'One-tap call or WhatsApp',
    severity: 'high',
    passed: hasWhatsApp || hasTel,
    detail: hasWhatsApp && hasTel ? 'Tap-to-call and WhatsApp links found.' : hasWhatsApp ? 'A WhatsApp link was found.' : hasTel ? 'A tap-to-call link was found.' : 'No tap-to-call or WhatsApp link found.',
    impact: 'On a phone, one tap beats copying a number. Most coaching enquiries in India start on WhatsApp.',
    diyFix: 'Add a WhatsApp button (https://wa.me/91XXXXXXXXXX) and make your number a tel: link.',
    ernestPathFix: 'Every site we build has one-tap call and WhatsApp.',
  });

  const hasProof = /\b(results?|toppers?|selections?|selected|all india rank|\bAIR\b|rank(?:ers|ed)?|testimonials?|reviews?|success stor(?:y|ies)|placements?|placed|alumni)\b/i.test(text);
  checks.push({
    id: 'proof',
    label: 'Results or reviews shown',
    severity: 'high',
    passed: hasProof,
    detail: hasProof ? 'Results, toppers, reviews or placements are mentioned.' : "We couldn't find results, toppers, reviews or placements on your homepage.",
    impact: 'Parents choose coaching on proof. Without visible results or reviews, you compete on price alone.',
    diyFix: 'Show recent results with names, photos and year (with permission) and link your Google reviews.',
    ernestPathFix: 'We build results and review sections that stay accurate and up to date.',
  });

  const hasNextStep = /\b(free demo|demo class|book (?:a )?(?:free )?(?:demo|call|visit|seat|consultation|review|session)|trial class|counsell?ing|enquire now|enquiry|admissions? open|apply now|register now|free consultation|free review|review call|get a quote|request a callback)\b/i.test(text);
  checks.push({
    id: 'next-step',
    label: 'Clear next step (demo / counselling)',
    severity: 'medium',
    passed: hasNextStep,
    detail: hasNextStep ? 'A clear next step (demo class, counselling or enquiry) is offered.' : "We couldn't find an offer like a free demo class or counselling session.",
    impact: 'A free demo or counselling call is a low-risk first step. Without one, visitors must decide to join straight away — most won\'t.',
    diyFix: 'Offer "Book a free demo class" or "Free counselling session" as your main button.',
    ernestPathFix: 'We design the enquiry journey around a clear first step.',
  });

  const hasBatchInfo = /\b(fees?|fee structure|batch(?:es)?|timings?|schedule|duration|weekend|starts? on)\b/i.test(text);
  checks.push({
    id: 'batch-info',
    label: 'Batches, timings or fees mentioned',
    severity: 'medium',
    passed: hasBatchInfo,
    detail: hasBatchInfo ? 'Batch, timing or fee information is mentioned.' : "We couldn't find batch, timing or fee information.",
    impact: '"When does the next batch start?" and "What are the fees?" are the top questions. Hiding them sends parents to competitors who answer.',
    diyFix: 'List upcoming batch dates and timings; give a fee range or "fees from ₹X" if you can.',
    ernestPathFix: 'We build batch and fee sections that are easy to keep updated.',
  });

  return { key: 'conversion', label: 'Enquiry journey', score: scoreFromChecks(checks), checks };
}

const AI_AGENTS = ['gptbot', 'chatgpt-user', 'oai-searchbot', 'google-extended', 'ccbot', 'claudebot', 'perplexitybot'];

/** True when a robots.txt group that names an AI crawler disallows the whole site. */
function aiCrawlersBlocked(robotsTxt: string): boolean {
  let agents: string[] = [];
  let inRules = false;
  for (const raw of robotsTxt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim();
    if (!line) continue;
    const [key, ...rest] = line.split(':');
    const value = rest.join(':').trim().toLowerCase();
    if (key.trim().toLowerCase() === 'user-agent') {
      if (inRules) { agents = []; inRules = false; }
      agents.push(value);
    } else {
      inRules = true;
      if (key.trim().toLowerCase() === 'disallow' && value === '/' && agents.some((a) => AI_AGENTS.includes(a))) return true;
    }
  }
  return false;
}
