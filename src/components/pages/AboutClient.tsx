"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { RecognitionBadgeLockup } from "@/components/RecognitionMarks";
import { ABOUT_CAMPUS_HUBS, INDIA_REGISTRATION } from "@/data/aboutData";

interface AboutClientProps {
  heroVideoSrc: string;
  charterVideoSrc: string;
}

export function AboutClient({
  heroVideoSrc,
  charterVideoSrc,
}: AboutClientProps) {
  const { t } = useLanguage();

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={heroVideoSrc}
        eyebrow={t.aboutPage.hero.eyebrow}
        headline={t.aboutPage.hero.headline}
        subtitle={t.aboutPage.hero.subtitle}
        ctaHref="/products"
        ctaLabel={t.aboutPage.hero.ctaLabel}
      />

      {/* Operating Principles & Offices */}
      <section className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="type-eyebrow text-[#0F62FE]">
                {t.aboutPage.principles.eyebrow}
              </div>
              <KineticHeadline
                as="h2"
                lines={t.aboutPage.principles.headline}
                className="type-section mt-3 text-[#1C2B33]"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="type-body max-w-[56ch] text-[#353E4A]">
                {t.aboutPage.principles.body}
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
            {ABOUT_CAMPUS_HUBS.map((hub, idx) => {
              const loc = t.aboutPage.hubs[idx] || hub;
              return (
                <div
                  key={hub.title}
                  className="group overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={hub.image}
                      alt={loc.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 md:p-8">
                    <div className="type-meta font-semibold text-[#0F62FE]">
                      {loc.location}
                    </div>
                    <h3 className="type-title mt-2 text-[#1C2B33]">
                      {loc.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.55] text-[#434D5B]">
                      {loc.focus}
                    </p>
                    {hub.isIndiaEntity && (
                      <div className="mt-5 border-t border-[#0B0F15]/10 pt-4">
                        <div className="type-meta tabular-nums text-[#5A6472]">
                          {t.footer.inCin}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <RecognitionBadgeLockup
                            kind="startupIndia"
                            title={t.recognition.startupIndiaTitle}
                            subtitle={t.recognition.startupIndiaSubtitle}
                            regNumber={INDIA_REGISTRATION.dipp}
                            surface="light"
                            compact
                          />
                          <RecognitionBadgeLockup
                            kind="msme"
                            title={t.recognition.msmeTitle}
                            subtitle={t.recognition.msmeSubtitle}
                            regNumber={INDIA_REGISTRATION.udyam}
                            surface="light"
                            compact
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operating Charter Video */}
      <FullBleedVideoChapter
        videoSrc={charterVideoSrc}
        chapterCode={t.aboutPage.charterChapter.chapterCode}
        domainLabel={t.aboutPage.charterChapter.domainLabel}
        headline={t.aboutPage.charterChapter.headline}
        summary={t.aboutPage.charterChapter.summary}
        capabilities={t.aboutPage.charterChapter.capabilities}
        href="/contact"
        ctaLabel={t.aboutPage.charterChapter.ctaLabel}
      />

      {/* Engineering Practices */}
      <section className="giga-surface border-t giga-border">
        <div className="giga-container giga-section">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="type-eyebrow giga-accent">
                {t.aboutPage.orgSection.eyebrow}
              </div>
              <h2 className="type-section mt-3 max-w-[24ch] giga-ink">
                {t.aboutPage.orgSection.headline}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:connect@gigasystech.com"
                className="giga-surface-card inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium giga-ink transition hover:border-[#0F62FE]"
              >
                <Mail className="h-4 w-4 text-[#0F62FE]" />
                <span>connect@gigasystech.com</span>
              </a>
              <a
                href="tel:+916303162096"
                className="giga-surface-card inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium giga-ink transition hover:border-[#0F62FE]"
              >
                <Phone className="h-4 w-4 text-[#0F62FE]" />
                <span>+91-6303162096</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {t.aboutPage.teams.map((team, idx) => (
              <div
                key={idx}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-7"
              >
                <div>
                  <div className="type-meta font-semibold giga-accent">
                    {team.role}
                  </div>
                  <h3 className="font-display mt-3 text-xl font-medium giga-ink">
                    {team.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed giga-ink-secondary">
                    {team.focus}
                  </p>
                </div>
                <div className="mt-6 border-t giga-border pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium giga-accent hover:underline"
                  >
                    <span>{t.aboutPage.orgSection.engageTeam}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
