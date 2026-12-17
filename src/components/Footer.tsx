import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GigasysLogo } from "@/components/GigasysLogo";

const FOOTER_COLUMNS = [
  {
    heading: "Platform & Products",
    links: [
      { label: "GigaOps Operations Platform", href: "/products#gigaops" },
      { label: "MaaS Remote Monitoring", href: "/products#maas" },
      { label: "Frontline Mobile App", href: "/products#mobile" },
      { label: "SPEED Process Safety", href: "/products#speed" },
      { label: "Giga AI & Digital Suite", href: "/products#digital-suite" },
    ],
  },
  {
    heading: "Capabilities & Sectors",
    links: [
      { label: "Monitoring-as-a-Service (MaaS)", href: "/services/cloud-sovereign-infrastructure" },
      { label: "Enterprise Core & Connectors", href: "/services/digital-core-modernization" },
      { label: "Asset Maintenance & Mobile", href: "/services/industrial-robotics-automation" },
      { label: "Smart Manufacturing", href: "/industries/smart-manufacturing" },
      { label: "Life Sciences & Pharma", href: "/industries/life-sciences-clinical" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Gigasys", href: "/about" },
      { label: "Solutions", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="giga-surface border-t giga-border">
      <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b giga-border pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-sm font-medium giga-accent">
              Gigasys Technologies
            </div>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4.2vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.012em] giga-ink">
              Operational visibility, MaaS telemetry, and connected enterprise delivery.
            </h2>
          </div>
          <div className="flex flex-col justify-between lg:col-span-5 lg:items-end">
            <p className="max-w-xl text-[16px] leading-relaxed giga-ink-secondary lg:text-right">
              Delivering scalable asset monitoring, mobile execution, safety screening,
              and unified operations software across global sites.
            </p>
            <Link
              href="/contact"
              className="giga-cta-solid group mt-7 inline-flex w-fit items-center gap-3 rounded-full px-7 py-3.5 text-[15px] font-medium transition"
            >
              <span>Schedule Executive Briefing</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-white p-0.5">
                <GigasysLogo size={26} />
              </span>
              <span className="font-display text-2xl font-semibold giga-ink">
                Gigasys Technologies
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium giga-ink-secondary">
              <a
                href="mailto:connect@gigasystech.com"
                className="inline-flex items-center gap-2 hover:text-[#0F62FE]"
              >
                <Mail className="h-4 w-4 text-[#0F62FE]" />
                <span>connect@gigasystech.com</span>
              </a>
              <a
                href="tel:+916303162096"
                className="inline-flex items-center gap-2 hover:text-[#0F62FE]"
              >
                <Phone className="h-4 w-4 text-[#0F62FE]" />
                <span>+91-6303162096</span>
              </a>
            </div>

            {/* Separate address rows */}
            <div className="mt-6 space-y-3 text-xs leading-relaxed giga-ink-secondary">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                <div>
                  <span className="font-semibold giga-ink">United States — Gigasys Technologies Inc</span>
                  <div>8 The Green, Suite B, Dover, DE 19901, USA</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                <div>
                  <span className="font-semibold giga-ink">India — Gigasys Technologies Pvt Ltd</span>
                  <div>103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India</div>
                </div>
              </div>
            </div>

            {/* Follow us on */}
            <div className="mt-7">
              <div className="text-xs font-semibold uppercase tracking-wider giga-ink-muted">
                Follow us on
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Gigasys Technologies on ${social.name}`}
                    title={social.name}
                    className="giga-surface-card inline-flex h-9 w-9 items-center justify-center rounded-full border giga-ink-secondary transition hover:border-[#0F62FE] hover:text-[#0F62FE]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-medium giga-ink-muted">{col.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm giga-ink-secondary transition hover:text-[#0F62FE]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t giga-border pt-7 text-xs giga-ink-muted sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Gigasys Technologies Inc · Gigasys Technologies Pvt Ltd. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span>99.99% Availability SLA</span>
            <span>Enterprise Security &amp; Governance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
