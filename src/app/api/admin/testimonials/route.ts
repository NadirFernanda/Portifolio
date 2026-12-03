import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, validAdminSession } from "@/lib/server/testimonialAdmin";
import { listForAdmin } from "@/lib/server/testimonialStore";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!validAdminSession(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const offsetParam = request.nextUrl.searchParams.get("offset") ?? "0";
  if (!/^\d{1,7}$/.test(offsetParam)) {
    return NextResponse.json({ error: "Invalid offset" }, { status: 400 });
  }
  try {
    const result = await listForAdmin(Number(offsetParam));
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Could not load testimonials" }, { status: 503 });
  }
}
