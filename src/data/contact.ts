import type { ContactLink } from "@/types";

export const contactLinks: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:fernanda@fernandagoncalves.dev",
    type: "email",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/fernanda-gon%C3%A7alves-70892a350/",
    type: "linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/NadirFernanda",
    type: "github",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/244938115567",
    type: "whatsapp",
  },
  {
    id: "cv-pt",
    label: "CV (Português)",
    href: "/cv/fernanda-goncalves-cv-pt.pdf",
    type: "cv",
  },
  {
    id: "cv-en",
    label: "CV (English)",
    href: "/cv/fernanda-goncalves-cv.pdf",
    type: "cv",
  },
];
