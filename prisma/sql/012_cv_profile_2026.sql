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
SELECT 'media_cv_2026', '/cv/oumar-bah-toure-cv.pdf', 'oumar-bah-toure-cv.pdf', 'application/pdf', 'DOCUMENT', 'CV de Bah Oumar Touré', CURRENT_TIMESTAMP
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
  "subheading" = '3rd-year software engineering student at ENIAD Berkane and former AI & back-end intern at AriMayi. I design APIs, event-driven systems and LLM-powered features — from architecture to deployment.',
  "ctaPrimaryLabel" = 'Get in touch',
  "ctaResumeLabel" = 'Download CV',
  "translations" = '{"fr":{"tagline":"Disponible pour un stage PFE · dès février 2027","headingTop":"Je conçois des back-ends fiables","headingBottom":"et des produits d''IA agentique.","designation":"Élève ingénieur en génie informatique & IA","alternateWords":["Ingénieur back-end.","Ingénieur IA.","Développeur Full-Stack.","Passionné de DevOps."],"subheading":"Élève ingénieur en 3e année à l''ENIAD Berkane, ancien stagiaire IA et back-end chez AriMayi. Je conçois des API, des systèmes événementiels et des fonctionnalités à base de LLM, de l''architecture au déploiement.","ctaPrimaryLabel":"Me contacter","ctaResumeLabel":"Télécharger mon CV"},"es":{"tagline":"Disponible para prácticas de fin de carrera · desde febrero de 2027","headingTop":"Construyo back-ends fiables","headingBottom":"y productos de IA agéntica.","designation":"Estudiante de ingeniería informática e IA","alternateWords":["Ingeniero back-end.","Ingeniero de IA.","Desarrollador Full-Stack.","Apasionado de DevOps."],"subheading":"Estudiante de 3.er año de ingeniería informática en la ENIAD Berkane y exbecario de IA y back-end en AriMayi. Diseño API, sistemas orientados a eventos y funciones basadas en LLM, de la arquitectura al despliegue.","ctaPrimaryLabel":"Contáctame","ctaResumeLabel":"Descargar CV"},"ar":{"tagline":"متاح لتدريب نهاية الدراسة (PFE) · ابتداءً من فبراير 2027","headingTop":"أبني أنظمة خلفية موثوقة","headingBottom":"ومنتجات ذكاء اصطناعي وكيلي.","designation":"طالب مهندس في هندسة البرمجيات والذكاء الاصطناعي","alternateWords":["مهندس أنظمة خلفية.","مهندس ذكاء اصطناعي.","مطوّر Full-Stack.","شغوف بـ DevOps."],"subheading":"طالب مهندس في السنة الثالثة بالمدرسة الوطنية للذكاء الاصطناعي والرقمنة ببركان، ومتدرب سابق في الذكاء الاصطناعي والأنظمة الخلفية لدى AriMayi. أصمّم واجهات برمجية وأنظمة قائمة على الأحداث وميزات تعتمد على نماذج اللغة، من المعمارية إلى النشر.","ctaPrimaryLabel":"تواصل معي","ctaResumeLabel":"تحميل السيرة الذاتية"}}'::jsonb,
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "designation" = 'Full-Stack Web/Mobile & AI/Data and Designer' AND "headingTop" = 'Crafting Digital';

UPDATE "Profile" SET
  "aboutTitle" = 'About',
  "aboutHighlight" = 'the engineer',
  "description" = 'Software engineering student focused on Full-Stack development and agentic AI. During my internship at AriMayi, I built event-driven orchestration modules, AI-based risk scoring and multi-tenant REST APIs with Django, PostgreSQL and LangChain.

