export interface RevenuePerEmployeeOptions {
  /** Annual recurring revenue (or total revenue) for the period. Must be positive. */
  revenue: number;
  /** Full-time equivalent headcount. Must be positive. */
  fte: number;
}

/**
 * Revenue Per Employee (RPE)
 *
 * Definition: revenue / FTE. A proxy for operational leverage and capital efficiency.
 * Boards use it to benchmark headcount productivity against peers and to pressure-test
 * hiring plans before approving budget.
 *
 * Where teams go wrong: using total headcount including contractors and part-timers
 * inconsistently across periods. Convert to FTE equivalents and apply the same method
 * every quarter. Also: comparing ARR-per-employee for one company against revenue-per-
 * employee for another inflates the ARR company's apparent productivity.
 *
 * Healthy ranges (ARR basis):
 *   - Early stage: $100K-$200K
 *   - Growth stage: $150K-$300K
 *   - Efficient at scale: $300K-$500K
 *   - Elite (Zoom, Veeva level): $500K+
 */
export function revenuePerEmployee({ revenue, fte }: RevenuePerEmployeeOptions): number {
  if (!revenue && revenue !== 0) {
    throw new Error("revenuePerEmployee: revenue is required");
  }
  if (revenue <= 0) {
    throw new Error("revenuePerEmployee: revenue must be positive");
  }
  if (!fte && fte !== 0) {
    throw new Error("revenuePerEmployee: fte is required");
  }
  if (fte <= 0) {
    throw new Error("revenuePerEmployee: fte must be positive");
  }
  return revenue / fte;
}
