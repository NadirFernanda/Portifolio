import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_COOKIE, SESSION_SECONDS, adminConfigured, adminEmailMatches, clientIp, clientIpHash, createAdminSession, sameOrigin, verifyAdminPassword } from "@/lib/server/testimonialAdmin";
import { recentAdminFailures, recordAdminFailure, testimonialsConfigured } from "@/lib/server/testimonialStore";

export const runtime = "nodejs";

const loginSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(200),
});

export async function POST(request: NextRequest) {
  if (!adminConfigured() || !testimonialsConfigured()) {
    return NextResponse.json({ error: "Administration is not configured" }, { status: 503 });
  }
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  try {
    const ipHash = clientIpHash(clientIp(request.headers));
    if (await recentAdminFailures(ipHash) >= 5) {
      return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
    }
    const validPassword = verifyAdminPassword(parsed.data.password);
    if (!adminEmailMatches(parsed.data.email) || !validPassword) {
      await recordAdminFailure(ipHash);
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_COOKIE, createAdminSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: SESSION_SECONDS,
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Administration is temporarily unavailable" }, { status: 503 });
  }
}
