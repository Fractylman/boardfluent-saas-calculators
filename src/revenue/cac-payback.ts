export interface CacPaybackOptions {
  /** Customer acquisition cost. Must be positive. */
  cac: number;
  /** Average revenue per account per month. Must be positive. */
  arpa: number;
  /** Gross margin as a decimal (e.g. 0.75 = 75%). Must be between 0 and 1 exclusive. */
  grossMargin: number;
}

/**
 * CAC Payback Period
 *
 * Definition: CAC / (ARPA * grossMargin). The number of months required to recover
 * the cost of acquiring a customer from the gross profit that customer generates.
 * Lower is better.
 *
 * Where teams go wrong: using revenue per account without applying gross margin,
 * which conflates recovering the CAC with covering the cost to serve the customer.
 * The payback is on gross profit, not revenue -- the cost to deliver the product
 * comes out before you recover acquisition cost.
 *
 * Healthy ranges (months):
 *   - SMB SaaS: less than 12 months
 *   - Mid-market SaaS: 12-18 months
 *   - Enterprise SaaS: 18-24 months (longer contracts justify longer paybacks)
 *   - Public market signal: sub-24 months is the broadly accepted benchmark
 */
export function cacPayback({ cac, arpa, grossMargin }: CacPaybackOptions): number {
  if (!cac && cac !== 0) {
    throw new Error("cacPayback: cac is required");
  }
  if (cac <= 0) {
    throw new Error("cacPayback: cac must be positive");
  }
  if (!arpa && arpa !== 0) {
    throw new Error("cacPayback: arpa is required");
  }
  if (arpa <= 0) {
    throw new Error("cacPayback: arpa must be positive");
  }
  if (grossMargin === undefined || grossMargin === null) {
    throw new Error("cacPayback: grossMargin is required");
  }
  if (grossMargin <= 0 || grossMargin >= 1) {
    throw new Error("cacPayback: grossMargin must be between 0 and 1 exclusive");
  }
  return cac / (arpa * grossMargin);
}
