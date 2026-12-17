import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import { SERVICE_PRACTICES } from "@/data/servicesData";

export const metadata = {
  title: "Enterprise Services & Consulting",
  description:
    "Platform implementation, Monitoring-as-a-Service (MaaS), offline Frontline mobile activation, ERP integration, SPEED safety, and Giga AI.",
};

const OPERATING_MODEL = [
  {
    step: "01",
    title: "Operational Discovery",
    detail:
      "Map active work orders, technician rosters, spare cribs, and existing financial tools across facilities—deciding clearly what consolidates and what stays connected.",
  },
  {
    step: "02",
    title: "Site & Sector Configuration",
    detail:
      "Establish site hierarchies, skill gates, approval routes, and metadata rules on one shared platform without duplicating custom builds.",
  },
  {
    step: "03",
    title: "System & Edge Telemetry Sync",
    detail:
      "Wire self-service enterprise connectors and read-only MaaS telemetry collectors with store-and-forward edge resilience and full replay journals.",
  },
  {
    step: "04",
    title: "Measurable Floor Go-Live",
    detail:
      "Equip supervisors and mobile crews with offline-ready workflows, four-eyes digital close-out signatures, and 99.99% availability continuity.",
  },
];

export default function ServicesPage() {
  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/services-hero.mp4"
        eyebrow="Consulting, Implementation & Managed MaaS"
        headline={["MaaS telemetry and core delivery", "built for lasting value."]}
        subtitle="Gigasys Technologies pairs Monitoring-as-a-Service (MaaS), offline mobile execution, and governed enterprise integration—so multi-site organizations gain reliable uptime faster."
        ctaHref="/contact"
        ctaLabel="Schedule Capability Review"
        rightStats={[
          { value: "MaaS 24/7", label: "Remote equipment monitoring & SLA response" },
          { value: "99.99%", label: "Target uptime SLA with multi-tenant governance" },
        ]}
      />

      {/* Editorial Grid of All 6 Practices */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="border-b border-[#0B0F15]/12 pb-10">
            <div className="text-sm font-medium text-[#0F62FE]">
              Service Practice Directory
            </div>
            <KineticHeadline
              as="h2"
              lines={["Capabilities aligned cleanly", "from edge to enterprise core."]}
              className="mt-3 text-[clamp(2.2rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PRACTICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition duration-500 hover:border-[#0F62FE] hover:shadow-[0_24px_48px_-24px_rgba(11,15,21,0.16)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                  <img
                    src={svc.cardImage}
                    alt={svc.title}
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {svc.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-snug text-[#1C2B33]">
                      {svc.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#434D5B]">
                      {svc.heroSubtitle}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#0B0F15]/10 pt-5">
                    <div>
                      <div className="font-display tabular-metrics text-lg font-semibold text-[#0F62FE]">
                        {svc.slaHighlight}
                      </div>
                      <div className="text-xs text-[#525C6B]">Platform Benchmark</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C2B33] group-hover:text-[#0F62FE]">
                      <span>Inspect</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-Page Full-Bleed Showcase Video */}
      <FullBleedVideoChapter
        videoSrc="/media/videos/services-showcase.mp4"
        chapterCode="Self-Service Connectivity"
        domainLabel="Governed Enterprise Integration"
        headline={["Connect systems you trust.", "Keep ownership cleanly inside."]}
        summary="Our Connector Hub links APIs, flat files, webhooks, and secure on-site agents through replayable mapping flows—ensuring work orders, spares movements, and billing records stay synchronized without exposing brittle integration complexity."
        metrics={[
          { value: "Metadata Driven", label: "Site rules evolve cleanly through configuration" },
          { value: "Audit Replay", label: "Every inbound and outbound message logged with failure recovery" },
        ]}
        href="/work"
        ctaLabel="See End-to-End Workflows"
      />

      {/* Operating Model Matrix (Theme-Aware Dark / Light) */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="text-sm font-medium giga-accent">
            Delivery Methodology
          </div>
          <h2 className="font-display mt-3 text-[clamp(2.1rem,4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
            From walkthrough to live site execution.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OPERATING_MODEL.map((stage) => (
              <div
                key={stage.step}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-7 md:p-8"
              >
                <div>
                  <span className="text-xs font-semibold giga-accent">
                    Phase {stage.step}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-medium giga-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed giga-ink-secondary">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
