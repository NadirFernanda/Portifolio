export type Language = "en" | "pt" | "fr";

export interface Translations {
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    experience: string;
    testimonials: string;
    contact: string;
    hireMe: string;
  };
  hero: {
    available: string;
    tagline: string;
    getInTouch: string;
    seeMyWork: string;
    scroll: string;
  };
  person: {
    title: string;
    subtitle: string;
    bio: string;
  };
  about: {
    label: string;
    title: string;
    description: string;
    statsProjects: string;
    statsLanguages: string;
    statsLocation: string;
    highlights: string[];
    whatIDeliver: string;
    availability: string;
    openToWork: string;
    timezone: string;
    contractTypes: string[];
    openTo: string;
    openList: string[];
    notLookingFor: string;
    notLookingList: string[];
    languages: string[];
  };
  projects: {
    label: string;
    title: string;
    description: string;
    liveDemo: string;
    privateSystem: string;
    viewDetails: string;
    ctaTitle: string;
    ctaButton: string;
  };
  skills: {
    label: string;
    title: string;
    description: string;
    expert: string;
    advanced: string;
    intermediate: string;
    categories: {
      frontend: string;
      backend: string;
      database: string;
      infrastructure: string;
    };
  };
  experience: {
    label: string;
    title: string;
    present: string;
    academicCV: string;
    types: {
      "full-time": string;
      freelance: string;
      contract: string;
      founder: string;
      education: string;
      teaching: string;
    };
  };
  contact: {
    label: string;
    title: string;
    description: string;
    availability: string;
    connectDirectly: string;
    sendMessage: string;
  };
  form: {
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
  };
  projectDetail: {
    back: string;
    theProblem: string;
    keyFeatures: string;
    techStack: string;
    role: string;
    liveDemo: string;
    viewOnGithub: string;
    privateSystem: string;
    prevProject: string;
    nextProject: string;
    otherProjects: string;
    screenshots: string;
    screenshot: string;
    liveStatus: string;
    openScreenshot: string;
    expandScreenshot: string;
    closeScreenshot: string;
    previousScreenshot: string;
    nextScreenshot: string;
    lightboxHint: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      testimonials: "Testimonials",
      contact: "Contact",
      hireMe: "Hire Me",
    },
    hero: {
      available: "Available for new opportunities",
      tagline:
        "I build web platforms from database design and APIs to interfaces, Linux servers and deployment — with work across healthcare, education, connectivity and mining.",
      getInTouch: "Get in Touch",
      seeMyWork: "See My Work",
      scroll: "scroll",
    },
    person: {
      title: "Computer Engineer",
      subtitle: "Full Stack Developer · Systems Architect",
      bio: "I design, build and deploy web platforms for organizations in healthcare, education, connectivity and mining. My work includes backend APIs, frontend interfaces, PostgreSQL databases and Linux infrastructure.\n\nThe project case studies below show the problems addressed, the technologies used and my contribution.\n\nBased in Angola (UTC+1) and open to remote opportunities.",
    },
    about: {
      label: "About",
      title: "Who I Am",
      description: "A computer engineer who ships — from the first commit to the live server.",
      statsProjects: "Project case studies",
      statsLanguages: "Site languages",
      statsLocation: "Angola time zone",
      highlights: [
        "Full-stack systems from scratch to production",
        "Linux server config, Nginx, PM2, SSL",
        "PostgreSQL schema design and REST APIs",
        "Payment integrations and admin dashboards",
        "English — professional level",
      ],
      whatIDeliver: "What I deliver",
      availability: "Availability",
      openToWork: "Open to work",
      timezone: "UTC+1 · West Africa Time (Angola)",
      contractTypes: ["Full-time", "Part-time", "Freelance / Contract"],
      openTo: "Open to",
      openList: [
        "Fully remote positions",
        "Async-friendly teams",
        "International projects",
        "Long-term contracts",
      ],
      notLookingFor: "Not looking for",
      notLookingList: [
        "On-site only roles",
        "Equity-only compensation",
        "Unpaid trials or test projects",
        "Non-technical roles",
      ],
      languages: ["English", "Portuguese"],
    },
    projects: {
      label: "Work",
      title: "Featured Projects",
      description: "Selected web projects, including public platforms and private systems.",
      liveDemo: "Live Demo",
      privateSystem: "Private System",
      viewDetails: "View details",
      ctaTitle: "Have a project in mind?",
      ctaButton: "Let's discuss it",
    },
    skills: {
      label: "Stack",
      title: "Technologies",
      description: "Tools I use to design, build, and deploy production systems.",
      expert: "Expert",
      advanced: "Advanced",
      intermediate: "Intermediate",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Database",
        infrastructure: "Infrastructure",
      },
    },
    experience: {
      label: "Experience",
      title: "Professional Background",
      present: "Present",
      academicCV: "Download academic CV (PT)",
      types: {
        "full-time": "Full-time",
        freelance: "Freelance",
        contract: "Contract",
        founder: "Founder",
        education: "Education",
        teaching: "Teaching",
      },
    },
    contact: {
      label: "Contact",
      title: "Available Now — Let's Talk",
      description: "Looking for a full-stack engineer who leads the full delivery? I respond within 24 hours.",
      availability:
        "Open to full-time remote, part-time contracts, and freelance projects. UTC+1 (Angola) · Accepts USD, EUR, BRL and AOA · Response within 24h.",
      connectDirectly: "Connect directly",
      sendMessage: "Send a message",
    },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      messagePlaceholder: "Tell me about your project or opportunity...",
      send: "Send Message",
      sending: "Sending...",
      successTitle: "Message sent!",
      successMessage: "Thanks for reaching out. I'll get back to you as soon as possible.",
      sendAnother: "Send another message",
    },
    projectDetail: {
      back: "← Back to portfolio",
      theProblem: "The Problem",
      keyFeatures: "Key Features",
      techStack: "Tech Stack",
      role: "Role",
      liveDemo: "Live Demo",
      viewOnGithub: "View on GitHub",
      privateSystem: "Private System",
      prevProject: "Previous project",
      nextProject: "Next project",
      otherProjects: "Other projects",
      screenshots: "Screenshots",
      screenshot: "screenshot",
      liveStatus: "Live",
      openScreenshot: "Open screenshot",
      expandScreenshot: "Click to expand",
      closeScreenshot: "Close screenshot",
      previousScreenshot: "Previous screenshot",
      nextScreenshot: "Next screenshot",
      lightboxHint: "ESC to close · ← → to navigate",
    },
  },

  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      projects: "Projetos",
      skills: "Habilidades",
      experience: "Experiência",
      testimonials: "Testemunhos",
      contact: "Contato",
      hireMe: "Contratar",
    },
    hero: {
      available: "Disponível para novas oportunidades",
      tagline:
        "Desenvolvo plataformas web da base de dados e das APIs às interfaces, servidores Linux e publicação — com projectos em saúde, ensino, conectividade e mineração.",
      getInTouch: "Entrar em Contato",
      seeMyWork: "Ver Meu Trabalho",
      scroll: "rolar",
    },
    person: {
      title: "Engenheira Informática",
      subtitle: "Desenvolvedora Full Stack · Arquiteta de Sistemas",
      bio: "Concebo, desenvolvo e publico plataformas web para organizações nas áreas da saúde, ensino, conectividade e mineração. O meu trabalho inclui APIs, interfaces, bases de dados PostgreSQL e infraestrutura Linux.\n\nOs projectos abaixo mostram os problemas abordados, as tecnologias utilizadas e a minha contribuição.\n\nBaseada em Angola (UTC+1) e aberta a oportunidades remotas.",
    },
    about: {
      label: "Sobre",
      title: "Quem Sou",
      description: "Uma engenheira informática que entrega — do primeiro commit ao servidor em produção.",
      statsProjects: "Projectos apresentados",
      statsLanguages: "Idiomas do site",
      statsLocation: "Fuso horário de Angola",
      highlights: [
        "Sistemas full-stack do zero à produção",
        "Configuração de servidor Linux, Nginx, PM2, SSL",
        "Design de schema PostgreSQL e APIs REST",
        "Integrações de pagamento e painéis administrativos",
        "Inglês — nível profissional",
      ],
      whatIDeliver: "O que eu entrego",
      availability: "Disponibilidade",
      openToWork: "Disponível para trabalho",
      timezone: "UTC+1 · Hora da África Ocidental (Angola)",
      contractTypes: ["Tempo integral", "Meio período", "Freelance / Contrato"],
      openTo: "Aberta para",
      openList: [
        "Posições totalmente remotas",
        "Equipes com trabalho assíncrono",
        "Projetos internacionais",
        "Contratos de longo prazo",
      ],
      notLookingFor: "Não estou buscando",
      notLookingList: [
        "Apenas presencial",
        "Remuneração apenas em equity",
        "Testes não remunerados",
        "Funções não técnicas",
      ],
      languages: ["Inglês", "Português"],
    },
    projects: {
      label: "Projetos",
      title: "Projetos em Destaque",
      description: "Projectos web seleccionados, incluindo plataformas públicas e sistemas privados.",
      liveDemo: "Demo ao Vivo",
      privateSystem: "Sistema Privado",
      viewDetails: "Ver detalhes",
      ctaTitle: "Tem um projecto em mente?",
      ctaButton: "Vamos conversar",
    },
    skills: {
      label: "Stack",
      title: "Tecnologias",
      description: "Ferramentas que uso para projetar, construir e implantar sistemas em produção.",
      expert: "Especialista",
      advanced: "Avançado",
      intermediate: "Intermediário",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Base de Dados",
        infrastructure: "Infraestrutura",
      },
    },
    experience: {
      label: "Experiência",
      title: "Histórico Profissional",
      present: "Presente",
      academicCV: "Descarregar CV académico",
      types: {
        "full-time": "Tempo Integral",
        freelance: "Freelance",
        contract: "Contrato",
        founder: "Fundadora",
        education: "Formação",
        teaching: "Docência",
      },
    },
    contact: {
      label: "Contato",
      title: "Disponível Agora — Vamos Conversar",
      description: "Precisa de uma engenheira full-stack que lidera o projecto completo? Respondo em até 24 horas.",
      availability:
        "Aberta a full-time remoto, contratos de meio período e freelance. UTC+1 (Angola) · Aceita USD, EUR, BRL e AOA · Resposta em até 24h.",
      connectDirectly: "Conecte diretamente",
      sendMessage: "Enviar uma mensagem",
    },
    form: {
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      namePlaceholder: "Seu nome",
      messagePlaceholder: "Fale sobre seu projeto ou oportunidade...",
      send: "Enviar Mensagem",
      sending: "Enviando...",
      successTitle: "Mensagem enviada!",
      successMessage: "Obrigada pelo contato. Retornarei o mais breve possível.",
      sendAnother: "Enviar outra mensagem",
    },
    projectDetail: {
      back: "← Voltar ao portfólio",
      theProblem: "O Problema",
      keyFeatures: "Principais Funcionalidades",
      techStack: "Tecnologias",
      role: "Função",
      liveDemo: "Demo ao Vivo",
      viewOnGithub: "Ver no GitHub",
      privateSystem: "Sistema Privado",
      prevProject: "Projeto anterior",
      nextProject: "Próximo projeto",
      otherProjects: "Outros projetos",
      screenshots: "Capturas de ecrã",
      screenshot: "captura de ecrã",
      liveStatus: "Em produção",
      openScreenshot: "Abrir captura de ecrã",
      expandScreenshot: "Clique para ampliar",
      closeScreenshot: "Fechar captura",
      previousScreenshot: "Captura anterior",
      nextScreenshot: "Próxima captura",
      lightboxHint: "ESC para fechar · ← → para navegar",
    },
  },

  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Expérience",
      testimonials: "Témoignages",
      contact: "Contact",
      hireMe: "M'embaucher",
    },
    hero: {
      available: "Disponible pour de nouvelles opportunités",
      tagline:
        "Je développe des plateformes web, de la base de données et des API aux interfaces, serveurs Linux et déploiement — pour la santé, l'enseignement, la connectivité et les mines.",
      getInTouch: "Me contacter",
      seeMyWork: "Voir mes projets",
      scroll: "défiler",
    },
    person: {
      title: "Ingénieure Informatique",
      subtitle: "Développeuse Full Stack · Architecte systèmes",
      bio: "Je conçois, développe et déploie des plateformes web pour des organisations dans la santé, l'enseignement, la connectivité et les mines. Mon travail comprend les API, les interfaces, les bases de données PostgreSQL et l'infrastructure Linux.\n\nLes projets ci-dessous présentent les problèmes abordés, les technologies utilisées et ma contribution.\n\nBasée en Angola (UTC+1) et ouverte aux opportunités à distance.",
    },
    about: {
      label: "À propos",
      title: "Qui je suis",
      description: "Une ingénieure informatique qui livre — du premier commit au serveur en production.",
      statsProjects: "Études de cas",
      statsLanguages: "Langues du site",
      statsLocation: "Fuseau horaire de l'Angola",
      highlights: [
        "Systèmes full-stack de zéro à la production",
        "Configuration serveur Linux, Nginx, PM2, SSL",
        "Conception de schéma PostgreSQL et APIs REST",
        "Intégrations de paiement et tableaux de bord admin",
        "Anglais — niveau professionnel",
      ],
      whatIDeliver: "Ce que je livre",
      availability: "Disponibilité",
      openToWork: "Ouverte aux opportunités",
      timezone: "UTC+1 · Heure d'Afrique de l'Ouest (Angola)",
      contractTypes: ["Temps plein", "Temps partiel", "Freelance / Contrat"],
      openTo: "Ouverte à",
      openList: [
        "Postes entièrement à distance",
        "Équipes async-friendly",
        "Projets internationaux",
        "Contrats à long terme",
      ],
      notLookingFor: "Pas intéressée par",
      notLookingList: [
        "Postes sur site uniquement",
        "Compensation en equity uniquement",
        "Essais non rémunérés",
        "Rôles non techniques",
      ],
      languages: ["Anglais", "Portugais"],
    },
    projects: {
      label: "Travaux",
      title: "Projets en vedette",
      description: "Projets web sélectionnés, y compris des plateformes publiques et des systèmes privés.",
      liveDemo: "Démo en direct",
      privateSystem: "Système privé",
      viewDetails: "Voir les détails",
      ctaTitle: "Un projet en tête ?",
      ctaButton: "Discutons-en",
    },
    skills: {
      label: "Stack",
      title: "Technologies",
      description: "Outils que j'utilise pour concevoir, construire et déployer des systèmes en production.",
      expert: "Expert",
      advanced: "Avancé",
      intermediate: "Intermédiaire",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Base de données",
        infrastructure: "Infrastructure",
      },
    },
    experience: {
      label: "Expérience",
      title: "Parcours professionnel",
      present: "Présent",
      academicCV: "Télécharger le CV académique (PT)",
      types: {
        "full-time": "Temps plein",
        freelance: "Freelance",
        contract: "Contrat",
        founder: "Fondatrice",
        education: "Formation",
        teaching: "Enseignement",
      },
    },
    contact: {
      label: "Contact",
      title: "Disponible maintenant — parlons-en",
      description: "Vous cherchez une ingénieure full-stack qui pilote la livraison complète ? Je réponds sous 24 heures.",
      availability:
        "Ouverte aux postes à distance à temps plein, contrats à temps partiel et freelance. UTC+1 (Angola) · Accepte USD, EUR, BRL et AOA · Réponse sous 24h.",
      connectDirectly: "Contacter directement",
      sendMessage: "Envoyer un message",
    },
    form: {
      name: "Nom",
      email: "E-mail",
      message: "Message",
      namePlaceholder: "Votre nom",
      messagePlaceholder: "Parlez-moi de votre projet ou opportunité...",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      successTitle: "Message envoyé !",
      successMessage: "Merci de m'avoir contactée. Je vous répondrai dès que possible.",
      sendAnother: "Envoyer un autre message",
    },
    projectDetail: {
      back: "← Retour au portfolio",
      theProblem: "Le Problème",
      keyFeatures: "Fonctionnalités clés",
      techStack: "Technologies",
      role: "Rôle",
      liveDemo: "Démo en direct",
      viewOnGithub: "Voir sur GitHub",
      privateSystem: "Système privé",
      prevProject: "Projet précédent",
      nextProject: "Projet suivant",
      otherProjects: "Autres projets",
      screenshots: "Captures d'écran",
      screenshot: "capture d'écran",
      liveStatus: "En ligne",
      openScreenshot: "Ouvrir la capture d'écran",
      expandScreenshot: "Cliquer pour agrandir",
      closeScreenshot: "Fermer la capture",
      previousScreenshot: "Capture précédente",
      nextScreenshot: "Capture suivante",
      lightboxHint: "ESC pour fermer · ← → pour naviguer",
    },
  },
};
