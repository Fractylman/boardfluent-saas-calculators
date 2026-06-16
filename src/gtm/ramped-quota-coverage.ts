export interface RampedQuotaCoverageOptions {
  /** Realistic bookings capacity from ramped reps (see salesCapacity). Must be positive. */
  rampedCapacity: number;
  /** Bookings target for the period. Must be positive. */
  bookingsPlan: number;
}

/**
 * Ramped Quota Coverage
 *
 * Definition: rampedCapacity / bookingsPlan. The ratio of what the ramped team can
 * realistically close to what the plan requires. A coverage ratio below 1.0x means
 * the plan has a structural capacity gap before accounting for any attrition.
 *
 * Where teams go wrong: using total quota (all reps, fully ramped, at 100% attainment)
 * as the numerator. That ignores ramp time and historical attainment rates and makes
 * the coverage look artificially high. Always use realized capacity (see salesCapacity)
 * as the numerator.
 *
 * Healthy ranges:
 *   - Below 1.0x: plan is at risk; add headcount or adjust plan
 *   - 1.0-1.2x: tight but achievable if attainment is consistent
 *   - 1.2-1.5x: comfortable; absorbs normal attrition and ramp variability
 *   - Above 1.5x: indicates either over-hiring or an overly conservative plan
 */
export function rampedQuotaCoverage({
  rampedCapacity,
  bookingsPlan,
}: RampedQuotaCoverageOptions): number {
  if (!rampedCapacity && rampedCapacity !== 0) {
    throw new Error("rampedQuotaCoverage: rampedCapacity is required");
  }
  if (rampedCapacity <= 0) {
    throw new Error("rampedQuotaCoverage: rampedCapacity must be positive");
  }
  if (!bookingsPlan && bookingsPlan !== 0) {
    throw new Error("rampedQuotaCoverage: bookingsPlan is required");
  }
  if (bookingsPlan <= 0) {
    throw new Error("rampedQuotaCoverage: bookingsPlan must be positive");
  }
  return rampedCapacity / bookingsPlan;
}
