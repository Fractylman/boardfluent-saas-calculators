import { describe, it, expect } from "vitest";
import { salesCapacity, rampedQuotaCoverage } from "../src/index.js";

describe("salesCapacity", () => {
  it("computes realistic capacity from ramped AEs", () => {
    expect(
      salesCapacity({ rampedAes: 10, quotaPerAe: 1_000_000, expectedAttainment: 0.75 })
    ).toBe(7_500_000);
  });
  it("throws when rampedAes is zero", () => {
    expect(() =>
      salesCapacity({ rampedAes: 0, quotaPerAe: 1_000_000, expectedAttainment: 0.75 })
    ).toThrow("rampedAes must be positive");
  });
  it("throws when expectedAttainment is out of range", () => {
    expect(() =>
      salesCapacity({ rampedAes: 10, quotaPerAe: 1_000_000, expectedAttainment: 0 })
    ).toThrow("expectedAttainment");
  });
  it("throws when expectedAttainment equals 1", () => {
    expect(() =>
      salesCapacity({ rampedAes: 10, quotaPerAe: 1_000_000, expectedAttainment: 1 })
    ).toThrow("expectedAttainment");
  });
});

describe("rampedQuotaCoverage", () => {
  it("divides ramped capacity by bookings plan", () => {
    expect(
      rampedQuotaCoverage({ rampedCapacity: 7_500_000, bookingsPlan: 6_000_000 })
    ).toBeCloseTo(1.25);
  });
  it("computes below-1 coverage (gap scenario)", () => {
    expect(
      rampedQuotaCoverage({ rampedCapacity: 4_000_000, bookingsPlan: 6_000_000 })
    ).toBeCloseTo(0.667);
  });
  it("throws when bookingsPlan is zero", () => {
    expect(() =>
      rampedQuotaCoverage({ rampedCapacity: 5_000_000, bookingsPlan: 0 })
    ).toThrow("bookingsPlan must be positive");
  });
});
