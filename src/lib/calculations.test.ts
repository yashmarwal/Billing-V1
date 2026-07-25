import { describe, it, expect } from "bun:test";
import { computeLineAmount } from "./calculations";
import type { ComputeMode, TemplateItem } from "./types";

describe("computeLineAmount", () => {
  it("computes direct mode correctly", () => {
    expect(computeLineAmount({ id: "1", amount: 100 }, "direct")).toBe(100);
    expect(computeLineAmount({ id: "1", amount: -50 }, "direct")).toBe(0); // Math.max(0, amount)
  });

  it("computes qty*rate mode correctly", () => {
    expect(computeLineAmount({ id: "1", qty: 2, rate: 50 }, "qty*rate")).toBe(100);
    // test qty default to 1 if 0
    expect(computeLineAmount({ id: "1", qty: 0, rate: 50 }, "qty*rate")).toBe(50);
  });

  it("computes qty*rate-disc mode correctly", () => {
    expect(computeLineAmount({ id: "1", qty: 2, rate: 50, discount: 10 }, "qty*rate-disc")).toBe(90);
    expect(computeLineAmount({ id: "1", qty: 2, rate: 50, discount: 150 }, "qty*rate-disc")).toBe(0); // Math.max(0, ...)
  });

  it("computes qty*rate*(1-discPct/100) mode correctly", () => {
    expect(computeLineAmount({ id: "1", qty: 2, rate: 50, discountPct: 10 }, "qty*rate*(1-discPct/100)")).toBe(90);
    expect(computeLineAmount({ id: "1", qty: 2, rate: 50, discountPct: 110 }, "qty*rate*(1-discPct/100)")).toBe(0); // Math.max(0, ...)
  });

  it("computes default mode correctly", () => {
    expect(computeLineAmount({ id: "1", amount: 100 }, "unknown" as ComputeMode)).toBe(100);
    expect(computeLineAmount({ id: "1", amount: -50 }, "unknown" as ComputeMode)).toBe(0);
  });

  it("handles string values correctly", () => {
    expect(computeLineAmount({ id: "1", qty: "2", rate: "50" }, "qty*rate")).toBe(100);
    expect(computeLineAmount({ id: "1", amount: "100" }, "direct")).toBe(100);
  });

  it("handles missing/NaN values by using defaults", () => {
    // qty defaults to 1, rate to 0
    expect(computeLineAmount({ id: "1" }, "qty*rate")).toBe(0);

    // amount defaults to 0
    expect(computeLineAmount({ id: "1" }, "direct")).toBe(0);

    // qty=NaN -> 1, rate=NaN -> 0
    expect(computeLineAmount({ id: "1", qty: "abc", rate: "def" }, "qty*rate")).toBe(0);
  });
});
