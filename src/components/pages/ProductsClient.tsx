"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Radio, Smartphone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { useLanguage } from "@/components/LanguageProvider";
import { CORE_PRODUCTS } from "@/data/productsData";
import type { ProductId } from "@/i18n";

interface ProductsClientProps {
  heroVideoSrc: string;
  maasVideoSrc: string;
  mobileVideoSrc: string;
  speedVideoSrc: string;
}

export function ProductsClient({
  heroVideoSrc,
  maasVideoSrc,
  mobileVideoSrc,
  speedVideoSrc,
}: ProductsClientProps) {
  const { t } = useLanguage();

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc={heroVideoSrc}
        eyebrow={t.productsPage.hero.eyebrow}
        headline={t.productsPage.hero.headline}
        subtitle={t.productsPage.hero.subtitle}
        ctaHref="/contact"
        ctaLabel={t.productsPage.hero.ctaLabel}
      />

      {/* Core & Companion Products Editorial Grid */}
      <section id="gigaops" className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="type-eyebrow text-[#0F62FE]">
              {t.productsPage.portfolioSection.eyebrow}
            </div>
            <KineticHeadline
              as="h2"
              lines={t.productsPage.portfolioSection.headline}
              className="type-section mt-3 text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.map((product) => {
              const loc =
                t.productsPage.products[product.id as ProductId] || product;
              return (
                <div
                  key={product.id}
                  id={product.id === "commerce" ? "digital-suite" : undefined}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={product.image}
                      alt={loc.name}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {loc.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h3 className="type-title text-[#1C2B33]">{loc.name}</h3>
                      <p className="mt-2 text-sm font-medium text-[#0F62FE]">
                        {loc.headline}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.55] text-[#434D5B]">
                        {loc.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#0B0F15]/10 pt-4">
                        {loc.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs font-medium text-[#1C2B33]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#0B0F15]/10 pt-4">
                      <Link
                        href={product.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] hover:text-[#0F62FE]"
                      >
                        <span>{loc.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Monitoring-as-a-Service (MaaS) */}
      <div id="maas">
        <FullBleedVideoChapter
          videoSrc={maasVideoSrc}
          chapterCode={t.productsPage.maasChapter.chapterCode}
          domainLabel={t.productsPage.maasChapter.domainLabel}
          headline={t.productsPage.maasChapter.headline}
          summary={t.productsPage.maasChapter.summary}
          capabilities={t.productsPage.maasChapter.capabilities}
          href="/services/cloud-sovereign-infrastructure"
          ctaLabel={t.productsPage.maasChapter.ctaLabel}
        />
      </div>

      {/* MaaS Technical Architecture */}
      <section className="giga-surface border-t giga-border">
        <div className="giga-container giga-section">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 type-eyebrow giga-accent">
                <Radio className="h-4 w-4" />
                <span>{t.productsPage.maasSection.eyebrow}</span>
              </div>
              <KineticHeadline
                as="h2"
                lines={t.productsPage.maasSection.headline}
                className="type-section mt-3 giga-ink"
              />
            </div>
            <p className="type-body max-w-[46ch] giga-ink-secondary">
              {t.productsPage.maasSection.subcopy}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {t.productsPage.maasSection.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-8"
              >
                <div>
                  <span className="type-eyebrow giga-accent">{cap.pillar}</span>
                  <h3 className="type-title mt-3 giga-ink">{cap.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.55] giga-ink-secondary">
                    {cap.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t giga-border pt-5">
                  {cap.specs.map((spec, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-2.5 text-sm giga-ink-secondary"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frontline Mobile Execution */}
      <div id="mobile">
        <FullBleedVideoChapter
          videoSrc={mobileVideoSrc}
          chapterCode={t.productsPage.mobileChapter.chapterCode}
          domainLabel={t.productsPage.mobileChapter.domainLabel}
          headline={t.productsPage.mobileChapter.headline}
          summary={t.productsPage.mobileChapter.summary}
          capabilities={t.productsPage.mobileChapter.capabilities}
          href="/contact"
          ctaLabel={t.productsPage.mobileChapter.ctaLabel}
        />
      </div>

      {/* Frontline Mobile Workflows Grid (Condensed 4-Pillar) */}
      <section className="giga-surface-alt border-t">
        <div className="giga-container giga-section">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0B0F15]/12 pb-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 type-eyebrow text-[#0F62FE]">
                <Smartphone className="h-4 w-4" />
                <span>{t.productsPage.mobileSection.eyebrow}</span>
              </div>
              <h2 className="type-section mt-3 text-[#1C2B33]">
                {t.productsPage.mobileSection.headline}
              </h2>
            </div>
            <Link
              href="/services/industrial-robotics-automation"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#0B0F15]/20 bg-white px-6 py-3 text-sm font-medium text-[#1C2B33] transition hover:border-[#0F62FE] hover:text-[#0F62FE]"
            >
              <span>{t.productsPage.mobileSection.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.productsPage.mobileSection.journeys.map((j, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-[#0B0F15]/12 bg-white p-6"
              >
                <div>
                  <span className="type-eyebrow text-[#0F62FE]">{j.step}</span>
                  <h3 className="font-display mt-2 text-xl font-medium text-[#1C2B33]">
                    {j.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#434D5B]">
                    {j.detail}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#0B0F15]/10 pt-3.5 text-xs font-medium text-[#1C2B33]">
                  {j.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED Process Safety */}
      <div id="speed">
        <FullBleedVideoChapter
          videoSrc={speedVideoSrc}
          chapterCode={t.productsPage.speedChapter.chapterCode}
          domainLabel={t.productsPage.speedChapter.domainLabel}
          headline={t.productsPage.speedChapter.headline}
          summary={t.productsPage.speedChapter.summary}
          capabilities={t.productsPage.speedChapter.capabilities}
          href="/industries/life-sciences-clinical"
          ctaLabel={t.productsPage.speedChapter.ctaLabel}
        />
      </div>
    </div>
  );
}
