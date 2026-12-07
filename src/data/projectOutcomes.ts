import type { Language } from "@/i18n/translations";

interface Outcome {
  value: string;
  label: string;
  period: string;
}

export const projectOutcomes: Record<string, Record<Language, Outcome>> = {
  angolawifi: {
    en: { value: "120", label: "paid voucher units, direct and reseller sales", period: "24 Mar–7 Apr 2026" },
    pt: { value: "120", label: "vouchers pagos, vendas diretas e a revendedores", period: "24 mar–7 abr 2026" },
    fr: { value: "120", label: "bons payés, ventes directes et revendeurs", period: "24 mars–7 avr. 2026" },
  },
  "isp-bie": {
    en: { value: "6,610", label: "applications managed by the platform", period: "2026/27 academic year" },
    pt: { value: "6.610", label: "candidaturas geridas pela plataforma", period: "ano académico 2026/2027" },
    fr: { value: "6 610", label: "candidatures gérées par la plateforme", period: "année universitaire 2026/2027" },
  },
};
