-- Profil mis à jour depuis le CV (décembre 2026) : couleur bleu marine,
-- portrait détouré, CV publié par défaut, stage AriMayi, activités
-- parauniversitaires, compétences du CV. Généré depuis utils/Data/*.
-- Exécutée une seule fois (journal _sql_migrations). Chaque mise à jour ne
-- touche que du contenu encore identique à l'original : ce qui a été modifié
-- dans l'admin reste tel quel.

ALTER TABLE "SiteTheme" ALTER COLUMN "accent" SET DEFAULT '#253882';

UPDATE "SiteTheme" SET "accent" = '#253882', "updatedAt" = CURRENT_TIMESTAMP
WHERE lower("accent") = '#dc2626';

UPDATE "Media" SET
  "url" = '/profile-portrait.webp',
  "filename" = 'profile-portrait.webp',
  "mimeType" = 'image/webp',
  "width" = 1000,
  "height" = 1000
WHERE "url" = '/profile.png'
  AND "id" IN (SELECT "imageId" FROM "Profile" WHERE "imageId" IS NOT NULL);

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "kind", "alt", "createdAt")
SELECT 'media_cv_2026', '/cv/oumar-bah-toure-cv-en.pdf', 'oumar-bah-toure-cv-en.pdf', 'application/pdf', 'DOCUMENT', 'CV de Bah Oumar Touré', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "SiteSettings")
ON CONFLICT ("id") DO NOTHING;

UPDATE "SiteSettings" SET
  "publishedResumeId" = 'media_cv_2026',
  "resumeExternalUrl" = CASE WHEN "resumeExternalUrl" = 'https://drive.google.com/file/d/1n8PTGzNBvFG3cxgWXIxvEnZdL8Mag__w/view?usp=sharing' THEN NULL ELSE "resumeExternalUrl" END,
  "updatedAt" = CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_cv_2026');

UPDATE "Hero" SET
  "tagline" = 'Open to a final-year internship (PFE) · from February 2027',
  "headingTop" = 'I build reliable back-ends',
  "headingBottom" = 'and agentic AI products.',
  "designation" = 'Software Engineering & AI Student',
  "alternateWords" = ARRAY['Back-end Engineer.', 'AI Engineer.', 'Full-Stack Developer.', 'DevOps Enthusiast.']::text[],
  "subheading" = 'Final-year Software Engineering & AI student at ENIAD Berkane. At AriMayi, I built the event-driven orchestrator of a SaaS technical-debt audit platform. Clean Architecture, SOLID, APIs and LLM-powered features — from design to deployment.',
  "ctaPrimaryLabel" = 'Get in touch',
  "ctaResumeLabel" = 'Download CV',
  "translations" = '{"fr":{"tagline":"Disponible pour un stage PFE · dès février 2027","headingTop":"Je conçois des back-ends fiables","headingBottom":"et des produits d''IA agentique.","designation":"Élève ingénieur en génie informatique & IA","alternateWords":["Ingénieur back-end.","Ingénieur IA.","Développeur Full-Stack.","Passionné de DevOps."],"subheading":"Élève ingénieur en dernière année de Software Engineering & IA à l''ENIAD Berkane. Chez AriMayi, j''ai conçu l''orchestrateur événementiel d''une plateforme SaaS d''audit de dette technique. Clean Architecture, SOLID, API et fonctionnalités à base de LLM, de la conception au déploiement.","ctaPrimaryLabel":"Me contacter","ctaResumeLabel":"Télécharger mon CV"},"es":{"tagline":"Disponible para prácticas de fin de carrera · desde febrero de 2027","headingTop":"Construyo back-ends fiables","headingBottom":"y productos de IA agéntica.","designation":"Estudiante de ingeniería informática e IA","alternateWords":["Ingeniero back-end.","Ingeniero de IA.","Desarrollador Full-Stack.","Apasionado de DevOps."],"subheading":"Estudiante de último año de Ingeniería de Software e IA en la ENIAD Berkane. En AriMayi diseñé el orquestador orientado a eventos de una plataforma SaaS de auditoría de deuda técnica. Clean Architecture, SOLID, API y funciones basadas en LLM, del diseño al despliegue.","ctaPrimaryLabel":"Contáctame","ctaResumeLabel":"Descargar CV"},"ar":{"tagline":"متاح لتدريب نهاية الدراسة (PFE) · ابتداءً من فبراير 2027","headingTop":"أبني أنظمة خلفية موثوقة","headingBottom":"ومنتجات ذكاء اصطناعي وكيلي.","designation":"طالب مهندس في هندسة البرمجيات والذكاء الاصطناعي","alternateWords":["مهندس أنظمة خلفية.","مهندس ذكاء اصطناعي.","مطوّر Full-Stack.","شغوف بـ DevOps."],"subheading":"طالب مهندس في السنة الأخيرة في هندسة البرمجيات والذكاء الاصطناعي بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان. لدى AriMayi صمّمت المنسّق القائم على الأحداث لمنصة SaaS لتدقيق الدين التقني. Clean Architecture وSOLID وواجهات برمجية وميزات تعتمد على نماذج اللغة، من التصميم إلى النشر.","ctaPrimaryLabel":"تواصل معي","ctaResumeLabel":"تحميل السيرة الذاتية"}}'::jsonb,
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "designation" = 'Full-Stack Web/Mobile & AI/Data and Designer' AND "headingTop" = 'Crafting Digital';

UPDATE "Profile" SET
  "aboutTitle" = 'About',
  "aboutHighlight" = 'the engineer',
  "description" = 'Final-year Software Engineering & AI student — curious, self-taught, sociable and committed to continuous learning, with a strong interest in modern development and best practices (Clean Code, SOLID, Design Patterns, System Design).

At AriMayi, within an Agile Scrum team of 20, I designed the event-driven orchestrator of a SaaS technical-debt audit platform and built its reporting module end to end. I am looking for a final-year internship (PFE) from February 2027, to learn within a team and make a lasting contribution.',
  "translations" = '{"fr":{"aboutTitle":"À propos de","aboutHighlight":"l''ingénieur","description":"Élève ingénieur en dernière année de Software Engineering & IA, curieux, autodidacte, sociable et en apprentissage continu, avec un fort intérêt pour le développement moderne et attaché aux bonnes pratiques (Clean Code, SOLID, Design Patterns, System Design).\n\nChez AriMayi, au sein d''une équipe Agile Scrum de 20 personnes, j''ai conçu l''orchestrateur événementiel d''une plateforme SaaS d''audit de dette technique et développé son module de reporting de bout en bout. Je recherche un stage PFE dès février 2027 pour apprendre auprès d''une équipe et m''y investir durablement."},"es":{"aboutTitle":"Sobre","aboutHighlight":"el ingeniero","description":"Estudiante de último año de Ingeniería de Software e IA: curioso, autodidacta, sociable y comprometido con el aprendizaje continuo, con un fuerte interés por el desarrollo moderno y las buenas prácticas (Clean Code, SOLID, patrones de diseño, diseño de sistemas).\n\nEn AriMayi, dentro de un equipo Agile Scrum de 20 personas, diseñé el orquestador orientado a eventos de una plataforma SaaS de auditoría de deuda técnica y desarrollé de principio a fin su módulo de informes. Busco prácticas de fin de carrera (PFE) desde febrero de 2027 para aprender en equipo y aportar de forma duradera."},"ar":{"aboutTitle":"نبذة عن","aboutHighlight":"المهندس","description":"طالب مهندس في السنة الأخيرة في هندسة البرمجيات والذكاء الاصطناعي، فضولي وعصامي واجتماعي وملتزم بالتعلم المستمر، مهتم بالتطوير الحديث وبأفضل الممارسات (Clean Code وSOLID وأنماط التصميم وتصميم الأنظمة).\n\nلدى AriMayi، ضمن فريق Agile Scrum من 20 شخصًا، صمّمت المنسّق القائم على الأحداث لمنصة SaaS لتدقيق الدين التقني وطوّرت وحدة التقارير الخاصة بها بالكامل. أبحث عن تدريب نهاية الدراسة (PFE) ابتداءً من فبراير 2027 للتعلّم ضمن فريق والمساهمة فيه على المدى الطويل."}}'::jsonb,
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "description" = 'Junior Web & Mobile Developer, DevOps, Designer, and Blogger. I combine code, AI, and content creation to build strong brand identities and high-performance digital experiences.';

UPDATE "SiteSettings" SET
  "metaDescription" = 'Portfolio of Bah Oumar Touré — software engineering student at ENIAD Berkane, Full-Stack & agentic AI. Open to a final-year internship (PFE) from February 2027.',
  "translations" = COALESCE("translations", '{}'::jsonb)
    || jsonb_build_object('fr', COALESCE("translations"->'fr', '{}'::jsonb) || '{"metaDescription":"Portfolio de Bah Oumar Touré — élève ingénieur en génie informatique à l''ENIAD Berkane, Full-Stack et IA agentique. Disponible pour un stage PFE dès février 2027."}'::jsonb)
    || jsonb_build_object('es', COALESCE("translations"->'es', '{}'::jsonb) || '{"metaDescription":"Portafolio de Bah Oumar Touré — estudiante de ingeniería informática en la ENIAD Berkane, Full-Stack e IA agéntica. Disponible para prácticas de fin de carrera desde febrero de 2027."}'::jsonb)
    || jsonb_build_object('ar', COALESCE("translations"->'ar', '{}'::jsonb) || '{"metaDescription":"معرض أعمال باه عمر توري — طالب مهندس بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان. الذكاء الاصطناعي، البيانات، DevOps وFull-Stack."}'::jsonb),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "metaDescription" = 'Portfolio of Bah Oumar Touré — engineering student at ENIAD Berkane. AI, Data, DevOps & Full-Stack.';

UPDATE "Experience" SET "active" = false
WHERE "title" = 'Looking for a summer internship (PFA)' AND "active" = true;

UPDATE "Experience" SET
  "duration" = 'From February 2027 (6 months)',
  "details" = ARRAY['Looking for a 6-month internship to complete my degree and launch my career as a junior software engineer.', 'Interested in R&D topics or projects combining Web/Mobile development and Artificial Intelligence.', 'Ready to take on a complete engineering problem, from software architecture design through to deployment.', 'Available on site and/or remotely, with a possible pre-hiring.']::text[],
  "translations" = '{"fr":{"title":"À la recherche d''un stage de fin d''études (PFE)","company":"Ouvert aux opportunités de pré-embauche","duration":"À partir de février 2027 (6 mois)","details":["À la recherche d''un stage de 6 mois pour valider mon diplôme et lancer ma carrière d''ingénieur Software junior.","Intéressé par des sujets R&D ou des projets alliant développement Web/Mobile et Intelligence Artificielle.","Prêt à m''investir sur une problématique d''ingénierie complète, de la conception de l''architecture logicielle jusqu''au déploiement.","Disponible sur site et/ou à distance, avec possibilité de pré-embauche."]},"es":{"title":"En busca de prácticas de fin de carrera (PFE)","company":"Abierto a oportunidades de preincorporación","duration":"A partir de febrero de 2027 (6 meses)","details":["Busco unas prácticas de 6 meses para obtener mi título e iniciar mi carrera como ingeniero de software junior.","Interesado en temas de I+D o en proyectos que combinen desarrollo web/móvil e Inteligencia Artificial.","Dispuesto a implicarme en un problema de ingeniería completo, desde el diseño de la arquitectura de software hasta el despliegue.","Disponible de forma presencial y/o en remoto, con posibilidad de preincorporación."]},"ar":{"title":"أبحث عن تدريب نهاية الدراسة (PFE)","company":"منفتح على فرص ما قبل التوظيف","duration":"ابتداءً من فبراير 2027 (6 أشهر)","details":["أبحث عن تدريب لمدة 6 أشهر لنيل شهادتي وبدء مسيرتي كمهندس برمجيات مبتدئ.","مهتم بمواضيع البحث والتطوير أو بالمشاريع التي تجمع بين تطوير الويب والهاتف والذكاء الاصطناعي.","مستعد للانخراط في إشكالية هندسية متكاملة، من تصميم معمارية البرمجيات إلى النشر.","متاح حضوريًا و/أو عن بُعد، مع إمكانية ما قبل التوظيف."]}}'::jsonb
WHERE "title" = 'Looking for a final-year internship (PFE)' AND "duration" = 'January 2027 – July 2027';

INSERT INTO "Experience" ("id", "title", "company", "duration", "details", "translations", "order", "active")
SELECT 'exp_arimayi_2026', 'Software Engineer Intern', 'AriMayi · Île-de-France (remote) · Agile Scrum team of 20', 'July 2026 – October 2026', ARRAY['Designed and built the event-driven orchestrator (M16) of a SaaS technical-debt audit platform: an 11-step pipeline coordinating 15 modules, with idempotency, retries and crash recovery.', 'Built the reporting module (M11) end to end: scores across 7 debt types (architecture, code, security, tests, documentation, DevOps, maintainability) and remediation plans, with over 1,436 passing tests.', 'Designed the design system, contributed to the Next.js front-end and built the acquisition landing page.', 'Took part in integrating the platform, validated by over 7,200 automated tests.', 'Stack: Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest.']::text[], '{"fr":{"title":"Software Engineer Intern","company":"AriMayi · Île-de-France (à distance) · équipe Agile Scrum de 20 personnes","duration":"Juillet 2026 – Octobre 2026","details":["Conçu et développé l''orchestrateur événementiel (M16) d''une plateforme SaaS d''audit de dette technique : pipeline en 11 étapes coordonnant 15 modules, avec idempotence, retries et reprise après panne.","Développé de bout en bout le module de reporting (M11) : scores sur 7 types de dette (architecture, code, sécurité, tests, documentation, DevOps, maintenabilité) et plans de remédiation, avec plus de 1 436 tests au vert.","Conçu le design system, contribué au front-end Next.js et développé la landing page d''acquisition.","Participé à l''intégration de la plateforme, validée par plus de 7 200 tests automatisés.","Stack : Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest."]},"es":{"title":"Ingeniero de software en prácticas","company":"AriMayi · Île-de-France (en remoto) · equipo Agile Scrum de 20 personas","duration":"Julio de 2026 – Octubre de 2026","details":["Diseñé y desarrollé el orquestador orientado a eventos (M16) de una plataforma SaaS de auditoría de deuda técnica: un pipeline de 11 etapas que coordina 15 módulos, con idempotencia, reintentos y recuperación ante fallos.","Desarrollé de principio a fin el módulo de informes (M11): puntuaciones sobre 7 tipos de deuda (arquitectura, código, seguridad, pruebas, documentación, DevOps, mantenibilidad) y planes de remediación, con más de 1436 pruebas en verde.","Diseñé el design system, contribuí al front-end Next.js y desarrollé la landing page de captación.","Participé en la integración de la plataforma, validada por más de 7200 pruebas automatizadas.","Stack: Python, Django REST Framework, PostgreSQL, Pydantic, LangChain, Next.js, Docker, Nginx, OpenAPI, Pytest."]},"ar":{"title":"متدرب مهندس برمجيات","company":"AriMayi · إيل دو فرانس (عن بُعد) · فريق Agile Scrum من 20 شخصًا","duration":"يوليو 2026 – أكتوبر 2026","details":["صمّمت وطوّرت المنسّق القائم على الأحداث (M16) لمنصة SaaS لتدقيق الدين التقني: خط معالجة من 11 مرحلة ينسّق 15 وحدة، مع عدم التكرار وإعادة المحاولة والاستئناف بعد الأعطال.","طوّرت وحدة التقارير (M11) بالكامل: درجات لـ 7 أنواع من الدين التقني (المعمارية، الشيفرة، الأمن، الاختبارات، التوثيق، DevOps، قابلية الصيانة) وخطط معالجة، مع أكثر من 1436 اختبارًا ناجحًا.","صمّمت نظام التصميم، وساهمت في الواجهة الأمامية بـ Next.js، وطوّرت صفحة الاستقطاب.","شاركت في دمج المنصة التي تم التحقق منها بأكثر من 7200 اختبار آلي.","التقنيات: Python وDjango REST Framework وPostgreSQL وPydantic وLangChain وNext.js وDocker وNginx وOpenAPI وPytest."]}}'::jsonb,
  COALESCE((SELECT MAX("order") FROM "Experience"), 0) + 1, true
WHERE EXISTS (SELECT 1 FROM "Experience")
  AND NOT EXISTS (SELECT 1 FROM "Experience" WHERE "company" ILIKE '%arimayi%' OR "title" ILIKE '%arimayi%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_1', 'Part-time Chef (student job)', 'Napolitano · Berkane, Morocco', 'September 2025 – October 2026', ARRAY['Run the kitchen''s day-to-day operations and coordinate the tasks.', 'Coordinated a team and managed priorities under high pressure, alongside the engineering programme.']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Chef cuisinier à temps partiel (emploi étudiant)","organization":"Napolitano · Berkane, Maroc","duration":"Septembre 2025 – Octobre 2026","details":["Gestion des opérations quotidiennes de la cuisine et coordination des tâches.","Coordination d''une équipe dans un environnement exigeant, en parallèle de mes études d''ingénieur."]},"es":{"title":"Jefe de cocina a tiempo parcial (empleo estudiantil)","organization":"Napolitano · Berkane, Marruecos","duration":"Septiembre de 2025 – Octubre de 2026","details":["Gestión de las operaciones diarias de la cocina y coordinación de las tareas.","Coordinación de un equipo en un entorno exigente, en paralelo a mis estudios de ingeniería."]},"ar":{"title":"طاهٍ بدوام جزئي (عمل طلابي)","organization":"Napolitano · بركان، المغرب","duration":"سبتمبر 2025 – أكتوبر 2026","details":["إدارة العمليات اليومية للمطبخ وتنسيق المهام.","تنسيق فريق في بيئة عمل متطلبة، بالتوازي مع دراستي الهندسية."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%Napolitano%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_2', 'Treasurer', 'Leadership: Chemin d''Excellence (LCE)', 'January 2026 – Present', ARRAY['Manage the association''s treasury: budget tracking, income and expenses.', 'Helped digitalise webinars and activities, and designed visual materials (posters, visual identity).']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Trésorier","organization":"Leadership : Chemin d''Excellence (LCE)","duration":"Janvier 2026 – Aujourd''hui","details":["Gestion de la trésorerie de l''association : suivi du budget, des recettes et des dépenses.","Contribution à la digitalisation des webinaires et des activités, création de supports visuels (affiches, identité)."]},"es":{"title":"Tesorero","organization":"Leadership: Chemin d''Excellence (LCE)","duration":"Enero de 2026 – Actualidad","details":["Gestión de la tesorería de la asociación: seguimiento del presupuesto, ingresos y gastos.","Contribución a la digitalización de webinarios y actividades, y creación de materiales visuales (carteles, identidad)."]},"ar":{"title":"أمين المال","organization":"Leadership: Chemin d''Excellence (LCE)","duration":"يناير 2026 – حتى الآن","details":["تسيير خزينة الجمعية: تتبع الميزانية والمداخيل والمصاريف.","المساهمة في رقمنة الندوات عبر الإنترنت والأنشطة، وتصميم مواد بصرية (ملصقات وهوية بصرية)."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%Leadership%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_3', 'Organiser', 'ANEM (Association of Nigerien Students in Morocco) · Oujda', '2022 – 2023', ARRAY['Took an active part in preparing and organising the 2023 Cultural Day.']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Organisateur","organization":"ANEM (Association des Nigériens Étudiants au Maroc) · Oujda","duration":"2022 – 2023","details":["Participation active à la préparation et à l''organisation de la Journée culturelle 2023."]},"es":{"title":"Organizador","organization":"ANEM (Asociación de Estudiantes Nigerinos en Marruecos) · Oujda","duration":"2022 – 2023","details":["Participación activa en la preparación y organización de la Jornada Cultural 2023."]},"ar":{"title":"منظّم","organization":"ANEM (جمعية الطلبة النيجريين بالمغرب) · وجدة","duration":"2022 – 2023","details":["المشاركة الفعالة في التحضير والتنظيم لليوم الثقافي 2023."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%ANEM%');

INSERT INTO "Project" ("id", "legacyId", "name", "description", "role", "tools", "highlights", "challenges", "date", "featured", "active", "order", "translations", "createdAt", "updatedAt")
SELECT 'prj_arimayi_2026', 12, 'AriMayi — Technical-Debt Audit Platform', 'Software engineering internship (remote, Île-de-France, Agile Scrum team of 20) on a SaaS platform that audits technical debt: I designed the event-driven orchestrator (an 11-step pipeline coordinating 15 modules) and built the reporting module that scores 7 types of debt and generates remediation plans.', 'Software Engineer Intern', ARRAY['Python', 'Django REST Framework', 'PostgreSQL', 'Pydantic', 'LangChain', 'Next.js', 'Docker', 'Nginx', 'OpenAPI', 'Pytest']::text[], ARRAY['Event-driven orchestrator (M16): 11-step pipeline coordinating 15 modules, with idempotency, retries and crash recovery.', 'Reporting module (M11) built end to end: scores across 7 debt types and remediation plans, with over 1,436 passing tests.', 'Design system, Next.js front-end contributions and the acquisition landing page.', 'Platform integration validated by over 7,200 automated tests.']::text[], ARRAY['Guaranteeing idempotent, recoverable processing across a long multi-module pipeline.', 'Turning LLM outputs into reliable, structured data (Pydantic validation).']::text[], '2026-10-31',
  true, true, COALESCE((SELECT MIN("order") FROM "Project"), 0) - 1, '{"fr":{"name":"AriMayi — Plateforme d''audit de dette technique","description":"Stage d''ingénieur logiciel (à distance, Île-de-France, équipe Agile Scrum de 20 personnes) sur une plateforme SaaS d''audit de dette technique : conception de l''orchestrateur événementiel (pipeline en 11 étapes coordonnant 15 modules) et développement du module de reporting qui note 7 types de dette et génère des plans de remédiation.","role":"Software Engineer Intern","highlights":["Orchestrateur événementiel (M16) : pipeline en 11 étapes coordonnant 15 modules, avec idempotence, retries et reprise après panne.","Module de reporting (M11) développé de bout en bout : scores sur 7 types de dette et plans de remédiation, avec plus de 1 436 tests au vert.","Design system, contributions au front-end Next.js et landing page d''acquisition.","Intégration de la plateforme validée par plus de 7 200 tests automatisés."],"challenges":["Garantir des traitements idempotents et reprenables sur un long pipeline multi-modules.","Transformer les sorties de LLM en données structurées fiables (validation Pydantic)."]},"es":{"name":"AriMayi — Plataforma de auditoría de deuda técnica","description":"Prácticas de ingeniería de software (en remoto, Île-de-France, equipo Agile Scrum de 20 personas) en una plataforma SaaS de auditoría de deuda técnica: diseñé el orquestador orientado a eventos (un pipeline de 11 etapas que coordina 15 módulos) y desarrollé el módulo de informes que puntúa 7 tipos de deuda y genera planes de remediación.","role":"Ingeniero de software en prácticas","highlights":["Orquestador orientado a eventos (M16): pipeline de 11 etapas que coordina 15 módulos, con idempotencia, reintentos y recuperación ante fallos.","Módulo de informes (M11) desarrollado de principio a fin: puntuaciones sobre 7 tipos de deuda y planes de remediación, con más de 1436 pruebas en verde.","Design system, contribuciones al front-end Next.js y landing page de captación.","Integración de la plataforma validada por más de 7200 pruebas automatizadas."],"challenges":["Garantizar procesos idempotentes y recuperables en un largo pipeline de varios módulos.","Convertir las salidas de LLM en datos estructurados fiables (validación con Pydantic)."]},"ar":{"name":"AriMayi — منصة تدقيق الدين التقني","description":"تدريب في هندسة البرمجيات (عن بُعد، إيل دو فرانس، فريق Agile Scrum من 20 شخصًا) على منصة SaaS لتدقيق الدين التقني: صمّمت المنسّق القائم على الأحداث (خط معالجة من 11 مرحلة ينسّق 15 وحدة) وطوّرت وحدة التقارير التي تقيّم 7 أنواع من الدين التقني وتنشئ خطط المعالجة.","role":"متدرب مهندس برمجيات","highlights":["منسّق قائم على الأحداث (M16): خط معالجة من 11 مرحلة ينسّق 15 وحدة، مع عدم التكرار وإعادة المحاولة والاستئناف بعد الأعطال.","وحدة التقارير (M11) مطوّرة بالكامل: درجات لـ 7 أنواع من الدين التقني وخطط معالجة، مع أكثر من 1436 اختبارًا ناجحًا.","نظام التصميم، ومساهمات في الواجهة الأمامية بـ Next.js، وصفحة الاستقطاب.","دمج المنصة الذي تم التحقق منه بأكثر من 7200 اختبار آلي."],"challenges":["ضمان معالجة غير مكررة وقابلة للاستئناف عبر خط معالجة طويل متعدد الوحدات.","تحويل مخرجات نماذج اللغة إلى بيانات منظمة وموثوقة (التحقق عبر Pydantic)."]}}'::jsonb, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project")
  AND NOT EXISTS (SELECT 1 FROM "Project" WHERE "name" ILIKE '%arimayi%' OR "legacyId" = 12);

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "width", "height", "kind", "alt", "createdAt")
SELECT 'media_arimayi_cover', '/projects/arimayi/orchestration.png', 'orchestration.png', 'image/png', 1600, 900, 'IMAGE', 'AriMayi — Technical-Debt Audit Platform — image 1', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_arimayi_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "ProjectImage" ("id", "projectId", "mediaId", "order")
SELECT 'pimg_arimayi_cover', 'prj_arimayi_2026', 'media_arimayi_cover', 0
WHERE EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_arimayi_cover')
  AND EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_arimayi_2026')
ON CONFLICT ("id") DO NOTHING;

UPDATE "Project" SET "primaryImageId" = 'media_arimayi_cover'
WHERE "id" = 'prj_arimayi_2026' AND "primaryImageId" IS NULL
  AND EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_arimayi_cover');

INSERT INTO "Project" ("id", "legacyId", "name", "description", "role", "tools", "highlights", "challenges", "date", "featured", "active", "order", "translations", "createdAt", "updatedAt")
SELECT 'prj_edge_ai_2026', 13, 'Edge AI — Offline AI Assistant', 'Academic project (PFM, team of 2): an Android AI assistant that runs 100% offline — voice commands, local LLM answers and image classification, with no data leaving the phone. Qwen3.5-0.8B and Vosk speech-to-text are embedded on the phone in a hexagonal architecture, with a model optimisation pipeline and EfficientNet-Lite image classification.', 'Edge AI & Mobile Developer (academic)', ARRAY['Android', 'Qwen3.5-0.8B', 'Vosk STT', 'EfficientNet-Lite', 'Supabase']::text[], ARRAY['Qwen3.5-0.8B LLM and Vosk STT embedded on a smartphone, 100% offline, in a hexagonal architecture.', 'Model optimisation pipeline: compression, quantisation, encoding and compilation.', 'Voice assistant that understands commands and executes Android actions (e.g. “Open WhatsApp”).', 'On-device image classification with EfficientNet-Lite (int8, ~100 ms per photo).', 'Privacy-by-design hybrid router (smart routing to the cloud only when needed) and offline-first telemetry synced via Supabase.']::text[], ARRAY['Fitting an LLM and speech recognition into a phone''s memory and compute budget.', 'Keeping the assistant useful with no network while syncing safely when one is available.']::text[], '2026-06-30',
  true, true, COALESCE((SELECT MIN("order") FROM "Project"), 0) - 1, '{"fr":{"name":"Edge AI — Assistant IA hors ligne","description":"Projet académique (PFM, binôme) : un assistant IA Android qui fonctionne à 100 % hors ligne — commandes vocales, réponses d''un LLM local et classification d''images, sans qu''aucune donnée ne quitte le téléphone. Qwen3.5-0.8B et la reconnaissance vocale Vosk sont embarqués sur le smartphone en architecture hexagonale, avec un pipeline d''optimisation des modèles et une classification d''images EfficientNet-Lite.","role":"Développeur Edge AI et mobile (académique)","highlights":["LLM Qwen3.5-0.8B et Vosk STT embarqués sur smartphone, 100 % hors ligne, en architecture hexagonale.","Pipeline d''optimisation des modèles : compression, quantification, encodage et compilation.","Assistant vocal qui comprend les commandes et exécute des actions Android (ex. « Ouvre WhatsApp »).","Classification d''images sur l''appareil avec EfficientNet-Lite (int8, ~100 ms par photo).","Routeur hybride Privacy-by-Design (routage intelligent vers le cloud seulement si nécessaire) et télémétrie offline-first synchronisée via Supabase."],"challenges":["Faire tenir un LLM et la reconnaissance vocale dans la mémoire et la puissance d''un téléphone.","Rester utile sans réseau tout en synchronisant de façon sûre quand il revient."]},"es":{"name":"Edge AI — Asistente de IA sin conexión","description":"Proyecto académico (PFM, en pareja): un asistente de IA para Android que funciona 100 % sin conexión — comandos de voz, respuestas de un LLM local y clasificación de imágenes, sin que ningún dato salga del teléfono. Qwen3.5-0.8B y el reconocimiento de voz Vosk se integran en el teléfono con una arquitectura hexagonal, junto con un pipeline de optimización de modelos y clasificación de imágenes con EfficientNet-Lite.","role":"Desarrollador Edge AI y móvil (académico)","highlights":["LLM Qwen3.5-0.8B y Vosk STT integrados en el teléfono, 100 % sin conexión, con arquitectura hexagonal.","Pipeline de optimización de modelos: compresión, cuantización, codificación y compilación.","Asistente de voz que entiende los comandos y ejecuta acciones de Android (p. ej. «Abre WhatsApp»).","Clasificación de imágenes en el dispositivo con EfficientNet-Lite (int8, ~100 ms por foto).","Router híbrido Privacy-by-Design (enrutamiento inteligente a la nube solo si es necesario) y telemetría offline-first sincronizada con Supabase."],"challenges":["Hacer caber un LLM y el reconocimiento de voz en la memoria y la potencia de un teléfono.","Seguir siendo útil sin red y sincronizar de forma segura cuando vuelve."]},"ar":{"name":"Edge AI — مساعد ذكاء اصطناعي دون اتصال","description":"مشروع أكاديمي (PFM، ضمن ثنائي): مساعد ذكاء اصطناعي على Android يعمل دون اتصال بنسبة 100% — أوامر صوتية وإجابات من نموذج لغة محلي وتصنيف للصور، دون أن تغادر أي بيانات الهاتف. تم تضمين Qwen3.5-0.8B والتعرّف على الكلام Vosk في الهاتف بمعمارية سداسية، مع خط لتحسين النماذج وتصنيف الصور بـ EfficientNet-Lite.","role":"مطوّر Edge AI وتطبيقات الهاتف (أكاديمي)","highlights":["نموذج اللغة Qwen3.5-0.8B وVosk STT مدمجان في الهاتف، دون اتصال بالكامل، بمعمارية سداسية.","خط تحسين النماذج: الضغط والتكميم والترميز والتصريف.","مساعد صوتي يفهم الأوامر وينفّذ إجراءات Android (مثل «افتح WhatsApp»).","تصنيف الصور على الجهاز باستخدام EfficientNet-Lite (int8، نحو 100 ms لكل صورة).","موجّه هجين يحترم الخصوصية منذ التصميم (توجيه ذكي نحو السحابة عند الحاجة فقط)، وقياس عن بُعد يعمل دون اتصال ويُزامَن عبر Supabase."],"challenges":["إدخال نموذج لغة وتعرّف على الكلام ضمن ذاكرة الهاتف وقدرته الحسابية.","البقاء مفيدًا دون شبكة مع مزامنة آمنة عند عودتها."]}}'::jsonb, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project")
  AND NOT EXISTS (SELECT 1 FROM "Project" WHERE "name" ILIKE '%edge ai%' OR "legacyId" = 13);

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "width", "height", "kind", "alt", "createdAt")
SELECT 'media_edge_ai_1', '/projects/edge-ai/app-screens.webp', 'app-screens.webp', 'image/webp', 1459, 807, 'IMAGE', 'Edge AI — Offline AI Assistant — image 1', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "ProjectImage" ("id", "projectId", "mediaId", "order")
SELECT 'pimg_edge_ai_1', 'prj_edge_ai_2026', 'media_edge_ai_1', 0
WHERE EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_edge_ai_1')
  AND EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "width", "height", "kind", "alt", "createdAt")
SELECT 'media_edge_ai_2', '/projects/edge-ai/features.webp', 'features.webp', 'image/webp', 1453, 814, 'IMAGE', 'Edge AI — Offline AI Assistant — image 2', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "ProjectImage" ("id", "projectId", "mediaId", "order")
SELECT 'pimg_edge_ai_2', 'prj_edge_ai_2026', 'media_edge_ai_2', 1
WHERE EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_edge_ai_2')
  AND EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "width", "height", "kind", "alt", "createdAt")
SELECT 'media_edge_ai_3', '/projects/edge-ai/title.webp', 'title.webp', 'image/webp', 1450, 802, 'IMAGE', 'Edge AI — Offline AI Assistant — image 3', CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "ProjectImage" ("id", "projectId", "mediaId", "order")
SELECT 'pimg_edge_ai_3', 'prj_edge_ai_2026', 'media_edge_ai_3', 2
WHERE EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_edge_ai_3')
  AND EXISTS (SELECT 1 FROM "Project" WHERE "id" = 'prj_edge_ai_2026')
ON CONFLICT ("id") DO NOTHING;

UPDATE "Project" SET "primaryImageId" = 'media_edge_ai_1'
WHERE "id" = 'prj_edge_ai_2026' AND "primaryImageId" IS NULL
  AND EXISTS (SELECT 1 FROM "Media" WHERE "id" = 'media_edge_ai_1');

UPDATE "Project" SET
  "role" = 'Dev Assistant — Back-end & Mobile (Jan. – Nov. 2026)',
  "tools" = ARRAY['Spring Boot', 'REST API', 'PostgreSQL', 'JWT', 'Flutter', 'Git']::text[],
  "date" = '2026-11-30',
  "translations" = jsonb_set(jsonb_set(jsonb_set(COALESCE("translations", '{}'::jsonb),
    '{fr,role}', '"Dev Assistant — back-end et mobile (janv. – nov. 2026)"'::jsonb),
    '{es,role}', '"Dev Assistant — back-end y móvil (ene. – nov. 2026)"'::jsonb),
    '{ar,role}', '"مساعد مطوّر — الواجهة الخلفية والهاتف (يناير – نوفمبر 2026)"'::jsonb),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE btrim("name") = 'Yahya-Express' AND "role" = 'Backend Developer (Professional)'
  AND "translations" -> 'fr' IS NOT NULL AND "translations" -> 'es' IS NOT NULL AND "translations" -> 'ar' IS NOT NULL;

INSERT INTO "Education" ("id", "title", "duration", "institution", "translations", "order", "active")
SELECT 'edu_bac_2022', 'Baccalaureate — Mathematical Sciences', '2019 – 2022', 'Alkasum Albayhaki High School, Niamey, Niger', '{"fr":{"title":"Baccalauréat — Sciences mathématiques","duration":"2019 – 2022","institution":"Lycée Alkasum Albayhaki, Niamey, Niger"},"es":{"title":"Bachillerato — Ciencias Matemáticas","duration":"2019 – 2022","institution":"Liceo Alkasum Albayhaki, Niamey, Níger"},"ar":{"title":"البكالوريا — شعبة العلوم الرياضية","duration":"2019 – 2022","institution":"ثانوية القاسم البيهقي، نيامي، النيجر"}}'::jsonb,
  COALESCE((SELECT MAX("order") FROM "Education"), -1) + 1, true
WHERE EXISTS (SELECT 1 FROM "Education")
  AND NOT EXISTS (SELECT 1 FROM "Education" WHERE "title" ILIKE '%baccalaur%');

INSERT INTO "Skill" ("id", "name", "category", "iconKey", "order", "active", "updatedAt")
SELECT
  'skl_' || md5(lower(v.name)),
  v.name,
  v.category::"SkillCategory",
  v.name,
  COALESCE((SELECT MAX(s."order") FROM "Skill" s WHERE s."category" = v.category::"SkillCategory"), -1) + v.ord,
  true,
  CURRENT_TIMESTAMP
FROM (
  VALUES
    ('TypeScript', 'FRONTEND', 1),
    ('Next.js', 'FRONTEND', 2),
    ('Django REST Framework', 'BACKEND', 3),
    ('RabbitMQ', 'BACKEND', 4),
    ('Redis', 'BACKEND', 5),
    ('Celery', 'BACKEND', 6),
    ('Java', 'LANGAGES', 7),
    ('MongoDB', 'DATABASE', 8),
    ('PyTorch', 'DATA_IA', 9),
    ('Keras', 'DATA_IA', 10),
    ('Postman', 'TOOLS', 11),
    ('Nginx', 'DEVOPS', 12),
    ('SonarQube', 'DEVOPS', 13),
    ('Kanban', 'SOFT_SKILLS', 14),
    ('Spring AI', 'BACKEND', 15),
    ('MCP', 'DATA_IA', 16),
    ('Hadoop', 'DATA_IA', 17),
    ('Spark', 'DATA_IA', 18),
    ('GitHub Copilot', 'TOOLS', 19)
) AS v(name, category, ord)
WHERE EXISTS (SELECT 1 FROM "Skill")
  AND NOT EXISTS (SELECT 1 FROM "Skill" s WHERE lower(s."name") = lower(v.name)
    OR (lower(v.name) = 'next.js' AND lower(s."name") IN ('next js', 'nextjs'))
    OR (lower(v.name) = 'typescript' AND lower(s."name") = 'ts'))
ON CONFLICT ("id") DO NOTHING;

UPDATE "Project" SET "codeUrl" = regexp_replace("codeUrl", 'github\.com/bahToureOumarToure', 'github.com/omarbahtoure', 'i')
WHERE "codeUrl" ILIKE '%github.com/bahToureOumarToure%';

UPDATE "SocialLink" SET "url" = regexp_replace("url", 'github\.com/bahToureOumarToure', 'github.com/omarbahtoure', 'i')
WHERE "url" ILIKE '%github.com/bahToureOumarToure%';
