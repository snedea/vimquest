import { describe, it, expect } from 'vitest';
import { calculateStars, calculateEfficiency } from '../stars';

describe('calculateStars', () => {
  it('awards 3 stars for optimal solution', () => {
    expect(calculateStars(10, 10)).toBe(3);
  });

  it('awards 3 stars for near-optimal (within 10%)', () => {
    expect(calculateStars(11, 10)).toBe(3);
  });

  it('awards 2 stars for decent solution (within 50%)', () => {
    expect(calculateStars(15, 10)).toBe(2);
  });

  it('awards 1 star for inefficient solution', () => {
    expect(calculateStars(20, 10)).toBe(1);
  });

  it('awards 3 stars for better than optimal', () => {
    expect(calculateStars(8, 10)).toBe(3);
  });
});

describe('calculateEfficiency', () => {
  it('returns 100 for optimal solution', () => {
    expect(calculateEfficiency(10, 10)).toBe(100);
  });

  it('returns 50 for double the optimal moves', () => {
    expect(calculateEfficiency(20, 10)).toBe(50);
  });

  it('caps at 100 for better than optimal', () => {
    expect(calculateEfficiency(5, 10)).toBe(100);
  });

  it('rounds to nearest integer', () => {
    expect(calculateEfficiency(13, 10)).toBe(77);
  });
});
