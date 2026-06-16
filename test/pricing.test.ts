import { describe, it, expect } from "vitest";
import {
  topSegmentShare,
  herfindahlIndex,
  coverage,
  topIntegrationAttachRate,
  priceRealization,
  discountWaterfall,
} from "../src/index.js";

describe("topSegmentShare", () => {
  it("computes share of top segment", () => {
    expect(
      topSegmentShare({ topSegmentRevenue: 600_000, totalRevenue: 1_000_000 })
    ).toBeCloseTo(0.60);
  });
  it("throws when topSegmentRevenue exceeds totalRevenue", () => {
    expect(() =>
      topSegmentShare({ topSegmentRevenue: 1_100_000, totalRevenue: 1_000_000 })
    ).toThrow("cannot exceed");
  });
  it("throws when totalRevenue is zero", () => {
    expect(() =>
      topSegmentShare({ topSegmentRevenue: 0, totalRevenue: 0 })
    ).toThrow("topSegmentRevenue must be positive");
  });
});

describe("herfindahlIndex", () => {
  it("returns 1 for a monopoly (single segment)", () => {
    expect(herfindahlIndex({ segmentRevenues: [1_000_000] })).toBeCloseTo(1.0);
  });
  it("returns 0.5 for two equal segments", () => {
    expect(herfindahlIndex({ segmentRevenues: [500_000, 500_000] })).toBeCloseTo(0.5);
  });
  it("computes correct HHI for unequal segments", () => {
    // shares: 0.6, 0.3, 0.1 -> 0.36 + 0.09 + 0.01 = 0.46
    expect(
      herfindahlIndex({ segmentRevenues: [600_000, 300_000, 100_000] })
    ).toBeCloseTo(0.46);
  });
  it("throws when array is empty", () => {
    expect(() => herfindahlIndex({ segmentRevenues: [] })).toThrow("non-empty");
  });
  it("throws when a value is negative", () => {
    expect(() => herfindahlIndex({ segmentRevenues: [100_000, -1] })).toThrow("non-negative");
  });
  it("throws when all values are zero", () => {
    expect(() => herfindahlIndex({ segmentRevenues: [0, 0] })).toThrow("positive total");
  });
});

describe("coverage (integration)", () => {
  it("divides live integrations by expected", () => {
    expect(coverage({ liveIntegrations: 12, expectedIntegrations: 15 })).toBeCloseTo(0.8);
  });
  it("allows zero live integrations", () => {
    expect(coverage({ liveIntegrations: 0, expectedIntegrations: 10 })).toBe(0);
  });
  it("throws when expectedIntegrations is zero", () => {
    expect(() =>
      coverage({ liveIntegrations: 0, expectedIntegrations: 0 })
    ).toThrow("expectedIntegrations must be positive");
  });
});

describe("topIntegrationAttachRate", () => {
  it("computes attach rate", () => {
    expect(
      topIntegrationAttachRate({ accountsWithTopIntegration: 40, totalAccounts: 100 })
    ).toBeCloseTo(0.40);
  });
  it("throws when accountsWithTopIntegration exceeds totalAccounts", () => {
    expect(() =>
      topIntegrationAttachRate({ accountsWithTopIntegration: 110, totalAccounts: 100 })
    ).toThrow("cannot exceed");
  });
  it("throws when totalAccounts is zero", () => {
    expect(() =>
      topIntegrationAttachRate({ accountsWithTopIntegration: 0, totalAccounts: 0 })
    ).toThrow("totalAccounts must be positive");
  });
});

describe("priceRealization", () => {
  it("divides realized ARPA by list ARPA", () => {
    expect(priceRealization({ realizedArpa: 850, listArpa: 1_000 })).toBeCloseTo(0.85);
  });
  it("can be above 1 (usage overage)", () => {
    expect(priceRealization({ realizedArpa: 1_100, listArpa: 1_000 })).toBeCloseTo(1.10);
  });
  it("throws when listArpa is zero", () => {
    expect(() => priceRealization({ realizedArpa: 100, listArpa: 0 })).toThrow(
      "listArpa must be positive"
    );
  });
});

describe("discountWaterfall", () => {
  it("computes average discount and echoes realizedArpa", () => {
    const result = discountWaterfall({ listArpa: 1_000, realizedArpa: 800 });
    expect(result.averageDiscount).toBeCloseTo(0.20);
    expect(result.realizedArpa).toBe(800);
  });
  it("returns zero discount when fully at list price", () => {
    const result = discountWaterfall({ listArpa: 1_000, realizedArpa: 1_000 });
    expect(result.averageDiscount).toBeCloseTo(0);
  });
  it("throws when realizedArpa exceeds listArpa", () => {
    expect(() =>
      discountWaterfall({ listArpa: 1_000, realizedArpa: 1_100 })
    ).toThrow("cannot exceed");
  });
  it("throws when listArpa is zero", () => {
    expect(() => discountWaterfall({ listArpa: 0, realizedArpa: 0 })).toThrow(
      "listArpa must be positive"
    );
  });
});
