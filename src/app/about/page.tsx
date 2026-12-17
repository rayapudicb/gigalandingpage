import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { FullBleedVideoChapter } from "@/components/FullBleedVideo";
import {
  ABOUT_CAMPUS_HUBS,
  ABOUT_DELIVERY_METRICS,
  ABOUT_TEAMS,
} from "@/data/aboutData";

export const metadata = {
  title: "Who We Are",
  description:
    "Gigasys Technologies Inc (USA) and Gigasys Technologies Pvt Ltd (India): Monitoring-as-a-Service (MaaS), GigaOps, offline mobile, and SPEED safety.",
};

export default function AboutPage() {
  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/about-hero.mp4"
        eyebrow="About Gigasys Technologies"
        headline={["Engineering reliability", "across plants and fleets."]}
        subtitle="Gigasys Technologies Inc in the United States and Gigasys Technologies Pvt Ltd in India build and deliver MaaS monitoring, GigaOps, offline frontline mobility, and SPEED process safety."
        ctaHref="/products"
        ctaLabel="Explore GigaOps & MaaS"
        rightStats={[
          { value: "US & India", label: "Dover, DE (USA) & Hyderabad (India) hubs" },
          { value: "MaaS 24/7", label: "Continuous asset telemetry and SLA governance" },
        ]}
      />

      {/* Scale & Principles */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="text-sm font-medium text-[#0F62FE]">
                How We Build &amp; Deliver
              </div>
              <KineticHeadline
                as="h2"
                lines={["Start with the record", "the site struggles to keep."]}
                className="mt-3 text-[clamp(2.2rem,4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-[18px] leading-[1.68] text-[#353E4A]">
                Industrial enterprises run maintenance, workforce rosters, spare parts,
                procurement, and laboratory safety across fragmented tools—so opening a second
                factory usually means standing up a second integration stack. Gigasys Technologies
                replaces isolated spreadsheets with configurable operational modules while integrating
                cleanly into the financial books your organization already trusts.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#0B0F15]/12 pt-8">
                {ABOUT_DELIVERY_METRICS.map((m) => (
                  <div key={m.label}>
                    <div className="font-display tabular-metrics text-3xl font-semibold text-[#0F62FE] md:text-4xl">
                      {m.value}
                    </div>
                    <p className="mt-1.5 text-sm text-[#525C6B]">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Two Real Operating Locations */}
          <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2">
            {ABOUT_CAMPUS_HUBS.map((hub) => (
              <div
                key={hub.title}
                className="group overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                  <img
                    src={hub.image}
                    alt={hub.title}
                    className="editorial-photo h-full w-full object-cover"
                  />
                </div>
                <div className="p-7 md:p-8">
                  <div className="text-xs font-semibold text-[#0F62FE]">
                    {hub.location}
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-medium text-[#1C2B33]">
                    {hub.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#434D5B]">
                    {hub.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed Operations Footprint Video */}
      <FullBleedVideoChapter
        videoSrc="/media/videos/about-footprint.mp4"
        chapterCode="Operating Charter"
        domainLabel="US & India Product and Delivery Collaboration"
        headline={["Product rigor paired", "with operational execution."]}
        summary="Every engagement begins with structured operational discovery alongside site leaders—simplifying redundant tools, connecting trusted financial systems, and configuring clean multi-site workflows."
        metrics={[
          { value: "99.99%", label: "Platform availability target SLA for operational sites" },
          { value: "Site Agile", label: "Rapid multi-site rollouts through metadata configuration" },
        ]}
        href="/contact"
        ctaLabel="Meet Our Engineering Teams"
      />

      {/* Engineering & Delivery Practices */}
      <section className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="text-sm font-medium giga-accent">
                Our Engineering Organization
              </div>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,4.1vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
                Built around the operator, planner, and plant controller.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:connect@gigasystech.com"
                className="giga-surface-card inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium giga-ink transition hover:border-[#0F62FE]"
              >
                <Mail className="h-4 w-4 text-[#0F62FE]" />
                <span>connect@gigasystech.com</span>
              </a>
              <a
                href="tel:+916303162096"
                className="giga-surface-card inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium giga-ink transition hover:border-[#0F62FE]"
              >
                <Phone className="h-4 w-4 text-[#0F62FE]" />
                <span>+91-6303162096</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_TEAMS.map((team) => (
              <div
                key={team.name}
                className="giga-surface-card flex flex-col justify-between rounded-2xl border p-7"
              >
                <div>
                  <div className="text-xs font-semibold giga-accent">
                    {team.role}
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-medium giga-ink">
                    {team.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed giga-ink-secondary">
                    {team.focus}
                  </p>
                </div>
                <div className="mt-7 border-t giga-border pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium giga-accent hover:underline"
                  >
                    <span>Engage Team</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
