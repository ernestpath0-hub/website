import type { CheerioAPI } from 'cheerio';
import { SEVERITY_WEIGHT, type CheckResult } from './types';

/** Severity-weighted pass rate, 0-100. A failed "high" check costs 3× a failed "low" one. */
export function scoreFromChecks(checks: CheckResult[]): number {
  const total = checks.reduce((s, c) => s + SEVERITY_WEIGHT[c.severity], 0);
  if (total === 0) return 0;
  const passed = checks.filter((c) => c.passed).reduce((s, c) => s + SEVERITY_WEIGHT[c.severity], 0);
  return Math.round((passed / total) * 100);
}

/** Every JSON-LD node on the page, including nodes inside @graph arrays and top-level arrays. */
export function jsonLdNodes($: CheerioAPI): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = [];
  const visit = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object') {
      const obj = value as Record<string, unknown>;
      if (obj['@type']) nodes.push(obj);
      if (obj['@graph']) visit(obj['@graph']);
    }
  };
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      visit(JSON.parse($(el).contents().text()));
    } catch {
      // Malformed JSON-LD is ignored (and is itself a problem, but not one we score).
    }
  });
  return nodes;
}

export function nodeTypes(node: Record<string, unknown>): string[] {
  const t = node['@type'];
  return (Array.isArray(t) ? t : [t]).filter((x): x is string => typeof x === 'string');
}

/** Visible text only — script, style and noscript contents excluded. */
export function visibleText($: CheerioAPI): string {
  const body = $('body').clone();
  body.find('script, style, noscript, template, svg').remove();
  return body.text().replace(/\s+/g, ' ').trim();
}
