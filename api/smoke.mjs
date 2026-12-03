/** Manual smoke test: node api/smoke.mjs (requires GEMINI_API_KEY). */
const base = process.env.API_BASE || 'http://localhost:3000';
const question = process.argv[2] || 'Apa itu UUD LK 2026?';
const res = await fetch(base + '/api/gemini', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ question }),
});
const data = await res.json();
console.log('status', res.status, '\n', data.answer || data.error);
