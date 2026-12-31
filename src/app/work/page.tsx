"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { WORKFLOW_BLUEPRINTS } from "@/data/workData";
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
      ? WORKFLOW_BLUEPRINTS
      : WORKFLOW_BLUEPRINTS.filter((cs) => cs.sector === selectedSector);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/work-hero.mp4"
        eyebrow={t.workPage.hero.eyebrow}
        headline={t.workPage.hero.headline}
        subtitle={t.workPage.hero.subtitle}
        ctaHref="/contact"
        ctaLabel={t.workPage.hero.ctaLabel}
      />

      <section className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          {/* Interactive Sector Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="type-eyebrow text-[#0F62FE]">
                {t.workPage.filterEyebrow}
              </div>
              <h2 className="type-section mt-2 text-[#1C2B33]">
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

          <div className="mt-12 space-y-8">
            {filtered.map((cs) => {
              const loc = t.workPage.workflows[cs.id as CaseStudyId] || cs;
              const sectorLabel = t.workPage.sectorLabels[cs.sector] || cs.sector;
              return (
                <article
                  key={cs.id}
                  className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] lg:grid-cols-12"
                >
                  <div className="relative min-h-[260px] overflow-hidden bg-[#101621] lg:col-span-5">
                    <img
                      src={cs.image}
                      alt={loc.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#05070A]/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {loc.code}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-7 md:p-9 lg:col-span-7">
                    <div>
                      <span className="type-eyebrow text-[#0F62FE]">
                        {sectorLabel}
                      </span>

                      <h3 className="type-title mt-2.5 text-[#1C2B33]">
                        {loc.title}
                      </h3>

                      <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#0B0F15]/10 pt-5 md:grid-cols-2">
                        <div>
                          <div className="type-meta font-semibold text-[#5A6472]">
                            {t.workPage.frictionLabel}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                            {loc.challenge}
                          </p>
                        </div>
                        <div>
                          <div className="type-meta font-semibold text-[#5A6472]">
                            {t.workPage.workflowLabel}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                            {loc.execution}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#0B0F15]/10 pt-5 sm:grid-cols-3">
                      {loc.controls.map((c, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs font-medium text-[#1C2B33]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-white p-8 md:flex-row md:items-center md:p-10">
            <div>
              <div className="type-eyebrow text-[#0F62FE]">
                {t.workPage.bottomEyebrow}
              </div>
              <h3 className="type-title mt-2 text-[#1C2B33]">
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
