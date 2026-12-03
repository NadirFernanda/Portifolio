import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "portfolio_testimonials_admin";
export const SESSION_SECONDS = 12 * 60 * 60;

export function adminConfigured(): boolean {
  return Boolean(
    process.env.TESTIMONIAL_ADMIN_EMAIL &&
    process.env.TESTIMONIAL_ADMIN_PASSWORD_HASH &&
    process.env.TESTIMONIAL_SESSION_SECRET &&
    process.env.TESTIMONIAL_SESSION_SECRET.length >= 32
  );
}

export function adminEmailMatches(email: string): boolean {
  return email.trim().toLowerCase() === process.env.TESTIMONIAL_ADMIN_EMAIL?.trim().toLowerCase();
}

export function verifyAdminPassword(password: string): boolean {
  const parts = process.env.TESTIMONIAL_ADMIN_PASSWORD_HASH?.split(":") ?? [];
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, saltHex, digestHex] = parts;
  if (!/^[a-f0-9]{32,128}$/i.test(saltHex) || !/^[a-f0-9]{128}$/i.test(digestHex)) return false;
  const expected = Buffer.from(digestHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

function signature(payload: string): string {
  const secret = process.env.TESTIMONIAL_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("Admin session is not configured");
  const email = process.env.TESTIMONIAL_ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) throw new Error("Admin email is not configured");
  return createHmac("sha256", secret).update(`${email}:${payload}`).digest("base64url");
}

export function createAdminSession(): string {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `${expires}.${randomBytes(16).toString("hex")}`;
  return `${Buffer.from(payload).toString("base64url")}.${signature(payload)}`;
}

export function validAdminSession(value: string | undefined): boolean {
  if (!value || !adminConfigured()) return false;
  const parts = value.split(".");
  if (parts.length !== 2) return false;
  const [encoded, supplied] = parts;
  if (!encoded || !supplied) return false;
  const payload = Buffer.from(encoded, "base64url").toString("utf8");
  if (!/^\d{10}\.[a-f0-9]{32}$/.test(payload)) return false;
  const expires = Number(payload.split(".")[0]);
  if (expires <= Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(signature(payload));
  const actual = Buffer.from(supplied);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function clientIpHash(ip: string): string {
  const secret = process.env.TESTIMONIAL_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("Rate limit is not configured");
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export function clientIp(headers: Headers): string {
  return (headers.get("x-forwarded-for") ?? headers.get("x-real-ip") ?? "unknown").split(",")[0].trim();
}

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
