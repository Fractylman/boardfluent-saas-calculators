import { describe, it, expect } from "vitest";
import {
  ruleOf40,
  ruleOfX,
  grossMargin,
  ebitdaMargin,
  fcfMargin,
  revenueGrowth,
  revenuePerEmployee,
  burnMultiple,
  runway,
  quickRatio,
} from "../src/index.js";

describe("ruleOf40", () => {
  it("sums growth rate and profit margin", () => {
    expect(ruleOf40({ growthRate: 0.35, profitMargin: 0.10 })).toBeCloseTo(0.45);
  });
  it("works with negative margin", () => {
    expect(ruleOf40({ growthRate: 0.60, profitMargin: -0.15 })).toBeCloseTo(0.45);
  });
  it("throws when growthRate is missing", () => {
    // @ts-expect-error intentional missing field
    expect(() => ruleOf40({ profitMargin: 0.1 })).toThrow("growthRate");
  });
  it("throws when profitMargin is missing", () => {
    // @ts-expect-error intentional missing field
    expect(() => ruleOf40({ growthRate: 0.3 })).toThrow("profitMargin");
  });
});

describe("ruleOfX", () => {
  it("applies default weight of 2 to growth rate", () => {
    expect(ruleOfX({ growthRate: 0.30, fcfMargin: 0.10 })).toBeCloseTo(0.70);
  });
  it("applies custom growth weight", () => {
    expect(ruleOfX({ growthRate: 0.30, fcfMargin: 0.10, growthWeight: 3 })).toBeCloseTo(1.00);
  });
  it("throws when growthRate is missing", () => {
    // @ts-expect-error intentional missing field
    expect(() => ruleOfX({ fcfMargin: 0.1 })).toThrow("growthRate");
  });
  it("throws when growthWeight is non-positive", () => {
    expect(() => ruleOfX({ growthRate: 0.3, fcfMargin: 0.1, growthWeight: 0 })).toThrow(
      "growthWeight"
    );
  });
});

describe("grossMargin", () => {
  it("computes gross profit and margin", () => {
    const result = grossMargin({ revenue: 1_000_000, cogs: 220_000 });
    expect(result.grossProfit).toBe(780_000);
    expect(result.margin).toBeCloseTo(0.78);
  });
  it("throws when revenue is zero", () => {
    expect(() => grossMargin({ revenue: 0, cogs: 0 })).toThrow("revenue must be positive");
  });
  it("throws when cogs is negative", () => {
    expect(() => grossMargin({ revenue: 100, cogs: -1 })).toThrow("non-negative");
  });
});

describe("ebitdaMargin", () => {
  it("divides ebitda by revenue", () => {
    expect(ebitdaMargin({ ebitda: 150_000, revenue: 1_000_000 })).toBeCloseTo(0.15);
  });
  it("accepts negative ebitda", () => {
    expect(ebitdaMargin({ ebitda: -200_000, revenue: 1_000_000 })).toBeCloseTo(-0.20);
  });
  it("throws when revenue is non-positive", () => {
    expect(() => ebitdaMargin({ ebitda: 100, revenue: 0 })).toThrow("revenue must be positive");
  });
});

describe("fcfMargin", () => {
  it("divides fcf by revenue", () => {
    expect(fcfMargin({ freeCashFlow: 200_000, revenue: 1_000_000 })).toBeCloseTo(0.20);
  });
  it("accepts negative fcf", () => {
    expect(fcfMargin({ freeCashFlow: -300_000, revenue: 1_000_000 })).toBeCloseTo(-0.30);
  });
  it("throws when revenue is non-positive", () => {
    expect(() => fcfMargin({ freeCashFlow: 100, revenue: -1 })).toThrow("revenue must be positive");
  });
});

describe("revenueGrowth", () => {
  it("computes year-over-year growth", () => {
    expect(revenueGrowth({ currentRevenue: 1_500_000, priorRevenue: 1_000_000 })).toBeCloseTo(0.50);
  });
  it("handles decline", () => {
    expect(revenueGrowth({ currentRevenue: 800_000, priorRevenue: 1_000_000 })).toBeCloseTo(-0.20);
  });
  it("throws when priorRevenue is zero", () => {
    expect(() => revenueGrowth({ currentRevenue: 100, priorRevenue: 0 })).toThrow(
      "priorRevenue must be positive"
    );
  });
});

describe("revenuePerEmployee", () => {
  it("divides revenue by headcount", () => {
    expect(revenuePerEmployee({ revenue: 5_000_000, fte: 20 })).toBe(250_000);
  });
  it("throws when fte is zero", () => {
    expect(() => revenuePerEmployee({ revenue: 100, fte: 0 })).toThrow("fte must be positive");
  });
});

describe("burnMultiple", () => {
  it("divides net burn by net new ARR", () => {
    expect(burnMultiple({ netBurn: 1_500_000, netNewArr: 1_000_000 })).toBeCloseTo(1.5);
  });
  it("throws when netBurn is non-positive", () => {
    expect(() => burnMultiple({ netBurn: 0, netNewArr: 500_000 })).toThrow(
      "netBurn must be positive"
    );
  });
  it("throws when netNewArr is non-positive", () => {
    expect(() => burnMultiple({ netBurn: 100_000, netNewArr: 0 })).toThrow(
      "netNewArr must be positive"
    );
  });
});

describe("runway", () => {
  it("computes months of runway", () => {
    expect(runway({ cash: 3_000_000, monthlyOpex: 200_000, monthlyRevenue: 50_000 })).toBeCloseTo(20);
  });
  it("throws when revenue covers opex", () => {
    expect(() =>
      runway({ cash: 1_000_000, monthlyOpex: 100_000, monthlyRevenue: 120_000 })
    ).toThrow("cash flow positive");
  });
  it("throws when cash is non-positive", () => {
    expect(() => runway({ cash: 0, monthlyOpex: 100_000, monthlyRevenue: 50_000 })).toThrow(
      "cash must be positive"
    );
  });
});

describe("quickRatio", () => {
  it("divides growth MRR by lost MRR", () => {
    expect(
      quickRatio({ newMrr: 80_000, expansionMrr: 20_000, churnedMrr: 15_000, contractionMrr: 5_000 })
    ).toBeCloseTo(5.0);
  });
  it("throws when denominator is zero", () => {
    expect(() =>
      quickRatio({ newMrr: 50_000, expansionMrr: 10_000, churnedMrr: 0, contractionMrr: 0 })
    ).toThrow("positive");
  });
  it("throws when newMrr is negative", () => {
    expect(() =>
      quickRatio({ newMrr: -1, expansionMrr: 0, churnedMrr: 5_000, contractionMrr: 0 })
    ).toThrow("non-negative");
  });
});
