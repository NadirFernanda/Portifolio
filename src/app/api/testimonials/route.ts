import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminConfigured, clientIp, clientIpHash, sameOrigin } from "@/lib/server/testimonialAdmin";
import { createSubmission, listApproved, recentSubmissionCount, testimonialsConfigured } from "@/lib/server/testimonialStore";

export const runtime = "nodejs";

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().max(254),
  role: z.string().trim().max(100).optional().default(""),
  company: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().min(20).max(1200),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

export async function GET() {
  if (!testimonialsConfigured()) {
    return NextResponse.json({ error: "Testimonials are unavailable" }, { status: 503 });
  }
  try {
    const testimonials = await listApproved();
    return NextResponse.json({ testimonials }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Testimonials are temporarily unavailable" }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!testimonialsConfigured() || !adminConfigured()) {
    return NextResponse.json({ error: "Testimonials are unavailable" }, { status: 503 });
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
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the submitted fields" }, { status: 422 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true, status: "pending" }, { status: 202 });
  }

  try {
    const ipHash = clientIpHash(clientIp(request.headers));
    if (await recentSubmissionCount(ipHash) >= 3) {
      return NextResponse.json({ error: "Too many submissions. Try again tomorrow." }, { status: 429 });
    }
    await createSubmission({
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      role: parsed.data.role || null,
      company: parsed.data.company || null,
      message: parsed.data.message,
      consent: true,
      ip_hash: ipHash,
    });
    return NextResponse.json({ success: true, status: "pending" }, { status: 202 });
  } catch {
    return NextResponse.json({ error: "Submission could not be saved" }, { status: 503 });
  }
}
