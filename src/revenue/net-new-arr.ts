export interface NetNewArrOptions {
  /** ARR from new logos closed in the period. Must be non-negative. */
  newArr: number;
  /** ARR from expansions (upsells, cross-sells) to existing customers. Must be non-negative. */
  expansionArr: number;
  /** ARR lost from full cancellations. Must be non-negative. */
  churnedArr: number;
  /** ARR lost from downgrades. Must be non-negative. */
  contractionArr: number;
}

/**
 * Net New ARR
 *
 * Definition: newARR + expansionARR - churnedARR - contractionARR. The single
 * scorecard number for ARR growth in a period. Captures all four ARR movements.
 *
 * Where teams go wrong: reporting only new ARR and expansion without netting out
 * churn and contraction. This makes the top-line look stronger than it is and hides
 * retention problems from the board until they are too large to ignore.
 *
 * Healthy ranges: context-dependent on base ARR. What matters is a consistent upward
 * trend quarter over quarter, and an improving ratio of expansion to churn over time.
 */
export function netNewArr({
  newArr,
  expansionArr,
  churnedArr,
  contractionArr,
}: NetNewArrOptions): number {
  if (newArr === undefined || newArr === null) {
    throw new Error("netNewArr: newArr is required");
  }
  if (newArr < 0) {
    throw new Error("netNewArr: newArr must be non-negative");
  }
  if (expansionArr === undefined || expansionArr === null) {
    throw new Error("netNewArr: expansionArr is required");
  }
  if (expansionArr < 0) {
    throw new Error("netNewArr: expansionArr must be non-negative");
  }
  if (churnedArr === undefined || churnedArr === null) {
    throw new Error("netNewArr: churnedArr is required");
  }
  if (churnedArr < 0) {
    throw new Error("netNewArr: churnedArr must be non-negative");
  }
  if (contractionArr === undefined || contractionArr === null) {
    throw new Error("netNewArr: contractionArr is required");
  }
  if (contractionArr < 0) {
    throw new Error("netNewArr: contractionArr must be non-negative");
  }
  return newArr + expansionArr - churnedArr - contractionArr;
}
