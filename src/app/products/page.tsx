import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Radio, Smartphone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import {
  CORE_PRODUCTS,
  MAAS_CAPABILITIES,
  MOBILE_JOURNEYS,
} from "@/data/productsData";

export const metadata = {
  title: "Products & MaaS Platform",
  description:
    "Explore Monitoring-as-a-Service (MaaS), the GigaOps enterprise platform, offline Frontline Mobile, SPEED Process Safety, and Giga AI.",
};

export default function ProductsPage() {
  return (
    <div className="giga-surface">
      {/* 1. Flagship Products Hero */}
      <PageHero
        videoSrc="/media/videos/products-hero.mp4"
        eyebrow="MaaS Monitoring & Enterprise Platform"
        headline={["Monitor continuously.", "Deliver measurable uptime."]}
        subtitle="Gigasys Technologies combines hardware-agnostic Monitoring-as-a-Service (MaaS), unified operational management, offline mobile workflows, and chemical safety screening on one enterprise foundation."
        ctaHref="/contact"
        ctaLabel="Request Capability Demo"
        rightStats={[
          { value: "MaaS 24/7", label: "Standalone or workflow-linked condition monitoring" },
          { value: "Offline Ready", label: "Verified mobile execution across zero-signal zones" },
        ]}
      />

      {/* 2. Flagship & Companion Products Editorial Grid */}
      <section id="gigaops" className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="text-sm font-medium text-[#0F62FE]">
              Product Architecture Portfolio
            </div>
            <KineticHeadline
              as="h2"
              lines={["Systems built for operations,", "telemetry, and crew speed."]}
              className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCTS.map((product) => (
              <div
                key={product.id}
                id={product.id === "commerce" ? "digital-suite" : undefined}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {product.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#1C2B33]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#0F62FE]">
                      {product.headline}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#434D5B]">
                      {product.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#0B0F15]/10 pt-4">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[#1C2B33]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#0B0F15]/10 pt-5">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] hover:text-[#0F62FE]"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Cinema Chapter: Monitoring-as-a-Service (MaaS) */}
      <div id="maas">
        <FullBleedVideoChapter
          videoSrc="/media/videos/products-maas.mp4"
          chapterCode="Monitoring-as-a-Service"
          domainLabel="Remote Asset Intelligence & Edge Telemetry"
          headline={["Monitor every critical asset.", "Dispatch only on truth."]}
          summary="Gigasys MaaS deploys standalone across customer estates or feeds directly into maintenance and crew scheduling—combining encrypted local buffering, state-duration rules, and a 24/7 Remote Operations Center separating machine condition from connectivity outages."
          metrics={[
            { value: "Store & Forward", label: "Encrypted local edge buffering through remote WAN dropouts" },
            { value: "Standalone or Linked", label: "Operate as a telemetry portal or automate work order dispatch" },
          ]}
          href="/services/cloud-sovereign-infrastructure"
          ctaLabel="Inspect MaaS Service Practice"
        />
      </div>

      {/* 4. MaaS Technical Capabilities Grid (Theme-Aware Dark/Light) */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium giga-accent">
                <Radio className="h-4 w-4" />
                <span>MaaS Capabilities Architecture</span>
              </div>
              <KineticHeadline
                as="h2"
                lines={["Condition intelligence built", "for distributed estates."]}
                className="mt-3 text-[clamp(2.1rem,4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink"
              />
            </div>
            <p className="max-w-xl text-[15.5px] leading-relaxed giga-ink-secondary">
              Designed so local plant control hardware always retains safety interlocks while
              remote engineers gain portfolio-level observability, incident correlation, and
              SLA accountability.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {MAAS_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-8"
              >
                <div>
                  <span className="text-xs font-semibold giga-accent">
                    {cap.pillar}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-medium leading-snug giga-ink">
                    {cap.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed giga-ink-secondary">
                    {cap.description}
                  </p>
                </div>

                <ul className="mt-7 space-y-2.5 border-t giga-border pt-6">
                  {cap.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-sm giga-ink-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Cinema Chapter: Frontline Mobile Execution */}
      <div id="mobile">
        <FullBleedVideoChapter
          videoSrc="/media/videos/products-mobile.mp4"
          chapterCode="Frontline Mobile"
          domainLabel="Point-of-Work Online & Offline Execution"
          headline={["Mobile execution built for", "zero-signal plant floors."]}
          summary="Technicians, operators, and stores teams execute rounds, repairs, spare issues, and e-signatures directly on mobile or tablet. Online work confirms immediately; offline drafts sync deterministically once connectivity returns."
          metrics={[
            { value: "Full Traceability", label: "Rounds, work orders, punch, barcode stores, meters & sign-off" },
            { value: "Deterministic Sync", label: "Maintains signed sync receipts across connectivity drops" },
          ]}
          href="/contact"
          ctaLabel="Request Frontline Mobile Demo"
        />
      </div>

      {/* 6. Frontline Mobile Workflows Grid */}
      <section className="giga-surface-alt border-t">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0B0F15]/12 pb-10 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE]">
                <Smartphone className="h-4 w-4" />
                <span>Frontline Mobility Capabilities</span>
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.1rem,4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]">
                Essential field workflows built for reliability.
              </h2>
            </div>
            <Link
              href="/services/industrial-robotics-automation"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#0B0F15]/20 bg-white px-6 py-3 text-sm font-medium text-[#1C2B33] transition hover:border-[#0F62FE] hover:text-[#0F62FE]"
            >
              <span>Inspect Maintenance & Mobile Practice</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {MOBILE_JOURNEYS.map((j) => (
              <div
                key={j.title}
                className="flex flex-col justify-between rounded-2xl border border-[#0B0F15]/12 bg-white p-6"
              >
                <div>
                  <span className="text-xs font-semibold text-[#0F62FE]">
                    {j.step}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-medium text-[#1C2B33]">
                    {j.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#434D5B]">
                    {j.detail}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#0B0F15]/10 pt-3.5 text-xs font-medium text-[#1C2B33]">
                  {j.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Full-Bleed Cinema Chapter: SPEED Process Safety (Pharma Video from gigalivesite) */}
      <div id="speed">
        <FullBleedVideoChapter
          videoSrc="/media/videos/products-speed.mp4"
          chapterCode="SPEED Safety"
          domainLabel="Pharmaceutical Synthesis & Route Hazard Screening"
          headline={["Screen chemical risk", "before scale-up begins."]}
          summary="SPEED brings structured desk screening for thermal energetics, stoichiometric balance, and reaction criticality directly onto the same enterprise record used later for GMP calibration and QA release."
          metrics={[
            { value: "Pre-Pilot Gate", label: "Flag reaction hazards while synthesis routes remain flexible" },
            { value: "Unified Record", label: "Traceability connected cleanly to laboratory and plant custody" },
          ]}
          href="/industries/life-sciences-clinical"
          ctaLabel="Explore Pharmaceuticals & Safety"
        />
      </div>
    </div>
  );
}
