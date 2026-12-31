"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface KineticHeadlineProps {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
}

export function KineticHeadline({
  lines,
  as = "h2",
  className = "",
  triggerOnScroll = true,
  delay = 0,
}: KineticHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const inners = el.querySelectorAll<HTMLElement>(".reveal-line-inner");
    const masks = el.querySelectorAll<HTMLElement>(".reveal-line-mask");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        { yPercent: 60, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.06,
          delay,
          ease: "power3.out",
          onComplete: () => {
            masks.forEach((m) => {
              m.style.overflow = "visible";
            });
          },
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: "top 95%",
                once: true,
              }
            : undefined,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, triggerOnScroll]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={`font-display ${className}`}>
      {lines.map((line, idx) => (
        <span key={idx} className="reveal-line-mask">
          <span className="reveal-line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

interface DynamicTitlePhrase {
  eyebrow: string;
  headline: string[];
  descriptor: string;
}

interface DynamicTitleSwitcherProps {
  phrases: DynamicTitlePhrase[];
  intervalMs?: number;
}

/**
 * Palantir-scale dynamic kinetic headline cycler styled with Meta Optimistic proportions
 * and natural breathable letter-spacing.
 */
export function DynamicTitleSwitcher({
  phrases,
  intervalMs = 4600,
}: DynamicTitleSwitcherProps) {
  const [index, setIndex] = useState(0);
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [phrases.length, intervalMs]);

  useEffect(() => {
    const el = blockRef.current;
    if (!el) return;

    const inners = el.querySelectorAll<HTMLElement>(".dynamic-line-inner");
    const meta = el.querySelector<HTMLElement>(".dynamic-meta-fade");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power4.out",
        }
      );
      if (meta) {
        gsap.fromTo(
          meta,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.12, ease: "power3.out" }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [index]);

  const active = phrases[index] || phrases[0];

  return (
    <div ref={blockRef} className="max-w-4xl">
      <div className="mb-5 flex items-center gap-3">
        <span className="inline-flex h-2 w-2 rounded-full bg-[#0F62FE] shadow-[0_0_10px_#0F62FE]" />
        <span className="type-eyebrow text-[#C7D8F8]">
          {active.eyebrow}
        </span>
      </div>

      <h1 className="type-hero text-white">
        {active.headline.map((line, i) => (
          <span key={`${index}-${i}`} className="reveal-line-mask">
            <span className="dynamic-line-inner block">{line}</span>
          </span>
        ))}
      </h1>

      <p className="dynamic-meta-fade type-lead mt-6 max-w-[50ch] text-white/88">
        {active.descriptor}
      </p>

      <div className="mt-7 flex items-center gap-2.5">
        {phrases.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={p.eyebrow}
            className="group relative h-6 px-1 py-2.5 focus:outline-none"
          >
            <span
              className={`block h-[2.5px] rounded-full transition-all duration-500 ${
                i === index
                  ? "w-12 bg-white"
                  : "w-6 bg-white/35 group-hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
