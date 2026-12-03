import { adminConfigured } from "./testimonialAdmin";
import { testimonialsConfigured } from "./testimonialStore";

export function showTestimonials(): boolean {
  return process.env.TESTIMONIALS_ENABLED === "true" && adminConfigured() && testimonialsConfigured();
}
