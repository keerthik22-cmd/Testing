import { add, divide } from '../../source/utils/math.js';

describe('Math Utils', () => {
  test('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('divides numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('throws error on divide by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });
});
