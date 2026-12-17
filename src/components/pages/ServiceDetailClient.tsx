"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { SERVICE_PRACTICES } from "@/data/servicesData";
import type { ServiceSlug } from "@/i18n";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const base = SERVICE_PRACTICES.find((s) => s.slug === slug);
  if (!base) return null;

  const service = t.servicesPage.items[slug as ServiceSlug] || base;

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={base.detailVideo}
        eyebrow={service.title}
        headline={service.heroHeadline}
        subtitle={service.heroSubtitle}
        ctaHref="/contact"
        ctaLabel={t.servicesPage.detail.discussCtaTemplate.replace("{name}", service.shortTitle)}
        rightStats={[
          { value: service.slaHighlight, label: service.slaLabel },
        ]}
      />

      {/* Editorial Brief & Dedicated Visual */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525C6B] hover:text-[#1C2B33]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.servicesPage.detail.backLink}</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.servicesPage.detail.scopeEyebrow}
              </div>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.5vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]">
                {t.servicesPage.detail.scopeHeadline}
              </h2>
              <p className="mt-6 text-[17.5px] leading-[1.68] text-[#353E4A]">
                {service.overview}
              </p>
              <p className="mt-5 text-[17px] leading-[1.68] text-[#434D5B]">
                {service.architecturalApproach}
              </p>

              <div className="mt-8 space-y-3 border-t border-[#0B0F15]/12 pt-7">
                <div className="text-xs font-semibold text-[#525C6B]">
                  {t.servicesPage.detail.governanceHeading}
                </div>
                {service.governanceStandards.map((g, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-[15px] text-[#1C2B33]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F62FE]" />
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white">
                <img
                  src={base.detailImage}
                  alt={service.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Phase Timeline (Theme-Aware) */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="text-sm font-medium giga-accent">
                {t.servicesPage.detail.capabilitiesEyebrow}
              </div>
              <h2 className="font-display mt-3 text-3xl font-medium giga-ink md:text-4xl">
                {t.servicesPage.detail.capabilitiesHeadline}
              </h2>
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {service.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="giga-surface-card rounded-2xl border p-7"
                  >
                    <h3 className="font-display text-xl font-medium giga-ink">
                      {cap.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed giga-ink-secondary">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="text-sm font-medium giga-accent">
                {t.servicesPage.detail.activationEyebrow}
              </div>
              <h2 className="font-display mt-3 text-3xl font-medium giga-ink md:text-4xl">
                {t.servicesPage.detail.activationHeadline}
              </h2>
              <div className="mt-10 space-y-5">
                {service.engagementPhases.map((ep, idx) => (
                  <div
                    key={idx}
                    className="giga-surface-card rounded-2xl border p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold giga-accent">
                        {ep.phase}
                      </span>
                      <span className="text-xs giga-ink-muted">{ep.duration}</span>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed giga-ink-secondary">
                      {ep.summary}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F62FE] px-7 py-4 text-[15px] font-medium text-white transition hover:bg-[#1C2B33]"
              >
                <span>
                  {t.servicesPage.detail.scheduleCtaTemplate.replace("{name}", service.shortTitle)}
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
