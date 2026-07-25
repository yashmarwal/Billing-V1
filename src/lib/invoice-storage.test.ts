import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { emptyInvoice } from "./invoice-storage";

describe("emptyInvoice", () => {
  beforeEach(() => {
    // Mock date to ensure deterministic test results for the dynamic date field
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-05-10T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return a properly structured empty invoice object", () => {
    const invoice = emptyInvoice();

    // Verify overall structure
    expect(invoice).toHaveProperty("business");
    expect(invoice).toHaveProperty("buyer");
    expect(invoice).toHaveProperty("invoice");
    expect(invoice).toHaveProperty("items");
    expect(invoice).toHaveProperty("settings");
  });

  it("should have correct default values for business fields", () => {
    const invoice = emptyInvoice();

    expect(invoice.business).toEqual({
      name: "",
      logo: "",
      tagline: "",
      address: "",
      phone: "",
      email: "",
      gstin: "",
      state: "",
      stateCode: "",
      bankName: "",
      accountNo: "",
      ifsc: "",
      branch: "",
      terms: "Goods once sold will not be taken back.",
    });
  });

  it("should have correct default values for buyer fields", () => {
    const invoice = emptyInvoice();

    expect(invoice.buyer).toEqual({
      name: "",
      address: "",
      gstin: "",
      state: "",
      stateCode: "",
      placeOfSupply: "",
    });
  });

  it("should have correct default values for invoice details", () => {
    const invoice = emptyInvoice();

    expect(invoice.invoice).toEqual({
      number: "INV-001",
      date: "2024-05-10",
      grNo: "",
      challanNo: "",
      transportBy: "",
      orderRef: "",
    });
  });

  it("should have exactly one empty item by default", () => {
    const invoice = emptyInvoice();

    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0]).toEqual({
      description: "",
      hsn: "",
      qty: 1,
      unit: "Nos",
      rate: 0,
      discount: 0,
      gstRate: 18,
      notes: "",
    });
  });

  it("should have correct default settings", () => {
    const invoice = emptyInvoice();

    expect(invoice.settings).toEqual({
      roundOff: true,
      saveToLocal: true,
      watermark: false,
    });
  });

  it("should return a new object reference on each call", () => {
    const invoice1 = emptyInvoice();
    const invoice2 = emptyInvoice();

    expect(invoice1).not.toBe(invoice2);
    expect(invoice1.business).not.toBe(invoice2.business);
    expect(invoice1.items).not.toBe(invoice2.items);
  });
});
