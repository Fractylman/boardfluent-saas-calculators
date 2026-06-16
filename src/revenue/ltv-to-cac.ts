export interface LtvToCacOptions {
  /** Customer lifetime value. Must be positive. */
  ltv: number;
  /** Customer acquisition cost. Must be positive. */
  cac: number;
}

/**
 * LTV:CAC Ratio
 *
 * Definition: LTV / CAC. The canonical unit economics ratio for SaaS: how many dollars
 * of lifetime gross profit does the business earn for every dollar spent acquiring a
 * customer. Higher is better, up to a point -- very high ratios (10x+) can signal
 * underinvestment in growth.
 *
 * Where teams go wrong: computing LTV without gross margin (using revenue instead of
 * gross profit), which inflates the ratio and masks poor unit economics. See the ltv
 * and cac calculators for correct inputs.
 *
 * Healthy ranges:
 *   - Below 1x: the business destroys value on every customer
 *   - 1-3x: marginal; growth is subsidized, not earned
 *   - 3x: the commonly cited minimum for a healthy SaaS business
 *   - 3-5x: good; sustainable unit economics
 *   - 5x+: strong; consider deploying more capital into growth
 */
export function ltvToCac({ ltv, cac }: LtvToCacOptions): number {
  if (!ltv && ltv !== 0) {
    throw new Error("ltvToCac: ltv is required");
  }
  if (ltv <= 0) {
    throw new Error("ltvToCac: ltv must be positive");
  }
  if (!cac && cac !== 0) {
    throw new Error("ltvToCac: cac is required");
  }
  if (cac <= 0) {
    throw new Error("ltvToCac: cac must be positive");
  }
  return ltv / cac;
}
