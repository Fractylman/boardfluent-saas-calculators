export interface BurnMultipleOptions {
  /** Net cash burned in the period. Must be positive (represents cash out, not in). */
  netBurn: number;
  /** Net new ARR added in the same period. Must be positive. */
  netNewArr: number;
}

/**
 * Burn Multiple
 *
 * Definition: netBurn / netNewARR. How many dollars the company burns for every dollar
 * of net new ARR added. Popularized by David Sacks as an efficiency signal during the
 * 2022 reset. Lower is better.
 *
 * Where teams go wrong: netting out revenue from burn before comparing to netNewARR.
 * Use gross cash burn (operating cash out before revenue receipts) to make the metric
 * comparable across stages and business models. Others use net burn (cash out minus
 * cash in) -- just be consistent and define the metric in your board materials.
 *
 * Healthy ranges:
 *   - Elite: less than 1x
 *   - Good: 1x-1.5x
 *   - Acceptable: 1.5x-2x
 *   - Concerning: greater than 2x (revisit GTM efficiency)
 */
export function burnMultiple({ netBurn, netNewArr }: BurnMultipleOptions): number {
  if (!netBurn && netBurn !== 0) {
    throw new Error("burnMultiple: netBurn is required");
  }
  if (netBurn <= 0) {
    throw new Error("burnMultiple: netBurn must be positive");
  }
  if (!netNewArr && netNewArr !== 0) {
    throw new Error("burnMultiple: netNewArr is required");
  }
  if (netNewArr <= 0) {
    throw new Error("burnMultiple: netNewArr must be positive");
  }
  return netBurn / netNewArr;
}
