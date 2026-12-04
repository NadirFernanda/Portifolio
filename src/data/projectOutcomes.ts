import type { Language } from "@/i18n/translations";

interface Outcome {
  value: string;
  label: string;
  period: string;
}

export const projectOutcomes: Record<string, Record<Language, Outcome>> = {
  angolawifi: {
    en: { value: ">70", label: "vouchers sold through the online store", period: "in two weeks" },
    pt: { value: ">70", label: "vouchers vendidos pela loja online", period: "em duas semanas" },
    fr: { value: ">70", label: "bons vendus dans la boutique en ligne", period: "en deux semaines" },
  },
  "isp-bie": {
    en: { value: "6,610", label: "applications managed by the platform", period: "2026/27 academic year" },
    pt: { value: "6.610", label: "candidaturas geridas pela plataforma", period: "ano académico 2026/2027" },
    fr: { value: "6 610", label: "candidatures gérées par la plateforme", period: "année universitaire 2026/2027" },
  },
};
