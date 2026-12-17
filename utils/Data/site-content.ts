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
    designation: "Software & AI Engineer",
    alternateWords: [
      "Software & AI Engineer.",
      "Back-end Engineer.",
      "AI Engineer.",
      "Full-Stack Developer.",
      "DevOps Enthusiast.",
    ],
    subheading:
      "Final-year Software Engineering & AI student at ENIAD Berkane. At AriMayi, I built the event-driven orchestrator of a SaaS technical-debt audit platform. Clean Architecture, SOLID, APIs and LLM-powered features — from design to deployment.",
    ctaPrimaryLabel: "Get in touch",
    ctaResumeLabel: "Download CV",
    translations: {
      fr: {
        tagline: "Disponible pour un stage PFE · dès février 2027",
        headingTop: "Je conçois des back-ends fiables",
        headingBottom: "et des produits d'IA agentique.",
        designation: "Ingénieur Software & IA",
        alternateWords: [
          "Ingénieur Software & IA.",
          "Ingénieur back-end.",
          "Ingénieur IA.",
          "Développeur Full-Stack.",
          "Passionné de DevOps.",
        ],
        subheading:
          "Élève ingénieur en dernière année de Software Engineering & IA à l'ENIAD Berkane. Chez AriMayi, j'ai conçu l'orchestrateur événementiel d'une plateforme SaaS d'audit de dette technique. Clean Architecture, SOLID, API et fonctionnalités à base de LLM, de la conception au déploiement.",
        ctaPrimaryLabel: "Me contacter",
        ctaResumeLabel: "Télécharger mon CV",
      },
      es: {
        tagline:
          "Disponible para prácticas de fin de carrera · desde febrero de 2027",
        headingTop: "Construyo back-ends fiables",
        headingBottom: "y productos de IA agéntica.",
        designation: "Ingeniero de Software e IA",
        alternateWords: [
          "Ingeniero de Software e IA.",
          "Ingeniero back-end.",
          "Ingeniero de IA.",
          "Desarrollador Full-Stack.",
          "Apasionado de DevOps.",
        ],
        subheading:
          "Estudiante de último año de Ingeniería de Software e IA en la ENIAD Berkane. En AriMayi diseñé el orquestador orientado a eventos de una plataforma SaaS de auditoría de deuda técnica. Clean Architecture, SOLID, API y funciones basadas en LLM, del diseño al despliegue.",
        ctaPrimaryLabel: "Contáctame",
        ctaResumeLabel: "Descargar CV",
      },
      ar: {
        tagline: "متاح لتدريب نهاية الدراسة (PFE) · ابتداءً من فبراير 2027",
        headingTop: "أبني أنظمة خلفية موثوقة",
        headingBottom: "ومنتجات ذكاء اصطناعي وكيلي.",
        designation: "مهندس برمجيات وذكاء اصطناعي",
        alternateWords: [
          "مهندس برمجيات وذكاء اصطناعي.",
          "مهندس أنظمة خلفية.",
          "مهندس ذكاء اصطناعي.",
          "مطوّر Full-Stack.",
          "شغوف بـ DevOps.",
        ],
        subheading:
          "طالب مهندس في السنة الأخيرة في هندسة البرمجيات والذكاء الاصطناعي بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان. لدى AriMayi صمّمت المنسّق القائم على الأحداث لمنصة SaaS لتدقيق الدين التقني. Clean Architecture وSOLID وواجهات برمجية وميزات تعتمد على نماذج اللغة، من التصميم إلى النشر.",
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
    "Final-year Software Engineering & AI student — curious, self-taught, sociable and committed to continuous learning, with a strong interest in modern development and best practices (Clean Code, SOLID, Design Patterns, System Design).\n\nAt AriMayi, within an Agile Scrum team of 20, I designed the event-driven orchestrator of a SaaS technical-debt audit platform and built its reporting module end to end. I am looking for a final-year internship (PFE) from February 2027, to learn within a team and make a lasting contribution.",
  translations: {
    fr: {
      aboutTitle: "À propos de",
      aboutHighlight: "l'ingénieur",
      description:
        "Élève ingénieur en dernière année de Software Engineering & IA, curieux, autodidacte, sociable et en apprentissage continu, avec un fort intérêt pour le développement moderne et attaché aux bonnes pratiques (Clean Code, SOLID, Design Patterns, System Design).\n\nChez AriMayi, au sein d'une équipe Agile Scrum de 20 personnes, j'ai conçu l'orchestrateur événementiel d'une plateforme SaaS d'audit de dette technique et développé son module de reporting de bout en bout. Je recherche un stage PFE dès février 2027 pour apprendre auprès d'une équipe et m'y investir durablement.",
    },
    es: {
      aboutTitle: "Sobre",
      aboutHighlight: "el ingeniero",
      description:
        "Estudiante de último año de Ingeniería de Software e IA: curioso, autodidacta, sociable y comprometido con el aprendizaje continuo, con un fuerte interés por el desarrollo moderno y las buenas prácticas (Clean Code, SOLID, patrones de diseño, diseño de sistemas).\n\nEn AriMayi, dentro de un equipo Agile Scrum de 20 personas, diseñé el orquestador orientado a eventos de una plataforma SaaS de auditoría de deuda técnica y desarrollé de principio a fin su módulo de informes. Busco prácticas de fin de carrera (PFE) desde febrero de 2027 para aprender en equipo y aportar de forma duradera.",
    },
    ar: {
      aboutTitle: "نبذة عن",
      aboutHighlight: "المهندس",
      description:
        "طالب مهندس في السنة الأخيرة في هندسة البرمجيات والذكاء الاصطناعي، فضولي وعصامي واجتماعي وملتزم بالتعلم المستمر، مهتم بالتطوير الحديث وبأفضل الممارسات (Clean Code وSOLID وأنماط التصميم وتصميم الأنظمة).\n\nلدى AriMayi، ضمن فريق Agile Scrum من 20 شخصًا، صمّمت المنسّق القائم على الأحداث لمنصة SaaS لتدقيق الدين التقني وطوّرت وحدة التقارير الخاصة بها بالكامل. أبحث عن تدريب نهاية الدراسة (PFE) ابتداءً من فبراير 2027 للتعلّم ضمن فريق والمساهمة فيه على المدى الطويل.",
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
  address: "Berkane / Oujda — available across Morocco & internationally",
  translations: {
    fr: {
      siteTitle: "Portfolio de Bah Oumar Touré",
      metaDescription:
        "Portfolio de Bah Oumar Touré — élève ingénieur en génie informatique à l'ENIAD Berkane, Full-Stack et IA agentique. Disponible pour un stage PFE dès février 2027.",
      footerTagline:
        "Une sélection d'applications full-stack performantes, d'expérimentations en IA et d'expériences numériques intuitives, conçues avec soin.",
      address:
        "Berkane / Oujda — disponible partout au Maroc et à l'international",
    },
    es: {
      siteTitle: "Portafolio de Bah Oumar Touré",
      metaDescription:
        "Portafolio de Bah Oumar Touré — estudiante de ingeniería informática en la ENIAD Berkane, Full-Stack e IA agéntica. Disponible para prácticas de fin de carrera desde febrero de 2027.",
      footerTagline:
        "Una selección de aplicaciones full-stack de alto rendimiento, experimentos de IA y experiencias digitales intuitivas, creadas con propósito.",
      address:
        "Berkane / Oujda — disponible en todo Marruecos y a nivel internacional",
    },
    ar: {
      siteTitle: "معرض أعمال باه عمر توري",
      metaDescription:
        "معرض أعمال باه عمر توري — طالب مهندس بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان. الذكاء الاصطناعي، البيانات، DevOps وFull-Stack.",
      footerTagline:
        "مجموعة مختارة من تطبيقات Full-Stack عالية الأداء وتجارب في الذكاء الاصطناعي وتجارب رقمية سلسة، صُنعت بعناية.",
      address: "بركان / وجدة — متاح في كامل المغرب وعلى المستوى الدولي",
    },
  },
};
