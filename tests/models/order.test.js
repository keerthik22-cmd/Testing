import Order from '../../source/models/Order.js';

describe('Order Model', () => {
  test('creates order with total and finalAmount', () => {
    const order = new Order({ total: 1000, finalAmount: 900 });

    expect(order.total).toBe(1000);
    expect(order.finalAmount).toBe(900);
  });
});
