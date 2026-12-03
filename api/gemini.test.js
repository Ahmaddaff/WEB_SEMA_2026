import { formatCatalog } from './catalog.js';
import { allowRequest } from './rateLimit.js';
import test from 'node:test';
import assert from 'node:assert/strict';

test('formatCatalog renders documents', () => {
  const out = formatCatalog([{ title: 'UUD', documents: [
    { nomor: 'UUD LK 2026', title: 'UUD LK', categoryName: 'UUD', datePublished: '2026', driveUrl: 'https://x' }
  ] }]);
  assert.match(out, /UUD LK 2026/);
});

test('formatCatalog handles empty input', () => {
  assert.equal(formatCatalog(null), '(katalog belum tersedia)');
});

test('rate limiter allows first requests', () => {
  assert.equal(allowRequest('test-ip-unit'), true);
});
