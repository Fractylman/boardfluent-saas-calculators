export interface FcfMarginOptions {
  /** Free cash flow for the period. Can be negative. */
  freeCashFlow: number;
  /** Total revenue for the period. Must be positive. */
  revenue: number;
}

/**
 * Free Cash Flow Margin
 *
 * Definition: freeCashFlow / revenue. The cleanest measure of cash generation for
 * SaaS businesses, capturing the actual dollars retained after all operating and
 * capital expenditures. Preferred by public market investors over EBITDA for SaaS.
 *
 * Where teams go wrong: including customer prepayments (deferred revenue increases)
 * as FCF without disclosing it. Deferred revenue boosts cash in the near term but
 * represents an obligation, not earned profit.
 *
 * Healthy ranges:
 *   - Investing phase: negative to 0%
 *   - Breakeven: ~0-5%
 *   - Strong: 15-25%+
 *   - Elite (at scale): 25-35%+
 */
export function fcfMargin({ freeCashFlow, revenue }: FcfMarginOptions): number {
  if (freeCashFlow === undefined || freeCashFlow === null) {
    throw new Error("fcfMargin: freeCashFlow is required");
  }
  if (!revenue && revenue !== 0) {
    throw new Error("fcfMargin: revenue is required");
  }
  if (revenue <= 0) {
    throw new Error("fcfMargin: revenue must be positive");
  }
  return freeCashFlow / revenue;
}
