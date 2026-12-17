"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RESEARCH_PAPERS, ResearchPaper } from "@/data/insightsData";

const CATEGORIES: ("All" | ResearchPaper["category"])[] = [
  "All",
  "MaaS & Telemetry",
  "Mobile & Field",
  "Unified Operations",
  "Safety & AI",
];

export default function InsightsPage() {
  const [category, setCategory] = useState<"All" | ResearchPaper["category"]>("All");
  const [expandedId, setExpandedId] = useState<string>(RESEARCH_PAPERS[0].id);

  const visible =
    category === "All"
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((p) => p.category === category);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/insights-hero.mp4"
        eyebrow="Platform Capabilities & Architecture Briefs"
        headline={["Engineering discipline", "from telemetry to sign-off."]}
        subtitle="Technical notes detailing how GigaOps separates condition from stale links in MaaS, queues offline mobile evidence honestly, enforces process safety early, and scales via industry packs."
        ctaHref="/products"
        ctaLabel="Explore Product Capabilities"
        rightStats={[
          { value: "MaaS 24/7", label: "Condition intelligence & SLA governance" },
          { value: "99.99%", label: "Availability SLA engineered for plant workloads" },
        ]}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                Capability Briefings
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                Platform engineering principles &amp; operational guides.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    category === cat
                      ? "bg-[#1C2B33] text-white"
                      : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {visible.map((paper) => {
              const isOpen = expandedId === paper.id;
              return (
                <article
                  key={paper.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition hover:border-[#0F62FE]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#E6E8EC]">
                    <img
                      src={paper.image}
                      alt={paper.title}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#05070A]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {paper.issueCode}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#525C6B]">
                        <span className="text-[#0F62FE]">{paper.category}</span>
                        <span>
                          {paper.publishedDate} · {paper.readTime}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-medium leading-snug text-[#1C2B33]">
                        {paper.title}
                      </h3>

                      <blockquote className="font-editorial mt-4 border-l-2 border-[#0F62FE] pl-4 text-lg leading-relaxed text-[#2C3542]">
                        “{paper.thesisQuote}”
                      </blockquote>

                      <p className="mt-4 text-[15px] leading-relaxed text-[#434D5B]">
                        {paper.abstract}
                      </p>

                      {isOpen && (
                        <div className="mt-6 rounded-xl border border-[#0B0F15]/10 bg-[#F4F5F7] p-5">
                          <div className="text-xs font-semibold text-[#0F62FE]">
                            Key Capability Guarantees
                          </div>
                          <ul className="mt-3 space-y-2 text-sm text-[#1E2633]">
                            {paper.keyFindings.map((finding) => (
                              <li key={finding} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                                <span>{finding}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#0B0F15]/10 pt-5">
                      <span className="text-xs text-[#525C6B]">{paper.authors}</span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? "" : paper.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F62FE] hover:text-[#1C2B33]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{isOpen ? "Hide Guarantees" : "Read Guarantees"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-[#1C2B33] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <div className="text-sm font-medium text-[#9CC2FF]">
                Technical Evaluation
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium">
                Schedule an operational walkthrough tailored to your equipment and workflows.
              </h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1C2B33] transition hover:bg-[#0F62FE] hover:text-white"
            >
              <span>Schedule Walkthrough</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
