export type TestimonialStatus = "pending" | "approved" | "rejected";

export interface PublicTestimonial {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  message: string;
  created_at: string;
}

export interface AdminTestimonial extends PublicTestimonial {
  email: string;
  status: TestimonialStatus;
  reviewed_at: string | null;
}

export interface NewTestimonial {
  name: string;
  email: string;
  role: string | null;
  company: string | null;
  message: string;
  consent: true;
  ip_hash: string;
}

export function testimonialsConfigured(): boolean {
  return Boolean(process.env.TESTIMONIAL_SUPABASE_URL && process.env.TESTIMONIAL_SUPABASE_SECRET_KEY);
}

function settings() {
  const base = process.env.TESTIMONIAL_SUPABASE_URL;
  const key = process.env.TESTIMONIAL_SUPABASE_SECRET_KEY;
  if (!base || !key) throw new Error("Testimonial storage is not configured");
  const url = new URL(base);
  if (url.protocol !== "https:") throw new Error("Testimonial storage must use HTTPS");
  return { url, key };
}

async function rows<T>(table: "portfolio_testimonials" | "portfolio_admin_attempts", query: URLSearchParams, init: RequestInit = {}): Promise<T[]> {
  const { url: base, key } = settings();
  const url = new URL(`/rest/v1/${table}`, base);
  url.search = query.toString();
  const response = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!response.ok) throw new Error(`Testimonial storage failed (${response.status})`);
  return (await response.json()) as T[];
}

export async function listApproved(): Promise<PublicTestimonial[]> {
  return rows<PublicTestimonial>("portfolio_testimonials", new URLSearchParams({
    select: "id,name,role,company,message,created_at",
    status: "eq.approved",
    order: "reviewed_at.desc",
    limit: "9",
  }));
}

export async function listForAdmin(offset: number): Promise<{ testimonials: AdminTestimonial[]; hasMore: boolean }> {
  const records = await rows<AdminTestimonial>("portfolio_testimonials", new URLSearchParams({
    select: "id,name,email,role,company,message,status,created_at,reviewed_at",
    order: "created_at.desc",
    limit: "51",
    offset: String(offset),
  }));
  return { testimonials: records.slice(0, 50), hasMore: records.length > 50 };
}

export async function recentSubmissionCount(ipHash: string): Promise<number> {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const records = await rows<{ id: string }>("portfolio_testimonials", new URLSearchParams({
    select: "id",
    ip_hash: `eq.${ipHash}`,
    created_at: `gte.${since}`,
    limit: "3",
  }));
  return records.length;
}

export async function createSubmission(input: NewTestimonial): Promise<void> {
  await rows("portfolio_testimonials", new URLSearchParams({ select: "id" }), {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(input),
  });
}

export async function setTestimonialStatus(id: string, status: TestimonialStatus): Promise<boolean> {
  const records = await rows<{ id: string }>("portfolio_testimonials", new URLSearchParams({
    id: `eq.${id}`,
    select: "id",
  }), {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ status, reviewed_at: status === "pending" ? null : new Date().toISOString() }),
  });
  return records.length === 1;
}

export async function recentAdminFailures(ipHash: string): Promise<number> {
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const records = await rows<{ id: string }>("portfolio_admin_attempts", new URLSearchParams({
    select: "id",
    ip_hash: `eq.${ipHash}`,
    created_at: `gte.${since}`,
    limit: "5",
  }));
  return records.length;
}

export async function recordAdminFailure(ipHash: string): Promise<void> {
  await rows("portfolio_admin_attempts", new URLSearchParams({ select: "id" }), {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ ip_hash: ipHash }),
  });
}
