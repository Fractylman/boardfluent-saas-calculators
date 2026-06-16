export interface RevenueGrowthOptions {
  /** Revenue in the current period. Must be positive. */
  currentRevenue: number;
  /** Revenue in the prior comparable period. Must be positive. */
  priorRevenue: number;
}

/**
 * Revenue Growth Rate
 *
 * Definition: (currentRevenue - priorRevenue) / priorRevenue. Typically expressed
 * year over year (YoY) for board reporting. Quarter over quarter (QoQ) growth rates
 * are useful for trend analysis but should be annualized before comparing to YoY peers.
 *
 * Where teams go wrong: reporting QoQ growth as if it were YoY, or cherry-picking a
 * base period that had unusually low revenue to inflate the growth rate. Always state
 * the comparison period.
 *
 * Healthy ranges:
 *   - Early stage: 100%+ YoY (doubling or tripling)
 *   - Growth stage: 50-100% YoY
 *   - Efficient growth: 20-50% YoY with improving margin
 *   - Scale: 20%+ sustained is strong for a public comps basket
 */
export function revenueGrowth({ currentRevenue, priorRevenue }: RevenueGrowthOptions): number {
  if (!currentRevenue && currentRevenue !== 0) {
    throw new Error("revenueGrowth: currentRevenue is required");
  }
  if (currentRevenue <= 0) {
    throw new Error("revenueGrowth: currentRevenue must be positive");
  }
  if (!priorRevenue && priorRevenue !== 0) {
    throw new Error("revenueGrowth: priorRevenue is required");
  }
  if (priorRevenue <= 0) {
    throw new Error("revenueGrowth: priorRevenue must be positive");
  }
  return (currentRevenue - priorRevenue) / priorRevenue;
}
