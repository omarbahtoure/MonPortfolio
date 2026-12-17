// Activités parauniversitaires (emploi étudiant, associations…) : texte de base
// en anglais + traductions fr / es / ar. Source : CV (décembre 2026).

export interface ActivityText {
  title: string;
  organization: string;
  duration: string;
  details: string[];
}

export interface ActivityData extends ActivityText {
  translations: Record<"fr" | "es" | "ar", ActivityText>;
}

export const activities: ActivityData[] = [
  {
    title: "Part-time Chef (student job)",
    organization: "Napolitano · Berkane, Morocco",
    duration: "September 2025 – October 2026",
    details: [
      "Run the kitchen's day-to-day operations and coordinate the tasks.",
      "Coordinated a team and managed priorities under high pressure, alongside the engineering programme.",
    ],
    translations: {
      fr: {
        title: "Chef cuisinier à temps partiel (emploi étudiant)",
        organization: "Napolitano · Berkane, Maroc",
        duration: "Septembre 2025 – Octobre 2026",
        details: [
          "Gestion des opérations quotidiennes de la cuisine et coordination des tâches.",
          "Coordination d'une équipe dans un environnement exigeant, en parallèle de mes études d'ingénieur.",
        ],
      },
      es: {
        title: "Jefe de cocina a tiempo parcial (empleo estudiantil)",
        organization: "Napolitano · Berkane, Marruecos",
        duration: "Septiembre de 2025 – Octubre de 2026",
        details: [
          "Gestión de las operaciones diarias de la cocina y coordinación de las tareas.",
          "Coordinación de un equipo en un entorno exigente, en paralelo a mis estudios de ingeniería.",
        ],
      },
      ar: {
        title: "طاهٍ بدوام جزئي (عمل طلابي)",
        organization: "Napolitano · بركان، المغرب",
        duration: "سبتمبر 2025 – أكتوبر 2026",
        details: [
          "إدارة العمليات اليومية للمطبخ وتنسيق المهام.",
          "تنسيق فريق في بيئة عمل متطلبة، بالتوازي مع دراستي الهندسية.",
        ],
      },
    },
  },
  {
    title: "Treasurer",
    organization: "Leadership: Chemin d'Excellence (LCE)",
    duration: "January 2026 – Present",
    details: [
      "Manage the association's treasury: budget tracking, income and expenses.",
      "Helped digitalise webinars and activities, and designed visual materials (posters, visual identity).",
    ],
    translations: {
      fr: {
        title: "Trésorier",
        organization: "Leadership : Chemin d'Excellence (LCE)",
        duration: "Janvier 2026 – Aujourd'hui",
        details: [
          "Gestion de la trésorerie de l'association : suivi du budget, des recettes et des dépenses.",
          "Contribution à la digitalisation des webinaires et des activités, création de supports visuels (affiches, identité).",
        ],
      },
      es: {
        title: "Tesorero",
        organization: "Leadership: Chemin d'Excellence (LCE)",
        duration: "Enero de 2026 – Actualidad",
        details: [
          "Gestión de la tesorería de la asociación: seguimiento del presupuesto, ingresos y gastos.",
          "Contribución a la digitalización de webinarios y actividades, y creación de materiales visuales (carteles, identidad).",
        ],
      },
      ar: {
        title: "أمين المال",
        organization: "Leadership: Chemin d'Excellence (LCE)",
        duration: "يناير 2026 – حتى الآن",
        details: [
          "تسيير خزينة الجمعية: تتبع الميزانية والمداخيل والمصاريف.",
          "المساهمة في رقمنة الندوات عبر الإنترنت والأنشطة، وتصميم مواد بصرية (ملصقات وهوية بصرية).",
        ],
      },
    },
  },
  {
    title: "Organiser",
    organization: "ANEM (Association of Nigerien Students in Morocco) · Oujda",
    duration: "2022 – 2023",
    details: [
      "Took an active part in preparing and organising the 2023 Cultural Day.",
    ],
    translations: {
      fr: {
        title: "Organisateur",
        organization:
          "ANEM (Association des Nigériens Étudiants au Maroc) · Oujda",
        duration: "2022 – 2023",
        details: [
          "Participation active à la préparation et à l'organisation de la Journée culturelle 2023.",
        ],
      },
      es: {
        title: "Organizador",
        organization:
          "ANEM (Asociación de Estudiantes Nigerinos en Marruecos) · Oujda",
        duration: "2022 – 2023",
        details: [
          "Participación activa en la preparación y organización de la Jornada Cultural 2023.",
        ],
      },
      ar: {
        title: "منظّم",
        organization: "ANEM (جمعية الطلبة النيجريين بالمغرب) · وجدة",
        duration: "2022 – 2023",
        details: ["المشاركة الفعالة في التحضير والتنظيم لليوم الثقافي 2023."],
      },
    },
  },
];