I bring autonomy, rigour and a strong sense of responsibility — also sharpened by leading a kitchen team alongside my studies. I am looking for a final-year (PFE) internship from February 2027, on site and/or remote, with a possible pre-hiring.',
  "translations" = '{"fr":{"aboutTitle":"À propos de","aboutHighlight":"l''ingénieur","description":"Élève ingénieur orienté Full-Stack et IA agentique. Pendant mon stage chez AriMayi, j''ai conçu des modules d''orchestration événementiels, un scoring de risque basé sur l''IA et des API REST multi-tenant avec Django, PostgreSQL et LangChain.\n\nJ''apporte autonomie, rigueur et un fort sens des responsabilités, renforcé par la coordination d''une équipe en cuisine en parallèle de mes études. Je recherche un stage PFE dès février 2027, sur site et/ou à distance, avec possibilité de pré-embauche."},"es":{"aboutTitle":"Sobre","aboutHighlight":"el ingeniero","description":"Estudiante de ingeniería de software orientado al desarrollo Full-Stack y a la IA agéntica. Durante mis prácticas en AriMayi, desarrollé módulos de orquestación orientados a eventos, una puntuación de riesgo basada en IA y API REST multi-tenant con Django, PostgreSQL y LangChain.\n\nAporto autonomía, rigor y un fuerte sentido de la responsabilidad, reforzado al coordinar un equipo de cocina en paralelo a mis estudios. Busco prácticas de fin de carrera (PFE) desde febrero de 2027, presenciales y/o en remoto, con posibilidad de preincorporación."},"ar":{"aboutTitle":"نبذة عن","aboutHighlight":"المهندس","description":"طالب مهندس برمجيات مهتم بتطوير Full-Stack والذكاء الاصطناعي الوكيلي. خلال تدريبي لدى AriMayi، طوّرت وحدات تنسيق قائمة على الأحداث، وتقييمًا للمخاطر يعتمد على الذكاء الاصطناعي، وواجهات REST متعددة المستأجرين باستخدام Django وPostgreSQL وLangChain.\n\nأتميّز بالاستقلالية والصرامة وروح المسؤولية، التي عزّزتها قيادة فريق مطبخ بالتوازي مع دراستي. أبحث عن تدريب نهاية الدراسة (PFE) ابتداءً من فبراير 2027، حضوريًا و/أو عن بُعد، مع إمكانية ما قبل التوظيف."}}'::jsonb,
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
SELECT 'exp_arimayi_2026', 'Software Engineering Intern — AI & Back-end Systems', 'AriMayi · Île-de-France (remote)', 'July 2026 – October 2026', ARRAY['Designed and built orchestration and reporting modules that integrate AI analysis results into risk scores and recommendations.', 'Architected a robust event-driven solution to coordinate the modules and aggregate data.', 'Developed multi-tenant REST APIs with traceability and idempotency, including automated tests to guarantee code quality.', 'Stack: Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML.']::text[], '{"fr":{"title":"Stagiaire ingénieur logiciel — IA et systèmes back-end","company":"AriMayi · Île-de-France (à distance)","duration":"Juillet 2026 – Octobre 2026","details":["Conçu et développé des modules d''orchestration et de reporting intégrant les résultats d''analyse IA pour les scores de risque et les recommandations.","Architecturé une solution événementielle robuste pour coordonner les modules et agréger les données.","Développé des API REST multi-tenant avec traçabilité et idempotence, incluant des tests automatisés pour garantir la qualité du code.","Stack : Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML."]},"es":{"title":"Ingeniero de software en prácticas — IA y sistemas back-end","company":"AriMayi · Île-de-France (en remoto)","duration":"Julio de 2026 – Octubre de 2026","details":["Diseñé y desarrollé módulos de orquestación y de informes que integran los resultados de análisis de IA en puntuaciones de riesgo y recomendaciones.","Diseñé una arquitectura orientada a eventos robusta para coordinar los módulos y agregar los datos.","Desarrollé API REST multi-tenant con trazabilidad e idempotencia, con pruebas automatizadas para garantizar la calidad del código.","Stack: Python, Django, Django REST Framework, PostgreSQL, Pydantic, LangChain, Pytest, HTTPX, OpenAPI, Docker, Next.js, Nginx, LLM, UML."]},"ar":{"title":"متدرب مهندس برمجيات — الذكاء الاصطناعي والأنظمة الخلفية","company":"AriMayi · إيل دو فرانس (عن بُعد)","duration":"يوليو 2026 – أكتوبر 2026","details":["صمّمت وطوّرت وحدات تنسيق وتقارير تدمج نتائج تحليل الذكاء الاصطناعي في درجات المخاطر والتوصيات.","صمّمت معمارية متينة قائمة على الأحداث لتنسيق الوحدات وتجميع البيانات.","طوّرت واجهات REST متعددة المستأجرين مع التتبع وعدم التكرار، مع اختبارات آلية لضمان جودة الشيفرة.","التقنيات: Python وDjango وDjango REST Framework وPostgreSQL وPydantic وLangChain وPytest وHTTPX وOpenAPI وDocker وNext.js وNginx وLLM وUML."]}}'::jsonb,
  COALESCE((SELECT MAX("order") FROM "Experience"), 0) + 1, true
