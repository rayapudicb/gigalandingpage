"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

interface FullBleedVideoChapterProps {
  videoSrc: string;
  chapterCode: string;
  domainLabel: string;
  headline: string[];
  summary: string;
  metrics: { label: string; value: string }[];
  href: string;
  ctaLabel: string;
  expandOnScroll?: boolean;
  align?: "left" | "bottom";
}

export function FullBleedVideoChapter({
  videoSrc,
  chapterCode,
  domainLabel,
  headline,
  summary,
  metrics,
  href,
  ctaLabel,
  expandOnScroll = true,
  align = "left",
}: FullBleedVideoChapterProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    const frame = frameRef.current;
    if (!el || !frame) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !expandOnScroll) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        {
          scale: 0.94,
          borderRadius: "24px",
        },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "top 15%",
            scrub: 0.75,
          },
        }
      );

      const textEls = el.querySelectorAll<HTMLElement>(".chapter-animate");
      gsap.fromTo(
        textEls,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 64%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [expandOnScroll]);

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] w-full bg-[#05070A] py-4 md:min-h-[100vh] md:py-0"
    >
      <div
        ref={frameRef}
        className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#0B0F15] md:min-h-[100vh]"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.68] contrast-[1.06]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/45 to-[#05070A]/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/80 via-[#05070A]/30 to-transparent" />

        {/* Top Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1920px] items-center justify-between px-4 pt-8 sm:px-6 md:pt-12 lg:px-10">
          <div className="flex items-center gap-3.5">
            <span className="rounded-full border border-white/25 bg-black/45 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              {chapterCode}
            </span>
            <span className="hidden text-sm font-medium text-[#C7D8F8] sm:inline">
              {domainLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? t.heroControls.pauseAmbient : t.heroControls.playAmbient}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#05070A]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        {/* Content Grid */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1920px] px-4 pb-12 pt-16 sm:px-6 md:pb-16 lg:px-10 ${
            align === "bottom" ? "mt-auto" : "my-auto"
          }`}
        >
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="chapter-animate font-display text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.08] tracking-[-0.012em] text-white">
                {headline.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="chapter-animate mt-6 max-w-4xl text-[17px] leading-[1.65] text-white/85 md:text-[18.5px]">
                {summary}
              </p>
              <div className="chapter-animate mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={href}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05070A] transition duration-300 hover:bg-[#0064E0] hover:text-white"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="chapter-animate grid grid-cols-2 gap-4 border-t border-white/20 pt-6 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="font-display tabular-metrics text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold text-white">
                    {m.value}
                  </div>
                  <div className="mt-1 text-sm text-white/70">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
