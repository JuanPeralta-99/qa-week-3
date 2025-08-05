import { describe, it, expect } from 'vitest';
import { isEven } from '../src/isEven';

describe('isEven function', () => {
  it('returns true for even number', () => {
    expect(isEven(4)).toBe(true);
  });

  it('returns false for odd number', () => {
    expect(isEven(5)).toBe(false);
  });
});
