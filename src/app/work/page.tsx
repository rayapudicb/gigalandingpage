"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CASE_STUDIES } from "@/data/workData";

const SECTORS = [
  "All Sectors",
  "Smart Manufacturing",
  "Energy & Utilities",
  "Precision Agriculture",
  "Life Sciences",
  "Logistics & Infrastructure",
];

export default function WorkPage() {
  const [selectedSector, setSelectedSector] = useState("All Sectors");

  const filtered =
    selectedSector === "All Sectors"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.sector === selectedSector);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/work-hero.mp4"
        eyebrow="Operational Solution Blueprints"
        headline={["End-to-end workflows", "built for physical operations."]}
        subtitle="See how GigaOps connects maintenance, MaaS remote monitoring, frontline mobile apps, spare parts reservations, process safety, and financial close-out on one unified record."
        ctaHref="/contact"
        ctaLabel="Walk Through a Live Workflow"
        rightStats={[
          { value: "MaaS 24/7", label: "Remote equipment visibility paired with maintenance execution" },
          { value: "99.99%", label: "Target availability SLA across connected sites" },
        ]}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          {/* Interactive Sector Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                Filter by Operational Domain
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                Connected solution architectures.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SECTORS.map((sector) => (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setSelectedSector(sector)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    selectedSector === sector
                      ? "bg-[#1C2B33] text-white"
                      : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                  }`}
                >
                  {sector}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 space-y-10">
            {filtered.map((cs) => (
              <article
                key={cs.id}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] lg:grid-cols-12"
              >
                <div className="relative min-h-[280px] overflow-hidden bg-[#101621] lg:col-span-5">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-[#05070A]/85 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {cs.code} · {cs.region}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#0F62FE]">
                        {cs.sector} — {cs.clientProfile}
                      </span>
                      <span className="text-xs font-medium text-[#525C6B]">
                        {cs.duration}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-medium leading-snug text-[#1C2B33] md:text-3xl">
                      {cs.title}
                    </h3>

                    <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#0B0F15]/10 pt-5 md:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold text-[#525C6B]">
                          Operational Friction Removed
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                          {cs.challenge}
                        </p>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#525C6B]">
                          Platform Workflow
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#434D5B]">
                          {cs.execution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#0B0F15]/10 pt-6 sm:grid-cols-3">
                    {cs.outcomes.map((o) => (
                      <div key={o.label}>
                        <div className="font-display tabular-metrics text-2xl font-semibold text-[#0F62FE]">
                          {o.value}
                        </div>
                        <div className="mt-1 text-xs leading-snug text-[#525C6B]">
                          {o.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-white p-8 md:flex-row md:items-center md:p-10">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                Live Site Walkthroughs
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#1C2B33]">
                Bring a site map, roster list, and tools you want to consolidate.
              </h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1C2B33] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#0F62FE]"
            >
              <span>Request Technical Briefing</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
