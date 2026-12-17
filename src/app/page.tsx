"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { DynamicTitleSwitcher, KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { StickyPracticeSection } from "@/components/StickyPracticeSection";
import { EnterpriseTicker } from "@/components/EnterpriseTicker";
import {
  HOME_FIELD_DISPATCHES,
  HOME_HERO_PHRASES,
  HOME_STICKY_PRACTICES,
  HOME_VIDEO_CHAPTERS,
} from "@/data/homeData";

export default function HomePage() {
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

  return (
    <div className="giga-surface">
      {/* FULL-BLEED 100VH HERO CINEMA (META + PALANTIR KINETIC TITLING) */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#05070A] pt-24 text-white">
        <video
          ref={heroVideoRef}
          src="/media/videos/home-hero-ai.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.58] contrast-[1.08]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070A]/65 via-transparent to-[#05070A]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/80 via-[#05070A]/30 to-transparent" />

        {/* Top Operational Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1920px] items-center justify-between px-4 pt-4 sm:px-6 lg:px-10">
          <div className="text-xs font-medium text-white/75">
            GigaOps Platform · MaaS Monitoring · Frontline Mobile · Enterprise Integration
          </div>
          <button
            type="button"
            onClick={toggleHeroVideo}
            aria-label={heroPlaying ? "Pause hero cinema" : "Play hero cinema"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#05070A]"
          >
            {heroPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        {/* Center-Bottom Monumental Dynamic Titling */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-[1920px] px-4 py-12 sm:px-6 lg:px-10">
          <DynamicTitleSwitcher phrases={HOME_HERO_PHRASES} intervalMs={4800} />

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-[15px] font-medium text-[#05070A] transition duration-300 hover:bg-[#0F62FE] hover:text-white"
            >
              <span>Explore GigaOps & Products</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.04] px-7 py-4 text-[15px] font-medium text-white backdrop-blur-md transition hover:border-white hover:bg-white/12"
            >
              <span>Inspect Consulting & MaaS</span>
            </Link>
          </div>
        </div>

        {/* Hero Chapter Navigation Strip */}
        <div className="relative z-10 border-t border-white/12 bg-[#05070A]/75 backdrop-blur-lg">
          <div className="mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
              <a href="#video-chapters" className="text-[#C7D8F8] hover:text-white">
                MaaS Monitoring
              </a>
              <a href="#chapter-digital" className="text-white/75 hover:text-white">
                Operations Core
              </a>
              <a href="#chapter-robotics" className="text-white/75 hover:text-white">
                Maintenance &amp; Mobile
              </a>
              <a href="#chapter-agriculture" className="text-white/75 hover:text-white">
                Industry Solutions
              </a>
              <a href="#chapter-energy" className="text-white/75 hover:text-white">
                SPEED &amp; Giga AI
              </a>
            </div>
            <a
              href="#mandate"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-white"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <EnterpriseTicker />

      {/* INSTITUTIONAL MANDATE BREATHER (ALABASTER EDITORIAL BAND) */}
      <section id="mandate" className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="text-sm font-medium text-[#0F62FE]">
                Our Operating Mandate
              </div>
              <p className="font-editorial mt-5 text-[22px] leading-snug text-[#1C2B33] md:text-2xl">
                “Configure the operation once. Never force a plant, crew, or depot to run four
                tools for one shared job.”
              </p>
              <div className="mt-4 text-xs font-medium text-[#525C6B]">
                — Gigasys Technologies · Dover &amp; Hyderabad
              </div>
            </div>

            <div className="lg:col-span-8">
              <KineticHeadline
                as="h2"
                lines={[
                  "Real-time monitoring and",
                  "operational discipline for",
                  "essential enterprises.",
                ]}
                className="text-[clamp(2.35rem,4.3vw,4.35rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
              />
              <p className="mt-6 max-w-4xl text-[18px] leading-[1.68] text-[#434D5B]">
                Gigasys Technologies delivers Monitoring-as-a-Service (MaaS), the GigaOps
                operations platform, offline-capable mobile execution, and SPEED process safety
                across the United States and India—connecting cleanly to existing systems while
                giving operational leaders measurable visibility.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[#0B0F15]/15 pt-8 md:grid-cols-4">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#1C2B33] md:text-3xl">
                    MaaS 24/7
                  </div>
                  <div className="mt-1.5 text-sm text-[#525C6B]">
                    Remote Condition Monitoring
                  </div>
                </div>
                <div>
                  <div className="font-display tabular-metrics text-2xl font-semibold text-[#1C2B33] md:text-3xl">
                    99.99%
                  </div>
                  <div className="mt-1.5 text-sm text-[#525C6B]">
                    Platform Availability SLA
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-[#1C2B33] md:text-3xl">
                    Offline Ready
                  </div>
                  <div className="mt-1.5 text-sm text-[#525C6B]">
                    Field Mobility &amp; e-Sign-Off
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-[#1C2B33] md:text-3xl">
                    US · India
                  </div>
                  <div className="mt-1.5 text-sm text-[#525C6B]">
                    Dover &amp; Hyderabad Delivery
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE FULL-BLEED MOTION CINEMA CHAPTERS */}
      <div id="video-chapters" className="bg-[#05070A]">
        {HOME_VIDEO_CHAPTERS.map((chapter, idx) => {
          const anchorIds = [
            "chapter-maas",
            "chapter-digital",
            "chapter-robotics",
            "chapter-agriculture",
            "chapter-energy",
          ];
          return (
            <div key={chapter.chapterCode} id={anchorIds[idx]}>
              <FullBleedVideoChapter {...chapter} />
            </div>
          );
        })}
      </div>

      {/* STICKY ARCHITECTURE & SERVICE DELIVERY MATRIX */}
      <StickyPracticeSection items={HOME_STICKY_PRACTICES} />

      {/* CAPABILITY & WORKFLOW SNAPSHOTS (THEME-AWARE DARK/LIGHT) */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="text-sm font-medium giga-accent">
                Solution Blueprints
              </div>
              <KineticHeadline
                as="h2"
                lines={["Proven operational paths", "from alarm to ledger."]}
                className="mt-3 text-[clamp(2.2rem,4.2vw,4rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink"
              />
            </div>
            <Link
              href="/work"
              className="giga-cta-solid group inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <span>All Operational Workflows</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {HOME_FIELD_DISPATCHES.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="giga-surface-card group flex flex-col overflow-hidden rounded-2xl border transition duration-500 hover:border-[#0F62FE]/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101621]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F15] via-transparent to-transparent opacity-60" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/55 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {item.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-snug giga-ink md:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed giga-ink-secondary">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t giga-border pt-5">
                    <span className="text-sm font-medium giga-accent">
                      {item.metric}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:opacity-100" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
