// Projets : texte de base en anglais (langue par défaut du site) + traductions
// fr / es / ar. Les technologies, liens et dates ne se traduisent pas.

export interface ProjectText {
  name?: string;
  description: string;
  role: string;
  highlights: string[];
  challenges: string[];
}

export interface ProjectData extends ProjectText {
  id: number;
  name: string;
  tools: string[];
  code: string;
  demo: string;
  date: string;
  images: string[];
  videos: string[];
  translations: Record<"fr" | "es" | "ar", ProjectText>;
}

export const projectsData: ProjectData[] = [
  {
    id: 13,
    name: "Edge Computing & AI — Embedded Offline AI Assistant",
    description:
      "Academic project (PFM, team of 2): an Android AI assistant that runs 100% offline — voice commands, local LLM answers and image classification, with no data leaving the phone. Qwen3.5-0.8B and Vosk speech-to-text are embedded on the phone in a hexagonal architecture, with a model optimisation pipeline and EfficientNet-Lite image classification.",
    tools: [
      "Android",
      "Qwen3.5-0.8B",
      "Vosk STT",
      "EfficientNet-Lite",
      "Supabase",
    ],
    role: "Edge AI & Mobile Developer (academic)",
    code: "",
    demo: "",
    date: "2026-06-30",
    images: [
      "/projects/edge-ai/app-screens.webp",
      "/projects/edge-ai/features.webp",
      "/projects/edge-ai/title.webp",
    ],
    videos: [""],
    highlights: [
      "Qwen3.5-0.8B LLM and Vosk STT embedded on a smartphone, 100% offline, in a hexagonal architecture.",
      "Model optimisation pipeline: compression, quantisation, encoding and compilation.",
      "Voice assistant that understands commands and executes Android actions (e.g. “Open WhatsApp”).",
      "On-device image classification with EfficientNet-Lite (int8, ~100 ms per photo).",
      "Privacy-by-design hybrid router (smart routing to the cloud only when needed) and offline-first telemetry synced via Supabase.",
    ],
    challenges: [
      "Fitting an LLM and speech recognition into a phone's memory and compute budget.",
      "Keeping the assistant useful with no network while syncing safely when one is available.",
    ],
    translations: {
      fr: {
        name: "Edge Computing & IA — Assistant IA embarqué hors ligne",
        description:
          "Projet académique (PFM, binôme) : un assistant IA Android qui fonctionne à 100 % hors ligne — commandes vocales, réponses d'un LLM local et classification d'images, sans qu'aucune donnée ne quitte le téléphone. Qwen3.5-0.8B et la reconnaissance vocale Vosk sont embarqués sur le smartphone en architecture hexagonale, avec un pipeline d'optimisation des modèles et une classification d'images EfficientNet-Lite.",
        role: "Développeur Edge AI et mobile (académique)",
        highlights: [
          "LLM Qwen3.5-0.8B et Vosk STT embarqués sur smartphone, 100 % hors ligne, en architecture hexagonale.",
          "Pipeline d'optimisation des modèles : compression, quantification, encodage et compilation.",
          "Assistant vocal qui comprend les commandes et exécute des actions Android (ex. « Ouvre WhatsApp »).",
          "Classification d'images sur l'appareil avec EfficientNet-Lite (int8, ~100 ms par photo).",
          "Routeur hybride Privacy-by-Design (routage intelligent vers le cloud seulement si nécessaire) et télémétrie offline-first synchronisée via Supabase.",
        ],
        challenges: [
          "Faire tenir un LLM et la reconnaissance vocale dans la mémoire et la puissance d'un téléphone.",
          "Rester utile sans réseau tout en synchronisant de façon sûre quand il revient.",
        ],
      },
      es: {
        name: "Edge Computing e IA — Asistente de IA embebido sin conexión",
        description:
          "Proyecto académico (PFM, en pareja): un asistente de IA para Android que funciona 100 % sin conexión — comandos de voz, respuestas de un LLM local y clasificación de imágenes, sin que ningún dato salga del teléfono. Qwen3.5-0.8B y el reconocimiento de voz Vosk se integran en el teléfono con una arquitectura hexagonal, junto con un pipeline de optimización de modelos y clasificación de imágenes con EfficientNet-Lite.",
        role: "Desarrollador Edge AI y móvil (académico)",
        highlights: [
          "LLM Qwen3.5-0.8B y Vosk STT integrados en el teléfono, 100 % sin conexión, con arquitectura hexagonal.",
          "Pipeline de optimización de modelos: compresión, cuantización, codificación y compilación.",
          "Asistente de voz que entiende los comandos y ejecuta acciones de Android (p. ej. «Abre WhatsApp»).",
          "Clasificación de imágenes en el dispositivo con EfficientNet-Lite (int8, ~100 ms por foto).",
          "Router híbrido Privacy-by-Design (enrutamiento inteligente a la nube solo si es necesario) y telemetría offline-first sincronizada con Supabase.",
        ],
        challenges: [
          "Hacer caber un LLM y el reconocimiento de voz en la memoria y la potencia de un teléfono.",
          "Seguir siendo útil sin red y sincronizar de forma segura cuando vuelve.",
        ],
      },
      ar: {
        name: "الحوسبة الطرفية والذكاء الاصطناعي — مساعد ذكاء اصطناعي مدمج دون اتصال",
        description:
          "مشروع أكاديمي (PFM، ضمن ثنائي): مساعد ذكاء اصطناعي على Android يعمل دون اتصال بنسبة 100% — أوامر صوتية وإجابات من نموذج لغة محلي وتصنيف للصور، دون أن تغادر أي بيانات الهاتف. تم تضمين Qwen3.5-0.8B والتعرّف على الكلام Vosk في الهاتف بمعمارية سداسية، مع خط لتحسين النماذج وتصنيف الصور بـ EfficientNet-Lite.",
        role: "مطوّر Edge AI وتطبيقات الهاتف (أكاديمي)",
        highlights: [
          "نموذج اللغة Qwen3.5-0.8B وVosk STT مدمجان في الهاتف، دون اتصال بالكامل، بمعمارية سداسية.",
          "خط تحسين النماذج: الضغط والتكميم والترميز والتصريف.",
          "مساعد صوتي يفهم الأوامر وينفّذ إجراءات Android (مثل «افتح WhatsApp»).",
          "تصنيف الصور على الجهاز باستخدام EfficientNet-Lite (int8، نحو 100 ms لكل صورة).",
          "موجّه هجين يحترم الخصوصية منذ التصميم (توجيه ذكي نحو السحابة عند الحاجة فقط)، وقياس عن بُعد يعمل دون اتصال ويُزامَن عبر Supabase.",
        ],
        challenges: [
          "إدخال نموذج لغة وتعرّف على الكلام ضمن ذاكرة الهاتف وقدرته الحسابية.",
          "البقاء مفيدًا دون شبكة مع مزامنة آمنة عند عودتها.",
        ],
      },
    },
  },
  {
    id: 12,
    name: "AriMayi — Technical-Debt Audit Platform",
    description:
      "Software engineering internship (remote, Île-de-France, Agile Scrum team of 20) on a SaaS platform that audits technical debt: I designed the event-driven orchestrator (an 11-step pipeline coordinating 15 modules) and built the reporting module that scores 7 types of debt and generates remediation plans.",
    tools: [
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "Pydantic",
      "LangChain",
      "Next.js",
      "Docker",
      "Nginx",
      "OpenAPI",
      "Pytest",
    ],
    role: "Software Engineer Intern",
    code: "",
    demo: "",
    date: "2026-10-31",
    images: ["/projects/arimayi/orchestration.png"],
    videos: [""],
    highlights: [
      "Event-driven orchestrator (M16): 11-step pipeline coordinating 15 modules, with idempotency, retries and crash recovery.",
      "Reporting module (M11) built end to end: scores across 7 debt types and remediation plans, with over 1,436 passing tests.",
      "Design system, Next.js front-end contributions and the acquisition landing page.",
      "Platform integration validated by over 7,200 automated tests.",
    ],
    challenges: [
      "Guaranteeing idempotent, recoverable processing across a long multi-module pipeline.",
      "Turning LLM outputs into reliable, structured data (Pydantic validation).",
    ],
    translations: {
      fr: {
        name: "AriMayi — Plateforme d'audit de dette technique",
        description:
          "Stage d'ingénieur logiciel (à distance, Île-de-France, équipe Agile Scrum de 20 personnes) sur une plateforme SaaS d'audit de dette technique : conception de l'orchestrateur événementiel (pipeline en 11 étapes coordonnant 15 modules) et développement du module de reporting qui note 7 types de dette et génère des plans de remédiation.",
        role: "Software Engineer Intern",
        highlights: [
          "Orchestrateur événementiel (M16) : pipeline en 11 étapes coordonnant 15 modules, avec idempotence, retries et reprise après panne.",
          "Module de reporting (M11) développé de bout en bout : scores sur 7 types de dette et plans de remédiation, avec plus de 1 436 tests au vert.",
          "Design system, contributions au front-end Next.js et landing page d'acquisition.",
          "Intégration de la plateforme validée par plus de 7 200 tests automatisés.",
        ],
        challenges: [
          "Garantir des traitements idempotents et reprenables sur un long pipeline multi-modules.",
          "Transformer les sorties de LLM en données structurées fiables (validation Pydantic).",
        ],
      },
      es: {
        name: "AriMayi — Plataforma de auditoría de deuda técnica",
        description:
          "Prácticas de ingeniería de software (en remoto, Île-de-France, equipo Agile Scrum de 20 personas) en una plataforma SaaS de auditoría de deuda técnica: diseñé el orquestador orientado a eventos (un pipeline de 11 etapas que coordina 15 módulos) y desarrollé el módulo de informes que puntúa 7 tipos de deuda y genera planes de remediación.",
        role: "Ingeniero de software en prácticas",
        highlights: [
          "Orquestador orientado a eventos (M16): pipeline de 11 etapas que coordina 15 módulos, con idempotencia, reintentos y recuperación ante fallos.",
          "Módulo de informes (M11) desarrollado de principio a fin: puntuaciones sobre 7 tipos de deuda y planes de remediación, con más de 1436 pruebas en verde.",
          "Design system, contribuciones al front-end Next.js y landing page de captación.",
          "Integración de la plataforma validada por más de 7200 pruebas automatizadas.",
        ],
        challenges: [
          "Garantizar procesos idempotentes y recuperables en un largo pipeline de varios módulos.",
          "Convertir las salidas de LLM en datos estructurados fiables (validación con Pydantic).",
        ],
      },
      ar: {
        name: "AriMayi — منصة تدقيق الدين التقني",
        description:
          "تدريب في هندسة البرمجيات (عن بُعد، إيل دو فرانس، فريق Agile Scrum من 20 شخصًا) على منصة SaaS لتدقيق الدين التقني: صمّمت المنسّق القائم على الأحداث (خط معالجة من 11 مرحلة ينسّق 15 وحدة) وطوّرت وحدة التقارير التي تقيّم 7 أنواع من الدين التقني وتنشئ خطط المعالجة.",
        role: "متدرب مهندس برمجيات",
        highlights: [
          "منسّق قائم على الأحداث (M16): خط معالجة من 11 مرحلة ينسّق 15 وحدة، مع عدم التكرار وإعادة المحاولة والاستئناف بعد الأعطال.",
          "وحدة التقارير (M11) مطوّرة بالكامل: درجات لـ 7 أنواع من الدين التقني وخطط معالجة، مع أكثر من 1436 اختبارًا ناجحًا.",
          "نظام التصميم، ومساهمات في الواجهة الأمامية بـ Next.js، وصفحة الاستقطاب.",
          "دمج المنصة الذي تم التحقق منه بأكثر من 7200 اختبار آلي.",
        ],
        challenges: [
          "ضمان معالجة غير مكررة وقابلة للاستئناف عبر خط معالجة طويل متعدد الوحدات.",
          "تحويل مخرجات نماذج اللغة إلى بيانات منظمة وموثوقة (التحقق عبر Pydantic).",
        ],
      },
    },
  },
  {
    id: 1,
    name: "HubEats",
    description:
      "Food-delivery marketplace built as my end-of-year project (PFA): customers, restaurants and couriers on a platform of 9 microservices (Spring Cloud Gateway, Eureka, RabbitMQ), with real-time order tracking over WebSocket, resilience (Resilience4j), observability (Prometheus, Grafana) and Docker containerisation. The platform also includes an intelligent solution.",
    tools: [
      "Spring Boot",
      "Spring Cloud",
      "React",
      "Flutter",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "WebSocket",
      "Firebase",
      "MinIO/S3",
      "Docker",
      "Prometheus",
      "Grafana",
    ],
    role: "Software Engineer — end-of-year project (PFA)",
    code: "https://github.com/omarbahtoure/hubeats",
    demo: "",
    date: "2026-06-15",
    images: ["/projects/hubeats/landing.png"],
    videos: [""],
    highlights: [
      "Microservices architecture: 9 services behind Spring Cloud Gateway, with Eureka service discovery and RabbitMQ messaging.",
      "Real-time order and courier tracking over WebSocket.",
      "Resilience with Resilience4j (circuit breakers, retries) and observability with Prometheus and Grafana.",
      "Web (React) and mobile (Flutter) clients; storage with PostgreSQL, Redis, Firebase and MinIO/S3.",
      "Integration of an intelligent solution into the platform.",
    ],
    challenges: [
      "Keeping data consistent across 9 independent services.",
      "Real-time synchronisation between customers, restaurants and couriers.",
      "Making the platform resilient and observable when a service fails.",
    ],
    translations: {
      fr: {
        description:
          "Marketplace de livraison de repas développée comme Projet de Fin d'Année (PFA) : clients, restaurants et livreurs sur une plateforme de 9 microservices (Spring Cloud Gateway, Eureka, RabbitMQ), avec suivi temps réel par WebSocket, résilience (Resilience4j), observabilité (Prometheus, Grafana) et conteneurisation Docker. La plateforme intègre également une solution intelligente.",
        role: "Software Engineer — Projet de Fin d'Année (PFA)",
        highlights: [
          "Architecture microservices : 9 services derrière Spring Cloud Gateway, découverte de services Eureka et messagerie RabbitMQ.",
          "Suivi des commandes et des livreurs en temps réel par WebSocket.",
          "Résilience avec Resilience4j (circuit breakers, retries) et observabilité avec Prometheus et Grafana.",
          "Clients web (React) et mobile (Flutter) ; stockage PostgreSQL, Redis, Firebase et MinIO/S3.",
          "Intégration d'une solution intelligente à la plateforme.",
        ],
        challenges: [
          "Garder des données cohérentes entre 9 services indépendants.",
          "Synchroniser en temps réel clients, restaurants et livreurs.",
          "Rendre la plateforme résiliente et observable quand un service tombe.",
        ],
      },
      es: {
        description:
          "Marketplace de reparto de comida desarrollado como proyecto de fin de curso (PFA): clientes, restaurantes y repartidores en una plataforma de 9 microservicios (Spring Cloud Gateway, Eureka, RabbitMQ), con seguimiento en tiempo real por WebSocket, resiliencia (Resilience4j), observabilidad (Prometheus, Grafana) y contenedores Docker. La plataforma también integra una solución inteligente.",
        role: "Software Engineer — proyecto de fin de curso (PFA)",
        highlights: [
          "Arquitectura de microservicios: 9 servicios tras Spring Cloud Gateway, con descubrimiento Eureka y mensajería RabbitMQ.",
          "Seguimiento de pedidos y repartidores en tiempo real por WebSocket.",
          "Resiliencia con Resilience4j (circuit breakers, reintentos) y observabilidad con Prometheus y Grafana.",
          "Clientes web (React) y móvil (Flutter); almacenamiento con PostgreSQL, Redis, Firebase y MinIO/S3.",
          "Integración de una solución inteligente en la plataforma.",
        ],
        challenges: [
          "Mantener datos coherentes entre 9 servicios independientes.",
          "Sincronizar en tiempo real clientes, restaurantes y repartidores.",
          "Hacer la plataforma resiliente y observable cuando falla un servicio.",
        ],
      },
      ar: {
        description:
          "منصة لتوصيل الطعام طُوّرت كمشروع نهاية السنة (PFA): الزبائن والمطاعم وعمال التوصيل على منصة من 9 خدمات مصغّرة (Spring Cloud Gateway وEureka وRabbitMQ)، مع تتبع فوري عبر WebSocket، ومرونة (Resilience4j)، ومراقبة (Prometheus وGrafana)، وحاويات Docker. تدمج المنصة أيضًا حلًا ذكيًا.",
        role: "مهندس برمجيات — مشروع نهاية السنة (PFA)",
        highlights: [
          "معمارية خدمات مصغّرة: 9 خدمات خلف Spring Cloud Gateway، مع اكتشاف الخدمات Eureka والمراسلة RabbitMQ.",
          "تتبع الطلبات وعمال التوصيل في الوقت الفعلي عبر WebSocket.",
          "المرونة مع Resilience4j والمراقبة مع Prometheus وGrafana.",
          "واجهات ويب (React) وهاتف (Flutter)؛ تخزين عبر PostgreSQL وRedis وFirebase وMinIO/S3.",
          "دمج حل ذكي في المنصة.",
        ],
        challenges: [
          "الحفاظ على اتساق البيانات بين 9 خدمات مستقلة.",
          "المزامنة الفورية بين الزبائن والمطاعم وعمال التوصيل.",
          "جعل المنصة مرنة وقابلة للمراقبة عند تعطّل خدمة.",
        ],
      },
    },
  },
  {
    id: 9,
    name: "Yahya-Express",
    description:
      "Development of the back-end API and a dedicated mobile app for an express delivery solution. REST architecture, management of rides, drivers and real-time delivery tracking. My first experience in a professional development environment.",
    tools: ["Spring Boot", "REST API", "PostgreSQL", "JWT", "Flutter", "Git"],
    role: "Dev Assistant — Back-end & Mobile (Jan. – Nov. 2026)",
    code: "https://github.com/Yahya-Express/backend-api",
    demo: "",
    date: "2026-11-30",
    images: ["/projects/yahya-express/api-doc.png"],
    videos: [""],
    highlights: [
      "Design of a secure REST API for a delivery solution.",
      "Management of business entities: rides, drivers, customers, tracking.",
      "Collaboration in a professional environment with production constraints.",
    ],
    challenges: [
      "Adapting to a professional workflow with quality requirements.",
      "Modelling a complex business domain (delivery logistics).",
    ],
    translations: {
      fr: {
        description:
          "Développement de l'API back-end et d'une application mobile dédiée à une solution de livraison express. Architecture REST, gestion des courses, des chauffeurs et du suivi de livraison en temps réel. Première expérience en environnement de développement professionnel.",
        role: "Dev Assistant — back-end et mobile (janv. – nov. 2026)",
        highlights: [
          "Conception d'une API REST sécurisée pour une solution de livraison.",
          "Gestion des entités métier : courses, chauffeurs, clients, suivi.",
          "Collaboration en environnement professionnel avec contraintes de production.",
        ],
        challenges: [
          "Adaptation à un workflow professionnel avec exigences de qualité.",
          "Modélisation d'un domaine métier complexe (logistique de livraison).",
        ],
      },
      es: {
        description:
          "Desarrollo de la API back-end y de una aplicación móvil dedicada para una solución de entrega exprés. Arquitectura REST, gestión de trayectos, conductores y seguimiento de entregas en tiempo real. Mi primera experiencia en un entorno de desarrollo profesional.",
        role: "Dev Assistant — back-end y móvil (ene. – nov. 2026)",
        highlights: [
          "Diseño de una API REST segura para una solución de entregas.",
          "Gestión de las entidades de negocio: trayectos, conductores, clientes y seguimiento.",
          "Colaboración en un entorno profesional con restricciones de producción.",
        ],
        challenges: [
          "Adaptación a un flujo de trabajo profesional con exigencias de calidad.",
          "Modelado de un dominio de negocio complejo (logística de entregas).",
        ],
      },
      ar: {
        description:
          "تطوير واجهة برمجة التطبيقات الخلفية وتطبيق هاتف مخصص لحل توصيل سريع. معمارية REST، وإدارة الرحلات والسائقين وتتبع التوصيل في الوقت الفعلي. أول تجربة لي في بيئة تطوير احترافية.",
        role: "مساعد مطوّر — الواجهة الخلفية والهاتف (يناير – نوفمبر 2026)",
        highlights: [
          "تصميم واجهة REST آمنة لحل توصيل.",
          "إدارة كيانات العمل: الرحلات، السائقون، الزبائن، والتتبع.",
          "العمل الجماعي في بيئة احترافية مع قيود بيئة الإنتاج.",
        ],
        challenges: [
          "التأقلم مع سير عمل احترافي ومتطلبات الجودة.",
          "نمذجة مجال عمل معقد (لوجستيك التوصيل).",
        ],
      },
    },
  },
  {
    id: 3,
    name: "Profila",
    description:
      "Single-page web platform for managing a professional profile: create, customise and share a modern digital business card. Integrates the Gemini Flash 2.5 model to automatically tailor the résumé to each job offer. Robust back-end with a REST API, secure authentication and a responsive interface showcasing skills and achievements.",
    tools: [
      "ReactJs",
      "Tailwind CSS",
      "Gemini Flash 2.5",
      "REST API",
      "PostgreSQL",
    ],
    role: "Full-Stack Developer",
    code: "https://github.com/omarbahtoure/profila-app",
    demo: "https://profila-app.vercel.app/",
    date: "2026-02-15",
    images: ["/projects/profila/cover.png"],
    videos: [""],
    highlights: [
      "Publicly deployed: generates a targeted CV in under 3 minutes, already used by more than 10 students.",
      "Built a Next.js single-page web app integrating the Gemini Flash 2.5 model to automatically tailor the résumé to each job offer.",
      "Responsive, mobile-first interface with Tailwind CSS.",
    ],
    challenges: [
      "Optimising load time and server-side rendering (SSR).",
      "Orchestrating Gemini API calls while managing context and costs.",
      "Handling responsive layouts for every screen size.",
    ],
    translations: {
      fr: {
        description:
          "Plateforme web SPA de gestion de profil professionnel permettant de créer, personnaliser et partager une carte de visite numérique moderne. Intègre le modèle Gemini Flash 2.5 pour adapter automatiquement le CV aux différentes offres d'emploi. Architecture backend robuste avec API REST, authentification sécurisée et interface responsive mettant en avant compétences et réalisations.",
        role: "Développeur Full-Stack",
        highlights: [
          "Plateforme publique déployée : génère un CV ciblé en moins de 3 minutes, déjà utilisée par plus de 10 étudiants.",
          "Conception d'une application web SPA avec Next.js intégrant le modèle Gemini Flash 2.5 pour l'adaptation automatique du CV aux différentes offres.",
          "Interface responsive optimisée mobile-first avec Tailwind CSS.",
        ],
        challenges: [
          "Optimisation du temps de chargement et du rendu côté serveur (SSR).",
          "Orchestration des appels à l'API Gemini avec gestion du contexte et des coûts.",
          "Gestion du responsive pour tous les formats d'écran.",
        ],
      },
      es: {
        description:
          "Plataforma web SPA para gestionar un perfil profesional: crear, personalizar y compartir una tarjeta de visita digital moderna. Integra el modelo Gemini Flash 2.5 para adaptar automáticamente el CV a cada oferta de empleo. Back-end sólido con API REST, autenticación segura e interfaz responsive que destaca habilidades y logros.",
        role: "Desarrollador Full-Stack",
        highlights: [
          "Plataforma pública desplegada: genera un CV adaptado en menos de 3 minutos, ya utilizada por más de 10 estudiantes.",
          "Desarrollo de una aplicación web SPA con Next.js que integra el modelo Gemini Flash 2.5 para adaptar automáticamente el CV a cada oferta.",
          "Interfaz responsive pensada primero para móvil con Tailwind CSS.",
        ],
        challenges: [
          "Optimización del tiempo de carga y del renderizado en el servidor (SSR).",
          "Orquestación de las llamadas a la API de Gemini gestionando el contexto y los costes.",
          "Diseño responsive para todos los tamaños de pantalla.",
        ],
      },
      ar: {
        description:
          "منصة ويب أحادية الصفحة لإدارة الملف المهني: إنشاء بطاقة أعمال رقمية عصرية وتخصيصها ومشاركتها. تدمج نموذج Gemini Flash 2.5 لتكييف السيرة الذاتية تلقائيًا مع كل عرض عمل. واجهة خلفية متينة مع واجهة REST ومصادقة آمنة وواجهة متجاوبة تبرز المهارات والإنجازات.",
        role: "مطوّر Full-Stack",
        highlights: [
          "منصة عامة منشورة: تُنشئ سيرة ذاتية موجّهة في أقل من 3 دقائق، ويستخدمها أكثر من 10 طلاب.",
          "تطوير تطبيق ويب أحادي الصفحة بـ Next.js يدمج نموذج Gemini Flash 2.5 لتكييف السيرة الذاتية تلقائيًا مع كل عرض.",
          "واجهة متجاوبة مصممة للهاتف أولًا باستخدام Tailwind CSS.",
        ],
        challenges: [
          "تحسين زمن التحميل والعرض من جهة الخادم (SSR).",
          "تنظيم استدعاءات واجهة Gemini مع إدارة السياق والتكاليف.",
          "ضمان تجاوب الواجهة مع جميع أحجام الشاشات.",
        ],
      },
    },
  },
  {
    id: 4,
    name: "Restaurant API - Microservices",
    description:
      "Distributed back-end for a restaurant management system built on a microservice architecture. Decoupled services communicate through an API Gateway, a Eureka service registry and asynchronous messaging. Demonstrates command of the Spring Cloud stack and horizontal scalability.",
    tools: [
      "Spring Boot",
      "Spring Cloud",
      "Eureka",
      "API Gateway",
      "REST API",
      "Docker",
    ],
    role: "Backend Developer",
    code: "https://github.com/omarbahtoure/restaurant-pfa-api-backend-microservices",
    demo: "",
    date: "2025-12-05",
    images: ["/projects/restaurant-microservices/architecture.png"],
    videos: [""],
    highlights: [
      "Complete microservice architecture with an API Gateway and Eureka service discovery.",
      "Business logic split into independent services (orders, menu, users).",
      "Inter-service communication over REST with centralised configuration.",
    ],
    challenges: [
      "Orchestrating and deploying many services together.",
      "Handling distributed transactions and data consistency.",
      "Setting up monitoring and circuit breakers for resilience.",
    ],
    translations: {
      fr: {
        name: "Restaurant API - Microservices",
        description:
          "Back-end distribué d'un système de gestion de restaurant suivant une architecture microservices. Services découplés communiquant via une API Gateway, registre de services Eureka et messagerie asynchrone. Démontre la maîtrise du pattern Spring Cloud et de la scalabilité horizontale.",
        role: "Développeur back-end",
        highlights: [
          "Architecture microservices complète avec API Gateway et service discovery Eureka.",
          "Découplage métier en plusieurs services indépendants (commandes, menu, utilisateurs).",
          "Communication inter-services via REST et configuration centralisée.",
        ],
        challenges: [
          "Orchestration et déploiement coordonné de multiples services.",
          "Gestion des transactions distribuées et de la cohérence des données.",
          "Mise en place du monitoring et du circuit-breaker pour la résilience.",
        ],
      },
      es: {
        name: "API de restaurante - Microservicios",
        description:
          "Back-end distribuido de un sistema de gestión de restaurantes basado en una arquitectura de microservicios. Servicios desacoplados que se comunican mediante un API Gateway, un registro de servicios Eureka y mensajería asíncrona. Demuestra el dominio de Spring Cloud y de la escalabilidad horizontal.",
        role: "Desarrollador back-end",
        highlights: [
          "Arquitectura de microservicios completa con API Gateway y descubrimiento de servicios con Eureka.",
          "Lógica de negocio dividida en servicios independientes (pedidos, menú, usuarios).",
          "Comunicación entre servicios por REST con configuración centralizada.",
        ],
        challenges: [
          "Orquestación y despliegue coordinado de múltiples servicios.",
          "Gestión de transacciones distribuidas y de la coherencia de los datos.",
          "Puesta en marcha de monitorización y circuit breakers para la resiliencia.",
        ],
      },
      ar: {
        name: "واجهة برمجة لمطعم - خدمات مصغّرة",
        description:
          "واجهة خلفية موزعة لنظام تسيير مطعم مبنية على معمارية الخدمات المصغّرة. خدمات مستقلة تتواصل عبر API Gateway وسجل خدمات Eureka ورسائل غير متزامنة. يبرز إتقان Spring Cloud وقابلية التوسع الأفقي.",
        role: "مطوّر الواجهة الخلفية",
        highlights: [
          "معمارية خدمات مصغّرة كاملة مع API Gateway واكتشاف الخدمات عبر Eureka.",
          "تقسيم منطق العمل إلى خدمات مستقلة (الطلبات، القائمة، المستخدمون).",
          "تواصل بين الخدمات عبر REST مع إعدادات مركزية.",
        ],
        challenges: [
          "تنسيق ونشر عدة خدمات بشكل متزامن.",
          "إدارة المعاملات الموزعة واتساق البيانات.",
          "إعداد المراقبة وآلية قاطع الدائرة (circuit breaker) لضمان المرونة.",
        ],
      },
    },
  },
  {
    id: 2,
    name: "MeteoLive",
    description:
      "Real-time weather app using the OpenWeather API to display forecasts, temperatures and current conditions for any city. Clean interface with dynamic search, geolocation and clear 5-day visualisation of atmospheric data.",
    tools: ["ReactJs", "Tailwind CSS", "OpenWeather API", "Geolocation API"],
    role: "Full-Stack Developer",
    code: "",
    demo: "https://meteolive.bahoumartoure.com/",
    date: "2026-01-20",
    images: ["/projects/meteolive/dashboard.png"],
    videos: [""],
    highlights: [
      "OpenWeather API integration with smart server-side caching.",
      "Instant city search with autocomplete.",
      "5-day forecasts with dynamic charts.",
    ],
    challenges: [
      "Coping with the external API's rate limits.",
      "Optimising a mobile-first user experience.",
    ],
    translations: {
      fr: {
        description:
          "Application météo en temps réel consommant l'API OpenWeather pour afficher prévisions, températures et conditions actuelles d'une ville donnée. Interface épurée avec recherche dynamique, géolocalisation et visualisation claire des données atmosphériques sur 5 jours.",
        role: "Développeur Full-Stack",
        highlights: [
          "Intégration de l'API OpenWeather avec mise en cache intelligente côté serveur.",
          "Recherche instantanée de ville avec auto-complétion.",
          "Affichage des prévisions sur 5 jours avec graphiques dynamiques.",
        ],
        challenges: [
          "Gestion des limitations de taux (rate limits) de l'API externe.",
          "Optimisation de l'expérience utilisateur mobile-first.",
        ],
      },
      es: {
        description:
          "Aplicación meteorológica en tiempo real que consume la API de OpenWeather para mostrar previsiones, temperaturas y condiciones actuales de cualquier ciudad. Interfaz limpia con búsqueda dinámica, geolocalización y una visualización clara de los datos atmosféricos a 5 días.",
        role: "Desarrollador Full-Stack",
        highlights: [
          "Integración de la API de OpenWeather con caché inteligente en el servidor.",
          "Búsqueda instantánea de ciudades con autocompletado.",
          "Previsiones a 5 días con gráficos dinámicos.",
        ],
        challenges: [
          "Gestión de los límites de peticiones (rate limits) de la API externa.",
          "Optimización de la experiencia de usuario pensada primero para móvil.",
        ],
      },
      ar: {
        description:
          "تطبيق طقس في الوقت الفعلي يعتمد على واجهة OpenWeather لعرض التوقعات ودرجات الحرارة والأحوال الحالية لأي مدينة. واجهة بسيطة مع بحث ديناميكي وتحديد الموقع الجغرافي وعرض واضح لبيانات الطقس على مدى 5 أيام.",
        role: "مطوّر Full-Stack",
        highlights: [
          "دمج واجهة OpenWeather مع تخزين مؤقت ذكي من جهة الخادم.",
          "بحث فوري عن المدن مع الإكمال التلقائي.",
          "عرض توقعات 5 أيام برسوم بيانية ديناميكية.",
        ],
        challenges: [
          "التعامل مع حدود عدد الطلبات (rate limits) في الواجهة الخارجية.",
          "تحسين تجربة المستخدم مع إعطاء الأولوية للهاتف.",
        ],
      },
    },
  },
  {
    id: 5,
    name: "Deep Learning - LSTM Sequence Engineering",
    description:
      "End-of-module Deep Learning mini-project exploring three major LSTM applications in NLP: autoregressive text generation on Frankenstein, Seq2Seq EN-FR machine translation, and multi-class classification on AG News. Comparative study of LSTM vs BiLSTM vs GRU in terms of performance and computational cost.",
    tools: [
      "Python",
      "TensorFlow",
      "Keras",
      "LSTM",
      "Seq2Seq",
      "NLP",
      "Beam Search",
    ],
    role: "ML Engineer",
    code: "",
    demo: "",
    date: "2025-11-25",
    images: ["/projects/deep-learning-lstm/courbes.png"],
    videos: [""],
    highlights: [
      "Part 1: two-layer autoregressive LSTM for character-level completion (71% validation accuracy, Beam Search with BEAM_SIZE=8).",
      "Part 2: Seq2Seq encoder-decoder architecture with teacher forcing for English-French translation.",
      "Part 3: AG News classification at 91% accuracy (F1 = 0.92), comparing LSTM / BiLSTM (+1.5%) / GRU.",
    ],
    challenges: [
      "Memory management of one-hot encoding on large corpora.",
      "Mitigating mode collapse in greedy generation (Beam Search, sampling).",
      "Understanding the fixed context-vector bottleneck in Seq2Seq.",
    ],
    translations: {
      fr: {
        name: "Deep Learning - Ingénierie des Séquences LSTM",
        description:
          "Mini-projet de fin de module Deep Learning explorant trois applications majeures des LSTM en NLP : génération de texte autoregressive sur Frankenstein, traduction automatique Seq2Seq EN-FR, et classification multi-classes sur AG News. Étude comparative LSTM vs BiLSTM vs GRU sur les performances et le coût computationnel.",
        role: "Ingénieur ML",
        highlights: [
          "Partie 1 : LSTM autoregressif 2 couches pour la complétion caractère par caractère (Accuracy validation 71%, Beam Search BEAM_SIZE=8).",
          "Partie 2 : Architecture encodeur-décodeur Seq2Seq avec teacher forcing pour la traduction Anglais-Français.",
          "Partie 3 : Classification AG News à 91% d'accuracy (F1 = 0.92), avec comparaison LSTM / BiLSTM (+1.5%) / GRU.",
        ],
        challenges: [
          "Gestion mémoire de l'encodage one-hot sur de grands corpus.",
          "Atténuation du mode collapse en génération greedy (Beam Search, sampling).",
          "Compréhension du goulot d'étranglement du vecteur de contexte fixe en Seq2Seq.",
        ],
      },
      es: {
        name: "Deep Learning - Ingeniería de secuencias LSTM",
        description:
          "Miniproyecto de fin de módulo de Deep Learning que explora tres aplicaciones clave de las LSTM en NLP: generación de texto autorregresiva sobre Frankenstein, traducción automática Seq2Seq EN-FR y clasificación multiclase sobre AG News. Estudio comparativo de LSTM, BiLSTM y GRU en rendimiento y coste computacional.",
        role: "Ingeniero de ML",
        highlights: [
          "Parte 1: LSTM autorregresiva de 2 capas para completar texto carácter a carácter (71 % de accuracy en validación, Beam Search con BEAM_SIZE=8).",
          "Parte 2: arquitectura codificador-decodificador Seq2Seq con teacher forcing para la traducción inglés-francés.",
          "Parte 3: clasificación de AG News con un 91 % de accuracy (F1 = 0,92), comparando LSTM / BiLSTM (+1,5 %) / GRU.",
        ],
        challenges: [
          "Gestión de memoria de la codificación one-hot en corpus grandes.",
          "Mitigación del mode collapse en la generación greedy (Beam Search, muestreo).",
          "Comprensión del cuello de botella del vector de contexto fijo en Seq2Seq.",
        ],
      },
      ar: {
        name: "التعلم العميق - هندسة المتتاليات بـ LSTM",
        description:
          "مشروع مصغّر في نهاية وحدة التعلم العميق يستكشف ثلاثة تطبيقات رئيسية لشبكات LSTM في معالجة اللغة الطبيعية: توليد نص ذاتي الانحدار على رواية فرانكنشتاين، والترجمة الآلية Seq2Seq من الإنجليزية إلى الفرنسية، والتصنيف متعدد الفئات على AG News. دراسة مقارنة بين LSTM وBiLSTM وGRU من حيث الأداء وكلفة الحساب.",
        role: "مهندس تعلم الآلة",
        highlights: [
          "الجزء 1: شبكة LSTM ذاتية الانحدار بطبقتين لإكمال النص حرفًا بحرف (دقة تحقق 71%، بحث شعاعي BEAM_SIZE=8).",
          "الجزء 2: معمارية مُرمِّز-مفكِّك Seq2Seq مع teacher forcing للترجمة من الإنجليزية إلى الفرنسية.",
          "الجزء 3: تصنيف AG News بدقة 91% (F1 = 0.92) مع مقارنة LSTM / BiLSTM (+1.5%) / GRU.",
        ],
        challenges: [
          "إدارة الذاكرة في الترميز الأحادي (one-hot) على مدوّنات كبيرة.",
          "الحد من ظاهرة mode collapse في التوليد الجشع (البحث الشعاعي، أخذ العينات).",
          "فهم عنق الزجاجة الناتج عن متجه السياق الثابت في Seq2Seq.",
        ],
      },
    },
  },
  {
    id: 7,
    name: "Power BI - Space Missions (1957-2024)",
    description:
      "Power BI analytics dashboard covering 67 years of space missions and more than 7,500 launches. Financial assessment of launch costs, modelling of success rates and profitability analysis by agency, country and launcher type. Historical dataset from Kaggle.",
    tools: ["Power BI", "DAX", "Data Modeling", "Kaggle Dataset"],
    role: "Data Analyst / BI Developer",
    code: "",
    demo: "",
    date: "2025-10-15",
    images: ["/projects/power-bi-space/dashboard.png"],
    videos: [""],
    highlights: [
      "Star-schema model over 7,500+ historical launches (1957-2024).",
      "Financial KPIs (average cost, ROI, success rate) computed in DAX.",
      "Interactive visuals by period, agency and mission type.",
    ],
    challenges: [
      "Cleaning and harmonising 67 years of historical data.",
      "Designing the data model for fast multi-dimensional analysis.",
    ],
    translations: {
      fr: {
        name: "Power BI - Missions Spatiales (1957-2024)",
        description:
          "Tableau de bord analytique Power BI couvrant 67 ans de missions spatiales et plus de 7500 lancements. Évaluation financière des coûts de lancement, modélisation des taux de succès et analyse de la rentabilité par agence, pays et type de lanceur. Dataset historisé issu de Kaggle.",
        role: "Data Analyst / Développeur BI",
        highlights: [
          "Modélisation en étoile sur 7500+ lancements historiques (1957-2024).",
          "Calcul des KPIs financiers (coût moyen, ROI, taux de succès) en DAX.",
          "Visualisations interactives par période, agence et type de mission.",
        ],
        challenges: [
          "Nettoyage et harmonisation des données sur 67 ans d'historique.",
          "Conception du modèle de données pour des analyses multi-dimensionnelles performantes.",
        ],
      },
      es: {
        name: "Power BI - Misiones espaciales (1957-2024)",
        description:
          "Panel analítico de Power BI que abarca 67 años de misiones espaciales y más de 7.500 lanzamientos. Evaluación financiera de los costes de lanzamiento, modelado de las tasas de éxito y análisis de rentabilidad por agencia, país y tipo de lanzador. Dataset histórico de Kaggle.",
        role: "Analista de datos / Desarrollador BI",
        highlights: [
          "Modelo en estrella sobre más de 7.500 lanzamientos históricos (1957-2024).",
          "Cálculo de KPI financieros (coste medio, ROI, tasa de éxito) en DAX.",
          "Visualizaciones interactivas por periodo, agencia y tipo de misión.",
        ],
        challenges: [
          "Limpieza y armonización de 67 años de datos históricos.",
          "Diseño del modelo de datos para análisis multidimensionales eficientes.",
        ],
      },
      ar: {
        name: "Power BI - المهمات الفضائية (1957-2024)",
        description:
          "لوحة تحليلية بـ Power BI تغطي 67 سنة من المهمات الفضائية وأكثر من 7500 عملية إطلاق. تقييم مالي لتكاليف الإطلاق ونمذجة معدلات النجاح وتحليل المردودية حسب الوكالة والبلد ونوع الصاروخ. بيانات تاريخية من Kaggle.",
        role: "محلل بيانات / مطوّر ذكاء الأعمال",
        highlights: [
          "نموذج نجمي يشمل أكثر من 7500 عملية إطلاق تاريخية (1957-2024).",
          "حساب مؤشرات الأداء المالية (متوسط الكلفة، العائد على الاستثمار، معدل النجاح) بلغة DAX.",
          "رسوم تفاعلية حسب الفترة والوكالة ونوع المهمة.",
        ],
        challenges: [
          "تنظيف وتوحيد بيانات تمتد على 67 سنة.",
          "تصميم نموذج بيانات يتيح تحليلات متعددة الأبعاد بأداء عالٍ.",
        ],
      },
    },
  },
  {
    id: 6,
    name: "Fitness Log",
    description:
      "Mobile workout tracking app to log sessions, follow progress and analyse performance over time. Cross-platform Flutter architecture with Firebase for authentication and cloud sync, and SQLite for offline local storage.",
    tools: ["Flutter", "Firebase", "JWT", "SQLite"],
    role: "Full-Stack Developer",
    code: "https://github.com/omarbahtoure/fitness_log_",
    demo: "",
    date: "2025-11-10",
    images: ["/projects/fitness-log/screens.png"],
    videos: [""],
    highlights: [
      "Cross-platform Flutter mobile app with Firebase + JWT authentication.",
      "Local SQLite persistence for offline mode with cloud synchronisation.",
      "Progress statistics and performance charts for each user.",
    ],
    challenges: [
      "Two-way synchronisation between local SQLite and remote Firebase.",
      "Resolving data conflicts when going offline and reconnecting.",
      "Designing a UX suited to everyday workout tracking.",
    ],
    translations: {
      fr: {
        description:
          "Application mobile de suivi d'entraînement sportif permettant d'enregistrer ses séances, suivre sa progression et analyser ses performances dans le temps. Architecture cross-platform Flutter avec Firebase pour l'authentification et la synchronisation cloud, et SQLite pour le stockage local hors-ligne.",
        role: "Développeur Full-Stack",
        highlights: [
          "Application mobile cross-platform Flutter avec authentification Firebase + JWT.",
          "Persistance locale SQLite pour le mode hors-ligne avec synchronisation cloud.",
          "Statistiques de progression et visualisation des performances par utilisateur.",
        ],
        challenges: [
          "Synchronisation bidirectionnelle entre SQLite local et Firebase distant.",
          "Gestion des conflits de données en mode hors-ligne / reconnexion.",
          "Conception UX adaptée au suivi sportif au quotidien.",
        ],
      },
      es: {
        description:
          "Aplicación móvil de seguimiento de entrenamientos para registrar sesiones, seguir el progreso y analizar el rendimiento a lo largo del tiempo. Arquitectura multiplataforma con Flutter, Firebase para la autenticación y la sincronización en la nube, y SQLite para el almacenamiento local sin conexión.",
        role: "Desarrollador Full-Stack",
        highlights: [
          "Aplicación móvil multiplataforma con Flutter y autenticación Firebase + JWT.",
          "Persistencia local con SQLite para el modo sin conexión, con sincronización en la nube.",
          "Estadísticas de progreso y gráficos de rendimiento por usuario.",
        ],
        challenges: [
          "Sincronización bidireccional entre SQLite local y Firebase remoto.",
          "Resolución de conflictos de datos al desconectarse y volver a conectarse.",
          "Diseño de una UX adaptada al seguimiento deportivo diario.",
        ],
      },
      ar: {
        description:
          "تطبيق هاتف لتتبع التمارين الرياضية يتيح تسجيل الحصص ومتابعة التقدم وتحليل الأداء مع مرور الوقت. معمارية متعددة المنصات بـ Flutter مع Firebase للمصادقة والمزامنة السحابية وSQLite للتخزين المحلي دون اتصال.",
        role: "مطوّر Full-Stack",
        highlights: [
          "تطبيق هاتف متعدد المنصات بـ Flutter مع مصادقة Firebase وJWT.",
          "تخزين محلي بـ SQLite للعمل دون اتصال مع مزامنة سحابية.",
          "إحصاءات التقدم ورسوم الأداء لكل مستخدم.",
        ],
        challenges: [
          "مزامنة ثنائية الاتجاه بين SQLite المحلي وFirebase البعيد.",
          "حل تعارضات البيانات عند انقطاع الاتصال وعودته.",
          "تصميم تجربة استخدام تناسب المتابعة الرياضية اليومية.",
        ],
      },
    },
  },
  {
    id: 8,
    name: "Department Management",
    description:
      "HR web application for managing departments and employees, showcasing a complete MVC architecture with Spring Boot. Routes secured with Spring Security, persistence through Spring Data JPA and server-side rendering with Thymeleaf. Team project carried out as part of the engineering curriculum.",
    tools: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "Thymeleaf",
      "MySQL",
    ],
    role: "Backend Developer (Team)",
    code: "https://github.com/zahraemourid/JeeProject",
    demo: "",
    date: "2025-06-15",
    images: ["/projects/gestion-departement/listing.png"],
    videos: [""],
    highlights: [
      "Complete Spring Boot MVC architecture.",
      "Role-based security with Spring Security.",
      "Teamwork with a Git / pull request workflow.",
    ],
    challenges: [
      "Coordinating contributions from several developers on a shared repository.",
      "Handling complex JPA relationships between departments, employees and roles.",
    ],
    translations: {
      fr: {
        name: "Gestion de Département",
        description:
          "Application web RH pour la gestion de départements et d'employés, illustrant une architecture MVC complète avec Spring Boot. Sécurisation des routes par Spring Security, persistance via Spring Data JPA et rendu serveur avec Thymeleaf. Projet collaboratif en équipe étudiante dans le cadre du cursus d'ingénieur.",
        role: "Développeur back-end (en équipe)",
        highlights: [
          "Mise en œuvre d'une architecture MVC Spring Boot complète.",
          "Sécurisation par rôles avec Spring Security.",
          "Collaboration en équipe avec workflow Git / Pull Requests.",
        ],
        challenges: [
          "Coordination des contributions multi-développeurs sur un dépôt partagé.",
          "Gestion des relations JPA complexes entre départements, employés et rôles.",
        ],
      },
      es: {
        name: "Gestión de departamentos",
        description:
          "Aplicación web de RR. HH. para gestionar departamentos y empleados, que ilustra una arquitectura MVC completa con Spring Boot. Rutas protegidas con Spring Security, persistencia con Spring Data JPA y renderizado en el servidor con Thymeleaf. Proyecto en equipo realizado en el marco de la carrera de ingeniería.",
        role: "Desarrollador back-end (en equipo)",
        highlights: [
          "Arquitectura MVC completa con Spring Boot.",
          "Seguridad basada en roles con Spring Security.",
          "Trabajo en equipo con un flujo Git / pull requests.",
        ],
        challenges: [
          "Coordinación de las contribuciones de varios desarrolladores en un repositorio compartido.",
          "Gestión de relaciones JPA complejas entre departamentos, empleados y roles.",
        ],
      },
      ar: {
        name: "تسيير الأقسام",
        description:
          "تطبيق ويب للموارد البشرية لتسيير الأقسام والموظفين، يجسّد معمارية MVC كاملة بـ Spring Boot. تأمين المسارات بـ Spring Security، والحفظ عبر Spring Data JPA، والعرض من جهة الخادم بـ Thymeleaf. مشروع جماعي أُنجز ضمن مسار التكوين الهندسي.",
        role: "مطوّر الواجهة الخلفية (ضمن فريق)",
        highlights: [
          "معمارية MVC كاملة بـ Spring Boot.",
          "تأمين قائم على الأدوار بـ Spring Security.",
          "عمل جماعي بسير عمل Git وطلبات الدمج (Pull Requests).",
        ],
        challenges: [
          "تنسيق مساهمات عدة مطوّرين على مستودع مشترك.",
          "إدارة علاقات JPA معقدة بين الأقسام والموظفين والأدوار.",
        ],
      },
    },
  },
  {
    id: 10,
    name: "Burger Queen",
    description:
      "Flutter mobile app for managing orders in a fast-food chain. Order-taking interface for waiters, kitchen dashboard and billing system. Spring Boot back-end with a REST architecture and relational MySQL persistence.",
    tools: ["Flutter", "REST API"],
    role: "Full-Stack Developer",
    code: "https://github.com/omarbahtoure/burgger_queen",
    demo: "",
    date: "2025-04-05",
    images: ["/projects/burger-queen/order-screen.png"],
    videos: [""],
    highlights: [
      "Real-time order management system for the kitchen.",
      "Waiter interface optimised for tablets.",
      "Automatic generation of receipts.",
    ],
    challenges: [
      "Synchronising orders between several user roles.",
      "Designing a data model suited to a restaurant workflow.",
    ],
    translations: {
      fr: {
        description:
          "Application mobile Flutter de gestion de commandes pour une chaîne de restauration rapide. Interface de prise de commande pour les serveurs, tableau de bord cuisine et système de facturation. Backend Spring Boot avec architecture REST et persistance relationnelle MySQL.",
        role: "Développeur Full-Stack",
        highlights: [
          "Système de gestion de commandes en temps réel pour la cuisine.",
          "Interface serveur optimisée pour tablette.",
          "Génération automatique des tickets de caisse.",
        ],
        challenges: [
          "Synchronisation des commandes entre plusieurs rôles utilisateurs.",
          "Conception d'un modèle de données adapté à un workflow restaurant.",
        ],
      },
      es: {
        description:
          "Aplicación móvil en Flutter para gestionar los pedidos de una cadena de comida rápida. Interfaz de toma de pedidos para camareros, panel de cocina y sistema de facturación. Back-end en Spring Boot con arquitectura REST y persistencia relacional en MySQL.",
        role: "Desarrollador Full-Stack",
        highlights: [
          "Sistema de gestión de pedidos en tiempo real para la cocina.",
          "Interfaz para camareros optimizada para tableta.",
          "Generación automática de tickets de caja.",
        ],
        challenges: [
          "Sincronización de los pedidos entre varios roles de usuario.",
          "Diseño de un modelo de datos adaptado al flujo de trabajo de un restaurante.",
        ],
      },
      ar: {
        description:
          "تطبيق هاتف بـ Flutter لتسيير الطلبات في سلسلة مطاعم للوجبات السريعة. واجهة لتسجيل الطلبات خاصة بالنُّدُل، ولوحة تحكم للمطبخ، ونظام فوترة. واجهة خلفية بـ Spring Boot بمعمارية REST وتخزين علائقي في MySQL.",
        role: "مطوّر Full-Stack",
        highlights: [
          "نظام لتسيير الطلبات في الوقت الفعلي للمطبخ.",
          "واجهة للنُّدُل مُحسَّنة للأجهزة اللوحية.",
          "إنشاء تلقائي لتذاكر الصندوق.",
        ],
        challenges: [
          "مزامنة الطلبات بين عدة أدوار للمستخدمين.",
          "تصميم نموذج بيانات يلائم سير العمل في المطعم.",
        ],
      },
    },
  },
  {
    id: 11,
    name: "Personal Portfolio",
    description:
      "Responsive personal portfolio presenting my projects, skills and background. A showcase of my work in web development, AI and data, hosted on bahoumartoure.com with an architecture optimised for performance and SEO.",
    tools: ["React", "Next.js", "Tailwind CSS"],
    role: "Full-Stack Developer",
    code: "https://github.com/omarbahtoure/MonPortfolio",
    demo: "https://bahoumartoure.com",
    date: "2025-03-10",
    images: ["/projects/portfolio/home.png"],
    videos: [""],
    highlights: [
      "Modern Next.js architecture with hybrid SSR/SSG rendering.",
      "Responsive and accessible design with Tailwind CSS.",
      "Dynamic projects section driven by a structured data source.",
    ],
    challenges: [
      "SEO and Lighthouse performance optimisation.",
      "Designing a scalable, maintainable project data structure.",
    ],
    translations: {
      fr: {
        name: "Portfolio Personnel",
        description:
          "Site portfolio personnel responsive présentant mes projets, compétences et parcours. Vitrine de mes réalisations en développement web, IA et data, hébergée sur bahoumartoure.com avec architecture optimisée pour les performances et le SEO.",
        role: "Développeur Full-Stack",
        highlights: [
          "Architecture moderne Next.js avec rendu hybride SSR/SSG.",
          "Design responsive et accessible avec Tailwind CSS.",
          "Section projets dynamique alimentée par un fichier de données structuré.",
        ],
        challenges: [
          "Optimisation SEO et performance Lighthouse.",
          "Conception d'une structure de données projets évolutive et maintenable.",
        ],
      },
      es: {
        name: "Portafolio personal",
        description:
          "Portafolio personal responsive que presenta mis proyectos, habilidades y trayectoria. Escaparate de mis trabajos en desarrollo web, IA y datos, alojado en bahoumartoure.com con una arquitectura optimizada para el rendimiento y el SEO.",
        role: "Desarrollador Full-Stack",
        highlights: [
          "Arquitectura moderna con Next.js y renderizado híbrido SSR/SSG.",
          "Diseño responsive y accesible con Tailwind CSS.",
          "Sección de proyectos dinámica alimentada por una fuente de datos estructurada.",
        ],
        challenges: [
          "Optimización del SEO y del rendimiento en Lighthouse.",
          "Diseño de una estructura de datos de proyectos escalable y mantenible.",
        ],
      },
      ar: {
        name: "معرض الأعمال الشخصي",
        description:
          "موقع شخصي متجاوب يعرض مشاريعي ومهاراتي ومساري. واجهة لأعمالي في تطوير الويب والذكاء الاصطناعي والبيانات، مستضاف على bahoumartoure.com بمعمارية مُحسَّنة للأداء ولمحركات البحث.",
        role: "مطوّر Full-Stack",
        highlights: [
          "معمارية حديثة بـ Next.js مع عرض هجين SSR/SSG.",
          "تصميم متجاوب وسهل الوصول باستخدام Tailwind CSS.",
          "قسم مشاريع ديناميكي يعتمد على مصدر بيانات منظم.",
        ],
        challenges: [
          "تحسين محركات البحث والأداء في Lighthouse.",
          "تصميم بنية بيانات للمشاريع قابلة للتطور وسهلة الصيانة.",
        ],
      },
    },
  },
];
