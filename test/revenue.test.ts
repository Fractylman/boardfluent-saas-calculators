import { describe, it, expect } from "vitest";
import {
  arrFromMrr,
  mrrFromArr,
  arpa,
  nrr,
  grr,
  logoChurn,
  grossRevenueChurn,
  netRevenueChurn,
  netNewArr,
  cac,
  cacPayback,
  ltv,
  ltvToCac,
  magicNumber,
} from "../src/index.js";

describe("arrFromMrr", () => {
  it("multiplies mrr by 12", () => {
    expect(arrFromMrr({ mrr: 100_000 })).toBe(1_200_000);
  });
  it("throws when mrr is non-positive", () => {
    expect(() => arrFromMrr({ mrr: 0 })).toThrow("mrr must be positive");
  });
});

describe("mrrFromArr", () => {
  it("divides arr by 12", () => {
    expect(mrrFromArr({ arr: 1_200_000 })).toBe(100_000);
  });
  it("throws when arr is non-positive", () => {
    expect(() => mrrFromArr({ arr: -100 })).toThrow("arr must be positive");
  });
});

describe("arpa", () => {
  it("divides revenue by accounts", () => {
    expect(arpa({ recurringRevenue: 500_000, accounts: 100 })).toBe(5_000);
  });
  it("throws when accounts is zero", () => {
    expect(() => arpa({ recurringRevenue: 100_000, accounts: 0 })).toThrow("accounts must be positive");
  });
});

describe("nrr", () => {
  it("computes net revenue retention above 100%", () => {
    expect(
      nrr({ startingMrr: 100_000, expansion: 20_000, contraction: 5_000, churn: 3_000 })
    ).toBeCloseTo(1.12);
  });
  it("computes nrr below 100% with heavy churn", () => {
    expect(
      nrr({ startingMrr: 100_000, expansion: 5_000, contraction: 8_000, churn: 10_000 })
    ).toBeCloseTo(0.87);
  });
  it("throws when startingMrr is non-positive", () => {
    expect(() =>
      nrr({ startingMrr: 0, expansion: 0, contraction: 0, churn: 0 })
    ).toThrow("startingMrr must be positive");
  });
  it("throws when expansion is negative", () => {
    expect(() =>
      nrr({ startingMrr: 100_000, expansion: -1, contraction: 0, churn: 0 })
    ).toThrow("non-negative");
  });
});

describe("grr", () => {
  it("computes gross retention excluding expansion", () => {
    expect(
      grr({ startingMrr: 100_000, contraction: 5_000, churn: 3_000 })
    ).toBeCloseTo(0.92);
  });
  it("throws when startingMrr is zero", () => {
    expect(() => grr({ startingMrr: 0, contraction: 0, churn: 0 })).toThrow(
      "startingMrr must be positive"
    );
  });
});

describe("logoChurn", () => {
  it("divides lost customers by starting customers", () => {
    expect(logoChurn({ customersLost: 5, startingCustomers: 100 })).toBeCloseTo(0.05);
  });
  it("throws when startingCustomers is zero", () => {
    expect(() => logoChurn({ customersLost: 0, startingCustomers: 0 })).toThrow(
      "startingCustomers must be positive"
    );
  });
});

describe("grossRevenueChurn", () => {
  it("divides churned MRR by starting MRR", () => {
    expect(grossRevenueChurn({ churnedMrr: 8_000, startingMrr: 100_000 })).toBeCloseTo(0.08);
  });
  it("throws when startingMrr is non-positive", () => {
    expect(() => grossRevenueChurn({ churnedMrr: 0, startingMrr: 0 })).toThrow(
      "startingMrr must be positive"
    );
  });
});

