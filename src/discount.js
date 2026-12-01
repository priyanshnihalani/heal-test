// Discount calculation module with deliberate multi-line / null-safety bug
export function calculateDiscount(price, discountPercent) {
  if (price < 0) {
    throw new Error('Price cannot be negative');
  }
  // BUG: Accessing .valueOf() without guarding undefined/null discountPercent, and missing / 100
  const pct = discountPercent?.valueOf() ?? 0;
  return price - price * (pct / 100);
}
