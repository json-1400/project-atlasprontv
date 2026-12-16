import { NextResponse } from "next/server";
import { createMathChallenge } from "@/lib/captcha";

export const dynamic = "force-dynamic";

export function GET() {
  const challenge = createMathChallenge();
  return NextResponse.json(challenge, {
    headers: { "Cache-Control": "no-store" },
  });
}