WHERE EXISTS (SELECT 1 FROM "Experience")
  AND NOT EXISTS (SELECT 1 FROM "Experience" WHERE "company" ILIKE '%arimayi%' OR "title" ILIKE '%arimayi%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_1', 'Head Chef (student job)', 'Napolitano · Berkane, Morocco', 'September 2025 – Present', ARRAY['Run the kitchen''s day-to-day operations and coordinate the tasks.', 'Lead a team in a demanding environment, alongside my engineering studies.']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Chef cuisinier (emploi étudiant)","organization":"Napolitano · Berkane, Maroc","duration":"Septembre 2025 – Aujourd''hui","details":["Gestion des opérations quotidiennes de la cuisine et coordination des tâches.","Coordination d''une équipe dans un environnement exigeant, en parallèle de mes études d''ingénieur."]},"es":{"title":"Jefe de cocina (empleo estudiantil)","organization":"Napolitano · Berkane, Marruecos","duration":"Septiembre de 2025 – Actualidad","details":["Gestión de las operaciones diarias de la cocina y coordinación de las tareas.","Coordinación de un equipo en un entorno exigente, en paralelo a mis estudios de ingeniería."]},"ar":{"title":"رئيس طهاة (عمل طلابي)","organization":"Napolitano · بركان، المغرب","duration":"سبتمبر 2025 – حتى الآن","details":["إدارة العمليات اليومية للمطبخ وتنسيق المهام.","تنسيق فريق في بيئة عمل متطلبة، بالتوازي مع دراستي الهندسية."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%Napolitano%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_2', 'Active member — Treasury & visual design', 'Leadership: Chemin d''Excellence (LCE)', 'January 2025 – Present', ARRAY['Manage the association''s treasury: budget tracking, income and expenses.', 'Helped digitalise webinars and activities, and designed visual materials (posters, visual identity).']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Membre actif — Trésorerie et supports visuels","organization":"Leadership : Chemin d''Excellence (LCE)","duration":"Janvier 2025 – Aujourd''hui","details":["Gestion de la trésorerie de l''association : suivi du budget, des recettes et des dépenses.","Contribution à la digitalisation des webinaires et des activités, création de supports visuels (affiches, identité)."]},"es":{"title":"Miembro activo — Tesorería y diseño visual","organization":"Leadership: Chemin d''Excellence (LCE)","duration":"Enero de 2025 – Actualidad","details":["Gestión de la tesorería de la asociación: seguimiento del presupuesto, ingresos y gastos.","Contribución a la digitalización de webinarios y actividades, y creación de materiales visuales (carteles, identidad)."]},"ar":{"title":"عضو نشيط — الخزينة والتصميم البصري","organization":"Leadership: Chemin d''Excellence (LCE)","duration":"يناير 2025 – حتى الآن","details":["تسيير خزينة الجمعية: تتبع الميزانية والمداخيل والمصاريف.","المساهمة في رقمنة الندوات عبر الإنترنت والأنشطة، وتصميم مواد بصرية (ملصقات وهوية بصرية)."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%Leadership%');

INSERT INTO "Activity" ("id", "title", "organization", "duration", "details", "order", "active", "translations")
SELECT 'act_cv_3', 'Active member — Event organisation', 'ANEM (Association of Nigerien Students in Morocco) · Oujda', 'October 2022', ARRAY['Took an active part in preparing and organising the 2023 Cultural Day.']::text[],
  COALESCE((SELECT MAX("order") FROM "Activity"), -1) + 1, true, '{"fr":{"title":"Membre actif — Organisation d''événements","organization":"ANEM (Association des Nigériens Étudiants au Maroc) · Oujda","duration":"Octobre 2022","details":["Participation active à la préparation et à l''organisation de la Journée culturelle 2023."]},"es":{"title":"Miembro activo — Organización de eventos","organization":"ANEM (Asociación de Estudiantes Nigerinos en Marruecos) · Oujda","duration":"Octubre de 2022","details":["Participación activa en la preparación y organización de la Jornada Cultural 2023."]},"ar":{"title":"عضو نشيط — تنظيم الفعاليات","organization":"ANEM (جمعية الطلبة النيجريين بالمغرب) · وجدة","duration":"أكتوبر 2022","details":["المشاركة الفعالة في التحضير والتنظيم لليوم الثقافي 2023."]}}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM "Activity" WHERE "organization" ILIKE '%ANEM%');

INSERT INTO "Project" ("id", "legacyId", "name", "description", "role", "tools", "highlights", "challenges", "date", "featured", "active", "order", "translations", "createdAt", "updatedAt")
SELECT 'prj_arimayi_2026', 12, 'AriMayi — AI & Back-end Systems', 'Software engineering internship (remote, Île-de-France): orchestration and reporting modules that integrate AI analysis results into risk scores and recommendations, an event-driven architecture coordinating the modules, and multi-tenant REST APIs with traceability and idempotency.', 'Software Engineering Intern — AI & Back-end', ARRAY['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Pydantic', 'LangChain', 'LLM', 'Pytest', 'HTTPX', 'OpenAPI', 'Docker', 'Next.js', 'Nginx']::text[], ARRAY['Designed and built orchestration and reporting modules integrating AI analysis results (risk scores, recommendations).', 'Architected an event-driven solution to coordinate the modules and aggregate their data.', 'Developed multi-tenant REST APIs with traceability and idempotency, covered by automated tests.']::text[], ARRAY['Guaranteeing idempotent, traceable processing across tenants.', 'Turning LLM outputs into reliable, structured data (Pydantic validation).']::text[], '2026-10-31',
  true, true, COALESCE((SELECT MIN("order") FROM "Project"), 0) - 1, '{"fr":{"name":"AriMayi — IA et systèmes back-end","description":"Stage d''ingénieur logiciel (à distance, Île-de-France) : modules d''orchestration et de reporting intégrant les résultats d''analyse IA (scores de risque, recommandations), architecture événementielle pour coordonner les modules, et API REST multi-tenant avec traçabilité et idempotence.","role":"Stagiaire ingénieur logiciel — IA et back-end","highlights":["Conception et développement de modules d''orchestration et de reporting intégrant les résultats d''analyse IA (scores de risque, recommandations).","Architecture d''une solution événementielle robuste pour coordonner les modules et agréger les données.","Développement d''API REST multi-tenant avec traçabilité et idempotence, couvertes par des tests automatisés."],"challenges":["Garantir des traitements idempotents et traçables pour chaque tenant.","Transformer les sorties de LLM en données structurées fiables (validation Pydantic)."]},"es":{"name":"AriMayi — IA y sistemas back-end","description":"Prácticas de ingeniería de software (en remoto, Île-de-France): módulos de orquestación y de informes que integran los resultados de análisis de IA (puntuaciones de riesgo, recomendaciones), una arquitectura orientada a eventos para coordinar los módulos y API REST multi-tenant con trazabilidad e idempotencia.","role":"Ingeniero de software en prácticas — IA y back-end","highlights":["Diseño y desarrollo de módulos de orquestación y de informes que integran resultados de análisis de IA (puntuaciones de riesgo, recomendaciones).","Arquitectura orientada a eventos para coordinar los módulos y agregar sus datos.","Desarrollo de API REST multi-tenant con trazabilidad e idempotencia, cubiertas por pruebas automatizadas."],"challenges":["Garantizar procesos idempotentes y trazables para cada tenant.","Convertir las salidas de LLM en datos estructurados fiables (validación con Pydantic)."]},"ar":{"name":"AriMayi — الذكاء الاصطناعي والأنظمة الخلفية","description":"تدريب في هندسة البرمجيات (عن بُعد، إيل دو فرانس): وحدات تنسيق وتقارير تدمج نتائج تحليل الذكاء الاصطناعي (درجات المخاطر والتوصيات)، ومعمارية قائمة على الأحداث لتنسيق الوحدات، وواجهات REST متعددة المستأجرين مع التتبع وضمان عدم التكرار (idempotence).","role":"متدرب مهندس برمجيات — ذكاء اصطناعي وواجهات خلفية","highlights":["تصميم وتطوير وحدات تنسيق وتقارير تدمج نتائج تحليل الذكاء الاصطناعي (درجات المخاطر والتوصيات).","تصميم معمارية قائمة على الأحداث لتنسيق الوحدات وتجميع البيانات.","تطوير واجهات REST متعددة المستأجرين مع التتبع وعدم التكرار، مغطاة باختبارات آلية."],"challenges":["ضمان معالجة قابلة للتتبع وغير مكررة لكل مستأجر.","تحويل مخرجات نماذج اللغة إلى بيانات منظمة وموثوقة (التحقق عبر Pydantic)."]}}'::jsonb, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "Project")
  AND NOT EXISTS (SELECT 1 FROM "Project" WHERE "name" ILIKE '%arimayi%' OR "legacyId" = 12);

INSERT INTO "Media" ("id", "url", "filename", "mimeType", "width", "height", "kind", "alt", "createdAt")
SELECT 'media_arimayi_cover', '/projects/arimayi/orchestration.png', 'orchestration.png', 'image/png', 1600, 900, 'IMAGE', 'AriMayi — AI & Back-end Systems — image 1', CURRENT_TIMESTAMP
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
    ('Kanban', 'SOFT_SKILLS', 14)
) AS v(name, category, ord)
WHERE EXISTS (SELECT 1 FROM "Skill")
  AND NOT EXISTS (SELECT 1 FROM "Skill" s WHERE lower(s."name") = lower(v.name)
    OR (lower(v.name) = 'next.js' AND lower(s."name") IN ('next js', 'nextjs'))
    OR (lower(v.name) = 'typescript' AND lower(s."name") = 'ts'))
ON CONFLICT ("id") DO NOTHING;
