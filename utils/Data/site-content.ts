// Textes des sections uniques (accueil, à propos, paramètres) : base en
// anglais + traductions fr / es / ar. Utilisés par le seed et comme contenu de
// repli si la base est vide.

type Lang = "fr" | "es" | "ar";

export interface HeroText {
  tagline: string;
  headingTop: string;
  headingBottom: string;
  designation: string;
  alternateWords: string[];
  subheading: string;
  ctaPrimaryLabel: string;
  ctaResumeLabel: string;
}

export interface ProfileText {
  aboutTitle: string;
  aboutHighlight: string;
  description: string;
}

export interface SettingsText {
  siteTitle: string;
  metaDescription: string;
  footerTagline: string;
  address: string;
}

export const heroContent: HeroText & { translations: Record<Lang, HeroText> } =
  {
    tagline: "Open to a final-year internship (PFE) · from February 2027",
    headingTop: "I build reliable back-ends",
    headingBottom: "and agentic AI products.",
    designation: "Software Engineering & AI Student",
    alternateWords: [
      "Back-end Engineer.",
      "AI Engineer.",
      "Full-Stack Developer.",
      "DevOps Enthusiast.",
    ],
    subheading:
      "3rd-year software engineering student at ENIAD Berkane and former AI & back-end intern at AriMayi. I design APIs, event-driven systems and LLM-powered features — from architecture to deployment.",
    ctaPrimaryLabel: "Get in touch",
    ctaResumeLabel: "Download CV",
    translations: {
      fr: {
        tagline: "Disponible pour un stage PFE · dès février 2027",
        headingTop: "Je conçois des back-ends fiables",
        headingBottom: "et des produits d'IA agentique.",
        designation: "Élève ingénieur en génie informatique & IA",
        alternateWords: [
          "Ingénieur back-end.",
          "Ingénieur IA.",
          "Développeur Full-Stack.",
          "Passionné de DevOps.",
        ],
        subheading:
          "Élève ingénieur en 3e année à l'ENIAD Berkane, ancien stagiaire IA et back-end chez AriMayi. Je conçois des API, des systèmes événementiels et des fonctionnalités à base de LLM, de l'architecture au déploiement.",
        ctaPrimaryLabel: "Me contacter",
        ctaResumeLabel: "Télécharger mon CV",
      },
      es: {
        tagline:
          "Disponible para prácticas de fin de carrera · desde febrero de 2027",
        headingTop: "Construyo back-ends fiables",
        headingBottom: "y productos de IA agéntica.",
        designation: "Estudiante de ingeniería informática e IA",
        alternateWords: [
          "Ingeniero back-end.",
          "Ingeniero de IA.",
          "Desarrollador Full-Stack.",
          "Apasionado de DevOps.",
        ],
        subheading:
          "Estudiante de 3.er año de ingeniería informática en la ENIAD Berkane y exbecario de IA y back-end en AriMayi. Diseño API, sistemas orientados a eventos y funciones basadas en LLM, de la arquitectura al despliegue.",
        ctaPrimaryLabel: "Contáctame",
        ctaResumeLabel: "Descargar CV",
      },
      ar: {
        tagline: "متاح لتدريب نهاية الدراسة (PFE) · ابتداءً من فبراير 2027",
        headingTop: "أبني أنظمة خلفية موثوقة",
        headingBottom: "ومنتجات ذكاء اصطناعي وكيلي.",
        designation: "طالب مهندس في هندسة البرمجيات والذكاء الاصطناعي",
        alternateWords: [
          "مهندس أنظمة خلفية.",
          "مهندس ذكاء اصطناعي.",
          "مطوّر Full-Stack.",
          "شغوف بـ DevOps.",
        ],
        subheading:
          "طالب مهندس في السنة الثالثة بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان، ومتدرب سابق في الذكاء الاصطناعي والأنظمة الخلفية لدى AriMayi. أصمّم واجهات برمجية وأنظمة قائمة على الأحداث وميزات تعتمد على نماذج اللغة، من المعمارية إلى النشر.",
        ctaPrimaryLabel: "تواصل معي",
        ctaResumeLabel: "تحميل السيرة الذاتية",
      },
    },
  };

