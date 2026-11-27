import type { CheerioAPI } from 'cheerio';
import type { CategoryResult, CheckResult } from './types';
import { scoreFromChecks } from './scoring';

const PSI_ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

/**
 * Technical checks. HTTPS and mobile viewport are read from the real response/HTML,
 * so they work without an API key. Speed and Lighthouse SEO need GOOGLE_PAGESPEED_API_KEY.
 */
export async function analyzeTechnicalSEO(
  finalUrl: string,
  $: CheerioAPI,
): Promise<{ category: CategoryResult; warning?: string }> {
  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY;
  const checks: CheckResult[] = [];
  let warning: string | undefined;

  const https = finalUrl.startsWith('https://');
  checks.push({
    id: 'https',
    label: 'Site is secure (HTTPS)',
    severity: 'high',
    passed: https,
    detail: https ? 'Your site loads securely over HTTPS.' : 'Your site does not load over HTTPS.',
    impact: 'Chrome marks the site "Not secure" — parents lose trust before they read a word, and Google prefers secure sites.',
    diyFix: 'Turn on the free SSL certificate in your hosting panel and redirect http:// to https://.',
    ernestPathFix: 'We set up and enforce HTTPS on every site we build or maintain.',
  });

  const viewport = $('meta[name="viewport"]').attr('content') ?? '';
  const mobileReady = /width\s*=\s*device-width/i.test(viewport);
  checks.push({
    id: 'mobile-friendly',
    label: 'Set up for mobile phones',
    severity: 'high',
    passed: mobileReady,
    detail: mobileReady
      ? 'The page tells phones to display it at mobile width.'
      : 'No mobile viewport setting found — phones may show a shrunken desktop page.',
    impact: 'Most students and parents search on their phones. A page they have to pinch and zoom loses them in seconds.',
    diyFix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> and test the site on a real phone.',
    ernestPathFix: 'Every ErnestPath site is designed mobile-first.',
  });

  if (!apiKey) {
    warning = 'Page speed was not measured in this scan.';
  } else {
    try {
      const res = await fetch(
        `${PSI_ENDPOINT}?url=${encodeURIComponent(finalUrl)}&key=${apiKey}&strategy=mobile&category=performance&category=seo`,
        { signal: AbortSignal.timeout(25000) },
      );
      if (!res.ok) throw new Error(`PageSpeed API returned ${res.status}`);
      const data = await res.json();
      const lh = data?.lighthouseResult;

      const perfScore = Math.round((lh?.categories?.performance?.score ?? 0) * 100);
      const lcp = lh?.audits?.['largest-contentful-paint']?.displayValue as string | undefined;
      checks.push({
        id: 'performance',
        label: 'Loads fast on mobile',
        severity: 'high',
        passed: perfScore >= 60,
        detail: `Mobile speed score ${perfScore}/100${lcp ? ` — main content appears in ${lcp}` : ''}.`,
        impact: "Every extra second of loading sends visitors back to Google — usually to a competing institute's listing.",
        diyFix: 'Compress large images (WebP), remove unused plugins/scripts and enable caching on your host.',
        ernestPathFix: 'We build on fast modern frameworks with a performance budget for every page.',
      });

      const seoScore = Math.round((lh?.categories?.seo?.score ?? 0) * 100);
      checks.push({
        id: 'lighthouse-seo',
        label: "Passes Google's basic SEO audit",
        severity: 'medium',
        passed: seoScore >= 85,
        detail: `Google Lighthouse SEO score ${seoScore}/100.`,
        impact: "Google's own checklist flags problems that make it harder to rank for course and location searches.",
        diyFix: 'Open the page in Chrome → DevTools → Lighthouse → SEO to see each flagged item.',
        ernestPathFix: 'We resolve every Lighthouse SEO flag as part of the build.',
      });
    } catch {
      warning = 'Page speed could not be measured — the site may be slow to respond.';
    }
  }

  return {
    category: { key: 'technical', label: 'Speed & technical', score: scoreFromChecks(checks), checks },
    warning,
  };
}
