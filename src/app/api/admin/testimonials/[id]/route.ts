import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_COOKIE, sameOrigin, validAdminSession } from "@/lib/server/testimonialAdmin";
import { setTestimonialStatus } from "@/lib/server/testimonialStore";

export const runtime = "nodejs";

const bodySchema = z.object({ status: z.enum(["pending", "approved", "rejected"]) });
const idSchema = z.uuid();

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!validAdminSession(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }
  const id = idSchema.safeParse((await params).id);
  if (!id.success) {
    return NextResponse.json({ error: "Invalid testimonial" }, { status: 400 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 422 });
  }
  try {
    const updated = await setTestimonialStatus(id.data, parsed.data.status);
    return updated
      ? NextResponse.json({ success: true })
      : NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Could not update testimonial" }, { status: 503 });
  }
}
