import assert from 'node:assert/strict';
import { calculateDiscount } from './src/discount.js';
import { calculateTax } from './src/tax.js';
import { buildInvoice } from './src/invoice.js';

const tests = [
  {
    name: 'calculateDiscount(100, undefined) should safely default to 100',
    fn: () => {
      const actual = calculateDiscount(100, undefined);
      assert.equal(actual, 100, `Expected 100, but got ${actual}`);
    },
  },
  {
    name: 'calculateTax(100, undefined) should safely default to 0',
    fn: () => {
      const actual = calculateTax(100, undefined);
      assert.equal(actual, 0);
    },
  },
  {
    name: 'buildInvoice({ price: 200, discountPercent: 10, region: "US" }) should compute subtotal=180, tax=14.4, total=194.4',
    fn: () => {
      const invoice = buildInvoice({ price: 200, discountPercent: 10, region: 'US' });
      assert.deepEqual(invoice, { subtotal: 180, tax: 14.4, total: 194.4 });
    },
  },
];

let failures = 0;
for (const t of tests) {
  try {
    t.fn();
    console.log(`PASS: ${t.name}`);
  } catch (err) {
    failures++;
    console.error(`FAIL ${t.name}`);
    console.error(err);
  }
}

if (failures > 0) {
  console.error(`\n${failures} test(s) failed across multiple files.`);
  process.exit(1);
}

console.log('All tests passed!');
