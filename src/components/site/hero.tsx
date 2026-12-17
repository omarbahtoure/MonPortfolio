import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Download, MapPin } from "lucide-react";
import type { HeroVM, SocialVM } from "@/lib/content-types";
import { isOptimizableImageUrl } from "@/lib/media-format";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { RotatingWords } from "./rotating-words";
import { SocialLinks } from "./social-links";

/** Nom sans les chevrons décoratifs « < … /> ». */
function plainName(name: string) {
  return name.replace(/[<>/]/g, "").trim();
}

/**
 * Portrait détouré sur un fond aux couleurs du thème, avec une carte
 * d'identité (nom, poste, ville). Une image d'accueil définie dans l'admin
 * prend le dessus et s'affiche telle quelle.
 */
function Portrait({
  src,
  name,
  designation,
  location,
  custom,
}: {
  src: string;
  name: string;
  designation: string;
  location?: string;
  custom: boolean;
}) {
  const t = useTranslations("About");
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border bg-primary shadow-2xl shadow-primary/20">
        {!custom && (
          <>
            {/* Halo + grille fine : profondeur sans distraire */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,hsl(0_0%_100%/0.28),transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(hsl(0_0%_100%/0.07)_1px,transparent_1px),linear-gradient(90deg,hsl(0_0%_100%/0.07)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
            />
          </>
        )}
        <Image
          src={src}
          alt={t("portraitAlt", { name })}
          fill
          priority
          unoptimized={!isOptimizableImageUrl(src)}
          sizes="(min-width: 1024px) 480px, 90vw"
          className={custom ? "object-cover" : "object-contain object-bottom"}
        />
      </div>
      <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border bg-background/90 px-4 py-3 shadow-lg backdrop-blur sm:inset-x-6 sm:bottom-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            <bdi>{name}</bdi>
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {designation}
          </p>
        </div>
        {location && (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {location}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Hero({
  hero,
  socials,
  portrait,
  location,
}: {
  hero: HeroVM;
  socials: SocialVM[];
  /** Photo de profil (repli si aucune image d'accueil n'est définie). */
  portrait: string;
  location?: string;
}) {
  const t = useTranslations("Hero");
  const prefix = t("prefix");
  const words =
    hero.alternateWords.length > 0 ? hero.alternateWords : [hero.designation];
  const name = plainName(hero.name);

  return (
    <section className="relative overflow-hidden">
      {/* Trame de points discrète, estompée vers les bords */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--border))_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div className="flex min-w-0 animate-fade-up flex-col gap-7">
          {hero.tagline && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-foreground shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {hero.tagline}
            </span>
          )}

          <div className="flex flex-col gap-5">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              {hero.headingTop}{" "}
              {hero.headingBottom && (
                <span className="text-primary">{hero.headingBottom}</span>
              )}
            </h1>
            <p className="text-lg text-foreground sm:text-xl">
              <bdi className="font-semibold">{name}</bdi>
              <span className="text-muted-foreground">
                {" — "}
                {prefix && `${prefix} `}
              </span>
              <RotatingWords
                words={words}
                className="font-medium text-primary"
              />
            </p>
            {hero.subheading && (
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {hero.subheading}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={hero.ctaPrimaryHref}>
                {hero.ctaPrimaryLabel}
                <ArrowRight className="rtl:rotate-180" />
              </Link>
            </Button>
            {hero.resumeUrl && (
              <Button asChild size="lg" variant="outline">
                <a
                  href={hero.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download />
                  {hero.ctaResumeLabel}
                </a>
              </Button>
            )}
          </div>

          <SocialLinks socials={socials} />
        </div>

        <div className="min-w-0 animate-fade-up [animation-delay:150ms]">
          <Portrait
            src={hero.heroImage ?? portrait}
            custom={Boolean(hero.heroImage)}
            name={name}
            designation={hero.designation}
            location={location}
          />
        </div>
      </Container>
    </section>
  );
}
