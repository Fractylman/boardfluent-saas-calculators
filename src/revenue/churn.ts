export interface LogoChurnOptions {
  /** Number of customers lost during the period. Must be non-negative. */
  customersLost: number;
  /** Number of customers at the start of the period. Must be positive. */
  startingCustomers: number;
}

export interface GrossRevenueChurnOptions {
  /** MRR lost from cancellations and downgrades. Must be non-negative. */
  churnedMrr: number;
  /** MRR at the start of the period. Must be positive. */
  startingMrr: number;
}

export interface NetRevenueChurnOptions {
  /** MRR lost from cancellations and downgrades. Must be non-negative. */
  churnedMrr: number;
  /** Expansion MRR added from existing customers. Must be non-negative. */
  expansionMrr: number;
  /** MRR at the start of the period. Must be positive. */
  startingMrr: number;
}

/**
 * Logo Churn Rate
 *
 * Definition: customersLost / startingCustomers. Counts the fraction of accounts
 * that cancelled, regardless of their size. A critical leading indicator because
 * it is not obscured by expansion from large surviving accounts.
 *
 * Where teams go wrong: excluding customers who churned within their first contract
 * term as "early-life churn" and not reporting them. All lost accounts count.
 *
 * Healthy ranges (annual):
 *   - SMB: less than 15%
 *   - Mid-market: less than 8%
 *   - Enterprise: less than 3%
 */
export function logoChurn({ customersLost, startingCustomers }: LogoChurnOptions): number {
  if (customersLost === undefined || customersLost === null) {
    throw new Error("logoChurn: customersLost is required");
  }
  if (customersLost < 0) {
    throw new Error("logoChurn: customersLost must be non-negative");
  }
  if (!startingCustomers && startingCustomers !== 0) {
    throw new Error("logoChurn: startingCustomers is required");
  }
  if (startingCustomers <= 0) {
    throw new Error("logoChurn: startingCustomers must be positive");
  }
  return customersLost / startingCustomers;
}

/**
 * Gross Revenue Churn Rate
 *
 * Definition: churnedMRR / startingMRR. Measures revenue lost from the existing base
 * before any expansion is netted in. Pairs with GRR: grossRevenueChurn = 1 - GRR when
 * contraction and churn are combined as churnedMRR.
 *
 * Where teams go wrong: confusing gross revenue churn with net revenue churn. Net
 * revenue churn can be negative (a good thing) while gross revenue churn is always
 * positive. Reporting net as gross understates actual revenue at risk.
 *
 * Healthy ranges (monthly):
 *   - SMB: 1.5-2%
 *   - Mid-market: 0.5-1%
 *   - Enterprise: less than 0.5%
 */
export function grossRevenueChurn({
  churnedMrr,
  startingMrr,
}: GrossRevenueChurnOptions): number {
  if (churnedMrr === undefined || churnedMrr === null) {
    throw new Error("grossRevenueChurn: churnedMrr is required");
  }
  if (churnedMrr < 0) {
    throw new Error("grossRevenueChurn: churnedMrr must be non-negative");
  }
  if (!startingMrr && startingMrr !== 0) {
    throw new Error("grossRevenueChurn: startingMrr is required");
  }
  if (startingMrr <= 0) {
    throw new Error("grossRevenueChurn: startingMrr must be positive");
  }
  return churnedMrr / startingMrr;
}

/**
 * Net Revenue Churn Rate
 *
 * Definition: (churnedMRR - expansionMRR) / startingMRR. Revenue churn after netting
 * out expansion. Can be negative, which means the existing base is growing even before
 * new logos are added (negative churn is the holy grail of SaaS retention).
 *
 * Where teams go wrong: using net revenue churn as a retention health proxy without
 * also reporting gross churn. Negative net churn driven entirely by a handful of large
 * upsells can mask a leaky bucket at the account level.
 *
 * Healthy ranges (monthly):
 *   - Good: less than 0.5%
 *   - Great: 0% or negative
 *   - Elite: negative (expansion exceeds churn from the base)
 */
export function netRevenueChurn({
  churnedMrr,
  expansionMrr,
  startingMrr,
}: NetRevenueChurnOptions): number {
  if (churnedMrr === undefined || churnedMrr === null) {
    throw new Error("netRevenueChurn: churnedMrr is required");
  }
  if (churnedMrr < 0) {
    throw new Error("netRevenueChurn: churnedMrr must be non-negative");
  }
  if (expansionMrr === undefined || expansionMrr === null) {
    throw new Error("netRevenueChurn: expansionMrr is required");
  }
  if (expansionMrr < 0) {
    throw new Error("netRevenueChurn: expansionMrr must be non-negative");
  }
  if (!startingMrr && startingMrr !== 0) {
    throw new Error("netRevenueChurn: startingMrr is required");
  }
  if (startingMrr <= 0) {
    throw new Error("netRevenueChurn: startingMrr must be positive");
  }
  return (churnedMrr - expansionMrr) / startingMrr;
}
