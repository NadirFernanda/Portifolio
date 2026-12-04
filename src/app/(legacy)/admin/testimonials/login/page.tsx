import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { ADMIN_COOKIE, validAdminSession } from "@/lib/server/testimonialAdmin";

export const metadata: Metadata = {
  title: "Entrar | Testemunhos",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (validAdminSession((await cookies()).get(ADMIN_COOKIE)?.value)) {
    redirect("/admin/testimonials");
  }
  return <AdminLogin />;
}
