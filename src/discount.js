// Discount calculation module with deliberate logic bug
export function calculateDiscount(price, discountPercent) {
  if (price < 0) {
    throw new Error('Price cannot be negative');
  }
  // BUG: Forgot to divide discountPercent by 100
  return price - (price * discountPercent);
}
