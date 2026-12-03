const buckets = new Map();
const WINDOW_MS = 60_000;
const MAX_REQ = 20;

/** Simple in-memory per-IP rate limiter for serverless warm instances. */
export function allowRequest(key) {
  const now = Date.now();
  const entry = buckets.get(key) || { count: 0, reset: now + WINDOW_MS };
  if (now > entry.reset) { entry.count = 0; entry.reset = now + WINDOW_MS; }
  entry.count += 1;
  buckets.set(key, entry);
  return entry.count <= MAX_REQ;
}
