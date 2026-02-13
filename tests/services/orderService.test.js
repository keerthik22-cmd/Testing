import { jest } from '@jest/globals';

jest.unstable_mockModule('../../source/utils/discount.js', () => ({
  calculateDiscount: jest.fn(),
}));
jest.unstable_mockModule('../../source/models/Order.js', () => ({
  default: jest.fn().mockImplementation((data) => data),
}));

const { createOrder } = await import('../../source/services/orderService.js');
const { calculateDiscount } = await import('../../source/utils/discount.js');
const { default: Order } = await import('../../source/models/Order.js');

describe('Order Service', () => {
  test('creates order with discount', () => {
    calculateDiscount.mockReturnValue(100);

    createOrder({ total: 1000 });

    expect(calculateDiscount).toHaveBeenCalledWith(1000);
    expect(Order).toHaveBeenCalledWith({
      total: 1000,
      finalAmount: 900
    });
  });
});
