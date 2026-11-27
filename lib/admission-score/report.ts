import { SEVERITY_WEIGHT, type AdmissionScoreResult, type CheckResult } from './types';

const CATEGORY_ORDER: Record<string, number> = { conversion: 5, local: 4, onpage: 3, technical: 2, aeo: 1 };

export type RankedCheck = CheckResult & { categoryLabel: string; categoryKey: string };

/** Failed checks, most urgent first (severity, then how much the area matters for admissions). */
export function prioritisedIssues(result: AdmissionScoreResult): RankedCheck[] {
  return result.categories
    .flatMap((cat) => cat.checks.filter((c) => !c.passed).map((c) => ({ ...c, categoryLabel: cat.label, categoryKey: cat.key })))
    .sort((a, b) =>
      SEVERITY_WEIGHT[b.severity] - SEVERITY_WEIGHT[a.severity]
      || (CATEGORY_ORDER[b.categoryKey] ?? 0) - (CATEGORY_ORDER[a.categoryKey] ?? 0));
}

/** Passed checks worth celebrating (skip the trivial ones). */
export function strengths(result: AdmissionScoreResult): RankedCheck[] {
  return result.categories
    .flatMap((cat) => cat.checks.filter((c) => c.passed && c.severity !== 'low').map((c) => ({ ...c, categoryLabel: cat.label, categoryKey: cat.key })))
    .sort((a, b) => SEVERITY_WEIGHT[b.severity] - SEVERITY_WEIGHT[a.severity]);
}