export const profileContent: ProfileText & {
  translations: Record<Lang, ProfileText>;
} = {
  aboutTitle: "About",
  aboutHighlight: "the engineer",
  description:
    "Software engineering student focused on Full-Stack development and agentic AI. During my internship at AriMayi, I built event-driven orchestration modules, AI-based risk scoring and multi-tenant REST APIs with Django, PostgreSQL and LangChain.\n\nI bring autonomy, rigour and a strong sense of responsibility — also sharpened by leading a kitchen team alongside my studies. I am looking for a final-year (PFE) internship from February 2027, on site and/or remote, with a possible pre-hiring.",
  translations: {
    fr: {
      aboutTitle: "À propos de",
      aboutHighlight: "l'ingénieur",
      description:
        "Élève ingénieur orienté Full-Stack et IA agentique. Pendant mon stage chez AriMayi, j'ai conçu des modules d'orchestration événementiels, un scoring de risque basé sur l'IA et des API REST multi-tenant avec Django, PostgreSQL et LangChain.\n\nJ'apporte autonomie, rigueur et un fort sens des responsabilités, renforcé par la coordination d'une équipe en cuisine en parallèle de mes études. Je recherche un stage PFE dès février 2027, sur site et/ou à distance, avec possibilité de pré-embauche.",
    },
    es: {
      aboutTitle: "Sobre",
      aboutHighlight: "el ingeniero",
      description:
        "Estudiante de ingeniería de software orientado al desarrollo Full-Stack y a la IA agéntica. Durante mis prácticas en AriMayi, desarrollé módulos de orquestación orientados a eventos, una puntuación de riesgo basada en IA y API REST multi-tenant con Django, PostgreSQL y LangChain.\n\nAporto autonomía, rigor y un fuerte sentido de la responsabilidad, reforzado al coordinar un equipo de cocina en paralelo a mis estudios. Busco prácticas de fin de carrera (PFE) desde febrero de 2027, presenciales y/o en remoto, con posibilidad de preincorporación.",
    },
    ar: {
      aboutTitle: "نبذة عن",
      aboutHighlight: "المهندس",
      description:
        "طالب مهندس برمجيات مهتم بتطوير Full-Stack والذكاء الاصطناعي الوكيلي. خلال تدريبي لدى AriMayi، طوّرت وحدات تنسيق قائمة على الأحداث، وتقييمًا للمخاطر يعتمد على الذكاء الاصطناعي، وواجهات REST متعددة المستأجرين باستخدام Django وPostgreSQL وLangChain.\n\nأتميّز بالاستقلالية والصرامة وروح المسؤولية، التي عزّزتها قيادة فريق مطبخ بالتوازي مع دراستي. أبحث عن تدريب نهاية الدراسة (PFE) ابتداءً من فبراير 2027، حضوريًا و/أو عن بُعد، مع إمكانية ما قبل التوظيف.",
    },
  },
};

export const settingsContent: SettingsText & {
  translations: Record<Lang, SettingsText>;
} = {
  siteTitle: "Bah Oumar Touré Portfolio",
  metaDescription:
    "Portfolio of Bah Oumar Touré — software engineering student at ENIAD Berkane, Full-Stack & agentic AI. Open to a final-year internship (PFE) from February 2027.",
  footerTagline:
    "A curated showcase of high-performance full-stack applications, AI experiments, and intuitive digital experiences built with purpose.",
  address: "Berkane, Morocco",
  translations: {
    fr: {
      siteTitle: "Portfolio de Bah Oumar Touré",
      metaDescription:
        "Portfolio de Bah Oumar Touré — élève ingénieur en génie informatique à l'ENIAD Berkane, Full-Stack et IA agentique. Disponible pour un stage PFE dès février 2027.",
      footerTagline:
        "Une sélection d'applications full-stack performantes, d'expérimentations en IA et d'expériences numériques intuitives, conçues avec soin.",
      address: "Berkane, Maroc",
    },
    es: {
      siteTitle: "Portafolio de Bah Oumar Touré",
      metaDescription:
        "Portafolio de Bah Oumar Touré — estudiante de ingeniería informática en la ENIAD Berkane, Full-Stack e IA agéntica. Disponible para prácticas de fin de carrera desde febrero de 2027.",
      footerTagline:
        "Una selección de aplicaciones full-stack de alto rendimiento, experimentos de IA y experiencias digitales intuitivas, creadas con propósito.",
      address: "Berkane, Marruecos",
    },
    ar: {
      siteTitle: "معرض أعمال باه عمر توري",
      metaDescription:
        "معرض أعمال باه عمر توري — طالب مهندس بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان. الذكاء الاصطناعي، البيانات، DevOps وFull-Stack.",
      footerTagline:
        "مجموعة مختارة من تطبيقات Full-Stack عالية الأداء وتجارب في الذكاء الاصطناعي وتجارب رقمية سلسة، صُنعت بعناية.",
      address: "بركان، المغرب",
    },
  },
};
