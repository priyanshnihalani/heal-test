// Sample function with a deliberate bug
export function calculateDiscount(price, discountPercent) {
  if (price < 0) {
    throw new Error('Price cannot be negative');
  }
  // BUG: Missing closing parenthesis on expression
  return price - (price * (discountPercent / 100));
}

// Simple test assertion
const result = calculateDiscount(100, 20);
if (result !== 80) {
  throw new Error(`Expected 80, but got ${result}`);
}

console.log('All tests passed!');
