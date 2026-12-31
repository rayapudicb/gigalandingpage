"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export interface StickyPracticeItem {
  code: string;
  pillar: string;
  headline: string;
  description: string;
  deliverables: string[];
  focusNote: string;
  href: string;
}

export function StickyPracticeSection({
  items,
}: {
  items: StickyPracticeItem[];
}) {
  const { t } = useLanguage();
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
      <div className="giga-container giga-section">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Golden Ratio Column (38%) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="type-eyebrow text-[#0F62FE]">{current.code}</div>
              <h2 className="type-section mt-3 text-[#1C2B33]">
                {current.pillar}
              </h2>
              <p className="type-body mt-5 max-w-[44ch] text-[#434D5B]">
                {t.home.stickySectionSubtitle}
              </p>

              <div className="mt-8 border-t border-[#1C2B33]/12 pt-6">
                <p className="type-meta max-w-[42ch] text-[#434D5B]">
                  {current.focusNote}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {items.map((it, idx) => (
                  <button
                    key={idx}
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

          {/* Right Scrolling Capability Cards (62%) */}
          <div className="space-y-6 lg:col-span-7">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={idx}
                  className={`practice-step-card rounded-2xl border p-8 transition-all duration-500 md:p-10 ${
                    isActive
                      ? "border-[#1C2B33] bg-white shadow-[0_24px_64px_-24px_rgba(28,43,51,0.12)]"
                      : "border-[#1C2B33]/12 bg-white/85 opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#1C2B33]/10 pb-4">
                    <span className="type-meta font-medium text-[#434D5B]">
                      {item.pillar}
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F62FE] hover:text-[#1C2B33]"
                    >
                      <span>{t.home.stickyInspectCta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <h3 className="type-title mt-5 text-[#1C2B33]">
                    {item.headline}
                  </h3>
                  <p className="type-body mt-3 max-w-[54ch] text-[#434D5B]">
                    {item.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {item.deliverables.map((d, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-start gap-2.5 rounded-xl border border-[#1C2B33]/10 bg-[#F4F5F7] px-4 py-3 text-sm font-medium text-[#1C2B33]"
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
