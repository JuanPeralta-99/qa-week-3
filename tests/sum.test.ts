import { describe, it, expect } from 'vitest';
import { sum } from '../src/sum';

describe('sum function', () => {
  it('adds two positive numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('adds a negative and a positive number', () => {
    expect(sum(-2, 3)).toBe(1);
  });
});