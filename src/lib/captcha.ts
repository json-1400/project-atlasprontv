import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { getServerEnv } from "./env";

export interface MathChallenge {
  question: string;
  token: string;
}

function signChallengePayload(payload: string): string {
  const secret = getServerEnv().CAPTCHA_SIGNING_SECRET;
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createMathChallenge(): MathChallenge {
  const a = randomInt(2, 12);
  const b = randomInt(1, 9);
  const expiresAt = Date.now() + 20 * 60 * 1000;
  const answer = a + b;
  const payload = `${answer}:${expiresAt}`;
  const sig = signChallengePayload(payload);
  const token = Buffer.from(`${payload}:${sig}`, "utf-8").toString("base64url");
  return {
    question: `Combien font ${a} + ${b} ?`,
    token,
  };
}

export function verifyMathChallenge(token: string, userAnswer: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;

    const expectedAnswerStr = parts[0] ?? "";
    const expiresAtStr = parts[1] ?? "";
    const providedSig = parts[2] ?? "";

    const expiresAt = Number(expiresAtStr);
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      return false;
    }

    const expectedSig = signChallengePayload(`${expectedAnswerStr}:${expiresAtStr}`);
    const sigA = Buffer.from(providedSig, "utf-8");
    const sigB = Buffer.from(expectedSig, "utf-8");
    if (sigA.length !== sigB.length || !timingSafeEqual(sigA, sigB)) {
      return false;
    }

    const numericUser = Number(userAnswer.trim());
    const numericExpected = Number(expectedAnswerStr);
    return Number.isInteger(numericUser) && numericUser === numericExpected;
  } catch {
    return false;
  }
}
