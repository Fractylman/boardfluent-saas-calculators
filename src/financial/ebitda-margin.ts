export interface EbitdaMarginOptions {
  /** EBITDA for the period. Can be negative. */
  ebitda: number;
  /** Total revenue for the period. Must be positive. */
  revenue: number;
}

/**
 * EBITDA Margin
 *
 * Definition: EBITDA / revenue. Measures operating profitability before non-cash and
 * financing items. Commonly used in PE-backed and late-stage SaaS for board reporting
 * and valuation benchmarking.
 *
 * Where teams go wrong: using EBITDA interchangeably with free cash flow margin without
 * disclosing the difference. Heavy capex or working capital requirements can make EBITDA
 * materially misleading as a cash proxy.
 *
 * Healthy ranges:
 *   - Growth stage: negative to 0% (acceptable while investing)
 *   - Profitable growth: 10-20%
 *   - Rule of 40 threshold: balanced with growth, 20%+ at scale
 */
export function ebitdaMargin({ ebitda, revenue }: EbitdaMarginOptions): number {
  if (ebitda === undefined || ebitda === null) {
    throw new Error("ebitdaMargin: ebitda is required");
  }
  if (!revenue && revenue !== 0) {
    throw new Error("ebitdaMargin: revenue is required");
  }
  if (revenue <= 0) {
    throw new Error("ebitdaMargin: revenue must be positive");
  }
  return ebitda / revenue;
}
