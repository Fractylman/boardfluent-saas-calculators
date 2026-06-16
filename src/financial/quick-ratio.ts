export interface QuickRatioOptions {
  /** New MRR added from new customers in the period. Must be non-negative. */
  newMrr: number;
  /** Expansion MRR from existing customers (upsells, seat adds). Must be non-negative. */
  expansionMrr: number;
  /** MRR lost from full cancellations. Must be non-negative. */
  churnedMrr: number;
  /** MRR lost from downgrades (contraction). Must be non-negative. */
  contractionMrr: number;
}

/**
 * SaaS Quick Ratio
 *
 * Definition: (newMRR + expansionMRR) / (churnedMRR + contractionMRR). Coined by
 * Mamoon Hamid at Social Capital. Measures how efficiently a company grows by comparing
 * revenue added to revenue lost. Higher is better.
 *
 * Where teams go wrong: excluding contraction MRR from the denominator, which inflates
 * the ratio. Both churn and downgrades are revenue leaks; both belong in the denominator.
 * Also: using ARR changes instead of MRR changes can mask intra-period volatility.
 *
 * Healthy ranges:
 *   - Below 1: the business is shrinking
 *   - 1-2: stable but not healthy
 *   - 2-4: good; typical for growing SaaS
 *   - 4+: excellent; efficient, expansion-led growth
 */
export function quickRatio({
  newMrr,
  expansionMrr,
  churnedMrr,
  contractionMrr,
}: QuickRatioOptions): number {
  if (newMrr === undefined || newMrr === null) {
    throw new Error("quickRatio: newMrr is required");
  }
  if (newMrr < 0) {
    throw new Error("quickRatio: newMrr must be non-negative");
  }
  if (expansionMrr === undefined || expansionMrr === null) {
    throw new Error("quickRatio: expansionMrr is required");
  }
  if (expansionMrr < 0) {
    throw new Error("quickRatio: expansionMrr must be non-negative");
  }
  if (churnedMrr === undefined || churnedMrr === null) {
    throw new Error("quickRatio: churnedMrr is required");
  }
  if (churnedMrr < 0) {
    throw new Error("quickRatio: churnedMrr must be non-negative");
  }
  if (contractionMrr === undefined || contractionMrr === null) {
    throw new Error("quickRatio: contractionMrr is required");
  }
  if (contractionMrr < 0) {
    throw new Error("quickRatio: contractionMrr must be non-negative");
  }
  const denominator = churnedMrr + contractionMrr;
  if (denominator <= 0) {
    throw new Error(
      "quickRatio: churnedMrr + contractionMrr must be positive (no revenue loss means the ratio is undefined)"
    );
  }
  return (newMrr + expansionMrr) / denominator;
}
