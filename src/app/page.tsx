"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { DynamicTitleSwitcher, KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { StickyPracticeSection } from "@/components/StickyPracticeSection";
import { EnterpriseTicker } from "@/components/EnterpriseTicker";
import { useLanguage } from "@/components/LanguageProvider";
import {
  HOME_FIELD_DISPATCHES,
  HOME_STICKY_PRACTICES,
  HOME_VIDEO_CHAPTERS,
} from "@/data/homeData";

export default function HomePage() {
  const { t } = useLanguage();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroPlaying, setHeroPlaying] = useState(true);

  const toggleHeroVideo = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const localizedStickyPractices = HOME_STICKY_PRACTICES.map((item, idx) => ({
    ...(t.home.stickyPractices[idx] || item),
    href: item.href,
  }));

  const anchorIds = [
    "chapter-maas",
    "chapter-digital",
    "chapter-robotics",
    "chapter-agriculture",
    "chapter-energy",
  ];

  return (
    <div className="giga-surface">
      {/* FULL-BLEED BRIGHT MULTI-INDUSTRY HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#05070A] pt-24 text-white">
        <video
          ref={heroVideoRef}
          src="/media/videos/home-hero-industries.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.84] contrast-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070A]/45 via-transparent to-[#05070A]/80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/65 via-[#05070A]/25 to-transparent" />

        {/* Top Operational Strip */}
        <div className="giga-container relative z-10 flex items-center justify-between pt-4">
          <div className="type-eyebrow text-white/85">{t.home.topStrip}</div>
          <button
            type="button"
            onClick={toggleHeroVideo}
            aria-label={heroPlaying ? t.heroControls.pauseHero : t.heroControls.playHero}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#05070A]"
          >
            {heroPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        {/* Center-Bottom Hero Statement */}
        <div className="giga-container relative z-10 my-auto py-12">
          <DynamicTitleSwitcher phrases={t.home.heroPhrases} intervalMs={4200} />

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05070A] transition duration-300 hover:bg-[#0F62FE] hover:text-white"
            >
              <span>{t.home.heroCtaPrimary}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-black/25 px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition hover:border-white hover:bg-white/15"
            >
              <span>{t.home.heroCtaSecondary}</span>
            </Link>
          </div>
        </div>

        {/* Hero Chapter Navigation Strip */}
        <div className="relative z-10 border-t border-white/15 bg-[#05070A]/65 backdrop-blur-lg">
          <div className="giga-container flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
              <a href="#video-chapters" className="text-[#C7D8F8] hover:text-white">
                {t.home.chapterNav.maas}
              </a>
              <a href="#chapter-digital" className="text-white/80 hover:text-white">
                {t.home.chapterNav.core}
              </a>
              <a href="#chapter-robotics" className="text-white/80 hover:text-white">
                {t.home.chapterNav.mobile}
              </a>
              <a href="#chapter-agriculture" className="text-white/80 hover:text-white">
                {t.home.chapterNav.industries}
              </a>
              <a href="#chapter-energy" className="text-white/80 hover:text-white">
                {t.home.chapterNav.safetyAi}
              </a>
            </div>
            <a
              href="#mandate"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white"
            >
              <span>{t.home.chapterNav.scrollToExplore}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <EnterpriseTicker />

      {/* OPERATING THESIS — GOLDEN RATIO 38% / 62% SPLIT */}
      <section id="mandate" className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="type-eyebrow text-[#0F62FE]">
                {t.home.mandate.eyebrow}
              </div>
              <p className="font-editorial type-lead mt-5 max-w-[34ch] text-[#1C2B33]">
                {t.home.mandate.quote}
              </p>
              <div className="type-meta mt-4 text-[#5A6472]">
                {t.home.mandate.attribution}
              </div>
            </div>

            <div className="lg:col-span-7">
              <KineticHeadline
                as="h2"
                lines={t.home.mandate.headlineLines}
                className="type-section text-[#1C2B33]"
              />
              <p className="type-body mt-6 max-w-[54ch] text-[#434D5B]">
                {t.home.mandate.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE FULL-BLEED CAPABILITY CHAPTERS */}
      <div id="video-chapters" className="bg-[#05070A]">
        {HOME_VIDEO_CHAPTERS.map((chapter, idx) => {
          const localized = t.home.videoChapters[idx] || chapter;
          return (
            <div key={anchorIds[idx] || idx} id={anchorIds[idx]}>
              <FullBleedVideoChapter
                videoSrc={chapter.videoSrc}
                href={chapter.href}
                chapterCode={localized.chapterCode}
                domainLabel={localized.domainLabel}
                headline={localized.headline}
                summary={localized.summary}
                capabilities={localized.capabilities}
                ctaLabel={localized.ctaLabel}
              />
            </div>
          );
        })}
      </div>

      {/* STICKY ARCHITECTURE & CAPABILITY MATRIX */}
      <StickyPracticeSection items={localizedStickyPractices} />

      {/* OPERATIONAL WORKFLOWS SNAPSHOT */}
      <section className="giga-surface border-t giga-border">
        <div className="giga-container giga-section">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="type-eyebrow giga-accent">
                {t.home.blueprintsSection.eyebrow}
              </div>
              <KineticHeadline
                as="h2"
                lines={t.home.blueprintsSection.headlineLines}
                className="type-section mt-3 giga-ink"
              />
            </div>
            <Link
              href="/work"
              className="giga-cta-solid group inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <span>{t.home.blueprintsSection.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {HOME_FIELD_DISPATCHES.map((item, idx) => {
              const localized = t.home.blueprintsSection.dispatches[idx] || item;
              return (
                <Link
                  key={item.href + idx}
                  href={item.href}
                  className="giga-surface-card group flex flex-col overflow-hidden rounded-2xl border transition duration-500 hover:border-[#0F62FE]/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101621]">
                    <img
                      src={item.image}
                      alt={localized.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F15] via-transparent to-transparent opacity-55" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      {localized.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                    <div>
                      <h3 className="type-title giga-ink">{localized.title}</h3>
                      <p className="type-body mt-3 max-w-[50ch] giga-ink-secondary">
                        {localized.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t giga-border pt-5">
                      <span className="type-meta font-medium giga-accent">
                        {localized.flow}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:opacity-100" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
