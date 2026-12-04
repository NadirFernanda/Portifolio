import type { Language } from "./translations";

interface PageCopy {
  viewAllProjects: string;
  allProjectsTitle: string;
  allProjectsDescription: string;
  backToFeatured: string;
  outcomeLabel: string;
  moreTechnicalDetails: string;
  medfreelaInside: string;
  medfreelaScreenTitle: string;
  medfreelaScreenDescription: string;
  medfreelaScreenPoints: string[];
  medfreelaOpenImage: string;
  footerAvailable: string;
  footerTitle: string;
  footerDescription: string;
  footerContact: string;
  footerTop: string;
}

export const pageCopy: Record<Language, PageCopy> = {
  en: {
    viewAllProjects: "View all 9 projects",
    allProjectsTitle: "All projects",
    allProjectsDescription: "Nine production systems across healthcare, education, connectivity and business operations.",
    backToFeatured: "Back to featured projects",
    outcomeLabel: "In numbers",
    moreTechnicalDetails: "More technical details",
    medfreelaInside: "Inside the platform",
    medfreelaScreenTitle: "A shift before a professional applies",
    medfreelaScreenDescription: "This real screen shows the information available in a shift listing. Open it to inspect the full view, including the application status.",
    medfreelaScreenPoints: ["Specialty, location and remuneration", "Schedule and declared equipment", "Application status in the same workflow"],
    medfreelaOpenImage: "Open the full shift screen",
    footerAvailable: "Available for new opportunities",
    footerTitle: "Let's build something together",
    footerDescription: "Open to full-time remote roles, freelance contracts and technical collaborations.",
    footerContact: "Get in Touch",
    footerTop: "Top",
  },
  pt: {
    viewAllProjects: "Ver os 9 projetos",
    allProjectsTitle: "Todos os projetos",
    allProjectsDescription: "Nove sistemas em produção nas áreas da saúde, ensino, conectividade e gestão empresarial.",
    backToFeatured: "Voltar aos projetos em destaque",
    outcomeLabel: "Em números",
    moreTechnicalDetails: "Mais detalhes técnicos",
    medfreelaInside: "Por dentro da plataforma",
    medfreelaScreenTitle: "Um turno antes da candidatura",
    medfreelaScreenDescription: "Esta captura real mostra a informação disponível no detalhe de um turno. Abre a imagem para ver o ecrã completo, incluindo o estado da candidatura.",
    medfreelaScreenPoints: ["Especialidade, localização e remuneração", "Horário e equipamentos declarados", "Estado da candidatura no mesmo fluxo"],
    medfreelaOpenImage: "Abrir o ecrã completo do turno",
    footerAvailable: "Disponível para novas oportunidades",
    footerTitle: "Vamos trabalhar juntos",
    footerDescription: "Disponível para trabalho remoto, contratos independentes e colaborações técnicas.",
    footerContact: "Entrar em contacto",
    footerTop: "Topo",
  },
  fr: {
    viewAllProjects: "Voir les 9 projets",
    allProjectsTitle: "Tous les projets",
    allProjectsDescription: "Neuf systèmes en production dans la santé, l'enseignement, la connectivité et la gestion d'entreprise.",
    backToFeatured: "Retour aux projets sélectionnés",
    outcomeLabel: "En chiffres",
    moreTechnicalDetails: "Plus de détails techniques",
    medfreelaInside: "À l'intérieur de la plateforme",
    medfreelaScreenTitle: "Une garde avant la candidature",
    medfreelaScreenDescription: "Cette capture réelle montre les informations disponibles pour une garde. Ouvrez-la pour voir l'écran complet, y compris le statut de la candidature.",
    medfreelaScreenPoints: ["Spécialité, lieu et rémunération", "Horaires et équipements déclarés", "Statut de candidature dans le même parcours"],
    medfreelaOpenImage: "Ouvrir l'écran complet de la garde",
    footerAvailable: "Disponible pour de nouvelles opportunités",
    footerTitle: "Construisons quelque chose ensemble",
    footerDescription: "Disponible pour des postes à distance, des missions indépendantes et des collaborations techniques.",
    footerContact: "Prendre contact",
    footerTop: "Haut",
  },
};
