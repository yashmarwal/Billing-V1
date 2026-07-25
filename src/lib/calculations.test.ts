import { describe, it, expect } from 'vitest';
import { rowAmount } from './calculations';
import type { Item } from './calculations';

describe('rowAmount', () => {
  it('should calculate basic row amount correctly', () => {
    const item = {
      qty: 2,
      rate: 100,
      discount: 20,
    } as Item;
    expect(rowAmount(item)).toBe(180);
  });

  it('should handle string inputs properly', () => {
    const item = {
      qty: "3",
      rate: "50",
      discount: "10",
    } as unknown as Item;
    expect(rowAmount(item)).toBe(140);
  });

  it('should fallback to 0 for invalid or empty inputs', () => {
    const item = {
      qty: null,
      rate: undefined,
      discount: "NaN",
    } as unknown as Item;
    expect(rowAmount(item)).toBe(0);
  });

  it('should not return a negative number when discount is greater than gross', () => {
    const item = {
      qty: 1,
      rate: 100,
      discount: 150,
    } as Item;
    expect(rowAmount(item)).toBe(0);
  });

  it('should calculate gross amount with 0 discount', () => {
    const item = {
      qty: 5,
      rate: 20,
      discount: 0,
    } as Item;
    expect(rowAmount(item)).toBe(100);
  });
});
