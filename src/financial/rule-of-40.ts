export interface RuleOf40Options {
  /** Revenue growth rate as a decimal (e.g. 0.40 = 40%). */
  growthRate: number;
  /** Profit margin (operating or FCF) as a decimal (e.g. 0.05 = 5%). Can be negative. */
  profitMargin: number;
}

/**
 * Rule of 40
 *
 * Definition: the sum of a SaaS company's revenue growth rate and profit margin.
 * A score of 40 or above is the widely accepted threshold for a healthy, fundable
 * business at scale.
 *
 * Where teams go wrong: mixing time periods (e.g. LTM growth with forward-looking
 * margin) or using EBITDA margin for one company and FCF margin for another when
 * benchmarking. Pick one profit metric and apply it consistently.
 *
 * Healthy ranges:
 *   - Early stage (sub-$10M ARR): 40-60+ (growth dominates)
 *   - Growth stage ($10M-$100M ARR): 40-60
 *   - Scale ($100M+ ARR): 40+ (margin carries more weight)
 */
export function ruleOf40({ growthRate, profitMargin }: RuleOf40Options): number {
  if (growthRate === undefined || growthRate === null) {
    throw new Error("ruleOf40: growthRate is required");
  }
  if (profitMargin === undefined || profitMargin === null) {
    throw new Error("ruleOf40: profitMargin is required");
  }
  return growthRate + profitMargin;
}