describe("netRevenueChurn", () => {
  it("computes negative churn when expansion exceeds churned MRR", () => {
    expect(
      netRevenueChurn({ churnedMrr: 5_000, expansionMrr: 15_000, startingMrr: 100_000 })
    ).toBeCloseTo(-0.10);
  });
  it("computes positive churn", () => {
    expect(
      netRevenueChurn({ churnedMrr: 10_000, expansionMrr: 3_000, startingMrr: 100_000 })
    ).toBeCloseTo(0.07);
  });
  it("throws when startingMrr is zero", () => {
    expect(() =>
      netRevenueChurn({ churnedMrr: 0, expansionMrr: 0, startingMrr: 0 })
    ).toThrow("startingMrr must be positive");
  });
});

describe("netNewArr", () => {
  it("sums the four ARR movements", () => {
    expect(
      netNewArr({ newArr: 300_000, expansionArr: 100_000, churnedArr: 50_000, contractionArr: 20_000 })
    ).toBe(330_000);
  });
  it("can produce a negative result", () => {
    expect(
      netNewArr({ newArr: 0, expansionArr: 0, churnedArr: 100_000, contractionArr: 50_000 })
    ).toBe(-150_000);
  });
  it("throws when churnedArr is negative", () => {
    expect(() =>
      netNewArr({ newArr: 0, expansionArr: 0, churnedArr: -1, contractionArr: 0 })
    ).toThrow("non-negative");
  });
});

describe("cac", () => {
  it("divides S&M spend by new customers", () => {
    expect(cac({ salesMarketingSpend: 500_000, newCustomers: 50 })).toBe(10_000);
  });
  it("throws when newCustomers is zero", () => {
    expect(() => cac({ salesMarketingSpend: 100_000, newCustomers: 0 })).toThrow(
      "newCustomers must be positive"
    );
  });
});

describe("cacPayback", () => {
  it("computes payback in months", () => {
    expect(cacPayback({ cac: 10_000, arpa: 1_000, grossMargin: 0.75 })).toBeCloseTo(13.33);
  });
  it("throws when grossMargin is 0", () => {
    expect(() => cacPayback({ cac: 10_000, arpa: 1_000, grossMargin: 0 })).toThrow("grossMargin");
  });
  it("throws when grossMargin is 1", () => {
    expect(() => cacPayback({ cac: 10_000, arpa: 1_000, grossMargin: 1 })).toThrow("grossMargin");
  });
});

describe("ltv", () => {
  it("computes lifetime value correctly", () => {
    expect(ltv({ arpa: 1_000, grossMargin: 0.75, churnRate: 0.02 })).toBeCloseTo(37_500);
  });
  it("throws when churnRate is zero", () => {
    expect(() => ltv({ arpa: 1_000, grossMargin: 0.75, churnRate: 0 })).toThrow(
      "churnRate must be positive"
    );
  });
  it("throws when grossMargin is out of range", () => {
    expect(() => ltv({ arpa: 1_000, grossMargin: 1.1, churnRate: 0.02 })).toThrow("grossMargin");
  });
});

describe("ltvToCac", () => {
  it("divides ltv by cac", () => {
    expect(ltvToCac({ ltv: 37_500, cac: 10_000 })).toBeCloseTo(3.75);
  });
  it("throws when cac is zero", () => {
    expect(() => ltvToCac({ ltv: 37_500, cac: 0 })).toThrow("cac must be positive");
  });
});

describe("magicNumber", () => {
  it("divides net new ARR by prior period S&M spend", () => {
    expect(
      magicNumber({ netNewArr: 800_000, priorPeriodSalesMarketingSpend: 1_000_000 })
    ).toBeCloseTo(0.80);
  });
  it("allows zero netNewArr", () => {
    expect(
      magicNumber({ netNewArr: 0, priorPeriodSalesMarketingSpend: 500_000 })
    ).toBe(0);
  });
  it("throws when priorPeriodSalesMarketingSpend is zero", () => {
    expect(() =>
      magicNumber({ netNewArr: 100_000, priorPeriodSalesMarketingSpend: 0 })
    ).toThrow("priorPeriodSalesMarketingSpend must be positive");
  });
});
