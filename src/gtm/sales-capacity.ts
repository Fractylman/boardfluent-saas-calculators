export interface SalesCapacityOptions {
  /** Number of fully ramped account executives. Must be positive. */
  rampedAes: number;
  /** Annual quota per ramped AE in the same currency as the output. Must be positive. */
  quotaPerAe: number;
  /** Expected quota attainment as a decimal (e.g. 0.75 = 75%). Must be between 0 and 1 exclusive. */
  expectedAttainment: number;
}

/**
 * Sales Capacity
 *
 * Definition: rampedAEs * quotaPerAE * expectedAttainment. The realistic ARR the
 * current ramped sales team can close in the period, given historical attainment.
 *
 * Where teams go wrong: modeling capacity at 100% attainment, which overstates
 * what the team will actually deliver. Teams rarely hit 100% in aggregate; use
 * trailing 12-month average attainment for a credible forecast.
 *
 * Also: counting reps who are still in ramp as fully productive. A rep in their
 * first 90 days contributes a fraction of full capacity; use FTE-equivalent ramped
 * headcount only, or blend partial-ramp contributions explicitly.
 *
 * Healthy ranges: use the output to compare against the bookings plan. A capacity-
 * to-plan ratio below 1.0x means the plan is at risk before any attrition.
 */
export function salesCapacity({
  rampedAes,
  quotaPerAe,
  expectedAttainment,
}: SalesCapacityOptions): number {
  if (!rampedAes && rampedAes !== 0) {
    throw new Error("salesCapacity: rampedAes is required");
  }
  if (rampedAes <= 0) {
    throw new Error("salesCapacity: rampedAes must be positive");
  }
  if (!quotaPerAe && quotaPerAe !== 0) {
    throw new Error("salesCapacity: quotaPerAe is required");
  }
  if (quotaPerAe <= 0) {
    throw new Error("salesCapacity: quotaPerAe must be positive");
  }
  if (expectedAttainment === undefined || expectedAttainment === null) {
    throw new Error("salesCapacity: expectedAttainment is required");
  }
  if (expectedAttainment <= 0 || expectedAttainment >= 1) {
    throw new Error("salesCapacity: expectedAttainment must be between 0 and 1 exclusive");
  }
  return rampedAes * quotaPerAe * expectedAttainment;
}
