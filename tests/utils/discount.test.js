import { calculateDiscount } from '../../source/utils/discount.js';

describe('Discount Utils', () => {
  test('returns 100 when total > 1000', () => {
    expect(calculateDiscount(1500)).toBe(100);
  });

  test('returns 0 when total <= 1000', () => {
    expect(calculateDiscount(500)).toBe(0);
  });
});
