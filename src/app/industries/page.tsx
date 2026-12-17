import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { INDUSTRY_SECTORS } from "@/data/industriesData";

export const metadata = {
  title: "Industries",
  description:
    "Configured solutions across manufacturing, pharmaceuticals, agriculture, utilities, logistics, retail commerce, healthcare, and venues.",
};

export default function IndustriesPage() {
  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/industries-hero.mp4"
        eyebrow="Industry Solutions"
        headline={["Tailored by sector.", "Proven across sites."]}
        subtitle="Whether running a manufacturing line, sterile pharma suite, irrigation network, or retail warehouse—our platform adapts terminology, workflows, and MaaS telemetry to deliver immediate value."
        ctaHref="/work"
        ctaLabel="Inspect Solution Blueprints"
        rightStats={[
          { value: "MaaS 24/7", label: "Live telemetry adapted to critical industrial assets" },
          { value: "Multi-Site", label: "Rapid configuration across plants, depots & labs" },
        ]}
      />

      {/* Industry Matrix Grid */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="text-sm font-medium text-[#0F62FE]">
              Sector Packs
            </div>
            <KineticHeadline
              as="h2"
              lines={["Domain configurations shaped", "around physical reality."]}
              className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SECTORS.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                  <img
                    src={ind.cardImage}
                    alt={ind.title}
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {ind.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-snug text-[#1C2B33]">
                      {ind.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#434D5B]">
                      {ind.heroSubtitle}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#0B0F15]/10 pt-5">
                    <div>
                      <div className="font-display tabular-metrics text-lg font-semibold text-[#0F62FE]">
                        {ind.benchmarks[0].value}
                      </div>
                      <div className="text-xs text-[#525C6B]">Core Focus</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] group-hover:text-[#0F62FE]">
                      <span>Explore Pack</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page Full-bleed Manufacturing & Calibration Showcase */}
      <FullBleedVideoChapter
        videoSrc="/media/videos/industries-showcase.mp4"
        chapterCode="Additional Verticals"
        domainLabel="Field Services · Healthcare · Venues & Events"
        headline={["From stadium gates", "to hospital utility rooms."]}
        summary="Beyond our six core packs, GigaOps also configures cleanly for distributed field service contractors, clinical healthcare biomedical uptime, and multi-gate venue event readiness."
        metrics={[
          { value: "Turnstiles to Wards", label: "Same modular staffing, permits & offline defect tracking" },
          { value: "Swappy & MyPint", label: "Paired cleanly with ticketing exchange and retail loyalty products" },
        ]}
        href="/products"
        ctaLabel="View Full Product & Pack Catalog"
      />
    </div>
  );
}
