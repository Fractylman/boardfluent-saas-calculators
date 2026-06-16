export interface TopSegmentShareOptions {
  /** Revenue from the largest single segment. Must be positive. */
  topSegmentRevenue: number;
  /** Total revenue across all segments. Must be positive. */
  totalRevenue: number;
}

export interface HerfindahlIndexOptions {
  /** Array of revenue figures for each segment. Each must be non-negative; at least one must be positive. */
  segmentRevenues: number[];
}

/**
 * Top Segment Revenue Share
 *
 * Definition: topSegmentRevenue / totalRevenue. The fraction of revenue concentrated
 * in the single largest segment (by vertical, geo, use-case, or size tier). A proxy
 * for concentration risk: how exposed the business is if that segment slows down.
 *
 * Where teams go wrong: defining "segment" inconsistently across periods (e.g. using
 * vertical one quarter and size tier the next). Pick a taxonomy and keep it.
 *
 * Healthy ranges:
 *   - Below 40%: diversified; manageable concentration
 *   - 40-60%: moderate concentration; monitor closely
 *   - Above 60%: high concentration; a strategic risk for boards to flag
 */
export function topSegmentShare({
  topSegmentRevenue,
  totalRevenue,
}: TopSegmentShareOptions): number {
  if (!topSegmentRevenue && topSegmentRevenue !== 0) {
    throw new Error("topSegmentShare: topSegmentRevenue is required");
  }
  if (topSegmentRevenue <= 0) {
    throw new Error("topSegmentShare: topSegmentRevenue must be positive");
  }
  if (!totalRevenue && totalRevenue !== 0) {
    throw new Error("topSegmentShare: totalRevenue is required");
  }
  if (totalRevenue <= 0) {
    throw new Error("topSegmentShare: totalRevenue must be positive");
  }
  if (topSegmentRevenue > totalRevenue) {
    throw new Error(
      "topSegmentShare: topSegmentRevenue cannot exceed totalRevenue"
    );
  }
  return topSegmentRevenue / totalRevenue;
}

/**
 * Herfindahl-Hirschman Index (HHI) for Revenue Segments
 *
 * Definition: sum of squared revenue shares across all segments. Ranges from 0 (perfect
 * diversification) to 1 (single segment). Originally an antitrust measure of market
 * concentration; applied here to quantify how evenly distributed a company's revenue
 * is across its segments.
 *
 * Where teams go wrong: reporting HHI without disclosing how many segments are in the
 * calculation. A company with two equal segments scores 0.5, which looks moderate but
 * is actually high concentration when the business has only two revenue pools.
 *
 * Healthy ranges:
 *   - Below 0.15: well diversified
 *   - 0.15-0.25: moderate concentration
 *   - Above 0.25: high concentration; the installed base is narrow
 */
export function herfindahlIndex({ segmentRevenues }: HerfindahlIndexOptions): number {
  if (!Array.isArray(segmentRevenues) || segmentRevenues.length === 0) {
    throw new Error("herfindahlIndex: segmentRevenues must be a non-empty array");
  }
  for (const rev of segmentRevenues) {
    if (typeof rev !== "number" || rev < 0) {
      throw new Error(
        "herfindahlIndex: each value in segmentRevenues must be a non-negative number"
      );
    }
  }
  const total = segmentRevenues.reduce((sum, r) => sum + r, 0);
  if (total <= 0) {
    throw new Error("herfindahlIndex: segmentRevenues must sum to a positive total");
  }
  return segmentRevenues.reduce((sum, r) => sum + Math.pow(r / total, 2), 0);
}
