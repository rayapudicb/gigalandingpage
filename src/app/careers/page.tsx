import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { KineticHeadline } from "@/components/KineticHeadline";
import { CAREER_AREAS, JOB_OPENINGS } from "@/data/careersData";

export const metadata = {
  title: "Careers",
  description:
    "Build reliable enterprise software, MaaS telemetry systems, frontline mobile workflows, and applied AI at Gigasys Technologies.",
};

function applyMailto(roleTitle: string) {
  const subject = `Application — ${roleTitle}`;
  const body = `Hello Gigasys Hiring Team,\n\nI am applying for the ${roleTitle} role.\n\nName:\nLocation:\nPhone:\nLinkedIn / Portfolio:\n\nSummary:\n`;
  return `mailto:connect@gigasystech.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export default function CareersPage() {
  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/careers-hero.mp4"
        eyebrow="Careers at Gigasys Technologies"
        headline={["Engineer systems that run", "real global operations."]}
        subtitle="Join engineering, MaaS telemetry, quality, product, and applied AI teams solving tangible reliability challenges across manufacturing, utilities, life sciences, and field logistics."
        ctaHref="#openings"
        ctaLabel="View Open Positions"
        rightStats={[
          { value: "Hyderabad", label: "Primary Product & Engineering Hub (Hybrid)" },
          { value: "US · India", label: "Cross-border delivery & customer impact" },
        ]}
      />

      {/* Career Disciplines */}
      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-sm font-medium text-[#0F62FE]">
                Engineering Culture
              </div>
              <KineticHeadline
                as="h2"
                lines={["Precision craft built for", "long-horizon reliability."]}
                className="mt-3 text-[clamp(2.1rem,3.9vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]"
              />
              <p className="mt-5 text-[17px] leading-[1.65] text-[#434D5B]">
                Every system we ship supports technicians on plant floors, operators inside
                remote command centers, and planners orchestrating critical inventory. We value
                clarity of engineering, verifiable contracts, and direct ownership.
              </p>

              <div className="mt-7 space-y-2.5">
                {[
                  "Direct collaboration with enterprise plant, safety, and operations leaders",
                  "High-ownership product and MaaS telemetry engineering squads",
                  "Direct executive review—send your application straight to hiring leads",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#1C2B33]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F62FE]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white">
                <img
                  src="/media/images/careers-life.jpg"
                  alt="Gigasys field and engineering teams collaborating"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_AREAS.map((area) => (
              <div
                key={area.name}
                className="rounded-2xl border border-[#0B0F15]/12 bg-white p-7"
              >
                <h3 className="font-display text-xl font-medium text-[#1C2B33]">
                  {area.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#434D5B]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section id="openings" className="giga-surface border-t giga-border">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b giga-border pb-10 md:flex-row md:items-end">
            <div>
              <div className="text-sm font-medium giga-accent">Open Roles</div>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
                Current opportunities in Hyderabad.
              </h2>
            </div>
            <a
              href="mailto:connect@gigasystech.com?subject=General%20Career%20Inquiry%20%E2%80%94%20Gigasys%20Technologies"
              className="giga-cta-solid group inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <Mail className="h-4 w-4" />
              <span>Email General CV</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 space-y-4">
            {JOB_OPENINGS.map((job) => (
              <div
                key={job.id}
                className="giga-surface-card flex flex-col justify-between gap-6 rounded-2xl border p-7 transition hover:border-[#0F62FE]/60 md:flex-row md:items-center"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium giga-accent">
                    <span>{job.team}</span>
                    <span className="opacity-40">·</span>
                    <span className="giga-ink-muted">{job.location}</span>
                    <span className="opacity-40">·</span>
                    <span className="giga-ink-muted">{job.type}</span>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-medium giga-ink">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed giga-ink-secondary">
                    {job.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href={applyMailto(job.title)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F62FE] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1C2B33]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Apply Now</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="giga-surface-card mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-xl font-medium giga-ink">
                Looking for an engineering role outside these listings?
              </h3>
              <p className="mt-1.5 text-sm giga-ink-secondary">
                Share your resume directly with our hiring team at{" "}
                <span className="font-medium giga-ink">connect@gigasystech.com</span>.
              </p>
            </div>
            <Link
              href="/contact"
              className="giga-cta-solid inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition"
            >
              <span>Contact Hiring Team</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
