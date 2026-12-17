"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { RESEARCH_PAPERS, ResearchPaper } from "@/data/insightsData";
import type { ResearchPaperId } from "@/i18n";

const CATEGORIES: ("All" | ResearchPaper["category"])[] = [
  "All",
  "MaaS & Telemetry",
  "Mobile & Field",
  "Unified Operations",
  "Safety & AI",
];

export default function InsightsPage() {
  const { t } = useLanguage();
  const [category, setCategory] =
    useState<"All" | ResearchPaper["category"]>("All");
  const [expandedId, setExpandedId] = useState<string>(RESEARCH_PAPERS[0].id);

  const visible =
    category === "All"
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((p) => p.category === category);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/insights-hero.mp4"
        eyebrow={t.insightsPage.hero.eyebrow}
        headline={t.insightsPage.hero.headline}
        subtitle={t.insightsPage.hero.subtitle}
        ctaHref="/products"
        ctaLabel={t.insightsPage.hero.ctaLabel}
        rightStats={t.insightsPage.hero.stats}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.insightsPage.eyebrow}
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                {t.insightsPage.headline}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const label =
                  cat === "All"
                    ? t.insightsPage.allCategoriesLabel
                    : t.insightsPage.categoryLabels[cat] || cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      category === cat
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

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {visible.map((paper) => {
              const isOpen = expandedId === paper.id;
              const loc =
                t.insightsPage.papers[paper.id as ResearchPaperId] || paper;
              const catLabel =
                t.insightsPage.categoryLabels[paper.category] || paper.category;
              return (
                <article
                  key={paper.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition hover:border-[#0F62FE]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={paper.image}
                      alt={loc.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#05070A]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {loc.issueCode}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#525C6B]">
                        <span className="text-[#0F62FE]">{catLabel}</span>
                        <span>
                          {loc.publishedDate} · {loc.readTime}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-medium leading-snug text-[#1C2B33]">
                        {loc.title}
                      </h3>

                      <blockquote className="font-editorial mt-4 border-l-2 border-[#0F62FE] pl-4 text-lg leading-relaxed text-[#2C3542]">
                        “{loc.thesisQuote}”
                      </blockquote>

                      <p className="mt-4 text-[15px] leading-relaxed text-[#434D5B]">
                        {loc.abstract}
                      </p>

                      {isOpen && (
                        <div className="mt-6 rounded-xl border border-[#0B0F15]/10 bg-[#F4F5F7] p-5">
                          <div className="text-xs font-semibold text-[#0F62FE]">
                            {t.insightsPage.guaranteesHeading}
                          </div>
                          <ul className="mt-3 space-y-2 text-sm text-[#1E2633]">
                            {loc.keyFindings.map((finding, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                                <span>{finding}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#0B0F15]/10 pt-5">
                      <span className="text-xs text-[#525C6B]">
                        {loc.authors}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? "" : paper.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F62FE] hover:text-[#1C2B33]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>
                          {isOpen
                            ? t.insightsPage.hideGuarantees
                            : t.insightsPage.showGuarantees}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-[#1C2B33] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <div className="text-sm font-medium text-[#9CC2FF]">
                {t.insightsPage.bottomEyebrow}
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium">
                {t.insightsPage.bottomHeadline}
              </h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1C2B33] transition hover:bg-[#0F62FE] hover:text-white"
            >
              <span>{t.insightsPage.bottomCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
