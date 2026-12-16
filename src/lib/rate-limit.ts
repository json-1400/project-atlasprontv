import { createHash } from "crypto";
import { getServerEnv } from "./env";

interface BucketEntry {
  timestamps: number[];
}

const rateBuckets = new Map<string, BucketEntry>();

export function extractClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export function hashClientIp(ip: string): string {
  const salt = getServerEnv().IP_HASH_SALT;
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export function checkRateLimit(params: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - params.windowMs;
  const existing = rateBuckets.get(params.key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= params.limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + params.windowMs - now) / 1000)
    );
    rateBuckets.set(params.key, { timestamps: recent });
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recent.push(now);
  rateBuckets.set(params.key, { timestamps: recent });

  if (rateBuckets.size > 2000) {
    const firstKey = rateBuckets.keys().next().value;
    if (firstKey) rateBuckets.delete(firstKey);
  }

  return {
    allowed: true,
    remaining: Math.max(0, params.limit - recent.length),
    retryAfterSeconds: 0,
  };
}
