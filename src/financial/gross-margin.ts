export interface GrossMarginOptions {
  /** Total revenue for the period. Must be positive. */
  revenue: number;
  /** Cost of goods sold for the period. Must be non-negative. */
  cogs: number;
}

export interface GrossMarginResult {
  /** Gross profit in the same currency as the inputs. */
  grossProfit: number;
  /** Gross margin as a decimal (e.g. 0.78 = 78%). */
  margin: number;
}

/**
 * Gross Margin
 *
 * Definition: (revenue - COGS) / revenue. For SaaS, COGS typically includes hosting,
 * support, and customer success costs directly attributable to delivering the product.
 *
 * Where teams go wrong: excluding customer success headcount from COGS to inflate the
 * margin, or including S&M or R&D costs. COGS is the cost to deliver and support the
 * product, nothing else.
 *
 * Healthy ranges:
 *   - Infrastructure-heavy SaaS: 60-70%
 *   - Pure software SaaS: 70-85%
 *   - Elite SaaS: 80%+
 */
export function grossMargin({ revenue, cogs }: GrossMarginOptions): GrossMarginResult {
  if (!revenue && revenue !== 0) {
    throw new Error("grossMargin: revenue is required");
  }
  if (revenue <= 0) {
    throw new Error("grossMargin: revenue must be positive");
  }
  if (cogs === undefined || cogs === null) {
    throw new Error("grossMargin: cogs is required");
  }
  if (cogs < 0) {
    throw new Error("grossMargin: cogs must be non-negative");
  }
  const grossProfit = revenue - cogs;
  return { grossProfit, margin: grossProfit / revenue };
}
