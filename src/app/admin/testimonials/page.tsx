import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminTestimonials } from "@/components/admin/AdminTestimonials";
import { ADMIN_COOKIE, validAdminSession } from "@/lib/server/testimonialAdmin";

export const metadata: Metadata = {
  title: "Aprovar testemunhos",
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage() {
  if (!validAdminSession((await cookies()).get(ADMIN_COOKIE)?.value)) {
    redirect("/admin/testimonials/login");
  }
  return <AdminTestimonials />;
}
