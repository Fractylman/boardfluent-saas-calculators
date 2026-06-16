export interface LtvOptions {
  /** Average revenue per account per month. Must be positive. */
  arpa: number;
  /** Gross margin as a decimal (e.g. 0.75 = 75%). Must be between 0 and 1 exclusive. */
  grossMargin: number;
  /** Monthly customer churn rate as a decimal (e.g. 0.02 = 2%). Must be positive. */
  churnRate: number;
}

/**
 * Customer Lifetime Value (LTV)
 *
 * Definition: (ARPA * grossMargin) / churnRate. The present value of the gross profit
 * a customer generates over their expected lifetime with the business. The lifetime is
 * implied as 1 / churnRate (in months when ARPA and churn are monthly).
 *
 * Where teams go wrong: using revenue per account instead of gross-profit-adjusted
 * revenue, which ignores the cost to serve. Also: using annual churn rate with monthly
 * ARPA without converting units first -- the output will be off by a factor of 12.
 * Keep units consistent: all monthly or all annual.
 *
 * Healthy ranges: LTV is only meaningful relative to CAC. The LTV:CAC ratio is the
 * benchmark metric. In isolation, aim for LTV to be at least 3x CAC.
 */
export function ltv({ arpa, grossMargin, churnRate }: LtvOptions): number {
  if (!arpa && arpa !== 0) {
    throw new Error("ltv: arpa is required");
  }
  if (arpa <= 0) {
    throw new Error("ltv: arpa must be positive");
  }
  if (grossMargin === undefined || grossMargin === null) {
    throw new Error("ltv: grossMargin is required");
  }
  if (grossMargin <= 0 || grossMargin >= 1) {
    throw new Error("ltv: grossMargin must be between 0 and 1 exclusive");
  }
  if (!churnRate && churnRate !== 0) {
    throw new Error("ltv: churnRate is required");
  }
  if (churnRate <= 0) {
    throw new Error("ltv: churnRate must be positive");
  }
  return (arpa * grossMargin) / churnRate;
}
