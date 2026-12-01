import assert from 'node:assert/strict';

// 1. Configuration / Database check (infra error)
if (!process.env.DATABASE_URL) {
  console.error('Environment variable DATABASE_URL is not defined');
  console.error('connect ECONNREFUSED 127.0.0.1:5432');
}

// 2. Code regression in the same file (TypeError on undefined region)
export function formatRegion(region) {
  // BUG: Calling .toUpperCase() without guarding undefined/null
  return region ? region.toUpperCase() : '';
}

try {
  const normalized = formatRegion(undefined);
  assert.equal(normalized, 'US');
} catch (err) {
  console.error(err);
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  process.exit(1);
}

console.log('All checks passed!');
