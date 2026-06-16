export interface NrrOptions {
  /** MRR from the cohort at the start of the period. Must be positive. */
  startingMrr: number;
  /** Expansion MRR added from that cohort during the period. Must be non-negative. */
  expansion: number;
  /** Contraction MRR (downgrades) from that cohort. Must be non-negative. */
  contraction: number;
  /** Churn MRR (cancellations) from that cohort. Must be non-negative. */
  churn: number;
}

/**
 * Net Revenue Retention (NRR)
 *
 * Definition: (startingMRR + expansion - contraction - churn) / startingMRR. Measures
 * how much of the starting revenue base is retained and grown from existing customers,
 * without counting any new logos. The single most important retention metric for SaaS
 * boards and public investors.
 *
 * Where teams go wrong: including new logo MRR in the numerator, which overstates NRR
 * and hides the true health of the existing base. NRR is a same-cohort metric only.
 *
 * Healthy ranges:
 *   - Below 90%: retention is a strategic risk; investigate immediately
 *   - 90-100%: adequate; churn is covered but there is little expansion
 *   - 100-110%: good; the base is self-sustaining
 *   - 110-120%: strong; typical for best-in-class PLG or usage-based models
 *   - 120%+: elite; the installed base drives compounding growth on its own
 */
export function nrr({ startingMrr, expansion, contraction, churn }: NrrOptions): number {
  if (!startingMrr && startingMrr !== 0) {
    throw new Error("nrr: startingMrr is required");
  }
  if (startingMrr <= 0) {
    throw new Error("nrr: startingMrr must be positive");
  }
  if (expansion === undefined || expansion === null) {
    throw new Error("nrr: expansion is required");
  }
  if (expansion < 0) {
    throw new Error("nrr: expansion must be non-negative");
  }
  if (contraction === undefined || contraction === null) {
    throw new Error("nrr: contraction is required");
  }
  if (contraction < 0) {
    throw new Error("nrr: contraction must be non-negative");
  }
  if (churn === undefined || churn === null) {
    throw new Error("nrr: churn is required");
  }
  if (churn < 0) {
    throw new Error("nrr: churn must be non-negative");
  }
  return (startingMrr + expansion - contraction - churn) / startingMrr;
}
