-- Localisation : « Berkane / Oujda — disponible partout au Maroc et à
-- l'international », dans les 4 langues. Exécutée une seule fois (journal
-- _sql_migrations) ; seules les valeurs encore d'origine sont remplacées :
-- une adresse saisie dans l'admin reste telle quelle.

UPDATE "SiteSettings" SET
  "address" = 'Berkane / Oujda — available across Morocco & internationally',
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "address" = 'Berkane, Morocco';

UPDATE "SiteSettings" SET
  "translations" = jsonb_set("translations", '{fr,address}', to_jsonb('Berkane / Oujda — disponible partout au Maroc et à l''international'::text)),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "translations" #>> '{fr,address}' = 'Berkane, Maroc';

UPDATE "SiteSettings" SET
  "translations" = jsonb_set("translations", '{es,address}', to_jsonb('Berkane / Oujda — disponible en todo Marruecos y a nivel internacional'::text)),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "translations" #>> '{es,address}' = 'Berkane, Marruecos';

UPDATE "SiteSettings" SET
  "translations" = jsonb_set("translations", '{ar,address}', to_jsonb('بركان / وجدة — متاح في كامل المغرب وعلى المستوى الدولي'::text)),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "translations" #>> '{ar,address}' = 'بركان، المغرب';
