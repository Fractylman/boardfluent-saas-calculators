export interface RuleOfXOptions {
  /** Revenue growth rate as a decimal (e.g. 0.40 = 40%). */
  growthRate: number;
  /** Free cash flow margin as a decimal (e.g. 0.15 = 15%). Can be negative. */
  fcfMargin: number;
  /**
   * Weight applied to the growth rate. Default is 2, per the framework popularized
   * by Bessemer Venture Partners, which weights growth more heavily than FCF because
   * compounding growth creates more long-term value than equivalent near-term margin.
   */
  growthWeight?: number;
}

/**
 * Rule of X
 *
 * Definition: (growthWeight * growthRate) + fcfMargin. A refinement of Rule of 40
 * that explicitly weights growth more heavily than profitability, reflecting the
 * capital markets premium on durable top-line expansion for high-quality SaaS businesses.
 *
 * Where teams go wrong: using the Rule of X threshold (which floats with the growth
 * weight) as if it were still 40. With a 2x growth weight and the Rule of 40 bar, the
 * implied Rule of X threshold is higher -- score a peer set before drawing conclusions.
 *
 * Healthy ranges: a score above 40 is a useful starting point; at a 2x growth weight,
 * elite businesses score 60-80+.
 */
export function ruleOfX({ growthRate, fcfMargin, growthWeight = 2 }: RuleOfXOptions): number {
  if (growthRate === undefined || growthRate === null) {
    throw new Error("ruleOfX: growthRate is required");
  }
  if (fcfMargin === undefined || fcfMargin === null) {
    throw new Error("ruleOfX: fcfMargin is required");
  }
  if (growthWeight <= 0) {
    throw new Error("ruleOfX: growthWeight must be positive");
  }
  return growthWeight * growthRate + fcfMargin;
}
