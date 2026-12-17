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
    title: "Software Engineering Intern — AI & Back-end Systems",
    company: "AriMayi · Île-de-France (remote)",
    duration: "July 2026 – October 2026",
    details: [
      "Designed and built orchestration and reporting modules that integrate AI analysis results into risk scores and recommendations.",
      "Architected a robust event-driven solution to coordinate the modules and aggregate data.",
      "Developed multi-tenant REST APIs with traceability and idempotency, including automated tests to guarantee code quality.",
      "Stack: Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML.",
    ],
    translations: {
      fr: {
        title: "Stagiaire ingénieur logiciel — IA et systèmes back-end",
        company: "AriMayi · Île-de-France (à distance)",
        duration: "Juillet 2026 – Octobre 2026",
        details: [
          "Conçu et développé des modules d'orchestration et de reporting intégrant les résultats d'analyse IA pour les scores de risque et les recommandations.",
          "Architecturé une solution événementielle robuste pour coordonner les modules et agréger les données.",
          "Développé des API REST multi-tenant avec traçabilité et idempotence, incluant des tests automatisés pour garantir la qualité du code.",
          "Stack : Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML.",
        ],
      },
      es: {
        title: "Ingeniero de software en prácticas — IA y sistemas back-end",
        company: "AriMayi · Île-de-France (en remoto)",
        duration: "Julio de 2026 – Octubre de 2026",
        details: [
          "Diseñé y desarrollé módulos de orquestación y de informes que integran los resultados de análisis de IA en puntuaciones de riesgo y recomendaciones.",
          "Diseñé una arquitectura orientada a eventos robusta para coordinar los módulos y agregar los datos.",
          "Desarrollé API REST multi-tenant con trazabilidad e idempotencia, con pruebas automatizadas para garantizar la calidad del código.",
          "Stack: Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML.",
        ],
      },
      ar: {
        title: "متدرب مهندس برمجيات — الذكاء الاصطناعي والأنظمة الخلفية",
        company: "AriMayi · إيل دو فرانس (عن بُعد)",
        duration: "يوليو 2026 – أكتوبر 2026",
        details: [
          "صمّمت وطوّرت وحدات تنسيق وتقارير تدمج نتائج تحليل الذكاء الاصطناعي في درجات المخاطر والتوصيات.",
          "صمّمت معمارية متينة قائمة على الأحداث لتنسيق الوحدات وتجميع البيانات.",
          "طوّرت واجهات REST متعددة المستأجرين مع التتبع وعدم التكرار، مع اختبارات آلية لضمان جودة الشيفرة.",
          "التقنيات: Python وDjango وDjango REST Framework وPostgreSQL وPydantic وLangChain وPytest وHTTPX وOpenAPI وDocker وNext.js وNginx وLLM وUML.",
        ],
      },
    },
  },
];
