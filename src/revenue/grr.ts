export interface GrrOptions {
  /** MRR from the cohort at the start of the period. Must be positive. */
  startingMrr: number;
  /** Contraction MRR (downgrades) from that cohort. Must be non-negative. */
  contraction: number;
  /** Churn MRR (cancellations) from that cohort. Must be non-negative. */
  churn: number;
}

/**
 * Gross Revenue Retention (GRR)
 *
 * Definition: (startingMRR - contraction - churn) / startingMRR. Like NRR but
 * without expansion, so it is bounded at 100%. It measures purely how well the
 * business retains what it already has, independent of upsell motion.
 *
 * Where teams go wrong: confusing GRR with NRR. Companies with strong upsell but
 * poor logo retention can report high NRR while GRR quietly signals structural
 * churn risk. Both metrics belong on the board dashboard.
 *
 * Healthy ranges:
 *   - SMB SaaS: 75-85% (higher churn tolerated if growth covers it)
 *   - Mid-market SaaS: 85-92%
 *   - Enterprise SaaS: 90-95%
 *   - Elite enterprise: 95%+
 */
export function grr({ startingMrr, contraction, churn }: GrrOptions): number {
  if (!startingMrr && startingMrr !== 0) {
    throw new Error("grr: startingMrr is required");
  }
  if (startingMrr <= 0) {
    throw new Error("grr: startingMrr must be positive");
  }
  if (contraction === undefined || contraction === null) {
    throw new Error("grr: contraction is required");
  }
  if (contraction < 0) {
    throw new Error("grr: contraction must be non-negative");
  }
  if (churn === undefined || churn === null) {
    throw new Error("grr: churn is required");
  }
  if (churn < 0) {
    throw new Error("grr: churn must be non-negative");
  }
  return (startingMrr - contraction - churn) / startingMrr;
}
