"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { CASE_STUDIES } from "@/data/workData";
import type { CaseStudyId } from "@/i18n";

const SECTOR_KEYS = [
  "All Sectors",
  "Smart Manufacturing",
  "Energy & Utilities",
  "Precision Agriculture",
  "Life Sciences",
  "Logistics & Infrastructure",
] as const;

export default function WorkPage() {
  const { t } = useLanguage();
  const [selectedSector, setSelectedSector] = useState<string>("All Sectors");

  const filtered =
    selectedSector === "All Sectors"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.sector === selectedSector);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/work-hero.mp4"
        eyebrow={t.workPage.hero.eyebrow}
        headline={t.workPage.hero.headline}
        subtitle={t.workPage.hero.subtitle}
        ctaHref="/contact"
        ctaLabel={t.workPage.hero.ctaLabel}
        rightStats={t.workPage.hero.stats}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          {/* Interactive Sector Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.workPage.filterEyebrow}
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                {t.workPage.filterHeadline}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SECTOR_KEYS.map((sector) => {
                const label =
                  sector === "All Sectors"
                    ? t.workPage.allSectorsLabel
                    : t.workPage.sectorLabels[sector] || sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      selectedSector === sector
                        ? "bg-[#1C2B33] text-white"
                        : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-10">
            {filtered.map((cs) => {
              const loc = t.workPage.caseStudies[cs.id as CaseStudyId] || cs;
              const sectorLabel = t.workPage.sectorLabels[cs.sector] || cs.sector;
              return (
                <article
                  key={cs.id}
                  className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] lg:grid-cols-12"
                >
                  <div className="relative min-h-[280px] overflow-hidden bg-[#101621] lg:col-span-5">
                    <img
                      src={cs.image}
                      alt={loc.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#05070A]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {loc.code} · {loc.region}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#0F62FE]">
                          {sectorLabel} — {loc.clientProfile}
                        </span>
                        <span className="text-xs font-medium text-[#525C6B]">
                          {loc.duration}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-medium leading-snug text-[#1C2B33] md:text-3xl">
                        {loc.title}
                      </h3>

                      <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#0B0F15]/10 pt-5 md:grid-cols-2">
                        <div>
                          <div className="text-xs font-semibold text-[#525C6B]">
                            {t.workPage.frictionLabel}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                            {loc.challenge}
                          </p>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#525C6B]">
                            {t.workPage.workflowLabel}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                            {loc.execution}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#0B0F15]/10 pt-6 sm:grid-cols-3">
                      {loc.outcomes.map((o, idx) => (
                        <div key={idx}>
                          <div className="font-display tabular-metrics text-2xl font-semibold text-[#0F62FE]">
                            {o.value}
                          </div>
                          <div className="mt-1 text-xs leading-snug text-[#525C6B]">
                            {o.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-white p-8 md:flex-row md:items-center md:p-10">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.workPage.bottomEyebrow}
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#1C2B33]">
                {t.workPage.bottomHeadline}
              </h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1C2B33] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#0F62FE]"
            >
              <span>{t.workPage.bottomCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
