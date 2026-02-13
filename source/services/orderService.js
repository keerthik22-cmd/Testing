import { calculateDiscount } from '../utils/discount.js';
import Order from '../models/Order.js';

export function createOrder(data) {
  const discount = calculateDiscount(data.total);
  const finalAmount = data.total - discount;

  return new Order({
    total: data.total,
    finalAmount
  });
}
