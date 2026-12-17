"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { INDUSTRY_SECTORS } from "@/data/industriesData";
import type { IndustrySlug } from "@/i18n";

interface IndustriesClientProps {
  heroVideoSrc: string;
  showcaseVideoSrc: string;
}

export function IndustriesClient({
  heroVideoSrc,
  showcaseVideoSrc,
}: IndustriesClientProps) {
  const { t } = useLanguage();

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={heroVideoSrc}
        eyebrow={t.industriesPage.hero.eyebrow}
        headline={t.industriesPage.hero.headline}
        subtitle={t.industriesPage.hero.subtitle}
        ctaHref="/work"
        ctaLabel={t.industriesPage.hero.ctaLabel}
        rightStats={t.industriesPage.hero.stats}
      />

      {/* Industry Matrix Grid */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="text-sm font-medium text-[#0F62FE]">
              {t.industriesPage.grid.eyebrow}
            </div>
            <KineticHeadline
              as="h2"
              lines={t.industriesPage.grid.headline}
              className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SECTORS.map((ind) => {
              const loc =
                t.industriesPage.items[ind.slug as IndustrySlug] || ind;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={ind.cardImage}
                      alt={loc.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {loc.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h3 className="font-display text-2xl font-medium leading-snug text-[#1C2B33]">
                        {loc.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#434D5B]">
                        {loc.heroSubtitle}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#0B0F15]/10 pt-5">
                      <div>
                        <div className="font-display tabular-metrics text-lg font-semibold text-[#0F62FE]">
                          {loc.benchmarks[0].value}
                        </div>
                        <div className="text-xs text-[#525C6B]">
                          {t.industriesPage.grid.coreFocusLabel}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] group-hover:text-[#0F62FE]">
                        <span>{t.industriesPage.grid.explorePackLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mid-page Full-bleed Showcase */}
      <FullBleedVideoChapter
        videoSrc={showcaseVideoSrc}
        chapterCode={t.industriesPage.showcaseChapter.chapterCode}
        domainLabel={t.industriesPage.showcaseChapter.domainLabel}
        headline={t.industriesPage.showcaseChapter.headline}
        summary={t.industriesPage.showcaseChapter.summary}
        metrics={t.industriesPage.showcaseChapter.metrics}
        href="/products"
        ctaLabel={t.industriesPage.showcaseChapter.ctaLabel}
      />
    </div>
  );
}
