"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface PageHeroProps {
  videoSrc: string;
  eyebrow: string;
  headline: string[];
  subtitle: string;
  ctaHref?: string;
  ctaLabel?: string;
  rightStats?: { label: string; value: string }[];
}

export function PageHero({
  videoSrc,
  eyebrow,
  headline,
  subtitle,
  ctaHref,
  ctaLabel,
  rightStats,
}: PageHeroProps) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".page-hero-line",
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: "power4.out",
        }
      );
      gsap.fromTo(
        ".page-hero-fade",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.16,
          ease: "power3.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[82vh] w-full flex-col justify-end overflow-hidden bg-[#05070A] pt-28 text-white"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover brightness-[0.62] contrast-[1.06]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/45 to-[#05070A]/50" />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-4 pb-16 sm:px-6 md:pb-24 lg:px-10">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#0064E0]" />
            <span className="text-[14px] font-medium text-[#C7D8F8]">
              {eyebrow}
            </span>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? t.heroControls.pauseHero : t.heroControls.playHero}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:bg-white hover:text-[#05070A]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[1.08] tracking-[-0.012em] text-white">
              {headline.map((line, idx) => (
                <span key={idx} className="reveal-line-mask">
                  <span className="page-hero-line block">{line}</span>
                </span>
              ))}
            </h1>
            <p className="page-hero-fade mt-6 max-w-4xl text-[17.5px] leading-[1.65] text-white/85 md:text-[19px]">
              {subtitle}
            </p>
            {ctaHref && ctaLabel && (
              <div className="page-hero-fade mt-8">
                <Link
                  href={ctaHref}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05070A] transition hover:bg-[#0064E0] hover:text-white"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            )}
          </div>

          {rightStats && rightStats.length > 0 && (
            <div className="page-hero-fade grid grid-cols-2 gap-6 border-t border-white/20 pt-6 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {rightStats.map((s) => (
                <div key={s.label}>
                  <div className="font-display tabular-metrics text-3xl font-semibold text-white">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-white/70">{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
