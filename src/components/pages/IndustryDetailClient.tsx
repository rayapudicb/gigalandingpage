"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { INDUSTRY_SECTORS } from "@/data/industriesData";
import type { IndustrySlug } from "@/i18n";

export function IndustryDetailClient({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const base = INDUSTRY_SECTORS.find((i) => i.slug === slug);
  if (!base) return null;

  const industry = t.industriesPage.items[slug as IndustrySlug] || base;

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={base.detailVideo}
        eyebrow={industry.title}
        headline={industry.heroHeadline}
        subtitle={industry.heroSubtitle}
        ctaHref="/contact"
        ctaLabel={t.industriesPage.detail.discussCtaTemplate.replace("{name}", industry.shortTitle)}
        rightStats={industry.benchmarks.slice(0, 2)}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525C6B] hover:text-[#1C2B33]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.industriesPage.detail.backLink}</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white">
                <img
                  src={base.detailImage}
                  alt={industry.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.industriesPage.detail.contextEyebrow}
              </div>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.5vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]">
                {t.industriesPage.detail.contextHeadline}
              </h2>
              <p className="mt-6 text-[17px] leading-[1.68] text-[#353E4A]">
                {industry.sectorContext}
              </p>
              <p className="mt-5 text-[17px] leading-[1.68] text-[#434D5B]">
                {industry.transformationThesis}
              </p>

              <div className="mt-8 border-t border-[#0B0F15]/12 pt-6">
                <div className="mb-3 text-xs font-semibold text-[#525C6B]">
                  {t.industriesPage.detail.governanceHeading}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {industry.regulatoryFocus.map((reg, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0B0F15]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#1C2B33]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0F62FE]" />
                      {reg}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-7 border-b giga-border pb-14 md:grid-cols-3">
            {industry.benchmarks.map((b, idx) => (
              <div key={idx} className="giga-surface-card rounded-2xl border p-8">
                <div className="font-display tabular-metrics text-4xl font-semibold giga-accent">
                  {b.value}
                </div>
                <p className="mt-3 text-sm leading-relaxed giga-ink-secondary">
                  {b.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <div className="text-sm font-medium giga-accent">
              {t.industriesPage.detail.workflowsEyebrow}
            </div>
            <h2 className="font-display mt-3 text-3xl font-medium giga-ink md:text-4xl">
              {t.industriesPage.detail.workflowsHeadline}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {industry.fieldSolutions.map((sol, idx) => (
                <div
                  key={idx}
                  className="giga-surface-card rounded-2xl border p-8"
                >
                  <h3 className="font-display text-2xl font-medium giga-ink">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed giga-ink-secondary">
                    {sol.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/contact"
                className="giga-cta-solid group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[15px] font-medium transition"
              >
                <span>
                  {t.industriesPage.detail.scheduleCtaTemplate.replace("{name}", industry.shortTitle)}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
