export interface MagicNumberOptions {
  /** Net new ARR added in the current period. Must be non-negative. */
  netNewArr: number;
  /** Total sales and marketing spend in the prior period. Must be positive. */
  priorPeriodSalesMarketingSpend: number;
}

/**
 * Magic Number
 *
 * Definition: netNewARR / priorPeriodSalesMarketingSpend. Measures how much net new
 * ARR is generated for each dollar of sales and marketing spend from the prior period.
 * The lag accounts for the time between spend and recognized ARR. Higher is better.
 *
 * Where teams go wrong: using the same-period S&M spend instead of the prior period,
 * which understates the efficiency of spend already deployed. Also: comparing magic
 * number across companies without verifying that both define netNewARR the same way
 * (some exclude churn; that produces a flattering but misleading result).
 *
 * Healthy ranges:
 *   - Below 0.5: invest cautiously; each dollar spent returns less than 50 cents of ARR
 *   - 0.5-0.75: acceptable; consider optimizing before scaling spend
 *   - 0.75-1.0: good; the unit economics support continued investment
 *   - 1.0+: excellent; accelerate S&M investment
 */
export function magicNumber({
  netNewArr,
  priorPeriodSalesMarketingSpend,
}: MagicNumberOptions): number {
  if (netNewArr === undefined || netNewArr === null) {
    throw new Error("magicNumber: netNewArr is required");
  }
  if (netNewArr < 0) {
    throw new Error("magicNumber: netNewArr must be non-negative");
  }
  if (!priorPeriodSalesMarketingSpend && priorPeriodSalesMarketingSpend !== 0) {
    throw new Error("magicNumber: priorPeriodSalesMarketingSpend is required");
  }
  if (priorPeriodSalesMarketingSpend <= 0) {
    throw new Error("magicNumber: priorPeriodSalesMarketingSpend must be positive");
  }
  return netNewArr / priorPeriodSalesMarketingSpend;
}
