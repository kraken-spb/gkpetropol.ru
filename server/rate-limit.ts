const bucket = new Map<string, { count: number; resetAt: number }>();

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000);
const max = Number(process.env.RATE_LIMIT_MAX ?? 20);

export function applyRateLimit(key: string) {
  const now = Date.now();
  const record = bucket.get(key);

  if (!record || now > record.resetAt) {
    const next = { count: 1, resetAt: now + windowMs };
    bucket.set(key, next);
    return { limited: false, remaining: max - 1, resetAt: next.resetAt };
  }

  record.count += 1;
  bucket.set(key, record);

  if (record.count > max) {
    return { limited: true, remaining: 0, resetAt: record.resetAt };
  }

  return { limited: false, remaining: max - record.count, resetAt: record.resetAt };
}

export function clearRateLimitStore() {
  bucket.clear();
}
