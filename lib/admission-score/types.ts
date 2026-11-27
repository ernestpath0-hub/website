/** How much a failed check costs an institute. Drives scoring weight and ordering. */
export type Severity = 'critical' | 'high' | 'medium' | 'low';

export interface CheckResult {
  id: string;
  label: string;
  passed: boolean;
  severity: Severity;
  detail: string;
  impact?: string;
  diyFix?: string;
  ernestPathFix?: string;
}

export interface CategoryResult {
  key: string;
  label: string;
  /** 0-100, severity-weighted. */
  score: number;
  checks: CheckResult[];
}

export interface AdmissionScoreResult {
  url: string;
  city: string;
  examFocus: string;
  overallScore: number;
  verdict: { title: string; summary: string };
  categories: CategoryResult[];
  scannedAt: string;
  warnings: string[];
}

export const SEVERITY_WEIGHT: Record<Severity, number> = { critical: 6, high: 3, medium: 2, low: 1 };

export const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'Urgent',
  high: 'Important',
  medium: 'Improve',
  low: 'Minor',
};
