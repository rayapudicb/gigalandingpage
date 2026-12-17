"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { SERVICE_PRACTICES } from "@/data/servicesData";
import type { ServiceSlug } from "@/i18n";

interface ServicesClientProps {
  heroVideoSrc: string;
  showcaseVideoSrc: string;
}

export function ServicesClient({
  heroVideoSrc,
  showcaseVideoSrc,
}: ServicesClientProps) {
  const { t } = useLanguage();

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={heroVideoSrc}
        eyebrow={t.servicesPage.hero.eyebrow}
        headline={t.servicesPage.hero.headline}
        subtitle={t.servicesPage.hero.subtitle}
        ctaHref="/contact"
        ctaLabel={t.servicesPage.hero.ctaLabel}
        rightStats={t.servicesPage.hero.stats}
      />

      {/* Editorial Grid of All 6 Practices */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="text-sm font-medium text-[#0F62FE]">
              {t.servicesPage.directory.eyebrow}
            </div>
            <KineticHeadline
              as="h2"
              lines={t.servicesPage.directory.headline}
              className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PRACTICES.map((svc) => {
              const loc =
                t.servicesPage.items[svc.slug as ServiceSlug] || svc;
              return (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={svc.cardImage}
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
                          {loc.slaHighlight}
                        </div>
                        <div className="text-xs text-[#525C6B]">
                          {t.servicesPage.directory.benchmarkLabel}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] group-hover:text-[#0F62FE]">
                        <span>{t.servicesPage.directory.inspectLabel}</span>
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

      {/* Mid-Page Full-Bleed Showcase Video */}
      <FullBleedVideoChapter
        videoSrc={showcaseVideoSrc}
        chapterCode={t.servicesPage.showcaseChapter.chapterCode}
        domainLabel={t.servicesPage.showcaseChapter.domainLabel}
        headline={t.servicesPage.showcaseChapter.headline}
        summary={t.servicesPage.showcaseChapter.summary}
        metrics={t.servicesPage.showcaseChapter.metrics}
        href="/work"
        ctaLabel={t.servicesPage.showcaseChapter.ctaLabel}
      />

      {/* Operating Model Matrix (Theme-Aware Dark / Light) */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="text-sm font-medium giga-accent">
            {t.servicesPage.methodology.eyebrow}
          </div>
          <h2 className="font-display mt-3 text-[clamp(2.1rem,4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
            {t.servicesPage.methodology.headline}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.servicesPage.methodology.stages.map((stage) => (
              <div
                key={stage.step}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-7 md:p-8"
              >
                <div>
                  <span className="text-xs font-semibold giga-accent">
                    {t.servicesPage.methodology.phasePrefix} {stage.step}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-medium giga-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed giga-ink-secondary">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
