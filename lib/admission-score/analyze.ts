import * as cheerio from 'cheerio';
import { analyzeTechnicalSEO } from './pagespeed';
import { analyzeOnPageSEO, analyzeLocalSEO, analyzeAeoVisibility, analyzeConversionFriction } from './checks';
import type { AdmissionScoreResult, CategoryResult } from './types';

// How much each area matters for an institute's admissions.
const WEIGHTS: Record<string, number> = {
  technical: 0.2,
  onpage: 0.2,
  local: 0.2,
  aeo: 0.1,
  conversion: 0.3,
};

const UA =
  'Mozilla/5.0 (compatible; ErnestPathAdmissionScore/2.0; +https://www.ernestpath.com/tools/admission-score)';

export async function runAdmissionScore(rawUrl: string, city: string, examFocus: string): Promise<AdmissionScoreResult> {
  const warnings: string[] = [];
  const requested = normalizeUrl(rawUrl);

  const page = await fetchPage(requested);
  if (!page) {
    throw new ScanError("We couldn't open that website. Check the address, or the site may be down or blocking automated visits.");
  }
  const $ = cheerio.load(page.html);
  const origin = new URL(page.finalUrl).origin;

  const [robotsTxt, llmsTxt, technical] = await Promise.all([
    fetchText(`${origin}/robots.txt`),
    fetchText(`${origin}/llms.txt`),
    analyzeTechnicalSEO(page.finalUrl, $),
  ]);
  if (technical.warning) warnings.push(technical.warning);

  const categories: CategoryResult[] = [
    analyzeConversionFriction($),
    analyzeLocalSEO($, city, examFocus),
    analyzeOnPageSEO($),
    technical.category,
    analyzeAeoVisibility($, robotsTxt, !!llmsTxt && !/<html/i.test(llmsTxt)),
  ];

  let overallScore = Math.round(categories.reduce((sum, cat) => sum + cat.score * (WEIGHTS[cat.key] ?? 0), 0));
  const noindexed = categories.some((c) => c.checks.some((ch) => ch.id === 'noindex-check' && !ch.passed));
  if (noindexed) overallScore = Math.min(overallScore, 20);

  return {
    url: page.finalUrl,
    city,
    examFocus,
    overallScore,
    verdict: verdictFor(overallScore, categories, noindexed),
    categories,
    scannedAt: new Date().toISOString(),
    warnings,
  };
}

export class ScanError extends Error {}

function verdictFor(score: number, categories: CategoryResult[], noindexed: boolean) {
  const failed = categories.flatMap((c) => c.checks.filter((ch) => !ch.passed));
  const urgent = failed.filter((c) => c.severity === 'critical' || c.severity === 'high').length;
  const passed = categories.flatMap((c) => c.checks.filter((ch) => ch.passed)).length;

  if (noindexed) {
    return {
      title: 'Google is being told to hide your homepage',
      summary: 'Fix the indexing block first — until then, no other improvement can bring you search enquiries.',
    };
  }
  if (score >= 80) {
    return {
      title: 'Strong foundation',
      summary: `${passed} checks passed. ${failed.length ? `${failed.length} smaller fix${failed.length > 1 ? 'es' : ''} will help you win more of the enquiries you already attract.` : 'Keep content and results fresh to stay ahead.'}`,
    };
  }
  if (score >= 60) {
    return {
      title: 'Good base, but enquiries are leaking',
      summary: `Students can find you, but ${urgent || failed.length} important gap${(urgent || failed.length) > 1 ? 's' : ''} are likely costing you enquiries.`,
    };
  }
  if (score >= 40) {
    return {
      title: 'Losing enquiries in several places',
      summary: `${urgent} important issue${urgent === 1 ? '' : 's'} make it harder for students to find you or contact you. The good news: most are quick to fix.`,
    };
  }
  return {
    title: 'Students will struggle to find and contact you',
    summary: `${urgent} important issue${urgent === 1 ? '' : 's'} found. Start with the first three fixes below — they make the biggest difference.`,
  };
}

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

async function fetchPage(url: string): Promise<{ html: string; finalUrl: string } | null> {
  const attempt = async (u: string) => {
    const res = await fetch(u, {
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' },
    });
    if (!res.ok) return null;
    return { html: await res.text(), finalUrl: res.url || u };
  };
  try {
    return await attempt(url);
  } catch {
    // Some small sites still only answer on http://
    if (url.startsWith('https://')) {
      try {
        return await attempt(url.replace(/^https:/, 'http:'));
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': UA } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}
