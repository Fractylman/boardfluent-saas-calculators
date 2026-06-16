export interface ArrFromMrrOptions {
  /** Monthly recurring revenue. Must be positive. */
  mrr: number;
}

export interface MrrFromArrOptions {
  /** Annual recurring revenue. Must be positive. */
  arr: number;
}

export interface ArpaOptions {
  /** Total recurring revenue for the period (MRR or ARR). Must be positive. */
  recurringRevenue: number;
  /** Number of active paying accounts. Must be positive. */
  accounts: number;
}

/**
 * ARR from MRR
 *
 * Definition: MRR * 12. Annualizes monthly recurring revenue. Used when the business
 * tracks cohorts and billing monthly but reports to boards in ARR terms.
 *
 * Where teams go wrong: annualizing a single month that had one-time spikes in new
 * business or churn. Use a trailing average MRR if the month is not representative.
 *
 * Healthy range: ARR and MRR are translations, not metrics with a range. The growth
 * rate and NRR around them are what boards evaluate.
 */
export function arrFromMrr({ mrr }: ArrFromMrrOptions): number {
  if (!mrr && mrr !== 0) {
    throw new Error("arrFromMrr: mrr is required");
  }
  if (mrr <= 0) {
    throw new Error("arrFromMrr: mrr must be positive");
  }
  return mrr * 12;
}

/**
 * MRR from ARR
 *
 * Definition: ARR / 12. Converts annual recurring revenue to a monthly figure, useful
 * for aligning ARR-billed contracts with monthly operating metrics.
 *
 * Where teams go wrong: mixing MRR from monthly-billed contracts with ARR/12 from
 * annual contracts without disclosing the blended nature of the base. Billing cadence
 * differences affect cash flow but should not affect the MRR number.
 *
 * Healthy range: see arrFromMrr.
 */
export function mrrFromArr({ arr }: MrrFromArrOptions): number {
  if (!arr && arr !== 0) {
    throw new Error("mrrFromArr: arr is required");
  }
  if (arr <= 0) {
    throw new Error("mrrFromArr: arr must be positive");
  }
  return arr / 12;
}

/**
 * Average Revenue Per Account (ARPA)
 *
 * Definition: recurringRevenue / accounts. Tracks average contract size across the
 * base. Often used alongside ICP analysis to monitor mix shift (upmarket vs. SMB).
 *
 * Where teams go wrong: including one-time fees, professional services, or usage
 * overages in the numerator when tracking pure recurring ARPA. Non-recurring revenue
 * should be broken out separately.
 *
 * Healthy ranges: highly segment-dependent. What matters is whether ARPA is growing
 * (good) or compressing (investigate ICP drift or pricing pressure).
 */
export function arpa({ recurringRevenue, accounts }: ArpaOptions): number {
  if (!recurringRevenue && recurringRevenue !== 0) {
    throw new Error("arpa: recurringRevenue is required");
  }
  if (recurringRevenue <= 0) {
    throw new Error("arpa: recurringRevenue must be positive");
  }
  if (!accounts && accounts !== 0) {
    throw new Error("arpa: accounts is required");
  }
  if (accounts <= 0) {
    throw new Error("arpa: accounts must be positive");
  }
  return recurringRevenue / accounts;
}
