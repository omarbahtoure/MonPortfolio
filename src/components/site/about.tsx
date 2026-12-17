import { useTranslations } from "next-intl";
import {
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { EducationVM, ProfileVM, SettingsVM } from "@/lib/content-types";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { Section, SectionHeader } from "./section";

type Fact = {
  icon: typeof MapPin;
  label: string;
  value: string;
  detail?: string;
  href?: string;
};

/** Fiche « En bref » : les informations qu'un recruteur cherche en premier. */
/** Bonnes pratiques mises en avant (termes techniques, non traduits). */
const PRACTICES = [
  "Clean Code",
  "SOLID",
  "Design Patterns",
  "System Design",
  "Clean Architecture",
  "Agile Scrum",
  "Tests & QA",
  "CI/CD",
];

function GlanceCard({
  facts,
  resumeUrl,
}: {
  facts: Fact[];
  resumeUrl?: string;
}) {
  const t = useTranslations("About");
  return (
    <aside className="rounded-2xl border bg-card p-6 shadow-sm sm:p-7">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {t("glance")}
      </p>
      <dl className="mt-5 flex flex-col divide-y">
        {facts.map(({ icon: Icon, label, value, detail, href }) => (
          <div key={label} className="flex gap-3.5 py-3.5 first:pt-0">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {href ? (
                  <a
                    href={href}
                    dir="ltr"
                    className="break-all underline-offset-4 hover:text-primary hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
                {detail && (
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    {detail}
                  </span>
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      {resumeUrl && (
        <Button asChild className="mt-5 w-full">
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
            <Download />
            {t("resume")}
          </a>
        </Button>
      )}
    </aside>
  );
}

export default function About({
  profile,
  settings,
  education,
}: {
  profile: ProfileVM;
  settings: SettingsVM;
  /** Formation en cours (la première de la liste). */
  education?: EducationVM;
}) {
  const t = useTranslations("About");
  const paragraphs = profile.description
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const facts = [
    { icon: Briefcase, label: t("status"), value: t("statusValue") },
    education && {
      icon: GraduationCap,
      label: t("education"),
      value: education.title,
      detail: [education.institution, education.duration]
        .filter(Boolean)
        .join(" · "),
    },
    settings.address && {
      icon: MapPin,
      label: t("location"),
      value: settings.address,
    },
    settings.contactEmail && {
      icon: Mail,
      label: t("email"),
      value: settings.contactEmail,
      href: `mailto:${settings.contactEmail}`,
    },
    settings.phone && {
      icon: Phone,
      label: t("phone"),
      value: settings.phone,
      href: `tel:${settings.phone.replace(/[^\d+]/g, "")}`,
    },
  ].filter(Boolean) as Fact[];

  return (
    <Section id="about" muted>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={
              <>
                {profile.aboutTitle}{" "}
                <span className="text-primary">{profile.aboutHighlight}</span>
              </>
            }
          />
          <Reveal className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t("practices")}
            </p>
            <ul className="flex flex-wrap gap-2" dir="ltr">
              {PRACTICES.map((name) => (
                <li
                  key={name}
                  className="rounded-lg border bg-background px-3 py-1.5 text-sm font-medium text-foreground shadow-sm"
                >
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <GlanceCard facts={facts} resumeUrl={settings.resumeUrl} />
        </Reveal>
      </div>
    </Section>
  );
}
