import { calculateDiscount } from './discount.js';
import { calculateTax } from './tax.js';

export function buildInvoice(order) {
  const discounted = calculateDiscount(order.price, order.discountPercent);
  // BUG: Passing order.country instead of order.region (which is undefined when only region is set, or vice-versa)
  const tax = calculateTax(discounted, order.country);
  return {
    subtotal: discounted,
    tax,
    total: Number((discounted + tax).toFixed(2)),
  };
}
