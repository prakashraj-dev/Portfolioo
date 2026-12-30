const hits = new Map();

export function allow(key, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()) {
  if (hits.size > 5000) hits.clear(); // keeps memory bounded
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  hits.set(key, [...recent, now]);
  return true;
}