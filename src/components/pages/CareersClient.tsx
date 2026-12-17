"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { useLanguage } from "@/components/LanguageProvider";
import { JOB_OPENINGS } from "@/data/careersData";
import type { JobId } from "@/i18n";

interface CareersClientProps {
  heroVideoSrc: string;
  cultureImageSrc: string;
}

export function CareersClient({
  heroVideoSrc,
  cultureImageSrc,
}: CareersClientProps) {
  const { t } = useLanguage();

  function applyMailto(roleTitle: string) {
    const subject = `${t.careersPage.openingsSection.applySubjectPrefix}${roleTitle}`;
    const body = `${t.careersPage.openingsSection.applyBodyGreeting}\n\nRole: ${roleTitle}\n\nName:\nLocation:\nPhone:\nLinkedIn / Portfolio:\n\nSummary:\n`;
    return `mailto:connect@gigasystech.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={heroVideoSrc}
        eyebrow={t.careersPage.hero.eyebrow}
        headline={t.careersPage.hero.headline}
        subtitle={t.careersPage.hero.subtitle}
        ctaHref="#openings"
        ctaLabel={t.careersPage.hero.ctaLabel}
        rightStats={t.careersPage.hero.stats}
      />

      {/* Career Disciplines */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.careersPage.culture.eyebrow}
              </div>
              <KineticHeadline
                as="h2"
                lines={t.careersPage.culture.headline}
                className="mt-3 text-[clamp(2.1rem,3.9vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
              />
              <p className="mt-5 text-[17px] leading-[1.65] text-[#434D5B]">
                {t.careersPage.culture.body}
              </p>

              <div className="mt-7 space-y-2.5">
                {t.careersPage.culture.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#1C2B33]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F62FE]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white">
                <img
                  src={cultureImageSrc}
                  alt={t.careersPage.culture.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.careersPage.areas.map((area, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#0B0F15]/12 bg-white p-7"
              >
                <h3 className="font-display text-xl font-medium text-[#1C2B33]">
                  {area.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#434D5B]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section id="openings" className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="text-sm font-medium giga-accent">
                {t.careersPage.openingsSection.eyebrow}
              </div>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
                {t.careersPage.openingsSection.headline}
              </h2>
            </div>
            <a
              href={`mailto:connect@gigasystech.com?subject=${encodeURIComponent(
                t.careersPage.openingsSection.emailSubjectGeneral
              )}`}
              className="giga-cta-solid group inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <Mail className="h-4 w-4" />
              <span>{t.careersPage.openingsSection.emailGeneralCv}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 space-y-4">
            {JOB_OPENINGS.map((job) => {
              const loc = t.careersPage.openings[job.id as JobId] || job;
              return (
                <div
                  key={job.id}
                  className="giga-surface-card flex flex-col justify-between gap-6 rounded-2xl border p-7 transition hover:border-[#0F62FE]/60 md:flex-row md:items-center"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium giga-accent">
                      <span>{loc.team}</span>
                      <span className="opacity-40">·</span>
                      <span className="giga-ink-muted">{loc.location}</span>
                      <span className="opacity-40">·</span>
                      <span className="giga-ink-muted">{loc.type}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-medium giga-ink">
                      {loc.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed giga-ink-secondary">
                      {loc.summary}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={applyMailto(loc.title)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F62FE] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1C2B33]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{t.careersPage.openingsSection.applyNow}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="giga-surface-card mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-xl font-medium giga-ink">
                {t.careersPage.openingsSection.bottomHeadline}
              </h3>
              <p className="mt-1.5 text-sm giga-ink-secondary">
                {t.careersPage.openingsSection.bottomPrefix}{" "}
                <span className="font-medium giga-ink">
                  connect@gigasystech.com
                </span>
                .
              </p>
            </div>
            <Link
              href="/contact"
              className="giga-cta-solid inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <span>{t.careersPage.openingsSection.bottomCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
