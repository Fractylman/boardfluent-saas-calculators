export interface CacOptions {
  /** Total sales and marketing spend in the period. Must be positive. */
  salesMarketingSpend: number;
  /** Number of new customers acquired in the same period. Must be positive. */
  newCustomers: number;
}

/**
 * Customer Acquisition Cost (CAC)
 *
 * Definition: salesMarketingSpend / newCustomers. The fully loaded cost to acquire
 * one new customer. Used alongside LTV and payback period to assess unit economics.
 *
 * Where teams go wrong: using only direct ad spend and excluding sales headcount,
 * commissions, marketing ops, and tools. Understated CAC produces optimistic unit
 * economics that fall apart at scale. Use fully loaded S&M spend: all headcount,
 * programs, and overhead allocated to acquiring new customers.
 *
 * Healthy ranges: only meaningful relative to ARPA and LTV. A $50K CAC for a
 * $200K ACV enterprise deal is fine; the same CAC for a $5K ACV SMB deal is not.
 */
export function cac({ salesMarketingSpend, newCustomers }: CacOptions): number {
  if (!salesMarketingSpend && salesMarketingSpend !== 0) {
    throw new Error("cac: salesMarketingSpend is required");
  }
  if (salesMarketingSpend <= 0) {
    throw new Error("cac: salesMarketingSpend must be positive");
  }
  if (!newCustomers && newCustomers !== 0) {
    throw new Error("cac: newCustomers is required");
  }
  if (newCustomers <= 0) {
    throw new Error("cac: newCustomers must be positive");
  }
  return salesMarketingSpend / newCustomers;
}
