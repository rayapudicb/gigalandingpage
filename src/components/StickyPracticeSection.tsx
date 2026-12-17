"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface StickyPracticeItem {
  code: string;
  pillar: string;
  headline: string;
  description: string;
  deliverables: string[];
  impactMetric: string;
  impactLabel: string;
  href: string;
}

export function StickyPracticeSection({
  items,
}: {
  items: StickyPracticeItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cards = root.querySelectorAll<HTMLElement>(".practice-step-card");
    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, root);

    return () => ctx.revert();
  }, [items.length]);

  const current = items[activeIndex] || items[0];

  return (
    <section
      ref={containerRef}
      className="giga-surface-alt relative border-t"
    >
      <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Meta-styled Editorial Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="text-sm font-medium text-[#0F62FE]">
                {current.code}
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]">
                {current.pillar}
              </h2>
              <p className="mt-5 text-[17px] leading-[1.6] text-[#434D5B]">
                Delivering measurable operational value across remote MaaS monitoring,
                asset reliability, frontline mobile workflows, and enterprise integration.
              </p>

              <div className="mt-8 border-t border-[#1C2B33]/15 pt-7">
                <div className="font-display tabular-metrics text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold text-[#0F62FE]">
                  {current.impactMetric}
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#434D5B]">
                  {current.impactLabel}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-2">
                {items.map((it, idx) => (
                  <button
                    key={it.code}
                    type="button"
                    onClick={() => {
                      const target = containerRef.current?.querySelectorAll(
                        ".practice-step-card"
                      )[idx];
                      target?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      idx === activeIndex
                        ? "bg-[#1C2B33] text-white"
                        : "border border-[#1C2B33]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                    }`}
                  >
                    {it.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scrolling Engineering Cards */}
          <div className="space-y-8 lg:col-span-7">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.code}
                  className={`practice-step-card rounded-2xl border p-8 transition-all duration-500 md:p-11 ${
                    isActive
                      ? "border-[#1C2B33] bg-white shadow-[0_24px_64px_-24px_rgba(28,43,51,0.12)]"
                      : "border-[#1C2B33]/12 bg-white/85 opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#1C2B33]/10 pb-5">
                    <span className="text-sm font-medium text-[#434D5B]">
                      {item.pillar}
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F62FE] hover:text-[#1C2B33]"
                    >
                      <span>Inspect Capability</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <h3 className="font-display mt-6 text-[clamp(1.65rem,2.6vw,2.3rem)] font-medium leading-[1.15] text-[#1C2B33]">
                    {item.headline}
                  </h3>
                  <p className="mt-4 text-[16.5px] leading-[1.65] text-[#434D5B]">
                    {item.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {item.deliverables.map((d) => (
                      <div
                        key={d}
                        className="flex items-start gap-2.5 rounded-xl border border-[#1C2B33]/10 bg-[#F4F5F7] px-4 py-3 text-[14px] font-medium text-[#1C2B33]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
