export interface PriceRealizationOptions {
  /** The actual ARPA collected in practice. Must be positive. */
  realizedArpa: number;
  /** The published list price for the applicable tier. Must be positive. */
  listArpa: number;
}

/**
 * Price Realization
 *
 * Definition: realizedARPA / listARPA. The fraction of list price actually captured.
 * A ratio below 1.0 signals discounting; a ratio above 1.0 means the list price is
 * being exceeded (rare, typically through usage overages or negotiated add-ons).
 *
 * Where teams go wrong: comparing realized ARPA across segments without normalizing
 * for plan tier. Enterprise customers on a different SKU have a different list price;
 * mixing them produces a meaningless blended realization rate.
 *
 * Healthy ranges:
 *   - Below 0.80: heavy discounting; investigate sales-led price pressure
 *   - 0.80-0.90: moderate discounting; common in competitive markets
 *   - 0.90-0.95: light discounting; healthy for most SaaS segments
 *   - 0.95-1.0: minimal discounting; strong pricing power
 *   - Above 1.0: exceeding list; usage-based or expansion-driven
 */
export function priceRealization({ realizedArpa, listArpa }: PriceRealizationOptions): number {
  if (!realizedArpa && realizedArpa !== 0) {
    throw new Error("priceRealization: realizedArpa is required");
  }
  if (realizedArpa <= 0) {
    throw new Error("priceRealization: realizedArpa must be positive");
  }
  if (!listArpa && listArpa !== 0) {
    throw new Error("priceRealization: listArpa is required");
  }
  if (listArpa <= 0) {
    throw new Error("priceRealization: listArpa must be positive");
  }
  return realizedArpa / listArpa;
}
