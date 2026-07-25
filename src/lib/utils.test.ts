import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility', () => {
  it('should concatenate basic strings', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('should merge tailwind classes properly', () => {
    // p-4 should override p-2
    expect(cn('p-2', 'p-4')).toBe('p-4');
  });

  it('should handle object inputs conditionally', () => {
    expect(cn('base-class', { 'active': true, 'inactive': false })).toBe('base-class active');
  });

  it('should handle arrays', () => {
    expect(cn(['class1', 'class2'])).toBe('class1 class2');
  });

  it('should ignore falsy values', () => {
    expect(cn('class1', null, undefined, false, 0, '', 'class2')).toBe('class1 class2');
  });

  it('should handle complex combinations', () => {
    expect(cn(
      'base-class',
      ['array-class'],
      { 'active': true, 'inactive': false },
      'text-sm',
      'text-lg'
    )).toBe('base-class array-class active text-lg');
  });
});
