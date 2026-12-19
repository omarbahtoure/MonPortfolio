-- Lien de démo MeteoLive : nouvelle adresse sur Vercel. Idempotente.
UPDATE "Project"
SET "demoUrl" = 'https://meteolive.vercel.app/', "updatedAt" = CURRENT_TIMESTAMP
WHERE btrim("name") ILIKE 'meteolive%'
  AND "demoUrl" IS DISTINCT FROM 'https://meteolive.vercel.app/';
