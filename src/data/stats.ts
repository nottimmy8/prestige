// ─────────────────────────────────────────────────────────────────────────────
// Headline numbers shown in the Our Vision section.
//
// ⚠️  PLACEHOLDER — these figures are illustrative, not real. Replace them with
// numbers you can stand behind before the site goes live.
// ─────────────────────────────────────────────────────────────────────────────

export interface StatItem {
  id: string;
  value: number;
  /** Decimals to show while counting, e.g. 1 → "4.8". */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const STATS: StatItem[] = [
  { id: "projects", value: 120, suffix: "+", label: "Projects delivered" },
  { id: "clients", value: 40, suffix: "+", label: "Brands & clients" },
  { id: "years", value: 8, label: "Years behind the lens" },
  { id: "turnaround", value: 48, suffix: "H", label: "Avg. turnaround" },
];
