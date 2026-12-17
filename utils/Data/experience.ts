// Parcours : texte de base en anglais + traductions fr / es / ar.

export interface ExperienceText {
  title: string;
  company: string;
  duration: string;
  details: string[];
}

export interface ExperienceData extends ExperienceText {
  id: number;
  translations: Record<"fr" | "es" | "ar", ExperienceText>;
}

export const experiences: ExperienceData[] = [
  {
    id: 2,
    title: "Looking for a final-year internship (PFE)",
    company: "Open to pre-hiring opportunities",
    duration: "From February 2027 (6 months)",
    details: [
      "Looking for a 6-month internship to complete my degree and launch my career as a junior software engineer.",
      "Interested in R&D topics or projects combining Web/Mobile development and Artificial Intelligence.",
      "Ready to take on a complete engineering problem, from software architecture design through to deployment.",
      "Available on site and/or remotely, with a possible pre-hiring.",
    ],
    translations: {
      fr: {
        title: "À la recherche d'un stage de fin d'études (PFE)",
        company: "Ouvert aux opportunités de pré-embauche",
        duration: "À partir de février 2027 (6 mois)",
        details: [
          "À la recherche d'un stage de 6 mois pour valider mon diplôme et lancer ma carrière d'ingénieur Software junior.",
          "Intéressé par des sujets R&D ou des projets alliant développement Web/Mobile et Intelligence Artificielle.",
          "Prêt à m'investir sur une problématique d'ingénierie complète, de la conception de l'architecture logicielle jusqu'au déploiement.",
          "Disponible sur site et/ou à distance, avec possibilité de pré-embauche.",
        ],
      },
      es: {
        title: "En busca de prácticas de fin de carrera (PFE)",
        company: "Abierto a oportunidades de preincorporación",
        duration: "A partir de febrero de 2027 (6 meses)",
        details: [
          "Busco unas prácticas de 6 meses para obtener mi título e iniciar mi carrera como ingeniero de software junior.",
          "Interesado en temas de I+D o en proyectos que combinen desarrollo web/móvil e Inteligencia Artificial.",
          "Dispuesto a implicarme en un problema de ingeniería completo, desde el diseño de la arquitectura de software hasta el despliegue.",
          "Disponible de forma presencial y/o en remoto, con posibilidad de preincorporación.",
        ],
      },
      ar: {
        title: "أبحث عن تدريب نهاية الدراسة (PFE)",
        company: "منفتح على فرص ما قبل التوظيف",
        duration: "ابتداءً من فبراير 2027 (6 أشهر)",
        details: [
          "أبحث عن تدريب لمدة 6 أشهر لنيل شهادتي وبدء مسيرتي كمهندس برمجيات مبتدئ.",
          "مهتم بمواضيع البحث والتطوير أو بالمشاريع التي تجمع بين تطوير الويب والهاتف والذكاء الاصطناعي.",
          "مستعد للانخراط في إشكالية هندسية متكاملة، من تصميم معمارية البرمجيات إلى النشر.",
          "متاح حضوريًا و/أو عن بُعد، مع إمكانية ما قبل التوظيف.",
        ],
      },
    },
  },
  {
    id: 3,
    title: "Software Engineer Intern",
    company: "AriMayi · Île-de-France (remote) · Agile Scrum team of 20",
    duration: "July 2026 – October 2026",
    details: [
      "Designed and built the event-driven orchestrator (M16) of a SaaS technical-debt audit platform: an 11-step pipeline coordinating 15 modules, with idempotency, retries and crash recovery.",
      "Built the reporting module (M11) end to end: scores across 7 debt types (architecture, code, security, tests, documentation, DevOps, maintainability) and remediation plans, with over 1,436 passing tests.",
      "Designed the design system, contributed to the Next.js front-end and built the acquisition landing page.",
      "Took part in integrating the platform, validated by over 7,200 automated tests.",
      "Stack: Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest.",
    ],
    translations: {
      fr: {
        title: "Software Engineer Intern",
        company:
          "AriMayi · Île-de-France (à distance) · équipe Agile Scrum de 20 personnes",
        duration: "Juillet 2026 – Octobre 2026",
        details: [
          "Conçu et développé l'orchestrateur événementiel (M16) d'une plateforme SaaS d'audit de dette technique : pipeline en 11 étapes coordonnant 15 modules, avec idempotence, retries et reprise après panne.",
          "Développé de bout en bout le module de reporting (M11) : scores sur 7 types de dette (architecture, code, sécurité, tests, documentation, DevOps, maintenabilité) et plans de remédiation, avec plus de 1 436 tests au vert.",
          "Conçu le design system, contribué au front-end Next.js et développé la landing page d'acquisition.",
          "Participé à l'intégration de la plateforme, validée par plus de 7 200 tests automatisés.",
          "Stack : Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest.",
        ],
      },
      es: {
        title: "Ingeniero de software en prácticas",
        company:
          "AriMayi · Île-de-France (en remoto) · equipo Agile Scrum de 20 personas",
        duration: "Julio de 2026 – Octubre de 2026",
        details: [
          "Diseñé y desarrollé el orquestador orientado a eventos (M16) de una plataforma SaaS de auditoría de deuda técnica: un pipeline de 11 etapas que coordina 15 módulos, con idempotencia, reintentos y recuperación ante fallos.",
          "Desarrollé de principio a fin el módulo de informes (M11): puntuaciones sobre 7 tipos de deuda (arquitectura, código, seguridad, pruebas, documentación, DevOps, mantenibilidad) y planes de remediación, con más de 1436 pruebas en verde.",
          "Diseñé el design system, contribuí al front-end Next.js y desarrollé la landing page de captación.",
          "Participé en la integración de la plataforma, validada por más de 7200 pruebas automatizadas.",
          "Stack: Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest.",
        ],
      },
      ar: {
        title: "متدرب مهندس برمجيات",
        company:
          "AriMayi · إيل دو فرانس (عن بُعد) · فريق Agile Scrum من 20 شخصًا",
        duration: "يوليو 2026 – أكتوبر 2026",
        details: [
          "صمّمت وطوّرت المنسّق القائم على الأحداث (M16) لمنصة SaaS لتدقيق الدين التقني: خط معالجة من 11 مرحلة ينسّق 15 وحدة، مع عدم التكرار وإعادة المحاولة والاستئناف بعد الأعطال.",
          "طوّرت وحدة التقارير (M11) بالكامل: درجات لـ 7 أنواع من الدين التقني (المعمارية، الشيفرة، الأمن، الاختبارات، التوثيق، DevOps، قابلية الصيانة) وخطط معالجة، مع أكثر من 1436 اختبارًا ناجحًا.",
          "صمّمت نظام التصميم، وساهمت في الواجهة الأمامية بـ Next.js، وطوّرت صفحة الاستقطاب.",
          "شاركت في دمج المنصة التي تم التحقق منها بأكثر من 7200 اختبار آلي.",
          "التقنيات: Python وDjango REST Framework وPostgreSQL وPydantic وLangChain وNext.js وDocker وNginx وOpenAPI وPytest.",
        ],
      },
    },
  },
];
