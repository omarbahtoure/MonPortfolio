import { cn } from "@/lib/utils";

/**
 * Logo « TOURE tech » en SVG : l'équerre et la pastille suivent la couleur
 * d'accent du thème (text-primary), le texte suit la couleur du texte — le
 * logo reste juste en clair, en sombre et après un changement de couleur.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 100"
      aria-hidden="true"
      focusable="false"
      direction="ltr"
      className={cn("h-9 w-[22px] shrink-0 text-primary", className)}
    >
      <path d="M23 2H58V19H35V98H23Z" fill="currentColor" />
      <text
        transform="translate(17.4 98) rotate(-90)"
        fontWeight="800"
        fontSize="14.6"
        letterSpacing="0.3"
        className="fill-foreground"
      >
        TOURE
      </text>
      <rect x="3" y="2" width="16" height="42" rx="8" fill="currentColor" />
      <text
        transform="translate(15.6 39.5) rotate(-90)"
        fontWeight="500"
        fontSize="13.5"
        className="fill-primary-foreground"
      >
        tech
      </text>
    </svg>
  );
}
