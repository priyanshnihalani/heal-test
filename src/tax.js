// Tax calculation module with deliberate TypeError on missing region
const TAX_RATES = {
  US: 0.08,
  EU: 0.2,
  IN: 0.18,
};

export function calculateTax(amount, region) {
  // BUG: Calling .toUpperCase() without guarding undefined/null region
  const normalized = region?.toUpperCase() ?? '';
  const rate = TAX_RATES[normalized] ?? 0;
  return Number((amount * rate).toFixed(2));
}
