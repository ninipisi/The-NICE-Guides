import { createHash } from "crypto";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

/**
 * Best-effort in-memory rate limiter keyed by a hashed IP address.
 *
 * Limitation: this only works within a single long-lived server process.
 * On Vercel's serverless functions, each instance has its own memory and
 * cold starts reset it, so this is a soft, defense-in-depth layer rather
 * than a hard guarantee. For a hardened production deployment, back this
 * with Vercel KV or Upstash Redis instead (see README).
 *
 * IP addresses are only ever hashed and kept in this in-memory map - never
 * persisted to the database - and only for this specific rate-limiting
 * purpose.
 */
const attemptsByHashedIp = new Map<string, number[]>();

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const key = hashIp(ip);
  const now = Date.now();
  const timestamps = (attemptsByHashedIp.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    const retryAfterMs = WINDOW_MS - (now - timestamps[0]);
    return { allowed: false, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
  }

  timestamps.push(now);
  attemptsByHashedIp.set(key, timestamps);
  return { allowed: true };
}
