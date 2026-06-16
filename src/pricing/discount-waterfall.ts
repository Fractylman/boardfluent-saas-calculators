export interface DiscountWaterfallOptions {
  /** Published list price (ARPA). Must be positive. */
  listArpa: number;
  /** Actual realized price (ARPA after all discounts). Must be positive. */
  realizedArpa: number;
}

export interface DiscountWaterfallResult {
  /** Average discount as a decimal (e.g. 0.15 = 15% off list). */
  averageDiscount: number;
  /** Realized ARPA after discounting (echoed from input for use in downstream calculations). */
  realizedArpa: number;
}

/**
 * Discount Waterfall
 *
 * Definition: averageDiscount = (listARPA - realizedARPA) / listARPA. Quantifies the
 * total discount taken from list to realized price. In a full waterfall analysis,
 * this would be broken into individual discount layers (volume, multi-year, partner,
 * competitive); this function computes the net result.
 *
 * Where teams go wrong: applying discounts to override published pricing without
 * tracking the cumulative discount depth. Over time, an undisciplined discount waterfall
 * erodes effective price and makes list pricing irrelevant -- a signal of weak GTM
 * governance that surfaces in board-level pricing reviews.
 *
 * Healthy ranges for averageDiscount:
 *   - Below 10%: tight pricing discipline
 *   - 10-20%: moderate; acceptable if driven by volume or multi-year commits
 *   - 20-30%: elevated; investigate whether it is structural or deal-specific
 *   - Above 30%: chronic discounting; revisit pricing strategy and sales incentives
 */
export function discountWaterfall({
  listArpa,
  realizedArpa,
}: DiscountWaterfallOptions): DiscountWaterfallResult {
  if (!listArpa && listArpa !== 0) {
    throw new Error("discountWaterfall: listArpa is required");
  }
  if (listArpa <= 0) {
    throw new Error("discountWaterfall: listArpa must be positive");
  }
  if (!realizedArpa && realizedArpa !== 0) {
    throw new Error("discountWaterfall: realizedArpa is required");
  }
  if (realizedArpa <= 0) {
    throw new Error("discountWaterfall: realizedArpa must be positive");
  }
  if (realizedArpa > listArpa) {
    throw new Error(
      "discountWaterfall: realizedArpa cannot exceed listArpa (use priceRealization for above-list scenarios)"
    );
  }
  return {
    averageDiscount: (listArpa - realizedArpa) / listArpa,
    realizedArpa,
  };
}
