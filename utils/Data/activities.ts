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
    title: "Head Chef (student job)",
    organization: "Napolitano · Berkane, Morocco",
    duration: "September 2025 – Present",
    details: [
      "Run the kitchen's day-to-day operations and coordinate the tasks.",
      "Lead a team in a demanding environment, alongside my engineering studies.",
    ],
    translations: {
      fr: {
        title: "Chef cuisinier (emploi étudiant)",
        organization: "Napolitano · Berkane, Maroc",
        duration: "Septembre 2025 – Aujourd'hui",
        details: [
          "Gestion des opérations quotidiennes de la cuisine et coordination des tâches.",
          "Coordination d'une équipe dans un environnement exigeant, en parallèle de mes études d'ingénieur.",
        ],
      },
      es: {
        title: "Jefe de cocina (empleo estudiantil)",
        organization: "Napolitano · Berkane, Marruecos",
        duration: "Septiembre de 2025 – Actualidad",
        details: [
          "Gestión de las operaciones diarias de la cocina y coordinación de las tareas.",
          "Coordinación de un equipo en un entorno exigente, en paralelo a mis estudios de ingeniería.",
        ],
      },
      ar: {
        title: "رئيس طهاة (عمل طلابي)",
        organization: "Napolitano · بركان، المغرب",
        duration: "سبتمبر 2025 – حتى الآن",
        details: [
          "إدارة العمليات اليومية للمطبخ وتنسيق المهام.",
          "تنسيق فريق في بيئة عمل متطلبة، بالتوازي مع دراستي الهندسية.",
        ],
      },
    },
  },
  {
    title: "Active member — Treasury & visual design",
    organization: "Leadership: Chemin d'Excellence (LCE)",
    duration: "January 2025 – Present",
    details: [
      "Manage the association's treasury: budget tracking, income and expenses.",
      "Helped digitalise webinars and activities, and designed visual materials (posters, visual identity).",
    ],
    translations: {
      fr: {
        title: "Membre actif — Trésorerie et supports visuels",
        organization: "Leadership : Chemin d'Excellence (LCE)",
        duration: "Janvier 2025 – Aujourd'hui",
        details: [
          "Gestion de la trésorerie de l'association : suivi du budget, des recettes et des dépenses.",
          "Contribution à la digitalisation des webinaires et des activités, création de supports visuels (affiches, identité).",
        ],
      },
      es: {
        title: "Miembro activo — Tesorería y diseño visual",
        organization: "Leadership: Chemin d'Excellence (LCE)",
        duration: "Enero de 2025 – Actualidad",
        details: [
          "Gestión de la tesorería de la asociación: seguimiento del presupuesto, ingresos y gastos.",
          "Contribución a la digitalización de webinarios y actividades, y creación de materiales visuales (carteles, identidad).",
        ],
      },
      ar: {
        title: "عضو نشيط — الخزينة والتصميم البصري",
        organization: "Leadership: Chemin d'Excellence (LCE)",
        duration: "يناير 2025 – حتى الآن",
        details: [
          "تسيير خزينة الجمعية: تتبع الميزانية والمداخيل والمصاريف.",
          "المساهمة في رقمنة الندوات عبر الإنترنت والأنشطة، وتصميم مواد بصرية (ملصقات وهوية بصرية).",
        ],
      },
    },
  },
  {
    title: "Active member — Event organisation",
    organization: "ANEM (Association of Nigerien Students in Morocco) · Oujda",
    duration: "October 2022",
    details: [
      "Took an active part in preparing and organising the 2023 Cultural Day.",
    ],
    translations: {
      fr: {
        title: "Membre actif — Organisation d'événements",
        organization:
          "ANEM (Association des Nigériens Étudiants au Maroc) · Oujda",
        duration: "Octobre 2022",
        details: [
          "Participation active à la préparation et à l'organisation de la Journée culturelle 2023.",
        ],
      },
      es: {
        title: "Miembro activo — Organización de eventos",
        organization:
          "ANEM (Asociación de Estudiantes Nigerinos en Marruecos) · Oujda",
        duration: "Octubre de 2022",
        details: [
          "Participación activa en la preparación y organización de la Jornada Cultural 2023.",
        ],
      },
      ar: {
        title: "عضو نشيط — تنظيم الفعاليات",
        organization: "ANEM (جمعية الطلبة النيجريين بالمغرب) · وجدة",
        duration: "أكتوبر 2022",
        details: ["المشاركة الفعالة في التحضير والتنظيم لليوم الثقافي 2023."],
      },
    },
  },
];
