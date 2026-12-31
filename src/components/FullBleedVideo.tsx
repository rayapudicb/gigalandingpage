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
  capabilities?: string[];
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
  capabilities = [],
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
          scale: 0.95,
          borderRadius: "20px",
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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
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
      className="relative min-h-[88vh] w-full bg-[#05070A] py-4 md:min-h-[96vh] md:py-0"
    >
      <div
        ref={frameRef}
        className="relative flex min-h-[88vh] w-full flex-col justify-between overflow-hidden bg-[#0B0F15] md:min-h-[96vh]"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.78] contrast-[1.04]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A]/90 via-[#05070A]/35 to-[#05070A]/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070A]/75 via-[#05070A]/25 to-transparent" />

        {/* Top Bar */}
        <div className="giga-container relative z-10 flex items-center justify-between pt-8 md:pt-12">
          <div className="flex items-center gap-3.5">
            <span className="rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              {chapterCode}
            </span>
            <span className="hidden type-eyebrow text-[#C7D8F8] sm:inline">
              {domainLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? t.heroControls.pauseAmbient : t.heroControls.playAmbient}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#05070A]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        {/* Content Grid — Golden Ratio 8 / 4 */}
        <div
          className={`giga-container relative z-10 pb-12 pt-16 md:pb-16 ${
            align === "bottom" ? "mt-auto" : "my-auto"
          }`}
        >
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="chapter-animate type-hero text-white">
                {headline.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="chapter-animate type-lead mt-6 max-w-[52ch] text-white/85">
                {summary}
              </p>
              <div className="chapter-animate mt-8">
                <Link
                  href={href}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05070A] transition duration-300 hover:bg-[#0F62FE] hover:text-white"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {capabilities.length > 0 && (
              <div className="chapter-animate space-y-3 border-t border-white/20 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {capabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 border-b border-white/15 pb-3 text-sm leading-relaxed text-white/80 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6EA8FE]" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
