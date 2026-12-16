export const ADMIN_COOKIE_NAME = "atlas_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function getAdminAllowlist(): string[] {
  const combined = [
    process.env.ADMIN_EMAIL ?? "",
    process.env.ADMIN_EMAILS ?? "",
  ]
    .join(",")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set(combined));
}

export function isAdminAuthConfigured(): boolean {
  const allowlist = getAdminAllowlist();
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  return allowlist.length > 0 && password.length >= 8 && secret.length >= 16;
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const mod = padded.length % 4;
  const full = mod === 0 ? padded : `${padded}${"=".repeat(4 - mod)}`;
  const binary = atob(full);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function signHmacHex(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  return bytesToHex(new Uint8Array(sig));
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  if (!isAdminAuthConfigured()) return false;
  const normalized = email.trim().toLowerCase();
  const allowlist = getAdminAllowlist();
  if (!allowlist.includes(normalized)) return false;
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "";
  return constantTimeEqual(password, expectedPassword);
}

export async function createAdminSessionToken(email: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (secret.length < 16) {
    throw new Error("ADMIN_SESSION_SECRET manquant ou trop court.");
  }
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = `${email.trim().toLowerCase()}|${exp}`;
  const sig = await signHmacHex(payload, secret);
  return `${toBase64Url(payload)}.${sig}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<{ valid: boolean; email: string | null }> {
  if (!token) return { valid: false, email: null };
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (secret.length < 16) return { valid: false, email: null };

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return { valid: false, email: null };

  try {
    const encodedPayload = token.slice(0, dotIdx);
    const providedSig = token.slice(dotIdx + 1);
    const payload = fromBase64Url(encodedPayload);
    const parts = payload.split("|");
    if (parts.length !== 2) return { valid: false, email: null };

    const email = (parts[0] ?? "").trim().toLowerCase();
    const exp = Number(parts[1] ?? "0");
    if (!email || !Number.isFinite(exp) || Date.now() > exp) {
      return { valid: false, email: null };
    }

    const allowlist = getAdminAllowlist();
    if (!allowlist.includes(email)) {
      return { valid: false, email: null };
    }

    const expectedSig = await signHmacHex(payload, secret);
    if (!constantTimeEqual(providedSig, expectedSig)) {
      return { valid: false, email: null };
    }

    return { valid: true, email };
  } catch {
    return { valid: false, email: null };
  }
}
