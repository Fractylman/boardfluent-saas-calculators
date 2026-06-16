export interface RunwayOptions {
  /** Cash on hand (or in the bank). Must be positive. */
  cash: number;
  /** Monthly operating expenses. Must be positive. */
  monthlyOpex: number;
  /** Monthly revenue collected in cash. Must be non-negative. */
  monthlyRevenue: number;
}

/**
 * Runway
 *
 * Definition: cash / (monthlyOpex - monthlyRevenue). The number of months the company
 * can operate at the current burn rate before running out of cash.
 *
 * Where teams go wrong: using billed revenue (recognized) instead of collected cash
 * (receipts). A company with long payment terms or heavy enterprise contracts can look
 * solvent on paper while running a cash deficit. Also: ignoring planned step-ups in
 * hiring or the impact of seasonality on revenue collection.
 *
 * Healthy ranges:
 *   - Minimum: 12 months (danger zone below this)
 *   - Comfortable: 18 months
 *   - Safe for scale: 24+ months
 *   - Start fundraising: at 12-15 months remaining
 */
export function runway({ cash, monthlyOpex, monthlyRevenue }: RunwayOptions): number {
  if (!cash && cash !== 0) {
    throw new Error("runway: cash is required");
  }
  if (cash <= 0) {
    throw new Error("runway: cash must be positive");
  }
  if (!monthlyOpex && monthlyOpex !== 0) {
    throw new Error("runway: monthlyOpex is required");
  }
  if (monthlyOpex <= 0) {
    throw new Error("runway: monthlyOpex must be positive");
  }
  if (monthlyRevenue === undefined || monthlyRevenue === null) {
    throw new Error("runway: monthlyRevenue is required");
  }
  if (monthlyRevenue < 0) {
    throw new Error("runway: monthlyRevenue must be non-negative");
  }
  const monthlyBurn = monthlyOpex - monthlyRevenue;
  if (monthlyBurn <= 0) {
    throw new Error(
      "runway: monthlyRevenue meets or exceeds monthlyOpex; the company is cash flow positive and runway is not meaningful in this context"
    );
  }
  return cash / monthlyBurn;
}
